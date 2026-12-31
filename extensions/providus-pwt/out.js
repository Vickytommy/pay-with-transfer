(() => {
  // ../../node_modules/preact/dist/preact.module.js
  var n;
  var l;
  var u;
  var t;
  var i;
  var r;
  var o;
  var e;
  var f;
  var c;
  var a;
  var s;
  var h;
  var p;
  var v;
  var y;
  var d = {};
  var w = [];
  var _ = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i;
  var g = Array.isArray;
  function m(n3, l5) {
    for (var u5 in l5) n3[u5] = l5[u5];
    return n3;
  }
  function b(n3) {
    n3 && n3.parentNode && n3.parentNode.removeChild(n3);
  }
  function k(l5, u5, t4) {
    var i4, r4, o4, e4 = {};
    for (o4 in u5) "key" == o4 ? i4 = u5[o4] : "ref" == o4 ? r4 = u5[o4] : e4[o4] = u5[o4];
    if (arguments.length > 2 && (e4.children = arguments.length > 3 ? n.call(arguments, 2) : t4), "function" == typeof l5 && null != l5.defaultProps) for (o4 in l5.defaultProps) void 0 === e4[o4] && (e4[o4] = l5.defaultProps[o4]);
    return x(l5, e4, i4, r4, null);
  }
  function x(n3, t4, i4, r4, o4) {
    var e4 = { type: n3, props: t4, key: i4, ref: r4, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: null == o4 ? ++u : o4, __i: -1, __u: 0 };
    return null == o4 && null != l.vnode && l.vnode(e4), e4;
  }
  function S(n3) {
    return n3.children;
  }
  function C(n3, l5) {
    this.props = n3, this.context = l5;
  }
  function $(n3, l5) {
    if (null == l5) return n3.__ ? $(n3.__, n3.__i + 1) : null;
    for (var u5; l5 < n3.__k.length; l5++) if (null != (u5 = n3.__k[l5]) && null != u5.__e) return u5.__e;
    return "function" == typeof n3.type ? $(n3) : null;
  }
  function I(n3) {
    if (n3.__P && n3.__d) {
      var u5 = n3.__v, t4 = u5.__e, i4 = [], r4 = [], o4 = m({}, u5);
      o4.__v = u5.__v + 1, l.vnode && l.vnode(o4), q(n3.__P, o4, u5, n3.__n, n3.__P.namespaceURI, 32 & u5.__u ? [t4] : null, i4, null == t4 ? $(u5) : t4, !!(32 & u5.__u), r4), o4.__v = u5.__v, o4.__.__k[o4.__i] = o4, D(i4, o4, r4), u5.__e = u5.__ = null, o4.__e != t4 && P(o4);
    }
  }
  function P(n3) {
    if (null != (n3 = n3.__) && null != n3.__c) return n3.__e = n3.__c.base = null, n3.__k.some(function(l5) {
      if (null != l5 && null != l5.__e) return n3.__e = n3.__c.base = l5.__e;
    }), P(n3);
  }
  function A(n3) {
    (!n3.__d && (n3.__d = true) && i.push(n3) && !H.__r++ || r != l.debounceRendering) && ((r = l.debounceRendering) || o)(H);
  }
  function H() {
    try {
      for (var n3, l5 = 1; i.length; ) i.length > l5 && i.sort(e), n3 = i.shift(), l5 = i.length, I(n3);
    } finally {
      i.length = H.__r = 0;
    }
  }
  function L(n3, l5, u5, t4, i4, r4, o4, e4, f5, c4, a4) {
    var s4, h5, p5, v4, y5, _4, g4, m4 = t4 && t4.__k || w, b4 = l5.length;
    for (f5 = T(u5, l5, m4, f5, b4), s4 = 0; s4 < b4; s4++) null != (p5 = u5.__k[s4]) && (h5 = -1 != p5.__i && m4[p5.__i] || d, p5.__i = s4, _4 = q(n3, p5, h5, i4, r4, o4, e4, f5, c4, a4), v4 = p5.__e, p5.ref && h5.ref != p5.ref && (h5.ref && J(h5.ref, null, p5), a4.push(p5.ref, p5.__c || v4, p5)), null == y5 && null != v4 && (y5 = v4), (g4 = !!(4 & p5.__u)) || h5.__k === p5.__k ? (f5 = j(p5, f5, n3, g4), g4 && h5.__e && (h5.__e = null)) : "function" == typeof p5.type && void 0 !== _4 ? f5 = _4 : v4 && (f5 = v4.nextSibling), p5.__u &= -7);
    return u5.__e = y5, f5;
  }
  function T(n3, l5, u5, t4, i4) {
    var r4, o4, e4, f5, c4, a4 = u5.length, s4 = a4, h5 = 0;
    for (n3.__k = new Array(i4), r4 = 0; r4 < i4; r4++) null != (o4 = l5[r4]) && "boolean" != typeof o4 && "function" != typeof o4 ? ("string" == typeof o4 || "number" == typeof o4 || "bigint" == typeof o4 || o4.constructor == String ? o4 = n3.__k[r4] = x(null, o4, null, null, null) : g(o4) ? o4 = n3.__k[r4] = x(S, { children: o4 }, null, null, null) : void 0 === o4.constructor && o4.__b > 0 ? o4 = n3.__k[r4] = x(o4.type, o4.props, o4.key, o4.ref ? o4.ref : null, o4.__v) : n3.__k[r4] = o4, f5 = r4 + h5, o4.__ = n3, o4.__b = n3.__b + 1, e4 = null, -1 != (c4 = o4.__i = O(o4, u5, f5, s4)) && (s4--, (e4 = u5[c4]) && (e4.__u |= 2)), null == e4 || null == e4.__v ? (-1 == c4 && (i4 > a4 ? h5-- : i4 < a4 && h5++), "function" != typeof o4.type && (o4.__u |= 4)) : c4 != f5 && (c4 == f5 - 1 ? h5-- : c4 == f5 + 1 ? h5++ : (c4 > f5 ? h5-- : h5++, o4.__u |= 4))) : n3.__k[r4] = null;
    if (s4) for (r4 = 0; r4 < a4; r4++) null != (e4 = u5[r4]) && 0 == (2 & e4.__u) && (e4.__e == t4 && (t4 = $(e4)), K(e4, e4));
    return t4;
  }
  function j(n3, l5, u5, t4) {
    var i4, r4;
    if ("function" == typeof n3.type) {
      for (i4 = n3.__k, r4 = 0; i4 && r4 < i4.length; r4++) i4[r4] && (i4[r4].__ = n3, l5 = j(i4[r4], l5, u5, t4));
      return l5;
    }
    n3.__e != l5 && (t4 && (l5 && n3.type && !l5.parentNode && (l5 = $(n3)), u5.insertBefore(n3.__e, l5 || null)), l5 = n3.__e);
    do {
      l5 = l5 && l5.nextSibling;
    } while (null != l5 && 8 == l5.nodeType);
    return l5;
  }
  function O(n3, l5, u5, t4) {
    var i4, r4, o4, e4 = n3.key, f5 = n3.type, c4 = l5[u5], a4 = null != c4 && 0 == (2 & c4.__u);
    if (null === c4 && null == e4 || a4 && e4 == c4.key && f5 == c4.type) return u5;
    if (t4 > (a4 ? 1 : 0)) {
      for (i4 = u5 - 1, r4 = u5 + 1; i4 >= 0 || r4 < l5.length; ) if (null != (c4 = l5[o4 = i4 >= 0 ? i4-- : r4++]) && 0 == (2 & c4.__u) && e4 == c4.key && f5 == c4.type) return o4;
    }
    return -1;
  }
  function z(n3, l5, u5) {
    "-" == l5[0] ? n3.setProperty(l5, null == u5 ? "" : u5) : n3[l5] = null == u5 ? "" : "number" != typeof u5 || _.test(l5) ? u5 : u5 + "px";
  }
  function N(n3, l5, u5, t4, i4) {
    var r4, o4;
    n: if ("style" == l5) if ("string" == typeof u5) n3.style.cssText = u5;
    else {
      if ("string" == typeof t4 && (n3.style.cssText = t4 = ""), t4) for (l5 in t4) u5 && l5 in u5 || z(n3.style, l5, "");
      if (u5) for (l5 in u5) t4 && u5[l5] == t4[l5] || z(n3.style, l5, u5[l5]);
    }
    else if ("o" == l5[0] && "n" == l5[1]) r4 = l5 != (l5 = l5.replace(s, "$1")), o4 = l5.toLowerCase(), l5 = o4 in n3 || "onFocusOut" == l5 || "onFocusIn" == l5 ? o4.slice(2) : l5.slice(2), n3.l || (n3.l = {}), n3.l[l5 + r4] = u5, u5 ? t4 ? u5[a] = t4[a] : (u5[a] = h, n3.addEventListener(l5, r4 ? v : p, r4)) : n3.removeEventListener(l5, r4 ? v : p, r4);
    else {
      if ("http://www.w3.org/2000/svg" == i4) l5 = l5.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if ("width" != l5 && "height" != l5 && "href" != l5 && "list" != l5 && "form" != l5 && "tabIndex" != l5 && "download" != l5 && "rowSpan" != l5 && "colSpan" != l5 && "role" != l5 && "popover" != l5 && l5 in n3) try {
        n3[l5] = null == u5 ? "" : u5;
        break n;
      } catch (n4) {
      }
      "function" == typeof u5 || (null == u5 || false === u5 && "-" != l5[4] ? n3.removeAttribute(l5) : n3.setAttribute(l5, "popover" == l5 && 1 == u5 ? "" : u5));
    }
  }
  function V(n3) {
    return function(u5) {
      if (this.l) {
        var t4 = this.l[u5.type + n3];
        if (null == u5[c]) u5[c] = h++;
        else if (u5[c] < t4[a]) return;
        return t4(l.event ? l.event(u5) : u5);
      }
    };
  }
  function q(n3, u5, t4, i4, r4, o4, e4, f5, c4, a4) {
    var s4, h5, p5, v4, y5, d5, _4, k3, x4, M, $2, I2, P2, A3, H2, T4, j4 = u5.type;
    if (void 0 !== u5.constructor) return null;
    128 & t4.__u && (c4 = !!(32 & t4.__u), o4 = [f5 = u5.__e = t4.__e]), (s4 = l.__b) && s4(u5);
    n: if ("function" == typeof j4) {
      h5 = e4.length;
      try {
        if (x4 = u5.props, M = j4.prototype && j4.prototype.render, $2 = (s4 = j4.contextType) && i4[s4.__c], I2 = s4 ? $2 ? $2.props.value : s4.__ : i4, t4.__c ? k3 = (p5 = u5.__c = t4.__c).__ = p5.__E : (M ? u5.__c = p5 = new j4(x4, I2) : (u5.__c = p5 = new C(x4, I2), p5.constructor = j4, p5.render = Q), $2 && $2.sub(p5), p5.state || (p5.state = {}), p5.__n = i4, v4 = p5.__d = true, p5.__h = [], p5._sb = []), M && null == p5.__s && (p5.__s = p5.state), M && null != j4.getDerivedStateFromProps && (p5.__s == p5.state && (p5.__s = m({}, p5.__s)), m(p5.__s, j4.getDerivedStateFromProps(x4, p5.__s))), y5 = p5.props, d5 = p5.state, p5.__v = u5, v4) M && null == j4.getDerivedStateFromProps && null != p5.componentWillMount && p5.componentWillMount(), M && null != p5.componentDidMount && p5.__h.push(p5.componentDidMount);
        else {
          if (M && null == j4.getDerivedStateFromProps && x4 !== y5 && null != p5.componentWillReceiveProps && p5.componentWillReceiveProps(x4, I2), u5.__v == t4.__v || !p5.__e && null != p5.shouldComponentUpdate && false === p5.shouldComponentUpdate(x4, p5.__s, I2)) {
            u5.__v != t4.__v && (p5.props = x4, p5.state = p5.__s, p5.__d = false), u5.__e = t4.__e, u5.__k = t4.__k, u5.__k.some(function(n4) {
              n4 && (n4.__ = u5);
            }), w.push.apply(p5.__h, p5._sb), p5._sb = [], p5.__h.length && e4.push(p5);
            break n;
          }
          null != p5.componentWillUpdate && p5.componentWillUpdate(x4, p5.__s, I2), M && null != p5.componentDidUpdate && p5.__h.push(function() {
            p5.componentDidUpdate(y5, d5, _4);
          });
        }
        if (p5.context = I2, p5.props = x4, p5.__P = n3, p5.__e = false, P2 = l.__r, A3 = 0, M) p5.state = p5.__s, p5.__d = false, P2 && P2(u5), s4 = p5.render(p5.props, p5.state, p5.context), w.push.apply(p5.__h, p5._sb), p5._sb = [];
        else do {
          p5.__d = false, P2 && P2(u5), s4 = p5.render(p5.props, p5.state, p5.context), p5.state = p5.__s;
        } while (p5.__d && ++A3 < 25);
        p5.state = p5.__s, null != p5.getChildContext && (i4 = m(m({}, i4), p5.getChildContext())), M && !v4 && null != p5.getSnapshotBeforeUpdate && (_4 = p5.getSnapshotBeforeUpdate(y5, d5)), H2 = null != s4 && s4.type === S && null == s4.key ? E(s4.props.children) : s4, f5 = L(n3, g(H2) ? H2 : [H2], u5, t4, i4, r4, o4, e4, f5, c4, a4), p5.base = u5.__e, u5.__u &= -161, p5.__h.length && e4.push(p5), k3 && (p5.__E = p5.__ = null);
      } catch (n4) {
        if (e4.length = h5, u5.__v = null, c4 || null != o4) {
          if (n4.then) {
            for (u5.__u |= c4 ? 160 : 128; f5 && 8 == f5.nodeType && f5.nextSibling; ) f5 = f5.nextSibling;
            null != o4 && (o4[o4.indexOf(f5)] = null), u5.__e = f5;
          } else if (null != o4) for (T4 = o4.length; T4--; ) b(o4[T4]);
        } else u5.__e = t4.__e;
        null == u5.__k && (u5.__k = t4.__k || []), n4.then || B(u5), l.__e(n4, u5, t4);
      }
    } else null == o4 && u5.__v == t4.__v ? (u5.__k = t4.__k, u5.__e = t4.__e) : f5 = u5.__e = G(t4.__e, u5, t4, i4, r4, o4, e4, c4, a4);
    return (s4 = l.diffed) && s4(u5), 128 & u5.__u ? void 0 : f5;
  }
  function B(n3) {
    n3 && (n3.__c && (n3.__c.__e = true), n3.__k && n3.__k.some(B));
  }
  function D(n3, u5, t4) {
    for (var i4 = 0; i4 < t4.length; i4++) J(t4[i4], t4[++i4], t4[++i4]);
    l.__c && l.__c(u5, n3), n3.some(function(u6) {
      try {
        n3 = u6.__h, u6.__h = [], n3.some(function(n4) {
          n4.call(u6);
        });
      } catch (n4) {
        l.__e(n4, u6.__v);
      }
    });
  }
  function E(n3) {
    return "object" != typeof n3 || null == n3 || n3.__b > 0 ? n3 : g(n3) ? n3.map(E) : void 0 !== n3.constructor ? null : m({}, n3);
  }
  function G(u5, t4, i4, r4, o4, e4, f5, c4, a4) {
    var s4, h5, p5, v4, y5, w5, _4, m4 = i4.props || d, k3 = t4.props, x4 = t4.type;
    if ("svg" == x4 ? o4 = "http://www.w3.org/2000/svg" : "math" == x4 ? o4 = "http://www.w3.org/1998/Math/MathML" : o4 || (o4 = "http://www.w3.org/1999/xhtml"), null != e4) {
      for (s4 = 0; s4 < e4.length; s4++) if ((y5 = e4[s4]) && "setAttribute" in y5 == !!x4 && (x4 ? y5.localName == x4 : 3 == y5.nodeType)) {
        u5 = y5, e4[s4] = null;
        break;
      }
    }
    if (null == u5) {
      if (null == x4) return document.createTextNode(k3);
      u5 = document.createElementNS(o4, x4, k3.is && k3), c4 && (l.__m && l.__m(t4, e4), c4 = false), e4 = null;
    }
    if (null == x4) m4 === k3 || c4 && u5.data == k3 || (u5.data = k3);
    else {
      if (e4 = "textarea" == x4 && null != k3.defaultValue ? null : e4 && n.call(u5.childNodes), !c4 && null != e4) for (m4 = {}, s4 = 0; s4 < u5.attributes.length; s4++) m4[(y5 = u5.attributes[s4]).name] = y5.value;
      for (s4 in m4) y5 = m4[s4], "dangerouslySetInnerHTML" == s4 ? p5 = y5 : "children" == s4 || s4 in k3 || "value" == s4 && "defaultValue" in k3 || "checked" == s4 && "defaultChecked" in k3 || N(u5, s4, null, y5, o4);
      for (s4 in k3) y5 = k3[s4], "children" == s4 ? v4 = y5 : "dangerouslySetInnerHTML" == s4 ? h5 = y5 : "value" == s4 ? w5 = y5 : "checked" == s4 ? _4 = y5 : c4 && "function" != typeof y5 || m4[s4] === y5 || N(u5, s4, y5, m4[s4], o4);
      if (h5) c4 || p5 && (h5.__html == p5.__html || h5.__html == u5.innerHTML) || (u5.innerHTML = h5.__html), t4.__k = [];
      else if (p5 && (u5.innerHTML = ""), L("template" == t4.type ? u5.content : u5, g(v4) ? v4 : [v4], t4, i4, r4, "foreignObject" == x4 ? "http://www.w3.org/1999/xhtml" : o4, e4, f5, e4 ? e4[0] : i4.__k && $(i4, 0), c4, a4), null != e4) for (s4 = e4.length; s4--; ) b(e4[s4]);
      c4 && "textarea" != x4 || (s4 = "value", "progress" == x4 && null == w5 ? u5.removeAttribute("value") : null != w5 && (w5 !== u5[s4] || "progress" == x4 && !w5 || "option" == x4 && w5 != m4[s4]) && N(u5, s4, w5, m4[s4], o4), s4 = "checked", null != _4 && _4 != u5[s4] && N(u5, s4, _4, m4[s4], o4));
    }
    return u5;
  }
  function J(n3, u5, t4) {
    try {
      if ("function" == typeof n3) {
        var i4 = "function" == typeof n3.__u;
        i4 && n3.__u(), i4 && null == u5 || (n3.__u = n3(u5));
      } else n3.current = u5;
    } catch (n4) {
      l.__e(n4, t4);
    }
  }
  function K(n3, u5, t4) {
    var i4, r4;
    if (l.unmount && l.unmount(n3), (i4 = n3.ref) && (i4.current && i4.current != n3.__e || J(i4, null, u5)), null != (i4 = n3.__c)) {
      if (i4.componentWillUnmount) try {
        i4.componentWillUnmount();
      } catch (n4) {
        l.__e(n4, u5);
      }
      i4.base = i4.__P = i4.__n = null;
    }
    if (i4 = n3.__k) for (r4 = 0; r4 < i4.length; r4++) i4[r4] && K(i4[r4], u5, t4 || "function" != typeof n3.type);
    t4 || b(n3.__e), n3.__c = n3.__ = n3.__e = void 0;
  }
  function Q(n3, l5, u5) {
    return this.constructor(n3, u5);
  }
  function R(u5, t4, i4) {
    var r4, o4, e4, f5;
    t4 == document && (t4 = document.documentElement), l.__ && l.__(u5, t4), o4 = (r4 = "function" == typeof i4) ? null : i4 && i4.__k || t4.__k, e4 = [], f5 = [], q(t4, u5 = (!r4 && i4 || t4).__k = k(S, null, [u5]), o4 || d, d, t4.namespaceURI, !r4 && i4 ? [i4] : o4 ? null : t4.firstChild ? n.call(t4.childNodes) : null, e4, !r4 && i4 ? i4 : o4 ? o4.__e : t4.firstChild, r4, f5), D(e4, u5, f5), u5.props.children = null;
  }
  n = w.slice, l = { __e: function(n3, l5, u5, t4) {
    for (var i4, r4, o4; l5 = l5.__; ) if ((i4 = l5.__c) && !i4.__) try {
      if ((r4 = i4.constructor) && null != r4.getDerivedStateFromError && (i4.setState(r4.getDerivedStateFromError(n3)), o4 = i4.__d), null != i4.componentDidCatch && (i4.componentDidCatch(n3, t4 || {}), o4 = i4.__d), o4) return i4.__E = i4;
    } catch (l6) {
      n3 = l6;
    }
    throw n3;
  } }, u = 0, t = function(n3) {
    return null != n3 && void 0 === n3.constructor;
  }, C.prototype.setState = function(n3, l5) {
    var u5;
    u5 = null != this.__s && this.__s != this.state ? this.__s : this.__s = m({}, this.state), "function" == typeof n3 && (n3 = n3(m({}, u5), this.props)), n3 && m(u5, n3), null != n3 && this.__v && (l5 && this._sb.push(l5), A(this));
  }, C.prototype.forceUpdate = function(n3) {
    this.__v && (this.__e = true, n3 && this.__h.push(n3), A(this));
  }, C.prototype.render = S, i = [], o = "function" == typeof Promise ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, e = function(n3, l5) {
    return n3.__v.__b - l5.__v.__b;
  }, H.__r = 0, f = Math.random().toString(8), c = "__d" + f, a = "__a" + f, s = /(PointerCapture)$|Capture$/i, h = 0, p = V(false), v = V(true), y = 0;

  // ../../node_modules/preact/hooks/dist/hooks.module.js
  var t2;
  var r2;
  var u2;
  var i2;
  var o2 = 0;
  var f2 = [];
  var c2 = l;
  var e2 = c2.__b;
  var a2 = c2.__r;
  var v2 = c2.diffed;
  var l2 = c2.__c;
  var m2 = c2.unmount;
  var p2 = c2.__;
  function s2(n3, t4) {
    c2.__h && c2.__h(r2, n3, o2 || t4), o2 = 0;
    var u5 = r2.__H || (r2.__H = { __: [], __h: [] });
    return n3 >= u5.__.length && u5.__.push({}), u5.__[n3];
  }
  function d2(n3) {
    return o2 = 1, y2(D2, n3);
  }
  function y2(n3, u5, i4) {
    var o4 = s2(t2++, 2);
    if (o4.t = n3, !o4.__c && (o4.__ = [i4 ? i4(u5) : D2(void 0, u5), function(n4) {
      var t4 = o4.__N ? o4.__N[0] : o4.__[0], r4 = o4.t(t4, n4);
      t4 !== r4 && (o4.__N = [r4, o4.__[1]], o4.__c.setState({}));
    }], o4.__c = r2, !r2.__f)) {
      var f5 = function(n4, t4, r4) {
        if (!o4.__c.__H) return true;
        var u6 = false, i5 = o4.__c.props !== n4;
        if (o4.__c.__H.__.some(function(n5) {
          if (n5.__N) {
            u6 = true;
            var t5 = n5.__[0];
            n5.__ = n5.__N, n5.__N = void 0, t5 !== n5.__[0] && (i5 = true);
          }
        }), c4) {
          var f6 = c4.call(this, n4, t4, r4);
          return u6 ? f6 || i5 : f6;
        }
        return !u6 || i5;
      };
      r2.__f = true;
      var c4 = r2.shouldComponentUpdate, e4 = r2.componentWillUpdate;
      r2.componentWillUpdate = function(n4, t4, r4) {
        if (this.__e) {
          var u6 = c4;
          c4 = void 0, f5(n4, t4, r4), c4 = u6;
        }
        e4 && e4.call(this, n4, t4, r4);
      }, r2.shouldComponentUpdate = f5;
    }
    return o4.__N || o4.__;
  }
  function h2(n3, u5) {
    var i4 = s2(t2++, 3);
    !c2.__s && C2(i4.__H, u5) && (i4.__ = n3, i4.u = u5, r2.__H.__h.push(i4));
  }
  function A2(n3) {
    return o2 = 5, T2(function() {
      return { current: n3 };
    }, []);
  }
  function T2(n3, r4) {
    var u5 = s2(t2++, 7);
    return C2(u5.__H, r4) && (u5.__ = n3(), u5.__H = r4, u5.__h = n3), u5.__;
  }
  function j2() {
    for (var n3; n3 = f2.shift(); ) {
      var t4 = n3.__H;
      if (n3.__P && t4) try {
        t4.__h.some(z2), t4.__h.some(B2), t4.__h = [];
      } catch (r4) {
        t4.__h = [], c2.__e(r4, n3.__v);
      }
    }
  }
  c2.__b = function(n3) {
    r2 = null, e2 && e2(n3);
  }, c2.__ = function(n3, t4) {
    n3 && t4.__k && t4.__k.__m && (n3.__m = t4.__k.__m), p2 && p2(n3, t4);
  }, c2.__r = function(n3) {
    a2 && a2(n3), t2 = 0;
    var i4 = (r2 = n3.__c).__H;
    i4 && (u2 === r2 ? (i4.__h = [], r2.__h = [], i4.__.some(function(n4) {
      n4.__N && (n4.__ = n4.__N), n4.u = n4.__N = void 0;
    })) : (i4.__h.some(z2), i4.__h.some(B2), i4.__h = [], t2 = 0)), u2 = r2;
  }, c2.diffed = function(n3) {
    v2 && v2(n3);
    var t4 = n3.__c;
    t4 && t4.__H && (t4.__H.__h.length && (1 !== f2.push(t4) && i2 === c2.requestAnimationFrame || ((i2 = c2.requestAnimationFrame) || w2)(j2)), t4.__H.__.some(function(n4) {
      n4.u && (n4.__H = n4.u, n4.u = void 0);
    })), u2 = r2 = null;
  }, c2.__c = function(n3, t4) {
    t4.some(function(n4) {
      try {
        n4.__h.some(z2), n4.__h = n4.__h.filter(function(n5) {
          return !n5.__ || B2(n5);
        });
      } catch (r4) {
        t4.some(function(n5) {
          n5.__h && (n5.__h = []);
        }), t4 = [], c2.__e(r4, n4.__v);
      }
    }), l2 && l2(n3, t4);
  }, c2.unmount = function(n3) {
    m2 && m2(n3);
    var t4, r4 = n3.__c;
    r4 && r4.__H && (r4.__H.__.some(function(n4) {
      try {
        z2(n4);
      } catch (n5) {
        t4 = n5;
      }
    }), r4.__H = void 0, t4 && c2.__e(t4, r4.__v));
  };
  var k2 = "function" == typeof requestAnimationFrame;
  function w2(n3) {
    var t4, r4 = function() {
      clearTimeout(u5), k2 && cancelAnimationFrame(t4), setTimeout(n3);
    }, u5 = setTimeout(r4, 35);
    k2 && (t4 = requestAnimationFrame(r4));
  }
  function z2(n3) {
    var t4 = r2, u5 = n3.__c;
    "function" == typeof u5 && (n3.__c = void 0, u5()), r2 = t4;
  }
  function B2(n3) {
    var t4 = r2;
    n3.__c = n3.__(), r2 = t4;
  }
  function C2(n3, t4) {
    return !n3 || n3.length !== t4.length || t4.some(function(t5, r4) {
      return t5 !== n3[r4];
    });
  }
  function D2(n3, t4) {
    return "function" == typeof t4 ? t4(n3) : t4;
  }

  // ../../node_modules/@preact/signals-core/dist/signals-core.module.js
  var i3 = /* @__PURE__ */ Symbol.for("preact-signals");
  function t3() {
    if (!(v3 > 1)) {
      var i4, t4 = false;
      !(function() {
        var i5 = c3;
        c3 = void 0;
        while (void 0 !== i5) {
          var t5 = i5.S;
          if (t5.v === i5.v) {
            for (var n4 = t5.t; void 0 !== n4; n4 = n4.x) if (n4.i === i5.i) n4.i = t5.i;
          }
          i5 = i5.o;
        }
      })();
      while (void 0 !== h3) {
        var n3 = h3;
        h3 = void 0;
        s3++;
        while (void 0 !== n3) {
          var r4 = n3.u;
          n3.u = void 0;
          n3.f &= -3;
          if (!(8 & n3.f) && w3(n3)) try {
            n3.c();
          } catch (n4) {
            if (!t4) {
              i4 = n4;
              t4 = true;
            }
          }
          n3 = r4;
        }
      }
      s3 = 0;
      v3--;
      if (t4) throw i4;
    } else v3--;
  }
  function n2(i4) {
    if (v3 > 0) return i4();
    e3 = ++u3;
    v3++;
    try {
      return i4();
    } finally {
      t3();
    }
  }
  var r3;
  var o3 = void 0;
  function f3(i4) {
    var t4 = o3, n3 = r3;
    o3 = void 0;
    r3 = void 0;
    try {
      return i4();
    } finally {
      o3 = t4;
      r3 = n3;
    }
  }
  var h3 = void 0;
  var v3 = 0;
  var s3 = 0;
  var u3 = 0;
  var e3 = 0;
  var c3 = void 0;
  var d3 = 0;
  function a3(i4) {
    if (void 0 !== o3) {
      var t4 = i4.n;
      if (void 0 === t4 || t4.t !== o3) {
        t4 = { i: 0, S: i4, p: o3.s, n: void 0, t: o3, e: void 0, x: void 0, r: t4 };
        if (void 0 !== o3.s) o3.s.n = t4;
        o3.s = t4;
        i4.n = t4;
        if (32 & o3.f) i4.S(t4);
        return t4;
      } else if (-1 === t4.i) {
        t4.i = 0;
        if (void 0 !== t4.n) {
          t4.n.p = t4.p;
          if (void 0 !== t4.p) t4.p.n = t4.n;
          t4.p = o3.s;
          t4.n = void 0;
          o3.s.n = t4;
          o3.s = t4;
        }
        return t4;
      }
    }
  }
  function l3(i4, t4) {
    this.v = i4;
    this.i = 0;
    this.n = void 0;
    this.t = void 0;
    this.l = 0;
    this.W = null == t4 ? void 0 : t4.watched;
    this.Z = null == t4 ? void 0 : t4.unwatched;
    this.name = null == t4 ? void 0 : t4.name;
  }
  l3.prototype.brand = i3;
  l3.prototype.h = function() {
    return true;
  };
  l3.prototype.S = function(i4) {
    var t4 = this, n3 = this.t;
    if (n3 !== i4 && void 0 === i4.e) {
      i4.x = n3;
      this.t = i4;
      if (void 0 !== n3) n3.e = i4;
      else f3(function() {
        var i5;
        null == (i5 = t4.W) || i5.call(t4);
      });
    }
  };
  l3.prototype.U = function(i4) {
    var t4 = this;
    if (void 0 !== this.t) {
      var n3 = i4.e, r4 = i4.x;
      if (void 0 !== n3) {
        n3.x = r4;
        i4.e = void 0;
      }
      if (void 0 !== r4) {
        r4.e = n3;
        i4.x = void 0;
      }
      if (i4 === this.t) {
        this.t = r4;
        if (void 0 === r4) f3(function() {
          var i5;
          null == (i5 = t4.Z) || i5.call(t4);
        });
      }
    }
  };
  l3.prototype.subscribe = function(i4) {
    var t4 = this;
    return j3(function() {
      var n3 = t4.value;
      f3(function() {
        return i4(n3);
      });
    }, { name: "sub" });
  };
  l3.prototype.valueOf = function() {
    return this.value;
  };
  l3.prototype.toString = function() {
    return this.value + "";
  };
  l3.prototype.toJSON = function() {
    return this.value;
  };
  l3.prototype.peek = function() {
    var i4 = this;
    return f3(function() {
      return i4.value;
    });
  };
  Object.defineProperty(l3.prototype, "value", { get: function() {
    var i4 = a3(this);
    if (void 0 !== i4) i4.i = this.i;
    return this.v;
  }, set: function(i4) {
    if (i4 !== this.v) {
      if (s3 > 100) throw new Error("Cycle detected");
      !(function(i5) {
        if (0 !== v3 && 0 === s3) {
          if (i5.l !== e3) {
            i5.l = e3;
            c3 = { S: i5, v: i5.v, i: i5.i, o: c3 };
          }
        }
      })(this);
      this.v = i4;
      this.i++;
      d3++;
      v3++;
      try {
        for (var n3 = this.t; void 0 !== n3; n3 = n3.x) n3.t.N();
      } finally {
        t3();
      }
    }
  } });
  function y3(i4, t4) {
    return new l3(i4, t4);
  }
  function w3(i4) {
    for (var t4 = i4.s; void 0 !== t4; t4 = t4.n) if (t4.S.i !== t4.i || !t4.S.h() || t4.S.i !== t4.i) return true;
    return false;
  }
  function _2(i4) {
    for (var t4 = i4.s; void 0 !== t4; t4 = t4.n) {
      var n3 = t4.S.n;
      if (void 0 !== n3) t4.r = n3;
      t4.S.n = t4;
      t4.i = -1;
      if (void 0 === t4.n) {
        i4.s = t4;
        break;
      }
    }
  }
  function b2(i4) {
    var t4 = i4.s, n3 = void 0;
    while (void 0 !== t4) {
      var r4 = t4.p;
      if (-1 === t4.i) {
        t4.S.U(t4);
        if (void 0 !== r4) r4.n = t4.n;
        if (void 0 !== t4.n) t4.n.p = r4;
      } else n3 = t4;
      t4.S.n = t4.r;
      if (void 0 !== t4.r) t4.r = void 0;
      t4 = r4;
    }
    i4.s = n3;
  }
  function p3(i4, t4) {
    l3.call(this, void 0, t4);
    this.x = i4;
    this.s = void 0;
    this.g = d3 - 1;
    this.f = 4;
  }
  p3.prototype = new l3();
  p3.prototype.h = function() {
    this.f &= -3;
    if (1 & this.f) return false;
    if (32 == (36 & this.f)) return true;
    this.f &= -5;
    if (this.g === d3) return true;
    this.g = d3;
    this.f |= 1;
    if (this.i > 0 && !w3(this)) {
      this.f &= -2;
      return true;
    }
    var i4 = o3;
    try {
      _2(this);
      o3 = this;
      var t4 = this.x();
      if (16 & this.f || this.v !== t4 || 0 === this.i) {
        this.v = t4;
        this.f &= -17;
        this.i++;
      }
    } catch (i5) {
      this.v = i5;
      this.f |= 16;
      this.i++;
    }
    o3 = i4;
    b2(this);
    this.f &= -2;
    return true;
  };
  p3.prototype.S = function(i4) {
    if (void 0 === this.t) {
      this.f |= 36;
      for (var t4 = this.s; void 0 !== t4; t4 = t4.n) t4.S.S(t4);
    }
    l3.prototype.S.call(this, i4);
  };
  p3.prototype.U = function(i4) {
    if (void 0 !== this.t) {
      l3.prototype.U.call(this, i4);
      if (void 0 === this.t) {
        this.f &= -33;
        for (var t4 = this.s; void 0 !== t4; t4 = t4.n) t4.S.U(t4);
      }
    }
  };
  p3.prototype.N = function() {
    if (!(2 & this.f)) {
      this.f |= 6;
      for (var i4 = this.t; void 0 !== i4; i4 = i4.x) i4.t.N();
    }
  };
  Object.defineProperty(p3.prototype, "value", { get: function() {
    if (1 & this.f) throw new Error("Cycle detected");
    var i4 = a3(this);
    this.h();
    if (void 0 !== i4) i4.i = this.i;
    if (16 & this.f) throw this.v;
    return this.v;
  } });
  function g2(i4, t4) {
    return new p3(i4, t4);
  }
  function S2(i4) {
    var n3 = i4.m;
    i4.m = void 0;
    if ("function" == typeof n3) {
      v3++;
      var r4 = o3;
      o3 = void 0;
      try {
        n3();
      } catch (t4) {
        i4.f &= -2;
        i4.f |= 8;
        m3(i4);
        throw t4;
      } finally {
        o3 = r4;
        t3();
      }
    }
  }
  function m3(i4) {
    for (var t4 = i4.s; void 0 !== t4; t4 = t4.n) t4.S.U(t4);
    i4.x = void 0;
    i4.s = void 0;
    S2(i4);
  }
  function x2(i4) {
    if (o3 !== this) throw new Error("Out-of-order effect");
    b2(this);
    o3 = i4;
    this.f &= -2;
    if (8 & this.f) m3(this);
    t3();
  }
  function E2(i4, t4) {
    this.x = i4;
    this.m = void 0;
    this.s = void 0;
    this.u = void 0;
    this.f = 32;
    this.name = null == t4 ? void 0 : t4.name;
    if (r3) r3.push(this);
  }
  E2.prototype.c = function() {
    var i4 = this.S();
    try {
      if (8 & this.f) return;
      if (void 0 === this.x) return;
      var t4 = this.x();
      if ("function" == typeof t4) this.m = t4;
    } finally {
      i4();
    }
  };
  E2.prototype.S = function() {
    if (1 & this.f) throw new Error("Cycle detected");
    this.f |= 1;
    this.f &= -9;
    S2(this);
    _2(this);
    v3++;
    var i4 = o3;
    o3 = this;
    return x2.bind(this, i4);
  };
  E2.prototype.N = function() {
    if (!(2 & this.f)) {
      this.f |= 2;
      this.u = h3;
      h3 = this;
    }
  };
  E2.prototype.d = function() {
    this.f |= 8;
    if (!(1 & this.f)) m3(this);
  };
  E2.prototype.dispose = function() {
    this.d();
  };
  function j3(i4, t4) {
    var n3 = new E2(i4, t4);
    try {
      n3.c();
    } catch (i5) {
      n3.d();
      throw i5;
    }
    var r4 = n3.d.bind(n3);
    r4[Symbol.dispose] = r4;
    return r4;
  }

  // ../../node_modules/@preact/signals/dist/signals.module.js
  var l4;
  var d4;
  var h4;
  var p4 = "undefined" != typeof window && !!window.__PREACT_SIGNALS_DEVTOOLS__;
  var _3 = [];
  j3(function() {
    l4 = this.N;
  })();
  function g3(i4, r4) {
    l[i4] = r4.bind(null, l[i4] || function() {
    });
  }
  function b3(i4) {
    if (h4) {
      var n3 = h4;
      h4 = void 0;
      n3();
    }
    h4 = i4 && i4.S();
  }
  function y4(i4) {
    var n3 = this, t4 = i4.data, o4 = useSignal(t4);
    o4.value = t4;
    var e4 = T2(function() {
      var i5 = n3, t5 = n3.__v;
      while (t5 = t5.__) if (t5.__c) {
        t5.__c.__$f |= 4;
        break;
      }
      var f5 = g2(function() {
        var i6 = o4.value.value;
        return 0 === i6 ? 0 : true === i6 ? "" : i6 || "";
      }), e5 = g2(function() {
        return !Array.isArray(f5.value) && !t(f5.value);
      }), a5 = j3(function() {
        this.N = F;
        if (e5.value) {
          var n4 = f5.value;
          if (i5.__v && i5.__v.__e && 3 === i5.__v.__e.nodeType) i5.__v.__e.data = n4;
        }
      }), v5 = n3.__$u.d;
      n3.__$u.d = function() {
        a5();
        v5.call(this);
      };
      return [e5, f5];
    }, []), a4 = e4[0], v4 = e4[1];
    return a4.value ? v4.peek() : v4.value;
  }
  y4.displayName = "ReactiveTextNode";
  Object.defineProperties(l3.prototype, { constructor: { configurable: true, value: void 0 }, type: { configurable: true, value: y4 }, props: { configurable: true, get: function() {
    var i4 = this;
    return { data: { get value() {
      return i4.value;
    } } };
  } }, __b: { configurable: true, value: 1 } });
  g3("__b", function(i4, n3) {
    if ("string" == typeof n3.type) {
      var r4, t4 = n3.props;
      for (var f5 in t4) if ("children" !== f5) {
        var o4 = t4[f5];
        if (o4 instanceof l3) {
          if (!r4) n3.__np = r4 = {};
          r4[f5] = o4;
          t4[f5] = o4.peek();
        }
      }
    }
    i4(n3);
  });
  g3("__r", function(i4, n3) {
    i4(n3);
    if (n3.type !== S) {
      b3();
      var r4, f5 = n3.__c;
      if (f5) {
        f5.__$f &= -2;
        if (void 0 === (r4 = f5.__$u)) f5.__$u = r4 = (function(i5, n4) {
          var r5;
          j3(function() {
            r5 = this;
          }, { name: n4 });
          r5.c = i5;
          return r5;
        })(function() {
          var i5;
          if (p4) null == (i5 = r4.y) || i5.call(r4);
          f5.__$f |= 1;
          f5.setState({});
        }, "function" == typeof n3.type ? n3.type.displayName || n3.type.name : "");
      }
      d4 = f5;
      b3(r4);
    }
  });
  g3("__e", function(i4, n3, r4, t4) {
    b3();
    d4 = void 0;
    i4(n3, r4, t4);
  });
  g3("diffed", function(i4, n3) {
    b3();
    d4 = void 0;
    var r4;
    if ("string" == typeof n3.type && (r4 = n3.__e)) {
      var t4 = n3.__np, f5 = n3.props, o4 = r4.U;
      if (o4) for (var e4 in o4) {
        var u5 = o4[e4];
        if (!(void 0 === u5 || t4 && e4 in t4)) {
          u5.d();
          o4[e4] = void 0;
        }
      }
      if (t4) {
        if (!o4) {
          o4 = {};
          r4.U = o4;
        }
        for (var a4 in t4) {
          var c4 = o4[a4], v4 = t4[a4];
          if (void 0 === c4) {
            c4 = w4(r4, a4, v4, f5);
            o4[a4] = c4;
          } else c4.o(v4, f5);
        }
      }
    }
    i4(n3);
  });
  function w4(i4, n3, r4, t4) {
    var f5 = n3 in i4 && void 0 === i4.ownerSVGElement, o4 = y3(r4);
    return { o: function(i5, n4) {
      o4.value = i5;
      t4 = n4;
    }, d: j3(function() {
      this.N = F;
      var r5 = o4.value.value;
      if (t4[n3] !== r5) {
        t4[n3] = r5;
        if (f5) i4[n3] = r5;
        else if (null != r5 && (false !== r5 || "-" === n3[4])) i4.setAttribute(n3, r5);
        else i4.removeAttribute(n3);
      }
    }) };
  }
  g3("unmount", function(i4, n3) {
    if ("string" == typeof n3.type) {
      var r4 = n3.__e;
      if (r4) {
        var t4 = r4.U;
        if (t4) {
          r4.U = void 0;
          for (var f5 in t4) {
            var o4 = t4[f5];
            if (o4) o4.d();
          }
        }
      }
      var e4 = n3.__np;
      if (e4) {
        var u5 = n3.props;
        for (var a4 in e4) u5[a4] = e4[a4];
      }
      n3.__np = void 0;
    } else {
      var c4 = n3.__c;
      if (c4) {
        var v4 = c4.__$u;
        if (v4) {
          c4.__$u = void 0;
          v4.d();
        }
      }
    }
    i4(n3);
  });
  g3("__h", function(i4, n3, r4, t4) {
    if (t4 < 3 || 9 === t4) n3.__$f |= 2;
    i4(n3, r4, t4);
  });
  C.prototype.shouldComponentUpdate = function(i4, n3) {
    if (this.__R) return true;
    var r4 = this.__$u, t4 = r4 && void 0 !== r4.s;
    for (var f5 in n3) return true;
    if (this.__f || "boolean" == typeof this.u && true === this.u) {
      var o4 = 2 & this.__$f;
      if (!(t4 || o4 || 4 & this.__$f)) return true;
      if (1 & this.__$f) return true;
    } else {
      if (!(t4 || 4 & this.__$f)) return true;
      if (3 & this.__$f) return true;
    }
    for (var e4 in i4) if ("__source" !== e4 && i4[e4] !== this.props[e4]) return true;
    for (var u5 in this.props) if (!(u5 in i4)) return true;
    return false;
  };
  function useSignal(i4, n3) {
    return T2(function() {
      return y3(i4, n3);
    }, []);
  }
  var q2 = function(i4) {
    queueMicrotask(function() {
      queueMicrotask(i4);
    });
  };
  function x3() {
    n2(function() {
      var i4;
      while (i4 = _3.shift()) l4.call(i4);
    });
  }
  function F() {
    if (1 === _3.push(this)) (l.requestAnimationFrame || q2)(x3);
  }

  // ../../node_modules/@shopify/ui-extensions/build/esm/preact.mjs
  var shopify2 = globalThis.shopify;
  if (shopify2 && typeof shopify2.setSignals === "function") {
    shopify2.setSignals(l3);
  }

  // ../../node_modules/@shopify/ui-extensions/build/esm/surfaces/checkout/preact/errors.mjs
  var CheckoutUIExtensionError = class extends Error {
    constructor(...args) {
      super(...args);
      this.name = "CheckoutUIExtensionError";
    }
  };

  // ../../node_modules/@shopify/ui-extensions/build/esm/surfaces/checkout/preact/api.mjs
  function useApi(_target) {
    const api = globalThis === null || globalThis === void 0 ? void 0 : globalThis.shopify;
    if (!api) {
      throw new CheckoutUIExtensionError("You can only call this hook when running as a checkout UI extension on at least API version 2025-10.");
    }
    return api;
  }

  // ../../node_modules/@shopify/ui-extensions/build/esm/surfaces/checkout/preact/subscription.mjs
  function useSubscription(subscription) {
    const [, setValue] = d2(subscription.value);
    h2(() => {
      let didUnsubscribe = false;
      const checkForUpdates = (newValue) => {
        if (didUnsubscribe) {
          return;
        }
        setValue(newValue);
      };
      const unsubscribe = subscription.subscribe(checkForUpdates);
      checkForUpdates(subscription.value);
      return () => {
        didUnsubscribe = true;
        unsubscribe();
      };
    }, [subscription]);
    return subscription.value;
  }

  // ../../node_modules/@shopify/ui-extensions/build/esm/surfaces/checkout/preact/attributes.mjs
  function useAttributes() {
    return useSubscription(useApi().attributes);
  }

  // ../../node_modules/@shopify/ui-extensions/build/esm/surfaces/checkout/preact/buyer-journey.mjs
  function useBuyerJourneyIntercept(interceptor) {
    const api = useApi();
    const interceptorRef = A2(interceptor);
    interceptorRef.current = interceptor;
    return h2(() => {
      const teardownPromise = api.buyerJourney.intercept((interceptorProps) => interceptorRef.current(interceptorProps));
      return () => {
        teardownPromise.then((teardown) => teardown()).catch(() => {
        });
      };
    }, [api.buyerJourney]);
  }

  // ../../node_modules/@shopify/ui-extensions/build/esm/surfaces/checkout/preact/storage.mjs
  function useStorage() {
    return useApi().storage;
  }

  // ../../node_modules/preact/jsx-runtime/dist/jsxRuntime.module.js
  var f4 = 0;
  function u4(e4, t4, n3, o4, i4, u5) {
    t4 || (t4 = {});
    var a4, c4, p5 = t4;
    if ("ref" in p5) for (c4 in p5 = {}, t4) "ref" == c4 ? a4 = t4[c4] : p5[c4] = t4[c4];
    var l5 = { type: e4, props: p5, key: n3, ref: a4, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --f4, __i: -1, __u: 0, __source: i4, __self: u5 };
    if ("function" == typeof e4 && (a4 = e4.defaultProps)) for (c4 in a4) void 0 === p5[c4] && (p5[c4] = a4[c4]);
    return l.vnode && l.vnode(l5), l5;
  }

  // src/Checkout.jsx
  var Checkout_default = async () => {
    R(/* @__PURE__ */ u4(Extension, {}), document.body);
  };
  function Extension() {
    const modalRef = A2(null);
    const storage = useStorage();
    const attributes = useAttributes();
    const bank_url = "https://pwt.ashcorp-api.com";
    const PROVIDUS_PWT = "Providus (Pay With Transfer)";
    const [paymentType, setPaymentType] = d2(shopify.selectedPaymentOptions.value);
    const [isProvidusPaymentType, setIsProvidusPaymentType] = d2(false);
    const [isPwtComplete, setPwtComplete] = d2(false);
    const [bigData, setBigData] = d2({
      first_name: "",
      last_name: "",
      accountNumber: "",
      reference: "",
      shippingAmount: 0,
      date: null,
      confirmed: false
    });
    const total = shopify.cost.totalAmount.value.amount;
    const currency = shopify.cost.totalAmount.value.currencyCode;
    const [timeLeft, setTimeLeft] = d2(0);
    const [VAavailable, setVAavailable] = d2(false);
    const [loading, setLoading] = d2(false);
    const [canBlock, setCanBlock] = d2(true);
    const bank = shopify.shop?.name === "ashluxe-demo" ? "gt" : "providus";
    const store = shopify.shop?.name;
    const timeRef = A2(0);
    const [showError, setShowError] = d2(false);
    const [errorMsg, setErrorMsg] = d2("Complete your payment before proceeding.");
    const [isManualPayment, setIsManualPayment] = d2(false);
    const [chosenShippingAmount, setChosenShippingAmount] = d2(0);
    h2(() => {
      console.log("THE BANK NAME - ", bank, shopify?.shop);
      async function fetchPwtReference() {
        const storedDetails = JSON.parse(await storage.read("payment_details")) || null;
        if (storedDetails && storedDetails?.confirmed) {
          setBigData(storedDetails);
          setVAavailable(true);
          setPwtComplete(true);
          setTimeLeft(0);
          timeRef.current = 0;
        }
      }
      fetchPwtReference();
    }, []);
    const paymentOptions = shopify.selectedPaymentOptions;
    h2(() => {
      const manualSelected = shopify.selectedPaymentOptions.value.some(
        (option) => option.type === "manualPayment"
      );
      setIsManualPayment(manualSelected);
    }, [paymentOptions.value]);
    h2(() => {
      setChosenShippingAmount(parseFloat(`${shopify?.cost?.totalShippingAmount?.value?.amount}`) || 0);
      setShowError(false);
      setErrorMsg("");
    }, [shopify?.cost?.totalShippingAmount?.value?.amount]);
    h2(() => {
      if (VAavailable === true) {
        const interval = setInterval(() => {
          timeRef.current -= 1;
          setTimeLeft(timeRef.current);
          if (timeRef.current <= 0) {
            clearInterval(interval);
            if (!isPwtComplete) {
              setVAavailable(false);
              setShowError(false);
            }
          }
        }, 1e3);
        return () => clearInterval(interval);
      }
    }, [VAavailable, isPwtComplete]);
    h2(() => {
      if (!isManualPayment || !VAavailable || isPwtComplete) return;
      const interval = setInterval(async () => {
        try {
          const confirmPaymentApi = `${bank_url}/api/confirm`;
          const response = await fetch(confirmPaymentApi, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              accountNumber: bigData?.accountNumber,
              reference: bigData?.reference,
              checkoutToken: shopify.checkoutToken.value,
              store,
              bank
            })
          });
          if (!response.ok) return;
          const data = await response.json();
          if (data?.requestSuccessful) {
            if (bigData?.reference) {
              await shopify.applyAttributeChange({
                key: "pwt_reference",
                type: "updateAttribute",
                value: `${bigData?.reference}`
              });
              if (data?.data?.session_id) {
                await shopify.applyAttributeChange({
                  key: "pwt_session_id",
                  type: "updateAttribute",
                  value: `${data?.data?.session_id}`
                });
              }
            }
            await storage.write("payment_details", JSON.stringify({
              ...bigData,
              confirmed: true
            }));
            setPwtComplete(true);
            setTimeLeft(0);
            timeRef.current = 0;
            clearInterval(interval);
          }
        } catch (error) {
          setLoading(false);
        } finally {
          setLoading(false);
        }
      }, 1e4);
      return () => clearInterval(interval);
    }, [VAavailable]);
    useBuyerJourneyIntercept(
      async ({ canBlockProgress }) => {
        setCanBlock(canBlockProgress);
        console.log("[Can block progress] - (paym details, can block, ispwtcomplete, ismanualpayment, shipping at payment, selected shipping)\n\n", JSON.parse(await storage.read("payment_details")), canBlockProgress, isPwtComplete, isManualPayment, bigData?.shippingAmount, chosenShippingAmount);
        if (!canBlockProgress) {
          return { behavior: "allow" };
        }
        if (isManualPayment && !isPwtComplete) {
          return {
            behavior: "block",
            reason: "Manual Transaction Incomplete!",
            perform: (result) => {
              if (result.behavior === "block") {
                setShowError(true);
                setErrorMsg("Complete your payment before proceeding.");
              }
            }
          };
        }
        if (isManualPayment && chosenShippingAmount !== bigData?.shippingAmount) {
          return {
            behavior: "block",
            reason: "Shipping method changed!",
            perform: (result) => {
              if (result.behavior === "block") {
                setShowError(true);
                setErrorMsg(`Please select the shipping fees of ${bigData?.shippingAmount} initially chosen during payment.`);
              }
            }
          };
        }
        return {
          behavior: "allow",
          perform: () => {
            setShowError(false);
          }
        };
      }
    );
    if (shopify.selectedPaymentOptions.value.some(
      (option) => option.type === "manualPayment"
    )) {
      return /* @__PURE__ */ u4("s-box", { background: "base", children: [
        !VAavailable && /* @__PURE__ */ u4("s-grid-item", { gridColumn: "span 2", children: /* @__PURE__ */ u4(
          "s-button",
          {
            inlineSize: "fill",
            variant: "secondary",
            loading,
            onClick: generateVA,
            children: "Generate Account"
          }
        ) }),
        VAavailable && isPwtComplete && /* @__PURE__ */ u4("s-banner", { heading: "Payment successful, proceed to complete your order!", tone: "success" }),
        VAavailable && !isPwtComplete && /* @__PURE__ */ u4("s-box", { padding: "base", background: "subdued", borderRadius: "base", children: [
          /* @__PURE__ */ u4("s-paragraph", { children: [
            "Send ",
            currency,
            " ",
            total,
            " into the following account."
          ] }),
          /* @__PURE__ */ u4("s-paragraph", { children: "Click on the details to copy" }),
          /* @__PURE__ */ u4(NOverlay, {})
        ] }),
        showError && /* @__PURE__ */ u4("s-box", { padding: "base none", children: /* @__PURE__ */ u4("s-banner", { tone: "critical", children: errorMsg }) })
      ] });
    }
    h2(() => {
      setPaymentType(shopify.selectedPaymentOptions.value);
      if (paymentType[0]?.type === "manualPayment") {
        setIsProvidusPaymentType(true);
      } else {
        setIsProvidusPaymentType(false);
      }
    }, [paymentType]);
    if (!shopify.instructions.value.attributes.canUpdateAttributes) {
      return /* @__PURE__ */ u4("s-banner", { heading: "providus-pwt-only", tone: "warning", children: shopify.i18n.translate("attributeChangesAreNotSupported") });
    }
    function NOverlay() {
      return /* @__PURE__ */ u4(S, { children: [
        /* @__PURE__ */ u4("s-grid", { gridTemplateColumns: "1fr", gap: "base", padding: "base none base none", children: [
          /* @__PURE__ */ u4("s-grid-item", { gridColumn: "span 6", padding: "small", background: "base", borderRadius: "base", children: [
            /* @__PURE__ */ u4("s-clickable", { commandFor: "bank-name", padding: "none small none none", borderRadius: "base", children: [
              /* @__PURE__ */ u4("s-paragraph", { type: "small", children: "Bank Name" }),
              /* @__PURE__ */ u4("s-text", { type: "strong", children: "Providus" })
            ] }),
            /* @__PURE__ */ u4("s-clipboard-item", { id: "bank-name", text: "Providus" })
          ] }),
          /* @__PURE__ */ u4("s-grid-item", { gridColumn: "span 6", padding: "small", background: "base", borderRadius: "base", children: [
            /* @__PURE__ */ u4("s-clickable", { commandFor: "bank-cn", padding: "none small none none", borderRadius: "base", children: [
              /* @__PURE__ */ u4("s-paragraph", { type: "small", children: "Account Name" }),
              /* @__PURE__ */ u4("s-text", { type: "strong", children: "ASHLUXURY FASHION PR" })
            ] }),
            /* @__PURE__ */ u4("s-clipboard-item", { id: "bank-cn", text: "ASHLUXURY FASHION PR" })
          ] }),
          /* @__PURE__ */ u4("s-grid-item", { gridColumn: "span 6", padding: "small", background: "base", borderRadius: "base", children: [
            /* @__PURE__ */ u4("s-paragraph", { type: "small", children: "Account Number" }),
            /* @__PURE__ */ u4("s-grid", { gridTemplateColumns: "1fr auto", justifyContent: "space-between", alignItems: "center", children: [
              /* @__PURE__ */ u4("s-grid-item", { children: [
                /* @__PURE__ */ u4("s-clickable", { blockSize: "24px", commandFor: "bank-van", padding: "none small none none", borderRadius: "base", children: /* @__PURE__ */ u4("s-text", { type: "strong", children: bigData?.accountNumber || "N/A" }) }),
                /* @__PURE__ */ u4("s-clipboard-item", { id: "bank-van", text: bigData?.accountNumber || "" })
              ] }),
              /* @__PURE__ */ u4("s-grid-item", { children: [
                /* @__PURE__ */ u4("s-clickable", { blockSize: "24px", commandFor: "bank-van", padding: "none small none none", borderRadius: "base", children: /* @__PURE__ */ u4("s-image", { inlineSize: "auto", aspectRatio: "1/1", src: "https://ashluxe-s3-bucket.s3.af-south-1.amazonaws.com/copy-icon.svg", alt: "Copy" }) }),
                /* @__PURE__ */ u4("s-clipboard-item", { id: "bank-van", text: bigData?.accountNumber || "" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ u4("s-grid-item", { gridColumn: "span 6", padding: "small", background: "base", borderRadius: "base", children: [
            /* @__PURE__ */ u4("s-clickable", { commandFor: "bank-name", padding: "none small none none", borderRadius: "base", children: [
              /* @__PURE__ */ u4("s-paragraph", { type: "small", children: "Amount" }),
              /* @__PURE__ */ u4("s-text", { type: "strong", children: [
                currency,
                " ",
                total
              ] })
            ] }),
            /* @__PURE__ */ u4("s-clipboard-item", { id: "bank-name", text: `${total}` })
          ] })
        ] }),
        /* @__PURE__ */ u4("s-grid", { gridTemplateColumns: "1fr", gap: "base", children: [
          /* @__PURE__ */ u4("s-paragraph", { children: [
            "This account is for this transaction only and expires in ",
            /* @__PURE__ */ u4("s-text", { tone: "success", children: formatTime(timeLeft) })
          ] }),
          /* @__PURE__ */ u4(
            "s-button",
            {
              variant: "primary",
              inlineSize: "fill",
              onClick: confirmPayment,
              loading,
              children: "I've sent the money"
            }
          ),
          /* @__PURE__ */ u4(
            "s-button",
            {
              variant: "secondary",
              inlineSize: "fill",
              tone: "critical",
              onClick: cancelPayment,
              children: "Cancel Payment"
            }
          ),
          /* @__PURE__ */ u4("s-paragraph", { children: [
            "Secured by ",
            /* @__PURE__ */ u4("s-text", { type: "strong", children: "Providus" })
          ] })
        ] })
      ] });
    }
    function Overlay() {
      return /* @__PURE__ */ u4("s-modal", { ref: modalRef, size: "large", id: "modal-1", heading: "Providus Transfer", children: [
        /* @__PURE__ */ u4("s-paragraph", { children: [
          "Transfer ",
          currency,
          " ",
          total,
          " to the account below"
        ] }),
        /* @__PURE__ */ u4("s-grid", { gridTemplateColumns: "1fr", gap: "base", padding: "base none base none", children: [
          /* @__PURE__ */ u4("s-grid-item", { gridColumn: "span 6", padding: "small", background: "subdued", borderRadius: "base", children: [
            /* @__PURE__ */ u4("s-clickable", { commandFor: "bank-name", padding: "none small none none", borderRadius: "base", children: [
              /* @__PURE__ */ u4("s-paragraph", { type: "small", children: "Bank Name" }),
              /* @__PURE__ */ u4("s-text", { type: "strong", children: "Providus" })
            ] }),
            /* @__PURE__ */ u4("s-clipboard-item", { id: "bank-name", text: "Providus" })
          ] }),
          /* @__PURE__ */ u4("s-grid-item", { gridColumn: "span 6", padding: "small", background: "subdued", borderRadius: "base", children: [
            /* @__PURE__ */ u4("s-clickable", { commandFor: "bank-van", padding: "none small none none", borderRadius: "base", children: [
              /* @__PURE__ */ u4("s-paragraph", { type: "small", children: "Account Number" }),
              /* @__PURE__ */ u4("s-text", { type: "strong", children: [
                bigData?.accountNumber,
                "99232011921"
              ] })
            ] }),
            /* @__PURE__ */ u4("s-clipboard-item", { id: "bank-van", text: "9977889339" })
          ] }),
          /* @__PURE__ */ u4("s-grid-item", { gridColumn: "span 6", padding: "small", background: "subdued", borderRadius: "base", children: [
            /* @__PURE__ */ u4("s-clickable", { commandFor: "bank-name", padding: "none small none none", borderRadius: "base", children: [
              /* @__PURE__ */ u4("s-paragraph", { type: "small", children: "Amount" }),
              /* @__PURE__ */ u4("s-text", { type: "strong", children: [
                currency,
                " ",
                total
              ] })
            ] }),
            /* @__PURE__ */ u4("s-clipboard-item", { id: "bank-name", text: `${total}` })
          ] })
        ] }),
        /* @__PURE__ */ u4("s-grid", { gridTemplateColumns: "1fr", gap: "base", children: [
          /* @__PURE__ */ u4("s-paragraph", { children: [
            "This account is for this transaction only and expires in ",
            /* @__PURE__ */ u4("s-text", { tone: "success", children: formatTime(timeLeft) })
          ] }),
          /* @__PURE__ */ u4("s-button", { inlineSize: "fill", children: "I've sent the money" }),
          /* @__PURE__ */ u4(
            "s-button",
            {
              variant: "primary",
              command: "--hide",
              commandFor: "modal-1",
              inlineSize: "fill",
              children: "Cancel Payment"
            }
          ),
          /* @__PURE__ */ u4("s-paragraph", { children: [
            "Secured by ",
            /* @__PURE__ */ u4("s-text", { type: "strong", children: "Providus" })
          ] })
        ] })
      ] });
    }
    function formatTime(seconds) {
      const m4 = Math.floor(seconds / 60).toString().padStart(2, "0");
      const s4 = (seconds % 60).toString().padStart(2, "0");
      return `${m4}:${s4}`;
    }
    ;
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
            "Content-Type": "application/json"
          },
          method: "POST",
          body: JSON.stringify({
            accountNumber: bigData?.accountNumber,
            reference: bigData?.reference,
            checkoutToken: shopify.checkoutToken.value,
            store,
            bank
          })
        });
        if (!response?.ok) return;
        const data = await response.json();
        if (data?.requestSuccessful) {
          if (bigData?.reference) {
            await shopify.applyAttributeChange({
              key: "pwt_reference",
              type: "updateAttribute",
              value: `${bigData?.reference}`
            });
            if (data?.data?.session_id) {
              await shopify.applyAttributeChange({
                key: "pwt_session_id",
                type: "updateAttribute",
                value: `${data?.data?.session_id}`
              });
            }
          }
          await storage.write("payment_details", JSON.stringify({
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
    async function generateVA() {
      setShowError(false);
      setErrorMsg("");
      const shippingAmount = parseFloat(`${shopify?.cost?.totalShippingAmount?.value?.amount}`) || 0;
      const { firstName, lastName, phone, address1, countryCode, city, zip } = shopify?.billingAddress?.value;
      if (!firstName || !lastName || // !phone || 
      !address1 || !countryCode || !city) {
        setShowError(true);
        setErrorMsg("Complete your billing address before continuing.");
        return;
      }
      setLoading(true);
      setShowError(false);
      const vaGenerateApi = `${bank_url}/api/accounts`;
      try {
        const response = await fetch(`${vaGenerateApi}`, {
          headers: {
            "Content-Type": "application/json"
          },
          method: "POST",
          body: JSON.stringify({
            customerName: shopify.buyerIdentity.customer?.value?.lastName || lastName || "Anonymous",
            customerId: stripGID(shopify.buyerIdentity.customer?.value?.id) || "Anonymous",
            email: stripGID(shopify.buyerIdentity.customer?.value?.email) || "Anonymous",
            amount: shopify.cost.totalAmount.value.amount,
            shippingAmount,
            currency: shopify.cost.totalAmount.value.currencyCode,
            checkoutToken: shopify.checkoutToken.value,
            store,
            bank
          })
        });
        if (!response.ok) {
          throw new Error(`Failed to load: ${response.statusText}`);
        }
        const data = await response.json();
        const newBigData = {
          ...bigData,
          accountNumber: data?.data?.account_number,
          reference: data?.data?.initiationTranRef,
          shippingAmount,
          date: data?.data?.date,
          confirmed: false
        };
        setBigData({ ...newBigData });
        await storage.write("payment_details", JSON.stringify(newBigData));
        timeRef.current = 10 * 60;
        setTimeLeft(10 * 60);
        setVAavailable(true);
        setLoading(false);
        setPwtComplete(false);
      } catch (error) {
        console.error("Error loading:", error);
        setVAavailable(false);
        setLoading(false);
      }
    }
  }
})();
