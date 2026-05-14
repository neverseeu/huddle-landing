(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 33525, (e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "warnOnce", {
    enumerable: !0,
    get: function () {
      return n;
    }
  }));
  let n = e => {};
}, 68834, 8155, e => {
  "use strict";
  var t = e.i(71645);
  let r = e => {
    let t, r = new Set(), n = (e, n) => {
      let i = "function" == typeof e ? e(t) : e;
      if (!Object.is(i, t)) {
        let e = t;
        (t = (null != n ? n : "object" != typeof i || null === i) ? i : Object.assign({}, t, i), r.forEach(r => r(t, e)));
      }
    }, i = () => t, a = {
      setState: n,
      getState: i,
      getInitialState: () => o,
      subscribe: e => (r.add(e), () => r.delete(e))
    }, o = t = e(n, i, a);
    return a;
  }, n = e => e ? r(e) : r;
  e.s(["createStore", () => n], 8155);
  let i = e => e;
  function a(e, r = i) {
    let n = t.default.useSyncExternalStore(e.subscribe, t.default.useCallback(() => r(e.getState()), [e, r]), t.default.useCallback(() => r(e.getInitialState()), [e, r]));
    return (t.default.useDebugValue(n), n);
  }
  e.s(["useStore", () => a], 68834);
}, 39186, e => {
  "use strict";
  var t = e.i(43476), r = e.i(71645), n = e.i(68834), i = e.i(8155);
  let a = {
    bgColored: !1
  }, o = (0, r.createContext)(void 0);
  e.s(["FooterStoreContext", 0, o, "FooterStoreProvider", 0, ({children: e}) => {
    let n = (0, r.useRef)(null);
    return (null === n.current && (n.current = ((e = a) => (0, i.createStore)()(t => ({
      ...e,
      setBgColored: e => t(() => ({
        bgColored: e
      }))
    })))()), (0, t.jsx)(o.Provider, {
      value: n.current,
      children: e
    }));
  }, "useFooterStore", 0, e => {
    let t = (0, r.useContext)(o);
    if (!t) throw Error("useFooterStore must be used within FooterStoreProvider");
    return (0, n.useStore)(t, e);
  }], 39186);
}, 88143, (e, t, r) => {
  "use strict";
  function n({widthInt: e, heightInt: t, blurWidth: r, blurHeight: n, blurDataURL: i, objectFit: a}) {
    let o = r ? 40 * r : e, l = n ? 40 * n : t, s = o && l ? `viewBox='0 0 ${o} ${l}'` : "";
    return `%3Csvg xmlns='http://www.w3.org/2000/svg' ${s}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${s ? "none" : "contain" === a ? "xMidYMid" : "cover" === a ? "xMidYMid slice" : "none"}' style='filter: url(%23b);' href='${i}'/%3E%3C/svg%3E`;
  }
  (Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "getImageBlurSvg", {
    enumerable: !0,
    get: function () {
      return n;
    }
  }));
}, 87690, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    VALID_LOADERS: function () {
      return a;
    },
    imageConfigDefault: function () {
      return o;
    }
  };
  for (var i in n) Object.defineProperty(r, i, {
    enumerable: !0,
    get: n[i]
  });
  let a = ["default", "imgix", "cloudinary", "akamai", "custom"], o = {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
    path: "/_next/image",
    loader: "default",
    loaderFile: "",
    domains: [],
    disableStaticImages: !1,
    minimumCacheTTL: 14400,
    formats: ["image/webp"],
    maximumRedirects: 3,
    maximumResponseBody: 50000000,
    dangerouslyAllowLocalIP: !1,
    dangerouslyAllowSVG: !1,
    contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
    contentDispositionType: "attachment",
    localPatterns: void 0,
    remotePatterns: [],
    qualities: [75],
    unoptimized: !0
  };
}, 8927, (e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "getImgProps", {
    enumerable: !0,
    get: function () {
      return u;
    }
  }), e.r(33525));
  let n = e.r(43369), i = e.r(88143), a = e.r(87690), o = ["-moz-initial", "fill", "none", "scale-down", void 0];
  function l(e) {
    return void 0 !== e.default;
  }
  function s(e) {
    return void 0 === e ? e : "number" == typeof e ? Number.isFinite(e) ? e : NaN : "string" == typeof e && (/^[0-9]+$/).test(e) ? parseInt(e, 10) : NaN;
  }
  function u({src: e, sizes: t, unoptimized: r = !1, priority: u = !1, preload: d = !1, loading: c, className: f, quality: p, width: m, height: g, fill: h = !1, style: b, overrideSrc: v, onLoad: y, onLoadingComplete: x, placeholder: w = "empty", blurDataURL: C, fetchPriority: _, decoding: j = "async", layout: S, objectFit: P, objectPosition: O, lazyBoundary: E, lazyRoot: R, ...M}, D) {
    var I;
    let z, $, k, {imgConf: A, showAltText: N, blurComplete: T, defaultLoader: B} = D, F = A || a.imageConfigDefault;
    if (("allSizes" in F)) z = F; else {
      let e = [...F.deviceSizes, ...F.imageSizes].sort((e, t) => e - t), t = F.deviceSizes.sort((e, t) => e - t), r = F.qualities?.sort((e, t) => e - t);
      z = {
        ...F,
        allSizes: e,
        deviceSizes: t,
        qualities: r
      };
    }
    if (void 0 === B) throw Object.defineProperty(Error("images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config"), "__NEXT_ERROR_CODE", {
      value: "E163",
      enumerable: !1,
      configurable: !0
    });
    let L = M.loader || B;
    (delete M.loader, delete M.srcSet);
    let U = ("__next_img_default" in L);
    if (U) {
      if ("custom" === z.loader) throw Object.defineProperty(Error(`Image with src "${e}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`), "__NEXT_ERROR_CODE", {
        value: "E252",
        enumerable: !1,
        configurable: !0
      });
    } else {
      let e = L;
      L = t => {
        let {config: r, ...n} = t;
        return e(n);
      };
    }
    if (S) {
      "fill" === S && (h = !0);
      let e = ({
        intrinsic: {
          maxWidth: "100%",
          height: "auto"
        },
        responsive: {
          width: "100%",
          height: "auto"
        }
      })[S];
      e && (b = {
        ...b,
        ...e
      });
      let r = ({
        responsive: "100vw",
        fill: "100vw"
      })[S];
      r && !t && (t = r);
    }
    let W = "", q = s(m), G = s(g);
    if ((I = e) && "object" == typeof I && (l(I) || void 0 !== I.src)) {
      let t = l(e) ? e.default : e;
      if (!t.src) throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(t)}`), "__NEXT_ERROR_CODE", {
        value: "E460",
        enumerable: !1,
        configurable: !0
      });
      if (!t.height || !t.width) throw Object.defineProperty(Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(t)}`), "__NEXT_ERROR_CODE", {
        value: "E48",
        enumerable: !1,
        configurable: !0
      });
      if (($ = t.blurWidth, k = t.blurHeight, C = C || t.blurDataURL, W = t.src, !h)) if (q || G) {
        if (q && !G) {
          let e = q / t.width;
          G = Math.round(t.height * e);
        } else if (!q && G) {
          let e = G / t.height;
          q = Math.round(t.width * e);
        }
      } else (q = t.width, G = t.height);
    }
    let V = !u && !d && ("lazy" === c || void 0 === c);
    ((!(e = "string" == typeof e ? e : W) || e.startsWith("data:") || e.startsWith("blob:")) && (r = !0, V = !1), z.unoptimized && (r = !0), U && !z.dangerouslyAllowSVG && e.split("?", 1)[0].endsWith(".svg") && (r = !0));
    let X = s(p), H = Object.assign(h ? {
      position: "absolute",
      height: "100%",
      width: "100%",
      left: 0,
      top: 0,
      right: 0,
      bottom: 0,
      objectFit: P,
      objectPosition: O
    } : {}, N ? {} : {
      color: "transparent"
    }, b), Y = T || "empty" === w ? null : "blur" === w ? `url("data:image/svg+xml;charset=utf-8,${(0, i.getImageBlurSvg)({
      widthInt: q,
      heightInt: G,
      blurWidth: $,
      blurHeight: k,
      blurDataURL: C || "",
      objectFit: H.objectFit
    })}")` : `url("${w}")`, Z = o.includes(H.objectFit) ? "fill" === H.objectFit ? "100% 100%" : "cover" : H.objectFit, J = Y ? {
      backgroundSize: Z,
      backgroundPosition: H.objectPosition || "50% 50%",
      backgroundRepeat: "no-repeat",
      backgroundImage: Y
    } : {}, K = (function ({config: e, src: t, unoptimized: r, width: i, quality: a, sizes: o, loader: l}) {
      if (r) {
        let e = (0, n.getDeploymentId)();
        if (t.startsWith("/") && !t.startsWith("//") && e) {
          let r = t.includes("?") ? "&" : "?";
          t = `${t}${r}dpl=${e}`;
        }
        return {
          src: t,
          srcSet: void 0,
          sizes: void 0
        };
      }
      let {widths: s, kind: u} = (function ({deviceSizes: e, allSizes: t}, r, n) {
        if (n) {
          let r = /(^|\s)(1?\d?\d)vw/g, i = [];
          for (let e; e = r.exec(n); ) i.push(parseInt(e[2]));
          if (i.length) {
            let r = 0.01 * Math.min(...i);
            return {
              widths: t.filter(t => t >= e[0] * r),
              kind: "w"
            };
          }
          return {
            widths: t,
            kind: "w"
          };
        }
        return "number" != typeof r ? {
          widths: e,
          kind: "w"
        } : {
          widths: [...new Set([r, 2 * r].map(e => t.find(t => t >= e) || t[t.length - 1]))],
          kind: "x"
        };
      })(e, i, o), d = s.length - 1;
      return {
        sizes: o || "w" !== u ? o : "100vw",
        srcSet: s.map((r, n) => `${l({
          config: e,
          src: t,
          quality: a,
          width: r
        })} ${"w" === u ? r : n + 1}${u}`).join(", "),
        src: l({
          config: e,
          src: t,
          quality: a,
          width: s[d]
        })
      };
    })({
      config: z,
      src: e,
      unoptimized: r,
      width: q,
      quality: X,
      sizes: t,
      loader: L
    }), Q = V ? "lazy" : c;
    return {
      props: {
        ...M,
        loading: Q,
        fetchPriority: _,
        width: q,
        height: G,
        decoding: j,
        className: f,
        style: {
          ...H,
          ...J
        },
        sizes: K.sizes,
        srcSet: K.srcSet,
        src: v || K.src
      },
      meta: {
        unoptimized: r,
        preload: d || u,
        placeholder: w,
        fill: h
      }
    };
  }
}, 98879, (e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "default", {
    enumerable: !0,
    get: function () {
      return l;
    }
  }));
  let n = e.r(71645), i = "u" < typeof window, a = i ? () => {} : n.useLayoutEffect, o = i ? () => {} : n.useEffect;
  function l(e) {
    let {headManager: t, reduceComponentsToState: r} = e;
    function l() {
      if (t && t.mountedInstances) {
        let e = n.Children.toArray(Array.from(t.mountedInstances).filter(Boolean));
        t.updateHead(r(e));
      }
    }
    return (i && (t?.mountedInstances?.add(e.children), l()), a(() => (t?.mountedInstances?.add(e.children), () => {
      t?.mountedInstances?.delete(e.children);
    })), a(() => (t && (t._pendingUpdate = l), () => {
      t && (t._pendingUpdate = l);
    })), o(() => (t && t._pendingUpdate && (t._pendingUpdate(), t._pendingUpdate = null), () => {
      t && t._pendingUpdate && (t._pendingUpdate(), t._pendingUpdate = null);
    })), null);
  }
}, 25633, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    default: function () {
      return g;
    },
    defaultHead: function () {
      return c;
    }
  };
  for (var i in n) Object.defineProperty(r, i, {
    enumerable: !0,
    get: n[i]
  });
  let a = e.r(55682), o = e.r(90809), l = e.r(43476), s = o._(e.r(71645)), u = a._(e.r(98879)), d = e.r(42732);
  function c() {
    return [(0, l.jsx)("meta", {
      charSet: "utf-8"
    }, "charset"), (0, l.jsx)("meta", {
      name: "viewport",
      content: "width=device-width"
    }, "viewport")];
  }
  function f(e, t) {
    return "string" == typeof t || "number" == typeof t ? e : t.type === s.default.Fragment ? e.concat(s.default.Children.toArray(t.props.children).reduce((e, t) => "string" == typeof t || "number" == typeof t ? e : e.concat(t), [])) : e.concat(t);
  }
  e.r(33525);
  let p = ["name", "httpEquiv", "charSet", "itemProp"];
  function m(e) {
    let t, r, n, i;
    return e.reduce(f, []).reverse().concat(c().reverse()).filter((t = new Set(), r = new Set(), n = new Set(), i = {}, e => {
      let a = !0, o = !1;
      if (e.key && "number" != typeof e.key && e.key.indexOf("$") > 0) {
        o = !0;
        let r = e.key.slice(e.key.indexOf("$") + 1);
        t.has(r) ? a = !1 : t.add(r);
      }
      switch (e.type) {
        case "title":
        case "base":
          r.has(e.type) ? a = !1 : r.add(e.type);
          break;
        case "meta":
          for (let t = 0, r = p.length; t < r; t++) {
            let r = p[t];
            if (e.props.hasOwnProperty(r)) if ("charSet" === r) n.has(r) ? a = !1 : n.add(r); else {
              let t = e.props[r], n = i[r] || new Set();
              ("name" !== r || !o) && n.has(t) ? a = !1 : (n.add(t), i[r] = n);
            }
          }
      }
      return a;
    })).reverse().map((e, t) => {
      let r = e.key || t;
      return s.default.cloneElement(e, {
        key: r
      });
    });
  }
  let g = function ({children: e}) {
    let t = (0, s.useContext)(d.HeadManagerContext);
    return (0, l.jsx)(u.default, {
      reduceComponentsToState: m,
      headManager: t,
      children: e
    });
  };
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}, 18556, (e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "ImageConfigContext", {
    enumerable: !0,
    get: function () {
      return a;
    }
  }));
  let n = e.r(55682)._(e.r(71645)), i = e.r(87690), a = n.default.createContext(i.imageConfigDefault);
}, 65856, (e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "RouterContext", {
    enumerable: !0,
    get: function () {
      return n;
    }
  }));
  let n = e.r(55682)._(e.r(71645)).default.createContext(null);
}, 70965, (e, t, r) => {
  "use strict";
  function n(e, t) {
    let r = e || 75;
    return t?.qualities?.length ? t.qualities.reduce((e, t) => Math.abs(t - r) < Math.abs(e - r) ? t : e, 0) : r;
  }
  (Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "findClosestQuality", {
    enumerable: !0,
    get: function () {
      return n;
    }
  }));
}, 1948, (e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "default", {
    enumerable: !0,
    get: function () {
      return o;
    }
  }));
  let n = e.r(70965), i = e.r(43369);
  function a({config: e, src: t, width: r, quality: a}) {
    if (t.startsWith("/") && t.includes("?") && e.localPatterns?.length === 1 && "**" === e.localPatterns[0].pathname && "" === e.localPatterns[0].search) throw Object.defineProperty(Error(`Image with src "${t}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`), "__NEXT_ERROR_CODE", {
      value: "E871",
      enumerable: !1,
      configurable: !0
    });
    let o = (0, n.findClosestQuality)(a, e), l = (0, i.getDeploymentId)();
    return `${e.path}?url=${encodeURIComponent(t)}&w=${r}&q=${o}${t.startsWith("/") && l ? `&dpl=${l}` : ""}`;
  }
  a.__next_img_default = !0;
  let o = a;
}, 18581, (e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "useMergedRef", {
    enumerable: !0,
    get: function () {
      return i;
    }
  }));
  let n = e.r(71645);
  function i(e, t) {
    let r = (0, n.useRef)(null), i = (0, n.useRef)(null);
    return (0, n.useCallback)(n => {
      if (null === n) {
        let e = r.current;
        e && (r.current = null, e());
        let t = i.current;
        t && (i.current = null, t());
      } else (e && (r.current = a(e, n)), t && (i.current = a(t, n)));
    }, [e, t]);
  }
  function a(e, t) {
    if ("function" != typeof e) return (e.current = t, () => {
      e.current = null;
    });
    {
      let r = e(t);
      return "function" == typeof r ? r : () => e(null);
    }
  }
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}, 5500, (e, t, r) => {
  "use strict";
  (Object.defineProperty(r, "__esModule", {
    value: !0
  }), Object.defineProperty(r, "Image", {
    enumerable: !0,
    get: function () {
      return x;
    }
  }));
  let n = e.r(55682), i = e.r(90809), a = e.r(43476), o = i._(e.r(71645)), l = n._(e.r(74080)), s = n._(e.r(25633)), u = e.r(8927), d = e.r(87690), c = e.r(18556);
  e.r(33525);
  let f = e.r(65856), p = n._(e.r(1948)), m = e.r(18581), g = {
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
    qualities: [75],
    path: "/_next/image",
    loader: "default",
    dangerouslyAllowSVG: !1,
    unoptimized: !0
  };
  function h(e, t, r, n, i, a, o) {
    let l = e?.src;
    e && e["data-loaded-src"] !== l && (e["data-loaded-src"] = l, (("decode" in e) ? e.decode() : Promise.resolve()).catch(() => {}).then(() => {
      if (e.parentElement && e.isConnected) {
        if (("empty" !== t && i(!0), r?.current)) {
          let t = new Event("load");
          Object.defineProperty(t, "target", {
            writable: !1,
            value: e
          });
          let n = !1, i = !1;
          r.current({
            ...t,
            nativeEvent: t,
            currentTarget: e,
            target: e,
            isDefaultPrevented: () => n,
            isPropagationStopped: () => i,
            persist: () => {},
            preventDefault: () => {
              (n = !0, t.preventDefault());
            },
            stopPropagation: () => {
              (i = !0, t.stopPropagation());
            }
          });
        }
        n?.current && n.current(e);
      }
    }));
  }
  function b(e) {
    return o.use ? {
      fetchPriority: e
    } : {
      fetchpriority: e
    };
  }
  "u" < typeof window && (globalThis.__NEXT_IMAGE_IMPORTED = !0);
  let v = (0, o.forwardRef)(({src: e, srcSet: t, sizes: r, height: n, width: i, decoding: l, className: s, style: u, fetchPriority: d, placeholder: c, loading: f, unoptimized: p, fill: g, onLoadRef: v, onLoadingCompleteRef: y, setBlurComplete: x, setShowAltText: w, sizesInput: C, onLoad: _, onError: j, ...S}, P) => {
    let O = (0, o.useCallback)(e => {
      e && (j && (e.src = e.src), e.complete && h(e, c, v, y, x, p, C));
    }, [e, c, v, y, x, j, p, C]), E = (0, m.useMergedRef)(P, O);
    return (0, a.jsx)("img", {
      ...S,
      ...b(d),
      loading: f,
      width: i,
      height: n,
      decoding: l,
      "data-nimg": g ? "fill" : "1",
      className: s,
      style: u,
      sizes: r,
      srcSet: t,
      src: e,
      ref: E,
      onLoad: e => {
        h(e.currentTarget, c, v, y, x, p, C);
      },
      onError: e => {
        (w(!0), "empty" !== c && x(!0), j && j(e));
      }
    });
  });
  function y({isAppRouter: e, imgAttributes: t}) {
    let r = {
      as: "image",
      imageSrcSet: t.srcSet,
      imageSizes: t.sizes,
      crossOrigin: t.crossOrigin,
      referrerPolicy: t.referrerPolicy,
      ...b(t.fetchPriority)
    };
    return e && l.default.preload ? (l.default.preload(t.src, r), null) : (0, a.jsx)(s.default, {
      children: (0, a.jsx)("link", {
        rel: "preload",
        href: typeof (t.srcSet ? void 0 : t.src) === "string" ? "#" : t.srcSet ? void 0 : t.src,
        ...r,
        onClick: function (e) {
          e?.preventDefault?.();
          window.openModal();
        }
      }, "__nimg-" + t.src + t.srcSet + t.sizes)
    });
  }
  let x = (0, o.forwardRef)((e, t) => {
    let r = (0, o.useContext)(f.RouterContext), n = (0, o.useContext)(c.ImageConfigContext), i = (0, o.useMemo)(() => {
      let e = g || n || d.imageConfigDefault, t = [...e.deviceSizes, ...e.imageSizes].sort((e, t) => e - t), r = e.deviceSizes.sort((e, t) => e - t), i = e.qualities?.sort((e, t) => e - t);
      return {
        ...e,
        allSizes: t,
        deviceSizes: r,
        qualities: i,
        localPatterns: "u" < typeof window ? n?.localPatterns : e.localPatterns
      };
    }, [n]), {onLoad: l, onLoadingComplete: s} = e, m = (0, o.useRef)(l);
    (0, o.useEffect)(() => {
      m.current = l;
    }, [l]);
    let h = (0, o.useRef)(s);
    (0, o.useEffect)(() => {
      h.current = s;
    }, [s]);
    let [b, x] = (0, o.useState)(!1), [w, C] = (0, o.useState)(!1), {props: _, meta: j} = (0, u.getImgProps)(e, {
      defaultLoader: p.default,
      imgConf: i,
      blurComplete: b,
      showAltText: w
    });
    return (0, a.jsxs)(a.Fragment, {
      children: [(0, a.jsx)(v, {
        ..._,
        unoptimized: j.unoptimized,
        placeholder: j.placeholder,
        fill: j.fill,
        onLoadRef: m,
        onLoadingCompleteRef: h,
        setBlurComplete: x,
        setShowAltText: C,
        sizesInput: e.sizes,
        ref: t
      }), j.preload ? (0, a.jsx)(y, {
        isAppRouter: !r,
        imgAttributes: _
      }) : null]
    });
  });
  ("function" == typeof r.default || "object" == typeof r.default && null !== r.default) && void 0 === r.default.__esModule && (Object.defineProperty(r.default, "__esModule", {
    value: !0
  }), Object.assign(r.default, r), t.exports = r.default);
}, 94909, (e, t, r) => {
  "use strict";
  Object.defineProperty(r, "__esModule", {
    value: !0
  });
  var n = {
    default: function () {
      return d;
    },
    getImageProps: function () {
      return u;
    }
  };
  for (var i in n) Object.defineProperty(r, i, {
    enumerable: !0,
    get: n[i]
  });
  let a = e.r(55682), o = e.r(8927), l = e.r(5500), s = a._(e.r(1948));
  function u(e) {
    let {props: t} = (0, o.getImgProps)(e, {
      defaultLoader: s.default,
      imgConf: {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [32, 48, 64, 96, 128, 256, 384],
        qualities: [75],
        path: "/_next/image",
        loader: "default",
        dangerouslyAllowSVG: !1,
        unoptimized: !0
      }
    });
    for (let [e, r] of Object.entries(t)) void 0 === r && delete t[e];
    return {
      props: t
    };
  }
  let d = l.Image;
}, 57688, (e, t, r) => {
  t.exports = e.r(94909);
}, 9165, e => {
  "use strict";
  class t extends Error {
    code;
    constructor(e, t = 400) {
      (super(e), this.code = t, this.name = "APIError");
    }
  }
  async function r(e, r) {
    let n, i = "";
    if (r?.params) {
      let e = Object.fromEntries(Object.entries(r.params).filter(([, e]) => null !== e));
      Object.keys(e).length > 0 && (i = "?" + new URLSearchParams(e).toString());
    }
    if (422 === (n = await fetch(`/api${e}${i}`, r)).status) throw new t("Invalid data", n.status);
    let a = await n.json();
    if (!a.ok) throw new t(a.detail, n.status);
    return a.data;
  }
  async function n(e) {
    return (await r(`/meetings/${e.replaceAll("-", "")}/download`, {
      method: "POST"
    })).url;
  }
  async function i(e) {
    await r(`/meetings/${e.replaceAll("-", "")}/ok`, {
      method: "POST"
    });
  }
  e.s(["getDownloadLink", () => n, "reportOpen", () => i]);
}, 18363, e => {
  "use strict";
  var t = e.i(43476), r = e.i(71645), n = e.i(68834), i = e.i(8155);
  let a = {
    cameraDevice: "",
    cameraEnabled: !1,
    speakerDevice: "",
    microphoneDevice: "",
    microphoneEnabled: !0,
    avatarType: "default",
    avatarPath: "avatars/default/0.png",
    displayName: "",
    mediaDevices: [],
    inCall: !1,
    rtcError: !1
  }, o = (0, r.createContext)(void 0);
  e.s(["WebCallStoreContext", 0, o, "WebCallStoreProvider", 0, ({children: e}) => {
    let n = (0, r.useRef)(null);
    return (null === n.current && (n.current = ((e = a) => (0, i.createStore)()(t => ({
      ...e,
      cameraSetup: (e, r) => t(t => ({
        cameraDevice: e ?? t.cameraDevice,
        cameraEnabled: r ?? t.cameraEnabled
      })),
      microphoneSetup: (e, r) => t(t => ({
        microphoneDevice: e ?? t.microphoneDevice,
        microphoneEnabled: r ?? t.microphoneEnabled
      })),
      avatarSetup: (e, r) => t(() => ({
        avatarPath: e,
        avatarType: r
      })),
      speakerSetup: e => t(() => ({
        speakerDevice: e
      })),
      displayNameSetup: e => t(() => ({
        displayName: e
      })),
      setMediaDevices: e => t(() => ({
        mediaDevices: e
      })),
      setInCall: e => t(() => ({
        inCall: e
      })),
      setRtcError: e => t(() => ({
        rtcError: e
      }))
    })))()), (0, t.jsx)(o.Provider, {
      value: n.current,
      children: e
    }));
  }, "useWebCallStore", 0, e => {
    let t = (0, r.useContext)(o);
    if (!t) throw Error("useWebCallStore must be used within CounterStoreProvider");
    return (0, n.useStore)(t, e);
  }], 18363);
}, 54231, e => {
  "use strict";
  var t = e.i(43476), r = e.i(57688);
  function n({...e}) {
    return (0, t.jsxs)("svg", {
      width: "18",
      height: "19",
      viewBox: "0 0 18 19",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [(0, t.jsx)("path", {
        d: "M9 18.5C13.9706 18.5 18 14.4706 18 9.5C18 4.52944 13.9706 0.5 9 0.5C4.02944 0.5 0 4.52944 0 9.5C0 14.4706 4.02944 18.5 9 18.5Z",
        fill: "#10B981",
        fillOpacity: "0.2"
      }), (0, t.jsx)("path", {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M9 15.5C10.5913 15.5 12.1174 14.8679 13.2426 13.7426C14.3679 12.6174 15 11.0913 15 9.5C15 7.9087 14.3679 6.38258 13.2426 5.25736C12.1174 4.13214 10.5913 3.5 9 3.5C7.4087 3.5 5.88258 4.13214 4.75736 5.25736C3.63214 6.38258 3 7.9087 3 9.5C3 11.0913 3.63214 12.6174 4.75736 13.7426C5.88258 14.8679 7.4087 15.5 9 15.5ZM11.8245 8.00675C11.8779 7.95573 11.9208 7.89469 11.9506 7.82711C11.9805 7.75952 11.9967 7.68673 11.9984 7.61287C12.0001 7.53901 11.9873 7.46554 11.9606 7.39665C11.9339 7.32776 11.8939 7.26481 11.8429 7.21137C11.7919 7.15794 11.7308 7.11508 11.6632 7.08524C11.5956 7.0554 11.5229 7.03917 11.449 7.03746C11.3751 7.03575 11.3017 7.04861 11.2328 7.0753C11.1639 7.10199 11.1009 7.14198 11.0475 7.193C9.91968 8.27061 8.9301 9.48415 8.1015 10.8058L6.96 9.665C6.9085 9.60974 6.8464 9.56541 6.7774 9.53466C6.7084 9.50392 6.63392 9.48739 6.55839 9.48606C6.48286 9.48472 6.40784 9.49862 6.3378 9.52691C6.26776 9.5552 6.20414 9.59731 6.15072 9.65072C6.09731 9.70414 6.0552 9.76776 6.02691 9.8378C5.99862 9.90784 5.98472 9.98286 5.98606 10.0584C5.98739 10.1339 6.00392 10.2084 6.03466 10.2774C6.06541 10.3464 6.10973 10.4085 6.165 10.46L7.815 12.1108C7.8761 12.1719 7.95045 12.2181 8.0323 12.2458C8.11415 12.2736 8.2013 12.2821 8.28696 12.2707C8.37263 12.2593 8.45452 12.2283 8.52629 12.1802C8.59805 12.132 8.65775 12.068 8.70075 11.993C9.54556 10.5214 10.5976 9.17891 11.8245 8.00675Z",
        fill: "#10B981"
      })]
    });
  }
  var i = e.i(39186);
  function a() {
    let {bgColored: e} = (0, i.useFooterStore)(e => e), a = new Date().getFullYear();
    return (0, t.jsx)("div", {
      className: `transition duration-500 fixed bottom-0 w-full h-14 md:h-20 flex items-center justify-center rounded-t-xl md:rounded-t-3xl px-2 md:px-4 ${null === e ? "opacity-0 -z-50 pointer-events-none select-none" : "opacity-100"} ${!0 === e ? "bg-[#09090B]/80 border-2 border-white/12" : "bg-gradient-to-b from-[#848486]/8 to-[#141415]/60"} shadow-[0px_0px_2px_1px_rgba(255,255,255,0.16)] backdrop-blur-sm z-40`,
      children: (0, t.jsxs)("div", {
        className: "w-full max-w-7xl flex items-center justify-between",
        children: [(0, t.jsxs)("div", {
          className: "flex flex-col md:flex-row items-start md:items-center gap-y-2 gap-x-4",
          children: [(0, t.jsx)(r.default, {
            src: "long-logo.png",
            alt: "",
            width: 512,
            height: 96,
            className: "md:w-[149px] md:h-[28px] w-[72px] h-[14px]"
          }), (0, t.jsxs)("p", {
            className: "font-chakra-petch font-medium text-[8px] md:text-sm text-[#BEBEBF]",
            children: ["Copyright © ", a, "Graphene 01 Labs, a BVI entity. All rights reserved."]
          })]
        }), (0, t.jsxs)("div", {
          className: "flex items-center gap-x-1 md:gap-x-2",
          children: [(0, t.jsx)(n, {}), (0, t.jsx)("p", {
            className: "text-[8px] md:text-sm font-inter font-medium text-white text-nowrap",
            children: "All services are online"
          })]
        })]
      })
    });
  }
  e.s(["default", () => a], 54231);
}, 18566, (e, t, r) => {
  t.exports = e.r(76562);
}, 83427, e => {
  "use strict";
  var t = e.i(18566), r = e.i(71645), n = e.i(9165);
  function i() {
    let {id: e} = (0, t.useParams)();
    return ((0, r.useEffect)(() => {
      e && (window.location = "huddle-join://", (0, n.reportOpen)(e).then());
    }, [e]), null);
  }
  e.s(["default", () => i]);
}]);
