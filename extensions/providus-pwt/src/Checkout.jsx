import '@shopify/ui-extensions/preact';
import {render} from "preact";
import { useEffect, useState, useRef, useMemo } from "preact/hooks";
import {useAttributes, useBuyerJourneyIntercept, useStorage} from '@shopify/ui-extensions/checkout/preact';


// 1. Export the extension
export default async () => {
  render(<Extension />, document.body)
};

function Extension() {
  const modalRef = useRef(null);
  const storage = useStorage();
  const attributes = useAttributes();

  const bank_url = "https://pwt.ashcorp-api.com";
  const PROVIDUS_PWT = 'Providus (Pay With Transfer)';
  const [paymentType, setPaymentType] = useState(shopify.selectedPaymentOptions.value);
  const [isProvidusPaymentType, setIsProvidusPaymentType] = useState(false);
  const [isPwtComplete, setPwtComplete] = useState(false);

  const [bigData, setBigData] = useState({
    first_name: '',
    last_name: '',
    accountNumber: '',
    reference: '',
    shippingAmount: 0,
    date: null,
    confirmed: false
  });
  const total = shopify.cost.totalAmount.value.amount;
  const currency = shopify.cost.totalAmount.value.currencyCode;
  const [timeLeft, setTimeLeft] = useState(0); // 10 mins
  const [VAavailable, setVAavailable] = useState(false);
  const [loading, setLoading] = useState(false);
  const [canBlock, setCanBlock] = useState(true);

  const timeRef = useRef(0);
  const [showError, setShowError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('Complete your payment before proceeding.');

  // state to store if manualPayment is selected
  const [isManualPayment, setIsManualPayment] = useState(false);
  const [chosenShippingAmount, setChosenShippingAmount] = useState(0);

  useEffect(() => {
    // On component mount, read the stored payment details
    async function fetchPwtReference() {
      const storedDetails = JSON.parse(await storage.read('payment_details')) || null;
      // console.log('Stored PWT details:', storedDetails);
      if (storedDetails && storedDetails?.confirmed) {
        setBigData(storedDetails);
        setVAavailable(true);
        setPwtComplete(true);
        setTimeLeft(0);
        timeRef.current = 0;
        
        // const pwtReference = attributes.find(
        //   (attr) => attr.key === "pwt_reference"
        // )?.value;
        // console.log('THE ATTRIBUTE', pwtReference)
      }

      // if (storedDetails && storedDetails?.accountNumber) {
      //   setBigData(storedDetails);
      //   setVAavailable(true);
      // }
    }

    fetchPwtReference();
  }, []);

  // Monitor changes in payment options
  const paymentOptions = shopify.selectedPaymentOptions;
  useEffect(() => {
    const manualSelected = shopify.selectedPaymentOptions.value.some(
      (option) => option.type === 'manualPayment'
    );

    setIsManualPayment(manualSelected);
  }, [paymentOptions.value]); // re-run when selected options change

  // Monitor changes in shipping amount
  useEffect(() => {
    setChosenShippingAmount(parseFloat(`${shopify?.cost?.totalShippingAmount?.value?.amount}`) || 0)
    setShowError(false);
    setErrorMsg('');
  }, [shopify?.cost?.totalShippingAmount?.value?.amount]);


  useEffect(() => {
    if (VAavailable === true) {
      const interval = setInterval(() => {
        timeRef.current -= 1;

        // Only update UI every 1 second without triggering unmount loops
        setTimeLeft(timeRef.current);
        // console.log('Time left - ', timeRef.current, isPwtComplete);
        if (timeRef.current <= 0) {
          clearInterval(interval);
          if (!isPwtComplete) {
            setVAavailable(false);
            setShowError(false);
          }
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [VAavailable, isPwtComplete]);

  // Automatic check for payment completion every 15 seconds
 useEffect(() => {
  // Only start polling if these conditions are met
  if (!isManualPayment || !VAavailable || isPwtComplete) return;

  const interval = setInterval(async () => {
    try {
      const confirmPaymentApi = `${bank_url}/api/confirm`;

      const response = await fetch(confirmPaymentApi, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          accountNumber: bigData?.accountNumber,
          reference: bigData?.reference,
          checkoutToken: shopify.checkoutToken.value
        }),
      });

      if (!response.ok) return;

      const data = await response.json();

      if (data?.requestSuccessful) {
        if (bigData?.reference) {
          await shopify.applyAttributeChange({
            key: "pwt_reference",
            type: "updateAttribute",
            value: `${bigData?.reference}`,
          });
          if (data?.data?.session_id) {
            await shopify.applyAttributeChange({
              key: "pwt_session_id",
              type: "updateAttribute",
              value: `${data?.data?.session_id}`,
            });
          }
        }

        await storage.write('payment_details', JSON.stringify({
          ...bigData,
          confirmed: true
        }));
        setPwtComplete(true);
        setTimeLeft(0);
        timeRef.current = 0;

        // Stop the interval once payment is confirmed
        clearInterval(interval);
      }
    } catch (error) {
      // console.error(error);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  }, 10000); // every 10 seconds

  // Cleanup on unmount or dependency change
  return () => clearInterval(interval);
}, [VAavailable]);


  useBuyerJourneyIntercept(
    async ({canBlockProgress}) => {
      setCanBlock(canBlockProgress);

      console.log('[Can block progress] - (paym details, can block, ispwtcomplete, ismanualpayment, shipping at payment, selected shipping)\n\n', JSON.parse(await storage.read('payment_details')), canBlockProgress, isPwtComplete, isManualPayment, bigData?.shippingAmount, chosenShippingAmount);

      if (!canBlockProgress) {
        return { behavior: 'allow' };
      }

      // if (!canBlockProgress && isManualPayment) {
      //   return { behavior: 'allow' };
      // }
           
      // 1. Manual payment not completed
      if (isManualPayment && !isPwtComplete) {
        return {
            behavior: 'block',
            reason: 'Manual Transaction Incomplete!',
            perform: (result) => {
              if (result.behavior === 'block') {
                setShowError(true);
                setErrorMsg('Complete your payment before proceeding.');
              }
            },
          }
      }

      // 2. Manual payment but shipping amount changed
      if (isManualPayment && chosenShippingAmount !== bigData?.shippingAmount) {
        return {
          behavior: 'block',
          reason: 'Shipping method changed!',
          perform: (result) => {
            if (result.behavior === 'block') {
              setShowError(true);
              setErrorMsg(`Please select the shipping fees of ${bigData?.shippingAmount} initially chosen during payment.`);
            }
          },
        }
      }

      return {
        behavior: 'allow',
        perform: () => {
          setShowError(false);
        },
      }
    }
  );

  if (
    shopify.selectedPaymentOptions.value.some(
      (option) => option.type === 'manualPayment',
    )
  ) {
    // PROVIDUS UI.
    // if (!canBlock) {
    //   return (
    //     <s-banner heading="Something went wrong this payment option" tone="warning">
    //       Please select another payment method to proceed.
    //     </s-banner>
    //   )
    // }

    return (
      <s-box background="base">
        {!VAavailable && 
          <s-grid-item gridColumn="span 2">
            <s-button 
              inlineSize="fill" 
              variant="secondary"
              loading={loading} 
              onClick={generateVA}
            >Generate Account</s-button>
          </s-grid-item>
        }

        {/* START
          If va is generated and payment is confirmed, display confirmation message
          Else, if only va is generated, show the account details for payment
        */}
        {VAavailable && isPwtComplete &&
          <s-banner heading="Payment successful, proceed to complete your order!" tone="success" />
        }

        {VAavailable && !isPwtComplete &&
          <s-box padding="base" background="subdued" borderRadius="base">
            <s-paragraph>Send {currency} {total} into the following account.</s-paragraph>
            <s-paragraph>Click on the details to copy</s-paragraph>
            <NOverlay />
          </s-box>
        }
        {/* END */}

        {showError && 
          <s-box padding="base none">
            <s-banner tone="critical">
              {errorMsg}
            </s-banner>
          </s-box>
        }
      </s-box>
    );
  }
  
  useEffect(() => {
    setPaymentType(shopify.selectedPaymentOptions.value);
    // @ts-ignore
    if (paymentType[0]?.type === 'manualPayment') {
      setIsProvidusPaymentType(true);
    } else {
      setIsProvidusPaymentType(false);
    }
  }, [paymentType]) 

  // 2. Check instructions for feature availability, see https://shopify.dev/docs/api/checkout-ui-extensions/apis/cart-instructions for details
  if (!shopify.instructions.value.attributes.canUpdateAttributes) {
    // For checkouts such as draft order invoices, cart attributes may not be allowed
    // Consider rendering a fallback UI or nothing at all, if the feature is unavailable
    return (
      <s-banner heading="providus-pwt-only" tone="warning">
        {shopify.i18n.translate("attributeChangesAreNotSupported")}
      </s-banner>
    );
  }

  function NOverlay() {
    return (
      <>
        <s-grid gridTemplateColumns="1fr" gap="base" padding="base none base none">
          <s-grid-item gridColumn="span 6" padding="small" background="base" borderRadius="base">
            <s-clickable commandFor="bank-name" padding="none small none none" borderRadius="base">
              <s-paragraph type="small">Bank Name</s-paragraph>
              <s-text type="strong">Providus</s-text>
            </s-clickable>
            <s-clipboard-item id="bank-name" text="Providus"></s-clipboard-item>
          </s-grid-item>
            
          <s-grid-item gridColumn="span 6" padding="small" background="base" borderRadius="base">
            <s-clickable commandFor="bank-cn" padding="none small none none" borderRadius="base">
              <s-paragraph type="small">Account Name</s-paragraph>
              <s-text type="strong">{'ASHLUXURY FASHION PR'}</s-text>
            </s-clickable>
            <s-clipboard-item id="bank-cn" text={'ASHLUXURY FASHION PR'}></s-clipboard-item>
          </s-grid-item>

          <s-grid-item gridColumn="span 6" padding="small" background="base" borderRadius="base">
            <s-paragraph type="small">Account Number</s-paragraph>
            <s-grid gridTemplateColumns="1fr auto" justifyContent="space-between" alignItems="center">
              <s-grid-item>
              <s-clickable blockSize="24px" commandFor="bank-van" padding="none small none none" borderRadius="base">
                <s-text type="strong">{bigData?.accountNumber || 'N/A'}</s-text>
              </s-clickable>
              <s-clipboard-item id="bank-van" text={bigData?.accountNumber || ''}></s-clipboard-item>
              </s-grid-item>
              <s-grid-item>
                <s-clickable blockSize="24px" commandFor="bank-van" padding="none small none none" borderRadius="base">
                  <s-image inlineSize="auto" aspectRatio="1/1" src="https://ashluxe-s3-bucket.s3.af-south-1.amazonaws.com/copy-icon.svg" alt="Copy"></s-image>
                </s-clickable>
                <s-clipboard-item id="bank-van" text={bigData?.accountNumber || ''}></s-clipboard-item>
              </s-grid-item>
            </s-grid>
          </s-grid-item>

          <s-grid-item gridColumn="span 6" padding="small" background="base" borderRadius="base">
            <s-clickable commandFor="bank-name" padding="none small none none" borderRadius="base">
              <s-paragraph type="small">Amount</s-paragraph>
              <s-text type="strong">{currency} {total}</s-text>
            </s-clickable>
            <s-clipboard-item id="bank-name" text={`${total}`}></s-clipboard-item>
          </s-grid-item>
        </s-grid>

        <s-grid gridTemplateColumns="1fr" gap="base">
          <s-paragraph>
            This account is for this transaction only and expires in <s-text tone="success">{formatTime(timeLeft)}</s-text>
          </s-paragraph>
          <s-button 
            variant="primary"
            inlineSize="fill" 
            onClick={confirmPayment}
            loading={loading}
          >I've sent the money</s-button>

          <s-button
            variant="secondary"
            inlineSize="fill"
            tone="critical"
            onClick={cancelPayment}
          >Cancel Payment</s-button>

          <s-paragraph>
            Secured by <s-text type="strong">Providus</s-text>
          </s-paragraph>
        </s-grid>
      </>
    );
  }

  function Overlay() {
    return (
      <s-modal ref={modalRef} size="large" id="modal-1" heading="Providus Transfer">
        <s-paragraph>
          Transfer {currency} {total} to the account below
        </s-paragraph>

        <s-grid gridTemplateColumns="1fr" gap="base" padding="base none base none">
            <s-grid-item gridColumn="span 6" padding="small" background="subdued" borderRadius="base">
              <s-clickable commandFor="bank-name" padding="none small none none" borderRadius="base">
                <s-paragraph type="small">Bank Name</s-paragraph>
                <s-text type="strong">Providus</s-text>
              </s-clickable>
              <s-clipboard-item id="bank-name" text="Providus"></s-clipboard-item>
            </s-grid-item>
            
            <s-grid-item gridColumn="span 6" padding="small" background="subdued" borderRadius="base">
              <s-clickable commandFor="bank-van" padding="none small none none" borderRadius="base">
                <s-paragraph type="small">Account Number</s-paragraph>
                <s-text type="strong">{bigData?.accountNumber}99232011921</s-text>
              </s-clickable>
              <s-clipboard-item id="bank-van" text="9977889339"></s-clipboard-item>
            </s-grid-item>

            <s-grid-item gridColumn="span 6" padding="small" background="subdued" borderRadius="base">
              <s-clickable commandFor="bank-name" padding="none small none none" borderRadius="base">
                <s-paragraph type="small">Amount</s-paragraph>
                <s-text type="strong">{currency} {total}</s-text>
              </s-clickable>
              <s-clipboard-item id="bank-name" text={`${total}`}></s-clipboard-item>
            </s-grid-item>
        </s-grid>

        <s-grid gridTemplateColumns="1fr" gap="base">
          <s-paragraph>
            This account is for this transaction only and expires in <s-text tone="success">{formatTime(timeLeft)}</s-text>
          </s-paragraph>
          <s-button inlineSize="fill">I've sent the money</s-button>

          <s-button
            variant="primary"
            command="--hide"
            commandFor="modal-1"
            inlineSize="fill"
          >
            Cancel Payment
          </s-button>
          <s-paragraph>
            Secured by <s-text type="strong">Providus</s-text>
          </s-paragraph>
        </s-grid>
      </s-modal>
    );
  }

  function formatTime(seconds) {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  function stripGID(gid) {
    return gid?.split("/").pop();
  }

  function cancelPayment() {
    setShowError(false);
    setVAavailable(false);
  }

  async function confirmPayment() {
    setShowError(false);
    setLoading(true);
    const confirmPaymentApi = `${bank_url}/api/confirm`;

    try {
      const response = await fetch(`${confirmPaymentApi}`, {
        headers: { 
          'Content-Type': 'application/json'
        },
        method: 'POST',
        body: JSON.stringify({
          accountNumber: bigData?.accountNumber,
          reference: bigData?.reference,
          checkoutToken: shopify.checkoutToken.value
        })
      });
      
      // console.log('Confirmation response:', response);
      if (!response?.ok) return;

      const data = await response.json();

      if (data?.requestSuccessful) {
        if (bigData?.reference) {
          await shopify.applyAttributeChange({
            key: "pwt_reference",
            type: "updateAttribute",
            value: `${bigData?.reference}`,
          });
          if (data?.data?.session_id) {
            await shopify.applyAttributeChange({
              key: "pwt_session_id",
              type: "updateAttribute",
              value: `${data?.data?.session_id}`,
            });
          }
        }

        await storage.write('payment_details', JSON.stringify({
          ...bigData,
          confirmed: true
        }));
        setLoading(false);
        setPwtComplete(true);
        setTimeLeft(0);
        timeRef.current = 0;
      }
    } catch (error) {
      setLoading(false);
    } finally {
      setLoading(false);
    }
  }

  // async function generateVA() {
  //   const data = {
  //     first_name: 'Test',
  //     last_name: 'Testing',
  //     accountNumber: '0099900033',
  //     reference: 'ASHLUXE_83892929384',
  //     shippingAmount: parseFloat(`${shopify?.cost?.totalShippingAmount?.value?.amount}`) || 0
  //   }
  //   setBigData({...data});
  //   await shopify.applyAttributeChange({
  //     key: "pwt_reference",
  //     type: "updateAttribute",
  //     value: `${data?.reference}`,
  //   });
  //   await storage.write('payment_details', JSON.stringify(data));
  //   setVAavailable(true);
  //   setPwtComplete(true);
  // }

  async function generateVA() {
    setShowError(false);
    setErrorMsg('');
    const shippingAmount = parseFloat(`${shopify?.cost?.totalShippingAmount?.value?.amount}`) || 0;
    // console.log('Generating VA...', shopify);

    const { firstName, lastName, phone, address1, countryCode, city, zip } = shopify?.billingAddress?.value;
    if (
      !firstName ||
      !lastName || 
      // !phone || 
      !address1 || !countryCode || !city 
      // || !zip
    ) {
      setShowError(true);
      setErrorMsg('Complete your billing address before continuing.');
      return;
    }

    setLoading(true);
    setShowError(false);
    const vaGenerateApi = `${bank_url}/api/accounts`;

    try {
      const response = await fetch(`${vaGenerateApi}`, {
        headers: { 
          'Content-Type': 'application/json',
        },
        method: 'POST',
        body: JSON.stringify({
          customerName: shopify.buyerIdentity.customer?.value?.lastName || lastName || 'Anonymous',
          customerId: stripGID(shopify.buyerIdentity.customer?.value?.id) || 'Anonymous',
          amount: shopify.cost.totalAmount.value.amount,
          shippingAmount: shippingAmount,
          currency: shopify.cost.totalAmount.value.currencyCode,
          checkoutToken: shopify.checkoutToken.value
        })
      });
      
      if (!response.ok) {
        throw new Error(`Failed to load: ${response.statusText}`);
      }
      const data = await response.json();

      // Update Customer Data
      const newBigData = {
        ...bigData,
        accountNumber: data?.data?.account_number,
        reference: data?.data?.initiationTranRef,
        shippingAmount: shippingAmount,
        date: data?.data?.date,
        confirmed: false
      };
      setBigData({...newBigData});
      await storage.write('payment_details', JSON.stringify(newBigData));

      // console.log('Generated VA data:', newBigData);

      timeRef.current = 10 * 60;  // Reset internal counter
      setTimeLeft(10 * 60);
      setVAavailable(true);
      setLoading(false);
      setPwtComplete(false);
    } catch (error) {
      console.error('Error loading:', error);
      setVAavailable(false);
      setLoading(false);
    }
  }
}