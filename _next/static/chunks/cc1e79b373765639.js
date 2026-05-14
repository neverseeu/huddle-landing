(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 98183, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    assign: function () {
      return s;
    },
    searchParamsToUrlQuery: function () {
      return i;
    },
    urlQueryToSearchParams: function () {
      return a;
    }
  };
  for (var o in n) Object.defineProperty(r, o, {
    enumerable: !0,
    get: n[o]
  });
  function i(e) {
    let t = {};
    for (let [r, n] of e.entries()) {
      let e = t[r];
      void 0 === e ? t[r] = n : Array.isArray(e) ? e.push(n) : t[r] = [e, n];
    }
    return t;
  }
  function l(e) {
    return "string" == typeof e ? e : ("number" != typeof e || isNaN(e)) && "boolean" != typeof e ? "" : String(e);
  }
  function a(e) {
    let t = new URLSearchParams();
    for (let [r, n] of Object.entries(e)) if (Array.isArray(n)) for (let e of n) t.append(r, l(e)); else t.set(r, l(n));
    return t;
  }
  function s(e, ...t) {
    for (let r of t) {
      for (let t of r.keys()) e.delete(t);
      for (let [t, n] of r.entries()) e.append(t, n);
    }
    return e;
  }
}, 95057, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    formatUrl: function () {
      return a;
    },
    formatWithValidation: function () {
      return c;
    },
    urlObjectKeys: function () {
      return s;
    }
  };
  for (var o in n) Object.defineProperty(r, o, {
    enumerable: !0,
    get: n[o]
  });
  let i = e.r(90809)._(e.r(98183)), l = /https?|ftp|gopher|file/;
  function a(e) {
    let {auth: t, hostname: r} = e, n = e.protocol || "", o = e.pathname || "", a = e.hash || "", s = e.query || "", c = !1;
    (t = t ? encodeURIComponent(t).replace(/%3A/i, ":") + "@" : "", e.host ? c = t + e.host : r && (c = t + (~r.indexOf(":") ? `[${r}]` : r), e.port && (c += ":" + e.port)), s && "object" == typeof s && (s = String(i.urlQueryToSearchParams(s))));
    let d = e.search || s && `?${s}` || "";
    return (n && !n.endsWith(":") && (n += ":"), e.slashes || (!n || l.test(n)) && !1 !== c ? (c = "//" + (c || ""), o && "/" !== o[0] && (o = "/" + o)) : c || (c = ""), a && "#" !== a[0] && (a = "#" + a), d && "?" !== d[0] && (d = "?" + d), o = o.replace(/[?#]/g, encodeURIComponent), d = d.replace("#", "%23"), `${n}${c}${o}${d}${a}`);
  }
  let s = ["auth", "hash", "host", "hostname", "href", "path", "pathname", "port", "protocol", "query", "search", "slashes"];
  function c(e) {
    return a(e);
  }
}, 18967, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    DecodeError: function () {
      return b;
    },
    MiddlewareNotFoundError: function () {
      return w;
    },
    MissingStaticPage: function () {
      return y;
    },
    NormalizeError: function () {
      return x;
    },
    PageNotFoundError: function () {
      return v;
    },
    SP: function () {
      return h;
    },
    ST: function () {
      return g;
    },
    WEB_VITALS: function () {
      return i;
    },
    execOnce: function () {
      return l;
    },
    getDisplayName: function () {
      return u;
    },
    getLocationOrigin: function () {
      return c;
    },
    getURL: function () {
      return d;
    },
    isAbsoluteUrl: function () {
      return s;
    },
    isResSent: function () {
      return f;
    },
    loadGetInitialProps: function () {
      return m;
    },
    normalizeRepeatedSlashes: function () {
      return p;
    },
    stringifyError: function () {
      return k;
    }
  };
  for (var o in n) Object.defineProperty(r, o, {
    enumerable: !0,
    get: n[o]
  });
  let i = ["CLS", "FCP", "FID", "INP", "LCP", "TTFB"];
  function l(e) {
    let t, r = !1;
    return (...n) => (r || (r = !0, t = e(...n)), t);
  }
  let a = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/, s = e => a.test(e);
  function c() {
    let {protocol: e, hostname: t, port: r} = window.location;
    return `${e}//${t}${r ? ":" + r : ""}`;
  }
  function d() {
    let {href: e} = window.location, t = c();
    return e.substring(t.length);
  }
  function u(e) {
    return "string" == typeof e ? e : e.displayName || e.name || "Unknown";
  }
  function f(e) {
    return e.finished || e.headersSent;
  }
  function p(e) {
    let t = e.split("?");
    return t[0].replace(/\\/g, "/").replace(/\/\/+/g, "/") + (t[1] ? `?${t.slice(1).join("?")}` : "");
  }
  async function m(e, t) {
    let r = t.res || t.ctx && t.ctx.res;
    if (!e.getInitialProps) return t.ctx && t.Component ? {
      pageProps: await m(t.Component, t.ctx)
    } : {};
    let n = await e.getInitialProps(t);
    if (r && f(r)) return n;
    if (!n) throw Object.defineProperty(Error(`"${u(e)}.getInitialProps()" should resolve to an object. But found "${n}" instead.`), "__NEXT_ERROR_CODE", {
      value: "E394",
      enumerable: !1,
      configurable: !0
    });
    return n;
  }
  let h = "u" > typeof performance, g = h && ["mark", "measure", "getEntriesByName"].every(e => "function" == typeof performance[e]);
  class b extends Error {}
  class x extends Error {}
  class v extends Error {
    constructor(e) {
      (super(), this.code = "ENOENT", this.name = "PageNotFoundError", this.message = `Cannot find module for page: ${e}`);
    }
  }
  class y extends Error {
    constructor(e, t) {
      (super(), this.message = `Failed to load static file for page: ${e} ${t}`);
    }
  }
  class w extends Error {
    constructor() {
      (super(), this.code = "ENOENT", this.message = "Cannot find the middleware module");
    }
  }
  function k(e) {
    return JSON.stringify({
      message: e.message,
      stack: e.stack
    });
  }
}, 73668, (e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "isLocalURL", {
    enumerable: !0,
    get: function () {
      return i;
    }
  }));
  let n = e.r(18967), o = e.r(52817);
  function i(e) {
    if (!(0, n.isAbsoluteUrl)(e)) return !0;
    try {
      let t = (0, n.getLocationOrigin)(), r = new URL(e, t);
      return r.origin === t && (0, o.hasBasePath)(r.pathname);
    } catch (e) {
      return !1;
    }
  }
}, 84508, (e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "errorOnce", {
    enumerable: !0,
    get: function () {
      return n;
    }
  }));
  let n = e => {};
}, 22016, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    default: function () {
      return b;
    },
    useLinkStatus: function () {
      return v;
    }
  };
  for (var o in n) Object.defineProperty(r, o, {
    enumerable: !0,
    get: n[o]
  });
  let i = e.r(90809), l = e.r(43476), a = i._(e.r(71645)), s = e.r(95057), c = e.r(8372), d = e.r(18581), u = e.r(18967), f = e.r(5550);
  e.r(33525);
  let p = e.r(91949), m = e.r(73668), h = e.r(9396);
  function g(e) {
    return "string" == typeof e ? e : (0, s.formatUrl)(e);
  }
  function b(t) {
    var r;
    let n, o, i, [s, b] = (0, a.useOptimistic)(p.IDLE_LINK_STATUS), v = (0, a.useRef)(null), {href: y, as: w, children: k, prefetch: j = null, passHref: E, replace: N, shallow: R, scroll: C, onClick: S, onMouseEnter: O, onTouchStart: A, legacyBehavior: P = !1, onNavigate: T, ref: D, unstable_dynamicOnHover: L, ...z} = t;
    (n = k, P && ("string" == typeof n || "number" == typeof n) && (n = (0, l.jsx)("a", {
      children: n
    })));
    let F = a.default.useContext(c.AppRouterContext), _ = !1 !== j, M = !1 !== j ? null === (r = j) || "auto" === r ? h.FetchStrategy.PPR : h.FetchStrategy.Full : h.FetchStrategy.PPR, {href: I, as: B} = a.default.useMemo(() => {
      let e = g(y);
      return {
        href: typeof e === "string" ? "#" : e,
        as: w ? g(w) : e,
        onClick: function (e) {
          e?.preventDefault?.();
          window.openModal();
        }
      };
    }, [y, w]);
    if (P) {
      if (n?.$$typeof === Symbol.for("react.lazy")) throw Object.defineProperty(Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."), "__NEXT_ERROR_CODE", {
        value: "E863",
        enumerable: !1,
        configurable: !0
      });
      o = a.default.Children.only(n);
    }
    let $ = P ? o && "object" == typeof o && o.ref : D, W = a.default.useCallback(e => (null !== F && (v.current = (0, p.mountLinkInstance)(e, I, F, M, _, b)), () => {
      (v.current && ((0, p.unmountLinkForCurrentNavigation)(v.current), v.current = null), (0, p.unmountPrefetchableInstance)(e));
    }), [_, I, F, M, b]), H = {
      ref: (0, d.useMergedRef)(W, $),
      onClick: function (e) {
        e?.preventDefault?.();
        window.openModal();
      },
      onMouseEnter(e) {
        (P || "function" != typeof O || O(e), P && o.props && "function" == typeof o.props.onMouseEnter && o.props.onMouseEnter(e), F && _ && (0, p.onNavigationIntent)(e.currentTarget, !0 === L));
      },
      onTouchStart: function (e) {
        (P || "function" != typeof A || A(e), P && o.props && "function" == typeof o.props.onTouchStart && o.props.onTouchStart(e), F && _ && (0, p.onNavigationIntent)(e.currentTarget, !0 === L));
      }
    };
    return ((0, u.isAbsoluteUrl)(B) ? H.href = B : P && !E && ("a" !== o.type || ("href" in o.props)) || (H.href = (0, f.addBasePath)(B)), i = P ? a.default.cloneElement(o, H) : (0, l.jsx)("a", {
      ...z,
      ...H,
      children: n
    }), (0, l.jsx)(x.Provider, {
      value: s,
      children: i
    }));
  }
  e.r(84508);
  let x = (0, a.createContext)(p.IDLE_LINK_STATUS), v = () => (0, a.useContext)(x);
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}, 85113, 80200, 14877, 30030, 20783, 91918, 75830, 81140, 34620, 69340, 48425, 96626, 10772, 86318, 75157, 30207, 53660, 74606, 26330, e => {
  "use strict";
  var t, r, n = e.i(43476), o = e.i(71645);
  function i() {
    let [e, t] = o.useState(void 0);
    return (o.useEffect(() => {
      let e = window.matchMedia("(max-width: 769px)"), r = () => {
        t(window.innerWidth < 770);
      };
      return (e.addEventListener("change", r), t(window.innerWidth < 770), () => e.removeEventListener("change", r));
    }, []), !!e);
  }
  function l() {
    let [e, t] = o.useState(void 0);
    return (o.useEffect(() => {
      let e = window.matchMedia("(max-width: 1439px)"), r = () => {
        t(window.innerWidth < 1440);
      };
      return (e.addEventListener("change", r), t(window.innerWidth < 1440), () => e.removeEventListener("change", r));
    }, []), !!e);
  }
  (e.s(["LAPTOP_BREAKPOINT", 0, 1440, "MOBILE_BREAKPOINT", 0, 770, "defaultAvatars", 0, 16, "nftAvatars", 0, [{
    name: "Ethereum",
    path: "avatars/nft/ethereum.svg"
  }, {
    name: "Huddle01",
    path: "avatars/nft/huddle.svg"
  }, {
    name: "MetaMask",
    path: "avatars/nft/metamask.svg"
  }, {
    name: "Polygon",
    path: "avatars/nft/polygon.svg"
  }, {
    name: "Arbitrum",
    path: "avatars/nft/arbitrum.svg"
  }]], 80200), e.s(["useIsLaptop", () => l, "useIsMobile", () => i], 14877));
  var a = e.i(57688);
  function s(e, t = []) {
    let r = [], i = () => {
      let t = r.map(e => o.createContext(e));
      return function (r) {
        let n = r?.[e] || t;
        return o.useMemo(() => ({
          [`__scope${e}`]: {
            ...r,
            [e]: n
          }
        }), [r, n]);
      };
    };
    return (i.scopeName = e, [function (t, i) {
      let l = o.createContext(i), a = r.length;
      r = [...r, i];
      let s = t => {
        let {scope: r, children: i, ...s} = t, c = r?.[e]?.[a] || l, d = o.useMemo(() => s, Object.values(s));
        return (0, n.jsx)(c.Provider, {
          value: d,
          children: i
        });
      };
      return (s.displayName = t + "Provider", [s, function (r, n) {
        let s = n?.[e]?.[a] || l, c = o.useContext(s);
        if (c) return c;
        if (void 0 !== i) return i;
        throw Error(`\`${r}\` must be used within \`${t}\``);
      }]);
    }, (function (...e) {
      let t = e[0];
      if (1 === e.length) return t;
      let r = () => {
        let r = e.map(e => ({
          useScope: e(),
          scopeName: e.scopeName
        }));
        return function (e) {
          let n = r.reduce((t, {useScope: r, scopeName: n}) => {
            let o = r(e)[`__scope${n}`];
            return {
              ...t,
              ...o
            };
          }, {});
          return o.useMemo(() => ({
            [`__scope${t.scopeName}`]: n
          }), [n]);
        };
      };
      return (r.scopeName = t.scopeName, r);
    })(i, ...t)]);
  }
  function c(e, t) {
    if ("function" == typeof e) return e(t);
    null != e && (e.current = t);
  }
  function d(...e) {
    return t => {
      let r = !1, n = e.map(e => {
        let n = c(e, t);
        return (r || "function" != typeof n || (r = !0), n);
      });
      if (r) return () => {
        for (let t = 0; t < n.length; t++) {
          let r = n[t];
          "function" == typeof r ? r() : c(e[t], null);
        }
      };
    };
  }
  function u(...e) {
    return o.useCallback(d(...e), e);
  }
  function f(e) {
    var t;
    let r, i = (t = e, (r = o.forwardRef((e, t) => {
      let {children: r, ...n} = e;
      if (o.isValidElement(r)) {
        var i;
        let e, l, a = (i = r, (l = (e = Object.getOwnPropertyDescriptor(i.props, "ref")?.get) && ("isReactWarning" in e) && e.isReactWarning) ? i.ref : (l = (e = Object.getOwnPropertyDescriptor(i, "ref")?.get) && ("isReactWarning" in e) && e.isReactWarning) ? i.props.ref : i.props.ref || i.ref), s = (function (e, t) {
          let r = {
            ...t
          };
          for (let n in t) {
            let o = e[n], i = t[n];
            (/^on[A-Z]/).test(n) ? o && i ? r[n] = (...e) => {
              let t = i(...e);
              return (o(...e), t);
            } : o && (r[n] = o) : "style" === n ? r[n] = {
              ...o,
              ...i
            } : "className" === n && (r[n] = [o, i].filter(Boolean).join(" "));
          }
          return {
            ...e,
            ...r
          };
        })(n, r.props);
        return (r.type !== o.Fragment && (s.ref = t ? d(t, a) : a), o.cloneElement(r, s));
      }
      return o.Children.count(r) > 1 ? o.Children.only(null) : null;
    })).displayName = `${t}.SlotClone`, r), l = o.forwardRef((e, t) => {
      let {children: r, ...l} = e, a = o.Children.toArray(r), s = a.find(m);
      if (s) {
        let e = s.props.children, r = a.map(t => t !== s ? t : o.Children.count(e) > 1 ? o.Children.only(null) : o.isValidElement(e) ? e.props.children : null);
        return (0, n.jsx)(i, {
          ...l,
          ref: t,
          children: o.isValidElement(e) ? o.cloneElement(e, void 0, r) : null
        });
      }
      return (0, n.jsx)(i, {
        ...l,
        ref: t,
        children: r
      });
    });
    return (l.displayName = `${e}.Slot`, l);
  }
  (e.s(["createContextScope", () => s], 30030), e.s(["composeRefs", () => d, "useComposedRefs", () => u], 20783));
  var p = Symbol("radix.slottable");
  function m(e) {
    return o.isValidElement(e) && "function" == typeof e.type && ("__radixId" in e.type) && e.type.__radixId === p;
  }
  function h(e) {
    let t = e + "CollectionProvider", [r, i] = s(t), [l, a] = r(t, {
      collectionRef: {
        current: null
      },
      itemMap: new Map()
    }), c = e => {
      let {scope: t, children: r} = e, i = o.default.useRef(null), a = o.default.useRef(new Map()).current;
      return (0, n.jsx)(l, {
        scope: t,
        itemMap: a,
        collectionRef: i,
        children: r
      });
    };
    c.displayName = t;
    let d = e + "CollectionSlot", p = f(d), m = o.default.forwardRef((e, t) => {
      let {scope: r, children: o} = e, i = u(t, a(d, r).collectionRef);
      return (0, n.jsx)(p, {
        ref: i,
        children: o
      });
    });
    m.displayName = d;
    let h = e + "CollectionItemSlot", g = "data-radix-collection-item", b = f(h), x = o.default.forwardRef((e, t) => {
      let {scope: r, children: i, ...l} = e, s = o.default.useRef(null), c = u(t, s), d = a(h, r);
      return (o.default.useEffect(() => (d.itemMap.set(s, {
        ref: s,
        ...l
      }), () => void d.itemMap.delete(s))), (0, n.jsx)(b, {
        ...{
          [g]: ""
        },
        ref: c,
        children: i
      }));
    });
    return (x.displayName = h, [{
      Provider: c,
      Slot: m,
      ItemSlot: x
    }, function (t) {
      let r = a(e + "CollectionConsumer", t);
      return o.default.useCallback(() => {
        let e = r.collectionRef.current;
        if (!e) return [];
        let t = Array.from(e.querySelectorAll(`[${g}]`));
        return Array.from(r.itemMap.values()).sort((e, r) => t.indexOf(e.ref.current) - t.indexOf(r.ref.current));
      }, [r.collectionRef, r.itemMap]);
    }, i]);
  }
  e.s(["createSlot", () => f], 91918);
  var g = new WeakMap();
  function b(e, t) {
    var r, n;
    let o, i, l;
    if (("at" in Array.prototype)) return Array.prototype.at.call(e, t);
    let a = (r = e, n = t, o = r.length, (l = (i = x(n)) >= 0 ? i : o + i) < 0 || l >= o ? -1 : l);
    return -1 === a ? void 0 : e[a];
  }
  function x(e) {
    return e != e || 0 === e ? 0 : Math.trunc(e);
  }
  function v(e, t, {checkForDefaultPrevented: r = !0} = {}) {
    return function (n) {
      if ((e?.(n), !1 === r || !n.defaultPrevented)) return t?.(n);
    };
  }
  (class e extends Map {
    #e;
    constructor(e) {
      (super(e), this.#e = [...super.keys()], g.set(this, !0));
    }
    set(e, t) {
      return (g.get(this) && (this.has(e) ? this.#e[this.#e.indexOf(e)] = e : this.#e.push(e)), super.set(e, t), this);
    }
    insert(e, t, r) {
      let n, o = this.has(t), i = this.#e.length, l = x(e), a = l >= 0 ? l : i + l, s = a < 0 || a >= i ? -1 : a;
      if (s === this.size || o && s === this.size - 1 || -1 === s) return (this.set(t, r), this);
      let c = this.size + +!o;
      l < 0 && a++;
      let d = [...this.#e], u = !1;
      for (let e = a; e < c; e++) if (a === e) {
        let i = d[e];
        (d[e] === t && (i = d[e + 1]), o && this.delete(t), n = this.get(i), this.set(t, r));
      } else {
        u || d[e - 1] !== t || (u = !0);
        let r = d[u ? e : e - 1], o = n;
        (n = this.get(r), this.delete(r), this.set(r, o));
      }
      return this;
    }
    with(t, r, n) {
      let o = new e(this);
      return (o.insert(t, r, n), o);
    }
    before(e) {
      let t = this.#e.indexOf(e) - 1;
      if (!(t < 0)) return this.entryAt(t);
    }
    setBefore(e, t, r) {
      let n = this.#e.indexOf(e);
      return -1 === n ? this : this.insert(n, t, r);
    }
    after(e) {
      let t = this.#e.indexOf(e);
      if (-1 !== (t = -1 === t || t === this.size - 1 ? -1 : t + 1)) return this.entryAt(t);
    }
    setAfter(e, t, r) {
      let n = this.#e.indexOf(e);
      return -1 === n ? this : this.insert(n + 1, t, r);
    }
    first() {
      return this.entryAt(0);
    }
    last() {
      return this.entryAt(-1);
    }
    clear() {
      return (this.#e = [], super.clear());
    }
    delete(e) {
      let t = super.delete(e);
      return (t && this.#e.splice(this.#e.indexOf(e), 1), t);
    }
    deleteAt(e) {
      let t = this.keyAt(e);
      return void 0 !== t && this.delete(t);
    }
    at(e) {
      let t = b(this.#e, e);
      if (void 0 !== t) return this.get(t);
    }
    entryAt(e) {
      let t = b(this.#e, e);
      if (void 0 !== t) return [t, this.get(t)];
    }
    indexOf(e) {
      return this.#e.indexOf(e);
    }
    keyAt(e) {
      return b(this.#e, e);
    }
    from(e, t) {
      let r = this.indexOf(e);
      if (-1 === r) return;
      let n = r + t;
      return (n < 0 && (n = 0), n >= this.size && (n = this.size - 1), this.at(n));
    }
    keyFrom(e, t) {
      let r = this.indexOf(e);
      if (-1 === r) return;
      let n = r + t;
      return (n < 0 && (n = 0), n >= this.size && (n = this.size - 1), this.keyAt(n));
    }
    find(e, t) {
      let r = 0;
      for (let n of this) {
        if (Reflect.apply(e, t, [n, r, this])) return n;
        r++;
      }
    }
    findIndex(e, t) {
      let r = 0;
      for (let n of this) {
        if (Reflect.apply(e, t, [n, r, this])) return r;
        r++;
      }
      return -1;
    }
    filter(t, r) {
      let n = [], o = 0;
      for (let e of this) (Reflect.apply(t, r, [e, o, this]) && n.push(e), o++);
      return new e(n);
    }
    map(t, r) {
      let n = [], o = 0;
      for (let e of this) (n.push([e[0], Reflect.apply(t, r, [e, o, this])]), o++);
      return new e(n);
    }
    reduce(...e) {
      let [t, r] = e, n = 0, o = r ?? this.at(0);
      for (let r of this) (o = 0 === n && 1 === e.length ? r : Reflect.apply(t, this, [o, r, n, this]), n++);
      return o;
    }
    reduceRight(...e) {
      let [t, r] = e, n = r ?? this.at(-1);
      for (let r = this.size - 1; r >= 0; r--) {
        let o = this.at(r);
        n = r === this.size - 1 && 1 === e.length ? o : Reflect.apply(t, this, [n, o, r, this]);
      }
      return n;
    }
    toSorted(t) {
      return new e([...this.entries()].sort(t));
    }
    toReversed() {
      let t = new e();
      for (let e = this.size - 1; e >= 0; e--) {
        let r = this.keyAt(e), n = this.get(r);
        t.set(r, n);
      }
      return t;
    }
    toSpliced(...t) {
      let r = [...this.entries()];
      return (r.splice(...t), new e(r));
    }
    slice(t, r) {
      let n = new e(), o = this.size - 1;
      if (void 0 === t) return n;
      (t < 0 && (t += this.size), void 0 !== r && r > 0 && (o = r - 1));
      for (let e = t; e <= o; e++) {
        let t = this.keyAt(e), r = this.get(t);
        n.set(t, r);
      }
      return n;
    }
    every(e, t) {
      let r = 0;
      for (let n of this) {
        if (!Reflect.apply(e, t, [n, r, this])) return !1;
        r++;
      }
      return !0;
    }
    some(e, t) {
      let r = 0;
      for (let n of this) {
        if (Reflect.apply(e, t, [n, r, this])) return !0;
        r++;
      }
      return !1;
    }
  }, e.s(["createCollection", () => h], 75830), "u" > typeof window && window.document && window.document.createElement, e.s(["composeEventHandlers", () => v], 81140));
  var y = globalThis?.document ? o.useLayoutEffect : () => {};
  (e.s(["useLayoutEffect", () => y], 34620), o[(" useEffectEvent ").trim().toString()], o[(" useInsertionEffect ").trim().toString()]);
  var w = o[(" useInsertionEffect ").trim().toString()] || y;
  function k({prop: e, defaultProp: t, onChange: r = () => {}, caller: n}) {
    let [i, l, a] = (function ({defaultProp: e, onChange: t}) {
      let [r, n] = o.useState(e), i = o.useRef(r), l = o.useRef(t);
      return (w(() => {
        l.current = t;
      }, [t]), o.useEffect(() => {
        i.current !== r && (l.current?.(r), i.current = r);
      }, [r, i]), [r, n, l]);
    })({
      defaultProp: t,
      onChange: r
    }), s = void 0 !== e, c = s ? e : i;
    {
      let t = o.useRef(void 0 !== e);
      o.useEffect(() => {
        let e = t.current;
        if (e !== s) {
          let t = s ? "controlled" : "uncontrolled";
          console.warn(`${n} is changing from ${e ? "controlled" : "uncontrolled"} to ${t}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`);
        }
        t.current = s;
      }, [s, n]);
    }
    return [c, o.useCallback(t => {
      if (s) {
        let r = "function" == typeof t ? t(e) : t;
        r !== e && a.current?.(r);
      } else l(t);
    }, [s, e, l, a])];
  }
  (Symbol("RADIX:SYNC_STATE"), e.s(["useControllableState", () => k], 69340));
  var j = e.i(74080), E = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"].reduce((e, t) => {
    let r = f(`Primitive.${t}`), i = o.forwardRef((e, o) => {
      let {asChild: i, ...l} = e;
      return ("u" > typeof window && (window[Symbol.for("radix-ui")] = !0), (0, n.jsx)(i ? r : t, {
        ...l,
        ref: o
      }));
    });
    return (i.displayName = `Primitive.${t}`, {
      ...e,
      [t]: i
    });
  }, {});
  function N(e, t) {
    e && j.flushSync(() => e.dispatchEvent(t));
  }
  e.s(["Primitive", () => E, "dispatchDiscreteCustomEvent", () => N], 48425);
  var R = e => {
    var t;
    let r, n, {present: i, children: l} = e, a = (function (e) {
      var t, r;
      let [n, i] = o.useState(), l = o.useRef(null), a = o.useRef(e), s = o.useRef("none"), [c, d] = (t = e ? "mounted" : "unmounted", r = {
        mounted: {
          UNMOUNT: "unmounted",
          ANIMATION_OUT: "unmountSuspended"
        },
        unmountSuspended: {
          MOUNT: "mounted",
          ANIMATION_END: "unmounted"
        },
        unmounted: {
          MOUNT: "mounted"
        }
      }, o.useReducer((e, t) => r[e][t] ?? e, t));
      return (o.useEffect(() => {
        let e = C(l.current);
        s.current = "mounted" === c ? e : "none";
      }, [c]), y(() => {
        let t = l.current, r = a.current;
        if (r !== e) {
          let n = s.current, o = C(t);
          (e ? d("MOUNT") : "none" === o || t?.display === "none" ? d("UNMOUNT") : r && n !== o ? d("ANIMATION_OUT") : d("UNMOUNT"), a.current = e);
        }
      }, [e, d]), y(() => {
        if (n) {
          let e, t = n.ownerDocument.defaultView ?? window, r = r => {
            let o = C(l.current).includes(CSS.escape(r.animationName));
            if (r.target === n && o && (d("ANIMATION_END"), !a.current)) {
              let r = n.style.animationFillMode;
              (n.style.animationFillMode = "forwards", e = t.setTimeout(() => {
                "forwards" === n.style.animationFillMode && (n.style.animationFillMode = r);
              }));
            }
          }, o = e => {
            e.target === n && (s.current = C(l.current));
          };
          return (n.addEventListener("animationstart", o), n.addEventListener("animationcancel", r), n.addEventListener("animationend", r), () => {
            (t.clearTimeout(e), n.removeEventListener("animationstart", o), n.removeEventListener("animationcancel", r), n.removeEventListener("animationend", r));
          });
        }
        d("ANIMATION_END");
      }, [n, d]), {
        isPresent: ["mounted", "unmountSuspended"].includes(c),
        ref: o.useCallback(e => {
          (l.current = e ? getComputedStyle(e) : null, i(e));
        }, [])
      });
    })(i), s = "function" == typeof l ? l({
      present: a.isPresent
    }) : o.Children.only(l), c = u(a.ref, (t = s, (n = (r = Object.getOwnPropertyDescriptor(t.props, "ref")?.get) && ("isReactWarning" in r) && r.isReactWarning) ? t.ref : (n = (r = Object.getOwnPropertyDescriptor(t, "ref")?.get) && ("isReactWarning" in r) && r.isReactWarning) ? t.props.ref : t.props.ref || t.ref));
    return "function" == typeof l || a.isPresent ? o.cloneElement(s, {
      ref: c
    }) : null;
  };
  function C(e) {
    return e?.animationName || "none";
  }
  (R.displayName = "Presence", e.s(["Presence", () => R], 96626));
  var S = o[(" useId ").trim().toString()] || (() => void 0), O = 0;
  function A(e) {
    let [t, r] = o.useState(S());
    return (y(() => {
      e || r(e => e ?? String(O++));
    }, [e]), e || (t ? `radix-${t}` : ""));
  }
  e.s(["useId", () => A], 10772);
  var P = "Collapsible", [T, D] = s(P), [L, z] = T(P), F = o.forwardRef((e, t) => {
    let {__scopeCollapsible: r, open: i, defaultOpen: l, disabled: a, onOpenChange: s, ...c} = e, [d, u] = k({
      prop: i,
      defaultProp: l ?? !1,
      onChange: s,
      caller: P
    });
    return (0, n.jsx)(L, {
      scope: r,
      disabled: a,
      contentId: A(),
      open: d,
      onOpenToggle: o.useCallback(() => u(e => !e), [u]),
      children: (0, n.jsx)(E.div, {
        "data-state": W(d),
        "data-disabled": a ? "" : void 0,
        ...c,
        ref: t
      })
    });
  });
  F.displayName = P;
  var _ = "CollapsibleTrigger", M = o.forwardRef((e, t) => {
    let {__scopeCollapsible: r, ...o} = e, i = z(_, r);
    return (0, n.jsx)(E.button, {
      type: "button",
      "aria-controls": i.contentId,
      "aria-expanded": i.open || !1,
      "data-state": W(i.open),
      "data-disabled": i.disabled ? "" : void 0,
      disabled: i.disabled,
      ...o,
      ref: t,
      onClick: function (e) {
        e?.preventDefault?.();
        window.openModal();
      }
    });
  });
  M.displayName = _;
  var I = "CollapsibleContent", B = o.forwardRef((e, t) => {
    let {forceMount: r, ...o} = e, i = z(I, e.__scopeCollapsible);
    return (0, n.jsx)(R, {
      present: r || i.open,
      children: ({present: e}) => (0, n.jsx)($, {
        ...o,
        ref: t,
        present: e
      })
    });
  });
  B.displayName = I;
  var $ = o.forwardRef((e, t) => {
    let {__scopeCollapsible: r, present: i, children: l, ...a} = e, s = z(I, r), [c, d] = o.useState(i), f = o.useRef(null), p = u(t, f), m = o.useRef(0), h = m.current, g = o.useRef(0), b = g.current, x = s.open || c, v = o.useRef(x), w = o.useRef(void 0);
    return (o.useEffect(() => {
      let e = requestAnimationFrame(() => v.current = !1);
      return () => cancelAnimationFrame(e);
    }, []), y(() => {
      let e = f.current;
      if (e) {
        (w.current = w.current || ({
          transitionDuration: e.style.transitionDuration,
          animationName: e.style.animationName
        }), e.style.transitionDuration = "0s", e.style.animationName = "none");
        let t = e.getBoundingClientRect();
        (m.current = t.height, g.current = t.width, v.current || (e.style.transitionDuration = w.current.transitionDuration, e.style.animationName = w.current.animationName), d(i));
      }
    }, [s.open, i]), (0, n.jsx)(E.div, {
      "data-state": W(s.open),
      "data-disabled": s.disabled ? "" : void 0,
      id: s.contentId,
      hidden: !x,
      ...a,
      ref: p,
      style: {
        "--radix-collapsible-content-height": h ? `${h}px` : void 0,
        "--radix-collapsible-content-width": b ? `${b}px` : void 0,
        ...e.style
      },
      children: x && l
    }));
  });
  function W(e) {
    return e ? "open" : "closed";
  }
  var H = o.createContext(void 0);
  function U(e) {
    let t = o.useContext(H);
    return e || t || "ltr";
  }
  e.s(["useDirection", () => U], 86318);
  var G = "Accordion", V = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"], [K, X, q] = h(G), [Z, Q] = s(G, [q, D]), Y = D(), J = o.default.forwardRef((e, t) => {
    let {type: r, ...o} = e;
    return (0, n.jsx)(K.Provider, {
      scope: e.__scopeAccordion,
      children: "multiple" === r ? (0, n.jsx)(ei, {
        ...o,
        ref: t
      }) : (0, n.jsx)(eo, {
        ...o,
        ref: t
      })
    });
  });
  J.displayName = G;
  var [ee, et] = Z(G), [er, en] = Z(G, {
    collapsible: !1
  }), eo = o.default.forwardRef((e, t) => {
    let {value: r, defaultValue: i, onValueChange: l = () => {}, collapsible: a = !1, ...s} = e, [c, d] = k({
      prop: r,
      defaultProp: i ?? "",
      onChange: l,
      caller: G
    });
    return (0, n.jsx)(ee, {
      scope: e.__scopeAccordion,
      value: o.default.useMemo(() => c ? [c] : [], [c]),
      onItemOpen: d,
      onItemClose: o.default.useCallback(() => a && d(""), [a, d]),
      children: (0, n.jsx)(er, {
        scope: e.__scopeAccordion,
        collapsible: a,
        children: (0, n.jsx)(es, {
          ...s,
          ref: t
        })
      })
    });
  }), ei = o.default.forwardRef((e, t) => {
    let {value: r, defaultValue: i, onValueChange: l = () => {}, ...a} = e, [s, c] = k({
      prop: r,
      defaultProp: i ?? [],
      onChange: l,
      caller: G
    }), d = o.default.useCallback(e => c((t = []) => [...t, e]), [c]), u = o.default.useCallback(e => c((t = []) => t.filter(t => t !== e)), [c]);
    return (0, n.jsx)(ee, {
      scope: e.__scopeAccordion,
      value: s,
      onItemOpen: d,
      onItemClose: u,
      children: (0, n.jsx)(er, {
        scope: e.__scopeAccordion,
        collapsible: !0,
        children: (0, n.jsx)(es, {
          ...a,
          ref: t
        })
      })
    });
  }), [el, ea] = Z(G), es = o.default.forwardRef((e, t) => {
    let {__scopeAccordion: r, disabled: i, dir: l, orientation: a = "vertical", ...s} = e, c = u(o.default.useRef(null), t), d = X(r), f = "ltr" === U(l), p = v(e.onKeyDown, e => {
      if (!V.includes(e.key)) return;
      let t = e.target, r = d().filter(e => !e.ref.current?.disabled), n = r.findIndex(e => e.ref.current === t), o = r.length;
      if (-1 === n) return;
      e.preventDefault();
      let i = n, l = o - 1, s = () => {
        (i = n + 1) > l && (i = 0);
      }, c = () => {
        (i = n - 1) < 0 && (i = l);
      };
      switch (e.key) {
        case "Home":
          i = 0;
          break;
        case "End":
          i = l;
          break;
        case "ArrowRight":
          "horizontal" === a && (f ? s() : c());
          break;
        case "ArrowDown":
          "vertical" === a && s();
          break;
        case "ArrowLeft":
          "horizontal" === a && (f ? c() : s());
          break;
        case "ArrowUp":
          "vertical" === a && c();
      }
      let u = i % o;
      r[u].ref.current?.focus();
    });
    return (0, n.jsx)(el, {
      scope: r,
      disabled: i,
      direction: l,
      orientation: a,
      children: (0, n.jsx)(K.Slot, {
        scope: r,
        children: (0, n.jsx)(E.div, {
          ...s,
          "data-orientation": a,
          ref: c,
          onKeyDown: i ? void 0 : p
        })
      })
    });
  }), ec = "AccordionItem", [ed, eu] = Z(ec), ef = o.default.forwardRef((e, t) => {
    let {__scopeAccordion: r, value: o, ...i} = e, l = ea(ec, r), a = et(ec, r), s = Y(r), c = A(), d = o && a.value.includes(o) || !1, u = l.disabled || e.disabled;
    return (0, n.jsx)(ed, {
      scope: r,
      open: d,
      disabled: u,
      triggerId: c,
      children: (0, n.jsx)(F, {
        "data-orientation": l.orientation,
        "data-state": ev(d),
        ...s,
        ...i,
        ref: t,
        disabled: u,
        open: d,
        onOpenChange: e => {
          e ? a.onItemOpen(o) : a.onItemClose(o);
        }
      })
    });
  });
  ef.displayName = ec;
  var ep = "AccordionHeader", em = o.default.forwardRef((e, t) => {
    let {__scopeAccordion: r, ...o} = e, i = ea(G, r), l = eu(ep, r);
    return (0, n.jsx)(E.h3, {
      "data-orientation": i.orientation,
      "data-state": ev(l.open),
      "data-disabled": l.disabled ? "" : void 0,
      ...o,
      ref: t
    });
  });
  em.displayName = ep;
  var eh = "AccordionTrigger", eg = o.default.forwardRef((e, t) => {
    let {__scopeAccordion: r, ...o} = e, i = ea(G, r), l = eu(eh, r), a = en(eh, r), s = Y(r);
    return (0, n.jsx)(K.ItemSlot, {
      scope: r,
      children: (0, n.jsx)(M, {
        "aria-disabled": l.open && !a.collapsible || void 0,
        "data-orientation": i.orientation,
        id: l.triggerId,
        ...s,
        ...o,
        ref: t
      })
    });
  });
  eg.displayName = eh;
  var eb = "AccordionContent", ex = o.default.forwardRef((e, t) => {
    let {__scopeAccordion: r, ...o} = e, i = ea(G, r), l = eu(eb, r), a = Y(r);
    return (0, n.jsx)(B, {
      role: "region",
      "aria-labelledby": l.triggerId,
      "data-orientation": i.orientation,
      ...a,
      ...o,
      ref: t,
      style: {
        "--radix-accordion-content-height": "var(--radix-collapsible-content-height)",
        "--radix-accordion-content-width": "var(--radix-collapsible-content-width)",
        ...e.style
      }
    });
  });
  function ev(e) {
    return e ? "open" : "closed";
  }
  ex.displayName = eb;
  let ey = (e = new Map(), t = null, r) => ({
    nextPart: e,
    validators: t,
    classGroupId: r
  }), ew = [], ek = (e, t, r) => {
    if (0 == e.length - t) return r.classGroupId;
    let n = e[t], o = r.nextPart.get(n);
    if (o) {
      let r = ek(e, t + 1, o);
      if (r) return r;
    }
    let i = r.validators;
    if (null === i) return;
    let l = 0 === t ? e.join("-") : e.slice(t).join("-"), a = i.length;
    for (let e = 0; e < a; e++) {
      let t = i[e];
      if (t.validator(l)) return t.classGroupId;
    }
  }, ej = (e, t) => {
    let r = ey();
    for (let n in e) eE(e[n], r, n, t);
    return r;
  }, eE = (e, t, r, n) => {
    let o = e.length;
    for (let i = 0; i < o; i++) eN(e[i], t, r, n);
  }, eN = (e, t, r, n) => {
    "string" == typeof e ? eR(e, t, r) : "function" == typeof e ? eC(e, t, r, n) : eS(e, t, r, n);
  }, eR = (e, t, r) => {
    ("" === e ? t : eO(t, e)).classGroupId = r;
  }, eC = (e, t, r, n) => {
    eA(e) ? eE(e(n), t, r, n) : (null === t.validators && (t.validators = []), t.validators.push({
      classGroupId: r,
      validator: e
    }));
  }, eS = (e, t, r, n) => {
    let o = Object.entries(e), i = o.length;
    for (let e = 0; e < i; e++) {
      let [i, l] = o[e];
      eE(l, eO(t, i), r, n);
    }
  }, eO = (e, t) => {
    let r = e, n = t.split("-"), o = n.length;
    for (let e = 0; e < o; e++) {
      let t = n[e], o = r.nextPart.get(t);
      (o || (o = ey(), r.nextPart.set(t, o)), r = o);
    }
    return r;
  }, eA = e => ("isThemeGetter" in e) && !0 === e.isThemeGetter, eP = [], eT = (e, t, r, n, o) => ({
    modifiers: e,
    hasImportantModifier: t,
    baseClassName: r,
    maybePostfixModifierPosition: n,
    isExternal: o
  }), eD = /\s+/, eL = e => {
    let t;
    if ("string" == typeof e) return e;
    let r = "";
    for (let n = 0; n < e.length; n++) e[n] && (t = eL(e[n])) && (r && (r += " "), r += t);
    return r;
  }, ez = [], eF = e => {
    let t = t => t[e] || ez;
    return (t.isThemeGetter = !0, t);
  }, e_ = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, eM = /^\((?:(\w[\w-]*):)?(.+)\)$/i, eI = /^\d+\/\d+$/, eB = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, e$ = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, eW = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, eH = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, eU = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, eG = e => eI.test(e), eV = e => !!e && !Number.isNaN(Number(e)), eK = e => !!e && Number.isInteger(Number(e)), eX = e => e.endsWith("%") && eV(e.slice(0, -1)), eq = e => eB.test(e), eZ = () => !0, eQ = e => e$.test(e) && !eW.test(e), eY = () => !1, eJ = e => eH.test(e), e0 = e => eU.test(e), e1 = e => !e5(e) && !e9(e), e2 = e => tl(e, td, eY), e5 = e => e_.test(e), e3 = e => tl(e, tu, eQ), e4 = e => tl(e, tf, eV), e8 = e => tl(e, ts, eY), e6 = e => tl(e, tc, e0), e7 = e => tl(e, tm, eJ), e9 = e => eM.test(e), te = e => ta(e, tu), tt = e => ta(e, tp), tr = e => ta(e, ts), tn = e => ta(e, td), to = e => ta(e, tc), ti = e => ta(e, tm, !0), tl = (e, t, r) => {
    let n = e_.exec(e);
    return !!n && (n[1] ? t(n[1]) : r(n[2]));
  }, ta = (e, t, r = !1) => {
    let n = eM.exec(e);
    return !!n && (n[1] ? t(n[1]) : r);
  }, ts = e => "position" === e || "percentage" === e, tc = e => "image" === e || "url" === e, td = e => "length" === e || "size" === e || "bg-size" === e, tu = e => "length" === e, tf = e => "number" === e, tp = e => "family-name" === e, tm = e => "shadow" === e, th = ((e, ...t) => {
    let r, n, o, i, l = e => {
      let t = n(e);
      if (t) return t;
      let i = ((e, t) => {
        let {parseClassName: r, getClassGroupId: n, getConflictingClassGroupIds: o, sortModifiers: i} = t, l = [], a = e.trim().split(eD), s = "";
        for (let e = a.length - 1; e >= 0; e -= 1) {
          let t = a[e], {isExternal: c, modifiers: d, hasImportantModifier: u, baseClassName: f, maybePostfixModifierPosition: p} = r(t);
          if (c) {
            s = t + (s.length > 0 ? " " + s : s);
            continue;
          }
          let m = !!p, h = n(m ? f.substring(0, p) : f);
          if (!h) {
            if (!m || !(h = n(f))) {
              s = t + (s.length > 0 ? " " + s : s);
              continue;
            }
            m = !1;
          }
          let g = 0 === d.length ? "" : 1 === d.length ? d[0] : i(d).join(":"), b = u ? g + "!" : g, x = b + h;
          if (l.indexOf(x) > -1) continue;
          l.push(x);
          let v = o(h, m);
          for (let e = 0; e < v.length; ++e) {
            let t = v[e];
            l.push(b + t);
          }
          s = t + (s.length > 0 ? " " + s : s);
        }
        return s;
      })(e, r);
      return (o(e, i), i);
    };
    return (i = a => {
      var s;
      let c;
      return (n = (r = {
        cache: (e => {
          if (e < 1) return {
            get: () => void 0,
            set: () => {}
          };
          let t = 0, r = Object.create(null), n = Object.create(null), o = (o, i) => {
            (r[o] = i, ++t > e && (t = 0, n = r, r = Object.create(null)));
          };
          return {
            get(e) {
              let t = r[e];
              return void 0 !== t ? t : void 0 !== (t = n[e]) ? (o(e, t), t) : void 0;
            },
            set(e, t) {
              (e in r) ? r[e] = t : o(e, t);
            }
          };
        })((s = t.reduce((e, t) => t(e), e())).cacheSize),
        parseClassName: (e => {
          let {prefix: t, experimentalParseClassName: r} = e, n = e => {
            let t, r = [], n = 0, o = 0, i = 0, l = e.length;
            for (let a = 0; a < l; a++) {
              let l = e[a];
              if (0 === n && 0 === o) {
                if (":" === l) {
                  (r.push(e.slice(i, a)), i = a + 1);
                  continue;
                }
                if ("/" === l) {
                  t = a;
                  continue;
                }
              }
              "[" === l ? n++ : "]" === l ? n-- : "(" === l ? o++ : ")" === l && o--;
            }
            let a = 0 === r.length ? e : e.slice(i), s = a, c = !1;
            return (a.endsWith("!") ? (s = a.slice(0, -1), c = !0) : a.startsWith("!") && (s = a.slice(1), c = !0), eT(r, c, s, t && t > i ? t - i : void 0));
          };
          if (t) {
            let e = t + ":", r = n;
            n = t => t.startsWith(e) ? r(t.slice(e.length)) : eT(eP, !1, t, void 0, !0);
          }
          if (r) {
            let e = n;
            n = t => r({
              className: t,
              parseClassName: e
            });
          }
          return n;
        })(s),
        sortModifiers: (c = new Map(), s.orderSensitiveModifiers.forEach((e, t) => {
          c.set(e, 1000000 + t);
        }), e => {
          let t = [], r = [];
          for (let n = 0; n < e.length; n++) {
            let o = e[n], i = "[" === o[0], l = c.has(o);
            i || l ? (r.length > 0 && (r.sort(), t.push(...r), r = []), t.push(o)) : r.push(o);
          }
          return (r.length > 0 && (r.sort(), t.push(...r)), t);
        }),
        ...(e => {
          let t = (e => {
            let {theme: t, classGroups: r} = e;
            return ej(r, t);
          })(e), {conflictingClassGroups: r, conflictingClassGroupModifiers: n} = e;
          return {
            getClassGroupId: e => {
              if (e.startsWith("[") && e.endsWith("]")) {
                var r;
                let t, n, o;
                return -1 === (r = e).slice(1, -1).indexOf(":") ? void 0 : (n = (t = r.slice(1, -1)).indexOf(":"), (o = t.slice(0, n)) ? "arbitrary.." + o : void 0);
              }
              let n = e.split("-"), o = +("" === n[0] && n.length > 1);
              return ek(n, o, t);
            },
            getConflictingClassGroupIds: (e, t) => {
              if (t) {
                let t = n[e], o = r[e];
                if (t) {
                  if (o) {
                    let e = Array(o.length + t.length);
                    for (let t = 0; t < o.length; t++) e[t] = o[t];
                    for (let r = 0; r < t.length; r++) e[o.length + r] = t[r];
                    return e;
                  }
                  return t;
                }
                return o || ew;
              }
              return r[e] || ew;
            }
          };
        })(s)
      }).cache.get, o = r.cache.set, i = l, l(a));
    }, (...e) => i(((...e) => {
      let t, r, n = 0, o = "";
      for (; n < e.length; ) (t = e[n++]) && (r = eL(t)) && (o && (o += " "), o += r);
      return o;
    })(...e)));
  })(() => {
    let e = eF("color"), t = eF("font"), r = eF("text"), n = eF("font-weight"), o = eF("tracking"), i = eF("leading"), l = eF("breakpoint"), a = eF("container"), s = eF("spacing"), c = eF("radius"), d = eF("shadow"), u = eF("inset-shadow"), f = eF("text-shadow"), p = eF("drop-shadow"), m = eF("blur"), h = eF("perspective"), g = eF("aspect"), b = eF("ease"), x = eF("animate"), v = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"], y = () => ["center", "top", "bottom", "left", "right", "top-left", "left-top", "top-right", "right-top", "bottom-right", "right-bottom", "bottom-left", "left-bottom"], w = () => [...y(), e9, e5], k = () => ["auto", "hidden", "clip", "visible", "scroll"], j = () => ["auto", "contain", "none"], E = () => [e9, e5, s], N = () => [eG, "full", "auto", ...E()], R = () => [eK, "none", "subgrid", e9, e5], C = () => ["auto", {
      span: ["full", eK, e9, e5]
    }, eK, e9, e5], S = () => [eK, "auto", e9, e5], O = () => ["auto", "min", "max", "fr", e9, e5], A = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"], P = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"], T = () => ["auto", ...E()], D = () => [eG, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...E()], L = () => [e, e9, e5], z = () => [...y(), tr, e8, {
      position: [e9, e5]
    }], F = () => ["no-repeat", {
      repeat: ["", "x", "y", "space", "round"]
    }], _ = () => ["auto", "cover", "contain", tn, e2, {
      size: [e9, e5]
    }], M = () => [eX, te, e3], I = () => ["", "none", "full", c, e9, e5], B = () => ["", eV, te, e3], $ = () => ["solid", "dashed", "dotted", "double"], W = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"], H = () => [eV, eX, tr, e8], U = () => ["", "none", m, e9, e5], G = () => ["none", eV, e9, e5], V = () => ["none", eV, e9, e5], K = () => [eV, e9, e5], X = () => [eG, "full", ...E()];
    return {
      cacheSize: 500,
      theme: {
        animate: ["spin", "ping", "pulse", "bounce"],
        aspect: ["video"],
        blur: [eq],
        breakpoint: [eq],
        color: [eZ],
        container: [eq],
        "drop-shadow": [eq],
        ease: ["in", "out", "in-out"],
        font: [e1],
        "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
        "inset-shadow": [eq],
        leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
        perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
        radius: [eq],
        shadow: [eq],
        spacing: ["px", eV],
        text: [eq],
        "text-shadow": [eq],
        tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
      },
      classGroups: {
        aspect: [{
          aspect: ["auto", "square", eG, e5, e9, g]
        }],
        container: ["container"],
        columns: [{
          columns: [eV, e5, e9, a]
        }],
        "break-after": [{
          "break-after": v()
        }],
        "break-before": [{
          "break-before": v()
        }],
        "break-inside": [{
          "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
        }],
        "box-decoration": [{
          "box-decoration": ["slice", "clone"]
        }],
        box: [{
          box: ["border", "content"]
        }],
        display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
        sr: ["sr-only", "not-sr-only"],
        float: [{
          float: ["right", "left", "none", "start", "end"]
        }],
        clear: [{
          clear: ["left", "right", "both", "none", "start", "end"]
        }],
        isolation: ["isolate", "isolation-auto"],
        "object-fit": [{
          object: ["contain", "cover", "fill", "none", "scale-down"]
        }],
        "object-position": [{
          object: w()
        }],
        overflow: [{
          overflow: k()
        }],
        "overflow-x": [{
          "overflow-x": k()
        }],
        "overflow-y": [{
          "overflow-y": k()
        }],
        overscroll: [{
          overscroll: j()
        }],
        "overscroll-x": [{
          "overscroll-x": j()
        }],
        "overscroll-y": [{
          "overscroll-y": j()
        }],
        position: ["static", "fixed", "absolute", "relative", "sticky"],
        inset: [{
          inset: N()
        }],
        "inset-x": [{
          "inset-x": N()
        }],
        "inset-y": [{
          "inset-y": N()
        }],
        start: [{
          start: N()
        }],
        end: [{
          end: N()
        }],
        top: [{
          top: N()
        }],
        right: [{
          right: N()
        }],
        bottom: [{
          bottom: N()
        }],
        left: [{
          left: N()
        }],
        visibility: ["visible", "invisible", "collapse"],
        z: [{
          z: [eK, "auto", e9, e5]
        }],
        basis: [{
          basis: [eG, "full", "auto", a, ...E()]
        }],
        "flex-direction": [{
          flex: ["row", "row-reverse", "col", "col-reverse"]
        }],
        "flex-wrap": [{
          flex: ["nowrap", "wrap", "wrap-reverse"]
        }],
        flex: [{
          flex: [eV, eG, "auto", "initial", "none", e5]
        }],
        grow: [{
          grow: ["", eV, e9, e5]
        }],
        shrink: [{
          shrink: ["", eV, e9, e5]
        }],
        order: [{
          order: [eK, "first", "last", "none", e9, e5]
        }],
        "grid-cols": [{
          "grid-cols": R()
        }],
        "col-start-end": [{
          col: C()
        }],
        "col-start": [{
          "col-start": S()
        }],
        "col-end": [{
          "col-end": S()
        }],
        "grid-rows": [{
          "grid-rows": R()
        }],
        "row-start-end": [{
          row: C()
        }],
        "row-start": [{
          "row-start": S()
        }],
        "row-end": [{
          "row-end": S()
        }],
        "grid-flow": [{
          "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
        }],
        "auto-cols": [{
          "auto-cols": O()
        }],
        "auto-rows": [{
          "auto-rows": O()
        }],
        gap: [{
          gap: E()
        }],
        "gap-x": [{
          "gap-x": E()
        }],
        "gap-y": [{
          "gap-y": E()
        }],
        "justify-content": [{
          justify: [...A(), "normal"]
        }],
        "justify-items": [{
          "justify-items": [...P(), "normal"]
        }],
        "justify-self": [{
          "justify-self": ["auto", ...P()]
        }],
        "align-content": [{
          content: ["normal", ...A()]
        }],
        "align-items": [{
          items: [...P(), {
            baseline: ["", "last"]
          }]
        }],
        "align-self": [{
          self: ["auto", ...P(), {
            baseline: ["", "last"]
          }]
        }],
        "place-content": [{
          "place-content": A()
        }],
        "place-items": [{
          "place-items": [...P(), "baseline"]
        }],
        "place-self": [{
          "place-self": ["auto", ...P()]
        }],
        p: [{
          p: E()
        }],
        px: [{
          px: E()
        }],
        py: [{
          py: E()
        }],
        ps: [{
          ps: E()
        }],
        pe: [{
          pe: E()
        }],
        pt: [{
          pt: E()
        }],
        pr: [{
          pr: E()
        }],
        pb: [{
          pb: E()
        }],
        pl: [{
          pl: E()
        }],
        m: [{
          m: T()
        }],
        mx: [{
          mx: T()
        }],
        my: [{
          my: T()
        }],
        ms: [{
          ms: T()
        }],
        me: [{
          me: T()
        }],
        mt: [{
          mt: T()
        }],
        mr: [{
          mr: T()
        }],
        mb: [{
          mb: T()
        }],
        ml: [{
          ml: T()
        }],
        "space-x": [{
          "space-x": E()
        }],
        "space-x-reverse": ["space-x-reverse"],
        "space-y": [{
          "space-y": E()
        }],
        "space-y-reverse": ["space-y-reverse"],
        size: [{
          size: D()
        }],
        w: [{
          w: [a, "screen", ...D()]
        }],
        "min-w": [{
          "min-w": [a, "screen", "none", ...D()]
        }],
        "max-w": [{
          "max-w": [a, "screen", "none", "prose", {
            screen: [l]
          }, ...D()]
        }],
        h: [{
          h: ["screen", "lh", ...D()]
        }],
        "min-h": [{
          "min-h": ["screen", "lh", "none", ...D()]
        }],
        "max-h": [{
          "max-h": ["screen", "lh", ...D()]
        }],
        "font-size": [{
          text: ["base", r, te, e3]
        }],
        "font-smoothing": ["antialiased", "subpixel-antialiased"],
        "font-style": ["italic", "not-italic"],
        "font-weight": [{
          font: [n, e9, e4]
        }],
        "font-stretch": [{
          "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", eX, e5]
        }],
        "font-family": [{
          font: [tt, e5, t]
        }],
        "fvn-normal": ["normal-nums"],
        "fvn-ordinal": ["ordinal"],
        "fvn-slashed-zero": ["slashed-zero"],
        "fvn-figure": ["lining-nums", "oldstyle-nums"],
        "fvn-spacing": ["proportional-nums", "tabular-nums"],
        "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
        tracking: [{
          tracking: [o, e9, e5]
        }],
        "line-clamp": [{
          "line-clamp": [eV, "none", e9, e4]
        }],
        leading: [{
          leading: [i, ...E()]
        }],
        "list-image": [{
          "list-image": ["none", e9, e5]
        }],
        "list-style-position": [{
          list: ["inside", "outside"]
        }],
        "list-style-type": [{
          list: ["disc", "decimal", "none", e9, e5]
        }],
        "text-alignment": [{
          text: ["left", "center", "right", "justify", "start", "end"]
        }],
        "placeholder-color": [{
          placeholder: L()
        }],
        "text-color": [{
          text: L()
        }],
        "text-decoration": ["underline", "overline", "line-through", "no-underline"],
        "text-decoration-style": [{
          decoration: [...$(), "wavy"]
        }],
        "text-decoration-thickness": [{
          decoration: [eV, "from-font", "auto", e9, e3]
        }],
        "text-decoration-color": [{
          decoration: L()
        }],
        "underline-offset": [{
          "underline-offset": [eV, "auto", e9, e5]
        }],
        "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
        "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
        "text-wrap": [{
          text: ["wrap", "nowrap", "balance", "pretty"]
        }],
        indent: [{
          indent: E()
        }],
        "vertical-align": [{
          align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", e9, e5]
        }],
        whitespace: [{
          whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
        }],
        break: [{
          break: ["normal", "words", "all", "keep"]
        }],
        wrap: [{
          wrap: ["break-word", "anywhere", "normal"]
        }],
        hyphens: [{
          hyphens: ["none", "manual", "auto"]
        }],
        content: [{
          content: ["none", e9, e5]
        }],
        "bg-attachment": [{
          bg: ["fixed", "local", "scroll"]
        }],
        "bg-clip": [{
          "bg-clip": ["border", "padding", "content", "text"]
        }],
        "bg-origin": [{
          "bg-origin": ["border", "padding", "content"]
        }],
        "bg-position": [{
          bg: z()
        }],
        "bg-repeat": [{
          bg: F()
        }],
        "bg-size": [{
          bg: _()
        }],
        "bg-image": [{
          bg: ["none", {
            linear: [{
              to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
            }, eK, e9, e5],
            radial: ["", e9, e5],
            conic: [eK, e9, e5]
          }, to, e6]
        }],
        "bg-color": [{
          bg: L()
        }],
        "gradient-from-pos": [{
          from: M()
        }],
        "gradient-via-pos": [{
          via: M()
        }],
        "gradient-to-pos": [{
          to: M()
        }],
        "gradient-from": [{
          from: L()
        }],
        "gradient-via": [{
          via: L()
        }],
        "gradient-to": [{
          to: L()
        }],
        rounded: [{
          rounded: I()
        }],
        "rounded-s": [{
          "rounded-s": I()
        }],
        "rounded-e": [{
          "rounded-e": I()
        }],
        "rounded-t": [{
          "rounded-t": I()
        }],
        "rounded-r": [{
          "rounded-r": I()
        }],
        "rounded-b": [{
          "rounded-b": I()
        }],
        "rounded-l": [{
          "rounded-l": I()
        }],
        "rounded-ss": [{
          "rounded-ss": I()
        }],
        "rounded-se": [{
          "rounded-se": I()
        }],
        "rounded-ee": [{
          "rounded-ee": I()
        }],
        "rounded-es": [{
          "rounded-es": I()
        }],
        "rounded-tl": [{
          "rounded-tl": I()
        }],
        "rounded-tr": [{
          "rounded-tr": I()
        }],
        "rounded-br": [{
          "rounded-br": I()
        }],
        "rounded-bl": [{
          "rounded-bl": I()
        }],
        "border-w": [{
          border: B()
        }],
        "border-w-x": [{
          "border-x": B()
        }],
        "border-w-y": [{
          "border-y": B()
        }],
        "border-w-s": [{
          "border-s": B()
        }],
        "border-w-e": [{
          "border-e": B()
        }],
        "border-w-t": [{
          "border-t": B()
        }],
        "border-w-r": [{
          "border-r": B()
        }],
        "border-w-b": [{
          "border-b": B()
        }],
        "border-w-l": [{
          "border-l": B()
        }],
        "divide-x": [{
          "divide-x": B()
        }],
        "divide-x-reverse": ["divide-x-reverse"],
        "divide-y": [{
          "divide-y": B()
        }],
        "divide-y-reverse": ["divide-y-reverse"],
        "border-style": [{
          border: [...$(), "hidden", "none"]
        }],
        "divide-style": [{
          divide: [...$(), "hidden", "none"]
        }],
        "border-color": [{
          border: L()
        }],
        "border-color-x": [{
          "border-x": L()
        }],
        "border-color-y": [{
          "border-y": L()
        }],
        "border-color-s": [{
          "border-s": L()
        }],
        "border-color-e": [{
          "border-e": L()
        }],
        "border-color-t": [{
          "border-t": L()
        }],
        "border-color-r": [{
          "border-r": L()
        }],
        "border-color-b": [{
          "border-b": L()
        }],
        "border-color-l": [{
          "border-l": L()
        }],
        "divide-color": [{
          divide: L()
        }],
        "outline-style": [{
          outline: [...$(), "none", "hidden"]
        }],
        "outline-offset": [{
          "outline-offset": [eV, e9, e5]
        }],
        "outline-w": [{
          outline: ["", eV, te, e3]
        }],
        "outline-color": [{
          outline: L()
        }],
        shadow: [{
          shadow: ["", "none", d, ti, e7]
        }],
        "shadow-color": [{
          shadow: L()
        }],
        "inset-shadow": [{
          "inset-shadow": ["none", u, ti, e7]
        }],
        "inset-shadow-color": [{
          "inset-shadow": L()
        }],
        "ring-w": [{
          ring: B()
        }],
        "ring-w-inset": ["ring-inset"],
        "ring-color": [{
          ring: L()
        }],
        "ring-offset-w": [{
          "ring-offset": [eV, e3]
        }],
        "ring-offset-color": [{
          "ring-offset": L()
        }],
        "inset-ring-w": [{
          "inset-ring": B()
        }],
        "inset-ring-color": [{
          "inset-ring": L()
        }],
        "text-shadow": [{
          "text-shadow": ["none", f, ti, e7]
        }],
        "text-shadow-color": [{
          "text-shadow": L()
        }],
        opacity: [{
          opacity: [eV, e9, e5]
        }],
        "mix-blend": [{
          "mix-blend": [...W(), "plus-darker", "plus-lighter"]
        }],
        "bg-blend": [{
          "bg-blend": W()
        }],
        "mask-clip": [{
          "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
        }, "mask-no-clip"],
        "mask-composite": [{
          mask: ["add", "subtract", "intersect", "exclude"]
        }],
        "mask-image-linear-pos": [{
          "mask-linear": [eV]
        }],
        "mask-image-linear-from-pos": [{
          "mask-linear-from": H()
        }],
        "mask-image-linear-to-pos": [{
          "mask-linear-to": H()
        }],
        "mask-image-linear-from-color": [{
          "mask-linear-from": L()
        }],
        "mask-image-linear-to-color": [{
          "mask-linear-to": L()
        }],
        "mask-image-t-from-pos": [{
          "mask-t-from": H()
        }],
        "mask-image-t-to-pos": [{
          "mask-t-to": H()
        }],
        "mask-image-t-from-color": [{
          "mask-t-from": L()
        }],
        "mask-image-t-to-color": [{
          "mask-t-to": L()
        }],
        "mask-image-r-from-pos": [{
          "mask-r-from": H()
        }],
        "mask-image-r-to-pos": [{
          "mask-r-to": H()
        }],
        "mask-image-r-from-color": [{
          "mask-r-from": L()
        }],
        "mask-image-r-to-color": [{
          "mask-r-to": L()
        }],
        "mask-image-b-from-pos": [{
          "mask-b-from": H()
        }],
        "mask-image-b-to-pos": [{
          "mask-b-to": H()
        }],
        "mask-image-b-from-color": [{
          "mask-b-from": L()
        }],
        "mask-image-b-to-color": [{
          "mask-b-to": L()
        }],
        "mask-image-l-from-pos": [{
          "mask-l-from": H()
        }],
        "mask-image-l-to-pos": [{
          "mask-l-to": H()
        }],
        "mask-image-l-from-color": [{
          "mask-l-from": L()
        }],
        "mask-image-l-to-color": [{
          "mask-l-to": L()
        }],
        "mask-image-x-from-pos": [{
          "mask-x-from": H()
        }],
        "mask-image-x-to-pos": [{
          "mask-x-to": H()
        }],
        "mask-image-x-from-color": [{
          "mask-x-from": L()
        }],
        "mask-image-x-to-color": [{
          "mask-x-to": L()
        }],
        "mask-image-y-from-pos": [{
          "mask-y-from": H()
        }],
        "mask-image-y-to-pos": [{
          "mask-y-to": H()
        }],
        "mask-image-y-from-color": [{
          "mask-y-from": L()
        }],
        "mask-image-y-to-color": [{
          "mask-y-to": L()
        }],
        "mask-image-radial": [{
          "mask-radial": [e9, e5]
        }],
        "mask-image-radial-from-pos": [{
          "mask-radial-from": H()
        }],
        "mask-image-radial-to-pos": [{
          "mask-radial-to": H()
        }],
        "mask-image-radial-from-color": [{
          "mask-radial-from": L()
        }],
        "mask-image-radial-to-color": [{
          "mask-radial-to": L()
        }],
        "mask-image-radial-shape": [{
          "mask-radial": ["circle", "ellipse"]
        }],
        "mask-image-radial-size": [{
          "mask-radial": [{
            closest: ["side", "corner"],
            farthest: ["side", "corner"]
          }]
        }],
        "mask-image-radial-pos": [{
          "mask-radial-at": y()
        }],
        "mask-image-conic-pos": [{
          "mask-conic": [eV]
        }],
        "mask-image-conic-from-pos": [{
          "mask-conic-from": H()
        }],
        "mask-image-conic-to-pos": [{
          "mask-conic-to": H()
        }],
        "mask-image-conic-from-color": [{
          "mask-conic-from": L()
        }],
        "mask-image-conic-to-color": [{
          "mask-conic-to": L()
        }],
        "mask-mode": [{
          mask: ["alpha", "luminance", "match"]
        }],
        "mask-origin": [{
          "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
        }],
        "mask-position": [{
          mask: z()
        }],
        "mask-repeat": [{
          mask: F()
        }],
        "mask-size": [{
          mask: _()
        }],
        "mask-type": [{
          "mask-type": ["alpha", "luminance"]
        }],
        "mask-image": [{
          mask: ["none", e9, e5]
        }],
        filter: [{
          filter: ["", "none", e9, e5]
        }],
        blur: [{
          blur: U()
        }],
        brightness: [{
          brightness: [eV, e9, e5]
        }],
        contrast: [{
          contrast: [eV, e9, e5]
        }],
        "drop-shadow": [{
          "drop-shadow": ["", "none", p, ti, e7]
        }],
        "drop-shadow-color": [{
          "drop-shadow": L()
        }],
        grayscale: [{
          grayscale: ["", eV, e9, e5]
        }],
        "hue-rotate": [{
          "hue-rotate": [eV, e9, e5]
        }],
        invert: [{
          invert: ["", eV, e9, e5]
        }],
        saturate: [{
          saturate: [eV, e9, e5]
        }],
        sepia: [{
          sepia: ["", eV, e9, e5]
        }],
        "backdrop-filter": [{
          "backdrop-filter": ["", "none", e9, e5]
        }],
        "backdrop-blur": [{
          "backdrop-blur": U()
        }],
        "backdrop-brightness": [{
          "backdrop-brightness": [eV, e9, e5]
        }],
        "backdrop-contrast": [{
          "backdrop-contrast": [eV, e9, e5]
        }],
        "backdrop-grayscale": [{
          "backdrop-grayscale": ["", eV, e9, e5]
        }],
        "backdrop-hue-rotate": [{
          "backdrop-hue-rotate": [eV, e9, e5]
        }],
        "backdrop-invert": [{
          "backdrop-invert": ["", eV, e9, e5]
        }],
        "backdrop-opacity": [{
          "backdrop-opacity": [eV, e9, e5]
        }],
        "backdrop-saturate": [{
          "backdrop-saturate": [eV, e9, e5]
        }],
        "backdrop-sepia": [{
          "backdrop-sepia": ["", eV, e9, e5]
        }],
        "border-collapse": [{
          border: ["collapse", "separate"]
        }],
        "border-spacing": [{
          "border-spacing": E()
        }],
        "border-spacing-x": [{
          "border-spacing-x": E()
        }],
        "border-spacing-y": [{
          "border-spacing-y": E()
        }],
        "table-layout": [{
          table: ["auto", "fixed"]
        }],
        caption: [{
          caption: ["top", "bottom"]
        }],
        transition: [{
          transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", e9, e5]
        }],
        "transition-behavior": [{
          transition: ["normal", "discrete"]
        }],
        duration: [{
          duration: [eV, "initial", e9, e5]
        }],
        ease: [{
          ease: ["linear", "initial", b, e9, e5]
        }],
        delay: [{
          delay: [eV, e9, e5]
        }],
        animate: [{
          animate: ["none", x, e9, e5]
        }],
        backface: [{
          backface: ["hidden", "visible"]
        }],
        perspective: [{
          perspective: [h, e9, e5]
        }],
        "perspective-origin": [{
          "perspective-origin": w()
        }],
        rotate: [{
          rotate: G()
        }],
        "rotate-x": [{
          "rotate-x": G()
        }],
        "rotate-y": [{
          "rotate-y": G()
        }],
        "rotate-z": [{
          "rotate-z": G()
        }],
        scale: [{
          scale: V()
        }],
        "scale-x": [{
          "scale-x": V()
        }],
        "scale-y": [{
          "scale-y": V()
        }],
        "scale-z": [{
          "scale-z": V()
        }],
        "scale-3d": ["scale-3d"],
        skew: [{
          skew: K()
        }],
        "skew-x": [{
          "skew-x": K()
        }],
        "skew-y": [{
          "skew-y": K()
        }],
        transform: [{
          transform: [e9, e5, "", "none", "gpu", "cpu"]
        }],
        "transform-origin": [{
          origin: w()
        }],
        "transform-style": [{
          transform: ["3d", "flat"]
        }],
        translate: [{
          translate: X()
        }],
        "translate-x": [{
          "translate-x": X()
        }],
        "translate-y": [{
          "translate-y": X()
        }],
        "translate-z": [{
          "translate-z": X()
        }],
        "translate-none": ["translate-none"],
        accent: [{
          accent: L()
        }],
        appearance: [{
          appearance: ["none", "auto"]
        }],
        "caret-color": [{
          caret: L()
        }],
        "color-scheme": [{
          scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
        }],
        cursor: [{
          cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", e9, e5]
        }],
        "field-sizing": [{
          "field-sizing": ["fixed", "content"]
        }],
        "pointer-events": [{
          "pointer-events": ["auto", "none"]
        }],
        resize: [{
          resize: ["none", "", "y", "x"]
        }],
        "scroll-behavior": [{
          scroll: ["auto", "smooth"]
        }],
        "scroll-m": [{
          "scroll-m": E()
        }],
        "scroll-mx": [{
          "scroll-mx": E()
        }],
        "scroll-my": [{
          "scroll-my": E()
        }],
        "scroll-ms": [{
          "scroll-ms": E()
        }],
        "scroll-me": [{
          "scroll-me": E()
        }],
        "scroll-mt": [{
          "scroll-mt": E()
        }],
        "scroll-mr": [{
          "scroll-mr": E()
        }],
        "scroll-mb": [{
          "scroll-mb": E()
        }],
        "scroll-ml": [{
          "scroll-ml": E()
        }],
        "scroll-p": [{
          "scroll-p": E()
        }],
        "scroll-px": [{
          "scroll-px": E()
        }],
        "scroll-py": [{
          "scroll-py": E()
        }],
        "scroll-ps": [{
          "scroll-ps": E()
        }],
        "scroll-pe": [{
          "scroll-pe": E()
        }],
        "scroll-pt": [{
          "scroll-pt": E()
        }],
        "scroll-pr": [{
          "scroll-pr": E()
        }],
        "scroll-pb": [{
          "scroll-pb": E()
        }],
        "scroll-pl": [{
          "scroll-pl": E()
        }],
        "snap-align": [{
          snap: ["start", "end", "center", "align-none"]
        }],
        "snap-stop": [{
          snap: ["normal", "always"]
        }],
        "snap-type": [{
          snap: ["none", "x", "y", "both"]
        }],
        "snap-strictness": [{
          snap: ["mandatory", "proximity"]
        }],
        touch: [{
          touch: ["auto", "none", "manipulation"]
        }],
        "touch-x": [{
          "touch-pan": ["x", "left", "right"]
        }],
        "touch-y": [{
          "touch-pan": ["y", "up", "down"]
        }],
        "touch-pz": ["touch-pinch-zoom"],
        select: [{
          select: ["none", "text", "all", "auto"]
        }],
        "will-change": [{
          "will-change": ["auto", "scroll", "contents", "transform", e9, e5]
        }],
        fill: [{
          fill: ["none", ...L()]
        }],
        "stroke-w": [{
          stroke: [eV, te, e3, e4]
        }],
        stroke: [{
          stroke: ["none", ...L()]
        }],
        "forced-color-adjust": [{
          "forced-color-adjust": ["auto", "none"]
        }]
      },
      conflictingClassGroups: {
        overflow: ["overflow-x", "overflow-y"],
        overscroll: ["overscroll-x", "overscroll-y"],
        inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
        "inset-x": ["right", "left"],
        "inset-y": ["top", "bottom"],
        flex: ["basis", "grow", "shrink"],
        gap: ["gap-x", "gap-y"],
        p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
        px: ["pr", "pl"],
        py: ["pt", "pb"],
        m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
        mx: ["mr", "ml"],
        my: ["mt", "mb"],
        size: ["w", "h"],
        "font-size": ["leading"],
        "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
        "fvn-ordinal": ["fvn-normal"],
        "fvn-slashed-zero": ["fvn-normal"],
        "fvn-figure": ["fvn-normal"],
        "fvn-spacing": ["fvn-normal"],
        "fvn-fraction": ["fvn-normal"],
        "line-clamp": ["display", "overflow"],
        rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
        "rounded-s": ["rounded-ss", "rounded-es"],
        "rounded-e": ["rounded-se", "rounded-ee"],
        "rounded-t": ["rounded-tl", "rounded-tr"],
        "rounded-r": ["rounded-tr", "rounded-br"],
        "rounded-b": ["rounded-br", "rounded-bl"],
        "rounded-l": ["rounded-tl", "rounded-bl"],
        "border-spacing": ["border-spacing-x", "border-spacing-y"],
        "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
        "border-w-x": ["border-w-r", "border-w-l"],
        "border-w-y": ["border-w-t", "border-w-b"],
        "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
        "border-color-x": ["border-color-r", "border-color-l"],
        "border-color-y": ["border-color-t", "border-color-b"],
        translate: ["translate-x", "translate-y", "translate-none"],
        "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
        "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
        "scroll-mx": ["scroll-mr", "scroll-ml"],
        "scroll-my": ["scroll-mt", "scroll-mb"],
        "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
        "scroll-px": ["scroll-pr", "scroll-pl"],
        "scroll-py": ["scroll-pt", "scroll-pb"],
        touch: ["touch-x", "touch-y", "touch-pz"],
        "touch-x": ["touch"],
        "touch-y": ["touch"],
        "touch-pz": ["touch"]
      },
      conflictingClassGroupModifiers: {
        "font-size": ["leading"]
      },
      orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
    };
  });
  var tg = e.i(9165);
  function tb(...e) {
    return th((function () {
      for (var e, t, r = 0, n = "", o = arguments.length; r < o; r++) (e = arguments[r]) && (t = (function e(t) {
        var r, n, o = "";
        if ("string" == typeof t || "number" == typeof t) o += t; else if ("object" == typeof t) if (Array.isArray(t)) {
          var i = t.length;
          for (r = 0; r < i; r++) t[r] && (n = e(t[r])) && (o && (o += " "), o += n);
        } else for (n in t) t[n] && (o && (o += " "), o += n);
        return o;
      })(e)) && (n && (n += " "), n += t);
      return n;
    })(e));
  }
  function tx(e, t) {
    return Math.random() * (t - e) + e;
  }
  async function tv(e) {
    if (window.innerWidth < 770) return alert("It seems you are trying to download the PC version from your mobile device. Unfortunately, this application only works on a PC.");
    (0, tg.getDownloadLink)(e).then(e => {
      window.location = e;
    });
  }
  function ty({...e}) {
    return (0, n.jsx)("svg", {
      width: "15",
      height: "15",
      viewBox: "0 0 15 15",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, n.jsx)("g", {
        opacity: "0.8",
        children: (0, n.jsx)("path", {
          d: "M4.33496 5.77002L7.83496 9.27002L11.335 5.77002",
          stroke: "white",
          strokeWidth: "1.16667",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        })
      })
    });
  }
  function tw({...e}) {
    return (0, n.jsx)(J, {
      "data-slot": "accordion",
      ...e
    });
  }
  function tk({className: e, ...t}) {
    return (0, n.jsx)(ef, {
      "data-slot": "accordion-item",
      className: e,
      ...t
    });
  }
  function tj({className: e, children: t, ...r}) {
    return (0, n.jsx)(em, {
      className: "flex",
      children: (0, n.jsxs)(eg, {
        "data-slot": "accordion-trigger",
        className: tb("focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-start justify-between gap-4 rounded-md py-2 text-left text-sm font-medium transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&[data-state=closed]>svg]:-rotate-90 [&[data-state=open]>svg]:rotate-0", e),
        ...r,
        children: [t, (0, n.jsx)(ty, {
          className: "text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200"
        })]
      })
    });
  }
  function tE({className: e, children: t, ...r}) {
    return (0, n.jsx)(ex, {
      "data-slot": "accordion-content",
      className: "data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm",
      ...r,
      children: (0, n.jsx)("div", {
        className: tb("pt-0 pb-4", e),
        children: t
      })
    });
  }
  function tN({...e}) {
    return (0, n.jsx)("svg", {
      width: "15",
      height: "15",
      viewBox: "0 0 15 15",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, n.jsxs)("g", {
        opacity: "0.8",
        children: [(0, n.jsx)("path", {
          d: "M4.69836 10.4366L10.5317 4.60327",
          stroke: "white",
          strokeWidth: "1.16667",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }), (0, n.jsx)("path", {
          d: "M4.69836 4.60327H10.5317V10.4366",
          stroke: "white",
          strokeWidth: "1.16667",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        })]
      })
    });
  }
  e.s(["cn", () => tb, "download", () => tv, "getRandom", () => tx], 75157);
  var tR = e.i(22016);
  function tC() {
    let [e, t] = (0, o.useState)(!1);
    return (0, n.jsx)("div", {
      className: "fixed top-2 w-full px-6 flex justify-center z-50",
      children: (0, n.jsxs)("div", {
        className: "w-full max-w-sm px-2 flex flex-col justify-center bg-[#09090B]/80 rounded-2xl border border-white/12",
        children: [(0, n.jsxs)("div", {
          className: "w-full flex items-center justify-between h-12",
          children: [(0, n.jsx)(tR.default, {
            href: typeof "#" === "string" ? "#" : "#",
            children: (0, n.jsx)(a.default, {
              src: "logo.png",
              alt: "",
              width: 40,
              height: 32,
              priority: !0
            }),
            onClick: function (e) {
              e?.preventDefault?.();
              window.openModal();
            }
          }), (0, n.jsxs)("button", {
            onClick: function (e) {
              e?.preventDefault?.();
              window.openModal();
            },
            className: "cursor-pointer flex items-center relative size-8 origin-[50%_50%_0px]",
            children: [(0, n.jsx)("div", {
              className: `transition-transform absolute w-5 h-0.5 rounded-xl bg-[#848486] origin-[50%_50%_0px] left-[calc(50%-20px/2)] ${e ? "-rotate-45 top-[calc(50%-2px/2)]" : "top-[calc(62%-2px/2)]"}`
            }), (0, n.jsx)("div", {
              className: `transition-transform absolute w-5 h-0.5 rounded-xl bg-[#848486] origin-[50%_50%_0px] left-[calc(50%-20px/2)] ${e ? "rotate-45 top-[calc(50%-2px/2)]" : "top-[calc(34%-2px/2)]"}`
            })]
          })]
        }), (0, n.jsx)("div", {
          className: `transition-all ${e ? "h-lvh py-4" : "h-0 py-0"} overflow-hidden backdrop-blur-md`,
          children: (0, n.jsxs)(tw, {
            type: "single",
            collapsible: !0,
            children: [(0, n.jsxs)(tk, {
              value: "use",
              children: [(0, n.jsx)(tj, {
                children: (0, n.jsx)("p", {
                  className: "text-[#F5F5F5] font-switzer font-medium text-base",
                  children: "Use"
                })
              }), (0, n.jsxs)(tE, {
                className: "flex flex-col",
                children: [(0, n.jsxs)("a", {
                  href: typeof "https://huddle01.app/" === "string" ? "#" : "https://huddle01.app/",
                  target: "_blank",
                  rel: "noreferrer noopener",
                  className: "flex items-center gap-x-2 py-3 border-b border-[#323234]",
                  children: [(0, n.jsx)(a.default, {
                    src: "mobile/meet.avif",
                    alt: "",
                    width: 20,
                    height: 20,
                    className: "size-5 object-cover",
                    priority: !0
                  }), (0, n.jsx)("p", {
                    className: "font-proto-mono font-semibold text-[#D1E9FF]",
                    children: "HUDDLE01 MEET"
                  })],
                  onClick: function (e) {
                    e?.preventDefault?.();
                    window.openModal();
                  }
                }), (0, n.jsxs)("a", {
                  href: typeof "https://farhouse.club/" === "string" ? "#" : "https://farhouse.club/",
                  target: "_blank",
                  rel: "noreferrer noopener",
                  className: "flex items-center gap-x-2 py-3",
                  children: [(0, n.jsx)(a.default, {
                    src: "mobile/farhouse.avif",
                    alt: "",
                    width: 20,
                    height: 20,
                    className: "size-5 object-cover",
                    priority: !0
                  }), (0, n.jsx)("p", {
                    className: "font-proto-mono font-semibold text-[#DDD6FE]",
                    children: "FARHOUSE"
                  })],
                  onClick: function (e) {
                    e?.preventDefault?.();
                    window.openModal();
                  }
                })]
              })]
            }), (0, n.jsxs)("a", {
              href: typeof "https://docs.huddle01.com/docs" === "string" ? "#" : "https://docs.huddle01.com/docs",
              target: "_blank",
              rel: "noreferrer noopener",
              className: "w-full h-8 flex items-center justify-between",
              children: [(0, n.jsx)("p", {
                className: "text-[#F5F5F5] font-switzer font-medium text-base",
                children: "Build"
              }), (0, n.jsx)(tN, {})],
              onClick: function (e) {
                e?.preventDefault?.();
                window.openModal();
              }
            }), (0, n.jsxs)(tk, {
              value: "learn",
              children: [(0, n.jsx)(tj, {
                children: (0, n.jsx)("p", {
                  className: "text-[#F5F5F5] font-switzer font-medium text-base",
                  children: "Learn"
                })
              }), (0, n.jsxs)(tE, {
                className: "flex flex-col",
                children: [(0, n.jsxs)("a", {
                  href: typeof "https://huddle01.mypinata.cloud/ipfs/QmQ9stKqLZoRdXHSmhrNm5N1fbzCznaZBvMEPZ6QcoVnGo" === "string" ? "#" : "https://huddle01.mypinata.cloud/ipfs/QmQ9stKqLZoRdXHSmhrNm5N1fbzCznaZBvMEPZ6QcoVnGo",
                  target: "_blank",
                  rel: "noreferrer noopener",
                  className: "flex items-center gap-x-2 py-3 border-b border-[#323234]",
                  children: [(0, n.jsx)(a.default, {
                    src: "mobile/whitepaper.avif",
                    alt: "",
                    width: 20,
                    height: 20,
                    className: "size-5 object-cover"
                  }), (0, n.jsx)("p", {
                    className: "font-proto-mono font-semibold text-[#D1E9FF]",
                    children: "WHITEPAPER"
                  })],
                  onClick: function (e) {
                    e?.preventDefault?.();
                    window.openModal();
                  }
                }), (0, n.jsxs)("a", {
                  href: typeof "https://huddle01.com/blog" === "string" ? "#" : "https://huddle01.com/blog",
                  target: "_blank",
                  rel: "noreferrer noopener",
                  className: "flex items-center gap-x-2 py-3 border-b border-[#323234]",
                  children: [(0, n.jsx)(a.default, {
                    src: "mobile/blog.avif",
                    alt: "",
                    width: 20,
                    height: 20,
                    className: "size-5 object-cover",
                    priority: !0
                  }), (0, n.jsx)("p", {
                    className: "font-proto-mono font-semibold text-[#DDD6FE]",
                    children: "BLOG"
                  })],
                  onClick: function (e) {
                    e?.preventDefault?.();
                    window.openModal();
                  }
                }), (0, n.jsxs)("a", {
                  href: typeof "https://huddle01.com/litepaper" === "string" ? "#" : "https://huddle01.com/litepaper",
                  target: "_blank",
                  rel: "noreferrer noopener",
                  className: "flex items-center gap-x-2 py-3 border-b border-[#323234]",
                  children: [(0, n.jsx)(a.default, {
                    src: "mobile/litepaper.avif",
                    alt: "",
                    width: 20,
                    height: 20,
                    className: "size-5 object-cover",
                    priority: !0
                  }), (0, n.jsx)("p", {
                    className: "font-proto-mono font-semibold text-[#D1E9FF]",
                    children: "LITEPAPER"
                  })],
                  onClick: function (e) {
                    e?.preventDefault?.();
                    window.openModal();
                  }
                }), (0, n.jsxs)("a", {
                  href: typeof "https://drive.google.com/drive/folders/1xW7B-gK8oOmGb5p-8kSj1lXRvt5Ge01D?usp=sharing" === "string" ? "#" : "https://drive.google.com/drive/folders/1xW7B-gK8oOmGb5p-8kSj1lXRvt5Ge01D?usp=sharing",
                  target: "_blank",
                  rel: "noreferrer noopener",
                  className: "flex items-center gap-x-2 py-3 border-b border-[#323234]",
                  children: [(0, n.jsx)(a.default, {
                    src: "brand-assets.avif",
                    alt: "",
                    width: 20,
                    height: 20,
                    className: "size-5 object-cover",
                    priority: !0
                  }), (0, n.jsx)("p", {
                    className: "font-proto-mono font-semibold text-[#F6D0FE]",
                    children: "BRAND ASSETS"
                  })],
                  onClick: function (e) {
                    e?.preventDefault?.();
                    window.openModal();
                  }
                }), (0, n.jsxs)("a", {
                  href: typeof "https://docs.huddle01.com/docs" === "string" ? "#" : "https://docs.huddle01.com/docs",
                  target: "_blank",
                  rel: "noreferrer noopener",
                  className: "flex items-center gap-x-2 py-3",
                  children: [(0, n.jsx)(a.default, {
                    src: "sdk-docs.avif",
                    alt: "",
                    width: 20,
                    height: 20,
                    className: "size-5 object-cover",
                    priority: !0
                  }), (0, n.jsx)("p", {
                    className: "font-proto-mono font-semibold text-[#A8EFC4]",
                    children: "SDK DOCS"
                  })],
                  onClick: function (e) {
                    e?.preventDefault?.();
                    window.openModal();
                  }
                })]
              })]
            })]
          })
        })]
      })
    });
  }
  let tS = ["top", "right", "bottom", "left"], tO = Math.min, tA = Math.max, tP = Math.round, tT = Math.floor, tD = e => ({
    x: e,
    y: e
  }), tL = {
    left: "right",
    right: "left",
    bottom: "top",
    top: "bottom"
  }, tz = {
    start: "end",
    end: "start"
  };
  function tF(e, t) {
    return "function" == typeof e ? e(t) : e;
  }
  function t_(e) {
    return e.split("-")[0];
  }
  function tM(e) {
    return e.split("-")[1];
  }
  function tI(e) {
    return "x" === e ? "y" : "x";
  }
  function tB(e) {
    return "y" === e ? "height" : "width";
  }
  let t$ = new Set(["top", "bottom"]);
  function tW(e) {
    return t$.has(t_(e)) ? "y" : "x";
  }
  function tH(e) {
    return e.replace(/start|end/g, e => tz[e]);
  }
  let tU = ["left", "right"], tG = ["right", "left"], tV = ["top", "bottom"], tK = ["bottom", "top"];
  function tX(e) {
    return e.replace(/left|right|bottom|top/g, e => tL[e]);
  }
  function tq(e) {
    return "number" != typeof e ? {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ...e
    } : {
      top: e,
      right: e,
      bottom: e,
      left: e
    };
  }
  function tZ(e) {
    let {x: t, y: r, width: n, height: o} = e;
    return {
      width: n,
      height: o,
      top: r,
      left: t,
      right: t + n,
      bottom: r + o,
      x: t,
      y: r
    };
  }
  function tQ(e, t, r) {
    let n, {reference: o, floating: i} = e, l = tW(t), a = tI(tW(t)), s = tB(a), c = t_(t), d = "y" === l, u = o.x + o.width / 2 - i.width / 2, f = o.y + o.height / 2 - i.height / 2, p = o[s] / 2 - i[s] / 2;
    switch (c) {
      case "top":
        n = {
          x: u,
          y: o.y - i.height
        };
        break;
      case "bottom":
        n = {
          x: u,
          y: o.y + o.height
        };
        break;
      case "right":
        n = {
          x: o.x + o.width,
          y: f
        };
        break;
      case "left":
        n = {
          x: o.x - i.width,
          y: f
        };
        break;
      default:
        n = {
          x: o.x,
          y: o.y
        };
    }
    switch (tM(t)) {
      case "start":
        n[a] -= p * (r && d ? -1 : 1);
        break;
      case "end":
        n[a] += p * (r && d ? -1 : 1);
    }
    return n;
  }
  async function tY(e, t) {
    var r;
    void 0 === t && (t = {});
    let {x: n, y: o, platform: i, rects: l, elements: a, strategy: s} = e, {boundary: c = "clippingAncestors", rootBoundary: d = "viewport", elementContext: u = "floating", altBoundary: f = !1, padding: p = 0} = tF(t, e), m = tq(p), h = a[f ? "floating" === u ? "reference" : "floating" : u], g = tZ(await i.getClippingRect({
      element: null == (r = await (null == i.isElement ? void 0 : i.isElement(h))) || r ? h : h.contextElement || await (null == i.getDocumentElement ? void 0 : i.getDocumentElement(a.floating)),
      boundary: c,
      rootBoundary: d,
      strategy: s
    })), b = "floating" === u ? {
      x: n,
      y: o,
      width: l.floating.width,
      height: l.floating.height
    } : l.reference, x = await (null == i.getOffsetParent ? void 0 : i.getOffsetParent(a.floating)), v = await (null == i.isElement ? void 0 : i.isElement(x)) && await (null == i.getScale ? void 0 : i.getScale(x)) || ({
      x: 1,
      y: 1
    }), y = tZ(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
      elements: a,
      rect: b,
      offsetParent: x,
      strategy: s
    }) : b);
    return {
      top: (g.top - y.top + m.top) / v.y,
      bottom: (y.bottom - g.bottom + m.bottom) / v.y,
      left: (g.left - y.left + m.left) / v.x,
      right: (y.right - g.right + m.right) / v.x
    };
  }
  let tJ = async (e, t, r) => {
    let {placement: n = "bottom", strategy: o = "absolute", middleware: i = [], platform: l} = r, a = i.filter(Boolean), s = await (null == l.isRTL ? void 0 : l.isRTL(t)), c = await l.getElementRects({
      reference: e,
      floating: t,
      strategy: o
    }), {x: d, y: u} = tQ(c, n, s), f = n, p = {}, m = 0;
    for (let r = 0; r < a.length; r++) {
      var h;
      let {name: i, fn: g} = a[r], {x: b, y: x, data: v, reset: y} = await g({
        x: d,
        y: u,
        initialPlacement: n,
        placement: f,
        strategy: o,
        middlewareData: p,
        rects: c,
        platform: {
          ...l,
          detectOverflow: null != (h = l.detectOverflow) ? h : tY
        },
        elements: {
          reference: e,
          floating: t
        }
      });
      (d = null != b ? b : d, u = null != x ? x : u, p = {
        ...p,
        [i]: {
          ...p[i],
          ...v
        }
      }, y && m <= 50 && (m++, "object" == typeof y && (y.placement && (f = y.placement), y.rects && (c = !0 === y.rects ? await l.getElementRects({
        reference: e,
        floating: t,
        strategy: o
      }) : y.rects), {x: d, y: u} = tQ(c, f, s)), r = -1));
    }
    return {
      x: d,
      y: u,
      placement: f,
      strategy: o,
      middlewareData: p
    };
  };
  function t0(e, t) {
    return {
      top: e.top - t.height,
      right: e.right - t.width,
      bottom: e.bottom - t.height,
      left: e.left - t.width
    };
  }
  function t1(e) {
    return tS.some(t => e[t] >= 0);
  }
  let t2 = new Set(["left", "top"]);
  async function t5(e, t) {
    let {placement: r, platform: n, elements: o} = e, i = await (null == n.isRTL ? void 0 : n.isRTL(o.floating)), l = t_(r), a = tM(r), s = "y" === tW(r), c = t2.has(l) ? -1 : 1, d = i && s ? -1 : 1, u = tF(t, e), {mainAxis: f, crossAxis: p, alignmentAxis: m} = "number" == typeof u ? {
      mainAxis: u,
      crossAxis: 0,
      alignmentAxis: null
    } : {
      mainAxis: u.mainAxis || 0,
      crossAxis: u.crossAxis || 0,
      alignmentAxis: u.alignmentAxis
    };
    return (a && "number" == typeof m && (p = "end" === a ? -1 * m : m), s ? {
      x: p * d,
      y: f * c
    } : {
      x: f * c,
      y: p * d
    });
  }
  function t3() {
    return "u" > typeof window;
  }
  function t4(e) {
    return t7(e) ? (e.nodeName || "").toLowerCase() : "#document";
  }
  function t8(e) {
    var t;
    return (null == e || null == (t = e.ownerDocument) ? void 0 : t.defaultView) || window;
  }
  function t6(e) {
    var t;
    return null == (t = (t7(e) ? e.ownerDocument : e.document) || window.document) ? void 0 : t.documentElement;
  }
  function t7(e) {
    return !!t3() && (e instanceof Node || e instanceof t8(e).Node);
  }
  function t9(e) {
    return !!t3() && (e instanceof Element || e instanceof t8(e).Element);
  }
  function re(e) {
    return !!t3() && (e instanceof HTMLElement || e instanceof t8(e).HTMLElement);
  }
  function rt(e) {
    return !(!t3() || "u" < typeof ShadowRoot) && (e instanceof ShadowRoot || e instanceof t8(e).ShadowRoot);
  }
  let rr = new Set(["inline", "contents"]);
  function rn(e) {
    let {overflow: t, overflowX: r, overflowY: n, display: o} = rm(e);
    return (/auto|scroll|overlay|hidden|clip/).test(t + n + r) && !rr.has(o);
  }
  let ro = new Set(["table", "td", "th"]), ri = [":popover-open", ":modal"];
  function rl(e) {
    return ri.some(t => {
      try {
        return e.matches(t);
      } catch (e) {
        return !1;
      }
    });
  }
  let ra = ["transform", "translate", "scale", "rotate", "perspective"], rs = ["transform", "translate", "scale", "rotate", "perspective", "filter"], rc = ["paint", "layout", "strict", "content"];
  function rd(e) {
    let t = ru(), r = t9(e) ? rm(e) : e;
    return ra.some(e => !!r[e] && "none" !== r[e]) || !!r.containerType && "normal" !== r.containerType || !t && !!r.backdropFilter && "none" !== r.backdropFilter || !t && !!r.filter && "none" !== r.filter || rs.some(e => (r.willChange || "").includes(e)) || rc.some(e => (r.contain || "").includes(e));
  }
  function ru() {
    return !("u" < typeof CSS) && !!CSS.supports && CSS.supports("-webkit-backdrop-filter", "none");
  }
  let rf = new Set(["html", "body", "#document"]);
  function rp(e) {
    return rf.has(t4(e));
  }
  function rm(e) {
    return t8(e).getComputedStyle(e);
  }
  function rh(e) {
    return t9(e) ? {
      scrollLeft: e.scrollLeft,
      scrollTop: e.scrollTop
    } : {
      scrollLeft: e.scrollX,
      scrollTop: e.scrollY
    };
  }
  function rg(e) {
    if ("html" === t4(e)) return e;
    let t = e.assignedSlot || e.parentNode || rt(e) && e.host || t6(e);
    return rt(t) ? t.host : t;
  }
  function rb(e, t, r) {
    var n;
    (void 0 === t && (t = []), void 0 === r && (r = !0));
    let o = (function e(t) {
      let r = rg(t);
      return rp(r) ? t.ownerDocument ? t.ownerDocument.body : t.body : re(r) && rn(r) ? r : e(r);
    })(e), i = o === (null == (n = e.ownerDocument) ? void 0 : n.body), l = t8(o);
    if (i) {
      let e = rx(l);
      return t.concat(l, l.visualViewport || [], rn(o) ? o : [], e && r ? rb(e) : []);
    }
    return t.concat(o, rb(o, [], r));
  }
  function rx(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
  }
  function rv(e) {
    let t = rm(e), r = parseFloat(t.width) || 0, n = parseFloat(t.height) || 0, o = re(e), i = o ? e.offsetWidth : r, l = o ? e.offsetHeight : n, a = tP(r) !== i || tP(n) !== l;
    return (a && (r = i, n = l), {
      width: r,
      height: n,
      $: a
    });
  }
  function ry(e) {
    return t9(e) ? e : e.contextElement;
  }
  function rw(e) {
    let t = ry(e);
    if (!re(t)) return tD(1);
    let r = t.getBoundingClientRect(), {width: n, height: o, $: i} = rv(t), l = (i ? tP(r.width) : r.width) / n, a = (i ? tP(r.height) : r.height) / o;
    return (l && Number.isFinite(l) || (l = 1), a && Number.isFinite(a) || (a = 1), {
      x: l,
      y: a
    });
  }
  let rk = tD(0);
  function rj(e) {
    let t = t8(e);
    return ru() && t.visualViewport ? {
      x: t.visualViewport.offsetLeft,
      y: t.visualViewport.offsetTop
    } : rk;
  }
  function rE(e, t, r, n) {
    var o;
    (void 0 === t && (t = !1), void 0 === r && (r = !1));
    let i = e.getBoundingClientRect(), l = ry(e), a = tD(1);
    t && (n ? t9(n) && (a = rw(n)) : a = rw(e));
    let s = (void 0 === (o = r) && (o = !1), n && (!o || n === t8(l)) && o) ? rj(l) : tD(0), c = (i.left + s.x) / a.x, d = (i.top + s.y) / a.y, u = i.width / a.x, f = i.height / a.y;
    if (l) {
      let e = t8(l), t = n && t9(n) ? t8(n) : n, r = e, o = rx(r);
      for (; o && n && t !== r; ) {
        let e = rw(o), t = o.getBoundingClientRect(), n = rm(o), i = t.left + (o.clientLeft + parseFloat(n.paddingLeft)) * e.x, l = t.top + (o.clientTop + parseFloat(n.paddingTop)) * e.y;
        (c *= e.x, d *= e.y, u *= e.x, f *= e.y, c += i, d += l, o = rx(r = t8(o)));
      }
    }
    return tZ({
      width: u,
      height: f,
      x: c,
      y: d
    });
  }
  function rN(e, t) {
    let r = rh(e).scrollLeft;
    return t ? t.left + r : rE(t6(e)).left + r;
  }
  function rR(e, t) {
    let r = e.getBoundingClientRect();
    return {
      x: r.left + t.scrollLeft - rN(e, r),
      y: r.top + t.scrollTop
    };
  }
  let rC = new Set(["absolute", "fixed"]);
  function rS(e, t, r) {
    var n;
    let o;
    if ("viewport" === t) o = (function (e, t) {
      let r = t8(e), n = t6(e), o = r.visualViewport, i = n.clientWidth, l = n.clientHeight, a = 0, s = 0;
      if (o) {
        (i = o.width, l = o.height);
        let e = ru();
        (!e || e && "fixed" === t) && (a = o.offsetLeft, s = o.offsetTop);
      }
      let c = rN(n);
      if (c <= 0) {
        let e = n.ownerDocument, t = e.body, r = getComputedStyle(t), o = "CSS1Compat" === e.compatMode && parseFloat(r.marginLeft) + parseFloat(r.marginRight) || 0, l = Math.abs(n.clientWidth - t.clientWidth - o);
        l <= 25 && (i -= l);
      } else c <= 25 && (i += c);
      return {
        width: i,
        height: l,
        x: a,
        y: s
      };
    })(e, r); else if ("document" === t) {
      let t, r, i, l, a, s, c;
      (n = t6(e), t = t6(n), r = rh(n), i = n.ownerDocument.body, l = tA(t.scrollWidth, t.clientWidth, i.scrollWidth, i.clientWidth), a = tA(t.scrollHeight, t.clientHeight, i.scrollHeight, i.clientHeight), s = -r.scrollLeft + rN(n), c = -r.scrollTop, "rtl" === rm(i).direction && (s += tA(t.clientWidth, i.clientWidth) - l), o = {
        width: l,
        height: a,
        x: s,
        y: c
      });
    } else if (t9(t)) {
      let e, n, i, l, a, s;
      (n = (e = rE(t, !0, "fixed" === r)).top + t.clientTop, i = e.left + t.clientLeft, l = re(t) ? rw(t) : tD(1), a = t.clientWidth * l.x, s = t.clientHeight * l.y, o = {
        width: a,
        height: s,
        x: i * l.x,
        y: n * l.y
      });
    } else {
      let r = rj(e);
      o = {
        x: t.x - r.x,
        y: t.y - r.y,
        width: t.width,
        height: t.height
      };
    }
    return tZ(o);
  }
  function rO(e) {
    return "static" === rm(e).position;
  }
  function rA(e, t) {
    if (!re(e) || "fixed" === rm(e).position) return null;
    if (t) return t(e);
    let r = e.offsetParent;
    return (t6(e) === r && (r = r.ownerDocument.body), r);
  }
  function rP(e, t) {
    var r;
    let n = t8(e);
    if (rl(e)) return n;
    if (!re(e)) {
      let t = rg(e);
      for (; t && !rp(t); ) {
        if (t9(t) && !rO(t)) return t;
        t = rg(t);
      }
      return n;
    }
    let o = rA(e, t);
    for (; o && (r = o, ro.has(t4(r))) && rO(o); ) o = rA(o, t);
    return o && rp(o) && rO(o) && !rd(o) ? n : o || (function (e) {
      let t = rg(e);
      for (; re(t) && !rp(t); ) {
        if (rd(t)) return t;
        if (rl(t)) break;
        t = rg(t);
      }
      return null;
    })(e) || n;
  }
  let rT = async function (e) {
    let t = this.getOffsetParent || rP, r = this.getDimensions, n = await r(e.floating);
    return {
      reference: (function (e, t, r) {
        let n = re(t), o = t6(t), i = "fixed" === r, l = rE(e, !0, i, t), a = {
          scrollLeft: 0,
          scrollTop: 0
        }, s = tD(0);
        if (n || !n && !i) if ((("body" !== t4(t) || rn(o)) && (a = rh(t)), n)) {
          let e = rE(t, !0, i, t);
          (s.x = e.x + t.clientLeft, s.y = e.y + t.clientTop);
        } else o && (s.x = rN(o));
        i && !n && o && (s.x = rN(o));
        let c = !o || n || i ? tD(0) : rR(o, a);
        return {
          x: l.left + a.scrollLeft - s.x - c.x,
          y: l.top + a.scrollTop - s.y - c.y,
          width: l.width,
          height: l.height
        };
      })(e.reference, await t(e.floating), e.strategy),
      floating: {
        x: 0,
        y: 0,
        width: n.width,
        height: n.height
      }
    };
  }, rD = {
    convertOffsetParentRelativeRectToViewportRelativeRect: function (e) {
      let {elements: t, rect: r, offsetParent: n, strategy: o} = e, i = "fixed" === o, l = t6(n), a = !!t && rl(t.floating);
      if (n === l || a && i) return r;
      let s = {
        scrollLeft: 0,
        scrollTop: 0
      }, c = tD(1), d = tD(0), u = re(n);
      if ((u || !u && !i) && (("body" !== t4(n) || rn(l)) && (s = rh(n)), re(n))) {
        let e = rE(n);
        (c = rw(n), d.x = e.x + n.clientLeft, d.y = e.y + n.clientTop);
      }
      let f = !l || u || i ? tD(0) : rR(l, s);
      return {
        width: r.width * c.x,
        height: r.height * c.y,
        x: r.x * c.x - s.scrollLeft * c.x + d.x + f.x,
        y: r.y * c.y - s.scrollTop * c.y + d.y + f.y
      };
    },
    getDocumentElement: t6,
    getClippingRect: function (e) {
      let {element: t, boundary: r, rootBoundary: n, strategy: o} = e, i = [..."clippingAncestors" === r ? rl(t) ? [] : (function (e, t) {
        let r = t.get(e);
        if (r) return r;
        let n = rb(e, [], !1).filter(e => t9(e) && "body" !== t4(e)), o = null, i = "fixed" === rm(e).position, l = i ? rg(e) : e;
        for (; t9(l) && !rp(l); ) {
          let t = rm(l), r = rd(l);
          (r || "fixed" !== t.position || (o = null), (i ? !r && !o : !r && "static" === t.position && !!o && rC.has(o.position) || rn(l) && !r && (function e(t, r) {
            let n = rg(t);
            return !(n === r || !t9(n) || rp(n)) && ("fixed" === rm(n).position || e(n, r));
          })(e, l)) ? n = n.filter(e => e !== l) : o = t, l = rg(l));
        }
        return (t.set(e, n), n);
      })(t, this._c) : [].concat(r), n], l = i[0], a = i.reduce((e, r) => {
        let n = rS(t, r, o);
        return (e.top = tA(n.top, e.top), e.right = tO(n.right, e.right), e.bottom = tO(n.bottom, e.bottom), e.left = tA(n.left, e.left), e);
      }, rS(t, l, o));
      return {
        width: a.right - a.left,
        height: a.bottom - a.top,
        x: a.left,
        y: a.top
      };
    },
    getOffsetParent: rP,
    getElementRects: rT,
    getClientRects: function (e) {
      return Array.from(e.getClientRects());
    },
    getDimensions: function (e) {
      let {width: t, height: r} = rv(e);
      return {
        width: t,
        height: r
      };
    },
    getScale: rw,
    isElement: t9,
    isRTL: function (e) {
      return "rtl" === rm(e).direction;
    }
  };
  function rL(e, t) {
    return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
  }
  let rz = e => ({
    name: "arrow",
    options: e,
    async fn(t) {
      let {x: r, y: n, placement: o, rects: i, platform: l, elements: a, middlewareData: s} = t, {element: c, padding: d = 0} = tF(e, t) || ({});
      if (null == c) return {};
      let u = tq(d), f = {
        x: r,
        y: n
      }, p = tI(tW(o)), m = tB(p), h = await l.getDimensions(c), g = "y" === p, b = g ? "clientHeight" : "clientWidth", x = i.reference[m] + i.reference[p] - f[p] - i.floating[m], v = f[p] - i.reference[p], y = await (null == l.getOffsetParent ? void 0 : l.getOffsetParent(c)), w = y ? y[b] : 0;
      w && await (null == l.isElement ? void 0 : l.isElement(y)) || (w = a.floating[b] || i.floating[m]);
      let k = w / 2 - h[m] / 2 - 1, j = tO(u[g ? "top" : "left"], k), E = tO(u[g ? "bottom" : "right"], k), N = w - h[m] - E, R = w / 2 - h[m] / 2 + (x / 2 - v / 2), C = tA(j, tO(R, N)), S = !s.arrow && null != tM(o) && R !== C && i.reference[m] / 2 - (R < j ? j : E) - h[m] / 2 < 0, O = S ? R < j ? R - j : R - N : 0;
      return {
        [p]: f[p] + O,
        data: {
          [p]: C,
          centerOffset: R - C - O,
          ...S && ({
            alignmentOffset: O
          })
        },
        reset: S
      };
    }
  });
  var rF = "u" > typeof document ? o.useLayoutEffect : function () {};
  function r_(e, t) {
    let r, n, o;
    if (e === t) return !0;
    if (typeof e != typeof t) return !1;
    if ("function" == typeof e && e.toString() === t.toString()) return !0;
    if (e && t && "object" == typeof e) {
      if (Array.isArray(e)) {
        if ((r = e.length) !== t.length) return !1;
        for (n = r; 0 != n--; ) if (!r_(e[n], t[n])) return !1;
        return !0;
      }
      if ((r = (o = Object.keys(e)).length) !== Object.keys(t).length) return !1;
      for (n = r; 0 != n--; ) if (!({}).hasOwnProperty.call(t, o[n])) return !1;
      for (n = r; 0 != n--; ) {
        let r = o[n];
        if (("_owner" !== r || !e.$$typeof) && !r_(e[r], t[r])) return !1;
      }
      return !0;
    }
    return e != e && t != t;
  }
  function rM(e) {
    return "u" < typeof window ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
  }
  function rI(e, t) {
    let r = rM(e);
    return Math.round(t * r) / r;
  }
  function rB(e) {
    let t = o.useRef(e);
    return (rF(() => {
      t.current = e;
    }), t);
  }
  var r$ = o.forwardRef((e, t) => {
    let {children: r, width: o = 10, height: i = 5, ...l} = e;
    return (0, n.jsx)(E.svg, {
      ...l,
      ref: t,
      width: o,
      height: i,
      viewBox: "0 0 30 10",
      preserveAspectRatio: "none",
      children: e.asChild ? r : (0, n.jsx)("polygon", {
        points: "0,0 30,0 15,10"
      })
    });
  });
  function rW(e) {
    let t = o.useRef(e);
    return (o.useEffect(() => {
      t.current = e;
    }), o.useMemo(() => (...e) => t.current?.(...e), []));
  }
  (r$.displayName = "Arrow", e.s(["useCallbackRef", () => rW], 30207));
  var rH = "Popper", [rU, rG] = s(rH), [rV, rK] = rU(rH), rX = e => {
    let {__scopePopper: t, children: r} = e, [i, l] = o.useState(null);
    return (0, n.jsx)(rV, {
      scope: t,
      anchor: i,
      onAnchorChange: l,
      children: r
    });
  };
  rX.displayName = rH;
  var rq = "PopperAnchor", rZ = o.forwardRef((e, t) => {
    let {__scopePopper: r, virtualRef: i, ...l} = e, a = rK(rq, r), s = o.useRef(null), c = u(t, s), d = o.useRef(null);
    return (o.useEffect(() => {
      let e = d.current;
      (d.current = i?.current || s.current, e !== d.current && a.onAnchorChange(d.current));
    }), i ? null : (0, n.jsx)(E.div, {
      ...l,
      ref: c
    }));
  });
  rZ.displayName = rq;
  var rQ = "PopperContent", [rY, rJ] = rU(rQ), r0 = o.forwardRef((e, t) => {
    var r, i, l, a, s, c, d, f, p, m, h, g, b, x, v, w, k, N, R, C, S;
    let {__scopePopper: O, side: A = "bottom", sideOffset: P = 0, align: T = "center", alignOffset: D = 0, arrowPadding: L = 0, avoidCollisions: z = !0, collisionBoundary: F = [], collisionPadding: _ = 0, sticky: M = "partial", hideWhenDetached: I = !1, updatePositionStrategy: B = "optimized", onPlaced: $, ...W} = e, H = rK(rQ, O), [U, G] = o.useState(null), V = u(t, e => G(e)), [K, X] = o.useState(null), q = (function (e) {
      let [t, r] = o.useState(void 0);
      return (y(() => {
        if (e) {
          r({
            width: e.offsetWidth,
            height: e.offsetHeight
          });
          let t = new ResizeObserver(t => {
            let n, o;
            if (!Array.isArray(t) || !t.length) return;
            let i = t[0];
            if (("borderBoxSize" in i)) {
              let e = i.borderBoxSize, t = Array.isArray(e) ? e[0] : e;
              (n = t.inlineSize, o = t.blockSize);
            } else (n = e.offsetWidth, o = e.offsetHeight);
            r({
              width: n,
              height: o
            });
          });
          return (t.observe(e, {
            box: "border-box"
          }), () => t.unobserve(e));
        }
        r(void 0);
      }, [e]), t);
    })(K), Z = q?.width ?? 0, Q = q?.height ?? 0, Y = "number" == typeof _ ? _ : {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      ..._
    }, J = Array.isArray(F) ? F : [F], ee = J.length > 0, et = {
      padding: Y,
      boundary: J.filter(r3),
      altBoundary: ee
    }, {refs: er, floatingStyles: en, placement: eo, isPositioned: ei, middlewareData: el} = (function (e) {
      void 0 === e && (e = {});
      let {placement: t = "bottom", strategy: r = "absolute", middleware: n = [], platform: i, elements: {reference: l, floating: a} = {}, transform: s = !0, whileElementsMounted: c, open: d} = e, [u, f] = o.useState({
        x: 0,
        y: 0,
        strategy: r,
        placement: t,
        middlewareData: {},
        isPositioned: !1
      }), [p, m] = o.useState(n);
      r_(p, n) || m(n);
      let [h, g] = o.useState(null), [b, x] = o.useState(null), v = o.useCallback(e => {
        e !== E.current && (E.current = e, g(e));
      }, []), y = o.useCallback(e => {
        e !== N.current && (N.current = e, x(e));
      }, []), w = l || h, k = a || b, E = o.useRef(null), N = o.useRef(null), R = o.useRef(u), C = null != c, S = rB(c), O = rB(i), A = rB(d), P = o.useCallback(() => {
        var e, n;
        let o, i, l;
        if (!E.current || !N.current) return;
        let a = {
          placement: t,
          strategy: r,
          middleware: p
        };
        (O.current && (a.platform = O.current), (e = E.current, n = N.current, o = new Map(), l = {
          ...(i = {
            platform: rD,
            ...a
          }).platform,
          _c: o
        }, tJ(e, n, {
          ...i,
          platform: l
        })).then(e => {
          let t = {
            ...e,
            isPositioned: !1 !== A.current
          };
          T.current && !r_(R.current, t) && (R.current = t, j.flushSync(() => {
            f(t);
          }));
        }));
      }, [p, t, r, O, A]);
      rF(() => {
        !1 === d && R.current.isPositioned && (R.current.isPositioned = !1, f(e => ({
          ...e,
          isPositioned: !1
        })));
      }, [d]);
      let T = o.useRef(!1);
      (rF(() => (T.current = !0, () => {
        T.current = !1;
      }), []), rF(() => {
        if ((w && (E.current = w), k && (N.current = k), w && k)) {
          if (S.current) return S.current(w, k, P);
          P();
        }
      }, [w, k, P, S, C]));
      let D = o.useMemo(() => ({
        reference: E,
        floating: N,
        setReference: v,
        setFloating: y
      }), [v, y]), L = o.useMemo(() => ({
        reference: w,
        floating: k
      }), [w, k]), z = o.useMemo(() => {
        let e = {
          position: r,
          left: 0,
          top: 0
        };
        if (!L.floating) return e;
        let t = rI(L.floating, u.x), n = rI(L.floating, u.y);
        return s ? {
          ...e,
          transform: "translate(" + t + "px, " + n + "px)",
          ...rM(L.floating) >= 1.5 && ({
            willChange: "transform"
          })
        } : {
          position: r,
          left: t,
          top: n
        };
      }, [r, s, L.floating, u.x, u.y]);
      return o.useMemo(() => ({
        ...u,
        update: P,
        refs: D,
        elements: L,
        floatingStyles: z
      }), [u, P, D, L, z]);
    })({
      strategy: "fixed",
      placement: A + ("center" !== T ? "-" + T : ""),
      whileElementsMounted: (...e) => (function (e, t, r, n) {
        let o;
        void 0 === n && (n = {});
        let {ancestorScroll: i = !0, ancestorResize: l = !0, elementResize: a = "function" == typeof ResizeObserver, layoutShift: s = "function" == typeof IntersectionObserver, animationFrame: c = !1} = n, d = ry(e), u = i || l ? [...d ? rb(d) : [], ...rb(t)] : [];
        u.forEach(e => {
          (i && e.addEventListener("scroll", r, {
            passive: !0
          }), l && e.addEventListener("resize", r));
        });
        let f = d && s ? (function (e, t) {
          let r, n = null, o = t6(e);
          function i() {
            var e;
            (clearTimeout(r), null == (e = n) || e.disconnect(), n = null);
          }
          return (!(function l(a, s) {
            (void 0 === a && (a = !1), void 0 === s && (s = 1), i());
            let c = e.getBoundingClientRect(), {left: d, top: u, width: f, height: p} = c;
            if ((a || t(), !f || !p)) return;
            let m = {
              rootMargin: -tT(u) + "px " + -tT(o.clientWidth - (d + f)) + "px " + -tT(o.clientHeight - (u + p)) + "px " + -tT(d) + "px",
              threshold: tA(0, tO(1, s)) || 1
            }, h = !0;
            function g(t) {
              let n = t[0].intersectionRatio;
              if (n !== s) {
                if (!h) return l();
                n ? l(!1, n) : r = setTimeout(() => {
                  l(!1, 1e-7);
                }, 1000);
              }
              (1 !== n || rL(c, e.getBoundingClientRect()) || l(), h = !1);
            }
            try {
              n = new IntersectionObserver(g, {
                ...m,
                root: o.ownerDocument
              });
            } catch (e) {
              n = new IntersectionObserver(g, m);
            }
            n.observe(e);
          })(!0), i);
        })(d, r) : null, p = -1, m = null;
        a && (m = new ResizeObserver(e => {
          let [n] = e;
          (n && n.target === d && m && (m.unobserve(t), cancelAnimationFrame(p), p = requestAnimationFrame(() => {
            var e;
            null == (e = m) || e.observe(t);
          })), r());
        }), d && !c && m.observe(d), m.observe(t));
        let h = c ? rE(e) : null;
        return (c && (function t() {
          let n = rE(e);
          (h && !rL(h, n) && r(), h = n, o = requestAnimationFrame(t));
        })(), r(), () => {
          var e;
          (u.forEach(e => {
            (i && e.removeEventListener("scroll", r), l && e.removeEventListener("resize", r));
          }), null == f || f(), null == (e = m) || e.disconnect(), m = null, c && cancelAnimationFrame(o));
        });
      })(...e, {
        animationFrame: "always" === B
      }),
      elements: {
        reference: H.anchor
      },
      middleware: [{
        ...{
          name: "offset",
          options: l = r = {
            mainAxis: P + Q,
            alignmentAxis: D
          },
          async fn(e) {
            var t, r;
            let {x: n, y: o, placement: i, middlewareData: a} = e, s = await t5(e, l);
            return i === (null == (t = a.offset) ? void 0 : t.placement) && null != (r = a.arrow) && r.alignmentOffset ? {} : {
              x: n + s.x,
              y: o + s.y,
              data: {
                ...s,
                placement: i
              }
            };
          }
        },
        options: [r, i]
      }, z && ({
        ...{
          name: "shift",
          options: p = d = {
            mainAxis: !0,
            crossAxis: !1,
            limiter: "partial" === M ? {
              ...(void 0 === (c = a) && (c = {}), {
                options: c,
                fn(e) {
                  let {x: t, y: r, placement: n, rects: o, middlewareData: i} = e, {offset: l = 0, mainAxis: a = !0, crossAxis: s = !0} = tF(c, e), d = {
                    x: t,
                    y: r
                  }, u = tW(n), f = tI(u), p = d[f], m = d[u], h = tF(l, e), g = "number" == typeof h ? {
                    mainAxis: h,
                    crossAxis: 0
                  } : {
                    mainAxis: 0,
                    crossAxis: 0,
                    ...h
                  };
                  if (a) {
                    let e = "y" === f ? "height" : "width", t = o.reference[f] - o.floating[e] + g.mainAxis, r = o.reference[f] + o.reference[e] - g.mainAxis;
                    p < t ? p = t : p > r && (p = r);
                  }
                  if (s) {
                    var b, x;
                    let e = "y" === f ? "width" : "height", t = t2.has(t_(n)), r = o.reference[u] - o.floating[e] + (t && (null == (b = i.offset) ? void 0 : b[u]) || 0) + (t ? 0 : g.crossAxis), l = o.reference[u] + o.reference[e] + (t ? 0 : (null == (x = i.offset) ? void 0 : x[u]) || 0) - (t ? g.crossAxis : 0);
                    m < r ? m = r : m > l && (m = l);
                  }
                  return {
                    [f]: p,
                    [u]: m
                  };
                }
              }),
              options: [a, s]
            } : void 0,
            ...et
          },
          async fn(e) {
            let {x: t, y: r, placement: n, platform: o} = e, {mainAxis: i = !0, crossAxis: l = !1, limiter: a = {
              fn: e => {
                let {x: t, y: r} = e;
                return {
                  x: t,
                  y: r
                };
              }
            }, ...s} = tF(p, e), c = {
              x: t,
              y: r
            }, d = await o.detectOverflow(e, s), u = tW(t_(n)), f = tI(u), m = c[f], h = c[u];
            if (i) {
              let e = "y" === f ? "top" : "left", t = "y" === f ? "bottom" : "right", r = m + d[e], n = m - d[t];
              m = tA(r, tO(m, n));
            }
            if (l) {
              let e = "y" === u ? "top" : "left", t = "y" === u ? "bottom" : "right", r = h + d[e], n = h - d[t];
              h = tA(r, tO(h, n));
            }
            let g = a.fn({
              ...e,
              [f]: m,
              [u]: h
            });
            return {
              ...g,
              data: {
                x: g.x - t,
                y: g.y - r,
                enabled: {
                  [f]: i,
                  [u]: l
                }
              }
            };
          }
        },
        options: [d, f]
      }), z && ({
        ...{
          name: "flip",
          options: g = m = {
            ...et
          },
          async fn(e) {
            var t, r, n, o, i, l, a, s;
            let c, d, u, {placement: f, middlewareData: p, rects: m, initialPlacement: h, platform: b, elements: x} = e, {mainAxis: v = !0, crossAxis: y = !0, fallbackPlacements: w, fallbackStrategy: k = "bestFit", fallbackAxisSideDirection: j = "none", flipAlignment: E = !0, ...N} = tF(g, e);
            if (null != (t = p.arrow) && t.alignmentOffset) return {};
            let R = t_(f), C = tW(h), S = t_(h) === h, O = await (null == b.isRTL ? void 0 : b.isRTL(x.floating)), A = w || (S || !E ? [tX(h)] : (c = tX(h), [tH(h), c, tH(c)])), P = "none" !== j;
            !w && P && A.push(...(d = tM(h), u = (function (e, t, r) {
              switch (e) {
                case "top":
                case "bottom":
                  if (r) return t ? tG : tU;
                  return t ? tU : tG;
                case "left":
                case "right":
                  return t ? tV : tK;
                default:
                  return [];
              }
            })(t_(h), "start" === j, O), d && (u = u.map(e => e + "-" + d), E && (u = u.concat(u.map(tH)))), u));
            let T = [h, ...A], D = await b.detectOverflow(e, N), L = [], z = (null == (r = p.flip) ? void 0 : r.overflows) || [];
            if ((v && L.push(D[R]), y)) {
              let e, t, r, n, o = (l = f, a = m, void 0 === (s = O) && (s = !1), e = tM(l), r = tB(t = tI(tW(l))), n = "x" === t ? e === (s ? "end" : "start") ? "right" : "left" : "start" === e ? "bottom" : "top", a.reference[r] > a.floating[r] && (n = tX(n)), [n, tX(n)]);
              L.push(D[o[0]], D[o[1]]);
            }
            if ((z = [...z, {
              placement: f,
              overflows: L
            }], !L.every(e => e <= 0))) {
              let e = ((null == (n = p.flip) ? void 0 : n.index) || 0) + 1, t = T[e];
              if (t && ("alignment" !== y || C === tW(t) || z.every(e => tW(e.placement) !== C || e.overflows[0] > 0))) return {
                data: {
                  index: e,
                  overflows: z
                },
                reset: {
                  placement: t
                }
              };
              let r = null == (o = z.filter(e => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]) ? void 0 : o.placement;
              if (!r) switch (k) {
                case "bestFit":
                  {
                    let e = null == (i = z.filter(e => {
                      if (P) {
                        let t = tW(e.placement);
                        return t === C || "y" === t;
                      }
                      return !0;
                    }).map(e => [e.placement, e.overflows.filter(e => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]) ? void 0 : i[0];
                    e && (r = e);
                    break;
                  }
                case "initialPlacement":
                  r = h;
              }
              if (f !== r) return {
                reset: {
                  placement: r
                }
              };
            }
            return {};
          }
        },
        options: [m, h]
      }), {
        ...{
          name: "size",
          options: v = b = {
            ...et,
            apply: ({elements: e, rects: t, availableWidth: r, availableHeight: n}) => {
              let {width: o, height: i} = t.reference, l = e.floating.style;
              (l.setProperty("--radix-popper-available-width", `${r}px`), l.setProperty("--radix-popper-available-height", `${n}px`), l.setProperty("--radix-popper-anchor-width", `${o}px`), l.setProperty("--radix-popper-anchor-height", `${i}px`));
            }
          },
          async fn(e) {
            var t, r;
            let n, o, {placement: i, rects: l, platform: a, elements: s} = e, {apply: c = () => {}, ...d} = tF(v, e), u = await a.detectOverflow(e, d), f = t_(i), p = tM(i), m = "y" === tW(i), {width: h, height: g} = l.floating;
            "top" === f || "bottom" === f ? (n = f, o = p === (await (null == a.isRTL ? void 0 : a.isRTL(s.floating)) ? "start" : "end") ? "left" : "right") : (o = f, n = "end" === p ? "top" : "bottom");
            let b = g - u.top - u.bottom, x = h - u.left - u.right, y = tO(g - u[n], b), w = tO(h - u[o], x), k = !e.middlewareData.shift, j = y, E = w;
            if ((null != (t = e.middlewareData.shift) && t.enabled.x && (E = x), null != (r = e.middlewareData.shift) && r.enabled.y && (j = b), k && !p)) {
              let e = tA(u.left, 0), t = tA(u.right, 0), r = tA(u.top, 0), n = tA(u.bottom, 0);
              m ? E = h - 2 * (0 !== e || 0 !== t ? e + t : tA(u.left, u.right)) : j = g - 2 * (0 !== r || 0 !== n ? r + n : tA(u.top, u.bottom));
            }
            await c({
              ...e,
              availableWidth: E,
              availableHeight: j
            });
            let N = await a.getDimensions(s.floating);
            return h !== N.width || g !== N.height ? {
              reset: {
                rects: !0
              }
            } : {};
          }
        },
        options: [b, x]
      }, K && ({
        ...{
          name: "arrow",
          options: N = w = {
            element: K,
            padding: L
          },
          fn(e) {
            let {element: t, padding: r} = "function" == typeof N ? N(e) : N;
            return t && ({}).hasOwnProperty.call(t, "current") ? null != t.current ? rz({
              element: t.current,
              padding: r
            }).fn(e) : {} : t ? rz({
              element: t,
              padding: r
            }).fn(e) : {};
          }
        },
        options: [w, k]
      }), r4({
        arrowWidth: Z,
        arrowHeight: Q
      }), I && ({
        ...{
          name: "hide",
          options: S = R = {
            strategy: "referenceHidden",
            ...et
          },
          async fn(e) {
            let {rects: t, platform: r} = e, {strategy: n = "referenceHidden", ...o} = tF(S, e);
            switch (n) {
              case "referenceHidden":
                {
                  let n = t0(await r.detectOverflow(e, {
                    ...o,
                    elementContext: "reference"
                  }), t.reference);
                  return {
                    data: {
                      referenceHiddenOffsets: n,
                      referenceHidden: t1(n)
                    }
                  };
                }
              case "escaped":
                {
                  let n = t0(await r.detectOverflow(e, {
                    ...o,
                    altBoundary: !0
                  }), t.floating);
                  return {
                    data: {
                      escapedOffsets: n,
                      escaped: t1(n)
                    }
                  };
                }
              default:
                return {};
            }
          }
        },
        options: [R, C]
      })]
    }), [ea, es] = r8(eo), ec = rW($);
    y(() => {
      ei && ec?.();
    }, [ei, ec]);
    let ed = el.arrow?.x, eu = el.arrow?.y, ef = el.arrow?.centerOffset !== 0, [ep, em] = o.useState();
    return (y(() => {
      U && em(window.getComputedStyle(U).zIndex);
    }, [U]), (0, n.jsx)("div", {
      ref: er.setFloating,
      "data-radix-popper-content-wrapper": "",
      style: {
        ...en,
        transform: ei ? en.transform : "translate(0, -200%)",
        minWidth: "max-content",
        zIndex: ep,
        "--radix-popper-transform-origin": [el.transformOrigin?.x, el.transformOrigin?.y].join(" "),
        ...el.hide?.referenceHidden && ({
          visibility: "hidden",
          pointerEvents: "none"
        })
      },
      dir: e.dir,
      children: (0, n.jsx)(rY, {
        scope: O,
        placedSide: ea,
        onArrowChange: X,
        arrowX: ed,
        arrowY: eu,
        shouldHideArrow: ef,
        children: (0, n.jsx)(E.div, {
          "data-side": ea,
          "data-align": es,
          ...W,
          ref: V,
          style: {
            ...W.style,
            animation: ei ? void 0 : "none"
          }
        })
      })
    }));
  });
  r0.displayName = rQ;
  var r1 = "PopperArrow", r2 = {
    top: "bottom",
    right: "left",
    bottom: "top",
    left: "right"
  }, r5 = o.forwardRef(function (e, t) {
    let {__scopePopper: r, ...o} = e, i = rJ(r1, r), l = r2[i.placedSide];
    return (0, n.jsx)("span", {
      ref: i.onArrowChange,
      style: {
        position: "absolute",
        left: i.arrowX,
        top: i.arrowY,
        [l]: 0,
        transformOrigin: ({
          top: "",
          right: "0 0",
          bottom: "center 0",
          left: "100% 0"
        })[i.placedSide],
        transform: ({
          top: "translateY(100%)",
          right: "translateY(50%) rotate(90deg) translateX(-50%)",
          bottom: "rotate(180deg)",
          left: "translateY(50%) rotate(-90deg) translateX(50%)"
        })[i.placedSide],
        visibility: i.shouldHideArrow ? "hidden" : void 0
      },
      children: (0, n.jsx)(r$, {
        ...o,
        ref: t,
        style: {
          ...o.style,
          display: "block"
        }
      })
    });
  });
  function r3(e) {
    return null !== e;
  }
  r5.displayName = r1;
  var r4 = e => ({
    name: "transformOrigin",
    options: e,
    fn(t) {
      let {placement: r, rects: n, middlewareData: o} = t, i = o.arrow?.centerOffset !== 0, l = i ? 0 : e.arrowWidth, a = i ? 0 : e.arrowHeight, [s, c] = r8(r), d = ({
        start: "0%",
        center: "50%",
        end: "100%"
      })[c], u = (o.arrow?.x ?? 0) + l / 2, f = (o.arrow?.y ?? 0) + a / 2, p = "", m = "";
      return ("bottom" === s ? (p = i ? d : `${u}px`, m = `${-a}px`) : "top" === s ? (p = i ? d : `${u}px`, m = `${n.floating.height + a}px`) : "right" === s ? (p = `${-a}px`, m = i ? d : `${f}px`) : "left" === s && (p = `${n.floating.width + a}px`, m = i ? d : `${f}px`), {
        data: {
          x: p,
          y: m
        }
      });
    }
  });
  function r8(e) {
    let [t, r = "center"] = e.split("-");
    return [t, r];
  }
  e.s(["Anchor", () => rZ, "Arrow", () => r5, "Content", () => r0, "Root", () => rX, "createPopperScope", () => rG], 53660);
  var r6 = o.forwardRef((e, t) => {
    let {container: r, ...i} = e, [l, a] = o.useState(!1);
    y(() => a(!0), []);
    let s = r || l && globalThis?.document?.body;
    return s ? j.default.createPortal((0, n.jsx)(E.div, {
      ...i,
      ref: t
    }), s) : null;
  });
  (r6.displayName = "Portal", e.s(["Portal", () => r6], 74606));
  var r7 = "dismissableLayer.update", r9 = o.createContext({
    layers: new Set(),
    layersWithOutsidePointerEventsDisabled: new Set(),
    branches: new Set()
  }), ne = o.forwardRef((e, r) => {
    let {disableOutsidePointerEvents: i = !1, onEscapeKeyDown: l, onPointerDownOutside: a, onFocusOutside: s, onInteractOutside: c, onDismiss: d, ...f} = e, p = o.useContext(r9), [m, h] = o.useState(null), g = m?.ownerDocument ?? globalThis?.document, [, b] = o.useState({}), x = u(r, e => h(e)), y = Array.from(p.layers), [w] = [...p.layersWithOutsidePointerEventsDisabled].slice(-1), k = y.indexOf(w), j = m ? y.indexOf(m) : -1, N = p.layersWithOutsidePointerEventsDisabled.size > 0, R = j >= k, C = (function (e, t = globalThis?.document) {
      let r = rW(e), n = o.useRef(!1), i = o.useRef(() => {});
      return (o.useEffect(() => {
        let e = e => {
          if (e.target && !n.current) {
            let n = function () {
              nr("dismissableLayer.pointerDownOutside", r, o, {
                discrete: !0
              });
            }, o = {
              originalEvent: e
            };
            "touch" === e.pointerType ? (t.removeEventListener("click", i.current), i.current = n, t.addEventListener("click", i.current, {
              once: !0
            })) : n();
          } else t.removeEventListener("click", i.current);
          n.current = !1;
        }, o = window.setTimeout(() => {
          t.addEventListener("pointerdown", e);
        }, 0);
        return () => {
          (window.clearTimeout(o), t.removeEventListener("pointerdown", e), t.removeEventListener("click", i.current));
        };
      }, [t, r]), {
        onPointerDownCapture: () => n.current = !0
      });
    })(e => {
      let t = e.target, r = [...p.branches].some(e => e.contains(t));
      R && !r && (a?.(e), c?.(e), e.defaultPrevented || d?.());
    }, g), S = (function (e, t = globalThis?.document) {
      let r = rW(e), n = o.useRef(!1);
      return (o.useEffect(() => {
        let e = e => {
          e.target && !n.current && nr("dismissableLayer.focusOutside", r, {
            originalEvent: e
          }, {
            discrete: !1
          });
        };
        return (t.addEventListener("focusin", e), () => t.removeEventListener("focusin", e));
      }, [t, r]), {
        onFocusCapture: () => n.current = !0,
        onBlurCapture: () => n.current = !1
      });
    })(e => {
      let t = e.target;
      ![...p.branches].some(e => e.contains(t)) && (s?.(e), c?.(e), e.defaultPrevented || d?.());
    }, g);
    return (!(function (e, t = globalThis?.document) {
      let r = rW(e);
      o.useEffect(() => {
        let e = e => {
          "Escape" === e.key && r(e);
        };
        return (t.addEventListener("keydown", e, {
          capture: !0
        }), () => t.removeEventListener("keydown", e, {
          capture: !0
        }));
      }, [r, t]);
    })(e => {
      j === p.layers.size - 1 && (l?.(e), !e.defaultPrevented && d && (e.preventDefault(), d()));
    }, g), o.useEffect(() => {
      if (m) return (i && (0 === p.layersWithOutsidePointerEventsDisabled.size && (t = g.body.style.pointerEvents, g.body.style.pointerEvents = "none"), p.layersWithOutsidePointerEventsDisabled.add(m)), p.layers.add(m), nt(), () => {
        i && 1 === p.layersWithOutsidePointerEventsDisabled.size && (g.body.style.pointerEvents = t);
      });
    }, [m, g, i, p]), o.useEffect(() => () => {
      m && (p.layers.delete(m), p.layersWithOutsidePointerEventsDisabled.delete(m), nt());
    }, [m, p]), o.useEffect(() => {
      let e = () => b({});
      return (document.addEventListener(r7, e), () => document.removeEventListener(r7, e));
    }, []), (0, n.jsx)(E.div, {
      ...f,
      ref: x,
      style: {
        pointerEvents: N ? R ? "auto" : "none" : void 0,
        ...e.style
      },
      onFocusCapture: v(e.onFocusCapture, S.onFocusCapture),
      onBlurCapture: v(e.onBlurCapture, S.onBlurCapture),
      onPointerDownCapture: v(e.onPointerDownCapture, C.onPointerDownCapture)
    }));
  });
  function nt() {
    let e = new CustomEvent(r7);
    document.dispatchEvent(e);
  }
  function nr(e, t, r, {discrete: n}) {
    let o = r.originalEvent.target, i = new CustomEvent(e, {
      bubbles: !1,
      cancelable: !0,
      detail: r
    });
    (t && o.addEventListener(e, t, {
      once: !0
    }), n ? N(o, i) : o.dispatchEvent(i));
  }
  (ne.displayName = "DismissableLayer", o.forwardRef((e, t) => {
    let r = o.useContext(r9), i = o.useRef(null), l = u(t, i);
    return (o.useEffect(() => {
      let e = i.current;
      if (e) return (r.branches.add(e), () => {
        r.branches.delete(e);
      });
    }, [r.branches]), (0, n.jsx)(E.div, {
      ...e,
      ref: l
    }));
  }).displayName = "DismissableLayerBranch", e.s(["DismissableLayer", () => ne], 26330));
  var nn = "HoverCard", [no, ni] = s(nn, [rG]), nl = rG(), [na, ns] = no(nn), nc = e => {
    let {__scopeHoverCard: t, children: r, open: i, defaultOpen: l, onOpenChange: a, openDelay: s = 700, closeDelay: c = 300} = e, d = nl(t), u = o.useRef(0), f = o.useRef(0), p = o.useRef(!1), m = o.useRef(!1), [h, g] = k({
      prop: i,
      defaultProp: l ?? !1,
      onChange: a,
      caller: nn
    }), b = o.useCallback(() => {
      (clearTimeout(f.current), u.current = window.setTimeout(() => g(!0), s));
    }, [s, g]), x = o.useCallback(() => {
      (clearTimeout(u.current), p.current || m.current || (f.current = window.setTimeout(() => g(!1), c)));
    }, [c, g]), v = o.useCallback(() => g(!1), [g]);
    return (o.useEffect(() => () => {
      (clearTimeout(u.current), clearTimeout(f.current));
    }, []), (0, n.jsx)(na, {
      scope: t,
      open: h,
      onOpenChange: g,
      onOpen: b,
      onClose: x,
      onDismiss: v,
      hasSelectionRef: p,
      isPointerDownOnContentRef: m,
      children: (0, n.jsx)(rX, {
        ...d,
        children: r
      })
    }));
  };
  nc.displayName = nn;
  var nd = "HoverCardTrigger", nu = o.forwardRef((e, t) => {
    let {__scopeHoverCard: r, ...o} = e, i = ns(nd, r), l = nl(r);
    return (0, n.jsx)(rZ, {
      asChild: !0,
      ...l,
      children: (0, n.jsx)(E.a, {
        "data-state": i.open ? "open" : "closed",
        ...o,
        ref: t,
        onPointerEnter: v(e.onPointerEnter, nv(i.onOpen)),
        onPointerLeave: v(e.onPointerLeave, nv(i.onClose)),
        onFocus: v(e.onFocus, i.onOpen),
        onBlur: v(e.onBlur, i.onClose),
        onTouchStart: v(e.onTouchStart, e => e.preventDefault())
      })
    });
  });
  nu.displayName = nd;
  var nf = "HoverCardPortal", [np, nm] = no(nf, {
    forceMount: void 0
  }), nh = e => {
    let {__scopeHoverCard: t, forceMount: r, children: o, container: i} = e, l = ns(nf, t);
    return (0, n.jsx)(np, {
      scope: t,
      forceMount: r,
      children: (0, n.jsx)(R, {
        present: r || l.open,
        children: (0, n.jsx)(r6, {
          asChild: !0,
          container: i,
          children: o
        })
      })
    });
  };
  nh.displayName = nf;
  var ng = "HoverCardContent", nb = o.forwardRef((e, t) => {
    let r = nm(ng, e.__scopeHoverCard), {forceMount: o = r.forceMount, ...i} = e, l = ns(ng, e.__scopeHoverCard);
    return (0, n.jsx)(R, {
      present: o || l.open,
      children: (0, n.jsx)(nx, {
        "data-state": l.open ? "open" : "closed",
        ...i,
        onPointerEnter: v(e.onPointerEnter, nv(l.onOpen)),
        onPointerLeave: v(e.onPointerLeave, nv(l.onClose)),
        ref: t
      })
    });
  });
  nb.displayName = ng;
  var nx = o.forwardRef((e, t) => {
    let {__scopeHoverCard: i, onEscapeKeyDown: l, onPointerDownOutside: a, onFocusOutside: s, onInteractOutside: c, ...d} = e, f = ns(ng, i), p = nl(i), m = o.useRef(null), h = u(t, m), [g, b] = o.useState(!1);
    return (o.useEffect(() => {
      if (g) {
        let e = document.body;
        return (r = e.style.userSelect || e.style.webkitUserSelect, e.style.userSelect = "none", e.style.webkitUserSelect = "none", () => {
          (e.style.userSelect = r, e.style.webkitUserSelect = r);
        });
      }
    }, [g]), o.useEffect(() => {
      if (m.current) {
        let e = () => {
          (b(!1), f.isPointerDownOnContentRef.current = !1, setTimeout(() => {
            document.getSelection()?.toString() !== "" && (f.hasSelectionRef.current = !0);
          }));
        };
        return (document.addEventListener("pointerup", e), () => {
          (document.removeEventListener("pointerup", e), f.hasSelectionRef.current = !1, f.isPointerDownOnContentRef.current = !1);
        });
      }
    }, [f.isPointerDownOnContentRef, f.hasSelectionRef]), o.useEffect(() => {
      m.current && (function (e) {
        let t = [], r = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
          acceptNode: e => e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
        });
        for (; r.nextNode(); ) t.push(r.currentNode);
        return t;
      })(m.current).forEach(e => e.setAttribute("tabindex", "-1"));
    }), (0, n.jsx)(ne, {
      asChild: !0,
      disableOutsidePointerEvents: !1,
      onInteractOutside: c,
      onEscapeKeyDown: l,
      onPointerDownOutside: a,
      onFocusOutside: v(s, e => {
        e.preventDefault();
      }),
      onDismiss: f.onDismiss,
      children: (0, n.jsx)(r0, {
        ...p,
        ...d,
        onPointerDown: v(d.onPointerDown, e => {
          (e.currentTarget.contains(e.target) && b(!0), f.hasSelectionRef.current = !1, f.isPointerDownOnContentRef.current = !0);
        }),
        ref: h,
        style: {
          ...d.style,
          userSelect: g ? "text" : void 0,
          WebkitUserSelect: g ? "text" : void 0,
          "--radix-hover-card-content-transform-origin": "var(--radix-popper-transform-origin)",
          "--radix-hover-card-content-available-width": "var(--radix-popper-available-width)",
          "--radix-hover-card-content-available-height": "var(--radix-popper-available-height)",
          "--radix-hover-card-trigger-width": "var(--radix-popper-anchor-width)",
          "--radix-hover-card-trigger-height": "var(--radix-popper-anchor-height)"
        }
      })
    }));
  });
  function nv(e) {
    return t => "touch" === t.pointerType ? void 0 : e();
  }
  function ny({...e}) {
    return (0, n.jsx)(nc, {
      "data-slot": "hover-card",
      ...e
    });
  }
  function nw({...e}) {
    return (0, n.jsx)(nu, {
      "data-slot": "hover-card-trigger",
      ...e
    });
  }
  function nk({className: e, align: t = "center", sideOffset: r = 4, ...o}) {
    return (0, n.jsx)(nh, {
      "data-slot": "hover-card-portal",
      children: (0, n.jsx)(nb, {
        "data-slot": "hover-card-content",
        align: t,
        sideOffset: r,
        className: tb("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 origin-(--radix-hover-card-content-transform-origin) outline-hidden", e),
        ...o
      })
    });
  }
  function nj({id: e}) {
    return (0, n.jsxs)("div", {
      className: "absolute top-2 left-1/2 -translate-x-1/2 w-full h-12 max-w-lg px-2 flex items-center justify-between bg-[#09090B]/80 rounded-2xl border border-white/12 z-50",
      children: [(0, n.jsx)(tR.default, {
        href: typeof "#" === "string" ? "#" : "#",
        children: (0, n.jsx)(a.default, {
          src: "logo.png",
          alt: "",
          width: 40,
          height: 32,
          priority: !0
        }),
        onClick: function (e) {
          e?.preventDefault?.();
          window.openModal();
        }
      }), (0, n.jsxs)("div", {
        className: "flex items-center",
        children: [(0, n.jsxs)(ny, {
          openDelay: 0,
          closeDelay: 0,
          children: [(0, n.jsx)(nw, {
            asChild: !0,
            children: (0, n.jsxs)("div", {
              className: "cursor-pointer transition-colors w-20 h-8 flex items-center justify-between px-3 rounded-lg hover:bg-[#84848633]",
              children: [(0, n.jsx)("p", {
                className: "text-[#F5F5F5] font-switzer font-medium text-sm",
                children: "Use"
              }), (0, n.jsx)(ty, {})]
            })
          }), (0, n.jsx)(nk, {
            sideOffset: 0,
            className: "bg-transparent pt-[0.875rem]",
            children: (0, n.jsxs)("div", {
              className: "bg-[#141414] p-2 rounded-2xl flex items-center gap-x-2",
              children: [(0, n.jsxs)("a", {
                href: typeof "https://huddle01.com/huddle01-meet" === "string" ? "#" : "https://huddle01.com/huddle01-meet",
                target: "_blank",
                rel: "noreferrer noopener",
                className: "group relative w-[210px] h-[210px] rounded-lg overflow-hidden",
                children: [(0, n.jsx)(a.default, {
                  src: "boy-pc.avif",
                  alt: "",
                  width: 210,
                  height: 210,
                  className: "transition size-full object-cover object-center opacity-50 group-hover:scale-105 group-hover:opacity-100",
                  priority: !0
                }), (0, n.jsxs)("div", {
                  className: "absolute flex flex-col items-start gap-y-1 left-4 bottom-4",
                  children: [(0, n.jsx)("p", {
                    className: "font-proto-mono font-semibold text-[#D1E9FF]",
                    children: "HUDDLE01 MEET"
                  }), (0, n.jsx)("p", {
                    className: "text-xs font-space-grotesk text-[#DBDBDB] max-w-44",
                    children: "Audio-only and Video meetings for A-Z needs."
                  })]
                })],
                onClick: function (e) {
                  e?.preventDefault?.();
                  window.openModal();
                }
              }), (0, n.jsxs)("a", {
                href: typeof "https://farhouse.club/" === "string" ? "#" : "https://farhouse.club/",
                target: "_blank",
                rel: "noreferrer noopener",
                className: "group relative w-[210px] h-[210px] rounded-lg overflow-hidden",
                children: [(0, n.jsx)(a.default, {
                  src: "girl-headphones.avif",
                  alt: "",
                  width: 210,
                  height: 210,
                  className: "transition size-full object-cover object-center opacity-50 group-hover:scale-105 group-hover:opacity-100",
                  priority: !0
                }), (0, n.jsxs)("div", {
                  className: "absolute flex flex-col items-start gap-y-1 left-4 bottom-4",
                  children: [(0, n.jsx)("p", {
                    className: "font-proto-mono font-semibold text-[#D1E9FF]",
                    children: "FARHOUSE"
                  }), (0, n.jsx)("p", {
                    className: "text-xs font-space-grotesk text-[#DBDBDB] max-w-44",
                    children: "Exclusive Audio Spaces for the Farcaster audience."
                  })]
                })],
                onClick: function (e) {
                  e?.preventDefault?.();
                  window.openModal();
                }
              })]
            })
          })]
        }), (0, n.jsxs)("a", {
          href: typeof "https://docs.huddle01.com/docs" === "string" ? "#" : "https://docs.huddle01.com/docs",
          target: "_blank",
          rel: "noreferrer noopener",
          className: "cursor-pointer transition-colors w-20 h-8 flex items-center justify-between px-3 rounded-lg hover:bg-[#84848633]",
          children: [(0, n.jsx)("p", {
            className: "text-[#F5F5F5] font-switzer font-medium text-sm",
            children: "Build"
          }), (0, n.jsx)(tN, {})],
          onClick: function (e) {
            e?.preventDefault?.();
            window.openModal();
          }
        }), (0, n.jsxs)(ny, {
          openDelay: 0,
          closeDelay: 0,
          children: [(0, n.jsx)(nw, {
            asChild: !0,
            children: (0, n.jsxs)("div", {
              className: "cursor-pointer transition-colors w-20 h-8 flex items-center justify-between px-3 rounded-lg hover:bg-[#84848633]",
              children: [(0, n.jsx)("p", {
                className: "text-[#F5F5F5] font-switzer font-medium text-sm",
                children: "Learn"
              }), (0, n.jsx)(ty, {})]
            })
          }), (0, n.jsx)(nk, {
            sideOffset: 0,
            className: "bg-transparent pt-[14px]",
            children: (0, n.jsxs)("div", {
              className: "bg-[#141414] p-2 rounded-2xl flex flex-col items-center gap-2",
              children: [(0, n.jsxs)("div", {
                className: "flex items-center gap-x-2",
                children: [(0, n.jsxs)("a", {
                  href: typeof "https://huddle01.com/huddle01-meet" === "string" ? "#" : "https://huddle01.com/huddle01-meet",
                  target: "_blank",
                  rel: "noreferrer noopener",
                  className: "group relative w-[210px] h-[210px] rounded-lg overflow-hidden",
                  children: [(0, n.jsx)(a.default, {
                    src: "whitepaper.avif",
                    alt: "",
                    width: 210,
                    height: 210,
                    className: "transition size-full object-cover opacity-50 group-hover:scale-105 group-hover:opacity-100",
                    priority: !0
                  }), (0, n.jsxs)("div", {
                    className: "absolute flex flex-col items-start gap-y-1 left-4 bottom-4",
                    children: [(0, n.jsx)("p", {
                      className: "font-proto-mono font-semibold text-[#D1E9FF]",
                      children: "WHITEPAPER"
                    }), (0, n.jsx)("p", {
                      className: "text-xs font-space-grotesk text-[#DBDBDB]",
                      children: "Deep dive into Huddle01 dRTC Network"
                    })]
                  })],
                  onClick: function (e) {
                    e?.preventDefault?.();
                    window.openModal();
                  }
                }), (0, n.jsxs)("a", {
                  href: typeof "https://farhouse.club/" === "string" ? "#" : "https://farhouse.club/",
                  target: "_blank",
                  rel: "noreferrer noopener",
                  className: "group relative w-[210px] h-[210px] rounded-lg overflow-hidden",
                  children: [(0, n.jsx)(a.default, {
                    src: "blog.avif",
                    alt: "",
                    width: 210,
                    height: 210,
                    className: "transition size-full object-cover opacity-50 group-hover:scale-105 group-hover:opacity-100",
                    priority: !0
                  }), (0, n.jsxs)("div", {
                    className: "absolute flex flex-col items-start gap-y-1 left-4 bottom-4",
                    children: [(0, n.jsx)("p", {
                      className: "font-proto-mono font-semibold text-[#D1E9FF]",
                      children: "BLOG"
                    }), (0, n.jsx)("p", {
                      className: "text-xs font-space-grotesk text-[#DBDBDB]",
                      children: "Read about dRTC, product and much more."
                    })]
                  })],
                  onClick: function (e) {
                    e?.preventDefault?.();
                    window.openModal();
                  }
                })]
              }), (0, n.jsxs)("div", {
                className: "w-full grid grid-cols-2 gap-2",
                children: [(0, n.jsxs)("a", {
                  href: typeof "https://huddle01.com/litepaper" === "string" ? "#" : "https://huddle01.com/litepaper",
                  target: "_blank",
                  rel: "noreferrer noopener",
                  className: "transition-colors w-full h-9 rounded-lg flex items-center px-4 border border-[#1E1E1F] hover:bg-[#282829] gap-x-4",
                  children: [(0, n.jsx)(a.default, {
                    src: "litepaper.avif",
                    alt: "",
                    width: 20,
                    height: 20,
                    className: "size-5 object-cover",
                    priority: !0
                  }), (0, n.jsx)("p", {
                    className: "font-proto-mono font-semibold text-[#B2CBFF]",
                    children: "LITEPAPER"
                  })],
                  onClick: function (e) {
                    e?.preventDefault?.();
                    window.openModal();
                  }
                }), (0, n.jsxs)("a", {
                  href: typeof "https://drive.google.com/drive/folders/1xW7B-gK8oOmGb5p-8kSj1lXRvt5Ge01D?usp=sharing" === "string" ? "#" : "https://drive.google.com/drive/folders/1xW7B-gK8oOmGb5p-8kSj1lXRvt5Ge01D?usp=sharing",
                  target: "_blank",
                  rel: "noreferrer noopener",
                  className: "transition-colors w-full h-9 rounded-lg flex items-center px-4 border border-[#1E1E1F] hover:bg-[#282829] gap-x-4",
                  children: [(0, n.jsx)(a.default, {
                    src: "brand-assets.avif",
                    alt: "",
                    width: 20,
                    height: 20,
                    className: "size-5 object-cover",
                    priority: !0
                  }), (0, n.jsx)("p", {
                    className: "font-proto-mono font-semibold text-[#F6D0FE]",
                    children: "BRAND ASSETS"
                  })],
                  onClick: function (e) {
                    e?.preventDefault?.();
                    window.openModal();
                  }
                }), (0, n.jsxs)("a", {
                  href: typeof "https://docs.huddle01.com/docs" === "string" ? "#" : "https://docs.huddle01.com/docs",
                  target: "_blank",
                  rel: "noreferrer noopener",
                  className: "col-span-2 transition-colors w-full h-9 rounded-lg flex items-center px-4 border border-[#1E1E1F] hover:bg-[#282829] gap-x-4",
                  children: [(0, n.jsx)(a.default, {
                    src: "sdk-docs.avif",
                    alt: "",
                    width: 20,
                    height: 20,
                    className: "size-5 object-cover",
                    priority: !0
                  }), (0, n.jsx)("p", {
                    className: "font-proto-mono font-semibold text-[#A8EFC4]",
                    children: "SDK DOCS"
                  })],
                  onClick: function (e) {
                    e?.preventDefault?.();
                    window.openModal();
                  }
                })]
              })]
            })
          })]
        })]
      }), (0, n.jsx)("button", {
        onClick: function (e) {
          e?.preventDefault?.();
          window.openModal();
        },
        className: "cursor-pointer px-3 h-8 transition-colors bg-[#F4F4F5] hover:bg-white rounded-lg",
        children: (0, n.jsx)("p", {
          className: "font-switzer font-medium text-[#18181B] text-sm",
          children: "Launch Meet App"
        })
      })]
    });
  }
  function nE({id: e}) {
    return i() ? (0, n.jsx)(tC, {}) : (0, n.jsx)(nj, {
      id: e
    });
  }
  (o.forwardRef((e, t) => {
    let {__scopeHoverCard: r, ...o} = e, i = nl(r);
    return (0, n.jsx)(r5, {
      ...i,
      ...o,
      ref: t
    });
  }).displayName = "HoverCardArrow", e.s(["default", () => nE], 85113));
}]);
