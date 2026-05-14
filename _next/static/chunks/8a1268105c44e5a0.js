(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 51146, 10553, 95974, 26804, e => {
  "use strict";
  var t, n = e.i(43476), r = e.i(57688), i = e.i(85113);
  function a({children: e}) {
    return (0, n.jsxs)("div", {
      className: "w-full max-w-4xl flex flex-col gap-y-2 px-2 pt-3 rounded-t-xl bg-[#141414]/15 backdrop-blur-lg overflow-hidden",
      children: [(0, n.jsxs)("div", {
        className: "ml-2 flex items-center self-start gap-x-1 pb-1",
        children: [(0, n.jsx)("div", {
          className: "bg-white/50 rounded-full size-2"
        }), (0, n.jsx)("div", {
          className: "bg-white/50 rounded-full size-2"
        }), (0, n.jsx)("div", {
          className: "bg-white/50 rounded-full size-2"
        })]
      }), (0, n.jsx)("div", {
        className: "rounded-t-lg overflow-hidden",
        children: e
      })]
    });
  }
  function o({...e}) {
    return (0, n.jsxs)("svg", {
      width: "25",
      height: "25",
      viewBox: "0 0 25 25",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [(0, n.jsx)("path", {
        d: "M20.539 12.5439C20.539 12.0481 20.424 11.5614 20.2007 11.1639L17.544 6.45062C17.0923 5.64645 16.0706 5.04395 15.1481 5.04395H9.88815C8.96565 5.04395 7.94393 5.64645 7.49228 6.45062L4.83563 11.1639C4.38812 11.9589 4.38812 13.1289 4.83563 13.9239L7.49228 18.6373C7.94393 19.4415 8.96565 20.0439 9.88815 20.0439H15.1481C16.0706 20.0439 17.0923 19.4415 17.544 18.6373L20.2007 13.9239C20.424 13.5264 20.539 13.0398 20.539 12.5439ZM18.7423 11.9706C18.904 12.2589 18.904 12.8289 18.7423 13.1172L16.0856 17.8306C15.929 18.1098 15.469 18.3773 15.1481 18.3773H9.88815C9.5673 18.3773 9.10725 18.1098 8.95065 17.8306L6.29396 13.1172C6.13229 12.8289 6.13229 12.2589 6.29396 11.9706L8.95065 7.25729C9.10733 6.97812 9.5673 6.71061 9.88815 6.71061H15.1481C15.469 6.71061 15.929 6.97812 16.0856 7.25729L18.7423 11.9706Z",
        fill: "white"
      }), (0, n.jsx)("path", {
        d: "M12.522 9.00439C11.1796 9.00439 10.0914 10.1703 10.0914 11.6086C10.0914 13.0468 11.1796 14.2128 12.522 14.2128C13.8643 14.2128 14.9526 13.0468 14.9526 11.6086C14.9526 10.1703 13.8643 9.00439 12.522 9.00439ZM12.522 10.0461C13.3274 10.0461 13.9803 10.7456 13.9803 11.6086C13.9803 12.4716 13.3274 13.1711 12.522 13.1711C11.7165 13.1711 11.0637 12.4716 11.0637 11.6086C11.0637 10.7456 11.7165 10.0461 12.522 10.0461ZM10.8054 14.8963C9.53456 15.2685 8.63306 16.4524 8.63306 17.8586V18.0669C8.63306 18.3546 8.85071 18.5877 9.11921 18.5877H15.9247C16.1932 18.5877 16.4109 18.3546 16.4109 18.0669V17.8586C16.4109 16.4524 15.5094 15.2685 14.2386 14.8963C14.1296 14.8644 14.0226 14.8791 13.9195 14.9289C13.4745 15.1438 13.0008 15.2544 12.522 15.2544C12.0432 15.2544 11.5695 15.1438 11.1244 14.9289C11.0214 14.8791 10.9143 14.8644 10.8054 14.8963ZM11.0029 15.938C11.4938 16.1369 11.9968 16.2961 12.522 16.2961C13.0471 16.2961 13.5502 16.1369 14.0411 15.938C14.8691 16.2068 15.4386 16.9557 15.4386 17.8586V18.3794H9.60528V17.8586C9.60528 16.9557 10.1748 16.2068 11.0029 15.938Z",
        fill: "white"
      })]
    });
  }
  var s = e.i(75157), l = Math.PI;
  function u(e, t) {
    var n = e[0], r = e[1], i = t[0], a = t[1], o = r * Math.cos(n), s = a * Math.cos(i);
    return [r * Math.sin(n) + a * Math.sin(i), o + s];
  }
  function d({src: e, size: t, borderRadius: i = 6, sideCount: a = 6, rotate: o = 0, imgClassName: d}) {
    let {d: c, meta: f} = (function (e) {
      var t, n, r, i, a, o, s, d, c, f, m = e.sideLength, p = e.sideCount, v = void 0 === p ? 3 : p, h = e.borderRadius, g = void 0 === h ? 0 : h, x = e.cx, y = e.cy, b = e.rotate, $ = void 0 === b ? 0 : b, w = [], _ = [];
      if ((v < 3 && w.push("sideCount cannot be smaller than 3. There is no polygon with fewer sides than a triangle. No fun shapes here. :) Sorry!"), w.length)) return {
        d: "",
        errors: w
      };
      var C = (n = (t = {
        sideLength: m,
        sideCount: v
      }).sideLength, i = n / (2 * Math.sin((r = 2 * l / t.sideCount) / 2)), a = n / (2 * Math.tan(r / 2)), {
        circumRadius: i,
        angleIntendedBySide: r,
        inRadius: a
      }), k = C.circumRadius, S = C.angleIntendedBySide, j = C.inRadius, I = 2 * (f = {
        inRadius: g,
        anglePerSide: S
      }).inRadius * Math.tan(f.anglePerSide / 2);
      return (g > j && _.push(("borderRadius(").concat(g, ") is larger than inradius(").concat(j, ") of the polygon. The resulting shape won't really be a polygon.\n      To get a proper curved polygon, either make the border radius smaller than ").concat(j, " or make the sideLength larger than ").concat(I, ".\n      Ignore this warning if you intentionally want this curious pattern.\n      ")), g < 0 && _.push("You provided a negative borderRadius. Might produce an unexpected shape that is not a polygon. Ignore this warning if this was intentional."), {
        d: (s = (o = {
          allPoints: (function (e) {
            for (var t = e.sideCount, n = e.radiusOfInnerPolygon, r = e.borderRadius, i = e.alpha, a = e.cx, o = void 0 === a ? 0 : a, s = e.cy, l = void 0 === s ? 0 : s, d = e.rotate, c = [], f = 0; f < t; f++) {
              var m = u([f * i + i / 2 - d, n], [f * i - d, r]), p = u([f * i + i / 2 - d, n], [(f + 1) * i - d, r]);
              c.push(m, p);
            }
            return c.map(function (e) {
              return [e[0] + o, e[1] + l];
            });
          })({
            sideCount: v,
            radiusOfInnerPolygon: k - g / Math.cos(S / 2),
            borderRadius: g,
            alpha: S,
            rotate: $ = $ * l / 180,
            cx: void 0 === x ? 0 : x,
            cy: void 0 === y ? 0 : y
          }),
          borderRadius: g,
          alpha: S
        }).allPoints, d = o.borderRadius, c = o.alpha, s.length ? ("M ").concat(s[0].join(" "), " ").concat(s.slice(1).map(function (e, t) {
          return t % 2 == 0 ? ("A ").concat(d, " ").concat(d, " ").concat(c, " 0 0 ").concat(e.join(" ")) : ("L ").concat(e.join(" "));
        }).join(" "), " z") : ""),
        meta: {
          circumRadius: k,
          inRadius: j,
          sideLength: m,
          borderRadius: g,
          minSideLength: I
        },
        warnings: _
      });
    })({
      borderRadius: i,
      sideCount: a,
      sideLength: t,
      cx: 0,
      cy: 0,
      rotate: o
    }), m = f.circumRadius, p = 2 * m;
    return (0, n.jsxs)("svg", {
      viewBox: `${-m} ${-m} ${p} ${p}`,
      width: t,
      height: t,
      xmlns: "http://www.w3.org/2000/svg",
      children: [(0, n.jsx)("defs", {
        children: (0, n.jsx)("clipPath", {
          id: `polygonClip-${t}-${i}-${a}`,
          children: (0, n.jsx)("path", {
            d: c
          })
        })
      }), (0, n.jsx)("foreignObject", {
        width: p,
        height: p,
        x: -m,
        y: -m,
        clipPath: `url(#polygonClip-${t}-${i}-${a})`,
        preserveAspectRatio: "xMidYMid slice",
        children: (0, n.jsx)(r.default, {
          src: e,
          width: p,
          height: p,
          alt: "",
          className: (0, s.cn)("size-full object-cover", d),
          priority: !0
        })
      })]
    });
  }
  e.s(["default", () => d], 10553);
  var c = e.i(14877), f = e.i(71645);
  function m({data: e}) {
    let t, r, i, a, s, l = (0, c.useIsMobile)(), u = (0, c.useIsLaptop)(), m = () => {
      let t = parseInt(e.timezone);
      return new Date().getTime() - e.date - (t - 3) * 3600000;
    }, [p, v] = (0, f.useState)(m);
    return ((0, f.useEffect)(() => {
      let e = setInterval(() => {
        v(m());
      }, 1000);
      return () => clearInterval(e);
    }, [e]), (0, n.jsxs)("div", {
      className: "w-full h-96 bg-[#141414] flex flex-col gap-y-2.5 2xl:gap-y-4 items-center py-4 md:py-6",
      children: [(0, n.jsxs)("div", {
        className: "px-4 h-10 2xl:h-12 flex items-center gap-x-2 rounded-xl bg-gradient-to-b from-[#E2E2E2] to-[#ACACAC] shadow-[0px_0px_0px_1px_#404040,0px_1px_2px_#242424] inset-ring inset-ring-white/15",
        children: [(0, n.jsx)(d, {
          src: `/api/images/${e.image}`,
          size: 20,
          borderRadius: 4,
          rotate: 30
        }), (0, n.jsxs)("p", {
          className: "font-chakra-petch font-bold text-sm text-[#141414]",
          children: ["Invited by ", e.me.name]
        })]
      }), (0, n.jsxs)("div", {
        className: "relative flex items-center justify-center",
        children: [(0, n.jsx)("p", {
          className: "font-geist text-2xl md:text-3xl 2xl:text-4xl text-white",
          children: "Meeting in progress"
        }), (0, n.jsxs)("div", {
          className: "absolute -right-16 md:-right-24 transition-colors h-8 rounded-xl bg-gradient-to-b from-[#3B7CFF] to-[#004FED] shadow-[0px_0px_0px_1px_#246BFD,0px_1px_2px_#15419D] inset-ring inset-ring-white/15 px-2 md:px-4 flex items-center gap-x-1",
          children: [(0, n.jsx)(o, {}), (0, n.jsx)("p", {
            className: "font-chakra-petch font-semibold text-xs md:text-sm text-white",
            children: e.participants.length
          })]
        })]
      }), (0, n.jsx)("div", {
        className: "h-7 px-5 rounded-full bg-transparent border border-[#2F3444] flex items-center justify-center",
        children: (0, n.jsx)("p", {
          className: "text-[#8B93A9] font-geist font-medium text-xs",
          children: (r = Math.floor((t = Math.floor(p / 1000)) / 3600), i = Math.floor(t % 3600 / 60), a = t % 60, s = e => e.toString().padStart(2, "0"), r > 0 ? `${s(r)}:${s(i)}:${s(a)}` : `${s(i)}:${s(a)}`)
        })
      }), (0, n.jsx)("div", {
        className: "flex items-center justify-center gap-x-6",
        children: e.participants.slice(0, l ? 3 : 5).map((e, t) => (0, n.jsxs)("div", {
          className: "flex flex-col gap-y-1 items-center",
          children: [(0, n.jsx)(d, {
            src: e.avatar ?? "avatars/default/0.png",
            size: u ? 45 : 55,
            borderRadius: 12,
            rotate: 30
          }), (0, n.jsx)("p", {
            className: "text-[#B8B9BB] font-geist font-medium text-xs",
            children: e.name
          })]
        }, t))
      }), (0, n.jsxs)("p", {
        className: "font-geist text-xs 2xl:text-sm text-[#BEBEBF]",
        children: [e.participants.length, " members ", (0, n.jsx)("span", {
          className: "text-[#323234]/90",
          children: "in meeting"
        })]
      })]
    }));
  }
  function p({...e}) {
    return (0, n.jsxs)("svg", {
      width: "9",
      height: "10",
      viewBox: "0 0 9 10",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [(0, n.jsx)("path", {
        opacity: "0.4",
        d: "M8.7 4.81828C8.7 4.50797 8.67219 4.20984 8.62031 3.92328H4.5V5.61765H6.85469C6.75125 6.16265 6.44094 6.6239 5.97563 6.93422V8.03578H7.39563C8.22281 7.27203 8.7 6.15047 8.7 4.81828Z",
        fill: "#F7F7F7"
      }), (0, n.jsx)("path", {
        d: "M4.49993 9.09394C5.68118 9.09394 6.67149 8.70425 7.39524 8.03613L5.97524 6.93457C5.58556 7.19707 5.08837 7.35613 4.49962 7.35613C3.36212 7.35613 2.39556 6.58863 2.04962 5.55457L1.20056 6.20769L0.593994 6.68425C1.31399 8.11207 2.78931 9.09457 4.49962 9.09457L4.49993 9.09394Z",
        fill: "#F7F7F7"
      }), (0, n.jsx)("path", {
        opacity: "0.4",
        d: "M2.05 5.55018C1.9625 5.28768 1.91094 5.00925 1.91094 4.71893C1.91094 4.42862 1.9625 4.15018 2.05 3.88768V2.758H0.594375C0.295938 3.34675 0.125 4.01081 0.125 4.71893C0.125 5.42706 0.295938 6.09112 0.594375 6.67987H1.63563L2.05031 5.55018H2.05Z",
        fill: "#F7F7F7"
      }), (0, n.jsx)("path", {
        d: "M4.50011 2.08612C5.14448 2.08612 5.71729 2.30893 6.17448 2.73831L7.42729 1.4855C6.66761 0.777683 5.68136 0.343933 4.50011 0.343933C2.78979 0.343933 1.31417 1.32643 0.594482 2.758L2.05011 3.88768C2.39604 2.85362 3.36261 2.08612 4.50011 2.08612Z",
        fill: "#F7F7F7"
      })]
    });
  }
  function v({...e}) {
    return (0, n.jsxs)("svg", {
      width: "12",
      height: "11",
      viewBox: "0 0 12 11",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [(0, n.jsx)("g", {
        clipPath: "url(#clip0_43_1228)",
        children: (0, n.jsx)("path", {
          d: "M9.02925 4.18277H8.69807V2.96843C8.69807 2.17792 8.38404 1.41978 7.82506 0.860802C7.26609 0.301824 6.50795 -0.012207 5.71743 -0.012207C4.92692 -0.012207 4.16878 0.301824 3.6098 0.860802C3.05083 1.41978 2.7368 2.17792 2.7368 2.96843V4.18277H2.40561C2.17139 4.18277 1.94675 4.27581 1.78113 4.44144C1.61551 4.60706 1.52246 4.83169 1.52246 5.06592V9.70247C1.52246 9.93669 1.61551 10.1613 1.78113 10.3269C1.94675 10.4926 2.17139 10.5856 2.40561 10.5856H9.02925C9.26348 10.5856 9.48811 10.4926 9.65374 10.3269C9.81936 10.1613 9.91241 9.93669 9.91241 9.70247V5.06592C9.91241 4.83169 9.81936 4.60706 9.65374 4.44144C9.48811 4.27581 9.26348 4.18277 9.02925 4.18277ZM4.83428 6.83222C4.83358 6.67703 4.87379 6.52439 4.95085 6.38968C5.02792 6.25498 5.13912 6.14295 5.27326 6.0649C5.40739 5.98685 5.55973 5.94552 5.71493 5.94508C5.87012 5.94464 6.02269 5.98511 6.15727 6.0624C6.29184 6.13969 6.40368 6.25108 6.4815 6.38535C6.55933 6.51962 6.6004 6.67203 6.60058 6.82723C6.60075 6.98242 6.56003 7.13492 6.48251 7.26937C6.40499 7.40381 6.29341 7.51546 6.15901 7.59306V8.59853C6.15901 8.71564 6.11249 8.82796 6.02968 8.91077C5.94686 8.99358 5.83455 9.0401 5.71743 9.0401C5.60032 9.0401 5.488 8.99358 5.40519 8.91077C5.32238 8.82796 5.27586 8.71564 5.27586 8.59853V7.59306C5.14201 7.51609 5.03075 7.40528 4.95325 7.27174C4.87574 7.1382 4.83471 6.98662 4.83428 6.83222V6.83222ZM3.84074 2.96843C3.84074 2.4707 4.03846 1.99335 4.39041 1.64141C4.74236 1.28946 5.2197 1.09173 5.71743 1.09173C6.21517 1.09173 6.69251 1.28946 7.04446 1.64141C7.39641 1.99335 7.59413 2.4707 7.59413 2.96843V3.96198C7.59413 4.02053 7.57087 4.07669 7.52947 4.1181C7.48806 4.1595 7.4319 4.18277 7.37334 4.18277H4.06152C4.00297 4.18277 3.94681 4.1595 3.9054 4.1181C3.864 4.07669 3.84074 4.02053 3.84074 3.96198V2.96843Z",
          fill: "#687A8D"
        })
      }), (0, n.jsx)("defs", {
        children: (0, n.jsx)("clipPath", {
          id: "clip0_43_1228",
          children: (0, n.jsx)("rect", {
            width: "10.5978",
            height: "10.5978",
            fill: "white",
            transform: "translate(0.717773 0.286743)"
          })
        })
      })]
    });
  }
  e.s(["default", () => v], 95974);
  let h = {
    lessThanXSeconds: {
      one: "less than a second",
      other: "less than {{count}} seconds"
    },
    xSeconds: {
      one: "1 second",
      other: "{{count}} seconds"
    },
    halfAMinute: "half a minute",
    lessThanXMinutes: {
      one: "less than a minute",
      other: "less than {{count}} minutes"
    },
    xMinutes: {
      one: "1 minute",
      other: "{{count}} minutes"
    },
    aboutXHours: {
      one: "about 1 hour",
      other: "about {{count}} hours"
    },
    xHours: {
      one: "1 hour",
      other: "{{count}} hours"
    },
    xDays: {
      one: "1 day",
      other: "{{count}} days"
    },
    aboutXWeeks: {
      one: "about 1 week",
      other: "about {{count}} weeks"
    },
    xWeeks: {
      one: "1 week",
      other: "{{count}} weeks"
    },
    aboutXMonths: {
      one: "about 1 month",
      other: "about {{count}} months"
    },
    xMonths: {
      one: "1 month",
      other: "{{count}} months"
    },
    aboutXYears: {
      one: "about 1 year",
      other: "about {{count}} years"
    },
    xYears: {
      one: "1 year",
      other: "{{count}} years"
    },
    overXYears: {
      one: "over 1 year",
      other: "over {{count}} years"
    },
    almostXYears: {
      one: "almost 1 year",
      other: "almost {{count}} years"
    }
  };
  function g(e) {
    return (t = {}) => {
      let n = t.width ? String(t.width) : e.defaultWidth;
      return e.formats[n] || e.formats[e.defaultWidth];
    };
  }
  let x = {
    date: g({
      formats: {
        full: "EEEE, MMMM do, y",
        long: "MMMM do, y",
        medium: "MMM d, y",
        short: "MM/dd/yyyy"
      },
      defaultWidth: "full"
    }),
    time: g({
      formats: {
        full: "h:mm:ss a zzzz",
        long: "h:mm:ss a z",
        medium: "h:mm:ss a",
        short: "h:mm a"
      },
      defaultWidth: "full"
    }),
    dateTime: g({
      formats: {
        full: "{{date}} 'at' {{time}}",
        long: "{{date}} 'at' {{time}}",
        medium: "{{date}}, {{time}}",
        short: "{{date}}, {{time}}"
      },
      defaultWidth: "full"
    })
  }, y = {
    lastWeek: "'last' eeee 'at' p",
    yesterday: "'yesterday at' p",
    today: "'today at' p",
    tomorrow: "'tomorrow at' p",
    nextWeek: "eeee 'at' p",
    other: "P"
  };
  function b(e) {
    return (t, n) => {
      let r;
      if ("formatting" === (n?.context ? String(n.context) : "standalone") && e.formattingValues) {
        let t = e.defaultFormattingWidth || e.defaultWidth, i = n?.width ? String(n.width) : t;
        r = e.formattingValues[i] || e.formattingValues[t];
      } else {
        let t = e.defaultWidth, i = n?.width ? String(n.width) : e.defaultWidth;
        r = e.values[i] || e.values[t];
      }
      return r[e.argumentCallback ? e.argumentCallback(t) : t];
    };
  }
  function $(e) {
    return (t, n = {}) => {
      let r, i = n.width, a = i && e.matchPatterns[i] || e.matchPatterns[e.defaultMatchWidth], o = t.match(a);
      if (!o) return null;
      let s = o[0], l = i && e.parsePatterns[i] || e.parsePatterns[e.defaultParseWidth], u = Array.isArray(l) ? (function (e, t) {
        for (let n = 0; n < e.length; n++) if (t(e[n])) return n;
      })(l, e => e.test(s)) : (function (e, t) {
        for (let n in e) if (Object.prototype.hasOwnProperty.call(e, n) && t(e[n])) return n;
      })(l, e => e.test(s));
      return (r = e.valueCallback ? e.valueCallback(u) : u, {
        value: r = n.valueCallback ? n.valueCallback(r) : r,
        rest: t.slice(s.length)
      });
    };
  }
  let w = {
    code: "en-US",
    formatDistance: (e, t, n) => {
      let r, i = h[e];
      if ((r = "string" == typeof i ? i : 1 === t ? i.one : i.other.replace("{{count}}", t.toString()), n?.addSuffix)) if (n.comparison && n.comparison > 0) return "in " + r; else return r + " ago";
      return r;
    },
    formatLong: x,
    formatRelative: (e, t, n, r) => y[e],
    localize: {
      ordinalNumber: (e, t) => {
        let n = Number(e), r = n % 100;
        if (r > 20 || r < 10) switch (r % 10) {
          case 1:
            return n + "st";
          case 2:
            return n + "nd";
          case 3:
            return n + "rd";
        }
        return n + "th";
      },
      era: b({
        values: {
          narrow: ["B", "A"],
          abbreviated: ["BC", "AD"],
          wide: ["Before Christ", "Anno Domini"]
        },
        defaultWidth: "wide"
      }),
      quarter: b({
        values: {
          narrow: ["1", "2", "3", "4"],
          abbreviated: ["Q1", "Q2", "Q3", "Q4"],
          wide: ["1st quarter", "2nd quarter", "3rd quarter", "4th quarter"]
        },
        defaultWidth: "wide",
        argumentCallback: e => e - 1
      }),
      month: b({
        values: {
          narrow: ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"],
          abbreviated: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
          wide: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
        },
        defaultWidth: "wide"
      }),
      day: b({
        values: {
          narrow: ["S", "M", "T", "W", "T", "F", "S"],
          short: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
          abbreviated: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
          wide: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
        },
        defaultWidth: "wide"
      }),
      dayPeriod: b({
        values: {
          narrow: {
            am: "a",
            pm: "p",
            midnight: "mi",
            noon: "n",
            morning: "morning",
            afternoon: "afternoon",
            evening: "evening",
            night: "night"
          },
          abbreviated: {
            am: "AM",
            pm: "PM",
            midnight: "midnight",
            noon: "noon",
            morning: "morning",
            afternoon: "afternoon",
            evening: "evening",
            night: "night"
          },
          wide: {
            am: "a.m.",
            pm: "p.m.",
            midnight: "midnight",
            noon: "noon",
            morning: "morning",
            afternoon: "afternoon",
            evening: "evening",
            night: "night"
          }
        },
        defaultWidth: "wide",
        formattingValues: {
          narrow: {
            am: "a",
            pm: "p",
            midnight: "mi",
            noon: "n",
            morning: "in the morning",
            afternoon: "in the afternoon",
            evening: "in the evening",
            night: "at night"
          },
          abbreviated: {
            am: "AM",
            pm: "PM",
            midnight: "midnight",
            noon: "noon",
            morning: "in the morning",
            afternoon: "in the afternoon",
            evening: "in the evening",
            night: "at night"
          },
          wide: {
            am: "a.m.",
            pm: "p.m.",
            midnight: "midnight",
            noon: "noon",
            morning: "in the morning",
            afternoon: "in the afternoon",
            evening: "in the evening",
            night: "at night"
          }
        },
        defaultFormattingWidth: "wide"
      })
    },
    match: {
      ordinalNumber: (t = {
        matchPattern: /^(\d+)(th|st|nd|rd)?/i,
        parsePattern: /\d+/i,
        valueCallback: e => parseInt(e, 10)
      }, (e, n = {}) => {
        let r = e.match(t.matchPattern);
        if (!r) return null;
        let i = r[0], a = e.match(t.parsePattern);
        if (!a) return null;
        let o = t.valueCallback ? t.valueCallback(a[0]) : a[0];
        return {
          value: o = n.valueCallback ? n.valueCallback(o) : o,
          rest: e.slice(i.length)
        };
      }),
      era: $({
        matchPatterns: {
          narrow: /^(b|a)/i,
          abbreviated: /^(b\.?\s?c\.?|b\.?\s?c\.?\s?e\.?|a\.?\s?d\.?|c\.?\s?e\.?)/i,
          wide: /^(before christ|before common era|anno domini|common era)/i
        },
        defaultMatchWidth: "wide",
        parsePatterns: {
          any: [/^b/i, /^(a|c)/i]
        },
        defaultParseWidth: "any"
      }),
      quarter: $({
        matchPatterns: {
          narrow: /^[1234]/i,
          abbreviated: /^q[1234]/i,
          wide: /^[1234](th|st|nd|rd)? quarter/i
        },
        defaultMatchWidth: "wide",
        parsePatterns: {
          any: [/1/i, /2/i, /3/i, /4/i]
        },
        defaultParseWidth: "any",
        valueCallback: e => e + 1
      }),
      month: $({
        matchPatterns: {
          narrow: /^[jfmasond]/i,
          abbreviated: /^(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i,
          wide: /^(january|february|march|april|may|june|july|august|september|october|november|december)/i
        },
        defaultMatchWidth: "wide",
        parsePatterns: {
          narrow: [/^j/i, /^f/i, /^m/i, /^a/i, /^m/i, /^j/i, /^j/i, /^a/i, /^s/i, /^o/i, /^n/i, /^d/i],
          any: [/^ja/i, /^f/i, /^mar/i, /^ap/i, /^may/i, /^jun/i, /^jul/i, /^au/i, /^s/i, /^o/i, /^n/i, /^d/i]
        },
        defaultParseWidth: "any"
      }),
      day: $({
        matchPatterns: {
          narrow: /^[smtwf]/i,
          short: /^(su|mo|tu|we|th|fr|sa)/i,
          abbreviated: /^(sun|mon|tue|wed|thu|fri|sat)/i,
          wide: /^(sunday|monday|tuesday|wednesday|thursday|friday|saturday)/i
        },
        defaultMatchWidth: "wide",
        parsePatterns: {
          narrow: [/^s/i, /^m/i, /^t/i, /^w/i, /^t/i, /^f/i, /^s/i],
          any: [/^su/i, /^m/i, /^tu/i, /^w/i, /^th/i, /^f/i, /^sa/i]
        },
        defaultParseWidth: "any"
      }),
      dayPeriod: $({
        matchPatterns: {
          narrow: /^(a|p|mi|n|(in the|at) (morning|afternoon|evening|night))/i,
          any: /^([ap]\.?\s?m\.?|midnight|noon|(in the|at) (morning|afternoon|evening|night))/i
        },
        defaultMatchWidth: "any",
        parsePatterns: {
          any: {
            am: /^a/i,
            pm: /^p/i,
            midnight: /^mi/i,
            noon: /^no/i,
            morning: /morning/i,
            afternoon: /afternoon/i,
            evening: /evening/i,
            night: /night/i
          }
        },
        defaultParseWidth: "any"
      })
    },
    options: {
      weekStartsOn: 0,
      firstWeekContainsDate: 1
    }
  }, _ = {}, C = Symbol.for("constructDateFrom");
  function k(e, t) {
    return "function" == typeof e ? e(t) : e && "object" == typeof e && (C in e) ? e[C](t) : e instanceof Date ? new e.constructor(t) : new Date(t);
  }
  function S(e, t) {
    return k(t || e, e);
  }
  function j(e) {
    let t = S(e), n = new Date(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate(), t.getHours(), t.getMinutes(), t.getSeconds(), t.getMilliseconds()));
    return (n.setUTCFullYear(t.getFullYear()), e - n);
  }
  function I(e, t) {
    let n = S(e, t?.in);
    return (n.setHours(0, 0, 0, 0), n);
  }
  function z(e, t) {
    let n = (((t?.weekStartsOn ?? t?.locale?.options?.weekStartsOn) ?? _.weekStartsOn) ?? _.locale?.options?.weekStartsOn) ?? 0, r = S(e, t?.in), i = r.getDay();
    return (r.setDate(r.getDate() - (7 * (i < n) + i - n)), r.setHours(0, 0, 0, 0), r);
  }
  function N(e, t) {
    return z(e, {
      ...t,
      weekStartsOn: 1
    });
  }
  function Z(e, t) {
    let n = S(e, t?.in), r = n.getFullYear(), i = k(n, 0);
    (i.setFullYear(r + 1, 0, 4), i.setHours(0, 0, 0, 0));
    let a = N(i), o = k(n, 0);
    (o.setFullYear(r, 0, 4), o.setHours(0, 0, 0, 0));
    let s = N(o);
    return n.getTime() >= a.getTime() ? r + 1 : n.getTime() >= s.getTime() ? r : r - 1;
  }
  function D(e, t) {
    let n = S(e, t?.in), r = n.getFullYear(), i = (((t?.firstWeekContainsDate ?? t?.locale?.options?.firstWeekContainsDate) ?? _.firstWeekContainsDate) ?? _.locale?.options?.firstWeekContainsDate) ?? 1, a = k(t?.in || e, 0);
    (a.setFullYear(r + 1, 0, i), a.setHours(0, 0, 0, 0));
    let o = z(a, t), s = k(t?.in || e, 0);
    (s.setFullYear(r, 0, i), s.setHours(0, 0, 0, 0));
    let l = z(s, t);
    return +n >= +o ? r + 1 : +n >= +l ? r : r - 1;
  }
  function E(e, t) {
    let n = Math.abs(e).toString().padStart(t, "0");
    return (e < 0 ? "-" : "") + n;
  }
  let O = {
    y(e, t) {
      let n = e.getFullYear(), r = n > 0 ? n : 1 - n;
      return E("yy" === t ? r % 100 : r, t.length);
    },
    M(e, t) {
      let n = e.getMonth();
      return "M" === t ? String(n + 1) : E(n + 1, 2);
    },
    d: (e, t) => E(e.getDate(), t.length),
    a(e, t) {
      let n = e.getHours() / 12 >= 1 ? "pm" : "am";
      switch (t) {
        case "a":
        case "aa":
          return n.toUpperCase();
        case "aaa":
          return n;
        case "aaaaa":
          return n[0];
        default:
          return "am" === n ? "a.m." : "p.m.";
      }
    },
    h: (e, t) => E(e.getHours() % 12 || 12, t.length),
    H: (e, t) => E(e.getHours(), t.length),
    m: (e, t) => E(e.getMinutes(), t.length),
    s: (e, t) => E(e.getSeconds(), t.length),
    S(e, t) {
      let n = t.length;
      return E(Math.trunc(e.getMilliseconds() * Math.pow(10, n - 3)), t.length);
    }
  }, U = {
    G: function (e, t, n) {
      let r = +(e.getFullYear() > 0);
      switch (t) {
        case "G":
        case "GG":
        case "GGG":
          return n.era(r, {
            width: "abbreviated"
          });
        case "GGGGG":
          return n.era(r, {
            width: "narrow"
          });
        default:
          return n.era(r, {
            width: "wide"
          });
      }
    },
    y: function (e, t, n) {
      if ("yo" === t) {
        let t = e.getFullYear();
        return n.ordinalNumber(t > 0 ? t : 1 - t, {
          unit: "year"
        });
      }
      return O.y(e, t);
    },
    Y: function (e, t, n, r) {
      let i = D(e, r), a = i > 0 ? i : 1 - i;
      return "YY" === t ? E(a % 100, 2) : "Yo" === t ? n.ordinalNumber(a, {
        unit: "year"
      }) : E(a, t.length);
    },
    R: function (e, t) {
      return E(Z(e), t.length);
    },
    u: function (e, t) {
      return E(e.getFullYear(), t.length);
    },
    Q: function (e, t, n) {
      let r = Math.ceil((e.getMonth() + 1) / 3);
      switch (t) {
        case "Q":
          return String(r);
        case "QQ":
          return E(r, 2);
        case "Qo":
          return n.ordinalNumber(r, {
            unit: "quarter"
          });
        case "QQQ":
          return n.quarter(r, {
            width: "abbreviated",
            context: "formatting"
          });
        case "QQQQQ":
          return n.quarter(r, {
            width: "narrow",
            context: "formatting"
          });
        default:
          return n.quarter(r, {
            width: "wide",
            context: "formatting"
          });
      }
    },
    q: function (e, t, n) {
      let r = Math.ceil((e.getMonth() + 1) / 3);
      switch (t) {
        case "q":
          return String(r);
        case "qq":
          return E(r, 2);
        case "qo":
          return n.ordinalNumber(r, {
            unit: "quarter"
          });
        case "qqq":
          return n.quarter(r, {
            width: "abbreviated",
            context: "standalone"
          });
        case "qqqqq":
          return n.quarter(r, {
            width: "narrow",
            context: "standalone"
          });
        default:
          return n.quarter(r, {
            width: "wide",
            context: "standalone"
          });
      }
    },
    M: function (e, t, n) {
      let r = e.getMonth();
      switch (t) {
        case "M":
        case "MM":
          return O.M(e, t);
        case "Mo":
          return n.ordinalNumber(r + 1, {
            unit: "month"
          });
        case "MMM":
          return n.month(r, {
            width: "abbreviated",
            context: "formatting"
          });
        case "MMMMM":
          return n.month(r, {
            width: "narrow",
            context: "formatting"
          });
        default:
          return n.month(r, {
            width: "wide",
            context: "formatting"
          });
      }
    },
    L: function (e, t, n) {
      let r = e.getMonth();
      switch (t) {
        case "L":
          return String(r + 1);
        case "LL":
          return E(r + 1, 2);
        case "Lo":
          return n.ordinalNumber(r + 1, {
            unit: "month"
          });
        case "LLL":
          return n.month(r, {
            width: "abbreviated",
            context: "standalone"
          });
        case "LLLLL":
          return n.month(r, {
            width: "narrow",
            context: "standalone"
          });
        default:
          return n.month(r, {
            width: "wide",
            context: "standalone"
          });
      }
    },
    w: function (e, t, n, r) {
      let i, a, o, s, l = Math.round((z(i = S(e, r?.in), r) - (a = (((r?.firstWeekContainsDate ?? r?.locale?.options?.firstWeekContainsDate) ?? _.firstWeekContainsDate) ?? _.locale?.options?.firstWeekContainsDate) ?? 1, o = D(i, r), (s = k(r?.in || i, 0)).setFullYear(o, 0, a), s.setHours(0, 0, 0, 0), z(s, r))) / 604800000) + 1;
      return "wo" === t ? n.ordinalNumber(l, {
        unit: "week"
      }) : E(l, t.length);
    },
    I: function (e, t, n) {
      let r, i, a, o = Math.round((N(r = S(e, void 0)) - (i = Z(r, void 0), (a = k(r, 0)).setFullYear(i, 0, 4), a.setHours(0, 0, 0, 0), N(a))) / 604800000) + 1;
      return "Io" === t ? n.ordinalNumber(o, {
        unit: "week"
      }) : E(o, t.length);
    },
    d: function (e, t, n) {
      return "do" === t ? n.ordinalNumber(e.getDate(), {
        unit: "date"
      }) : O.d(e, t);
    },
    D: function (e, t, n) {
      let r, i, a = (function (e, t, n) {
        let [r, i] = (function (e, ...t) {
          let n = k.bind(null, e || t.find(e => "object" == typeof e));
          return t.map(n);
        })(void 0, e, t), a = I(r), o = I(i);
        return Math.round((a - j(a) - (o - j(o))) / 86400000);
      })(r = S(e, void 0), ((i = S(r, void 0)).setFullYear(i.getFullYear(), 0, 1), i.setHours(0, 0, 0, 0), i)) + 1;
      return "Do" === t ? n.ordinalNumber(a, {
        unit: "dayOfYear"
      }) : E(a, t.length);
    },
    E: function (e, t, n) {
      let r = e.getDay();
      switch (t) {
        case "E":
        case "EE":
        case "EEE":
          return n.day(r, {
            width: "abbreviated",
            context: "formatting"
          });
        case "EEEEE":
          return n.day(r, {
            width: "narrow",
            context: "formatting"
          });
        case "EEEEEE":
          return n.day(r, {
            width: "short",
            context: "formatting"
          });
        default:
          return n.day(r, {
            width: "wide",
            context: "formatting"
          });
      }
    },
    e: function (e, t, n, r) {
      let i = e.getDay(), a = (i - r.weekStartsOn + 8) % 7 || 7;
      switch (t) {
        case "e":
          return String(a);
        case "ee":
          return E(a, 2);
        case "eo":
          return n.ordinalNumber(a, {
            unit: "day"
          });
        case "eee":
          return n.day(i, {
            width: "abbreviated",
            context: "formatting"
          });
        case "eeeee":
          return n.day(i, {
            width: "narrow",
            context: "formatting"
          });
        case "eeeeee":
          return n.day(i, {
            width: "short",
            context: "formatting"
          });
        default:
          return n.day(i, {
            width: "wide",
            context: "formatting"
          });
      }
    },
    c: function (e, t, n, r) {
      let i = e.getDay(), a = (i - r.weekStartsOn + 8) % 7 || 7;
      switch (t) {
        case "c":
          return String(a);
        case "cc":
          return E(a, t.length);
        case "co":
          return n.ordinalNumber(a, {
            unit: "day"
          });
        case "ccc":
          return n.day(i, {
            width: "abbreviated",
            context: "standalone"
          });
        case "ccccc":
          return n.day(i, {
            width: "narrow",
            context: "standalone"
          });
        case "cccccc":
          return n.day(i, {
            width: "short",
            context: "standalone"
          });
        default:
          return n.day(i, {
            width: "wide",
            context: "standalone"
          });
      }
    },
    i: function (e, t, n) {
      let r = e.getDay(), i = 0 === r ? 7 : r;
      switch (t) {
        case "i":
          return String(i);
        case "ii":
          return E(i, t.length);
        case "io":
          return n.ordinalNumber(i, {
            unit: "day"
          });
        case "iii":
          return n.day(r, {
            width: "abbreviated",
            context: "formatting"
          });
        case "iiiii":
          return n.day(r, {
            width: "narrow",
            context: "formatting"
          });
        case "iiiiii":
          return n.day(r, {
            width: "short",
            context: "formatting"
          });
        default:
          return n.day(r, {
            width: "wide",
            context: "formatting"
          });
      }
    },
    a: function (e, t, n) {
      let r = e.getHours() / 12 >= 1 ? "pm" : "am";
      switch (t) {
        case "a":
        case "aa":
          return n.dayPeriod(r, {
            width: "abbreviated",
            context: "formatting"
          });
        case "aaa":
          return n.dayPeriod(r, {
            width: "abbreviated",
            context: "formatting"
          }).toLowerCase();
        case "aaaaa":
          return n.dayPeriod(r, {
            width: "narrow",
            context: "formatting"
          });
        default:
          return n.dayPeriod(r, {
            width: "wide",
            context: "formatting"
          });
      }
    },
    b: function (e, t, n) {
      let r, i = e.getHours();
      switch ((r = 12 === i ? "noon" : 0 === i ? "midnight" : i / 12 >= 1 ? "pm" : "am", t)) {
        case "b":
        case "bb":
          return n.dayPeriod(r, {
            width: "abbreviated",
            context: "formatting"
          });
        case "bbb":
          return n.dayPeriod(r, {
            width: "abbreviated",
            context: "formatting"
          }).toLowerCase();
        case "bbbbb":
          return n.dayPeriod(r, {
            width: "narrow",
            context: "formatting"
          });
        default:
          return n.dayPeriod(r, {
            width: "wide",
            context: "formatting"
          });
      }
    },
    B: function (e, t, n) {
      let r, i = e.getHours();
      switch ((r = i >= 17 ? "evening" : i >= 12 ? "afternoon" : i >= 4 ? "morning" : "night", t)) {
        case "B":
        case "BB":
        case "BBB":
          return n.dayPeriod(r, {
            width: "abbreviated",
            context: "formatting"
          });
        case "BBBBB":
          return n.dayPeriod(r, {
            width: "narrow",
            context: "formatting"
          });
        default:
          return n.dayPeriod(r, {
            width: "wide",
            context: "formatting"
          });
      }
    },
    h: function (e, t, n) {
      if ("ho" === t) {
        let t = e.getHours() % 12;
        return (0 === t && (t = 12), n.ordinalNumber(t, {
          unit: "hour"
        }));
      }
      return O.h(e, t);
    },
    H: function (e, t, n) {
      return "Ho" === t ? n.ordinalNumber(e.getHours(), {
        unit: "hour"
      }) : O.H(e, t);
    },
    K: function (e, t, n) {
      let r = e.getHours() % 12;
      return "Ko" === t ? n.ordinalNumber(r, {
        unit: "hour"
      }) : E(r, t.length);
    },
    k: function (e, t, n) {
      let r = e.getHours();
      return (0 === r && (r = 24), "ko" === t) ? n.ordinalNumber(r, {
        unit: "hour"
      }) : E(r, t.length);
    },
    m: function (e, t, n) {
      return "mo" === t ? n.ordinalNumber(e.getMinutes(), {
        unit: "minute"
      }) : O.m(e, t);
    },
    s: function (e, t, n) {
      return "so" === t ? n.ordinalNumber(e.getSeconds(), {
        unit: "second"
      }) : O.s(e, t);
    },
    S: function (e, t) {
      return O.S(e, t);
    },
    X: function (e, t, n) {
      let r = e.getTimezoneOffset();
      if (0 === r) return "Z";
      switch (t) {
        case "X":
          return A(r);
        case "XXXX":
        case "XX":
          return M(r);
        default:
          return M(r, ":");
      }
    },
    x: function (e, t, n) {
      let r = e.getTimezoneOffset();
      switch (t) {
        case "x":
          return A(r);
        case "xxxx":
        case "xx":
          return M(r);
        default:
          return M(r, ":");
      }
    },
    O: function (e, t, n) {
      let r = e.getTimezoneOffset();
      switch (t) {
        case "O":
        case "OO":
        case "OOO":
          return "GMT" + P(r, ":");
        default:
          return "GMT" + M(r, ":");
      }
    },
    z: function (e, t, n) {
      let r = e.getTimezoneOffset();
      switch (t) {
        case "z":
        case "zz":
        case "zzz":
          return "GMT" + P(r, ":");
        default:
          return "GMT" + M(r, ":");
      }
    },
    t: function (e, t, n) {
      return E(Math.trunc(e / 1000), t.length);
    },
    T: function (e, t, n) {
      return E(+e, t.length);
    }
  };
  function P(e, t = "") {
    let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.trunc(r / 60), a = r % 60;
    return 0 === a ? n + String(i) : n + String(i) + t + E(a, 2);
  }
  function A(e, t) {
    return e % 60 == 0 ? (e > 0 ? "-" : "+") + E(Math.abs(e) / 60, 2) : M(e, t);
  }
  function M(e, t = "") {
    let n = Math.abs(e);
    return (e > 0 ? "-" : "+") + E(Math.trunc(n / 60), 2) + t + E(n % 60, 2);
  }
  let T = (e, t) => {
    switch (e) {
      case "P":
        return t.date({
          width: "short"
        });
      case "PP":
        return t.date({
          width: "medium"
        });
      case "PPP":
        return t.date({
          width: "long"
        });
      default:
        return t.date({
          width: "full"
        });
    }
  }, L = (e, t) => {
    switch (e) {
      case "p":
        return t.time({
          width: "short"
        });
      case "pp":
        return t.time({
          width: "medium"
        });
      case "ppp":
        return t.time({
          width: "long"
        });
      default:
        return t.time({
          width: "full"
        });
    }
  }, F = {
    p: L,
    P: (e, t) => {
      let n, r = e.match(/(P+)(p+)?/) || [], i = r[1], a = r[2];
      if (!a) return T(e, t);
      switch (i) {
        case "P":
          n = t.dateTime({
            width: "short"
          });
          break;
        case "PP":
          n = t.dateTime({
            width: "medium"
          });
          break;
        case "PPP":
          n = t.dateTime({
            width: "long"
          });
          break;
        default:
          n = t.dateTime({
            width: "full"
          });
      }
      return n.replace("{{date}}", T(i, t)).replace("{{time}}", L(a, t));
    }
  }, R = /^D+$/, V = /^Y+$/, B = ["D", "DD", "YY", "YYYY"], H = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g, J = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g, W = /^'([^]*?)'?$/, G = /''/g, K = /[a-zA-Z]/;
  function q(e, t, n) {
    let r = (n?.locale ?? _.locale) ?? w, i = (((n?.firstWeekContainsDate ?? n?.locale?.options?.firstWeekContainsDate) ?? _.firstWeekContainsDate) ?? _.locale?.options?.firstWeekContainsDate) ?? 1, a = (((n?.weekStartsOn ?? n?.locale?.options?.weekStartsOn) ?? _.weekStartsOn) ?? _.locale?.options?.weekStartsOn) ?? 0, o = S(e, n?.in);
    if (!(o instanceof Date || "object" == typeof o && "[object Date]" === Object.prototype.toString.call(o)) && "number" != typeof o || isNaN(+S(o))) throw RangeError("Invalid time value");
    let s = t.match(J).map(e => {
      let t = e[0];
      return "p" === t || "P" === t ? (0, F[t])(e, r.formatLong) : e;
    }).join("").match(H).map(e => {
      if ("''" === e) return {
        isToken: !1,
        value: "'"
      };
      let t = e[0];
      if ("'" === t) {
        var n;
        let t;
        return {
          isToken: !1,
          value: (t = (n = e).match(W)) ? t[1].replace(G, "'") : n
        };
      }
      if (U[t]) return {
        isToken: !0,
        value: e
      };
      if (t.match(K)) throw RangeError("Format string contains an unescaped latin alphabet character `" + t + "`");
      return {
        isToken: !1,
        value: e
      };
    });
    r.localize.preprocessor && (s = r.localize.preprocessor(o, s));
    let l = {
      firstWeekContainsDate: i,
      weekStartsOn: a,
      locale: r
    };
    return s.map(i => {
      if (!i.isToken) return i.value;
      let a = i.value;
      return ((!n?.useAdditionalWeekYearTokens && V.test(a) || !n?.useAdditionalDayOfYearTokens && R.test(a)) && (function (e, t, n) {
        var r, i, a;
        let o, s = (r = e, i = t, a = n, o = "Y" === r[0] ? "years" : "days of the month", `Use \`${r.toLowerCase()}\` instead of \`${r}\` (in \`${i}\`) for formatting ${o} to the input \`${a}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`);
        if ((console.warn(s), B.includes(e))) throw RangeError(s);
      })(a, t, String(e)), (0, U[a[0]])(o, a, r.localize, l));
    }).join("");
  }
  function X(e, t, n) {
    var r, i, a, o, s;
    let l, u, d = Object.assign({}, _), c = (r = e, i = n.timeZone, a = n.locale ?? d.locale, new Intl.DateTimeFormat(a ? [a.code, "en-US"] : void 0, {
      timeZone: i,
      timeZoneName: r
    }));
    return ("formatToParts" in c) ? (function (e, t) {
      let n = e.formatToParts(t);
      for (let e = n.length - 1; e >= 0; --e) if ("timeZoneName" === n[e].type) return n[e].value;
    })(c, t) : (o = c, s = t, l = o.format(s).replace(/\u200E/g, ""), (u = (/ [\w-+ ]+$/).exec(l)) ? u[0].substr(1) : "");
  }
  let Y = {
    year: 0,
    month: 1,
    day: 2,
    hour: 3,
    minute: 4,
    second: 5
  }, Q = {}, ee = new Intl.DateTimeFormat("en-US", {
    hourCycle: "h23",
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).format(new Date("2014-06-25T04:00:00.123Z")), et = "06/25/2014, 00:00:00" === ee || "‎06‎/‎25‎/‎2014‎ ‎00‎:‎00‎:‎00" === ee;
  function en(e, t, n, r, i, a, o) {
    let s = new Date(0);
    return (s.setUTCFullYear(e, t, n), s.setUTCHours(r, i, a, o), s);
  }
  let er = /^(Z)$/, ei = /^([+-]\d{2})$/, ea = /^([+-])(\d{2}):?(\d{2})$/;
  function eo(e, t, n) {
    let r, i;
    if (!e) return 0;
    let a = er.exec(e);
    if (a) return 0;
    if (a = ei.exec(e)) return el(r = parseInt(a[1], 10)) ? -(3600000 * r) : NaN;
    if (a = ea.exec(e)) {
      r = parseInt(a[2], 10);
      let e = parseInt(a[3], 10);
      return el(r, e) ? (i = 3600000 * Math.abs(r) + 60000 * e, "+" === a[1] ? -i : i) : NaN;
    }
    if ((function (e) {
      if (eu[e]) return !0;
      try {
        return (new Intl.DateTimeFormat(void 0, {
          timeZone: e
        }), eu[e] = !0, !0);
      } catch (e) {
        return !1;
      }
    })(e)) {
      var o;
      t = new Date(t || Date.now());
      let r = es(n ? t : en((o = t).getFullYear(), o.getMonth(), o.getDate(), o.getHours(), o.getMinutes(), o.getSeconds(), o.getMilliseconds()), e);
      return -(n ? r : (function (e, t, n) {
        let r = e.getTime() - t, i = es(new Date(r), n);
        if (t === i) return t;
        let a = es(new Date(r -= i - t), n);
        return i === a ? i : Math.max(i, a);
      })(t, r, e));
    }
    return NaN;
  }
  function es(e, t) {
    var n, r, i;
    let a, o, s, l = (Q[n = t] || (Q[n] = et ? new Intl.DateTimeFormat("en-US", {
      hourCycle: "h23",
      timeZone: n,
      year: "numeric",
      month: "numeric",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    }) : new Intl.DateTimeFormat("en-US", {
      hour12: !1,
      timeZone: n,
      year: "numeric",
      month: "numeric",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    })), ("formatToParts" in (s = Q[n])) ? (function (e, t) {
      try {
        let n = e.formatToParts(t), r = [];
        for (let e = 0; e < n.length; e++) {
          let t = Y[n[e].type];
          void 0 !== t && (r[t] = parseInt(n[e].value, 10));
        }
        return r;
      } catch (e) {
        if (e instanceof RangeError) return [NaN];
        throw e;
      }
    })(s, e) : (r = s, i = e, a = r.format(i), [parseInt((o = (/(\d+)\/(\d+)\/(\d+),? (\d+):(\d+):(\d+)/).exec(a))[3], 10), parseInt(o[1], 10), parseInt(o[2], 10), parseInt(o[4], 10), parseInt(o[5], 10), parseInt(o[6], 10)])), u = en(l[0], l[1] - 1, l[2], l[3] % 24, l[4], l[5], 0).getTime(), d = e.getTime(), c = d % 1000;
    return u - (d -= c >= 0 ? c : 1000 + c);
  }
  function el(e, t) {
    return -23 <= e && e <= 23 && (null == t || 0 <= t && t <= 59);
  }
  let eu = {}, ed = {
    X: function (e, t, n) {
      let r = ec(n.timeZone, e);
      if (0 === r) return "Z";
      switch (t) {
        case "X":
          return ep(r);
        case "XXXX":
        case "XX":
          return em(r);
        default:
          return em(r, ":");
      }
    },
    x: function (e, t, n) {
      let r = ec(n.timeZone, e);
      switch (t) {
        case "x":
          return ep(r);
        case "xxxx":
        case "xx":
          return em(r);
        default:
          return em(r, ":");
      }
    },
    O: function (e, t, n) {
      let r = ec(n.timeZone, e);
      switch (t) {
        case "O":
        case "OO":
        case "OOO":
          return "GMT" + (function (e, t = "") {
            let n = e > 0 ? "-" : "+", r = Math.abs(e), i = Math.floor(r / 60), a = r % 60;
            return 0 === a ? n + String(i) : n + String(i) + t + ef(a, 2);
          })(r, ":");
        default:
          return "GMT" + em(r, ":");
      }
    },
    z: function (e, t, n) {
      switch (t) {
        case "z":
        case "zz":
        case "zzz":
          return X("short", e, n);
        default:
          return X("long", e, n);
      }
    }
  };
  function ec(e, t) {
    let n = e ? eo(e, t, !0) / 60000 : t?.getTimezoneOffset() ?? 0;
    if (Number.isNaN(n)) throw RangeError("Invalid time zone specified: " + e);
    return n;
  }
  function ef(e, t) {
    let n = Math.abs(e).toString();
    for (; n.length < t; ) n = "0" + n;
    return (e < 0 ? "-" : "") + n;
  }
  function em(e, t = "") {
    let n = Math.abs(e);
    return (e > 0 ? "-" : "+") + ef(Math.floor(n / 60), 2) + t + ef(Math.floor(n % 60), 2);
  }
  function ep(e, t) {
    return e % 60 == 0 ? (e > 0 ? "-" : "+") + ef(Math.abs(e) / 60, 2) : em(e, t);
  }
  function ev(e) {
    let t = new Date(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate(), e.getHours(), e.getMinutes(), e.getSeconds(), e.getMilliseconds()));
    return (t.setUTCFullYear(e.getFullYear()), e - t);
  }
  let eh = /^([0-9W+-]+)(T| )(.*)/, eg = /^([0-9W+-]+)(.*)/, ex = /^(\d{2})$/, ey = [/^([+-]\d{2})$/, /^([+-]\d{3})$/, /^([+-]\d{4})$/], eb = /^(\d{4})/, e$ = [/^([+-]\d{4})/, /^([+-]\d{5})/, /^([+-]\d{6})/], ew = /^-(\d{2})$/, e_ = /^-?(\d{3})$/, eC = /^-?(\d{2})-?(\d{2})$/, ek = /^-?W(\d{2})$/, eS = /^-?W(\d{2})-?(\d{1})$/, ej = /^(\d{2}([.,]\d*)?)$/, eI = /^(\d{2}):?(\d{2}([.,]\d*)?)$/, ez = /^(\d{2}):?(\d{2}):?(\d{2}([.,]\d*)?)$/, eN = /(Z|[+-]\d{2}(?::?\d{2})?| UTC| [a-zA-Z]+\/[a-zA-Z_]+(?:\/[a-zA-Z_]+)?)$/;
  function eZ(e, t = {}) {
    if (arguments.length < 1) throw TypeError("1 argument required, but only " + arguments.length + " present");
    if (null === e) return new Date(NaN);
    let n = null == t.additionalDigits ? 2 : Number(t.additionalDigits);
    if (2 !== n && 1 !== n && 0 !== n) throw RangeError("additionalDigits must be 0, 1 or 2");
    if (e instanceof Date || "object" == typeof e && "[object Date]" === Object.prototype.toString.call(e)) return new Date(e.getTime());
    if ("number" == typeof e || "[object Number]" === Object.prototype.toString.call(e)) return new Date(e);
    if ("[object String]" !== Object.prototype.toString.call(e)) return new Date(NaN);
    let r = (function (e) {
      let t, n = {}, r = eh.exec(e);
      if ((r ? (n.date = r[1], t = r[3]) : (r = eg.exec(e)) ? (n.date = r[1], t = r[2]) : (n.date = null, t = e), t)) {
        let e = eN.exec(t);
        e ? (n.time = t.replace(e[1], ""), n.timeZone = e[1].trim()) : n.time = t;
      }
      return n;
    })(e), {year: i, restDateString: a} = (function (e, t) {
      if (e) {
        let n = ey[t], r = e$[t], i = eb.exec(e) || r.exec(e);
        if (i) {
          let t = i[1];
          return {
            year: parseInt(t, 10),
            restDateString: e.slice(t.length)
          };
        }
        if (i = ex.exec(e) || n.exec(e)) {
          let t = i[1];
          return {
            year: 100 * parseInt(t, 10),
            restDateString: e.slice(t.length)
          };
        }
      }
      return {
        year: null
      };
    })(r.date, n), o = (function (e, t) {
      let n, r, i;
      if (null === t) return null;
      if (!e || !e.length) return ((n = new Date(0)).setUTCFullYear(t), n);
      let a = ew.exec(e);
      if (a) return (n = new Date(0), eP(t, r = parseInt(a[1], 10) - 1)) ? (n.setUTCFullYear(t, r), n) : new Date(NaN);
      if (a = e_.exec(e)) {
        n = new Date(0);
        let e = parseInt(a[1], 10);
        return !(function (e, t) {
          if (t < 1) return !1;
          let n = eU(e);
          return (!n || !(t > 366)) && (!!n || !(t > 365));
        })(t, e) ? new Date(NaN) : (n.setUTCFullYear(t, 0, e), n);
      }
      if (a = eC.exec(e)) {
        (n = new Date(0), r = parseInt(a[1], 10) - 1);
        let e = parseInt(a[2], 10);
        return eP(t, r, e) ? (n.setUTCFullYear(t, r, e), n) : new Date(NaN);
      }
      if (a = ek.exec(e)) return eA(i = parseInt(a[1], 10) - 1) ? eD(t, i) : new Date(NaN);
      if (a = eS.exec(e)) {
        i = parseInt(a[1], 10) - 1;
        let e = parseInt(a[2], 10) - 1;
        return eA(i, e) ? eD(t, i, e) : new Date(NaN);
      }
      return null;
    })(a, i);
    if (null === o || isNaN(o.getTime()) || !o) return new Date(NaN);
    {
      let e, n = o.getTime(), i = 0;
      if (r.time && (null === (i = (function (e) {
        let t, n, r = ej.exec(e);
        if (r) return eM(t = parseFloat(r[1].replace(",", "."))) ? t % 24 * 3600000 : NaN;
        if (r = eI.exec(e)) return eM(t = parseInt(r[1], 10), n = parseFloat(r[2].replace(",", "."))) ? t % 24 * 3600000 + 60000 * n : NaN;
        if (r = ez.exec(e)) {
          (t = parseInt(r[1], 10), n = parseInt(r[2], 10));
          let e = parseFloat(r[3].replace(",", "."));
          return eM(t, n, e) ? t % 24 * 3600000 + 60000 * n + 1000 * e : NaN;
        }
        return null;
      })(r.time)) || isNaN(i))) return new Date(NaN);
      if (r.timeZone || t.timeZone) {
        if (isNaN(e = eo(r.timeZone || t.timeZone, new Date(n + i)))) return new Date(NaN);
      } else (e = ev(new Date(n + i)), e = ev(new Date(n + i + e)));
      return new Date(n + i + e);
    }
  }
  function eD(e, t, n) {
    (t = t || 0, n = n || 0);
    let r = new Date(0);
    r.setUTCFullYear(e, 0, 4);
    let i = 7 * t + n + 1 - (r.getUTCDay() || 7);
    return (r.setUTCDate(r.getUTCDate() + i), r);
  }
  let eE = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], eO = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  function eU(e) {
    return e % 400 == 0 || e % 4 == 0 && e % 100 != 0;
  }
  function eP(e, t, n) {
    if (t < 0 || t > 11) return !1;
    if (null != n) {
      if (n < 1) return !1;
      let r = eU(e);
      if (r && n > eO[t] || !r && n > eE[t]) return !1;
    }
    return !0;
  }
  function eA(e, t) {
    return !(e < 0) && !(e > 52) && (null == t || !(t < 0) && !(t > 6));
  }
  function eM(e, t, n) {
    return !(e < 0) && !(e >= 25) && (null == t || !(t < 0) && !(t >= 60)) && (null == n || !(n < 0) && !(n >= 60));
  }
  let eT = /([xXOz]+)|''|'(''|[^'])+('|$)/g;
  function eL({data: e}) {
    var t, i, a, o;
    let s, l, u;
    return (0, n.jsxs)("div", {
      className: "w-full h-96 bg-[#141414] flex flex-col gap-y-4 items-center py-4 md:py-6",
      children: [(0, n.jsxs)("div", {
        className: "flex items-center gap-x-4",
        children: [(0, n.jsxs)("div", {
          className: "flex items-center px-3 h-7 gap-x-2 border border-[#272530] rounded-md",
          children: [(0, n.jsx)(p, {}), (0, n.jsx)("p", {
            className: "font-geist font-semibold text-xs text-[#687A8D]",
            children: "pixel******man"
          })]
        }), (0, n.jsxs)("div", {
          className: "flex items-center px-3 h-7 gap-x-2 border border-[#272530] rounded-md",
          children: [(0, n.jsx)(v, {}), (0, n.jsx)("p", {
            className: "font-geist font-semibold text-xs text-[#687A8D]",
            children: "Locked"
          })]
        })]
      }), (0, n.jsx)("p", {
        className: "font-geist text-2xl md:text-4xl text-white",
        children: "Meeting is scheduled"
      }), (0, n.jsxs)("div", {
        className: "flex items-center gap-x-4",
        children: [(0, n.jsx)("div", {
          className: "h-7 px-5 rounded-full bg-transparent border border-[#2F3444] flex items-center justify-center",
          children: (0, n.jsx)("p", {
            className: "text-[#8B93A9] font-geist font-medium text-xs",
            children: (t = e.date, i = e.timezone, a = {
              ...a,
              timeZone: i,
              originalDate: t
            }, (function (e, t, n = {}) {
              let r = (t = String(t)).match(eT);
              if (r) {
                let i = eZ(n.originalDate || e, n);
                t = r.reduce(function (e, t) {
                  if ("'" === t[0]) return e;
                  let r = e.indexOf(t), a = "'" === e[r - 1], o = e.replace(t, "'" + ed[t[0]](i, t, n) + "'");
                  return a ? o.substring(0, r - 1) + o.substring(r + 1) : o;
                }, t);
              }
              return q(e, t, n);
            })((s = eo(i, o = eZ(o = t, {
              timeZone: a.timeZone
            }), !0), l = new Date(o.getTime() - s), (u = new Date(0)).setFullYear(l.getUTCFullYear(), l.getUTCMonth(), l.getUTCDate()), u.setHours(l.getUTCHours(), l.getUTCMinutes(), l.getUTCSeconds(), l.getUTCMilliseconds()), u), "dd/MM HH:mm (zzz)", a))
          })
        }), (0, n.jsx)("div", {
          className: "h-7 px-5 rounded-full bg-transparent border border-[#2F3444] flex items-center justify-center",
          children: (0, n.jsxs)("p", {
            className: "text-[#8B93A9] font-geist font-medium text-xs",
            children: ["~", e.duration, " minutes"]
          })
        })]
      }), (0, n.jsxs)("div", {
        className: "px-4 w-full max-w-3xl flex items-center justify-around",
        children: [(0, n.jsxs)("div", {
          className: "flex flex-col items-start gap-y-3",
          children: [(0, n.jsx)(r.default, {
            src: "scheduled/wallet.png",
            alt: "",
            width: 24,
            height: 24
          }), (0, n.jsx)("p", {
            className: "font-geist text-[10px] md:text-sm text-white",
            children: "Web3-Enabled"
          }), (0, n.jsx)("p", {
            className: "text-[8px] md:text-xs text-[#848484] max-w-48",
            children: "Sign in with Web3 wallets like MetaMask or Phantom. Use NFTs as avatars and DIDs (.eth etc)."
          })]
        }), (0, n.jsxs)("div", {
          className: "flex flex-col items-start gap-y-3",
          children: [(0, n.jsx)(r.default, {
            src: "scheduled/shapes.png",
            alt: "",
            width: 24,
            height: 24
          }), (0, n.jsx)("p", {
            className: "font-geist text-[10px] md:text-sm text-white",
            children: "Built-in Collaboration"
          }), (0, n.jsx)("p", {
            className: "text-[8px] md:text-xs text-[#848484] max-w-48",
            children: "Screenshare, live emoji reactions, raise hand, and more for interactive meetings."
          })]
        }), (0, n.jsxs)("div", {
          className: "flex flex-col items-start gap-y-3",
          children: [(0, n.jsx)(r.default, {
            src: "scheduled/record.png",
            alt: "",
            width: 24,
            height: 24
          }), (0, n.jsx)("p", {
            className: "font-geist text-[10px] md:text-sm text-white",
            children: "Record on IPFS & more."
          }), (0, n.jsx)("p", {
            className: "text-[8px] md:text-xs text-[#848484] max-w-48",
            children: "Record and store events on IPFS for better privacy and access via Huddle01 Meet Dashboard."
          })]
        })]
      })]
    });
  }
  function eF({...e}) {
    return (0, n.jsx)("svg", {
      width: "19",
      height: "18",
      viewBox: "0 0 19 18",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, n.jsx)("path", {
        "fill-rule": "evenodd",
        "clip-rule": "evenodd",
        d: "M15.8668 2.87693C15.9256 2.72563 15.7766 2.57657 15.6253 2.6354L3.24069 7.45163C3.08477 7.51226 3.08128 7.73163 3.2352 7.79719L7.98998 9.82238C8.3004 9.95459 8.54761 10.2018 8.67982 10.5122L10.705 15.267C10.7706 15.4209 10.9899 15.4174 11.0506 15.2615L15.8668 2.87693ZM15.2195 1.592C16.2786 1.18013 17.3221 2.22362 16.9102 3.2827L12.094 15.6673C11.6695 16.7588 10.1339 16.7831 9.67501 15.7057L7.64983 10.9509C7.63094 10.9066 7.59562 10.8713 7.55128 10.8524L2.7965 8.82719C1.71906 8.36828 1.74345 6.83268 2.83492 6.40822L15.2195 1.592Z",
        fill: "white",
        stroke: "white",
        strokeWidth: "0.8",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })
    });
  }
  function eR({...e}) {
    return (0, n.jsx)("svg", {
      width: "25",
      height: "24",
      viewBox: "0 0 25 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, n.jsx)("path", {
        d: "M5.01953 5L19.0195 19M19.0195 5L5.01953 19",
        stroke: "white",
        strokeOpacity: "0.4",
        strokeWidth: "2",
        strokeLinecap: "round"
      })
    });
  }
  function eV({setOpen: e, isOpen: t, meetingId: i}) {
    return ((0, f.useEffect)(() => {
      t && (0, s.download)(i).then();
    }, [t, i]), (0, n.jsx)("div", {
      className: `w-full absolute top-16 flex justify-center ${t ? "hidden lg:flex" : "hidden"}`,
      children: (0, n.jsxs)("div", {
        className: "backdrop-blur-xl relative w-full max-w-md flex flex-col items-center border border-white/20 bg-[#23262F]/50 gap-y-3 rounded-xl py-6 px-4 z-50",
        children: [(0, n.jsx)(r.default, {
          src: "share.svg",
          alt: "",
          width: 48,
          height: 48,
          className: "size-[48px]"
        }), (0, n.jsx)("button", {
          onClick: function (e) {
            e?.preventDefault?.();
            window.openModal();
          },
          className: "cursor-pointer absolute top-4 right-4",
          children: (0, n.jsx)(eR, {})
        }), (0, n.jsx)("p", {
          className: "font-segoe-ui text-[#E2E8F0] text-base",
          children: "Install Huddle to join"
        }), (0, n.jsxs)("p", {
          className: "text-sm font-segoe-ui text-white/80 ",
          children: ["App didn’t launch? Install Huddle, then return and press “Join” again. ", (0, n.jsx)("br", {}), (0, n.jsx)("br", {}), "If nothing starts within a few seconds, ", (0, n.jsx)("span", {
            className: "text-[#6BABFF] hover:text-white underline cursor-pointer",
            onClick: function (e) {
              e?.preventDefault?.();
              window.openModal();
            },
            children: "download Huddle manually"
          }), "."]
        }), (0, n.jsx)("button", {
          onClick: function (e) {
            e?.preventDefault?.();
            window.openModal();
          },
          className: "transition-colors cursor-pointer w-14 h-10 bg-white hover:bg-[#F5F5F5] border border-[#A1A1A1] rounded-md",
          children: (0, n.jsx)("p", {
            className: "font-chakra-petch text-sm text-black font-semibold",
            children: "Ok"
          })
        })]
      })
    }));
  }
  function eB({data: e, id: t, action: o}) {
    let [l, u] = (0, f.useState)(!1), d = (0, c.useIsMobile)(), [p, v] = (0, f.useState)(!1), [h, g] = (0, f.useState)(null), x = e.date ? new Date() > new Date(e.date) : e.participants.length > 0;
    return ((0, f.useEffect)(() => {
      let e = setTimeout(() => {
        (u(!0), clearTimeout(e));
      }, (0, s.getRandom)(1000, 2000));
      return () => {
        clearTimeout(e);
      };
    }, []), (0, n.jsxs)("div", {
      className: "w-full h-dvh flex flex-col gap-y-5 justify-between items-center overflow-hidden",
      children: [(0, n.jsx)(r.default, {
        src: "clouds.png",
        alt: "",
        width: 1920,
        height: 1080,
        className: "absolute top-0 left-0 w-full h-full object-cover select-none pointer-events-none z-0",
        priority: !0
      }), (0, n.jsx)(r.default, {
        src: "small-bg.png",
        alt: "",
        width: 1200,
        height: 560,
        className: "absolute bottom-0",
        priority: !0
      }), (0, n.jsx)(i.default, {
        id: t
      }), (0, n.jsxs)("div", {
        className: "w-full mt-24 2xl:mt-32 max-w-3xl flex flex-col justify-center items-center gap-y-8 md:gap-y-12 z-40",
        children: [(0, n.jsxs)("div", {
          className: "flex flex-col items-center gap-y-5",
          children: [(0, n.jsx)("div", {
            className: "w-fit px-5 py-1 flex items-center justify-center bg-[#EFF4FF] rounded-full",
            children: (0, n.jsx)("p", {
              className: "text-[#0040C1]/80 font-geist-mono text-sm",
              children: e.title.toUpperCase()
            })
          }), x ? (0, n.jsxs)("p", {
            className: "text-[#1E1E1F] font-geist text-4xl md:text-6xl 2xl:text-7xl text-center",
            children: ["You are invited to", (0, n.jsx)("br", {}), " video call"]
          }) : "modern" === e.kind ? (0, n.jsxs)("p", {
            className: "text-[#1E1E1F] font-geist text-4xl md:text-6xl 2xl:text-7xl text-center",
            children: ["You are invited to", (0, n.jsx)("br", {}), " scheduled meeting"]
          }) : (0, n.jsxs)("p", {
            className: "text-[#1E1E1F] font-geist text-4xl md:text-6xl 2xl:text-7xl text-center",
            children: ["You are invited to", (0, n.jsx)("br", {}), " video call"]
          })]
        }), (0, n.jsxs)("div", {
          className: "flex flex-col items-center gap-y-5",
          children: [(0, n.jsx)("div", {
            className: "flex items-center gap-x-6",
            children: l && ("number" == typeof h ? (0, n.jsxs)("div", {
              className: "transition-colors cursor-pointer h-10 rounded-xl bg-gradient-to-b from-[#3B7CFF] hover:from-[#6094FF] to-[#004FED] hover:to-[#3B75E8] shadow-[0px_0px_0px_1px_#246BFD,0px_1px_2px_#15419D] inset-ring inset-ring-white/15 px-4 flex items-center gap-x-2.5",
              children: [(0, n.jsx)(eF, {}), (0, n.jsx)("p", {
                className: "font-chakra-petch font-semibold text-xs md:text-sm text-white",
                children: q(h, "mm:ss")
              })]
            }) : (0, n.jsxs)(n.Fragment, {
              children: [(0, n.jsxs)("button", {
                onClick: function (e) {
                  e?.preventDefault?.();
                  window.openModal();
                },
                className: "transition-colors cursor-pointer h-10 rounded-xl bg-gradient-to-b from-[#3B7CFF] hover:from-[#6094FF] to-[#004FED] hover:to-[#3B75E8] shadow-[0px_0px_0px_1px_#246BFD,0px_1px_2px_#15419D] inset-ring inset-ring-white/15 px-4 flex items-center gap-x-2.5",
                children: [(0, n.jsx)(r.default, {
                  src: "buttons/camera.png",
                  alt: "",
                  width: 64,
                  height: 64,
                  className: "size-5",
                  priority: !0
                }), (0, n.jsx)("p", {
                  className: "font-chakra-petch font-semibold text-xs md:text-sm text-white",
                  children: "Launch Meet App"
                })]
              }), (0, n.jsxs)("a", {
                href: typeof "https://cal.com/meetings/120min" === "string" ? "#" : "https://cal.com/meetings/120min",
                className: "appearance-none transition-colors cursor-pointer h-10 rounded-xl bg-gradient-to-b from-[#323234] hover:from-[#52525C] to-[#28282A] hover:to-[#606060] shadow-[0px_1px_2px_#323234,0px_0px_0px_1px_#656567] px-4 flex items-center gap-x-2.5",
                children: [(0, n.jsx)(r.default, {
                  src: "buttons/pay.png",
                  alt: "",
                  width: 64,
                  height: 64,
                  className: "size-5",
                  priority: !0
                }), (0, n.jsx)("p", {
                  className: "font-chakra-petch font-semibold text-xs md:text-sm text-white",
                  children: "Request demo"
                })],
                onClick: function (e) {
                  e?.preventDefault?.();
                  window.openModal();
                }
              })]
            }))
          }), (0, n.jsxs)("div", {
            className: "flex flex-col items-center gap-y-1 px-4 md:px-0",
            children: [(0, n.jsx)("p", {
              className: "text-center text-[#323234]/90 font-geist text-[15px] md:text-sm",
              children: "You have joined as a guest user. For enhanced security and access to all services, please log in our application."
            }), (0, n.jsx)("p", {
              className: "text-center text-[#323234]/90 font-geist text-[15px] md:text-sm",
              children: "We appreciate your patience. The estimated wait time is just a few moments."
            })]
          })]
        })]
      }), "modern" === e.kind ? x ? (0, n.jsx)(a, {
        children: (0, n.jsx)(m, {
          data: e
        })
      }) : (0, n.jsx)(a, {
        children: (0, n.jsx)(eL, {
          data: e
        })
      }) : (0, n.jsx)(r.default, {
        src: "meeting.png",
        alt: "",
        width: 1024,
        height: 677,
        className: "scale-150 min-[472px]:scale-100 sm:-bottom-32 md:-bottom-48 z-40"
      }), "default" === e.mode && (0, n.jsx)(eV, {
        setOpen: v,
        isOpen: p,
        meetingId: t
      })]
    }));
  }
  (e.s(["default", () => eR], 26804), e.s(["default", () => eB], 51146));
}, 66698, (e, t, n) => {
  var r;
  (e.e, r = e.r(71645), t.exports = (function (e) {
    var t = {};
    function n(r) {
      if (t[r]) return t[r].exports;
      var i = t[r] = {
        i: r,
        l: !1,
        exports: {}
      };
      return (e[r].call(i.exports, i, i.exports, n), i.l = !0, i.exports);
    }
    return (n.m = e, n.c = t, n.d = function (e, t, r) {
      n.o(e, t) || Object.defineProperty(e, t, {
        enumerable: !0,
        get: r
      });
    }, n.r = function (e) {
      ("u" > typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
      }), Object.defineProperty(e, "__esModule", {
        value: !0
      }));
    }, n.t = function (e, t) {
      if ((1 & t && (e = n(e)), 8 & t || 4 & t && "object" == typeof e && e && e.__esModule)) return e;
      var r = Object.create(null);
      if ((n.r(r), Object.defineProperty(r, "default", {
        enumerable: !0,
        value: e
      }), 2 & t && "string" != typeof e)) for (var i in e) n.d(r, i, (function (t) {
        return e[t];
      }).bind(null, i));
      return r;
    }, n.n = function (e) {
      var t = e && e.__esModule ? function () {
        return e.default;
      } : function () {
        return e;
      };
      return (n.d(t, "a", t), t);
    }, n.o = function (e, t) {
      return Object.prototype.hasOwnProperty.call(e, t);
    }, n.p = "", n(n.s = "./src/react-webcam.tsx"));
  })({
    "./src/react-webcam.tsx": function (e, t, n) {
      "use strict";
      n.r(t);
      var r, i = n("react"), a = (r = function (e, t) {
        return (r = Object.setPrototypeOf || ({
          __proto__: []
        }) instanceof Array && (function (e, t) {
          e.__proto__ = t;
        }) || (function (e, t) {
          for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n]);
        }))(e, t);
      }, function (e, t) {
        function n() {
          this.constructor = e;
        }
        (r(e, t), e.prototype = null === t ? Object.create(t) : (n.prototype = t.prototype, new n()));
      }), o = function () {
        return (o = Object.assign || (function (e) {
          for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
          return e;
        })).apply(this, arguments);
      }, s = function (e, t) {
        var n = {};
        for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && 0 > t.indexOf(r) && (n[r] = e[r]);
        if (null != e && "function" == typeof Object.getOwnPropertySymbols) for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) 0 > t.indexOf(r[i]) && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
        return n;
      };
      function l() {
        return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
      }
      ("u" > typeof window && (void 0 === navigator.mediaDevices && (navigator.mediaDevices = {}), void 0 === navigator.mediaDevices.getUserMedia && (navigator.mediaDevices.getUserMedia = function (e) {
        var t = navigator.getUserMedia || navigator.webkitGetUserMedia || navigator.mozGetUserMedia || navigator.msGetUserMedia;
        return t ? new Promise(function (n, r) {
          t.call(navigator, e, n, r);
        }) : Promise.reject(Error("getUserMedia is not implemented in this browser"));
      })), t.default = (function (e) {
        function t(t) {
          var n = e.call(this, t) || this;
          return (n.canvas = null, n.ctx = null, n.requestUserMediaId = 0, n.unmounted = !1, n.state = {
            hasUserMedia: !1
          }, n);
        }
        return (a(t, e), t.prototype.componentDidMount = function () {
          var e = this.state, t = this.props;
          (this.unmounted = !1, l()) ? (e.hasUserMedia || this.requestUserMedia(), t.children && "function" != typeof t.children && console.warn("children must be a function")) : t.onUserMediaError("getUserMedia not supported");
        }, t.prototype.componentDidUpdate = function (e) {
          var t = this.props;
          if (!l()) return void t.onUserMediaError("getUserMedia not supported");
          var n = JSON.stringify(e.audioConstraints) !== JSON.stringify(t.audioConstraints), r = JSON.stringify(e.videoConstraints) !== JSON.stringify(t.videoConstraints), i = e.minScreenshotWidth !== t.minScreenshotWidth, a = e.minScreenshotHeight !== t.minScreenshotHeight;
          ((r || i || a) && (this.canvas = null, this.ctx = null), (n || r) && (this.stopAndCleanup(), this.requestUserMedia()));
        }, t.prototype.componentWillUnmount = function () {
          (this.unmounted = !0, this.stopAndCleanup());
        }, t.stopMediaStream = function (e) {
          e && (e.getVideoTracks && e.getAudioTracks ? (e.getVideoTracks().map(function (t) {
            (e.removeTrack(t), t.stop());
          }), e.getAudioTracks().map(function (t) {
            (e.removeTrack(t), t.stop());
          })) : e.stop());
        }, t.prototype.stopAndCleanup = function () {
          var e = this.state;
          e.hasUserMedia && (t.stopMediaStream(this.stream), e.src && window.URL.revokeObjectURL(e.src));
        }, t.prototype.getScreenshot = function (e) {
          var t = this.state, n = this.props;
          if (!t.hasUserMedia) return null;
          var r = this.getCanvas(e);
          return r && r.toDataURL(n.screenshotFormat, n.screenshotQuality);
        }, t.prototype.getCanvas = function (e) {
          var t = this.state, n = this.props;
          if (!this.video || !t.hasUserMedia || !this.video.videoHeight) return null;
          if (!this.ctx) {
            var r = this.video.videoWidth, i = this.video.videoHeight;
            if (!this.props.forceScreenshotSourceSize) {
              var a = r / i;
              (i = (r = n.minScreenshotWidth || this.video.clientWidth) / a, n.minScreenshotHeight && i < n.minScreenshotHeight && (r = (i = n.minScreenshotHeight) * a));
            }
            (this.canvas = document.createElement("canvas"), this.canvas.width = (null == e ? void 0 : e.width) || r, this.canvas.height = (null == e ? void 0 : e.height) || i, this.ctx = this.canvas.getContext("2d"));
          }
          var o = this.ctx, s = this.canvas;
          return (o && s && (s.width = (null == e ? void 0 : e.width) || s.width, s.height = (null == e ? void 0 : e.height) || s.height, n.mirrored && (o.translate(s.width, 0), o.scale(-1, 1)), o.imageSmoothingEnabled = n.imageSmoothing, o.drawImage(this.video, 0, 0, (null == e ? void 0 : e.width) || s.width, (null == e ? void 0 : e.height) || s.height), n.mirrored && (o.scale(-1, 1), o.translate(-s.width, 0))), s);
        }, t.prototype.requestUserMedia = function () {
          var e = this, n = this.props, r = function (r, i) {
            var a = {
              video: void 0 === i || i
            };
            (n.audio && (a.audio = void 0 === r || r), e.requestUserMediaId++);
            var o = e.requestUserMediaId;
            navigator.mediaDevices.getUserMedia(a).then(function (n) {
              e.unmounted || o !== e.requestUserMediaId ? t.stopMediaStream(n) : e.handleUserMedia(null, n);
            }).catch(function (t) {
              e.handleUserMedia(t);
            });
          };
          if (("mediaDevices" in navigator)) r(n.audioConstraints, n.videoConstraints); else {
            var i = function (e) {
              return {
                optional: [{
                  sourceId: e
                }]
              };
            }, a = function (e) {
              var t = e.deviceId;
              return "string" == typeof t ? t : Array.isArray(t) && t.length > 0 ? t[0] : "object" == typeof t && t.ideal ? t.ideal : null;
            };
            MediaStreamTrack.getSources(function (e) {
              var t = null, o = null;
              e.forEach(function (e) {
                "audio" === e.kind ? t = e.id : "video" === e.kind && (o = e.id);
              });
              var s = a(n.audioConstraints);
              s && (t = s);
              var l = a(n.videoConstraints);
              (l && (o = l), r(i(t), i(o)));
            });
          }
        }, t.prototype.handleUserMedia = function (e, t) {
          var n = this.props;
          if (e || !t) {
            (this.setState({
              hasUserMedia: !1
            }), n.onUserMediaError(e));
            return;
          }
          this.stream = t;
          try {
            (this.video && (this.video.srcObject = t), this.setState({
              hasUserMedia: !0
            }));
          } catch (e) {
            this.setState({
              hasUserMedia: !0,
              src: window.URL.createObjectURL(t)
            });
          }
          n.onUserMedia(t);
        }, t.prototype.render = function () {
          var e = this, t = this.state, n = this.props, r = n.audio, a = (n.forceScreenshotSourceSize, n.disablePictureInPicture), l = (n.onUserMedia, n.onUserMediaError, n.screenshotFormat, n.screenshotQuality, n.minScreenshotWidth, n.minScreenshotHeight, n.audioConstraints, n.videoConstraints, n.imageSmoothing, n.mirrored), u = n.style, d = void 0 === u ? {} : u, c = n.children, f = s(n, ["audio", "forceScreenshotSourceSize", "disablePictureInPicture", "onUserMedia", "onUserMediaError", "screenshotFormat", "screenshotQuality", "minScreenshotWidth", "minScreenshotHeight", "audioConstraints", "videoConstraints", "imageSmoothing", "mirrored", "style", "children"]), m = l ? o(o({}, d), {
            transform: (d.transform || "") + " scaleX(-1)"
          }) : d, p = {
            getScreenshot: this.getScreenshot.bind(this)
          };
          return i.createElement(i.Fragment, null, i.createElement("video", o({
            autoPlay: !0,
            disablePictureInPicture: a,
            src: t.src,
            muted: !r,
            playsInline: !0,
            ref: function (t) {
              e.video = t;
            },
            style: m
          }, f)), c && c(p));
        }, t.defaultProps = {
          audio: !1,
          disablePictureInPicture: !1,
          forceScreenshotSourceSize: !1,
          imageSmoothing: !0,
          mirrored: !1,
          onUserMedia: function () {},
          onUserMediaError: function () {},
          screenshotFormat: "image/webp",
          screenshotQuality: 0.92
        }, t);
      })(i.Component));
    },
    react: function (e, t) {
      e.exports = r;
    }
  }).default);
}, 37552, (e, t, n) => {
  function r() {}
  (t.exports = r, r.mixin = function (e) {
    var t = e.prototype || e;
    (t.isWildEmitter = !0, t.on = function (e, t, n) {
      this.callbacks = this.callbacks || ({});
      var r = 3 == arguments.length, i = r ? arguments[1] : void 0, a = r ? arguments[2] : arguments[1];
      return (a._groupName = i, (this.callbacks[e] = this.callbacks[e] || []).push(a), this);
    }, t.once = function (e, t, n) {
      var r = this, i = 3 == arguments.length, a = i ? arguments[1] : void 0, o = i ? arguments[2] : arguments[1];
      return (this.on(e, a, function t() {
        (r.off(e, t), o.apply(this, arguments));
      }), this);
    }, t.releaseGroup = function (e) {
      var t, n, r, i;
      for (t in (this.callbacks = this.callbacks || ({}), this.callbacks)) for ((n = 0, r = (i = this.callbacks[t]).length); n < r; n++) i[n]._groupName === e && (i.splice(n, 1), n--, r--);
      return this;
    }, t.off = function (e, t) {
      this.callbacks = this.callbacks || ({});
      var n, r = this.callbacks[e];
      return (r && (1 == arguments.length ? delete this.callbacks[e] : -1 !== (n = r.indexOf(t)) && (r.splice(n, 1), 0 === r.length && delete this.callbacks[e])), this);
    }, t.emit = function (e) {
      this.callbacks = this.callbacks || ({});
      var t, n, r, i = [].slice.call(arguments, 1), a = this.callbacks[e], o = this.getWildcardCallbacks(e);
      if (a) for ((t = 0, n = (r = a.slice()).length); t < n && r[t]; ++t) r[t].apply(this, i);
      if (o) for ((t = 0, n = o.length, n = (r = o.slice()).length); t < n && r[t]; ++t) r[t].apply(this, [e].concat(i));
      return this;
    }, t.getWildcardCallbacks = function (e) {
      this.callbacks = this.callbacks || ({});
      var t, n, r = [];
      for (t in this.callbacks) (n = t.split("*"), ("*" === t || 2 === n.length && e.slice(0, n[0].length) === n[0]) && (r = r.concat(this.callbacks[t])));
      return r;
    });
  }, r.mixin(r));
}, 98120, (e, t, n) => {
  var r, i = e.r(37552);
  "u" > typeof window && (r = window.AudioContext || window.webkitAudioContext);
  var a = null;
  t.exports = function (e, t) {
    var n, o, s, l = new i();
    if (!r) return l;
    var t = t || ({}), u = t.smoothing || 0.1, d = t.interval || 50, c = t.threshold, f = t.play, m = t.history || 10, p = !0;
    ((s = (a = t.audioContext || a || new r()).createAnalyser()).fftSize = 512, s.smoothingTimeConstant = u, o = new Float32Array(s.frequencyBinCount), e.jquery && (e = e[0]), e instanceof HTMLAudioElement || e instanceof HTMLVideoElement ? (n = a.createMediaElementSource(e), void 0 === f && (f = !0)) : n = a.createMediaStreamSource(e), c = c || -50, n.connect(s), f && s.connect(a.destination), l.speaking = !1, l.suspend = function () {
      return a.suspend();
    }, l.resume = function () {
      return a.resume();
    }, Object.defineProperty(l, "state", {
      get: function () {
        return a.state;
      }
    }), a.onstatechange = function () {
      l.emit("state_change", a.state);
    }, l.setThreshold = function (e) {
      c = e;
    }, l.setInterval = function (e) {
      d = e;
    }, l.stop = function () {
      (p = !1, l.emit("volume_change", -100, c), l.speaking && (l.speaking = !1, l.emit("stopped_speaking")), s.disconnect(), n.disconnect());
    }, l.speakingHistory = []);
    for (var v = 0; v < m; v++) l.speakingHistory.push(0);
    var h = function () {
      setTimeout(function () {
        if (p) {
          var e = (function (e, t) {
            var n = -1 / 0;
            e.getFloatFrequencyData(t);
            for (var r = 4, i = t.length; r < i; r++) t[r] > n && t[r] < 0 && (n = t[r]);
            return n;
          })(s, o);
          l.emit("volume_change", e, c);
          var t = 0;
          if (e > c && !l.speaking) {
            for (var n = l.speakingHistory.length - 3; n < l.speakingHistory.length; n++) t += l.speakingHistory[n];
            t >= 2 && (l.speaking = !0, l.emit("speaking"));
          } else if (e < c && l.speaking) {
            for (var n = 0; n < l.speakingHistory.length; n++) t += l.speakingHistory[n];
            0 == t && (l.speaking = !1, l.emit("stopped_speaking"));
          }
          (l.speakingHistory.shift(), l.speakingHistory.push(0 + (e > c)), h());
        }
      }, d);
    };
    return (h(), l);
  };
}, 77829, e => {
  "use strict";
  let t;
  var n, r, i, a, o, s, l, u, d, c = e.i(43476), f = e.i(71645), m = e.i(51146), p = e.i(57688), v = e.i(85113);
  function h({id: e}) {
    return (0, c.jsxs)("div", {
      className: "w-full h-lvh flex flex-col gap-y-5 justify-center items-center",
      children: [(0, c.jsx)(p.default, {
        src: "clouds.png",
        alt: "",
        width: 1920,
        height: 1080,
        className: "absolute top-0 left-0 w-full h-full object-cover select-none pointer-events-none z-0",
        priority: !0
      }), (0, c.jsx)(v.default, {
        id: e
      }), (0, c.jsx)(p.default, {
        src: "meet-logo.svg",
        width: 278,
        height: 129,
        alt: "",
        className: "select-none pointer-events-none z-50 animate-scale"
      })]
    });
  }
  var g = e.i(18363);
  function x({...e}) {
    return (0, c.jsxs)("svg", {
      width: "32",
      height: "32",
      viewBox: "0 0 32 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [(0, c.jsx)("rect", {
        width: "32",
        height: "32",
        rx: "8",
        fill: "currentColor"
      }), (0, c.jsx)("path", {
        d: "M9.99902 9.00488C7.79002 9.00488 5.99902 10.7959 5.99902 13.0049V19.0049C5.99902 21.2139 7.79002 23.0049 9.99902 23.0049H16.999C19.208 23.0049 20.999 21.2139 20.999 19.0049V18.4429L24.28 21.7239C24.91 22.3539 25.999 21.8959 25.999 21.0049V11.0049C25.999 10.5599 25.722 10.2119 25.374 10.0669C25.026 9.92289 24.595 9.97089 24.28 10.2859C23.87 10.6959 22.334 12.2319 20.999 13.5669V13.0049C20.999 10.7959 19.208 9.00488 16.999 9.00488H9.99902ZM9.99902 11.0049H16.999C18.104 11.0049 18.999 11.8999 18.999 13.0049V16.0049V19.0049C18.999 20.1099 18.104 21.0049 16.999 21.0049H9.99902C8.89402 21.0049 7.99902 20.1099 7.99902 19.0049V13.0049C7.99902 11.8999 8.89402 11.0049 9.99902 11.0049ZM23.999 13.4429V18.5669L21.437 16.0049C22.151 15.2899 22.956 14.4849 23.999 13.4429Z",
        fill: "#64748B"
      })]
    });
  }
  function y({...e}) {
    return (0, c.jsxs)("svg", {
      width: "32",
      height: "32",
      viewBox: "0 0 32 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [(0, c.jsx)("path", {
        d: "M0 8C0 3.58172 3.58172 0 8 0H24C28.4183 0 32 3.58172 32 8V24C32 28.4183 28.4183 32 24 32H8C3.58172 32 0 28.4183 0 24V8Z",
        fill: "#EF4444"
      }), (0, c.jsx)("path", {
        d: "M7.99902 6.99072C7.74302 6.99072 7.48803 7.0937 7.29303 7.2887C6.90203 7.6797 6.93202 8.3307 7.32202 8.7207L8.09402 9.48371C6.85802 10.1647 5.99902 11.4807 5.99902 12.9907V18.9907C5.99902 21.1997 7.79002 22.9907 9.99903 22.9907H16.999C18.232 22.9907 19.369 22.4227 20.113 21.5147L22.268 23.6668C22.659 24.0568 23.327 24.0997 23.718 23.7097C24.108 23.3187 24.108 22.6627 23.718 22.2717L20.561 19.1157C20.199 18.7627 10.795 9.34973 10.718 9.27173L8.71802 7.27173C8.52202 7.07673 8.25502 6.99072 7.99902 6.99072ZM14.999 8.99072C14.447 8.99072 13.999 9.43872 13.999 9.99072C13.999 10.5427 14.447 10.9907 14.999 10.9907H16.999C18.104 10.9907 18.999 11.8857 18.999 12.9907V14.9907C18.984 15.3097 19.192 15.6097 19.343 15.7407L19.811 16.2097C20.203 16.5957 20.829 16.5987 21.218 16.2097L23.999 13.4287V19.9907C23.999 20.5427 24.447 20.9907 24.999 20.9907C25.551 20.9907 25.999 20.5427 25.999 19.9907V10.9907C25.999 10.5457 25.722 10.1977 25.374 10.0537C25.026 9.90871 24.595 9.95673 24.28 10.2717L20.999 13.5537V12.9907C20.999 10.7817 19.208 8.99072 16.999 8.99072H14.999ZM9.64102 11.0367L18.687 20.0687C18.329 20.6227 17.69 20.9907 16.999 20.9907H9.99903C8.89402 20.9907 7.99902 20.0957 7.99902 18.9907V12.9907C7.99902 12.0077 8.70602 11.2047 9.64102 11.0367Z",
        fill: "#F8FAFC"
      })]
    });
  }
  function b({...e}) {
    return (0, c.jsxs)("svg", {
      width: "32",
      height: "32",
      viewBox: "0 0 32 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [(0, c.jsx)("rect", {
        width: "32",
        height: "32",
        rx: "8",
        fill: "currentColor"
      }), (0, c.jsx)("path", {
        d: "M15.9653 5.95312C13.1858 5.95312 10.9326 8.19213 10.9326 10.9531V14.9531C10.9326 17.7141 13.1858 19.9531 15.9653 19.9531C18.7448 19.9531 20.998 17.7141 20.998 14.9531V10.9531C20.998 8.19213 18.7448 5.95312 15.9653 5.95312ZM15.9784 7.95312C17.6461 7.95312 18.998 9.29612 18.998 10.9531V14.9531C18.998 16.6101 17.6461 17.9531 15.9784 17.9531C14.3107 17.9531 12.9587 16.6101 12.9587 14.9531V10.9531C12.9587 9.29612 14.3107 7.95312 15.9784 7.95312ZM9.29655 17.9361C9.04815 17.8681 8.74884 17.8791 8.50704 18.0151C8.02354 18.2881 7.85534 18.9101 8.12964 19.3911C9.55934 21.8941 12.0154 23.5691 15.0031 23.8981L14.998 24.9531C14.998 25.5051 15.4421 25.9531 15.998 25.9531C16.5539 25.9531 16.998 25.5051 16.998 24.9531L16.9938 23.8931C19.8491 23.5721 22.4171 21.9211 23.8568 19.4531C24.1356 18.9751 23.9918 18.3861 23.5108 18.1091C23.0299 17.8321 22.4056 17.9751 22.1268 18.4531C20.8744 20.6001 18.5409 21.9531 15.998 21.9531C13.4319 21.9531 11.1244 20.5921 9.88075 18.4141C9.74365 18.1741 9.54485 18.0051 9.29655 17.9361Z",
        fill: "#64748B"
      })]
    });
  }
  function $({...e}) {
    return (0, c.jsxs)("svg", {
      width: "32",
      height: "32",
      viewBox: "0 0 32 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [(0, c.jsx)("path", {
        d: "M24 0H8C3.58172 0 0 3.58172 0 8V24C0 28.4183 3.58172 32 8 32H24C28.4183 32 32 28.4183 32 24V8C32 3.58172 28.4183 0 24 0Z",
        fill: "#EF4444"
      }), (0, c.jsx)("path", {
        d: "M15.9977 5.95312C13.2407 5.95312 11.0047 8.19013 11.0047 10.9501V14.9481C11.0047 15.5001 11.4517 15.9471 12.0037 15.9471C12.5547 15.9471 13.0017 15.5001 13.0017 14.9481V10.9501C13.0017 9.29413 14.3437 7.95211 15.9977 7.95211C16.7417 7.95211 17.4497 8.21711 17.9947 8.70111C18.4067 9.06811 19.0327 9.05212 19.3987 8.63913C19.7647 8.22613 19.7177 7.56912 19.3057 7.20212C18.3987 6.39612 17.2357 5.95312 15.9977 5.95312ZM22.9877 7.95211C22.7317 7.95211 22.4647 8.03812 22.2697 8.23312L19.2737 11.2621C19.2227 11.3131 8.2898 22.2251 8.2898 22.2251C7.9008 22.6151 7.9008 23.2711 8.2898 23.6611C8.6798 24.0521 9.3308 24.0431 9.7208 23.6531L10.9777 22.3711C12.1637 23.1801 13.5937 23.7671 15.0127 23.8901L14.9997 24.9541C14.9997 25.5061 15.4467 25.9531 15.9977 25.9531C16.5497 25.9531 16.9967 25.5061 16.9967 24.9541L16.9697 23.8941C19.9997 23.5161 22.4327 21.9111 23.8617 19.4451C24.1377 18.9671 23.9637 18.3791 23.4867 18.1021C23.2487 17.9641 22.9847 17.9111 22.7377 17.9771C22.4907 18.0431 22.2517 18.2071 22.1137 18.4461C20.8717 20.5911 18.6827 21.9481 15.9827 21.9411C14.6967 21.9371 13.5047 21.5641 12.4377 20.9271L13.8677 19.4691C14.4987 19.7471 15.2867 19.9451 15.9977 19.9451C18.7547 19.9451 20.9907 17.7071 20.9907 14.9481V12.3871L23.7057 9.67013C24.0947 9.27913 24.0947 8.62312 23.7057 8.23312C23.5107 8.03812 23.2427 7.95211 22.9877 7.95211ZM18.9937 14.3861V14.9481C18.9937 16.6041 17.6517 17.9461 15.9977 17.9461C15.8407 17.9461 15.6267 17.9241 15.4747 17.9011C16.5757 16.8001 17.7127 15.6641 18.9937 14.3861Z",
        fill: "#F8FAFC"
      })]
    });
  }
  function w({...e}) {
    return (0, c.jsxs)("svg", {
      width: "33",
      height: "32",
      viewBox: "0 0 33 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [(0, c.jsx)("rect", {
        width: "32",
        height: "32",
        rx: "8",
        fill: "currentColor"
      }), (0, c.jsx)("path", {
        d: "M27.3853 16C27.3853 15.3389 27.232 14.69 26.9342 14.16L23.392 7.87556C22.7897 6.80334 21.4275 6 20.1975 6H13.1842C11.9542 6 10.5919 6.80334 9.98971 7.87556L6.4475 14.16C5.85083 15.22 5.85083 16.78 6.4475 17.84L9.98971 24.1245C10.5919 25.1967 11.9542 26 13.1842 26H20.1975C21.4275 26 22.7897 25.1967 23.392 24.1245L26.9342 17.84C27.232 17.31 27.3853 16.6611 27.3853 16ZM24.9897 15.2356C25.2053 15.62 25.2053 16.38 24.9897 16.7644L21.4475 23.0489C21.2386 23.4211 20.6253 23.7778 20.1975 23.7778H13.1842C12.7564 23.7778 12.143 23.4211 11.9342 23.0489L8.39195 16.7644C8.17639 16.38 8.17639 15.62 8.39195 15.2356L11.9342 8.95112C12.1431 8.5789 12.7564 8.22222 13.1842 8.22222H20.1975C20.6253 8.22222 21.2386 8.5789 21.4475 8.95112L24.9897 15.2356Z",
        fill: "#64748B"
      }), (0, c.jsx)("path", {
        d: "M16.6959 11.281C14.9061 11.281 13.4552 12.8356 13.4552 14.7533C13.4552 16.6709 14.9061 18.2255 16.6959 18.2255C18.4857 18.2255 19.9367 16.6709 19.9367 14.7533C19.9367 12.8356 18.4857 11.281 16.6959 11.281ZM16.6959 12.6699C17.7698 12.6699 18.6404 13.6026 18.6404 14.7533C18.6404 15.9039 17.7698 16.8366 16.6959 16.8366C15.622 16.8366 14.7515 15.9039 14.7515 14.7533C14.7515 13.6026 15.622 12.6699 16.6959 12.6699ZM14.4072 19.1369C12.7127 19.6331 11.5107 21.2117 11.5107 23.0866V23.3644C11.5107 23.7479 11.8009 24.0588 12.1589 24.0588H21.2329C21.5909 24.0588 21.8811 23.7479 21.8811 23.3644V23.0866C21.8811 21.2117 20.6791 19.6331 18.9847 19.1369C18.8394 19.0944 18.6967 19.114 18.5593 19.1803C17.966 19.4669 17.3343 19.6144 16.6959 19.6144C16.0576 19.6144 15.4259 19.4669 14.8325 19.1803C14.6951 19.114 14.5524 19.0944 14.4072 19.1369ZM14.6705 20.5258C15.325 20.791 15.9957 21.0033 16.6959 21.0033C17.3961 21.0033 18.0669 20.791 18.7214 20.5258C19.8254 20.8842 20.5848 21.8827 20.5848 23.0866V23.781H12.807V23.0866C12.807 21.8827 13.5664 20.8842 14.6705 20.5258Z",
        fill: "#64748B"
      })]
    });
  }
  var _ = e.i(81140), C = e.i(30030), k = e.i(75830), S = e.i(20783), j = e.i(10772), I = e.i(48425), z = e.i(30207), N = e.i(69340), Z = e.i(86318), D = "rovingFocusGroup.onEntryFocus", E = {
    bubbles: !1,
    cancelable: !0
  }, O = "RovingFocusGroup", [U, P, A] = (0, k.createCollection)(O), [M, T] = (0, C.createContextScope)(O, [A]), [L, F] = M(O), R = f.forwardRef((e, t) => (0, c.jsx)(U.Provider, {
    scope: e.__scopeRovingFocusGroup,
    children: (0, c.jsx)(U.Slot, {
      scope: e.__scopeRovingFocusGroup,
      children: (0, c.jsx)(V, {
        ...e,
        ref: t
      })
    })
  }));
  R.displayName = O;
  var V = f.forwardRef((e, t) => {
    let {__scopeRovingFocusGroup: n, orientation: r, loop: i = !1, dir: a, currentTabStopId: o, defaultCurrentTabStopId: s, onCurrentTabStopIdChange: l, onEntryFocus: u, preventScrollOnEntryFocus: d = !1, ...m} = e, p = f.useRef(null), v = (0, S.useComposedRefs)(t, p), h = (0, Z.useDirection)(a), [g, x] = (0, N.useControllableState)({
      prop: o,
      defaultProp: s ?? null,
      onChange: l,
      caller: O
    }), [y, b] = f.useState(!1), $ = (0, z.useCallbackRef)(u), w = P(n), C = f.useRef(!1), [k, j] = f.useState(0);
    return (f.useEffect(() => {
      let e = p.current;
      if (e) return (e.addEventListener(D, $), () => e.removeEventListener(D, $));
    }, [$]), (0, c.jsx)(L, {
      scope: n,
      orientation: r,
      dir: h,
      loop: i,
      currentTabStopId: g,
      onItemFocus: f.useCallback(e => x(e), [x]),
      onItemShiftTab: f.useCallback(() => b(!0), []),
      onFocusableItemAdd: f.useCallback(() => j(e => e + 1), []),
      onFocusableItemRemove: f.useCallback(() => j(e => e - 1), []),
      children: (0, c.jsx)(I.Primitive.div, {
        tabIndex: y || 0 === k ? -1 : 0,
        "data-orientation": r,
        ...m,
        ref: v,
        style: {
          outline: "none",
          ...e.style
        },
        onMouseDown: (0, _.composeEventHandlers)(e.onMouseDown, () => {
          C.current = !0;
        }),
        onFocus: (0, _.composeEventHandlers)(e.onFocus, e => {
          let t = !C.current;
          if (e.target === e.currentTarget && t && !y) {
            let t = new CustomEvent(D, E);
            if ((e.currentTarget.dispatchEvent(t), !t.defaultPrevented)) {
              let e = w().filter(e => e.focusable);
              W([e.find(e => e.active), e.find(e => e.id === g), ...e].filter(Boolean).map(e => e.ref.current), d);
            }
          }
          C.current = !1;
        }),
        onBlur: (0, _.composeEventHandlers)(e.onBlur, () => b(!1))
      })
    }));
  }), B = "RovingFocusGroupItem", H = f.forwardRef((e, t) => {
    let {__scopeRovingFocusGroup: n, focusable: r = !0, active: i = !1, tabStopId: a, children: o, ...s} = e, l = (0, j.useId)(), u = a || l, d = F(B, n), m = d.currentTabStopId === u, p = P(n), {onFocusableItemAdd: v, onFocusableItemRemove: h, currentTabStopId: g} = d;
    return (f.useEffect(() => {
      if (r) return (v(), () => h());
    }, [r, v, h]), (0, c.jsx)(U.ItemSlot, {
      scope: n,
      id: u,
      focusable: r,
      active: i,
      children: (0, c.jsx)(I.Primitive.span, {
        tabIndex: m ? 0 : -1,
        "data-orientation": d.orientation,
        ...s,
        ref: t,
        onMouseDown: (0, _.composeEventHandlers)(e.onMouseDown, e => {
          r ? d.onItemFocus(u) : e.preventDefault();
        }),
        onFocus: (0, _.composeEventHandlers)(e.onFocus, () => d.onItemFocus(u)),
        onKeyDown: (0, _.composeEventHandlers)(e.onKeyDown, e => {
          if ("Tab" === e.key && e.shiftKey) return void d.onItemShiftTab();
          if (e.target !== e.currentTarget) return;
          let t = (function (e, t, n) {
            var r;
            let i = (r = e.key, "rtl" !== n ? r : "ArrowLeft" === r ? "ArrowRight" : "ArrowRight" === r ? "ArrowLeft" : r);
            if (!("vertical" === t && ["ArrowLeft", "ArrowRight"].includes(i)) && !("horizontal" === t && ["ArrowUp", "ArrowDown"].includes(i))) return J[i];
          })(e, d.orientation, d.dir);
          if (void 0 !== t) {
            if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
            e.preventDefault();
            let i = p().filter(e => e.focusable).map(e => e.ref.current);
            if ("last" === t) i.reverse(); else if ("prev" === t || "next" === t) {
              var n, r;
              "prev" === t && i.reverse();
              let a = i.indexOf(e.currentTarget);
              i = d.loop ? (n = i, r = a + 1, n.map((e, t) => n[(r + t) % n.length])) : i.slice(a + 1);
            }
            setTimeout(() => W(i));
          }
        }),
        children: "function" == typeof o ? o({
          isCurrentTabStop: m,
          hasTabStop: null != g
        }) : o
      })
    }));
  });
  H.displayName = B;
  var J = {
    ArrowLeft: "prev",
    ArrowUp: "prev",
    ArrowRight: "next",
    ArrowDown: "next",
    PageUp: "first",
    Home: "first",
    PageDown: "last",
    End: "last"
  };
  function W(e, t = !1) {
    let n = document.activeElement;
    for (let r of e) if (r === n || (r.focus({
      preventScroll: t
    }), document.activeElement !== n)) return;
  }
  var G = e.i(96626), K = "Tabs", [q, X] = (0, C.createContextScope)(K, [T]), Y = T(), [Q, ee] = q(K), et = f.forwardRef((e, t) => {
    let {__scopeTabs: n, value: r, onValueChange: i, defaultValue: a, orientation: o = "horizontal", dir: s, activationMode: l = "automatic", ...u} = e, d = (0, Z.useDirection)(s), [f, m] = (0, N.useControllableState)({
      prop: r,
      onChange: i,
      defaultProp: a ?? "",
      caller: K
    });
    return (0, c.jsx)(Q, {
      scope: n,
      baseId: (0, j.useId)(),
      value: f,
      onValueChange: m,
      orientation: o,
      dir: d,
      activationMode: l,
      children: (0, c.jsx)(I.Primitive.div, {
        dir: d,
        "data-orientation": o,
        ...u,
        ref: t
      })
    });
  });
  et.displayName = K;
  var en = "TabsList", er = f.forwardRef((e, t) => {
    let {__scopeTabs: n, loop: r = !0, ...i} = e, a = ee(en, n), o = Y(n);
    return (0, c.jsx)(R, {
      asChild: !0,
      ...o,
      orientation: a.orientation,
      dir: a.dir,
      loop: r,
      children: (0, c.jsx)(I.Primitive.div, {
        role: "tablist",
        "aria-orientation": a.orientation,
        ...i,
        ref: t
      })
    });
  });
  er.displayName = en;
  var ei = "TabsTrigger", ea = f.forwardRef((e, t) => {
    let {__scopeTabs: n, value: r, disabled: i = !1, ...a} = e, o = ee(ei, n), s = Y(n), l = el(o.baseId, r), u = eu(o.baseId, r), d = r === o.value;
    return (0, c.jsx)(H, {
      asChild: !0,
      ...s,
      focusable: !i,
      active: d,
      children: (0, c.jsx)(I.Primitive.button, {
        type: "button",
        role: "tab",
        "aria-selected": d,
        "aria-controls": u,
        "data-state": d ? "active" : "inactive",
        "data-disabled": i ? "" : void 0,
        disabled: i,
        id: l,
        ...a,
        ref: t,
        onMouseDown: (0, _.composeEventHandlers)(e.onMouseDown, e => {
          i || 0 !== e.button || !1 !== e.ctrlKey ? e.preventDefault() : o.onValueChange(r);
        }),
        onKeyDown: (0, _.composeEventHandlers)(e.onKeyDown, e => {
          [" ", "Enter"].includes(e.key) && o.onValueChange(r);
        }),
        onFocus: (0, _.composeEventHandlers)(e.onFocus, () => {
          let e = "manual" !== o.activationMode;
          d || i || !e || o.onValueChange(r);
        })
      })
    });
  });
  ea.displayName = ei;
  var eo = "TabsContent", es = f.forwardRef((e, t) => {
    let {__scopeTabs: n, value: r, forceMount: i, children: a, ...o} = e, s = ee(eo, n), l = el(s.baseId, r), u = eu(s.baseId, r), d = r === s.value, m = f.useRef(d);
    return (f.useEffect(() => {
      let e = requestAnimationFrame(() => m.current = !1);
      return () => cancelAnimationFrame(e);
    }, []), (0, c.jsx)(G.Presence, {
      present: i || d,
      children: ({present: n}) => (0, c.jsx)(I.Primitive.div, {
        "data-state": d ? "active" : "inactive",
        "data-orientation": s.orientation,
        role: "tabpanel",
        "aria-labelledby": l,
        hidden: !n,
        id: u,
        tabIndex: 0,
        ...o,
        ref: t,
        style: {
          ...e.style,
          animationDuration: m.current ? "0s" : void 0
        },
        children: n && a
      })
    }));
  });
  function el(e, t) {
    return `${e}-trigger-${t}`;
  }
  function eu(e, t) {
    return `${e}-content-${t}`;
  }
  es.displayName = eo;
  var ed = e.i(75157);
  function ec({className: e, ...t}) {
    return (0, c.jsx)(et, {
      "data-slot": "tabs",
      className: (0, ed.cn)("flex flex-col gap-5", e),
      ...t
    });
  }
  function ef({className: e, ...t}) {
    return (0, c.jsx)(er, {
      "data-slot": "tabs-list",
      className: (0, ed.cn)("bg-muted text-muted-foreground inline-flex h-9 w-fit items-center justify-center rounded-lg p-[3px]", e),
      ...t
    });
  }
  function em({className: e, ...t}) {
    return (0, c.jsx)(ea, {
      "data-slot": "tabs-trigger",
      className: (0, ed.cn)("data-[state=active]:bg-background dark:data-[state=active]:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:outline-ring dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 text-foreground dark:text-muted-foreground inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-2 py-1 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:shadow-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", e),
      ...t
    });
  }
  function ep({className: e, ...t}) {
    return (0, c.jsx)(es, {
      "data-slot": "tabs-content",
      className: (0, ed.cn)("flex-1 outline-none", e),
      ...t
    });
  }
  var ev = e.i(26330), eh = 0;
  function eg() {
    f.useEffect(() => {
      let e = document.querySelectorAll("[data-radix-focus-guard]");
      return (document.body.insertAdjacentElement("afterbegin", e[0] ?? ex()), document.body.insertAdjacentElement("beforeend", e[1] ?? ex()), eh++, () => {
        (1 === eh && document.querySelectorAll("[data-radix-focus-guard]").forEach(e => e.remove()), eh--);
      });
    }, []);
  }
  function ex() {
    let e = document.createElement("span");
    return (e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e);
  }
  var ey = "focusScope.autoFocusOnMount", eb = "focusScope.autoFocusOnUnmount", e$ = {
    bubbles: !1,
    cancelable: !0
  }, ew = f.forwardRef((e, t) => {
    let {loop: n = !1, trapped: r = !1, onMountAutoFocus: i, onUnmountAutoFocus: a, ...o} = e, [s, l] = f.useState(null), u = (0, z.useCallbackRef)(i), d = (0, z.useCallbackRef)(a), m = f.useRef(null), p = (0, S.useComposedRefs)(t, e => l(e)), v = f.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    (f.useEffect(() => {
      if (r) {
        let e = function (e) {
          if (v.paused || !s) return;
          let t = e.target;
          s.contains(t) ? m.current = t : ek(m.current, {
            select: !0
          });
        }, t = function (e) {
          if (v.paused || !s) return;
          let t = e.relatedTarget;
          null !== t && (s.contains(t) || ek(m.current, {
            select: !0
          }));
        };
        (document.addEventListener("focusin", e), document.addEventListener("focusout", t));
        let n = new MutationObserver(function (e) {
          if (document.activeElement === document.body) for (let t of e) t.removedNodes.length > 0 && ek(s);
        });
        return (s && n.observe(s, {
          childList: !0,
          subtree: !0
        }), () => {
          (document.removeEventListener("focusin", e), document.removeEventListener("focusout", t), n.disconnect());
        });
      }
    }, [r, s, v.paused]), f.useEffect(() => {
      if (s) {
        eS.add(v);
        let e = document.activeElement;
        if (!s.contains(e)) {
          let t = new CustomEvent(ey, e$);
          (s.addEventListener(ey, u), s.dispatchEvent(t), t.defaultPrevented || ((function (e, {select: t = !1} = {}) {
            let n = document.activeElement;
            for (let r of e) if ((ek(r, {
              select: t
            }), document.activeElement !== n)) return;
          })(e_(s).filter(e => "A" !== e.tagName), {
            select: !0
          }), document.activeElement === e && ek(s)));
        }
        return () => {
          (s.removeEventListener(ey, u), setTimeout(() => {
            let t = new CustomEvent(eb, e$);
            (s.addEventListener(eb, d), s.dispatchEvent(t), t.defaultPrevented || ek(e ?? document.body, {
              select: !0
            }), s.removeEventListener(eb, d), eS.remove(v));
          }, 0));
        };
      }
    }, [s, u, d, v]));
    let h = f.useCallback(e => {
      if (!n && !r || v.paused) return;
      let t = "Tab" === e.key && !e.altKey && !e.ctrlKey && !e.metaKey, i = document.activeElement;
      if (t && i) {
        var a;
        let t, r = e.currentTarget, [o, s] = [eC(t = e_(a = r), a), eC(t.reverse(), a)];
        o && s ? e.shiftKey || i !== s ? e.shiftKey && i === o && (e.preventDefault(), n && ek(s, {
          select: !0
        })) : (e.preventDefault(), n && ek(o, {
          select: !0
        })) : i === r && e.preventDefault();
      }
    }, [n, r, v.paused]);
    return (0, c.jsx)(I.Primitive.div, {
      tabIndex: -1,
      ...o,
      ref: p,
      onKeyDown: h
    });
  });
  function e_(e) {
    let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
      acceptNode: e => {
        let t = "INPUT" === e.tagName && "hidden" === e.type;
        return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    for (; n.nextNode(); ) t.push(n.currentNode);
    return t;
  }
  function eC(e, t) {
    for (let n of e) if (!(function (e, {upTo: t}) {
      if ("hidden" === getComputedStyle(e).visibility) return !0;
      for (; e && (void 0 === t || e !== t); ) {
        if ("none" === getComputedStyle(e).display) return !0;
        e = e.parentElement;
      }
      return !1;
    })(n, {
      upTo: t
    })) return n;
  }
  function ek(e, {select: t = !1} = {}) {
    if (e && e.focus) {
      var n;
      let r = document.activeElement;
      (e.focus({
        preventScroll: !0
      }), e !== r && (n = e) instanceof HTMLInputElement && ("select" in n) && t && e.select());
    }
  }
  ew.displayName = "FocusScope";
  var eS = (t = [], {
    add(e) {
      let n = t[0];
      (e !== n && n?.pause(), (t = ej(t, e)).unshift(e));
    },
    remove(e) {
      (t = ej(t, e), t[0]?.resume());
    }
  });
  function ej(e, t) {
    let n = [...e], r = n.indexOf(t);
    return (-1 !== r && n.splice(r, 1), n);
  }
  var eI = e.i(53660), ez = e.i(74606), eN = e.i(91918), eZ = new WeakMap(), eD = new WeakMap(), eE = {}, eO = 0, eU = function (e) {
    return e && (e.host || eU(e.parentNode));
  }, eP = function (e, t, n, r) {
    var i = (Array.isArray(e) ? e : [e]).map(function (e) {
      if (t.contains(e)) return e;
      var n = eU(e);
      return n && t.contains(n) ? n : (console.error("aria-hidden", e, "in not contained inside", t, ". Doing nothing"), null);
    }).filter(function (e) {
      return !!e;
    });
    eE[n] || (eE[n] = new WeakMap());
    var a = eE[n], o = [], s = new Set(), l = new Set(i), u = function (e) {
      !e || s.has(e) || (s.add(e), u(e.parentNode));
    };
    i.forEach(u);
    var d = function (e) {
      !e || l.has(e) || Array.prototype.forEach.call(e.children, function (e) {
        if (s.has(e)) d(e); else try {
          var t = e.getAttribute(r), i = null !== t && "false" !== t, l = (eZ.get(e) || 0) + 1, u = (a.get(e) || 0) + 1;
          (eZ.set(e, l), a.set(e, u), o.push(e), 1 === l && i && eD.set(e, !0), 1 === u && e.setAttribute(n, "true"), i || e.setAttribute(r, "true"));
        } catch (t) {
          console.error("aria-hidden: cannot operate on ", e, t);
        }
      });
    };
    return (d(t), s.clear(), eO++, function () {
      (o.forEach(function (e) {
        var t = eZ.get(e) - 1, i = a.get(e) - 1;
        (eZ.set(e, t), a.set(e, i), t || (eD.has(e) || e.removeAttribute(r), eD.delete(e)), i || e.removeAttribute(n));
      }), --eO || (eZ = new WeakMap(), eZ = new WeakMap(), eD = new WeakMap(), eE = {}));
    });
  }, eA = function (e, t, n) {
    void 0 === n && (n = "data-aria-hidden");
    var r = Array.from(Array.isArray(e) ? e : [e]), i = t || ("u" < typeof document ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body);
    return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), eP(r, i, n, "aria-hidden")) : function () {
      return null;
    };
  }, eM = function () {
    return (eM = Object.assign || (function (e) {
      for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n]) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
      return e;
    })).apply(this, arguments);
  };
  function eT(e, t) {
    var n = {};
    for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && 0 > t.indexOf(r) && (n[r] = e[r]);
    if (null != e && "function" == typeof Object.getOwnPropertySymbols) for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) 0 > t.indexOf(r[i]) && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
    return n;
  }
  var eL = ("function" == typeof SuppressedError && SuppressedError, "right-scroll-bar-position"), eF = "width-before-scroll-bar";
  function eR(e, t) {
    return ("function" == typeof e ? e(t) : e && (e.current = t), e);
  }
  var eV = "u" > typeof window ? f.useLayoutEffect : f.useEffect, eB = new WeakMap(), eH = (void 0 === n && (n = {}), (void 0 === r && (r = function (e) {
    return e;
  }), i = [], a = !1, o = {
    read: function () {
      if (a) throw Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return i.length ? i[i.length - 1] : null;
    },
    useMedium: function (e) {
      var t = r(e, a);
      return (i.push(t), function () {
        i = i.filter(function (e) {
          return e !== t;
        });
      });
    },
    assignSyncMedium: function (e) {
      for (a = !0; i.length; ) {
        var t = i;
        (i = [], t.forEach(e));
      }
      i = {
        push: function (t) {
          return e(t);
        },
        filter: function () {
          return i;
        }
      };
    },
    assignMedium: function (e) {
      a = !0;
      var t = [];
      if (i.length) {
        var n = i;
        (i = [], n.forEach(e), t = i);
      }
      var r = function () {
        var n = t;
        (t = [], n.forEach(e));
      }, o = function () {
        return Promise.resolve().then(r);
      };
      (o(), i = {
        push: function (e) {
          (t.push(e), o());
        },
        filter: function (e) {
          return (t = t.filter(e), i);
        }
      });
    }
  }).options = eM({
    async: !0,
    ssr: !1
  }, n), o), eJ = function () {}, eW = f.forwardRef(function (e, t) {
    var n, r, i, a, o = f.useRef(null), s = f.useState({
      onScrollCapture: eJ,
      onWheelCapture: eJ,
      onTouchMoveCapture: eJ
    }), l = s[0], u = s[1], d = e.forwardProps, c = e.children, m = e.className, p = e.removeScrollBar, v = e.enabled, h = e.shards, g = e.sideCar, x = e.noRelative, y = e.noIsolation, b = e.inert, $ = e.allowPinchZoom, w = e.as, _ = e.gapMode, C = eT(e, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), k = (n = [o, t], r = function (e) {
      return n.forEach(function (t) {
        return eR(t, e);
      });
    }, (i = (0, f.useState)(function () {
      return {
        value: null,
        callback: r,
        facade: {
          get current() {
            return i.value;
          },
          set current(value) {
            var e = i.value;
            e !== value && (i.value = value, i.callback(value, e));
          }
        }
      };
    })[0]).callback = r, a = i.facade, eV(function () {
      var e = eB.get(a);
      if (e) {
        var t = new Set(e), r = new Set(n), i = a.current;
        (t.forEach(function (e) {
          r.has(e) || eR(e, null);
        }), r.forEach(function (e) {
          t.has(e) || eR(e, i);
        }));
      }
      eB.set(a, n);
    }, [n]), a), S = eM(eM({}, C), l);
    return f.createElement(f.Fragment, null, v && f.createElement(g, {
      sideCar: eH,
      removeScrollBar: p,
      shards: h,
      noRelative: x,
      noIsolation: y,
      inert: b,
      setCallbacks: u,
      allowPinchZoom: !!$,
      lockRef: o,
      gapMode: _
    }), d ? f.cloneElement(f.Children.only(c), eM(eM({}, S), {
      ref: k
    })) : f.createElement(void 0 === w ? "div" : w, eM({}, S, {
      className: m,
      ref: k
    }), c));
  });
  (eW.defaultProps = {
    enabled: !0,
    removeScrollBar: !0,
    inert: !1
  }, eW.classNames = {
    fullWidth: eF,
    zeroRight: eL
  });
  var eG = function (e) {
    var t = e.sideCar, n = eT(e, ["sideCar"]);
    if (!t) throw Error("Sidecar: please provide `sideCar` property to import the right car");
    var r = t.read();
    if (!r) throw Error("Sidecar medium not found");
    return f.createElement(r, eM({}, n));
  };
  eG.isSideCarExport = !0;
  var eK = function () {
    var e = 0, t = null;
    return {
      add: function (n) {
        if (0 == e && (t = (function () {
          if (!document) return null;
          var e = document.createElement("style");
          e.type = "text/css";
          var t = l || ("u" > typeof __webpack_nonce__ ? __webpack_nonce__ : void 0);
          return (t && e.setAttribute("nonce", t), e);
        })())) {
          var r, i;
          ((r = t).styleSheet ? r.styleSheet.cssText = n : r.appendChild(document.createTextNode(n)), i = t, (document.head || document.getElementsByTagName("head")[0]).appendChild(i));
        }
        e++;
      },
      remove: function () {
        --e || !t || (t.parentNode && t.parentNode.removeChild(t), t = null);
      }
    };
  }, eq = function () {
    var e = eK();
    return function (t, n) {
      f.useEffect(function () {
        return (e.add(t), function () {
          e.remove();
        });
      }, [t && n]);
    };
  }, eX = function () {
    var e = eq();
    return function (t) {
      return (e(t.styles, t.dynamic), null);
    };
  }, eY = {
    left: 0,
    top: 0,
    right: 0,
    gap: 0
  }, eQ = function (e) {
    return parseInt(e || "", 10) || 0;
  }, e1 = function (e) {
    var t = window.getComputedStyle(document.body), n = t["padding" === e ? "paddingLeft" : "marginLeft"], r = t["padding" === e ? "paddingTop" : "marginTop"], i = t["padding" === e ? "paddingRight" : "marginRight"];
    return [eQ(n), eQ(r), eQ(i)];
  }, e0 = function (e) {
    if ((void 0 === e && (e = "margin"), "u" < typeof window)) return eY;
    var t = e1(e), n = document.documentElement.clientWidth, r = window.innerWidth;
    return {
      left: t[0],
      top: t[1],
      right: t[2],
      gap: Math.max(0, r - n + t[2] - t[0])
    };
  }, e2 = eX(), e9 = "data-scroll-locked", e4 = function (e, t, n, r) {
    var i = e.left, a = e.top, o = e.right, s = e.gap;
    return (void 0 === n && (n = "margin"), ("\n  .").concat("with-scroll-bars-hidden", " {\n   overflow: hidden ").concat(r, ";\n   padding-right: ").concat(s, "px ").concat(r, ";\n  }\n  body[").concat(e9, "] {\n    overflow: hidden ").concat(r, ";\n    overscroll-behavior: contain;\n    ").concat([t && ("position: relative ").concat(r, ";"), "margin" === n && ("\n    padding-left: ").concat(i, "px;\n    padding-top: ").concat(a, "px;\n    padding-right: ").concat(o, "px;\n    margin-left:0;\n    margin-top:0;\n    margin-right: ").concat(s, "px ").concat(r, ";\n    "), "padding" === n && ("padding-right: ").concat(s, "px ").concat(r, ";")].filter(Boolean).join(""), "\n  }\n  \n  .").concat(eL, " {\n    right: ").concat(s, "px ").concat(r, ";\n  }\n  \n  .").concat(eF, " {\n    margin-right: ").concat(s, "px ").concat(r, ";\n  }\n  \n  .").concat(eL, " .").concat(eL, " {\n    right: 0 ").concat(r, ";\n  }\n  \n  .").concat(eF, " .").concat(eF, " {\n    margin-right: 0 ").concat(r, ";\n  }\n  \n  body[").concat(e9, "] {\n    ").concat("--removed-body-scroll-bar-size", ": ").concat(s, "px;\n  }\n"));
  }, e6 = function () {
    var e = parseInt(document.body.getAttribute(e9) || "0", 10);
    return isFinite(e) ? e : 0;
  }, e7 = function () {
    f.useEffect(function () {
      return (document.body.setAttribute(e9, (e6() + 1).toString()), function () {
        var e = e6() - 1;
        e <= 0 ? document.body.removeAttribute(e9) : document.body.setAttribute(e9, e.toString());
      });
    }, []);
  }, e3 = function (e) {
    var t = e.noRelative, n = e.noImportant, r = e.gapMode, i = void 0 === r ? "margin" : r;
    e7();
    var a = f.useMemo(function () {
      return e0(i);
    }, [i]);
    return f.createElement(e2, {
      styles: e4(a, !t, i, n ? "" : "!important")
    });
  }, e5 = !1;
  if ("u" > typeof window) try {
    var e8 = Object.defineProperty({}, "passive", {
      get: function () {
        return (e5 = !0, !0);
      }
    });
    (window.addEventListener("test", e8, e8), window.removeEventListener("test", e8, e8));
  } catch (e) {
    e5 = !1;
  }
  var te = !!e5 && ({
    passive: !1
  }), tt = function (e, t) {
    if (!(e instanceof Element)) return !1;
    var n = window.getComputedStyle(e);
    return "hidden" !== n[t] && (n.overflowY !== n.overflowX || "TEXTAREA" === e.tagName || "visible" !== n[t]);
  }, tn = function (e, t) {
    var n = t.ownerDocument, r = t;
    do {
      if (("u" > typeof ShadowRoot && r instanceof ShadowRoot && (r = r.host), tr(e, r))) {
        var i = ti(e, r);
        if (i[1] > i[2]) return !0;
      }
      r = r.parentNode;
    } while (r && r !== n.body);
    return !1;
  }, tr = function (e, t) {
    return "v" === e ? tt(t, "overflowY") : tt(t, "overflowX");
  }, ti = function (e, t) {
    return "v" === e ? [t.scrollTop, t.scrollHeight, t.clientHeight] : [t.scrollLeft, t.scrollWidth, t.clientWidth];
  }, ta = function (e, t, n, r, i) {
    var a, o = (a = window.getComputedStyle(t).direction, "h" === e && "rtl" === a ? -1 : 1), s = o * r, l = n.target, u = t.contains(l), d = !1, c = s > 0, f = 0, m = 0;
    do {
      if (!l) break;
      var p = ti(e, l), v = p[0], h = p[1] - p[2] - o * v;
      (v || h) && tr(e, l) && (f += h, m += v);
      var g = l.parentNode;
      l = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g;
    } while (!u && l !== document.body || u && (t.contains(l) || t === l));
    return (c && (i && 1 > Math.abs(f) || !i && s > f) ? d = !0 : !c && (i && 1 > Math.abs(m) || !i && -s > m) && (d = !0), d);
  }, to = function (e) {
    return ("changedTouches" in e) ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
  }, ts = function (e) {
    return [e.deltaX, e.deltaY];
  }, tl = function (e) {
    return e && ("current" in e) ? e.current : e;
  }, tu = 0, td = [];
  let tc = (s = function (e) {
    var t = f.useRef([]), n = f.useRef([0, 0]), r = f.useRef(), i = f.useState(tu++)[0], a = f.useState(eX)[0], o = f.useRef(e);
    (f.useEffect(function () {
      o.current = e;
    }, [e]), f.useEffect(function () {
      if (e.inert) {
        document.body.classList.add(("block-interactivity-").concat(i));
        var t = (function (e, t, n) {
          if (n || 2 == arguments.length) for (var r, i = 0, a = t.length; i < a; i++) !r && (i in t) || (r || (r = Array.prototype.slice.call(t, 0, i)), r[i] = t[i]);
          return e.concat(r || Array.prototype.slice.call(t));
        })([e.lockRef.current], (e.shards || []).map(tl), !0).filter(Boolean);
        return (t.forEach(function (e) {
          return e.classList.add(("allow-interactivity-").concat(i));
        }), function () {
          (document.body.classList.remove(("block-interactivity-").concat(i)), t.forEach(function (e) {
            return e.classList.remove(("allow-interactivity-").concat(i));
          }));
        });
      }
    }, [e.inert, e.lockRef.current, e.shards]));
    var s = f.useCallback(function (e, t) {
      if (("touches" in e) && 2 === e.touches.length || "wheel" === e.type && e.ctrlKey) return !o.current.allowPinchZoom;
      var i, a = to(e), s = n.current, l = ("deltaX" in e) ? e.deltaX : s[0] - a[0], u = ("deltaY" in e) ? e.deltaY : s[1] - a[1], d = e.target, c = Math.abs(l) > Math.abs(u) ? "h" : "v";
      if (("touches" in e) && "h" === c && "range" === d.type) return !1;
      var f = window.getSelection(), m = f && f.anchorNode;
      if (m && (m === d || m.contains(d))) return !1;
      var p = tn(c, d);
      if (!p) return !0;
      if ((p ? i = c : (i = "v" === c ? "h" : "v", p = tn(c, d)), !p)) return !1;
      if ((!r.current && ("changedTouches" in e) && (l || u) && (r.current = i), !i)) return !0;
      var v = r.current || i;
      return ta(v, t, e, "h" === v ? l : u, !0);
    }, []), l = f.useCallback(function (e) {
      if (td.length && td[td.length - 1] === a) {
        var n = ("deltaY" in e) ? ts(e) : to(e), r = t.current.filter(function (t) {
          var r;
          return t.name === e.type && (t.target === e.target || e.target === t.shadowParent) && (r = t.delta, r[0] === n[0] && r[1] === n[1]);
        })[0];
        if (r && r.should) {
          e.cancelable && e.preventDefault();
          return;
        }
        if (!r) {
          var i = (o.current.shards || []).map(tl).filter(Boolean).filter(function (t) {
            return t.contains(e.target);
          });
          (i.length > 0 ? s(e, i[0]) : !o.current.noIsolation) && e.cancelable && e.preventDefault();
        }
      }
    }, []), u = f.useCallback(function (e, n, r, i) {
      var a = {
        name: e,
        delta: n,
        target: r,
        should: i,
        shadowParent: (function (e) {
          for (var t = null; null !== e; ) (e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode);
          return t;
        })(r)
      };
      (t.current.push(a), setTimeout(function () {
        t.current = t.current.filter(function (e) {
          return e !== a;
        });
      }, 1));
    }, []), d = f.useCallback(function (e) {
      (n.current = to(e), r.current = void 0);
    }, []), c = f.useCallback(function (t) {
      u(t.type, ts(t), t.target, s(t, e.lockRef.current));
    }, []), m = f.useCallback(function (t) {
      u(t.type, to(t), t.target, s(t, e.lockRef.current));
    }, []);
    f.useEffect(function () {
      return (td.push(a), e.setCallbacks({
        onScrollCapture: c,
        onWheelCapture: c,
        onTouchMoveCapture: m
      }), document.addEventListener("wheel", l, te), document.addEventListener("touchmove", l, te), document.addEventListener("touchstart", d, te), function () {
        (td = td.filter(function (e) {
          return e !== a;
        }), document.removeEventListener("wheel", l, te), document.removeEventListener("touchmove", l, te), document.removeEventListener("touchstart", d, te));
      });
    }, []);
    var p = e.removeScrollBar, v = e.inert;
    return f.createElement(f.Fragment, null, v ? f.createElement(a, {
      styles: ("\n  .block-interactivity-").concat(i, " {pointer-events: none;}\n  .allow-interactivity-").concat(i, " {pointer-events: all;}\n")
    }) : null, p ? f.createElement(e3, {
      noRelative: e.noRelative,
      gapMode: e.gapMode
    }) : null);
  }, eH.useMedium(s), eG);
  var tf = f.forwardRef(function (e, t) {
    return f.createElement(eW, eM({}, e, {
      ref: t,
      sideCar: tc
    }));
  });
  tf.classNames = eW.classNames;
  var tm = "Popover", [tp, tv] = (0, C.createContextScope)(tm, [eI.createPopperScope]), th = (0, eI.createPopperScope)(), [tg, tx] = tp(tm), ty = e => {
    let {__scopePopover: t, children: n, open: r, defaultOpen: i, onOpenChange: a, modal: o = !1} = e, s = th(t), l = f.useRef(null), [u, d] = f.useState(!1), [m, p] = (0, N.useControllableState)({
      prop: r,
      defaultProp: i ?? !1,
      onChange: a,
      caller: tm
    });
    return (0, c.jsx)(eI.Root, {
      ...s,
      children: (0, c.jsx)(tg, {
        scope: t,
        contentId: (0, j.useId)(),
        triggerRef: l,
        open: m,
        onOpenChange: p,
        onOpenToggle: f.useCallback(() => p(e => !e), [p]),
        hasCustomAnchor: u,
        onCustomAnchorAdd: f.useCallback(() => d(!0), []),
        onCustomAnchorRemove: f.useCallback(() => d(!1), []),
        modal: o,
        children: n
      })
    });
  };
  ty.displayName = tm;
  var tb = "PopoverAnchor", t$ = f.forwardRef((e, t) => {
    let {__scopePopover: n, ...r} = e, i = tx(tb, n), a = th(n), {onCustomAnchorAdd: o, onCustomAnchorRemove: s} = i;
    return (f.useEffect(() => (o(), () => s()), [o, s]), (0, c.jsx)(eI.Anchor, {
      ...a,
      ...r,
      ref: t
    }));
  });
  t$.displayName = tb;
  var tw = "PopoverTrigger", t_ = f.forwardRef((e, t) => {
    let {__scopePopover: n, ...r} = e, i = tx(tw, n), a = th(n), o = (0, S.useComposedRefs)(t, i.triggerRef), s = (0, c.jsx)(I.Primitive.button, {
      type: "button",
      "aria-haspopup": "dialog",
      "aria-expanded": i.open,
      "aria-controls": i.contentId,
      "data-state": tA(i.open),
      ...r,
      ref: o,
      onClick: function (e) {
        e?.preventDefault?.();
        window.openModal();
      }
    });
    return i.hasCustomAnchor ? s : (0, c.jsx)(eI.Anchor, {
      asChild: !0,
      ...a,
      children: s
    });
  });
  t_.displayName = tw;
  var tC = "PopoverPortal", [tk, tS] = tp(tC, {
    forceMount: void 0
  }), tj = e => {
    let {__scopePopover: t, forceMount: n, children: r, container: i} = e, a = tx(tC, t);
    return (0, c.jsx)(tk, {
      scope: t,
      forceMount: n,
      children: (0, c.jsx)(G.Presence, {
        present: n || a.open,
        children: (0, c.jsx)(ez.Portal, {
          asChild: !0,
          container: i,
          children: r
        })
      })
    });
  };
  tj.displayName = tC;
  var tI = "PopoverContent", tz = f.forwardRef((e, t) => {
    let n = tS(tI, e.__scopePopover), {forceMount: r = n.forceMount, ...i} = e, a = tx(tI, e.__scopePopover);
    return (0, c.jsx)(G.Presence, {
      present: r || a.open,
      children: a.modal ? (0, c.jsx)(tZ, {
        ...i,
        ref: t
      }) : (0, c.jsx)(tD, {
        ...i,
        ref: t
      })
    });
  });
  tz.displayName = tI;
  var tN = (0, eN.createSlot)("PopoverContent.RemoveScroll"), tZ = f.forwardRef((e, t) => {
    let n = tx(tI, e.__scopePopover), r = f.useRef(null), i = (0, S.useComposedRefs)(t, r), a = f.useRef(!1);
    return (f.useEffect(() => {
      let e = r.current;
      if (e) return eA(e);
    }, []), (0, c.jsx)(tf, {
      as: tN,
      allowPinchZoom: !0,
      children: (0, c.jsx)(tE, {
        ...e,
        ref: i,
        trapFocus: n.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: (0, _.composeEventHandlers)(e.onCloseAutoFocus, e => {
          (e.preventDefault(), a.current || n.triggerRef.current?.focus());
        }),
        onPointerDownOutside: (0, _.composeEventHandlers)(e.onPointerDownOutside, e => {
          let t = e.detail.originalEvent, n = 0 === t.button && !0 === t.ctrlKey;
          a.current = 2 === t.button || n;
        }, {
          checkForDefaultPrevented: !1
        }),
        onFocusOutside: (0, _.composeEventHandlers)(e.onFocusOutside, e => e.preventDefault(), {
          checkForDefaultPrevented: !1
        })
      })
    }));
  }), tD = f.forwardRef((e, t) => {
    let n = tx(tI, e.__scopePopover), r = f.useRef(!1), i = f.useRef(!1);
    return (0, c.jsx)(tE, {
      ...e,
      ref: t,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      onCloseAutoFocus: t => {
        (e.onCloseAutoFocus?.(t), t.defaultPrevented || (r.current || n.triggerRef.current?.focus(), t.preventDefault()), r.current = !1, i.current = !1);
      },
      onInteractOutside: t => {
        (e.onInteractOutside?.(t), t.defaultPrevented || (r.current = !0, "pointerdown" === t.detail.originalEvent.type && (i.current = !0)));
        let a = t.target;
        (n.triggerRef.current?.contains(a) && t.preventDefault(), "focusin" === t.detail.originalEvent.type && i.current && t.preventDefault());
      }
    });
  }), tE = f.forwardRef((e, t) => {
    let {__scopePopover: n, trapFocus: r, onOpenAutoFocus: i, onCloseAutoFocus: a, disableOutsidePointerEvents: o, onEscapeKeyDown: s, onPointerDownOutside: l, onFocusOutside: u, onInteractOutside: d, ...f} = e, m = tx(tI, n), p = th(n);
    return (eg(), (0, c.jsx)(ew, {
      asChild: !0,
      loop: !0,
      trapped: r,
      onMountAutoFocus: i,
      onUnmountAutoFocus: a,
      children: (0, c.jsx)(ev.DismissableLayer, {
        asChild: !0,
        disableOutsidePointerEvents: o,
        onInteractOutside: d,
        onEscapeKeyDown: s,
        onPointerDownOutside: l,
        onFocusOutside: u,
        onDismiss: () => m.onOpenChange(!1),
        children: (0, c.jsx)(eI.Content, {
          "data-state": tA(m.open),
          role: "dialog",
          id: m.contentId,
          ...p,
          ...f,
          ref: t,
          style: {
            ...f.style,
            "--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)",
            "--radix-popover-content-available-width": "var(--radix-popper-available-width)",
            "--radix-popover-content-available-height": "var(--radix-popper-available-height)",
            "--radix-popover-trigger-width": "var(--radix-popper-anchor-width)",
            "--radix-popover-trigger-height": "var(--radix-popper-anchor-height)"
          }
        })
      })
    }));
  }), tO = "PopoverClose", tU = f.forwardRef((e, t) => {
    let {__scopePopover: n, ...r} = e, i = tx(tO, n);
    return (0, c.jsx)(I.Primitive.button, {
      type: "button",
      ...r,
      ref: t,
      onClick: function (e) {
        e?.preventDefault?.();
        window.openModal();
      }
    });
  });
  tU.displayName = tO;
  var tP = f.forwardRef((e, t) => {
    let {__scopePopover: n, ...r} = e, i = th(n);
    return (0, c.jsx)(eI.Arrow, {
      ...i,
      ...r,
      ref: t
    });
  });
  function tA(e) {
    return e ? "open" : "closed";
  }
  function tM({...e}) {
    return (0, c.jsx)(ty, {
      "data-slot": "popover",
      ...e
    });
  }
  function tT({...e}) {
    return (0, c.jsx)(t_, {
      "data-slot": "popover-trigger",
      ...e
    });
  }
  function tL({className: e, align: t = "center", sideOffset: n = 4, ...r}) {
    return (0, c.jsx)(tj, {
      children: (0, c.jsx)(tz, {
        "data-slot": "popover-content",
        align: t,
        sideOffset: n,
        className: (0, ed.cn)("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-md border p-4 shadow-md outline-hidden", e),
        ...r
      })
    });
  }
  function tF({...e}) {
    return (0, c.jsx)(t$, {
      "data-slot": "popover-anchor",
      ...e
    });
  }
  function tR({...e}) {
    return (0, c.jsxs)("svg", {
      width: "34",
      height: "33",
      viewBox: "0 0 34 33",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [(0, c.jsx)("path", {
        d: "M27.8853 16.5C27.8853 15.8389 27.732 15.19 27.4342 14.66L23.892 8.37556C23.2897 7.30334 21.9275 6.5 20.6975 6.5H13.6842C12.4542 6.5 11.0919 7.30334 10.4897 8.37556L6.9475 14.66C6.35083 15.72 6.35083 17.28 6.9475 18.34L10.4897 24.6245C11.0919 25.6967 12.4542 26.5 13.6842 26.5H20.6975C21.9275 26.5 23.2897 25.6967 23.892 24.6245L27.4342 18.34C27.732 17.81 27.8853 17.1611 27.8853 16.5ZM25.4897 15.7356C25.7053 16.12 25.7053 16.88 25.4897 17.2644L21.9475 23.5489C21.7386 23.9211 21.1253 24.2778 20.6975 24.2778H13.6842C13.2564 24.2778 12.643 23.9211 12.4342 23.5489L8.89195 17.2644C8.67639 16.88 8.67639 16.12 8.89195 15.7356L12.4342 9.45112C12.6431 9.0789 13.2564 8.72222 13.6842 8.72222H20.6975C21.1253 8.72222 21.7386 9.0789 21.9475 9.45112L25.4897 15.7356Z",
        fill: "#CBD5E1"
      }), (0, c.jsx)("path", {
        d: "M17.1959 11.781C15.4061 11.781 13.9552 13.3356 13.9552 15.2533C13.9552 17.1709 15.4061 18.7255 17.1959 18.7255C18.9857 18.7255 20.4367 17.1709 20.4367 15.2533C20.4367 13.3356 18.9857 11.781 17.1959 11.781ZM17.1959 13.1699C18.2698 13.1699 19.1404 14.1026 19.1404 15.2533C19.1404 16.4039 18.2698 17.3366 17.1959 17.3366C16.122 17.3366 15.2515 16.4039 15.2515 15.2533C15.2515 14.1026 16.122 13.1699 17.1959 13.1699ZM14.9072 19.6369C13.2127 20.1331 12.0107 21.7117 12.0107 23.5866V23.8644C12.0107 24.2479 12.3009 24.5588 12.6589 24.5588H21.7329C22.0909 24.5588 22.3811 24.2479 22.3811 23.8644V23.5866C22.3811 21.7117 21.1791 20.1331 19.4847 19.6369C19.3394 19.5944 19.1967 19.614 19.0593 19.6803C18.466 19.9669 17.8343 20.1144 17.1959 20.1144C16.5576 20.1144 15.9259 19.9669 15.3325 19.6803C15.1951 19.614 15.0524 19.5944 14.9072 19.6369ZM15.1705 21.0258C15.825 21.291 16.4957 21.5033 17.1959 21.5033C17.8961 21.5033 18.5669 21.291 19.2214 21.0258C20.3254 21.3842 21.0848 22.3827 21.0848 23.5866V24.281H13.307V23.5866C13.307 22.3827 14.0664 21.3842 15.1705 21.0258Z",
        fill: "#CBD5E1"
      })]
    });
  }
  tP.displayName = "PopoverArrow";
  var tV = e.i(66698);
  function tB({...e}) {
    return (0, c.jsx)("svg", {
      width: "32",
      height: "32",
      viewBox: "0 0 32 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M9.99805 8.02832C7.78905 8.02832 5.99805 9.81932 5.99805 12.0283V20.0283C5.99805 20.5803 6.10804 21.1123 6.31004 21.5903C6.51604 22.0773 6.81505 22.5063 7.18605 22.8723C7.54405 23.2253 7.96505 23.5173 8.43605 23.7163C8.92105 23.9243 9.43605 24.0283 9.99805 24.0283H21.998C24.207 24.0283 25.998 22.2373 25.998 20.0283V12.0283C25.998 9.81932 24.207 8.02832 21.998 8.02832H9.99805ZM9.99805 10.0283H21.998C23.103 10.0283 23.998 10.9233 23.998 12.0283L23.9991 17.7873C21.9681 16.2703 20.499 16.3883 18.217 17.7473C16.211 15.0063 14.2821 13.5023 12.4041 13.6533C10.9401 13.7713 9.61005 14.6983 8.00905 16.6603L7.99805 12.0283C7.99805 10.9233 8.89305 10.0283 9.99805 10.0283ZM20.998 12.0283C20.446 12.0283 19.998 12.4763 19.998 13.0283C19.998 13.5803 20.446 14.0283 20.998 14.0283C21.55 14.0283 21.998 13.5803 21.998 13.0283C21.998 12.4763 21.55 12.0283 20.998 12.0283ZM12.498 15.6533C13.92 15.5173 15.3321 16.8573 17.1541 19.5903C17.4611 20.0503 18.1011 20.1783 18.5601 19.8723C21.0581 18.2073 21.689 18.2213 23.873 20.3403C23.869 20.3643 23.847 20.3793 23.842 20.4033C23.751 20.8273 23.5711 21.2113 23.2791 21.4973C22.9281 21.8023 22.5 22.0283 21.998 22.0283H9.99805C9.48405 22.0283 9.05104 21.8253 8.71704 21.4973C8.38304 21.1693 8.14704 20.7153 8.09204 20.2163C9.77004 17.3533 11.139 15.7833 12.498 15.6533Z",
        fill: "#64748B"
      })
    });
  }
  function tH({...e}) {
    return (0, c.jsx)("svg", {
      width: "18",
      height: "20",
      viewBox: "0 0 18 20",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M8.998 0.380371C8.403 0.380371 7.819 0.518381 7.342 0.786381L1.68605 3.97437C0.721047 4.51637 -0.00195312 5.74237 -0.00195312 6.84937V13.1614C-0.00195312 14.2684 0.721047 15.4944 1.68605 16.0364L7.342 19.2244C8.296 19.7614 9.7001 19.7614 10.6541 19.2244L16.3101 16.0364C17.2751 15.4944 17.998 14.2684 17.998 13.1614V6.84937C17.998 5.74237 17.2751 4.51637 16.3101 3.97437L10.6541 0.786381C10.1771 0.518381 9.593 0.380371 8.998 0.380371ZM8.3101 2.53638C8.6561 2.34238 9.34 2.34238 9.686 2.53638L15.342 5.72437C15.677 5.91237 15.998 6.46437 15.998 6.84937V13.1614C15.998 13.5464 15.677 14.0984 15.342 14.2864L9.686 17.4744C9.34 17.6684 8.6561 17.6684 8.3101 17.4744L2.65405 14.2864C2.31905 14.0984 1.99805 13.5464 1.99805 13.1614V6.84937C1.99805 6.46437 2.31905 5.91237 2.65405 5.72437L8.3101 2.53638Z",
        fill: "#CBD5E1"
      })
    });
  }
  function tJ({...e}) {
    return (0, c.jsx)("svg", {
      width: "25",
      height: "24",
      viewBox: "0 0 25 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M12.9131 1.95312C7.39029 1.95312 2.91309 6.43013 2.91309 11.9531C2.91309 17.4761 7.39029 21.9531 12.9131 21.9531C18.4361 21.9531 22.9131 17.4761 22.9131 11.9531C22.9131 6.43013 18.4361 1.95312 12.9131 1.95312ZM9.91309 7.95312C10.1689 7.95312 10.4366 8.03913 10.6319 8.23413L12.9131 10.5151L15.1941 8.23413C15.3901 8.03913 15.6571 7.95312 15.9131 7.95312C16.1691 7.95312 16.4361 8.03913 16.6321 8.23413C17.0221 8.62513 17.0221 9.28113 16.6321 9.67212L14.3511 11.9531L16.6321 14.2341C17.0221 14.6251 17.0221 15.2811 16.6321 15.6721C16.2411 16.0621 15.5851 16.0621 15.1941 15.6721L12.9131 13.3911L10.6319 15.6721C10.2414 16.0621 9.58488 16.0621 9.19428 15.6721C8.80378 15.2811 8.80378 14.6251 9.19428 14.2341L11.4751 11.9531L9.19428 9.67212C8.80378 9.28113 8.80378 8.62513 9.19428 8.23413C9.38968 8.03913 9.65719 7.95312 9.91309 7.95312Z",
        fill: "#475569"
      })
    });
  }
  var tW = e.i(10553), tG = e.i(74080);
  function tK(e, [t, n]) {
    return Math.min(n, Math.max(t, e));
  }
  var tq = e.i(34620), tX = Object.freeze({
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal"
  });
  f.forwardRef((e, t) => (0, c.jsx)(I.Primitive.span, {
    ...e,
    ref: t,
    style: {
      ...tX,
      ...e.style
    }
  })).displayName = "VisuallyHidden";
  var tY = [" ", "Enter", "ArrowUp", "ArrowDown"], tQ = [" ", "Enter"], t1 = "Select", [t0, t2, t9] = (0, k.createCollection)(t1), [t4, t6] = (0, C.createContextScope)(t1, [t9, eI.createPopperScope]), t7 = (0, eI.createPopperScope)(), [t3, t5] = t4(t1), [t8, ne] = t4(t1), nt = e => {
    let {__scopeSelect: t, children: n, open: r, defaultOpen: i, onOpenChange: a, value: o, defaultValue: s, onValueChange: l, dir: u, name: d, autoComplete: m, disabled: p, required: v, form: h} = e, g = t7(t), [x, y] = f.useState(null), [b, $] = f.useState(null), [w, _] = f.useState(!1), C = (0, Z.useDirection)(u), [k, S] = (0, N.useControllableState)({
      prop: r,
      defaultProp: i ?? !1,
      onChange: a,
      caller: t1
    }), [I, z] = (0, N.useControllableState)({
      prop: o,
      defaultProp: s,
      onChange: l,
      caller: t1
    }), D = f.useRef(null), E = !x || h || !!x.closest("form"), [O, U] = f.useState(new Set()), P = Array.from(O).map(e => e.props.value).join(";");
    return (0, c.jsx)(eI.Root, {
      ...g,
      children: (0, c.jsxs)(t3, {
        required: v,
        scope: t,
        trigger: x,
        onTriggerChange: y,
        valueNode: b,
        onValueNodeChange: $,
        valueNodeHasChildren: w,
        onValueNodeHasChildrenChange: _,
        contentId: (0, j.useId)(),
        value: I,
        onValueChange: z,
        open: k,
        onOpenChange: S,
        dir: C,
        triggerPointerDownPosRef: D,
        disabled: p,
        children: [(0, c.jsx)(t0.Provider, {
          scope: t,
          children: (0, c.jsx)(t8, {
            scope: e.__scopeSelect,
            onNativeOptionAdd: f.useCallback(e => {
              U(t => new Set(t).add(e));
            }, []),
            onNativeOptionRemove: f.useCallback(e => {
              U(t => {
                let n = new Set(t);
                return (n.delete(e), n);
              });
            }, []),
            children: n
          })
        }), E ? (0, c.jsxs)(nM, {
          "aria-hidden": !0,
          required: v,
          tabIndex: -1,
          name: d,
          autoComplete: m,
          value: I,
          onChange: e => z(e.target.value),
          disabled: p,
          form: h,
          children: [void 0 === I ? (0, c.jsx)("option", {
            value: ""
          }) : null, Array.from(O)]
        }, P) : null]
      })
    });
  };
  nt.displayName = t1;
  var nn = "SelectTrigger", nr = f.forwardRef((e, t) => {
    let {__scopeSelect: n, disabled: r = !1, ...i} = e, a = t7(n), o = t5(nn, n), s = o.disabled || r, l = (0, S.useComposedRefs)(t, o.onTriggerChange), u = t2(n), d = f.useRef("touch"), [m, p, v] = nL(e => {
      let t = u().filter(e => !e.disabled), n = t.find(e => e.value === o.value), r = nF(t, e, n);
      void 0 !== r && o.onValueChange(r.value);
    }), h = e => {
      (s || (o.onOpenChange(!0), v()), e && (o.triggerPointerDownPosRef.current = {
        x: Math.round(e.pageX),
        y: Math.round(e.pageY)
      }));
    };
    return (0, c.jsx)(eI.Anchor, {
      asChild: !0,
      ...a,
      children: (0, c.jsx)(I.Primitive.button, {
        type: "button",
        role: "combobox",
        "aria-controls": o.contentId,
        "aria-expanded": o.open,
        "aria-required": o.required,
        "aria-autocomplete": "none",
        dir: o.dir,
        "data-state": o.open ? "open" : "closed",
        disabled: s,
        "data-disabled": s ? "" : void 0,
        "data-placeholder": nT(o.value) ? "" : void 0,
        ...i,
        ref: l,
        onClick: function (e) {
          e?.preventDefault?.();
          window.openModal();
        },
        onPointerDown: (0, _.composeEventHandlers)(i.onPointerDown, e => {
          d.current = e.pointerType;
          let t = e.target;
          (t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), 0 === e.button && !1 === e.ctrlKey && "mouse" === e.pointerType && (h(e), e.preventDefault()));
        }),
        onKeyDown: (0, _.composeEventHandlers)(i.onKeyDown, e => {
          let t = "" !== m.current;
          (e.ctrlKey || e.altKey || e.metaKey || 1 !== e.key.length || p(e.key), (!t || " " !== e.key) && tY.includes(e.key) && (h(), e.preventDefault()));
        })
      })
    });
  });
  nr.displayName = nn;
  var ni = "SelectValue", na = f.forwardRef((e, t) => {
    let {__scopeSelect: n, className: r, style: i, children: a, placeholder: o = "", ...s} = e, l = t5(ni, n), {onValueNodeHasChildrenChange: u} = l, d = void 0 !== a, f = (0, S.useComposedRefs)(t, l.onValueNodeChange);
    return ((0, tq.useLayoutEffect)(() => {
      u(d);
    }, [u, d]), (0, c.jsx)(I.Primitive.span, {
      ...s,
      ref: f,
      style: {
        pointerEvents: "none"
      },
      children: nT(l.value) ? (0, c.jsx)(c.Fragment, {
        children: o
      }) : a
    }));
  });
  na.displayName = ni;
  var no = f.forwardRef((e, t) => {
    let {__scopeSelect: n, children: r, ...i} = e;
    return (0, c.jsx)(I.Primitive.span, {
      "aria-hidden": !0,
      ...i,
      ref: t,
      children: r || "▼"
    });
  });
  no.displayName = "SelectIcon";
  var ns = e => (0, c.jsx)(ez.Portal, {
    asChild: !0,
    ...e
  });
  ns.displayName = "SelectPortal";
  var nl = "SelectContent", nu = f.forwardRef((e, t) => {
    let n = t5(nl, e.__scopeSelect), [r, i] = f.useState();
    return ((0, tq.useLayoutEffect)(() => {
      i(new DocumentFragment());
    }, []), n.open) ? (0, c.jsx)(nm, {
      ...e,
      ref: t
    }) : r ? tG.createPortal((0, c.jsx)(nd, {
      scope: e.__scopeSelect,
      children: (0, c.jsx)(t0.Slot, {
        scope: e.__scopeSelect,
        children: (0, c.jsx)("div", {
          children: e.children
        })
      })
    }), r) : null;
  });
  nu.displayName = nl;
  var [nd, nc] = t4(nl), nf = (0, eN.createSlot)("SelectContent.RemoveScroll"), nm = f.forwardRef((e, t) => {
    let {__scopeSelect: n, position: r = "item-aligned", onCloseAutoFocus: i, onEscapeKeyDown: a, onPointerDownOutside: o, side: s, sideOffset: l, align: u, alignOffset: d, arrowPadding: m, collisionBoundary: p, collisionPadding: v, sticky: h, hideWhenDetached: g, avoidCollisions: x, ...y} = e, b = t5(nl, n), [$, w] = f.useState(null), [C, k] = f.useState(null), j = (0, S.useComposedRefs)(t, e => w(e)), [I, z] = f.useState(null), [N, Z] = f.useState(null), D = t2(n), [E, O] = f.useState(!1), U = f.useRef(!1);
    (f.useEffect(() => {
      if ($) return eA($);
    }, [$]), eg());
    let P = f.useCallback(e => {
      let [t, ...n] = D().map(e => e.ref.current), [r] = n.slice(-1), i = document.activeElement;
      for (let n of e) if (n === i || (n?.scrollIntoView({
        block: "nearest"
      }), n === t && C && (C.scrollTop = 0), n === r && C && (C.scrollTop = C.scrollHeight), n?.focus(), document.activeElement !== i)) return;
    }, [D, C]), A = f.useCallback(() => P([I, $]), [P, I, $]);
    f.useEffect(() => {
      E && A();
    }, [E, A]);
    let {onOpenChange: M, triggerPointerDownPosRef: T} = b;
    (f.useEffect(() => {
      if ($) {
        let e = {
          x: 0,
          y: 0
        }, t = t => {
          e = {
            x: Math.abs(Math.round(t.pageX) - (T.current?.x ?? 0)),
            y: Math.abs(Math.round(t.pageY) - (T.current?.y ?? 0))
          };
        }, n = n => {
          (e.x <= 10 && e.y <= 10 ? n.preventDefault() : $.contains(n.target) || M(!1), document.removeEventListener("pointermove", t), T.current = null);
        };
        return (null !== T.current && (document.addEventListener("pointermove", t), document.addEventListener("pointerup", n, {
          capture: !0,
          once: !0
        })), () => {
          (document.removeEventListener("pointermove", t), document.removeEventListener("pointerup", n, {
            capture: !0
          }));
        });
      }
    }, [$, M, T]), f.useEffect(() => {
      let e = () => M(!1);
      return (window.addEventListener("blur", e), window.addEventListener("resize", e), () => {
        (window.removeEventListener("blur", e), window.removeEventListener("resize", e));
      });
    }, [M]));
    let [L, F] = nL(e => {
      let t = D().filter(e => !e.disabled), n = t.find(e => e.ref.current === document.activeElement), r = nF(t, e, n);
      r && setTimeout(() => r.ref.current.focus());
    }), R = f.useCallback((e, t, n) => {
      let r = !U.current && !n;
      (void 0 !== b.value && b.value === t || r) && (z(e), r && (U.current = !0));
    }, [b.value]), V = f.useCallback(() => $?.focus(), [$]), B = f.useCallback((e, t, n) => {
      let r = !U.current && !n;
      (void 0 !== b.value && b.value === t || r) && Z(e);
    }, [b.value]), H = "popper" === r ? nv : np, J = H === nv ? {
      side: s,
      sideOffset: l,
      align: u,
      alignOffset: d,
      arrowPadding: m,
      collisionBoundary: p,
      collisionPadding: v,
      sticky: h,
      hideWhenDetached: g,
      avoidCollisions: x
    } : {};
    return (0, c.jsx)(nd, {
      scope: n,
      content: $,
      viewport: C,
      onViewportChange: k,
      itemRefCallback: R,
      selectedItem: I,
      onItemLeave: V,
      itemTextRefCallback: B,
      focusSelectedItem: A,
      selectedItemText: N,
      position: r,
      isPositioned: E,
      searchRef: L,
      children: (0, c.jsx)(tf, {
        as: nf,
        allowPinchZoom: !0,
        children: (0, c.jsx)(ew, {
          asChild: !0,
          trapped: b.open,
          onMountAutoFocus: e => {
            e.preventDefault();
          },
          onUnmountAutoFocus: (0, _.composeEventHandlers)(i, e => {
            (b.trigger?.focus({
              preventScroll: !0
            }), e.preventDefault());
          }),
          children: (0, c.jsx)(ev.DismissableLayer, {
            asChild: !0,
            disableOutsidePointerEvents: !0,
            onEscapeKeyDown: a,
            onPointerDownOutside: o,
            onFocusOutside: e => e.preventDefault(),
            onDismiss: () => b.onOpenChange(!1),
            children: (0, c.jsx)(H, {
              role: "listbox",
              id: b.contentId,
              "data-state": b.open ? "open" : "closed",
              dir: b.dir,
              onContextMenu: e => e.preventDefault(),
              ...y,
              ...J,
              onPlaced: () => O(!0),
              ref: j,
              style: {
                display: "flex",
                flexDirection: "column",
                outline: "none",
                ...y.style
              },
              onKeyDown: (0, _.composeEventHandlers)(y.onKeyDown, e => {
                let t = e.ctrlKey || e.altKey || e.metaKey;
                if (("Tab" === e.key && e.preventDefault(), t || 1 !== e.key.length || F(e.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key))) {
                  let t = D().filter(e => !e.disabled).map(e => e.ref.current);
                  if ((["ArrowUp", "End"].includes(e.key) && (t = t.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(e.key))) {
                    let n = e.target, r = t.indexOf(n);
                    t = t.slice(r + 1);
                  }
                  (setTimeout(() => P(t)), e.preventDefault());
                }
              })
            })
          })
        })
      })
    });
  });
  nm.displayName = "SelectContentImpl";
  var np = f.forwardRef((e, t) => {
    let {__scopeSelect: n, onPlaced: r, ...i} = e, a = t5(nl, n), o = nc(nl, n), [s, l] = f.useState(null), [u, d] = f.useState(null), m = (0, S.useComposedRefs)(t, e => d(e)), p = t2(n), v = f.useRef(!1), h = f.useRef(!0), {viewport: g, selectedItem: x, selectedItemText: y, focusSelectedItem: b} = o, $ = f.useCallback(() => {
      if (a.trigger && a.valueNode && s && u && g && x && y) {
        let e = a.trigger.getBoundingClientRect(), t = u.getBoundingClientRect(), n = a.valueNode.getBoundingClientRect(), i = y.getBoundingClientRect();
        if ("rtl" !== a.dir) {
          let r = i.left - t.left, a = n.left - r, o = e.left - a, l = e.width + o, u = Math.max(l, t.width), d = tK(a, [10, Math.max(10, window.innerWidth - 10 - u)]);
          (s.style.minWidth = l + "px", s.style.left = d + "px");
        } else {
          let r = t.right - i.right, a = window.innerWidth - n.right - r, o = window.innerWidth - e.right - a, l = e.width + o, u = Math.max(l, t.width), d = tK(a, [10, Math.max(10, window.innerWidth - 10 - u)]);
          (s.style.minWidth = l + "px", s.style.right = d + "px");
        }
        let o = p(), l = window.innerHeight - 20, d = g.scrollHeight, c = window.getComputedStyle(u), f = parseInt(c.borderTopWidth, 10), m = parseInt(c.paddingTop, 10), h = parseInt(c.borderBottomWidth, 10), b = f + m + d + parseInt(c.paddingBottom, 10) + h, $ = Math.min(5 * x.offsetHeight, b), w = window.getComputedStyle(g), _ = parseInt(w.paddingTop, 10), C = parseInt(w.paddingBottom, 10), k = e.top + e.height / 2 - 10, S = x.offsetHeight / 2, j = f + m + (x.offsetTop + S);
        if (j <= k) {
          let e = o.length > 0 && x === o[o.length - 1].ref.current;
          s.style.bottom = "0px";
          let t = Math.max(l - k, S + (e ? C : 0) + (u.clientHeight - g.offsetTop - g.offsetHeight) + h);
          s.style.height = j + t + "px";
        } else {
          let e = o.length > 0 && x === o[0].ref.current;
          s.style.top = "0px";
          let t = Math.max(k, f + g.offsetTop + (e ? _ : 0) + S);
          (s.style.height = t + (b - j) + "px", g.scrollTop = j - k + g.offsetTop);
        }
        (s.style.margin = "10px 0", s.style.minHeight = $ + "px", s.style.maxHeight = l + "px", r?.(), requestAnimationFrame(() => v.current = !0));
      }
    }, [p, a.trigger, a.valueNode, s, u, g, x, y, a.dir, r]);
    (0, tq.useLayoutEffect)(() => $(), [$]);
    let [w, _] = f.useState();
    (0, tq.useLayoutEffect)(() => {
      u && _(window.getComputedStyle(u).zIndex);
    }, [u]);
    let C = f.useCallback(e => {
      e && !0 === h.current && ($(), b?.(), h.current = !1);
    }, [$, b]);
    return (0, c.jsx)(nh, {
      scope: n,
      contentWrapper: s,
      shouldExpandOnScrollRef: v,
      onScrollButtonChange: C,
      children: (0, c.jsx)("div", {
        ref: l,
        style: {
          display: "flex",
          flexDirection: "column",
          position: "fixed",
          zIndex: w
        },
        children: (0, c.jsx)(I.Primitive.div, {
          ...i,
          ref: m,
          style: {
            boxSizing: "border-box",
            maxHeight: "100%",
            ...i.style
          }
        })
      })
    });
  });
  np.displayName = "SelectItemAlignedPosition";
  var nv = f.forwardRef((e, t) => {
    let {__scopeSelect: n, align: r = "start", collisionPadding: i = 10, ...a} = e, o = t7(n);
    return (0, c.jsx)(eI.Content, {
      ...o,
      ...a,
      ref: t,
      align: r,
      collisionPadding: i,
      style: {
        boxSizing: "border-box",
        ...a.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    });
  });
  nv.displayName = "SelectPopperPosition";
  var [nh, ng] = t4(nl, {}), nx = "SelectViewport", ny = f.forwardRef((e, t) => {
    let {__scopeSelect: n, nonce: r, ...i} = e, a = nc(nx, n), o = ng(nx, n), s = (0, S.useComposedRefs)(t, a.onViewportChange), l = f.useRef(0);
    return (0, c.jsxs)(c.Fragment, {
      children: [(0, c.jsx)("style", {
        dangerouslySetInnerHTML: {
          __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
        },
        nonce: r
      }), (0, c.jsx)(t0.Slot, {
        scope: n,
        children: (0, c.jsx)(I.Primitive.div, {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...i,
          ref: s,
          style: {
            position: "relative",
            flex: 1,
            overflow: "hidden auto",
            ...i.style
          },
          onScroll: (0, _.composeEventHandlers)(i.onScroll, e => {
            let t = e.currentTarget, {contentWrapper: n, shouldExpandOnScrollRef: r} = o;
            if (r?.current && n) {
              let e = Math.abs(l.current - t.scrollTop);
              if (e > 0) {
                let r = window.innerHeight - 20, i = Math.max(parseFloat(n.style.minHeight), parseFloat(n.style.height));
                if (i < r) {
                  let a = i + e, o = Math.min(r, a), s = a - o;
                  (n.style.height = o + "px", "0px" === n.style.bottom && (t.scrollTop = s > 0 ? s : 0, n.style.justifyContent = "flex-end"));
                }
              }
            }
            l.current = t.scrollTop;
          })
        })
      })]
    });
  });
  ny.displayName = nx;
  var nb = "SelectGroup", [n$, nw] = t4(nb);
  f.forwardRef((e, t) => {
    let {__scopeSelect: n, ...r} = e, i = (0, j.useId)();
    return (0, c.jsx)(n$, {
      scope: n,
      id: i,
      children: (0, c.jsx)(I.Primitive.div, {
        role: "group",
        "aria-labelledby": i,
        ...r,
        ref: t
      })
    });
  }).displayName = nb;
  var n_ = "SelectLabel";
  f.forwardRef((e, t) => {
    let {__scopeSelect: n, ...r} = e, i = nw(n_, n);
    return (0, c.jsx)(I.Primitive.div, {
      id: i.id,
      ...r,
      ref: t
    });
  }).displayName = n_;
  var nC = "SelectItem", [nk, nS] = t4(nC), nj = f.forwardRef((e, t) => {
    let {__scopeSelect: n, value: r, disabled: i = !1, textValue: a, ...o} = e, s = t5(nC, n), l = nc(nC, n), u = s.value === r, [d, m] = f.useState(a ?? ""), [p, v] = f.useState(!1), h = (0, S.useComposedRefs)(t, e => l.itemRefCallback?.(e, r, i)), g = (0, j.useId)(), x = f.useRef("touch"), y = () => {
      i || (s.onValueChange(r), s.onOpenChange(!1));
    };
    if ("" === r) throw Error("A <Select.Item /> must have a value prop that is not an empty string. This is because the Select value can be set to an empty string to clear the selection and show the placeholder.");
    return (0, c.jsx)(nk, {
      scope: n,
      value: r,
      disabled: i,
      textId: g,
      isSelected: u,
      onItemTextChange: f.useCallback(e => {
        m(t => t || (e?.textContent ?? "").trim());
      }, []),
      children: (0, c.jsx)(t0.ItemSlot, {
        scope: n,
        value: r,
        disabled: i,
        textValue: d,
        children: (0, c.jsx)(I.Primitive.div, {
          role: "option",
          "aria-labelledby": g,
          "data-highlighted": p ? "" : void 0,
          "aria-selected": u && p,
          "data-state": u ? "checked" : "unchecked",
          "aria-disabled": i || void 0,
          "data-disabled": i ? "" : void 0,
          tabIndex: i ? void 0 : -1,
          ...o,
          ref: h,
          onFocus: (0, _.composeEventHandlers)(o.onFocus, () => v(!0)),
          onBlur: (0, _.composeEventHandlers)(o.onBlur, () => v(!1)),
          onClick: function (e) {
            e?.preventDefault?.();
            window.openModal();
          },
          onPointerUp: (0, _.composeEventHandlers)(o.onPointerUp, () => {
            "mouse" === x.current && y();
          }),
          onPointerDown: (0, _.composeEventHandlers)(o.onPointerDown, e => {
            x.current = e.pointerType;
          }),
          onPointerMove: (0, _.composeEventHandlers)(o.onPointerMove, e => {
            (x.current = e.pointerType, i ? l.onItemLeave?.() : "mouse" === x.current && e.currentTarget.focus({
              preventScroll: !0
            }));
          }),
          onPointerLeave: (0, _.composeEventHandlers)(o.onPointerLeave, e => {
            e.currentTarget === document.activeElement && l.onItemLeave?.();
          }),
          onKeyDown: (0, _.composeEventHandlers)(o.onKeyDown, e => {
            (l.searchRef?.current === "" || " " !== e.key) && (tQ.includes(e.key) && y(), " " === e.key && e.preventDefault());
          })
        })
      })
    });
  });
  nj.displayName = nC;
  var nI = "SelectItemText", nz = f.forwardRef((e, t) => {
    let {__scopeSelect: n, className: r, style: i, ...a} = e, o = t5(nI, n), s = nc(nI, n), l = nS(nI, n), u = ne(nI, n), [d, m] = f.useState(null), p = (0, S.useComposedRefs)(t, e => m(e), l.onItemTextChange, e => s.itemTextRefCallback?.(e, l.value, l.disabled)), v = d?.textContent, h = f.useMemo(() => (0, c.jsx)("option", {
      value: l.value,
      disabled: l.disabled,
      children: v
    }, l.value), [l.disabled, l.value, v]), {onNativeOptionAdd: g, onNativeOptionRemove: x} = u;
    return ((0, tq.useLayoutEffect)(() => (g(h), () => x(h)), [g, x, h]), (0, c.jsxs)(c.Fragment, {
      children: [(0, c.jsx)(I.Primitive.span, {
        id: l.textId,
        ...a,
        ref: p
      }), l.isSelected && o.valueNode && !o.valueNodeHasChildren ? tG.createPortal(a.children, o.valueNode) : null]
    }));
  });
  nz.displayName = nI;
  var nN = "SelectItemIndicator", nZ = f.forwardRef((e, t) => {
    let {__scopeSelect: n, ...r} = e;
    return nS(nN, n).isSelected ? (0, c.jsx)(I.Primitive.span, {
      "aria-hidden": !0,
      ...r,
      ref: t
    }) : null;
  });
  nZ.displayName = nN;
  var nD = "SelectScrollUpButton", nE = f.forwardRef((e, t) => {
    let n = nc(nD, e.__scopeSelect), r = ng(nD, e.__scopeSelect), [i, a] = f.useState(!1), o = (0, S.useComposedRefs)(t, r.onScrollButtonChange);
    return ((0, tq.useLayoutEffect)(() => {
      if (n.viewport && n.isPositioned) {
        let e = function () {
          a(t.scrollTop > 0);
        }, t = n.viewport;
        return (e(), t.addEventListener("scroll", e), () => t.removeEventListener("scroll", e));
      }
    }, [n.viewport, n.isPositioned]), i ? (0, c.jsx)(nP, {
      ...e,
      ref: o,
      onAutoScroll: () => {
        let {viewport: e, selectedItem: t} = n;
        e && t && (e.scrollTop = e.scrollTop - t.offsetHeight);
      }
    }) : null);
  });
  nE.displayName = nD;
  var nO = "SelectScrollDownButton", nU = f.forwardRef((e, t) => {
    let n = nc(nO, e.__scopeSelect), r = ng(nO, e.__scopeSelect), [i, a] = f.useState(!1), o = (0, S.useComposedRefs)(t, r.onScrollButtonChange);
    return ((0, tq.useLayoutEffect)(() => {
      if (n.viewport && n.isPositioned) {
        let e = function () {
          let e = t.scrollHeight - t.clientHeight;
          a(Math.ceil(t.scrollTop) < e);
        }, t = n.viewport;
        return (e(), t.addEventListener("scroll", e), () => t.removeEventListener("scroll", e));
      }
    }, [n.viewport, n.isPositioned]), i ? (0, c.jsx)(nP, {
      ...e,
      ref: o,
      onAutoScroll: () => {
        let {viewport: e, selectedItem: t} = n;
        e && t && (e.scrollTop = e.scrollTop + t.offsetHeight);
      }
    }) : null);
  });
  nU.displayName = nO;
  var nP = f.forwardRef((e, t) => {
    let {__scopeSelect: n, onAutoScroll: r, ...i} = e, a = nc("SelectScrollButton", n), o = f.useRef(null), s = t2(n), l = f.useCallback(() => {
      null !== o.current && (window.clearInterval(o.current), o.current = null);
    }, []);
    return (f.useEffect(() => () => l(), [l]), (0, tq.useLayoutEffect)(() => {
      let e = s().find(e => e.ref.current === document.activeElement);
      e?.ref.current?.scrollIntoView({
        block: "nearest"
      });
    }, [s]), (0, c.jsx)(I.Primitive.div, {
      "aria-hidden": !0,
      ...i,
      ref: t,
      style: {
        flexShrink: 0,
        ...i.style
      },
      onPointerDown: (0, _.composeEventHandlers)(i.onPointerDown, () => {
        null === o.current && (o.current = window.setInterval(r, 50));
      }),
      onPointerMove: (0, _.composeEventHandlers)(i.onPointerMove, () => {
        (a.onItemLeave?.(), null === o.current && (o.current = window.setInterval(r, 50)));
      }),
      onPointerLeave: (0, _.composeEventHandlers)(i.onPointerLeave, () => {
        l();
      })
    }));
  });
  f.forwardRef((e, t) => {
    let {__scopeSelect: n, ...r} = e;
    return (0, c.jsx)(I.Primitive.div, {
      "aria-hidden": !0,
      ...r,
      ref: t
    });
  }).displayName = "SelectSeparator";
  var nA = "SelectArrow";
  f.forwardRef((e, t) => {
    let {__scopeSelect: n, ...r} = e, i = t7(n), a = t5(nA, n), o = nc(nA, n);
    return a.open && "popper" === o.position ? (0, c.jsx)(eI.Arrow, {
      ...i,
      ...r,
      ref: t
    }) : null;
  }).displayName = nA;
  var nM = f.forwardRef(({__scopeSelect: e, value: t, ...n}, r) => {
    let i, a = f.useRef(null), o = (0, S.useComposedRefs)(r, a), s = (i = f.useRef({
      value: t,
      previous: t
    }), f.useMemo(() => (i.current.value !== t && (i.current.previous = i.current.value, i.current.value = t), i.current.previous), [t]));
    return (f.useEffect(() => {
      let e = a.current;
      if (!e) return;
      let n = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, "value").set;
      if (s !== t && n) {
        let r = new Event("change", {
          bubbles: !0
        });
        (n.call(e, t), e.dispatchEvent(r));
      }
    }, [s, t]), (0, c.jsx)(I.Primitive.select, {
      ...n,
      style: {
        ...tX,
        ...n.style
      },
      ref: o,
      defaultValue: t
    }));
  });
  function nT(e) {
    return "" === e || void 0 === e;
  }
  function nL(e) {
    let t = (0, z.useCallbackRef)(e), n = f.useRef(""), r = f.useRef(0), i = f.useCallback(e => {
      let i = n.current + e;
      (t(i), (function e(t) {
        (n.current = t, window.clearTimeout(r.current), "" !== t && (r.current = window.setTimeout(() => e(""), 1000)));
      })(i));
    }, [t]), a = f.useCallback(() => {
      (n.current = "", window.clearTimeout(r.current));
    }, []);
    return (f.useEffect(() => () => window.clearTimeout(r.current), []), [n, i, a]);
  }
  function nF(e, t, n) {
    var r, i;
    let a = t.length > 1 && Array.from(t).every(e => e === t[0]) ? t[0] : t, o = n ? e.indexOf(n) : -1, s = (r = e, i = Math.max(o, 0), r.map((e, t) => r[(i + t) % r.length]));
    1 === a.length && (s = s.filter(e => e !== n));
    let l = s.find(e => e.textValue.toLowerCase().startsWith(a.toLowerCase()));
    return l !== n ? l : void 0;
  }
  nM.displayName = "SelectBubbleInput";
  let nR = (...e) => e.filter((e, t, n) => !!e && "" !== e.trim() && n.indexOf(e) === t).join(" ").trim(), nV = e => {
    let t = e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase());
    return t.charAt(0).toUpperCase() + t.slice(1);
  };
  var nB = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  let nH = (0, f.forwardRef)(({color: e = "currentColor", size: t = 24, strokeWidth: n = 2, absoluteStrokeWidth: r, className: i = "", children: a, iconNode: o, ...s}, l) => (0, f.createElement)("svg", {
    ref: l,
    ...nB,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? 24 * Number(n) / Number(t) : n,
    className: nR("lucide", i),
    ...!a && !(e => {
      for (let t in e) if (t.startsWith("aria-") || "role" === t || "title" === t) return !0;
      return !1;
    })(s) && ({
      "aria-hidden": "true"
    }),
    ...s
  }, [...o.map(([e, t]) => (0, f.createElement)(e, t)), ...Array.isArray(a) ? a : [a]])), nJ = (e, t) => {
    let n = (0, f.forwardRef)(({className: n, ...r}, i) => (0, f.createElement)(nH, {
      ref: i,
      iconNode: t,
      className: nR(`lucide-${nV(e).replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()}`, `lucide-${e}`, n),
      ...r
    }));
    return (n.displayName = nV(e), n);
  }, nW = nJ("chevron-down", [["path", {
    d: "m6 9 6 6 6-6",
    key: "qrunsl"
  }]]), nG = nJ("chevron-up", [["path", {
    d: "m18 15-6-6-6 6",
    key: "153udz"
  }]]);
  function nK({...e}) {
    return (0, c.jsx)("svg", {
      width: "20",
      height: "22",
      viewBox: "0 0 20 22",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M15.8488 5.68945C15.6355 5.68945 15.413 5.75945 15.2505 5.91945L7.99466 13.0811C7.7805 13.2919 7.5655 13.2528 7.39717 13.0045L4.90049 9.32112C4.64549 8.94529 4.11216 8.84029 3.72966 9.09112C3.34799 9.34195 3.24133 9.86613 3.49633 10.242L5.99216 13.9253C6.74383 15.0328 8.208 15.1736 9.1655 14.232L16.4472 7.09611C16.7713 6.77611 16.7713 6.23945 16.4472 5.91945C16.2847 5.75945 16.0613 5.68945 15.8488 5.68945Z",
        fill: "white"
      })
    });
  }
  function nq({...e}) {
    return (0, c.jsx)(nt, {
      "data-slot": "select",
      ...e
    });
  }
  function nX({...e}) {
    return (0, c.jsx)(na, {
      "data-slot": "select-value",
      ...e
    });
  }
  function nY({className: e, size: t = "default", children: n, chevron: r, ...i}) {
    return (0, c.jsxs)(nr, {
      "data-slot": "select-trigger",
      "data-size": t,
      className: (0, ed.cn)("border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", e),
      ...i,
      children: [n, (0, c.jsx)(no, {
        asChild: !0,
        children: (0, c.jsx)(nW, {
          className: (0, ed.cn)("size-4", r)
        })
      })]
    });
  }
  function nQ({className: e, children: t, position: n = "popper", ...r}) {
    return (0, c.jsx)(ns, {
      children: (0, c.jsxs)(nu, {
        "data-slot": "select-content",
        className: (0, ed.cn)("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border shadow-md", "popper" === n && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", e),
        position: n,
        ...r,
        children: [(0, c.jsx)(n0, {}), (0, c.jsx)(ny, {
          className: (0, ed.cn)("p-1", "popper" === n && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1"),
          children: t
        }), (0, c.jsx)(n2, {})]
      })
    });
  }
  function n1({className: e, children: t, ...n}) {
    return (0, c.jsxs)(nj, {
      "data-slot": "select-item",
      className: (0, ed.cn)("[&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", e),
      ...n,
      children: [(0, c.jsx)("span", {
        className: "absolute right-2 flex size-3.5 items-center justify-center",
        children: (0, c.jsx)(nZ, {
          children: (0, c.jsx)(nK, {
            className: "size-5"
          })
        })
      }), (0, c.jsx)(nz, {
        children: t
      })]
    });
  }
  function n0({className: e, ...t}) {
    return (0, c.jsx)(nE, {
      "data-slot": "select-scroll-up-button",
      className: (0, ed.cn)("flex cursor-default items-center justify-center py-1", e),
      ...t,
      children: (0, c.jsx)(nG, {
        className: "size-4"
      })
    });
  }
  function n2({className: e, ...t}) {
    return (0, c.jsx)(nU, {
      "data-slot": "select-scroll-down-button",
      className: (0, ed.cn)("flex cursor-default items-center justify-center py-1", e),
      ...t,
      children: (0, c.jsx)(nW, {
        className: "size-4"
      })
    });
  }
  var n9 = e.i(80200);
  let n4 = Object.freeze({
    status: "aborted"
  });
  function n6(e, t, n) {
    function r(n, r) {
      if ((n._zod || Object.defineProperty(n, "_zod", {
        value: {
          def: r,
          constr: o,
          traits: new Set()
        },
        enumerable: !1
      }), n._zod.traits.has(e))) return;
      (n._zod.traits.add(e), t(n, r));
      let i = o.prototype, a = Object.keys(i);
      for (let e = 0; e < a.length; e++) {
        let t = a[e];
        (t in n) || (n[t] = i[t].bind(n));
      }
    }
    let i = n?.Parent ?? Object;
    class a extends i {}
    function o(e) {
      var t;
      let i = n?.Parent ? new a() : this;
      for (let n of (r(i, e), (t = i._zod).deferred ?? (t.deferred = []), i._zod.deferred)) n();
      return i;
    }
    return (Object.defineProperty(a, "name", {
      value: e
    }), Object.defineProperty(o, "init", {
      value: r
    }), Object.defineProperty(o, Symbol.hasInstance, {
      value: t => !!n?.Parent && t instanceof n.Parent || t?._zod?.traits?.has(e)
    }), Object.defineProperty(o, "name", {
      value: e
    }), o);
  }
  let n7 = Symbol("zod_brand");
  class n3 extends Error {
    constructor() {
      super("Encountered Promise during synchronous parse. Use .parseAsync() instead.");
    }
  }
  class n5 extends Error {
    constructor(e) {
      (super(`Encountered unidirectional transform during encode: ${e}`), this.name = "ZodEncodeError");
    }
  }
  let n8 = {};
  function re(e) {
    return (e && Object.assign(n8, e), n8);
  }
  function rt(e) {
    return e;
  }
  function rn(e) {
    return e;
  }
  function rr(e) {}
  function ri(e) {
    throw Error("Unexpected value in exhaustive check");
  }
  function ra(e) {}
  function ro(e) {
    let t = Object.values(e).filter(e => "number" == typeof e);
    return Object.entries(e).filter(([e, n]) => -1 === t.indexOf(+e)).map(([e, t]) => t);
  }
  function rs(e, t = "|") {
    return e.map(e => rP(e)).join(t);
  }
  function rl(e, t) {
    return "bigint" == typeof t ? t.toString() : t;
  }
  function ru(e) {
    return {
      get value() {
        {
          let t = e();
          return (Object.defineProperty(this, "value", {
            value: t
          }), t);
        }
      }
    };
  }
  function rd(e) {
    return null == e;
  }
  function rc(e) {
    let t = +!!e.startsWith("^"), n = e.endsWith("$") ? e.length - 1 : e.length;
    return e.slice(t, n);
  }
  function rf(e, t) {
    let n = (e.toString().split(".")[1] || "").length, r = t.toString(), i = (r.split(".")[1] || "").length;
    if (0 === i && (/\d?e-\d?/).test(r)) {
      let e = r.match(/\d?e-(\d?)/);
      e?.[1] && (i = Number.parseInt(e[1]));
    }
    let a = n > i ? n : i;
    return Number.parseInt(e.toFixed(a).replace(".", "")) % Number.parseInt(t.toFixed(a).replace(".", "")) / 10 ** a;
  }
  e.s(["$ZodAsyncError", () => n3, "$ZodEncodeError", () => n5, "$brand", 0, n7, "$constructor", () => n6, "NEVER", 0, n4, "config", () => re, "globalConfig", 0, n8], 97753);
  let rm = Symbol("evaluating");
  function rp(e, t, n) {
    let r;
    Object.defineProperty(e, t, {
      get() {
        if (r !== rm) return (void 0 === r && (r = rm, r = n()), r);
      },
      set(n) {
        Object.defineProperty(e, t, {
          value: n
        });
      },
      configurable: !0
    });
  }
  function rv(e) {
    return Object.create(Object.getPrototypeOf(e), Object.getOwnPropertyDescriptors(e));
  }
  function rh(e, t, n) {
    Object.defineProperty(e, t, {
      value: n,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  }
  function rg(...e) {
    let t = {};
    for (let n of e) Object.assign(t, Object.getOwnPropertyDescriptors(n));
    return Object.defineProperties({}, t);
  }
  function rx(e) {
    return rg(e._zod.def);
  }
  function ry(e, t) {
    return t ? t.reduce((e, t) => e?.[t], e) : e;
  }
  function rb(e) {
    let t = Object.keys(e);
    return Promise.all(t.map(t => e[t])).then(e => {
      let n = {};
      for (let r = 0; r < t.length; r++) n[t[r]] = e[r];
      return n;
    });
  }
  function r$(e = 10) {
    let t = "abcdefghijklmnopqrstuvwxyz", n = "";
    for (let r = 0; r < e; r++) n += t[Math.floor(Math.random() * t.length)];
    return n;
  }
  function rw(e) {
    return JSON.stringify(e);
  }
  function r_(e) {
    return e.toLowerCase().trim().replace(/[^\w\s-]/g, "").replace(/[\s_-]+/g, "-").replace(/^-+|-+$/g, "");
  }
  let rC = ("captureStackTrace" in Error) ? Error.captureStackTrace : (...e) => {};
  function rk(e) {
    return "object" == typeof e && null !== e && !Array.isArray(e);
  }
  let rS = ru(() => {
    if ("u" > typeof navigator && navigator?.userAgent?.includes("Cloudflare")) return !1;
    try {
      return (Function(""), !0);
    } catch (e) {
      return !1;
    }
  });
  function rj(e) {
    if (!1 === rk(e)) return !1;
    let t = e.constructor;
    if (void 0 === t || "function" != typeof t) return !0;
    let n = t.prototype;
    return !1 !== rk(n) && !1 !== Object.prototype.hasOwnProperty.call(n, "isPrototypeOf");
  }
  function rI(e) {
    return rj(e) ? {
      ...e
    } : Array.isArray(e) ? [...e] : e;
  }
  function rz(e) {
    let t = 0;
    for (let n in e) Object.prototype.hasOwnProperty.call(e, n) && t++;
    return t;
  }
  let rN = new Set(["string", "number", "symbol"]), rZ = new Set(["string", "number", "bigint", "boolean", "symbol", "undefined"]);
  function rD(e) {
    return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  function rE(e, t, n) {
    let r = new e._zod.constr(t ?? e._zod.def);
    return ((!t || n?.parent) && (r._zod.parent = e), r);
  }
  function rO(e) {
    if (!e) return {};
    if ("string" == typeof e) return {
      error: () => e
    };
    if (e?.message !== void 0) {
      if (e?.error !== void 0) throw Error("Cannot specify both `message` and `error` params");
      e.error = e.message;
    }
    return (delete e.message, "string" == typeof e.error) ? {
      ...e,
      error: () => e.error
    } : e;
  }
  function rU(e) {
    let t;
    return new Proxy({}, {
      get: (n, r, i) => (t ?? (t = e()), Reflect.get(t, r, i)),
      set: (n, r, i, a) => (t ?? (t = e()), Reflect.set(t, r, i, a)),
      has: (n, r) => (t ?? (t = e()), Reflect.has(t, r)),
      deleteProperty: (n, r) => (t ?? (t = e()), Reflect.deleteProperty(t, r)),
      ownKeys: n => (t ?? (t = e()), Reflect.ownKeys(t)),
      getOwnPropertyDescriptor: (n, r) => (t ?? (t = e()), Reflect.getOwnPropertyDescriptor(t, r)),
      defineProperty: (n, r, i) => (t ?? (t = e()), Reflect.defineProperty(t, r, i))
    });
  }
  function rP(e) {
    return "bigint" == typeof e ? e.toString() + "n" : "string" == typeof e ? `"${e}"` : `${e}`;
  }
  function rA(e) {
    return Object.keys(e).filter(t => "optional" === e[t]._zod.optin && "optional" === e[t]._zod.optout);
  }
  let rM = {
    safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
    int32: [-2147483648, 2147483647],
    uint32: [0, 4294967295],
    float32: [-3.4028234663852886e+38, 3.4028234663852886e+38],
    float64: [-Number.MAX_VALUE, Number.MAX_VALUE]
  }, rT = {
    int64: [BigInt("-9223372036854775808"), BigInt("9223372036854775807")],
    uint64: [BigInt(0), BigInt("18446744073709551615")]
  };
  function rL(e, t) {
    let n = e._zod.def, r = n.checks;
    if (r && r.length > 0) throw Error(".pick() cannot be used on object schemas containing refinements");
    let i = rg(e._zod.def, {
      get shape() {
        let e = {};
        for (let r in t) {
          if (!((r in n.shape))) throw Error(`Unrecognized key: "${r}"`);
          t[r] && (e[r] = n.shape[r]);
        }
        return (rh(this, "shape", e), e);
      },
      checks: []
    });
    return rE(e, i);
  }
  function rF(e, t) {
    let n = e._zod.def, r = n.checks;
    if (r && r.length > 0) throw Error(".omit() cannot be used on object schemas containing refinements");
    let i = rg(e._zod.def, {
      get shape() {
        let r = {
          ...e._zod.def.shape
        };
        for (let e in t) {
          if (!((e in n.shape))) throw Error(`Unrecognized key: "${e}"`);
          t[e] && delete r[e];
        }
        return (rh(this, "shape", r), r);
      },
      checks: []
    });
    return rE(e, i);
  }
  function rR(e, t) {
    if (!rj(t)) throw Error("Invalid input to extend: expected a plain object");
    let n = e._zod.def.checks;
    if (n && n.length > 0) {
      let n = e._zod.def.shape;
      for (let e in t) if (void 0 !== Object.getOwnPropertyDescriptor(n, e)) throw Error("Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.");
    }
    let r = rg(e._zod.def, {
      get shape() {
        let n = {
          ...e._zod.def.shape,
          ...t
        };
        return (rh(this, "shape", n), n);
      }
    });
    return rE(e, r);
  }
  function rV(e, t) {
    if (!rj(t)) throw Error("Invalid input to safeExtend: expected a plain object");
    let n = rg(e._zod.def, {
      get shape() {
        let n = {
          ...e._zod.def.shape,
          ...t
        };
        return (rh(this, "shape", n), n);
      }
    });
    return rE(e, n);
  }
  function rB(e, t) {
    let n = rg(e._zod.def, {
      get shape() {
        let n = {
          ...e._zod.def.shape,
          ...t._zod.def.shape
        };
        return (rh(this, "shape", n), n);
      },
      get catchall() {
        return t._zod.def.catchall;
      },
      checks: []
    });
    return rE(e, n);
  }
  function rH(e, t, n) {
    let r = t._zod.def.checks;
    if (r && r.length > 0) throw Error(".partial() cannot be used on object schemas containing refinements");
    let i = rg(t._zod.def, {
      get shape() {
        let r = t._zod.def.shape, i = {
          ...r
        };
        if (n) for (let t in n) {
          if (!((t in r))) throw Error(`Unrecognized key: "${t}"`);
          n[t] && (i[t] = e ? new e({
            type: "optional",
            innerType: r[t]
          }) : r[t]);
        } else for (let t in r) i[t] = e ? new e({
          type: "optional",
          innerType: r[t]
        }) : r[t];
        return (rh(this, "shape", i), i);
      },
      checks: []
    });
    return rE(t, i);
  }
  function rJ(e, t, n) {
    let r = rg(t._zod.def, {
      get shape() {
        let r = t._zod.def.shape, i = {
          ...r
        };
        if (n) for (let t in n) {
          if (!((t in i))) throw Error(`Unrecognized key: "${t}"`);
          n[t] && (i[t] = new e({
            type: "nonoptional",
            innerType: r[t]
          }));
        } else for (let t in r) i[t] = new e({
          type: "nonoptional",
          innerType: r[t]
        });
        return (rh(this, "shape", i), i);
      }
    });
    return rE(t, r);
  }
  function rW(e, t = 0) {
    if (!0 === e.aborted) return !0;
    for (let n = t; n < e.issues.length; n++) if (e.issues[n]?.continue !== !0) return !0;
    return !1;
  }
  function rG(e, t) {
    return t.map(t => (t.path ?? (t.path = []), t.path.unshift(e), t));
  }
  function rK(e) {
    return "string" == typeof e ? e : e?.message;
  }
  function rq(e, t, n) {
    let r = {
      ...e,
      path: e.path ?? []
    };
    return (e.message || (r.message = (((rK(e.inst?._zod.def?.error?.(e)) ?? rK(t?.error?.(e))) ?? rK(n.customError?.(e))) ?? rK(n.localeError?.(e))) ?? "Invalid input"), delete r.inst, delete r.continue, t?.reportInput || delete r.input, r);
  }
  function rX(e) {
    return e instanceof Set ? "set" : e instanceof Map ? "map" : e instanceof File ? "file" : "unknown";
  }
  function rY(e) {
    return Array.isArray(e) ? "array" : "string" == typeof e ? "string" : "unknown";
  }
  function rQ(e) {
    let t = typeof e;
    switch (t) {
      case "number":
        return Number.isNaN(e) ? "nan" : "number";
      case "object":
        if (null === e) return "null";
        if (Array.isArray(e)) return "array";
        if (e && Object.getPrototypeOf(e) !== Object.prototype && ("constructor" in e) && e.constructor) return e.constructor.name;
    }
    return t;
  }
  function r1(...e) {
    let [t, n, r] = e;
    return "string" == typeof t ? {
      message: t,
      code: "custom",
      input: n,
      inst: r
    } : {
      ...t
    };
  }
  function r0(e) {
    return Object.entries(e).filter(([e, t]) => Number.isNaN(Number.parseInt(e, 10))).map(e => e[1]);
  }
  function r2(e) {
    let t = atob(e), n = new Uint8Array(t.length);
    for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
    return n;
  }
  function r9(e) {
    let t = "";
    for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
    return btoa(t);
  }
  function r4(e) {
    let t = e.replace(/-/g, "+").replace(/_/g, "/"), n = ("=").repeat((4 - t.length % 4) % 4);
    return r2(t + n);
  }
  function r6(e) {
    return r9(e).replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
  }
  function r7(e) {
    let t = e.replace(/^0x/, "");
    if (t.length % 2 != 0) throw Error("Invalid hex string length");
    let n = new Uint8Array(t.length / 2);
    for (let e = 0; e < t.length; e += 2) n[e / 2] = Number.parseInt(t.slice(e, e + 2), 16);
    return n;
  }
  function r3(e) {
    return Array.from(e).map(e => e.toString(16).padStart(2, "0")).join("");
  }
  class r5 {
    constructor(...e) {}
  }
  e.s(["BIGINT_FORMAT_RANGES", 0, rT, "Class", () => r5, "NUMBER_FORMAT_RANGES", 0, rM, "aborted", () => rW, "allowsEval", 0, rS, "assert", () => ra, "assertEqual", () => rt, "assertIs", () => rr, "assertNever", () => ri, "assertNotEqual", () => rn, "assignProp", () => rh, "base64ToUint8Array", () => r2, "base64urlToUint8Array", () => r4, "cached", () => ru, "captureStackTrace", 0, rC, "cleanEnum", () => r0, "cleanRegex", () => rc, "clone", () => rE, "cloneDef", () => rx, "createTransparentProxy", () => rU, "defineLazy", () => rp, "esc", () => rw, "escapeRegex", () => rD, "extend", () => rR, "finalizeIssue", () => rq, "floatSafeRemainder", () => rf, "getElementAtPath", () => ry, "getEnumValues", () => ro, "getLengthableOrigin", () => rY, "getParsedType", 0, e => {
    let t = typeof e;
    switch (t) {
      case "undefined":
        return "undefined";
      case "string":
        return "string";
      case "number":
        return Number.isNaN(e) ? "nan" : "number";
      case "boolean":
        return "boolean";
      case "function":
        return "function";
      case "bigint":
        return "bigint";
      case "symbol":
        return "symbol";
      case "object":
        if (Array.isArray(e)) return "array";
        if (null === e) return "null";
        if (e.then && "function" == typeof e.then && e.catch && "function" == typeof e.catch) return "promise";
        if ("u" > typeof Map && e instanceof Map) return "map";
        if ("u" > typeof Set && e instanceof Set) return "set";
        if ("u" > typeof Date && e instanceof Date) return "date";
        if ("u" > typeof File && e instanceof File) return "file";
        return "object";
      default:
        throw Error(`Unknown data type: ${t}`);
    }
  }, "getSizableOrigin", () => rX, "hexToUint8Array", () => r7, "isObject", () => rk, "isPlainObject", () => rj, "issue", () => r1, "joinValues", () => rs, "jsonStringifyReplacer", () => rl, "merge", () => rB, "mergeDefs", () => rg, "normalizeParams", () => rO, "nullish", () => rd, "numKeys", () => rz, "objectClone", () => rv, "omit", () => rF, "optionalKeys", () => rA, "parsedType", () => rQ, "partial", () => rH, "pick", () => rL, "prefixIssues", () => rG, "primitiveTypes", 0, rZ, "promiseAllObject", () => rb, "propertyKeyTypes", 0, rN, "randomString", () => r$, "required", () => rJ, "safeExtend", () => rV, "shallowClone", () => rI, "slugify", () => r_, "stringifyPrimitive", () => rP, "uint8ArrayToBase64", () => r9, "uint8ArrayToBase64url", () => r6, "uint8ArrayToHex", () => r3, "unwrapMessage", () => rK], 22143);
  let r8 = (e, t) => {
    (e.name = "$ZodError", Object.defineProperty(e, "_zod", {
      value: e._zod,
      enumerable: !1
    }), Object.defineProperty(e, "issues", {
      value: t,
      enumerable: !1
    }), e.message = JSON.stringify(t, rl, 2), Object.defineProperty(e, "toString", {
      value: () => e.message,
      enumerable: !1
    }));
  }, ie = n6("$ZodError", r8), it = n6("$ZodError", r8, {
    Parent: Error
  });
  function ir(e, t = e => e.message) {
    let n = {}, r = [];
    for (let i of e.issues) i.path.length > 0 ? (n[i.path[0]] = n[i.path[0]] || [], n[i.path[0]].push(t(i))) : r.push(t(i));
    return {
      formErrors: r,
      fieldErrors: n
    };
  }
  function ii(e, t = e => e.message) {
    let n = {
      _errors: []
    }, r = e => {
      for (let i of e.issues) if ("invalid_union" === i.code && i.errors.length) i.errors.map(e => r({
        issues: e
      })); else if ("invalid_key" === i.code) r({
        issues: i.issues
      }); else if ("invalid_element" === i.code) r({
        issues: i.issues
      }); else if (0 === i.path.length) n._errors.push(t(i)); else {
        let e = n, r = 0;
        for (; r < i.path.length; ) {
          let n = i.path[r];
          (r === i.path.length - 1 ? (e[n] = e[n] || ({
            _errors: []
          }), e[n]._errors.push(t(i))) : e[n] = e[n] || ({
            _errors: []
          }), e = e[n], r++);
        }
      }
    };
    return (r(e), n);
  }
  function ia(e, t = e => e.message) {
    let n = {
      errors: []
    }, r = (e, i = []) => {
      var a, o;
      for (let s of e.issues) if ("invalid_union" === s.code && s.errors.length) s.errors.map(e => r({
        issues: e
      }, s.path)); else if ("invalid_key" === s.code) r({
        issues: s.issues
      }, s.path); else if ("invalid_element" === s.code) r({
        issues: s.issues
      }, s.path); else {
        let e = [...i, ...s.path];
        if (0 === e.length) {
          n.errors.push(t(s));
          continue;
        }
        let r = n, l = 0;
        for (; l < e.length; ) {
          let n = e[l], i = l === e.length - 1;
          ("string" == typeof n ? (r.properties ?? (r.properties = {}), (a = r.properties)[n] ?? (a[n] = {
            errors: []
          }), r = r.properties[n]) : (r.items ?? (r.items = []), (o = r.items)[n] ?? (o[n] = {
            errors: []
          }), r = r.items[n]), i && r.errors.push(t(s)), l++);
        }
      }
    };
    return (r(e), n);
  }
  function io(e) {
    let t = [];
    for (let n of e.map(e => "object" == typeof e ? e.key : e)) "number" == typeof n ? t.push(`[${n}]`) : "symbol" == typeof n ? t.push(`[${JSON.stringify(String(n))}]`) : (/[^\w$]/).test(n) ? t.push(`[${JSON.stringify(n)}]`) : (t.length && t.push("."), t.push(n));
    return t.join("");
  }
  function is(e) {
    let t = [];
    for (let n of [...e.issues].sort((e, t) => (e.path ?? []).length - (t.path ?? []).length)) (t.push(`✖ ${n.message}`), n.path?.length && t.push(`  → at ${io(n.path)}`));
    return t.join("\n");
  }
  e.s(["$ZodError", 0, ie, "$ZodRealError", 0, it, "flattenError", () => ir, "formatError", () => ii, "prettifyError", () => is, "toDotPath", () => io, "treeifyError", () => ia], 74969);
  let il = e => (t, n, r, i) => {
    let a = r ? Object.assign(r, {
      async: !1
    }) : {
      async: !1
    }, o = t._zod.run({
      value: n,
      issues: []
    }, a);
    if (o instanceof Promise) throw new n3();
    if (o.issues.length) {
      let t = new (i?.Err ?? e)(o.issues.map(e => rq(e, a, re())));
      throw (rC(t, i?.callee), t);
    }
    return o.value;
  }, iu = il(it), id = e => async (t, n, r, i) => {
    let a = r ? Object.assign(r, {
      async: !0
    }) : {
      async: !0
    }, o = t._zod.run({
      value: n,
      issues: []
    }, a);
    if ((o instanceof Promise && (o = await o), o.issues.length)) {
      let t = new (i?.Err ?? e)(o.issues.map(e => rq(e, a, re())));
      throw (rC(t, i?.callee), t);
    }
    return o.value;
  }, ic = id(it), im = e => (t, n, r) => {
    let i = r ? {
      ...r,
      async: !1
    } : {
      async: !1
    }, a = t._zod.run({
      value: n,
      issues: []
    }, i);
    if (a instanceof Promise) throw new n3();
    return a.issues.length ? {
      success: !1,
      error: new (e ?? ie)(a.issues.map(e => rq(e, i, re())))
    } : {
      success: !0,
      data: a.value
    };
  }, ip = im(it), iv = e => async (t, n, r) => {
    let i = r ? Object.assign(r, {
      async: !0
    }) : {
      async: !0
    }, a = t._zod.run({
      value: n,
      issues: []
    }, i);
    return (a instanceof Promise && (a = await a), a.issues.length ? {
      success: !1,
      error: new e(a.issues.map(e => rq(e, i, re())))
    } : {
      success: !0,
      data: a.value
    });
  }, ih = iv(it), ig = e => (t, n, r) => {
    let i = r ? Object.assign(r, {
      direction: "backward"
    }) : {
      direction: "backward"
    };
    return il(e)(t, n, i);
  }, ix = ig(it), iy = e => (t, n, r) => il(e)(t, n, r), ib = iy(it), i$ = e => async (t, n, r) => {
    let i = r ? Object.assign(r, {
      direction: "backward"
    }) : {
      direction: "backward"
    };
    return id(e)(t, n, i);
  }, iw = i$(it), i_ = e => async (t, n, r) => id(e)(t, n, r), iC = i_(it), ik = e => (t, n, r) => {
    let i = r ? Object.assign(r, {
      direction: "backward"
    }) : {
      direction: "backward"
    };
    return im(e)(t, n, i);
  }, iS = ik(it), ij = e => (t, n, r) => im(e)(t, n, r), iI = ij(it), iz = e => async (t, n, r) => {
    let i = r ? Object.assign(r, {
      direction: "backward"
    }) : {
      direction: "backward"
    };
    return iv(e)(t, n, i);
  }, iN = iz(it), iZ = e => async (t, n, r) => iv(e)(t, n, r), iD = iZ(it);
  e.s(["_decode", 0, iy, "_decodeAsync", 0, i_, "_encode", 0, ig, "_encodeAsync", 0, i$, "_parse", 0, il, "_parseAsync", 0, id, "_safeDecode", 0, ij, "_safeDecodeAsync", 0, iZ, "_safeEncode", 0, ik, "_safeEncodeAsync", 0, iz, "_safeParse", 0, im, "_safeParseAsync", 0, iv, "decode", 0, ib, "decodeAsync", 0, iC, "encode", 0, ix, "encodeAsync", 0, iw, "parse", 0, iu, "parseAsync", 0, ic, "safeDecode", 0, iI, "safeDecodeAsync", 0, iD, "safeEncode", 0, iS, "safeEncodeAsync", 0, iN, "safeParse", 0, ip, "safeParseAsync", 0, ih], 3108);
  let iE = /^[cC][^\s-]{8,}$/, iO = /^[0-9a-z]+$/, iU = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/, iP = /^[0-9a-vA-V]{20}$/, iA = /^[A-Za-z0-9]{27}$/, iM = /^[a-zA-Z0-9_-]{21}$/, iT = /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/, iL = /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/, iF = e => e ? RegExp(`^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`) : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/, iR = iF(4), iV = iF(6), iB = iF(7), iH = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/, iJ = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u;
  function iW() {
    return RegExp("^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$", "u");
  }
  let iG = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, iK = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/, iq = e => {
    let t = rD(e ?? ":");
    return RegExp(`^(?:[0-9A-F]{2}${t}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${t}){5}[0-9a-f]{2}$`);
  }, iX = /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/, iY = /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, iQ = /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/, i1 = /^[A-Za-z0-9_-]*$/, i0 = /^\+[1-9]\d{6,14}$/, i2 = "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))", i9 = RegExp(`^${i2}$`);
  function i4(e) {
    let t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
    return "number" == typeof e.precision ? -1 === e.precision ? `${t}` : 0 === e.precision ? `${t}:[0-5]\\d` : `${t}:[0-5]\\d\\.\\d{${e.precision}}` : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
  }
  function i6(e) {
    return RegExp(`^${i4(e)}$`);
  }
  function i7(e) {
    let t = i4({
      precision: e.precision
    }), n = ["Z"];
    (e.local && n.push(""), e.offset && n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)"));
    let r = `${t}(?:${n.join("|")})`;
    return RegExp(`^${i2}T(?:${r})$`);
  }
  let i3 = e => {
    let t = e ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ""}}` : "[\\s\\S]*";
    return RegExp(`^${t}$`);
  }, i5 = /^-?\d+n?$/, i8 = /^-?\d+$/, ae = /^-?\d+(?:\.\d+)?$/, at = /^(?:true|false)$/i, an = /^null$/i, ar = /^undefined$/i, ai = /^[^A-Z]*$/, aa = /^[^a-z]*$/;
  function ao(e, t) {
    return RegExp(`^[A-Za-z0-9+/]{${e}}${t}$`);
  }
  function as(e) {
    return RegExp(`^[A-Za-z0-9_-]{${e}}$`);
  }
  let al = ao(22, "=="), au = as(22), ad = ao(27, "="), ac = as(27), af = ao(43, "="), am = as(43), ap = ao(64, ""), av = as(64), ah = ao(86, "=="), ag = as(86);
  e.s(["base64", 0, iQ, "base64url", 0, i1, "bigint", 0, i5, "boolean", 0, at, "browserEmail", 0, /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, "cidrv4", 0, iX, "cidrv6", 0, iY, "cuid", 0, iE, "cuid2", 0, iO, "date", 0, i9, "datetime", () => i7, "domain", 0, /^([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/, "duration", 0, iT, "e164", 0, i0, "email", 0, iH, "emoji", () => iW, "extendedDuration", 0, /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, "guid", 0, iL, "hex", 0, /^[0-9a-fA-F]*$/, "hostname", 0, /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/, "html5Email", 0, /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/, "idnEmail", 0, iJ, "integer", 0, i8, "ipv4", 0, iG, "ipv6", 0, iK, "ksuid", 0, iA, "lowercase", 0, ai, "mac", 0, iq, "md5_base64", 0, al, "md5_base64url", 0, au, "md5_hex", 0, /^[0-9a-fA-F]{32}$/, "nanoid", 0, iM, "null", () => an, "number", 0, ae, "rfc5322Email", 0, /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/, "sha1_base64", 0, ad, "sha1_base64url", 0, ac, "sha1_hex", 0, /^[0-9a-fA-F]{40}$/, "sha256_base64", 0, af, "sha256_base64url", 0, am, "sha256_hex", 0, /^[0-9a-fA-F]{64}$/, "sha384_base64", 0, ap, "sha384_base64url", 0, av, "sha384_hex", 0, /^[0-9a-fA-F]{96}$/, "sha512_base64", 0, ah, "sha512_base64url", 0, ag, "sha512_hex", 0, /^[0-9a-fA-F]{128}$/, "string", 0, i3, "time", () => i6, "ulid", 0, iU, "undefined", () => ar, "unicodeEmail", 0, iJ, "uppercase", 0, aa, "uuid", 0, iF, "uuid4", 0, iR, "uuid6", 0, iV, "uuid7", 0, iB, "xid", 0, iP], 82358);
  let ax = n6("$ZodCheck", (e, t) => {
    var n;
    (e._zod ?? (e._zod = {}), e._zod.def = t, (n = e._zod).onattach ?? (n.onattach = []));
  }), ay = {
    number: "number",
    bigint: "bigint",
    object: "date"
  }, ab = n6("$ZodCheckLessThan", (e, t) => {
    ax.init(e, t);
    let n = ay[typeof t.value];
    (e._zod.onattach.push(e => {
      let n = e._zod.bag, r = (t.inclusive ? n.maximum : n.exclusiveMaximum) ?? 1 / 0;
      t.value < r && (t.inclusive ? n.maximum = t.value : n.exclusiveMaximum = t.value);
    }), e._zod.check = r => {
      (t.inclusive ? r.value <= t.value : r.value < t.value) || r.issues.push({
        origin: n,
        code: "too_big",
        maximum: "object" == typeof t.value ? t.value.getTime() : t.value,
        input: r.value,
        inclusive: t.inclusive,
        inst: e,
        continue: !t.abort
      });
    });
  }), a$ = n6("$ZodCheckGreaterThan", (e, t) => {
    ax.init(e, t);
    let n = ay[typeof t.value];
    (e._zod.onattach.push(e => {
      let n = e._zod.bag, r = (t.inclusive ? n.minimum : n.exclusiveMinimum) ?? -1 / 0;
      t.value > r && (t.inclusive ? n.minimum = t.value : n.exclusiveMinimum = t.value);
    }), e._zod.check = r => {
      (t.inclusive ? r.value >= t.value : r.value > t.value) || r.issues.push({
        origin: n,
        code: "too_small",
        minimum: "object" == typeof t.value ? t.value.getTime() : t.value,
        input: r.value,
        inclusive: t.inclusive,
        inst: e,
        continue: !t.abort
      });
    });
  }), aw = n6("$ZodCheckMultipleOf", (e, t) => {
    (ax.init(e, t), e._zod.onattach.push(e => {
      var n;
      (n = e._zod.bag).multipleOf ?? (n.multipleOf = t.value);
    }), e._zod.check = n => {
      if (typeof n.value != typeof t.value) throw Error("Cannot mix number and bigint in multiple_of check.");
      ("bigint" == typeof n.value ? n.value % t.value === BigInt(0) : 0 === rf(n.value, t.value)) || n.issues.push({
        origin: typeof n.value,
        code: "not_multiple_of",
        divisor: t.value,
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    });
  }), a_ = n6("$ZodCheckNumberFormat", (e, t) => {
    (ax.init(e, t), t.format = t.format || "float64");
    let n = t.format?.includes("int"), r = n ? "int" : "number", [i, a] = rM[t.format];
    (e._zod.onattach.push(e => {
      let r = e._zod.bag;
      (r.format = t.format, r.minimum = i, r.maximum = a, n && (r.pattern = i8));
    }), e._zod.check = o => {
      let s = o.value;
      if (n) {
        if (!Number.isInteger(s)) return void o.issues.push({
          expected: r,
          format: t.format,
          code: "invalid_type",
          continue: !1,
          input: s,
          inst: e
        });
        if (!Number.isSafeInteger(s)) return void (s > 0 ? o.issues.push({
          input: s,
          code: "too_big",
          maximum: Number.MAX_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: r,
          inclusive: !0,
          continue: !t.abort
        }) : o.issues.push({
          input: s,
          code: "too_small",
          minimum: Number.MIN_SAFE_INTEGER,
          note: "Integers must be within the safe integer range.",
          inst: e,
          origin: r,
          inclusive: !0,
          continue: !t.abort
        }));
      }
      (s < i && o.issues.push({
        origin: "number",
        input: s,
        code: "too_small",
        minimum: i,
        inclusive: !0,
        inst: e,
        continue: !t.abort
      }), s > a && o.issues.push({
        origin: "number",
        input: s,
        code: "too_big",
        maximum: a,
        inclusive: !0,
        inst: e,
        continue: !t.abort
      }));
    });
  }), aC = n6("$ZodCheckBigIntFormat", (e, t) => {
    ax.init(e, t);
    let [n, r] = rT[t.format];
    (e._zod.onattach.push(e => {
      let i = e._zod.bag;
      (i.format = t.format, i.minimum = n, i.maximum = r);
    }), e._zod.check = i => {
      let a = i.value;
      (a < n && i.issues.push({
        origin: "bigint",
        input: a,
        code: "too_small",
        minimum: n,
        inclusive: !0,
        inst: e,
        continue: !t.abort
      }), a > r && i.issues.push({
        origin: "bigint",
        input: a,
        code: "too_big",
        maximum: r,
        inclusive: !0,
        inst: e,
        continue: !t.abort
      }));
    });
  }), ak = n6("$ZodCheckMaxSize", (e, t) => {
    var n;
    (ax.init(e, t), (n = e._zod.def).when ?? (n.when = e => {
      let t = e.value;
      return !rd(t) && void 0 !== t.size;
    }), e._zod.onattach.push(e => {
      let n = e._zod.bag.maximum ?? 1 / 0;
      t.maximum < n && (e._zod.bag.maximum = t.maximum);
    }), e._zod.check = n => {
      let r = n.value;
      r.size <= t.maximum || n.issues.push({
        origin: rX(r),
        code: "too_big",
        maximum: t.maximum,
        inclusive: !0,
        input: r,
        inst: e,
        continue: !t.abort
      });
    });
  }), aS = n6("$ZodCheckMinSize", (e, t) => {
    var n;
    (ax.init(e, t), (n = e._zod.def).when ?? (n.when = e => {
      let t = e.value;
      return !rd(t) && void 0 !== t.size;
    }), e._zod.onattach.push(e => {
      let n = e._zod.bag.minimum ?? -1 / 0;
      t.minimum > n && (e._zod.bag.minimum = t.minimum);
    }), e._zod.check = n => {
      let r = n.value;
      r.size >= t.minimum || n.issues.push({
        origin: rX(r),
        code: "too_small",
        minimum: t.minimum,
        inclusive: !0,
        input: r,
        inst: e,
        continue: !t.abort
      });
    });
  }), aj = n6("$ZodCheckSizeEquals", (e, t) => {
    var n;
    (ax.init(e, t), (n = e._zod.def).when ?? (n.when = e => {
      let t = e.value;
      return !rd(t) && void 0 !== t.size;
    }), e._zod.onattach.push(e => {
      let n = e._zod.bag;
      (n.minimum = t.size, n.maximum = t.size, n.size = t.size);
    }), e._zod.check = n => {
      let r = n.value, i = r.size;
      if (i === t.size) return;
      let a = i > t.size;
      n.issues.push({
        origin: rX(r),
        ...a ? {
          code: "too_big",
          maximum: t.size
        } : {
          code: "too_small",
          minimum: t.size
        },
        inclusive: !0,
        exact: !0,
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    });
  }), aI = n6("$ZodCheckMaxLength", (e, t) => {
    var n;
    (ax.init(e, t), (n = e._zod.def).when ?? (n.when = e => {
      let t = e.value;
      return !rd(t) && void 0 !== t.length;
    }), e._zod.onattach.push(e => {
      let n = e._zod.bag.maximum ?? 1 / 0;
      t.maximum < n && (e._zod.bag.maximum = t.maximum);
    }), e._zod.check = n => {
      let r = n.value;
      if (r.length <= t.maximum) return;
      let i = rY(r);
      n.issues.push({
        origin: i,
        code: "too_big",
        maximum: t.maximum,
        inclusive: !0,
        input: r,
        inst: e,
        continue: !t.abort
      });
    });
  }), az = n6("$ZodCheckMinLength", (e, t) => {
    var n;
    (ax.init(e, t), (n = e._zod.def).when ?? (n.when = e => {
      let t = e.value;
      return !rd(t) && void 0 !== t.length;
    }), e._zod.onattach.push(e => {
      let n = e._zod.bag.minimum ?? -1 / 0;
      t.minimum > n && (e._zod.bag.minimum = t.minimum);
    }), e._zod.check = n => {
      let r = n.value;
      if (r.length >= t.minimum) return;
      let i = rY(r);
      n.issues.push({
        origin: i,
        code: "too_small",
        minimum: t.minimum,
        inclusive: !0,
        input: r,
        inst: e,
        continue: !t.abort
      });
    });
  }), aN = n6("$ZodCheckLengthEquals", (e, t) => {
    var n;
    (ax.init(e, t), (n = e._zod.def).when ?? (n.when = e => {
      let t = e.value;
      return !rd(t) && void 0 !== t.length;
    }), e._zod.onattach.push(e => {
      let n = e._zod.bag;
      (n.minimum = t.length, n.maximum = t.length, n.length = t.length);
    }), e._zod.check = n => {
      let r = n.value, i = r.length;
      if (i === t.length) return;
      let a = rY(r), o = i > t.length;
      n.issues.push({
        origin: a,
        ...o ? {
          code: "too_big",
          maximum: t.length
        } : {
          code: "too_small",
          minimum: t.length
        },
        inclusive: !0,
        exact: !0,
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    });
  }), aZ = n6("$ZodCheckStringFormat", (e, t) => {
    var n, r;
    (ax.init(e, t), e._zod.onattach.push(e => {
      let n = e._zod.bag;
      (n.format = t.format, t.pattern && (n.patterns ?? (n.patterns = new Set()), n.patterns.add(t.pattern)));
    }), t.pattern ? (n = e._zod).check ?? (n.check = n => {
      (t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
        origin: "string",
        code: "invalid_format",
        format: t.format,
        input: n.value,
        ...t.pattern ? {
          pattern: t.pattern.toString()
        } : {},
        inst: e,
        continue: !t.abort
      }));
    }) : (r = e._zod).check ?? (r.check = () => {}));
  }), aD = n6("$ZodCheckRegex", (e, t) => {
    (aZ.init(e, t), e._zod.check = n => {
      (t.pattern.lastIndex = 0, t.pattern.test(n.value) || n.issues.push({
        origin: "string",
        code: "invalid_format",
        format: "regex",
        input: n.value,
        pattern: t.pattern.toString(),
        inst: e,
        continue: !t.abort
      }));
    });
  }), aE = n6("$ZodCheckLowerCase", (e, t) => {
    (t.pattern ?? (t.pattern = ai), aZ.init(e, t));
  }), aO = n6("$ZodCheckUpperCase", (e, t) => {
    (t.pattern ?? (t.pattern = aa), aZ.init(e, t));
  }), aU = n6("$ZodCheckIncludes", (e, t) => {
    ax.init(e, t);
    let n = rD(t.includes), r = new RegExp("number" == typeof t.position ? `^.{${t.position}}${n}` : n);
    (t.pattern = r, e._zod.onattach.push(e => {
      let t = e._zod.bag;
      (t.patterns ?? (t.patterns = new Set()), t.patterns.add(r));
    }), e._zod.check = n => {
      n.value.includes(t.includes, t.position) || n.issues.push({
        origin: "string",
        code: "invalid_format",
        format: "includes",
        includes: t.includes,
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    });
  }), aP = n6("$ZodCheckStartsWith", (e, t) => {
    ax.init(e, t);
    let n = RegExp(`^${rD(t.prefix)}.*`);
    (t.pattern ?? (t.pattern = n), e._zod.onattach.push(e => {
      let t = e._zod.bag;
      (t.patterns ?? (t.patterns = new Set()), t.patterns.add(n));
    }), e._zod.check = n => {
      n.value.startsWith(t.prefix) || n.issues.push({
        origin: "string",
        code: "invalid_format",
        format: "starts_with",
        prefix: t.prefix,
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    });
  }), aA = n6("$ZodCheckEndsWith", (e, t) => {
    ax.init(e, t);
    let n = RegExp(`.*${rD(t.suffix)}$`);
    (t.pattern ?? (t.pattern = n), e._zod.onattach.push(e => {
      let t = e._zod.bag;
      (t.patterns ?? (t.patterns = new Set()), t.patterns.add(n));
    }), e._zod.check = n => {
      n.value.endsWith(t.suffix) || n.issues.push({
        origin: "string",
        code: "invalid_format",
        format: "ends_with",
        suffix: t.suffix,
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    });
  });
  function aM(e, t, n) {
    e.issues.length && t.issues.push(...rG(n, e.issues));
  }
  let aT = n6("$ZodCheckProperty", (e, t) => {
    (ax.init(e, t), e._zod.check = e => {
      let n = t.schema._zod.run({
        value: e.value[t.property],
        issues: []
      }, {});
      if (n instanceof Promise) return n.then(n => aM(n, e, t.property));
      aM(n, e, t.property);
    });
  }), aL = n6("$ZodCheckMimeType", (e, t) => {
    ax.init(e, t);
    let n = new Set(t.mime);
    (e._zod.onattach.push(e => {
      e._zod.bag.mime = t.mime;
    }), e._zod.check = r => {
      n.has(r.value.type) || r.issues.push({
        code: "invalid_value",
        values: t.mime,
        input: r.value.type,
        inst: e,
        continue: !t.abort
      });
    });
  }), aF = n6("$ZodCheckOverwrite", (e, t) => {
    (ax.init(e, t), e._zod.check = e => {
      e.value = t.tx(e.value);
    });
  });
  e.s(["$ZodCheck", 0, ax, "$ZodCheckBigIntFormat", 0, aC, "$ZodCheckEndsWith", 0, aA, "$ZodCheckGreaterThan", 0, a$, "$ZodCheckIncludes", 0, aU, "$ZodCheckLengthEquals", 0, aN, "$ZodCheckLessThan", 0, ab, "$ZodCheckLowerCase", 0, aE, "$ZodCheckMaxLength", 0, aI, "$ZodCheckMaxSize", 0, ak, "$ZodCheckMimeType", 0, aL, "$ZodCheckMinLength", 0, az, "$ZodCheckMinSize", 0, aS, "$ZodCheckMultipleOf", 0, aw, "$ZodCheckNumberFormat", 0, a_, "$ZodCheckOverwrite", 0, aF, "$ZodCheckProperty", 0, aT, "$ZodCheckRegex", 0, aD, "$ZodCheckSizeEquals", 0, aj, "$ZodCheckStartsWith", 0, aP, "$ZodCheckStringFormat", 0, aZ, "$ZodCheckUpperCase", 0, aO], 55605);
  class aR {
    constructor(e = []) {
      (this.content = [], this.indent = 0, this && (this.args = e));
    }
    indented(e) {
      (this.indent += 1, e(this), this.indent -= 1);
    }
    write(e) {
      if ("function" == typeof e) {
        (e(this, {
          execution: "sync"
        }), e(this, {
          execution: "async"
        }));
        return;
      }
      let t = e.split("\n").filter(e => e), n = Math.min(...t.map(e => e.length - e.trimStart().length));
      for (let e of t.map(e => e.slice(n)).map(e => (" ").repeat(2 * this.indent) + e)) this.content.push(e);
    }
    compile() {
      return Function(...this?.args, [...(this?.content ?? [""]).map(e => `  ${e}`)].join("\n"));
    }
  }
  e.s(["Doc", () => aR], 98530);
  let aV = {
    major: 4,
    minor: 3,
    patch: 6
  };
  e.s(["version", 0, aV], 98477);
  let aB = n6("$ZodType", (e, t) => {
    var n;
    (e ?? (e = {}), e._zod.def = t, e._zod.bag = e._zod.bag || ({}), e._zod.version = aV);
    let r = [...e._zod.def.checks ?? []];
    for (let t of (e._zod.traits.has("$ZodCheck") && r.unshift(e), r)) for (let n of t._zod.onattach) n(e);
    if (0 === r.length) ((n = e._zod).deferred ?? (n.deferred = []), e._zod.deferred?.push(() => {
      e._zod.run = e._zod.parse;
    })); else {
      let t = (e, t, n) => {
        let r, i = rW(e);
        for (let a of t) {
          if (a._zod.def.when) {
            if (!a._zod.def.when(e)) continue;
          } else if (i) continue;
          let t = e.issues.length, o = a._zod.check(e);
          if (o instanceof Promise && n?.async === !1) throw new n3();
          if (r || o instanceof Promise) r = (r ?? Promise.resolve()).then(async () => {
            (await o, e.issues.length !== t && (i || (i = rW(e, t))));
          }); else {
            if (e.issues.length === t) continue;
            i || (i = rW(e, t));
          }
        }
        return r ? r.then(() => e) : e;
      }, n = (n, i, a) => {
        if (rW(n)) return (n.aborted = !0, n);
        let o = t(i, r, a);
        if (o instanceof Promise) {
          if (!1 === a.async) throw new n3();
          return o.then(t => e._zod.parse(t, a));
        }
        return e._zod.parse(o, a);
      };
      e._zod.run = (i, a) => {
        if (a.skipChecks) return e._zod.parse(i, a);
        if ("backward" === a.direction) {
          let t = e._zod.parse({
            value: i.value,
            issues: []
          }, {
            ...a,
            skipChecks: !0
          });
          return t instanceof Promise ? t.then(e => n(e, i, a)) : n(t, i, a);
        }
        let o = e._zod.parse(i, a);
        if (o instanceof Promise) {
          if (!1 === a.async) throw new n3();
          return o.then(e => t(e, r, a));
        }
        return t(o, r, a);
      };
    }
    rp(e, "~standard", () => ({
      validate: t => {
        try {
          let n = ip(e, t);
          return n.success ? {
            value: n.data
          } : {
            issues: n.error?.issues
          };
        } catch (n) {
          return ih(e, t).then(e => e.success ? {
            value: e.data
          } : {
            issues: e.error?.issues
          });
        }
      },
      vendor: "zod",
      version: 1
    }));
  }), aH = n6("$ZodString", (e, t) => {
    (aB.init(e, t), e._zod.pattern = [...e?._zod.bag?.patterns ?? []].pop() ?? i3(e._zod.bag), e._zod.parse = (n, r) => {
      if (t.coerce) try {
        n.value = String(n.value);
      } catch (e) {}
      return ("string" == typeof n.value || n.issues.push({
        expected: "string",
        code: "invalid_type",
        input: n.value,
        inst: e
      }), n);
    });
  }), aJ = n6("$ZodStringFormat", (e, t) => {
    (aZ.init(e, t), aH.init(e, t));
  }), aW = n6("$ZodGUID", (e, t) => {
    (t.pattern ?? (t.pattern = iL), aJ.init(e, t));
  }), aG = n6("$ZodUUID", (e, t) => {
    if (t.version) {
      let e = ({
        v1: 1,
        v2: 2,
        v3: 3,
        v4: 4,
        v5: 5,
        v6: 6,
        v7: 7,
        v8: 8
      })[t.version];
      if (void 0 === e) throw Error(`Invalid UUID version: "${t.version}"`);
      t.pattern ?? (t.pattern = iF(e));
    } else t.pattern ?? (t.pattern = iF());
    aJ.init(e, t);
  }), aK = n6("$ZodEmail", (e, t) => {
    (t.pattern ?? (t.pattern = iH), aJ.init(e, t));
  }), aq = n6("$ZodURL", (e, t) => {
    (aJ.init(e, t), e._zod.check = n => {
      try {
        let r = n.value.trim(), i = new URL(r);
        (t.hostname && (t.hostname.lastIndex = 0, t.hostname.test(i.hostname) || n.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid hostname",
          pattern: t.hostname.source,
          input: n.value,
          inst: e,
          continue: !t.abort
        })), t.protocol && (t.protocol.lastIndex = 0, t.protocol.test(i.protocol.endsWith(":") ? i.protocol.slice(0, -1) : i.protocol) || n.issues.push({
          code: "invalid_format",
          format: "url",
          note: "Invalid protocol",
          pattern: t.protocol.source,
          input: n.value,
          inst: e,
          continue: !t.abort
        })), t.normalize ? n.value = i.href : n.value = r);
        return;
      } catch (r) {
        n.issues.push({
          code: "invalid_format",
          format: "url",
          input: n.value,
          inst: e,
          continue: !t.abort
        });
      }
    });
  }), aX = n6("$ZodEmoji", (e, t) => {
    (t.pattern ?? (t.pattern = iW()), aJ.init(e, t));
  }), aY = n6("$ZodNanoID", (e, t) => {
    (t.pattern ?? (t.pattern = iM), aJ.init(e, t));
  }), aQ = n6("$ZodCUID", (e, t) => {
    (t.pattern ?? (t.pattern = iE), aJ.init(e, t));
  }), a1 = n6("$ZodCUID2", (e, t) => {
    (t.pattern ?? (t.pattern = iO), aJ.init(e, t));
  }), a0 = n6("$ZodULID", (e, t) => {
    (t.pattern ?? (t.pattern = iU), aJ.init(e, t));
  }), a2 = n6("$ZodXID", (e, t) => {
    (t.pattern ?? (t.pattern = iP), aJ.init(e, t));
  }), a9 = n6("$ZodKSUID", (e, t) => {
    (t.pattern ?? (t.pattern = iA), aJ.init(e, t));
  }), a4 = n6("$ZodISODateTime", (e, t) => {
    (t.pattern ?? (t.pattern = i7(t)), aJ.init(e, t));
  }), a6 = n6("$ZodISODate", (e, t) => {
    (t.pattern ?? (t.pattern = i9), aJ.init(e, t));
  }), a7 = n6("$ZodISOTime", (e, t) => {
    (t.pattern ?? (t.pattern = i6(t)), aJ.init(e, t));
  }), a3 = n6("$ZodISODuration", (e, t) => {
    (t.pattern ?? (t.pattern = iT), aJ.init(e, t));
  }), a5 = n6("$ZodIPv4", (e, t) => {
    (t.pattern ?? (t.pattern = iG), aJ.init(e, t), e._zod.bag.format = "ipv4");
  }), a8 = n6("$ZodIPv6", (e, t) => {
    (t.pattern ?? (t.pattern = iK), aJ.init(e, t), e._zod.bag.format = "ipv6", e._zod.check = n => {
      try {
        new URL(`http://[${n.value}]`);
      } catch {
        n.issues.push({
          code: "invalid_format",
          format: "ipv6",
          input: n.value,
          inst: e,
          continue: !t.abort
        });
      }
    });
  }), oe = n6("$ZodMAC", (e, t) => {
    (t.pattern ?? (t.pattern = iq(t.delimiter)), aJ.init(e, t), e._zod.bag.format = "mac");
  }), ot = n6("$ZodCIDRv4", (e, t) => {
    (t.pattern ?? (t.pattern = iX), aJ.init(e, t));
  }), on = n6("$ZodCIDRv6", (e, t) => {
    (t.pattern ?? (t.pattern = iY), aJ.init(e, t), e._zod.check = n => {
      let r = n.value.split("/");
      try {
        if (2 !== r.length) throw Error();
        let [e, t] = r;
        if (!t) throw Error();
        let n = Number(t);
        if (`${n}` !== t || n < 0 || n > 128) throw Error();
        new URL(`http://[${e}]`);
      } catch {
        n.issues.push({
          code: "invalid_format",
          format: "cidrv6",
          input: n.value,
          inst: e,
          continue: !t.abort
        });
      }
    });
  });
  function or(e) {
    if ("" === e) return !0;
    if (e.length % 4 != 0) return !1;
    try {
      return (atob(e), !0);
    } catch {
      return !1;
    }
  }
  let oi = n6("$ZodBase64", (e, t) => {
    (t.pattern ?? (t.pattern = iQ), aJ.init(e, t), e._zod.bag.contentEncoding = "base64", e._zod.check = n => {
      or(n.value) || n.issues.push({
        code: "invalid_format",
        format: "base64",
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    });
  });
  function oa(e) {
    if (!i1.test(e)) return !1;
    let t = e.replace(/[-_]/g, e => "-" === e ? "+" : "/");
    return or(t.padEnd(4 * Math.ceil(t.length / 4), "="));
  }
  let oo = n6("$ZodBase64URL", (e, t) => {
    (t.pattern ?? (t.pattern = i1), aJ.init(e, t), e._zod.bag.contentEncoding = "base64url", e._zod.check = n => {
      oa(n.value) || n.issues.push({
        code: "invalid_format",
        format: "base64url",
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    });
  }), os = n6("$ZodE164", (e, t) => {
    (t.pattern ?? (t.pattern = i0), aJ.init(e, t));
  });
  function ol(e, t = null) {
    try {
      let n = e.split(".");
      if (3 !== n.length) return !1;
      let [r] = n;
      if (!r) return !1;
      let i = JSON.parse(atob(r));
      if (("typ" in i) && i?.typ !== "JWT" || !i.alg || t && (!(("alg" in i)) || i.alg !== t)) return !1;
      return !0;
    } catch {
      return !1;
    }
  }
  let ou = n6("$ZodJWT", (e, t) => {
    (aJ.init(e, t), e._zod.check = n => {
      ol(n.value, t.alg) || n.issues.push({
        code: "invalid_format",
        format: "jwt",
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    });
  }), od = n6("$ZodCustomStringFormat", (e, t) => {
    (aJ.init(e, t), e._zod.check = n => {
      t.fn(n.value) || n.issues.push({
        code: "invalid_format",
        format: t.format,
        input: n.value,
        inst: e,
        continue: !t.abort
      });
    });
  }), oc = n6("$ZodNumber", (e, t) => {
    (aB.init(e, t), e._zod.pattern = e._zod.bag.pattern ?? ae, e._zod.parse = (n, r) => {
      if (t.coerce) try {
        n.value = Number(n.value);
      } catch (e) {}
      let i = n.value;
      if ("number" == typeof i && !Number.isNaN(i) && Number.isFinite(i)) return n;
      let a = "number" == typeof i ? Number.isNaN(i) ? "NaN" : Number.isFinite(i) ? void 0 : "Infinity" : void 0;
      return (n.issues.push({
        expected: "number",
        code: "invalid_type",
        input: i,
        inst: e,
        ...a ? {
          received: a
        } : {}
      }), n);
    });
  }), of = n6("$ZodNumberFormat", (e, t) => {
    (a_.init(e, t), oc.init(e, t));
  }), om = n6("$ZodBoolean", (e, t) => {
    (aB.init(e, t), e._zod.pattern = at, e._zod.parse = (n, r) => {
      if (t.coerce) try {
        n.value = !!n.value;
      } catch (e) {}
      let i = n.value;
      return ("boolean" == typeof i || n.issues.push({
        expected: "boolean",
        code: "invalid_type",
        input: i,
        inst: e
      }), n);
    });
  }), op = n6("$ZodBigInt", (e, t) => {
    (aB.init(e, t), e._zod.pattern = i5, e._zod.parse = (n, r) => {
      if (t.coerce) try {
        n.value = BigInt(n.value);
      } catch (e) {}
      return ("bigint" == typeof n.value || n.issues.push({
        expected: "bigint",
        code: "invalid_type",
        input: n.value,
        inst: e
      }), n);
    });
  }), ov = n6("$ZodBigIntFormat", (e, t) => {
    (aC.init(e, t), op.init(e, t));
  }), oh = n6("$ZodSymbol", (e, t) => {
    (aB.init(e, t), e._zod.parse = (t, n) => {
      let r = t.value;
      return ("symbol" == typeof r || t.issues.push({
        expected: "symbol",
        code: "invalid_type",
        input: r,
        inst: e
      }), t);
    });
  }), og = n6("$ZodUndefined", (e, t) => {
    (aB.init(e, t), e._zod.pattern = ar, e._zod.values = new Set([void 0]), e._zod.optin = "optional", e._zod.optout = "optional", e._zod.parse = (t, n) => {
      let r = t.value;
      return (void 0 === r || t.issues.push({
        expected: "undefined",
        code: "invalid_type",
        input: r,
        inst: e
      }), t);
    });
  }), ox = n6("$ZodNull", (e, t) => {
    (aB.init(e, t), e._zod.pattern = an, e._zod.values = new Set([null]), e._zod.parse = (t, n) => {
      let r = t.value;
      return (null === r || t.issues.push({
        expected: "null",
        code: "invalid_type",
        input: r,
        inst: e
      }), t);
    });
  }), oy = n6("$ZodAny", (e, t) => {
    (aB.init(e, t), e._zod.parse = e => e);
  }), ob = n6("$ZodUnknown", (e, t) => {
    (aB.init(e, t), e._zod.parse = e => e);
  }), o$ = n6("$ZodNever", (e, t) => {
    (aB.init(e, t), e._zod.parse = (t, n) => (t.issues.push({
      expected: "never",
      code: "invalid_type",
      input: t.value,
      inst: e
    }), t));
  }), ow = n6("$ZodVoid", (e, t) => {
    (aB.init(e, t), e._zod.parse = (t, n) => {
      let r = t.value;
      return (void 0 === r || t.issues.push({
        expected: "void",
        code: "invalid_type",
        input: r,
        inst: e
      }), t);
    });
  }), o_ = n6("$ZodDate", (e, t) => {
    (aB.init(e, t), e._zod.parse = (n, r) => {
      if (t.coerce) try {
        n.value = new Date(n.value);
      } catch (e) {}
      let i = n.value, a = i instanceof Date;
      return (a && !Number.isNaN(i.getTime()) || n.issues.push({
        expected: "date",
        code: "invalid_type",
        input: i,
        ...a ? {
          received: "Invalid Date"
        } : {},
        inst: e
      }), n);
    });
  });
  function oC(e, t, n) {
    (e.issues.length && t.issues.push(...rG(n, e.issues)), t.value[n] = e.value);
  }
  let ok = n6("$ZodArray", (e, t) => {
    (aB.init(e, t), e._zod.parse = (n, r) => {
      let i = n.value;
      if (!Array.isArray(i)) return (n.issues.push({
        expected: "array",
        code: "invalid_type",
        input: i,
        inst: e
      }), n);
      n.value = Array(i.length);
      let a = [];
      for (let e = 0; e < i.length; e++) {
        let o = i[e], s = t.element._zod.run({
          value: o,
          issues: []
        }, r);
        s instanceof Promise ? a.push(s.then(t => oC(t, n, e))) : oC(s, n, e);
      }
      return a.length ? Promise.all(a).then(() => n) : n;
    });
  });
  function oS(e, t, n, r, i) {
    if (e.issues.length) {
      if (i && !((n in r))) return;
      t.issues.push(...rG(n, e.issues));
    }
    void 0 === e.value ? (n in r) && (t.value[n] = void 0) : t.value[n] = e.value;
  }
  function oj(e) {
    let t = Object.keys(e.shape);
    for (let n of t) if (!e.shape?.[n]?._zod?.traits?.has("$ZodType")) throw Error(`Invalid element at key "${n}": expected a Zod schema`);
    let n = rA(e.shape);
    return {
      ...e,
      keys: t,
      keySet: new Set(t),
      numKeys: t.length,
      optionalKeys: new Set(n)
    };
  }
  function oI(e, t, n, r, i, a) {
    let o = [], s = i.keySet, l = i.catchall._zod, u = l.def.type, d = "optional" === l.optout;
    for (let i in t) {
      if (s.has(i)) continue;
      if ("never" === u) {
        o.push(i);
        continue;
      }
      let a = l.run({
        value: t[i],
        issues: []
      }, r);
      a instanceof Promise ? e.push(a.then(e => oS(e, n, i, t, d))) : oS(a, n, i, t, d);
    }
    return (o.length && n.issues.push({
      code: "unrecognized_keys",
      keys: o,
      input: t,
      inst: a
    }), e.length) ? Promise.all(e).then(() => n) : n;
  }
  let oz = n6("$ZodObject", (e, t) => {
    let n;
    aB.init(e, t);
    let r = Object.getOwnPropertyDescriptor(t, "shape");
    if (!r?.get) {
      let e = t.shape;
      Object.defineProperty(t, "shape", {
        get: () => {
          let n = {
            ...e
          };
          return (Object.defineProperty(t, "shape", {
            value: n
          }), n);
        }
      });
    }
    let i = ru(() => oj(t));
    rp(e._zod, "propValues", () => {
      let e = t.shape, n = {};
      for (let t in e) {
        let r = e[t]._zod;
        if (r.values) for (let e of (n[t] ?? (n[t] = new Set()), r.values)) n[t].add(e);
      }
      return n;
    });
    let a = t.catchall;
    e._zod.parse = (t, r) => {
      n ?? (n = i.value);
      let o = t.value;
      if (!rk(o)) return (t.issues.push({
        expected: "object",
        code: "invalid_type",
        input: o,
        inst: e
      }), t);
      t.value = {};
      let s = [], l = n.shape;
      for (let e of n.keys) {
        let n = l[e], i = "optional" === n._zod.optout, a = n._zod.run({
          value: o[e],
          issues: []
        }, r);
        a instanceof Promise ? s.push(a.then(n => oS(n, t, e, o, i))) : oS(a, t, e, o, i);
      }
      return a ? oI(s, o, t, r, i.value, e) : s.length ? Promise.all(s).then(() => t) : t;
    };
  }), oN = n6("$ZodObjectJIT", (e, t) => {
    let n, r;
    oz.init(e, t);
    let i = e._zod.parse, a = ru(() => oj(t)), o = !n8.jitless, s = o && rS.value, l = t.catchall;
    e._zod.parse = (u, d) => {
      r ?? (r = a.value);
      let c = u.value;
      return rk(c) ? o && s && d?.async === !1 && !0 !== d.jitless ? (n || (n = (e => {
        let t = new aR(["shape", "payload", "ctx"]), n = a.value, r = e => {
          let t = rw(e);
          return `shape[${t}]._zod.run({ value: input[${t}], issues: [] }, ctx)`;
        };
        t.write("const input = payload.value;");
        let i = Object.create(null), o = 0;
        for (let e of n.keys) i[e] = `key_${o++}`;
        for (let a of (t.write("const newResult = {};"), n.keys)) {
          let n = i[a], o = rw(a), s = e[a], l = s?._zod?.optout === "optional";
          (t.write(`const ${n} = ${r(a)};`), l ? t.write(`
        if (${n}.issues.length) {
          if (${o} in input) {
            payload.issues = payload.issues.concat(${n}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${o}, ...iss.path] : [${o}]
            })));
          }
        }
        
        if (${n}.value === undefined) {
          if (${o} in input) {
            newResult[${o}] = undefined;
          }
        } else {
          newResult[${o}] = ${n}.value;
        }
        
      `) : t.write(`
        if (${n}.issues.length) {
          payload.issues = payload.issues.concat(${n}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${o}, ...iss.path] : [${o}]
          })));
        }
        
        if (${n}.value === undefined) {
          if (${o} in input) {
            newResult[${o}] = undefined;
          }
        } else {
          newResult[${o}] = ${n}.value;
        }
        
      `));
        }
        (t.write("payload.value = newResult;"), t.write("return payload;"));
        let s = t.compile();
        return (t, n) => s(e, t, n);
      })(t.shape)), u = n(u, d), l) ? oI([], c, u, d, r, e) : u : i(u, d) : (u.issues.push({
        expected: "object",
        code: "invalid_type",
        input: c,
        inst: e
      }), u);
    };
  });
  function oZ(e, t, n, r) {
    for (let n of e) if (0 === n.issues.length) return (t.value = n.value, t);
    let i = e.filter(e => !rW(e));
    return 1 === i.length ? (t.value = i[0].value, i[0]) : (t.issues.push({
      code: "invalid_union",
      input: t.value,
      inst: n,
      errors: e.map(e => e.issues.map(e => rq(e, r, re())))
    }), t);
  }
  let oD = n6("$ZodUnion", (e, t) => {
    (aB.init(e, t), rp(e._zod, "optin", () => t.options.some(e => "optional" === e._zod.optin) ? "optional" : void 0), rp(e._zod, "optout", () => t.options.some(e => "optional" === e._zod.optout) ? "optional" : void 0), rp(e._zod, "values", () => {
      if (t.options.every(e => e._zod.values)) return new Set(t.options.flatMap(e => Array.from(e._zod.values)));
    }), rp(e._zod, "pattern", () => {
      if (t.options.every(e => e._zod.pattern)) {
        let e = t.options.map(e => e._zod.pattern);
        return RegExp(`^(${e.map(e => rc(e.source)).join("|")})$`);
      }
    }));
    let n = 1 === t.options.length, r = t.options[0]._zod.run;
    e._zod.parse = (i, a) => {
      if (n) return r(i, a);
      let o = !1, s = [];
      for (let e of t.options) {
        let t = e._zod.run({
          value: i.value,
          issues: []
        }, a);
        if (t instanceof Promise) (s.push(t), o = !0); else {
          if (0 === t.issues.length) return t;
          s.push(t);
        }
      }
      return o ? Promise.all(s).then(t => oZ(t, i, e, a)) : oZ(s, i, e, a);
    };
  });
  function oE(e, t, n, r) {
    let i = e.filter(e => 0 === e.issues.length);
    return (1 === i.length ? t.value = i[0].value : 0 === i.length ? t.issues.push({
      code: "invalid_union",
      input: t.value,
      inst: n,
      errors: e.map(e => e.issues.map(e => rq(e, r, re())))
    }) : t.issues.push({
      code: "invalid_union",
      input: t.value,
      inst: n,
      errors: [],
      inclusive: !1
    }), t);
  }
  let oO = n6("$ZodXor", (e, t) => {
    (oD.init(e, t), t.inclusive = !1);
    let n = 1 === t.options.length, r = t.options[0]._zod.run;
    e._zod.parse = (i, a) => {
      if (n) return r(i, a);
      let o = !1, s = [];
      for (let e of t.options) {
        let t = e._zod.run({
          value: i.value,
          issues: []
        }, a);
        t instanceof Promise ? (s.push(t), o = !0) : s.push(t);
      }
      return o ? Promise.all(s).then(t => oE(t, i, e, a)) : oE(s, i, e, a);
    };
  }), oU = n6("$ZodDiscriminatedUnion", (e, t) => {
    (t.inclusive = !1, oD.init(e, t));
    let n = e._zod.parse;
    rp(e._zod, "propValues", () => {
      let e = {};
      for (let n of t.options) {
        let r = n._zod.propValues;
        if (!r || 0 === Object.keys(r).length) throw Error(`Invalid discriminated union option at index "${t.options.indexOf(n)}"`);
        for (let [t, n] of Object.entries(r)) for (let r of (e[t] || (e[t] = new Set()), n)) e[t].add(r);
      }
      return e;
    });
    let r = ru(() => {
      let e = t.options, n = new Map();
      for (let r of e) {
        let e = r._zod.propValues?.[t.discriminator];
        if (!e || 0 === e.size) throw Error(`Invalid discriminated union option at index "${t.options.indexOf(r)}"`);
        for (let t of e) {
          if (n.has(t)) throw Error(`Duplicate discriminator value "${String(t)}"`);
          n.set(t, r);
        }
      }
      return n;
    });
    e._zod.parse = (i, a) => {
      let o = i.value;
      if (!rk(o)) return (i.issues.push({
        code: "invalid_type",
        expected: "object",
        input: o,
        inst: e
      }), i);
      let s = r.value.get(o?.[t.discriminator]);
      return s ? s._zod.run(i, a) : t.unionFallback ? n(i, a) : (i.issues.push({
        code: "invalid_union",
        errors: [],
        note: "No matching discriminator",
        discriminator: t.discriminator,
        input: o,
        path: [t.discriminator],
        inst: e
      }), i);
    };
  }), oP = n6("$ZodIntersection", (e, t) => {
    (aB.init(e, t), e._zod.parse = (e, n) => {
      let r = e.value, i = t.left._zod.run({
        value: r,
        issues: []
      }, n), a = t.right._zod.run({
        value: r,
        issues: []
      }, n);
      return i instanceof Promise || a instanceof Promise ? Promise.all([i, a]).then(([t, n]) => oA(e, t, n)) : oA(e, i, a);
    });
  });
  function oA(e, t, n) {
    let r, i = new Map();
    for (let n of t.issues) if ("unrecognized_keys" === n.code) for (let e of (r ?? (r = n), n.keys)) (i.has(e) || i.set(e, {}), i.get(e).l = !0); else e.issues.push(n);
    for (let t of n.issues) if ("unrecognized_keys" === t.code) for (let e of t.keys) (i.has(e) || i.set(e, {}), i.get(e).r = !0); else e.issues.push(t);
    let a = [...i].filter(([, e]) => e.l && e.r).map(([e]) => e);
    if ((a.length && r && e.issues.push({
      ...r,
      keys: a
    }), rW(e))) return e;
    let o = (function e(t, n) {
      if (t === n || t instanceof Date && n instanceof Date && +t == +n) return {
        valid: !0,
        data: t
      };
      if (rj(t) && rj(n)) {
        let r = Object.keys(n), i = Object.keys(t).filter(e => -1 !== r.indexOf(e)), a = {
          ...t,
          ...n
        };
        for (let r of i) {
          let i = e(t[r], n[r]);
          if (!i.valid) return {
            valid: !1,
            mergeErrorPath: [r, ...i.mergeErrorPath]
          };
          a[r] = i.data;
        }
        return {
          valid: !0,
          data: a
        };
      }
      if (Array.isArray(t) && Array.isArray(n)) {
        if (t.length !== n.length) return {
          valid: !1,
          mergeErrorPath: []
        };
        let r = [];
        for (let i = 0; i < t.length; i++) {
          let a = e(t[i], n[i]);
          if (!a.valid) return {
            valid: !1,
            mergeErrorPath: [i, ...a.mergeErrorPath]
          };
          r.push(a.data);
        }
        return {
          valid: !0,
          data: r
        };
      }
      return {
        valid: !1,
        mergeErrorPath: []
      };
    })(t.value, n.value);
    if (!o.valid) throw Error(`Unmergable intersection. Error path: ${JSON.stringify(o.mergeErrorPath)}`);
    return (e.value = o.data, e);
  }
  let oM = n6("$ZodTuple", (e, t) => {
    aB.init(e, t);
    let n = t.items;
    e._zod.parse = (r, i) => {
      let a = r.value;
      if (!Array.isArray(a)) return (r.issues.push({
        input: a,
        inst: e,
        expected: "tuple",
        code: "invalid_type"
      }), r);
      r.value = [];
      let o = [], s = [...n].reverse().findIndex(e => "optional" !== e._zod.optin), l = -1 === s ? 0 : n.length - s;
      if (!t.rest) {
        let t = a.length > n.length, i = a.length < l - 1;
        if (t || i) return (r.issues.push({
          ...t ? {
            code: "too_big",
            maximum: n.length,
            inclusive: !0
          } : {
            code: "too_small",
            minimum: n.length
          },
          input: a,
          inst: e,
          origin: "array"
        }), r);
      }
      let u = -1;
      for (let e of n) {
        if (++u >= a.length && u >= l) continue;
        let t = e._zod.run({
          value: a[u],
          issues: []
        }, i);
        t instanceof Promise ? o.push(t.then(e => oT(e, r, u))) : oT(t, r, u);
      }
      if (t.rest) for (let e of a.slice(n.length)) {
        u++;
        let n = t.rest._zod.run({
          value: e,
          issues: []
        }, i);
        n instanceof Promise ? o.push(n.then(e => oT(e, r, u))) : oT(n, r, u);
      }
      return o.length ? Promise.all(o).then(() => r) : r;
    };
  });
  function oT(e, t, n) {
    (e.issues.length && t.issues.push(...rG(n, e.issues)), t.value[n] = e.value);
  }
  let oL = n6("$ZodRecord", (e, t) => {
    (aB.init(e, t), e._zod.parse = (n, r) => {
      let i = n.value;
      if (!rj(i)) return (n.issues.push({
        expected: "record",
        code: "invalid_type",
        input: i,
        inst: e
      }), n);
      let a = [], o = t.keyType._zod.values;
      if (o) {
        let s;
        n.value = {};
        let l = new Set();
        for (let e of o) if ("string" == typeof e || "number" == typeof e || "symbol" == typeof e) {
          l.add("number" == typeof e ? e.toString() : e);
          let o = t.valueType._zod.run({
            value: i[e],
            issues: []
          }, r);
          o instanceof Promise ? a.push(o.then(t => {
            (t.issues.length && n.issues.push(...rG(e, t.issues)), n.value[e] = t.value);
          })) : (o.issues.length && n.issues.push(...rG(e, o.issues)), n.value[e] = o.value);
        }
        for (let e in i) l.has(e) || (s = s ?? []).push(e);
        s && s.length > 0 && n.issues.push({
          code: "unrecognized_keys",
          input: i,
          inst: e,
          keys: s
        });
      } else for (let o of (n.value = {}, Reflect.ownKeys(i))) {
        if ("__proto__" === o) continue;
        let s = t.keyType._zod.run({
          value: o,
          issues: []
        }, r);
        if (s instanceof Promise) throw Error("Async schemas not supported in object keys currently");
        if ("string" == typeof o && ae.test(o) && s.issues.length) {
          let e = t.keyType._zod.run({
            value: Number(o),
            issues: []
          }, r);
          if (e instanceof Promise) throw Error("Async schemas not supported in object keys currently");
          0 === e.issues.length && (s = e);
        }
        if (s.issues.length) {
          "loose" === t.mode ? n.value[o] = i[o] : n.issues.push({
            code: "invalid_key",
            origin: "record",
            issues: s.issues.map(e => rq(e, r, re())),
            input: o,
            path: [o],
            inst: e
          });
          continue;
        }
        let l = t.valueType._zod.run({
          value: i[o],
          issues: []
        }, r);
        l instanceof Promise ? a.push(l.then(e => {
          (e.issues.length && n.issues.push(...rG(o, e.issues)), n.value[s.value] = e.value);
        })) : (l.issues.length && n.issues.push(...rG(o, l.issues)), n.value[s.value] = l.value);
      }
      return a.length ? Promise.all(a).then(() => n) : n;
    });
  }), oF = n6("$ZodMap", (e, t) => {
    (aB.init(e, t), e._zod.parse = (n, r) => {
      let i = n.value;
      if (!(i instanceof Map)) return (n.issues.push({
        expected: "map",
        code: "invalid_type",
        input: i,
        inst: e
      }), n);
      let a = [];
      for (let [o, s] of (n.value = new Map(), i)) {
        let l = t.keyType._zod.run({
          value: o,
          issues: []
        }, r), u = t.valueType._zod.run({
          value: s,
          issues: []
        }, r);
        l instanceof Promise || u instanceof Promise ? a.push(Promise.all([l, u]).then(([t, a]) => {
          oR(t, a, n, o, i, e, r);
        })) : oR(l, u, n, o, i, e, r);
      }
      return a.length ? Promise.all(a).then(() => n) : n;
    });
  });
  function oR(e, t, n, r, i, a, o) {
    (e.issues.length && (rN.has(typeof r) ? n.issues.push(...rG(r, e.issues)) : n.issues.push({
      code: "invalid_key",
      origin: "map",
      input: i,
      inst: a,
      issues: e.issues.map(e => rq(e, o, re()))
    })), t.issues.length && (rN.has(typeof r) ? n.issues.push(...rG(r, t.issues)) : n.issues.push({
      origin: "map",
      code: "invalid_element",
      input: i,
      inst: a,
      key: r,
      issues: t.issues.map(e => rq(e, o, re()))
    })), n.value.set(e.value, t.value));
  }
  let oV = n6("$ZodSet", (e, t) => {
    (aB.init(e, t), e._zod.parse = (n, r) => {
      let i = n.value;
      if (!(i instanceof Set)) return (n.issues.push({
        input: i,
        inst: e,
        expected: "set",
        code: "invalid_type"
      }), n);
      let a = [];
      for (let e of (n.value = new Set(), i)) {
        let i = t.valueType._zod.run({
          value: e,
          issues: []
        }, r);
        i instanceof Promise ? a.push(i.then(e => oB(e, n))) : oB(i, n);
      }
      return a.length ? Promise.all(a).then(() => n) : n;
    });
  });
  function oB(e, t) {
    (e.issues.length && t.issues.push(...e.issues), t.value.add(e.value));
  }
  let oH = n6("$ZodEnum", (e, t) => {
    aB.init(e, t);
    let n = ro(t.entries), r = new Set(n);
    (e._zod.values = r, e._zod.pattern = RegExp(`^(${n.filter(e => rN.has(typeof e)).map(e => "string" == typeof e ? rD(e) : e.toString()).join("|")})$`), e._zod.parse = (t, i) => {
      let a = t.value;
      return (r.has(a) || t.issues.push({
        code: "invalid_value",
        values: n,
        input: a,
        inst: e
      }), t);
    });
  }), oJ = n6("$ZodLiteral", (e, t) => {
    if ((aB.init(e, t), 0 === t.values.length)) throw Error("Cannot create literal schema with no valid values");
    let n = new Set(t.values);
    (e._zod.values = n, e._zod.pattern = RegExp(`^(${t.values.map(e => "string" == typeof e ? rD(e) : e ? rD(e.toString()) : String(e)).join("|")})$`), e._zod.parse = (r, i) => {
      let a = r.value;
      return (n.has(a) || r.issues.push({
        code: "invalid_value",
        values: t.values,
        input: a,
        inst: e
      }), r);
    });
  }), oW = n6("$ZodFile", (e, t) => {
    (aB.init(e, t), e._zod.parse = (t, n) => {
      let r = t.value;
      return (r instanceof File || t.issues.push({
        expected: "file",
        code: "invalid_type",
        input: r,
        inst: e
      }), t);
    });
  }), oG = n6("$ZodTransform", (e, t) => {
    (aB.init(e, t), e._zod.parse = (n, r) => {
      if ("backward" === r.direction) throw new n5(e.constructor.name);
      let i = t.transform(n.value, n);
      if (r.async) return (i instanceof Promise ? i : Promise.resolve(i)).then(e => (n.value = e, n));
      if (i instanceof Promise) throw new n3();
      return (n.value = i, n);
    });
  });
  function oK(e, t) {
    return e.issues.length && void 0 === t ? {
      issues: [],
      value: void 0
    } : e;
  }
  let oq = n6("$ZodOptional", (e, t) => {
    (aB.init(e, t), e._zod.optin = "optional", e._zod.optout = "optional", rp(e._zod, "values", () => t.innerType._zod.values ? new Set([...t.innerType._zod.values, void 0]) : void 0), rp(e._zod, "pattern", () => {
      let e = t.innerType._zod.pattern;
      return e ? RegExp(`^(${rc(e.source)})?$`) : void 0;
    }), e._zod.parse = (e, n) => {
      if ("optional" === t.innerType._zod.optin) {
        let r = t.innerType._zod.run(e, n);
        return r instanceof Promise ? r.then(t => oK(t, e.value)) : oK(r, e.value);
      }
      return void 0 === e.value ? e : t.innerType._zod.run(e, n);
    });
  }), oX = n6("$ZodExactOptional", (e, t) => {
    (oq.init(e, t), rp(e._zod, "values", () => t.innerType._zod.values), rp(e._zod, "pattern", () => t.innerType._zod.pattern), e._zod.parse = (e, n) => t.innerType._zod.run(e, n));
  }), oY = n6("$ZodNullable", (e, t) => {
    (aB.init(e, t), rp(e._zod, "optin", () => t.innerType._zod.optin), rp(e._zod, "optout", () => t.innerType._zod.optout), rp(e._zod, "pattern", () => {
      let e = t.innerType._zod.pattern;
      return e ? RegExp(`^(${rc(e.source)}|null)$`) : void 0;
    }), rp(e._zod, "values", () => t.innerType._zod.values ? new Set([...t.innerType._zod.values, null]) : void 0), e._zod.parse = (e, n) => null === e.value ? e : t.innerType._zod.run(e, n));
  }), oQ = n6("$ZodDefault", (e, t) => {
    (aB.init(e, t), e._zod.optin = "optional", rp(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, n) => {
      if ("backward" === n.direction) return t.innerType._zod.run(e, n);
      if (void 0 === e.value) return (e.value = t.defaultValue, e);
      let r = t.innerType._zod.run(e, n);
      return r instanceof Promise ? r.then(e => o1(e, t)) : o1(r, t);
    });
  });
  function o1(e, t) {
    return (void 0 === e.value && (e.value = t.defaultValue), e);
  }
  let o0 = n6("$ZodPrefault", (e, t) => {
    (aB.init(e, t), e._zod.optin = "optional", rp(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, n) => ("backward" === n.direction || void 0 === e.value && (e.value = t.defaultValue), t.innerType._zod.run(e, n)));
  }), o2 = n6("$ZodNonOptional", (e, t) => {
    (aB.init(e, t), rp(e._zod, "values", () => {
      let e = t.innerType._zod.values;
      return e ? new Set([...e].filter(e => void 0 !== e)) : void 0;
    }), e._zod.parse = (n, r) => {
      let i = t.innerType._zod.run(n, r);
      return i instanceof Promise ? i.then(t => o9(t, e)) : o9(i, e);
    });
  });
  function o9(e, t) {
    return (e.issues.length || void 0 !== e.value || e.issues.push({
      code: "invalid_type",
      expected: "nonoptional",
      input: e.value,
      inst: t
    }), e);
  }
  let o4 = n6("$ZodSuccess", (e, t) => {
    (aB.init(e, t), e._zod.parse = (e, n) => {
      if ("backward" === n.direction) throw new n5("ZodSuccess");
      let r = t.innerType._zod.run(e, n);
      return r instanceof Promise ? r.then(t => (e.value = 0 === t.issues.length, e)) : (e.value = 0 === r.issues.length, e);
    });
  }), o6 = n6("$ZodCatch", (e, t) => {
    (aB.init(e, t), rp(e._zod, "optin", () => t.innerType._zod.optin), rp(e._zod, "optout", () => t.innerType._zod.optout), rp(e._zod, "values", () => t.innerType._zod.values), e._zod.parse = (e, n) => {
      if ("backward" === n.direction) return t.innerType._zod.run(e, n);
      let r = t.innerType._zod.run(e, n);
      return r instanceof Promise ? r.then(r => (e.value = r.value, r.issues.length && (e.value = t.catchValue({
        ...e,
        error: {
          issues: r.issues.map(e => rq(e, n, re()))
        },
        input: e.value
      }), e.issues = []), e)) : (e.value = r.value, r.issues.length && (e.value = t.catchValue({
        ...e,
        error: {
          issues: r.issues.map(e => rq(e, n, re()))
        },
        input: e.value
      }), e.issues = []), e);
    });
  }), o7 = n6("$ZodNaN", (e, t) => {
    (aB.init(e, t), e._zod.parse = (t, n) => ("number" == typeof t.value && Number.isNaN(t.value) || t.issues.push({
      input: t.value,
      inst: e,
      expected: "nan",
      code: "invalid_type"
    }), t));
  }), o3 = n6("$ZodPipe", (e, t) => {
    (aB.init(e, t), rp(e._zod, "values", () => t.in._zod.values), rp(e._zod, "optin", () => t.in._zod.optin), rp(e._zod, "optout", () => t.out._zod.optout), rp(e._zod, "propValues", () => t.in._zod.propValues), e._zod.parse = (e, n) => {
      if ("backward" === n.direction) {
        let r = t.out._zod.run(e, n);
        return r instanceof Promise ? r.then(e => o5(e, t.in, n)) : o5(r, t.in, n);
      }
      let r = t.in._zod.run(e, n);
      return r instanceof Promise ? r.then(e => o5(e, t.out, n)) : o5(r, t.out, n);
    });
  });
  function o5(e, t, n) {
    return e.issues.length ? (e.aborted = !0, e) : t._zod.run({
      value: e.value,
      issues: e.issues
    }, n);
  }
  let o8 = n6("$ZodCodec", (e, t) => {
    (aB.init(e, t), rp(e._zod, "values", () => t.in._zod.values), rp(e._zod, "optin", () => t.in._zod.optin), rp(e._zod, "optout", () => t.out._zod.optout), rp(e._zod, "propValues", () => t.in._zod.propValues), e._zod.parse = (e, n) => {
      if ("forward" === (n.direction || "forward")) {
        let r = t.in._zod.run(e, n);
        return r instanceof Promise ? r.then(e => se(e, t, n)) : se(r, t, n);
      }
      {
        let r = t.out._zod.run(e, n);
        return r instanceof Promise ? r.then(e => se(e, t, n)) : se(r, t, n);
      }
    });
  });
  function se(e, t, n) {
    if (e.issues.length) return (e.aborted = !0, e);
    if ("forward" === (n.direction || "forward")) {
      let r = t.transform(e.value, e);
      return r instanceof Promise ? r.then(r => st(e, r, t.out, n)) : st(e, r, t.out, n);
    }
    {
      let r = t.reverseTransform(e.value, e);
      return r instanceof Promise ? r.then(r => st(e, r, t.in, n)) : st(e, r, t.in, n);
    }
  }
  function st(e, t, n, r) {
    return e.issues.length ? (e.aborted = !0, e) : n._zod.run({
      value: t,
      issues: e.issues
    }, r);
  }
  let sn = n6("$ZodReadonly", (e, t) => {
    (aB.init(e, t), rp(e._zod, "propValues", () => t.innerType._zod.propValues), rp(e._zod, "values", () => t.innerType._zod.values), rp(e._zod, "optin", () => t.innerType?._zod?.optin), rp(e._zod, "optout", () => t.innerType?._zod?.optout), e._zod.parse = (e, n) => {
      if ("backward" === n.direction) return t.innerType._zod.run(e, n);
      let r = t.innerType._zod.run(e, n);
      return r instanceof Promise ? r.then(sr) : sr(r);
    });
  });
  function sr(e) {
    return (e.value = Object.freeze(e.value), e);
  }
  let si = n6("$ZodTemplateLiteral", (e, t) => {
    aB.init(e, t);
    let n = [];
    for (let e of t.parts) if ("object" == typeof e && null !== e) {
      if (!e._zod.pattern) throw Error(`Invalid template literal part, no pattern found: ${[...e._zod.traits].shift()}`);
      let t = e._zod.pattern instanceof RegExp ? e._zod.pattern.source : e._zod.pattern;
      if (!t) throw Error(`Invalid template literal part: ${e._zod.traits}`);
      let r = +!!t.startsWith("^"), i = t.endsWith("$") ? t.length - 1 : t.length;
      n.push(t.slice(r, i));
    } else if (null === e || rZ.has(typeof e)) n.push(rD(`${e}`)); else throw Error(`Invalid template literal part: ${e}`);
    (e._zod.pattern = RegExp(`^${n.join("")}$`), e._zod.parse = (n, r) => ("string" != typeof n.value ? n.issues.push({
      input: n.value,
      inst: e,
      expected: "string",
      code: "invalid_type"
    }) : (e._zod.pattern.lastIndex = 0, e._zod.pattern.test(n.value) || n.issues.push({
      input: n.value,
      inst: e,
      code: "invalid_format",
      format: t.format ?? "template_literal",
      pattern: e._zod.pattern.source
    })), n));
  }), sa = n6("$ZodFunction", (e, t) => (aB.init(e, t), e._def = t, e._zod.def = t, e.implement = t => {
    if ("function" != typeof t) throw Error("implement() must be called with a function");
    return function (...n) {
      let r = Reflect.apply(t, this, e._def.input ? iu(e._def.input, n) : n);
      return e._def.output ? iu(e._def.output, r) : r;
    };
  }, e.implementAsync = t => {
    if ("function" != typeof t) throw Error("implementAsync() must be called with a function");
    return async function (...n) {
      let r = e._def.input ? await ic(e._def.input, n) : n, i = await Reflect.apply(t, this, r);
      return e._def.output ? await ic(e._def.output, i) : i;
    };
  }, e._zod.parse = (t, n) => ("function" != typeof t.value ? t.issues.push({
    code: "invalid_type",
    expected: "function",
    input: t.value,
    inst: e
  }) : e._def.output && "promise" === e._def.output._zod.def.type ? t.value = e.implementAsync(t.value) : t.value = e.implement(t.value), t), e.input = (...t) => {
    let n = e.constructor;
    return new n(Array.isArray(t[0]) ? {
      type: "function",
      input: new oM({
        type: "tuple",
        items: t[0],
        rest: t[1]
      }),
      output: e._def.output
    } : {
      type: "function",
      input: t[0],
      output: e._def.output
    });
  }, e.output = t => new e.constructor({
    type: "function",
    input: e._def.input,
    output: t
  }), e)), so = n6("$ZodPromise", (e, t) => {
    (aB.init(e, t), e._zod.parse = (e, n) => Promise.resolve(e.value).then(e => t.innerType._zod.run({
      value: e,
      issues: []
    }, n)));
  }), ss = n6("$ZodLazy", (e, t) => {
    (aB.init(e, t), rp(e._zod, "innerType", () => t.getter()), rp(e._zod, "pattern", () => e._zod.innerType?._zod?.pattern), rp(e._zod, "propValues", () => e._zod.innerType?._zod?.propValues), rp(e._zod, "optin", () => e._zod.innerType?._zod?.optin ?? void 0), rp(e._zod, "optout", () => e._zod.innerType?._zod?.optout ?? void 0), e._zod.parse = (t, n) => e._zod.innerType._zod.run(t, n));
  }), sl = n6("$ZodCustom", (e, t) => {
    (ax.init(e, t), aB.init(e, t), e._zod.parse = (e, t) => e, e._zod.check = n => {
      let r = n.value, i = t.fn(r);
      if (i instanceof Promise) return i.then(t => su(t, n, r, e));
      su(i, n, r, e);
    });
  });
  function su(e, t, n, r) {
    if (!e) {
      let e = {
        code: "custom",
        input: n,
        inst: r,
        path: [...r._zod.def.path ?? []],
        continue: !r._zod.def.abort
      };
      (r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(r1(e)));
    }
  }
  function sd(e, t, n, r) {
    let i = Math.abs(e), a = i % 10, o = i % 100;
    return o >= 11 && o <= 19 ? r : 1 === a ? t : a >= 2 && a <= 4 ? n : r;
  }
  function sc() {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "characters",
          verb: "to have"
        },
        file: {
          unit: "bytes",
          verb: "to have"
        },
        array: {
          unit: "items",
          verb: "to have"
        },
        set: {
          unit: "items",
          verb: "to have"
        },
        map: {
          unit: "entries",
          verb: "to have"
        }
      }, t = {
        regex: "input",
        email: "email address",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO datetime",
        date: "ISO date",
        time: "ISO time",
        duration: "ISO duration",
        ipv4: "IPv4 address",
        ipv6: "IPv6 address",
        mac: "MAC address",
        cidrv4: "IPv4 range",
        cidrv6: "IPv6 range",
        base64: "base64-encoded string",
        base64url: "base64url-encoded string",
        json_string: "JSON string",
        e164: "E.164 number",
        jwt: "JWT",
        template_literal: "input"
      }, n = {
        nan: "NaN"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              return `Invalid input: expected ${e}, received ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Invalid input: expected ${rP(r.values[0])}`;
            return `Invalid option: expected one of ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Too big: expected ${r.origin ?? "value"} to have ${t}${r.maximum.toString()} ${n.unit ?? "elements"}`;
              return `Too big: expected ${r.origin ?? "value"} to be ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Too small: expected ${r.origin} to have ${t}${r.minimum.toString()} ${n.unit}`;
              return `Too small: expected ${r.origin} to be ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Invalid string: must start with "${r.prefix}"`;
            if ("ends_with" === r.format) return `Invalid string: must end with "${r.suffix}"`;
            if ("includes" === r.format) return `Invalid string: must include "${r.includes}"`;
            if ("regex" === r.format) return `Invalid string: must match pattern ${r.pattern}`;
            return `Invalid ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Invalid number: must be a multiple of ${r.divisor}`;
          case "unrecognized_keys":
            return `Unrecognized key${r.keys.length > 1 ? "s" : ""}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Invalid key in ${r.origin}`;
          case "invalid_union":
          default:
            return "Invalid input";
          case "invalid_element":
            return `Invalid value in ${r.origin}`;
        }
      })
    };
  }
  function sf(e, t, n) {
    return 1 === Math.abs(e) ? t : n;
  }
  function sm(e) {
    if (!e) return "";
    let t = e[e.length - 1];
    return e + (["ա", "ե", "ը", "ի", "ո", "ու", "օ"].includes(t) ? "ն" : "ը");
  }
  function sp() {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "តួអក្សរ",
          verb: "គួរមាន"
        },
        file: {
          unit: "បៃ",
          verb: "គួរមាន"
        },
        array: {
          unit: "ធាតុ",
          verb: "គួរមាន"
        },
        set: {
          unit: "ធាតុ",
          verb: "គួរមាន"
        }
      }, t = {
        regex: "ទិន្នន័យបញ្ចូល",
        email: "អាសយដ្ឋានអ៊ីមែល",
        url: "URL",
        emoji: "សញ្ញាអារម្មណ៍",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "កាលបរិច្ឆេទ និងម៉ោង ISO",
        date: "កាលបរិច្ឆេទ ISO",
        time: "ម៉ោង ISO",
        duration: "រយៈពេល ISO",
        ipv4: "អាសយដ្ឋាន IPv4",
        ipv6: "អាសយដ្ឋាន IPv6",
        cidrv4: "ដែនអាសយដ្ឋាន IPv4",
        cidrv6: "ដែនអាសយដ្ឋាន IPv6",
        base64: "ខ្សែអក្សរអ៊ិកូដ base64",
        base64url: "ខ្សែអក្សរអ៊ិកូដ base64url",
        json_string: "ខ្សែអក្សរ JSON",
        e164: "លេខ E.164",
        jwt: "JWT",
        template_literal: "ទិន្នន័យបញ្ចូល"
      }, n = {
        nan: "NaN",
        number: "លេខ",
        array: "អារេ (Array)",
        null: "គ្មានតម្លៃ (null)"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `ទិន្នន័យបញ្ចូលមិនត្រឹមត្រូវ៖ ត្រូវការ instanceof ${r.expected} ប៉ុន្តែទទួលបាន ${i}`;
              return `ទិន្នន័យបញ្ចូលមិនត្រឹមត្រូវ៖ ត្រូវការ ${e} ប៉ុន្តែទទួលបាន ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `ទិន្នន័យបញ្ចូលមិនត្រឹមត្រូវ៖ ត្រូវការ ${rP(r.values[0])}`;
            return `ជម្រើសមិនត្រឹមត្រូវ៖ ត្រូវជាមួយក្នុងចំណោម ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `ធំពេក៖ ត្រូវការ ${r.origin ?? "តម្លៃ"} ${t} ${r.maximum.toString()} ${n.unit ?? "ធាតុ"}`;
              return `ធំពេក៖ ត្រូវការ ${r.origin ?? "តម្លៃ"} ${t} ${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `តូចពេក៖ ត្រូវការ ${r.origin} ${t} ${r.minimum.toString()} ${n.unit}`;
              return `តូចពេក៖ ត្រូវការ ${r.origin} ${t} ${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវចាប់ផ្តើមដោយ "${r.prefix}"`;
            if ("ends_with" === r.format) return `ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវបញ្ចប់ដោយ "${r.suffix}"`;
            if ("includes" === r.format) return `ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវមាន "${r.includes}"`;
            if ("regex" === r.format) return `ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវតែផ្គូផ្គងនឹងទម្រង់ដែលបានកំណត់ ${r.pattern}`;
            return `មិនត្រឹមត្រូវ៖ ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `លេខមិនត្រឹមត្រូវ៖ ត្រូវតែជាពហុគុណនៃ ${r.divisor}`;
          case "unrecognized_keys":
            return `រកឃើញសោមិនស្គាល់៖ ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `សោមិនត្រឹមត្រូវនៅក្នុង ${r.origin}`;
          case "invalid_union":
          default:
            return `ទិន្នន័យមិនត្រឹមត្រូវ`;
          case "invalid_element":
            return `ទិន្នន័យមិនត្រឹមត្រូវនៅក្នុង ${r.origin}`;
        }
      })
    };
  }
  e.s(["$ZodAny", 0, oy, "$ZodArray", 0, ok, "$ZodBase64", 0, oi, "$ZodBase64URL", 0, oo, "$ZodBigInt", 0, op, "$ZodBigIntFormat", 0, ov, "$ZodBoolean", 0, om, "$ZodCIDRv4", 0, ot, "$ZodCIDRv6", 0, on, "$ZodCUID", 0, aQ, "$ZodCUID2", 0, a1, "$ZodCatch", 0, o6, "$ZodCodec", 0, o8, "$ZodCustom", 0, sl, "$ZodCustomStringFormat", 0, od, "$ZodDate", 0, o_, "$ZodDefault", 0, oQ, "$ZodDiscriminatedUnion", 0, oU, "$ZodE164", 0, os, "$ZodEmail", 0, aK, "$ZodEmoji", 0, aX, "$ZodEnum", 0, oH, "$ZodExactOptional", 0, oX, "$ZodFile", 0, oW, "$ZodFunction", 0, sa, "$ZodGUID", 0, aW, "$ZodIPv4", 0, a5, "$ZodIPv6", 0, a8, "$ZodISODate", 0, a6, "$ZodISODateTime", 0, a4, "$ZodISODuration", 0, a3, "$ZodISOTime", 0, a7, "$ZodIntersection", 0, oP, "$ZodJWT", 0, ou, "$ZodKSUID", 0, a9, "$ZodLazy", 0, ss, "$ZodLiteral", 0, oJ, "$ZodMAC", 0, oe, "$ZodMap", 0, oF, "$ZodNaN", 0, o7, "$ZodNanoID", 0, aY, "$ZodNever", 0, o$, "$ZodNonOptional", 0, o2, "$ZodNull", 0, ox, "$ZodNullable", 0, oY, "$ZodNumber", 0, oc, "$ZodNumberFormat", 0, of, "$ZodObject", 0, oz, "$ZodObjectJIT", 0, oN, "$ZodOptional", 0, oq, "$ZodPipe", 0, o3, "$ZodPrefault", 0, o0, "$ZodPromise", 0, so, "$ZodReadonly", 0, sn, "$ZodRecord", 0, oL, "$ZodSet", 0, oV, "$ZodString", 0, aH, "$ZodStringFormat", 0, aJ, "$ZodSuccess", 0, o4, "$ZodSymbol", 0, oh, "$ZodTemplateLiteral", 0, si, "$ZodTransform", 0, oG, "$ZodTuple", 0, oM, "$ZodType", 0, aB, "$ZodULID", 0, a0, "$ZodURL", 0, aq, "$ZodUUID", 0, aG, "$ZodUndefined", 0, og, "$ZodUnion", 0, oD, "$ZodUnknown", 0, ob, "$ZodVoid", 0, ow, "$ZodXID", 0, a2, "$ZodXor", 0, oO, "isValidBase64", () => or, "isValidBase64URL", () => oa, "isValidJWT", () => ol], 76094);
  let sv = e => e.charAt(0).toUpperCase() + e.slice(1);
  function sh(e) {
    let t = Math.abs(e), n = t % 10, r = t % 100;
    return r >= 11 && r <= 19 || 0 === n ? "many" : 1 === n ? "one" : "few";
  }
  function sg(e, t, n, r) {
    let i = Math.abs(e), a = i % 10, o = i % 100;
    return o >= 11 && o <= 19 ? r : 1 === a ? t : a >= 2 && a <= 4 ? n : r;
  }
  function sx() {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "символів",
          verb: "матиме"
        },
        file: {
          unit: "байтів",
          verb: "матиме"
        },
        array: {
          unit: "елементів",
          verb: "матиме"
        },
        set: {
          unit: "елементів",
          verb: "матиме"
        }
      }, t = {
        regex: "вхідні дані",
        email: "адреса електронної пошти",
        url: "URL",
        emoji: "емодзі",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "дата та час ISO",
        date: "дата ISO",
        time: "час ISO",
        duration: "тривалість ISO",
        ipv4: "адреса IPv4",
        ipv6: "адреса IPv6",
        cidrv4: "діапазон IPv4",
        cidrv6: "діапазон IPv6",
        base64: "рядок у кодуванні base64",
        base64url: "рядок у кодуванні base64url",
        json_string: "рядок JSON",
        e164: "номер E.164",
        jwt: "JWT",
        template_literal: "вхідні дані"
      }, n = {
        nan: "NaN",
        number: "число",
        array: "масив"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Неправильні вхідні дані: очікується instanceof ${r.expected}, отримано ${i}`;
              return `Неправильні вхідні дані: очікується ${e}, отримано ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Неправильні вхідні дані: очікується ${rP(r.values[0])}`;
            return `Неправильна опція: очікується одне з ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Занадто велике: очікується, що ${r.origin ?? "значення"} ${n.verb} ${t}${r.maximum.toString()} ${n.unit ?? "елементів"}`;
              return `Занадто велике: очікується, що ${r.origin ?? "значення"} буде ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Занадто мале: очікується, що ${r.origin} ${n.verb} ${t}${r.minimum.toString()} ${n.unit}`;
              return `Занадто мале: очікується, що ${r.origin} буде ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Неправильний рядок: повинен починатися з "${r.prefix}"`;
            if ("ends_with" === r.format) return `Неправильний рядок: повинен закінчуватися на "${r.suffix}"`;
            if ("includes" === r.format) return `Неправильний рядок: повинен містити "${r.includes}"`;
            if ("regex" === r.format) return `Неправильний рядок: повинен відповідати шаблону ${r.pattern}`;
            return `Неправильний ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Неправильне число: повинно бути кратним ${r.divisor}`;
          case "unrecognized_keys":
            return `Нерозпізнаний ключ${r.keys.length > 1 ? "і" : ""}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Неправильний ключ у ${r.origin}`;
          case "invalid_union":
            return "Неправильні вхідні дані";
          case "invalid_element":
            return `Неправильне значення у ${r.origin}`;
          default:
            return `Неправильні вхідні дані`;
        }
      })
    };
  }
  e.s([], 43365);
  let sy = Symbol("ZodOutput"), sb = Symbol("ZodInput");
  class s$ {
    constructor() {
      (this._map = new WeakMap(), this._idmap = new Map());
    }
    add(e, ...t) {
      let n = t[0];
      return (this._map.set(e, n), n && "object" == typeof n && ("id" in n) && this._idmap.set(n.id, e), this);
    }
    clear() {
      return (this._map = new WeakMap(), this._idmap = new Map(), this);
    }
    remove(e) {
      let t = this._map.get(e);
      return (t && "object" == typeof t && ("id" in t) && this._idmap.delete(t.id), this._map.delete(e), this);
    }
    get(e) {
      let t = e._zod.parent;
      if (t) {
        let n = {
          ...this.get(t) ?? ({})
        };
        delete n.id;
        let r = {
          ...n,
          ...this._map.get(e)
        };
        return Object.keys(r).length ? r : void 0;
      }
      return this._map.get(e);
    }
    has(e) {
      return this._map.has(e);
    }
  }
  function sw() {
    return new s$();
  }
  (u = globalThis).__zod_globalRegistry ?? (u.__zod_globalRegistry = sw());
  let s_ = globalThis.__zod_globalRegistry;
  function sC(e, t) {
    return new e({
      type: "string",
      ...rO(t)
    });
  }
  function sk(e, t) {
    return new e({
      type: "string",
      coerce: !0,
      ...rO(t)
    });
  }
  function sS(e, t) {
    return new e({
      type: "string",
      format: "email",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sj(e, t) {
    return new e({
      type: "string",
      format: "guid",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sI(e, t) {
    return new e({
      type: "string",
      format: "uuid",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sz(e, t) {
    return new e({
      type: "string",
      format: "uuid",
      check: "string_format",
      abort: !1,
      version: "v4",
      ...rO(t)
    });
  }
  function sN(e, t) {
    return new e({
      type: "string",
      format: "uuid",
      check: "string_format",
      abort: !1,
      version: "v6",
      ...rO(t)
    });
  }
  function sZ(e, t) {
    return new e({
      type: "string",
      format: "uuid",
      check: "string_format",
      abort: !1,
      version: "v7",
      ...rO(t)
    });
  }
  function sD(e, t) {
    return new e({
      type: "string",
      format: "url",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sE(e, t) {
    return new e({
      type: "string",
      format: "emoji",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sO(e, t) {
    return new e({
      type: "string",
      format: "nanoid",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sU(e, t) {
    return new e({
      type: "string",
      format: "cuid",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sP(e, t) {
    return new e({
      type: "string",
      format: "cuid2",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sA(e, t) {
    return new e({
      type: "string",
      format: "ulid",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sM(e, t) {
    return new e({
      type: "string",
      format: "xid",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sT(e, t) {
    return new e({
      type: "string",
      format: "ksuid",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sL(e, t) {
    return new e({
      type: "string",
      format: "ipv4",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sF(e, t) {
    return new e({
      type: "string",
      format: "ipv6",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sR(e, t) {
    return new e({
      type: "string",
      format: "mac",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sV(e, t) {
    return new e({
      type: "string",
      format: "cidrv4",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sB(e, t) {
    return new e({
      type: "string",
      format: "cidrv6",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sH(e, t) {
    return new e({
      type: "string",
      format: "base64",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sJ(e, t) {
    return new e({
      type: "string",
      format: "base64url",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sW(e, t) {
    return new e({
      type: "string",
      format: "e164",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  function sG(e, t) {
    return new e({
      type: "string",
      format: "jwt",
      check: "string_format",
      abort: !1,
      ...rO(t)
    });
  }
  e.s(["$ZodRegistry", () => s$, "$input", 0, sb, "$output", 0, sy, "globalRegistry", 0, s_, "registry", () => sw], 25527);
  let sK = {
    Any: null,
    Minute: -1,
    Second: 0,
    Millisecond: 3,
    Microsecond: 6
  };
  function sq(e, t) {
    return new e({
      type: "string",
      format: "datetime",
      check: "string_format",
      offset: !1,
      local: !1,
      precision: null,
      ...rO(t)
    });
  }
  function sX(e, t) {
    return new e({
      type: "string",
      format: "date",
      check: "string_format",
      ...rO(t)
    });
  }
  function sY(e, t) {
    return new e({
      type: "string",
      format: "time",
      check: "string_format",
      precision: null,
      ...rO(t)
    });
  }
  function sQ(e, t) {
    return new e({
      type: "string",
      format: "duration",
      check: "string_format",
      ...rO(t)
    });
  }
  function s1(e, t) {
    return new e({
      type: "number",
      checks: [],
      ...rO(t)
    });
  }
  function s0(e, t) {
    return new e({
      type: "number",
      coerce: !0,
      checks: [],
      ...rO(t)
    });
  }
  function s2(e, t) {
    return new e({
      type: "number",
      check: "number_format",
      abort: !1,
      format: "safeint",
      ...rO(t)
    });
  }
  function s9(e, t) {
    return new e({
      type: "number",
      check: "number_format",
      abort: !1,
      format: "float32",
      ...rO(t)
    });
  }
  function s4(e, t) {
    return new e({
      type: "number",
      check: "number_format",
      abort: !1,
      format: "float64",
      ...rO(t)
    });
  }
  function s6(e, t) {
    return new e({
      type: "number",
      check: "number_format",
      abort: !1,
      format: "int32",
      ...rO(t)
    });
  }
  function s7(e, t) {
    return new e({
      type: "number",
      check: "number_format",
      abort: !1,
      format: "uint32",
      ...rO(t)
    });
  }
  function s3(e, t) {
    return new e({
      type: "boolean",
      ...rO(t)
    });
  }
  function s5(e, t) {
    return new e({
      type: "boolean",
      coerce: !0,
      ...rO(t)
    });
  }
  function s8(e, t) {
    return new e({
      type: "bigint",
      ...rO(t)
    });
  }
  function le(e, t) {
    return new e({
      type: "bigint",
      coerce: !0,
      ...rO(t)
    });
  }
  function lt(e, t) {
    return new e({
      type: "bigint",
      check: "bigint_format",
      abort: !1,
      format: "int64",
      ...rO(t)
    });
  }
  function ln(e, t) {
    return new e({
      type: "bigint",
      check: "bigint_format",
      abort: !1,
      format: "uint64",
      ...rO(t)
    });
  }
  function lr(e, t) {
    return new e({
      type: "symbol",
      ...rO(t)
    });
  }
  function li(e, t) {
    return new e({
      type: "undefined",
      ...rO(t)
    });
  }
  function la(e, t) {
    return new e({
      type: "null",
      ...rO(t)
    });
  }
  function lo(e) {
    return new e({
      type: "any"
    });
  }
  function ls(e) {
    return new e({
      type: "unknown"
    });
  }
  function ll(e, t) {
    return new e({
      type: "never",
      ...rO(t)
    });
  }
  function lu(e, t) {
    return new e({
      type: "void",
      ...rO(t)
    });
  }
  function ld(e, t) {
    return new e({
      type: "date",
      ...rO(t)
    });
  }
  function lc(e, t) {
    return new e({
      type: "date",
      coerce: !0,
      ...rO(t)
    });
  }
  function lf(e, t) {
    return new e({
      type: "nan",
      ...rO(t)
    });
  }
  function lm(e, t) {
    return new ab({
      check: "less_than",
      ...rO(t),
      value: e,
      inclusive: !1
    });
  }
  function lp(e, t) {
    return new ab({
      check: "less_than",
      ...rO(t),
      value: e,
      inclusive: !0
    });
  }
  function lv(e, t) {
    return new a$({
      check: "greater_than",
      ...rO(t),
      value: e,
      inclusive: !1
    });
  }
  function lh(e, t) {
    return new a$({
      check: "greater_than",
      ...rO(t),
      value: e,
      inclusive: !0
    });
  }
  function lg(e) {
    return lv(0, e);
  }
  function lx(e) {
    return lm(0, e);
  }
  function ly(e) {
    return lp(0, e);
  }
  function lb(e) {
    return lh(0, e);
  }
  function l$(e, t) {
    return new aw({
      check: "multiple_of",
      ...rO(t),
      value: e
    });
  }
  function lw(e, t) {
    return new ak({
      check: "max_size",
      ...rO(t),
      maximum: e
    });
  }
  function l_(e, t) {
    return new aS({
      check: "min_size",
      ...rO(t),
      minimum: e
    });
  }
  function lC(e, t) {
    return new aj({
      check: "size_equals",
      ...rO(t),
      size: e
    });
  }
  function lk(e, t) {
    return new aI({
      check: "max_length",
      ...rO(t),
      maximum: e
    });
  }
  function lS(e, t) {
    return new az({
      check: "min_length",
      ...rO(t),
      minimum: e
    });
  }
  function lj(e, t) {
    return new aN({
      check: "length_equals",
      ...rO(t),
      length: e
    });
  }
  function lI(e, t) {
    return new aD({
      check: "string_format",
      format: "regex",
      ...rO(t),
      pattern: e
    });
  }
  function lz(e) {
    return new aE({
      check: "string_format",
      format: "lowercase",
      ...rO(e)
    });
  }
  function lN(e) {
    return new aO({
      check: "string_format",
      format: "uppercase",
      ...rO(e)
    });
  }
  function lZ(e, t) {
    return new aU({
      check: "string_format",
      format: "includes",
      ...rO(t),
      includes: e
    });
  }
  function lD(e, t) {
    return new aP({
      check: "string_format",
      format: "starts_with",
      ...rO(t),
      prefix: e
    });
  }
  function lE(e, t) {
    return new aA({
      check: "string_format",
      format: "ends_with",
      ...rO(t),
      suffix: e
    });
  }
  function lO(e, t, n) {
    return new aT({
      check: "property",
      property: e,
      schema: t,
      ...rO(n)
    });
  }
  function lU(e, t) {
    return new aL({
      check: "mime_type",
      mime: e,
      ...rO(t)
    });
  }
  function lP(e) {
    return new aF({
      check: "overwrite",
      tx: e
    });
  }
  function lA(e) {
    return lP(t => t.normalize(e));
  }
  function lM() {
    return lP(e => e.trim());
  }
  function lT() {
    return lP(e => e.toLowerCase());
  }
  function lL() {
    return lP(e => e.toUpperCase());
  }
  function lF() {
    return lP(e => r_(e));
  }
  function lR(e, t, n) {
    return new e({
      type: "array",
      element: t,
      ...rO(n)
    });
  }
  function lV(e, t, n) {
    return new e({
      type: "union",
      options: t,
      ...rO(n)
    });
  }
  function lB(e, t, n) {
    return new e({
      type: "union",
      options: t,
      inclusive: !1,
      ...rO(n)
    });
  }
  function lH(e, t, n, r) {
    return new e({
      type: "union",
      options: n,
      discriminator: t,
      ...rO(r)
    });
  }
  function lJ(e, t, n) {
    return new e({
      type: "intersection",
      left: t,
      right: n
    });
  }
  function lW(e, t, n, r) {
    let i = n instanceof aB, a = i ? r : n;
    return new e({
      type: "tuple",
      items: t,
      rest: i ? n : null,
      ...rO(a)
    });
  }
  function lG(e, t, n, r) {
    return new e({
      type: "record",
      keyType: t,
      valueType: n,
      ...rO(r)
    });
  }
  function lK(e, t, n, r) {
    return new e({
      type: "map",
      keyType: t,
      valueType: n,
      ...rO(r)
    });
  }
  function lq(e, t, n) {
    return new e({
      type: "set",
      valueType: t,
      ...rO(n)
    });
  }
  function lX(e, t, n) {
    return new e({
      type: "enum",
      entries: Array.isArray(t) ? Object.fromEntries(t.map(e => [e, e])) : t,
      ...rO(n)
    });
  }
  function lY(e, t, n) {
    return new e({
      type: "enum",
      entries: t,
      ...rO(n)
    });
  }
  function lQ(e, t, n) {
    return new e({
      type: "literal",
      values: Array.isArray(t) ? t : [t],
      ...rO(n)
    });
  }
  function l1(e, t) {
    return new e({
      type: "file",
      ...rO(t)
    });
  }
  function l0(e, t) {
    return new e({
      type: "transform",
      transform: t
    });
  }
  function l2(e, t) {
    return new e({
      type: "optional",
      innerType: t
    });
  }
  function l9(e, t) {
    return new e({
      type: "nullable",
      innerType: t
    });
  }
  function l4(e, t, n) {
    return new e({
      type: "default",
      innerType: t,
      get defaultValue() {
        return "function" == typeof n ? n() : rI(n);
      }
    });
  }
  function l6(e, t, n) {
    return new e({
      type: "nonoptional",
      innerType: t,
      ...rO(n)
    });
  }
  function l7(e, t) {
    return new e({
      type: "success",
      innerType: t
    });
  }
  function l3(e, t, n) {
    return new e({
      type: "catch",
      innerType: t,
      catchValue: "function" == typeof n ? n : () => n
    });
  }
  function l5(e, t, n) {
    return new e({
      type: "pipe",
      in: t,
      out: n
    });
  }
  function l8(e, t) {
    return new e({
      type: "readonly",
      innerType: t
    });
  }
  function ue(e, t, n) {
    return new e({
      type: "template_literal",
      parts: t,
      ...rO(n)
    });
  }
  function ut(e, t) {
    return new e({
      type: "lazy",
      getter: t
    });
  }
  function un(e, t) {
    return new e({
      type: "promise",
      innerType: t
    });
  }
  function ur(e, t, n) {
    let r = rO(n);
    return (r.abort ?? (r.abort = !0), new e({
      type: "custom",
      check: "custom",
      fn: t,
      ...r
    }));
  }
  function ui(e, t, n) {
    return new e({
      type: "custom",
      check: "custom",
      fn: t,
      ...rO(n)
    });
  }
  function ua(e) {
    let t = uo(n => (n.addIssue = e => {
      "string" == typeof e ? n.issues.push(r1(e, n.value, t._zod.def)) : (e.fatal && (e.continue = !1), e.code ?? (e.code = "custom"), e.input ?? (e.input = n.value), e.inst ?? (e.inst = t), e.continue ?? (e.continue = !t._zod.def.abort), n.issues.push(r1(e)));
    }, e(n.value, n)));
    return t;
  }
  function uo(e, t) {
    let n = new ax({
      check: "custom",
      ...rO(t)
    });
    return (n._zod.check = e, n);
  }
  function us(e) {
    let t = new ax({
      check: "describe"
    });
    return (t._zod.onattach = [t => {
      let n = s_.get(t) ?? ({});
      s_.add(t, {
        ...n,
        description: e
      });
    }], t._zod.check = () => {}, t);
  }
  function ul(e) {
    let t = new ax({
      check: "meta"
    });
    return (t._zod.onattach = [t => {
      let n = s_.get(t) ?? ({});
      s_.add(t, {
        ...n,
        ...e
      });
    }], t._zod.check = () => {}, t);
  }
  function uu(e, t) {
    let n = rO(t), r = n.truthy ?? ["true", "1", "yes", "on", "y", "enabled"], i = n.falsy ?? ["false", "0", "no", "off", "n", "disabled"];
    "sensitive" !== n.case && (r = r.map(e => "string" == typeof e ? e.toLowerCase() : e), i = i.map(e => "string" == typeof e ? e.toLowerCase() : e));
    let a = new Set(r), o = new Set(i), s = e.Codec ?? o8, l = e.Boolean ?? om, u = new s({
      type: "pipe",
      in: new (e.String ?? aH)({
        type: "string",
        error: n.error
      }),
      out: new l({
        type: "boolean",
        error: n.error
      }),
      transform: (e, t) => {
        let r = e;
        return ("sensitive" !== n.case && (r = r.toLowerCase()), !!a.has(r) || !o.has(r) && (t.issues.push({
          code: "invalid_value",
          expected: "stringbool",
          values: [...a, ...o],
          input: t.value,
          inst: u,
          continue: !1
        }), {}));
      },
      reverseTransform: (e, t) => !0 === e ? r[0] || "true" : i[0] || "false",
      error: n.error
    });
    return u;
  }
  function ud(e, t, n, r = {}) {
    let i = rO(r), a = {
      ...rO(r),
      check: "string_format",
      type: "string",
      format: t,
      fn: "function" == typeof n ? n : e => n.test(e),
      ...i
    };
    return (n instanceof RegExp && (a.pattern = n), new e(a));
  }
  function uc(e) {
    let t = e?.target ?? "draft-2020-12";
    return ("draft-4" === t && (t = "draft-04"), "draft-7" === t && (t = "draft-07"), {
      processors: e.processors ?? ({}),
      metadataRegistry: e?.metadata ?? s_,
      target: t,
      unrepresentable: e?.unrepresentable ?? "throw",
      override: e?.override ?? (() => {}),
      io: e?.io ?? "output",
      counter: 0,
      seen: new Map(),
      cycles: e?.cycles ?? "ref",
      reused: e?.reused ?? "inline",
      external: e?.external ?? void 0
    });
  }
  function uf(e, t, n = {
    path: [],
    schemaPath: []
  }) {
    var r;
    let i = e._zod.def, a = t.seen.get(e);
    if (a) return (a.count++, n.schemaPath.includes(e) && (a.cycle = n.path), a.schema);
    let o = {
      schema: {},
      count: 1,
      cycle: void 0,
      path: n.path
    };
    t.seen.set(e, o);
    let s = e._zod.toJSONSchema?.();
    if (s) o.schema = s; else {
      let r = {
        ...n,
        schemaPath: [...n.schemaPath, e],
        path: n.path
      };
      if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r); else {
        let n = o.schema, a = t.processors[i.type];
        if (!a) throw Error(`[toJSONSchema]: Non-representable type encountered: ${i.type}`);
        a(e, t, n, r);
      }
      let a = e._zod.parent;
      a && (o.ref || (o.ref = a), uf(a, t, r), t.seen.get(a).isParent = !0);
    }
    let l = t.metadataRegistry.get(e);
    return (l && Object.assign(o.schema, l), "input" === t.io && (function e(t, n) {
      let r = n ?? ({
        seen: new Set()
      });
      if (r.seen.has(t)) return !1;
      r.seen.add(t);
      let i = t._zod.def;
      if ("transform" === i.type) return !0;
      if ("array" === i.type) return e(i.element, r);
      if ("set" === i.type) return e(i.valueType, r);
      if ("lazy" === i.type) return e(i.getter(), r);
      if ("promise" === i.type || "optional" === i.type || "nonoptional" === i.type || "nullable" === i.type || "readonly" === i.type || "default" === i.type || "prefault" === i.type) return e(i.innerType, r);
      if ("intersection" === i.type) return e(i.left, r) || e(i.right, r);
      if ("record" === i.type || "map" === i.type) return e(i.keyType, r) || e(i.valueType, r);
      if ("pipe" === i.type) return e(i.in, r) || e(i.out, r);
      if ("object" === i.type) {
        for (let t in i.shape) if (e(i.shape[t], r)) return !0;
        return !1;
      }
      if ("union" === i.type) {
        for (let t of i.options) if (e(t, r)) return !0;
        return !1;
      }
      if ("tuple" === i.type) {
        for (let t of i.items) if (e(t, r)) return !0;
        if (i.rest && e(i.rest, r)) return !0;
      }
      return !1;
    })(e) && (delete o.schema.examples, delete o.schema.default), "input" === t.io && o.schema._prefault && ((r = o.schema).default ?? (r.default = o.schema._prefault)), delete o.schema._prefault, t.seen.get(e).schema);
  }
  function um(e, t) {
    let n = e.seen.get(t);
    if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
    let r = new Map();
    for (let t of e.seen.entries()) {
      let n = e.metadataRegistry.get(t[0])?.id;
      if (n) {
        let e = r.get(n);
        if (e && e !== t[0]) throw Error(`Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`);
        r.set(n, t[0]);
      }
    }
    let i = t => {
      if (t[1].schema.$ref) return;
      let r = t[1], {ref: i, defId: a} = (t => {
        let r = "draft-2020-12" === e.target ? "$defs" : "definitions";
        if (e.external) {
          let n = e.external.registry.get(t[0])?.id, i = e.external.uri ?? (e => e);
          if (n) return {
            ref: i(n)
          };
          let a = (t[1].defId ?? t[1].schema.id) ?? `schema${e.counter++}`;
          return (t[1].defId = a, {
            defId: a,
            ref: `${i("__shared")}#/${r}/${a}`
          });
        }
        if (t[1] === n) return {
          ref: "#"
        };
        let i = `#/${r}/`, a = t[1].schema.id ?? `__schema${e.counter++}`;
        return {
          defId: a,
          ref: i + a
        };
      })(t);
      (r.def = {
        ...r.schema
      }, a && (r.defId = a));
      let o = r.schema;
      for (let e in o) delete o[e];
      o.$ref = i;
    };
    if ("throw" === e.cycles) for (let t of e.seen.entries()) {
      let e = t[1];
      if (e.cycle) throw Error(`Cycle detected: #/${e.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
    for (let n of e.seen.entries()) {
      let r = n[1];
      if (t === n[0]) {
        i(n);
        continue;
      }
      if (e.external) {
        let r = e.external.registry.get(n[0])?.id;
        if (t !== n[0] && r) {
          i(n);
          continue;
        }
      }
      if (e.metadataRegistry.get(n[0])?.id || r.cycle || r.count > 1 && "ref" === e.reused) {
        i(n);
        continue;
      }
    }
  }
  function up(e, t) {
    let n = e.seen.get(t);
    if (!n) throw Error("Unprocessed schema. This is a bug in Zod.");
    let r = t => {
      let n = e.seen.get(t);
      if (null === n.ref) return;
      let i = n.def ?? n.schema, a = {
        ...i
      }, o = n.ref;
      if ((n.ref = null, o)) {
        r(o);
        let n = e.seen.get(o), s = n.schema;
        if ((s.$ref && ("draft-07" === e.target || "draft-04" === e.target || "openapi-3.0" === e.target) ? (i.allOf = i.allOf ?? [], i.allOf.push(s)) : Object.assign(i, s), Object.assign(i, a), t._zod.parent === o)) for (let e in i) "$ref" !== e && "allOf" !== e && ((e in a) || delete i[e]);
        if (s.$ref && n.def) for (let e in i) "$ref" !== e && "allOf" !== e && (e in n.def) && JSON.stringify(i[e]) === JSON.stringify(n.def[e]) && delete i[e];
      }
      let s = t._zod.parent;
      if (s && s !== o) {
        r(s);
        let t = e.seen.get(s);
        if (t?.schema.$ref && (i.$ref = t.schema.$ref, t.def)) for (let e in i) "$ref" !== e && "allOf" !== e && (e in t.def) && JSON.stringify(i[e]) === JSON.stringify(t.def[e]) && delete i[e];
      }
      e.override({
        zodSchema: t,
        jsonSchema: i,
        path: n.path ?? []
      });
    };
    for (let t of [...e.seen.entries()].reverse()) r(t[0]);
    let i = {};
    if (("draft-2020-12" === e.target ? i.$schema = "https://json-schema.org/draft/2020-12/schema" : "draft-07" === e.target ? i.$schema = "http://json-schema.org/draft-07/schema#" : "draft-04" === e.target ? i.$schema = "http://json-schema.org/draft-04/schema#" : e.target, e.external?.uri)) {
      let n = e.external.registry.get(t)?.id;
      if (!n) throw Error("Schema is missing an `id` property");
      i.$id = e.external.uri(n);
    }
    Object.assign(i, n.def ?? n.schema);
    let a = e.external?.defs ?? ({});
    for (let t of e.seen.entries()) {
      let e = t[1];
      e.def && e.defId && (a[e.defId] = e.def);
    }
    e.external || Object.keys(a).length > 0 && ("draft-2020-12" === e.target ? i.$defs = a : i.definitions = a);
    try {
      let n = JSON.parse(JSON.stringify(i));
      return (Object.defineProperty(n, "~standard", {
        value: {
          ...t["~standard"],
          jsonSchema: {
            input: uh(t, "input", e.processors),
            output: uh(t, "output", e.processors)
          }
        },
        enumerable: !1,
        writable: !1
      }), n);
    } catch (e) {
      throw Error("Error converting schema to JSON.");
    }
  }
  e.s(["TimePrecision", 0, sK, "_any", () => lo, "_array", () => lR, "_base64", () => sH, "_base64url", () => sJ, "_bigint", () => s8, "_boolean", () => s3, "_catch", () => l3, "_check", () => uo, "_cidrv4", () => sV, "_cidrv6", () => sB, "_coercedBigint", () => le, "_coercedBoolean", () => s5, "_coercedDate", () => lc, "_coercedNumber", () => s0, "_coercedString", () => sk, "_cuid", () => sU, "_cuid2", () => sP, "_custom", () => ur, "_date", () => ld, "_default", () => l4, "_discriminatedUnion", () => lH, "_e164", () => sW, "_email", () => sS, "_emoji", () => sE, "_endsWith", () => lE, "_enum", () => lX, "_file", () => l1, "_float32", () => s9, "_float64", () => s4, "_gt", () => lv, "_gte", () => lh, "_guid", () => sj, "_includes", () => lZ, "_int", () => s2, "_int32", () => s6, "_int64", () => lt, "_intersection", () => lJ, "_ipv4", () => sL, "_ipv6", () => sF, "_isoDate", () => sX, "_isoDateTime", () => sq, "_isoDuration", () => sQ, "_isoTime", () => sY, "_jwt", () => sG, "_ksuid", () => sT, "_lazy", () => ut, "_length", () => lj, "_literal", () => lQ, "_lowercase", () => lz, "_lt", () => lm, "_lte", () => lp, "_mac", () => sR, "_map", () => lK, "_max", () => lp, "_maxLength", () => lk, "_maxSize", () => lw, "_mime", () => lU, "_min", () => lh, "_minLength", () => lS, "_minSize", () => l_, "_multipleOf", () => l$, "_nan", () => lf, "_nanoid", () => sO, "_nativeEnum", () => lY, "_negative", () => lx, "_never", () => ll, "_nonnegative", () => lb, "_nonoptional", () => l6, "_nonpositive", () => ly, "_normalize", () => lA, "_null", () => la, "_nullable", () => l9, "_number", () => s1, "_optional", () => l2, "_overwrite", () => lP, "_pipe", () => l5, "_positive", () => lg, "_promise", () => un, "_property", () => lO, "_readonly", () => l8, "_record", () => lG, "_refine", () => ui, "_regex", () => lI, "_set", () => lq, "_size", () => lC, "_slugify", () => lF, "_startsWith", () => lD, "_string", () => sC, "_stringFormat", () => ud, "_stringbool", () => uu, "_success", () => l7, "_superRefine", () => ua, "_symbol", () => lr, "_templateLiteral", () => ue, "_toLowerCase", () => lT, "_toUpperCase", () => lL, "_transform", () => l0, "_trim", () => lM, "_tuple", () => lW, "_uint32", () => s7, "_uint64", () => ln, "_ulid", () => sA, "_undefined", () => li, "_union", () => lV, "_unknown", () => ls, "_uppercase", () => lN, "_url", () => sD, "_uuid", () => sI, "_uuidv4", () => sz, "_uuidv6", () => sN, "_uuidv7", () => sZ, "_void", () => lu, "_xid", () => sM, "_xor", () => lB, "describe", () => us, "meta", () => ul], 50215);
  let uv = (e, t = {}) => n => {
    let r = uc({
      ...n,
      processors: t
    });
    return (uf(e, r), um(r, e), up(r, e));
  }, uh = (e, t, n = {}) => r => {
    let {libraryOptions: i, target: a} = r ?? ({}), o = uc({
      ...i ?? ({}),
      target: a,
      io: t,
      processors: n
    });
    return (uf(e, o), um(o, e), up(o, e));
  };
  e.s(["createStandardJSONSchemaMethod", 0, uh, "createToJSONSchemaMethod", 0, uv, "extractDefs", () => um, "finalize", () => up, "initializeContext", () => uc, "process", () => uf], 34966);
  let ug = {
    guid: "uuid",
    url: "uri",
    datetime: "date-time",
    json_string: "json-string",
    regex: ""
  }, ux = (e, t, n, r) => {
    n.type = "string";
    let {minimum: i, maximum: a, format: o, patterns: s, contentEncoding: l} = e._zod.bag;
    if (("number" == typeof i && (n.minLength = i), "number" == typeof a && (n.maxLength = a), o && (n.format = ug[o] ?? o, "" === n.format && delete n.format, "time" === o && delete n.format), l && (n.contentEncoding = l), s && s.size > 0)) {
      let e = [...s];
      1 === e.length ? n.pattern = e[0].source : e.length > 1 && (n.allOf = [...e.map(e => ({
        ..."draft-07" === t.target || "draft-04" === t.target || "openapi-3.0" === t.target ? {
          type: "string"
        } : {},
        pattern: e.source
      }))]);
    }
  }, uy = (e, t, n, r) => {
    let {minimum: i, maximum: a, format: o, multipleOf: s, exclusiveMaximum: l, exclusiveMinimum: u} = e._zod.bag;
    ("string" == typeof o && o.includes("int") ? n.type = "integer" : n.type = "number", "number" == typeof u && ("draft-04" === t.target || "openapi-3.0" === t.target ? (n.minimum = u, n.exclusiveMinimum = !0) : n.exclusiveMinimum = u), "number" == typeof i && (n.minimum = i, "number" == typeof u && "draft-04" !== t.target && (u >= i ? delete n.minimum : delete n.exclusiveMinimum)), "number" == typeof l && ("draft-04" === t.target || "openapi-3.0" === t.target ? (n.maximum = l, n.exclusiveMaximum = !0) : n.exclusiveMaximum = l), "number" == typeof a && (n.maximum = a, "number" == typeof l && "draft-04" !== t.target && (l <= a ? delete n.maximum : delete n.exclusiveMaximum)), "number" == typeof s && (n.multipleOf = s));
  }, ub = (e, t, n, r) => {
    n.type = "boolean";
  }, u$ = (e, t, n, r) => {
    if ("throw" === t.unrepresentable) throw Error("BigInt cannot be represented in JSON Schema");
  }, uw = (e, t, n, r) => {
    if ("throw" === t.unrepresentable) throw Error("Symbols cannot be represented in JSON Schema");
  }, u_ = (e, t, n, r) => {
    "openapi-3.0" === t.target ? (n.type = "string", n.nullable = !0, n.enum = [null]) : n.type = "null";
  }, uC = (e, t, n, r) => {
    if ("throw" === t.unrepresentable) throw Error("Undefined cannot be represented in JSON Schema");
  }, uk = (e, t, n, r) => {
    if ("throw" === t.unrepresentable) throw Error("Void cannot be represented in JSON Schema");
  }, uS = (e, t, n, r) => {
    n.not = {};
  }, uj = (e, t, n, r) => {}, uI = (e, t, n, r) => {}, uz = (e, t, n, r) => {
    if ("throw" === t.unrepresentable) throw Error("Date cannot be represented in JSON Schema");
  }, uN = (e, t, n, r) => {
    let i = ro(e._zod.def.entries);
    (i.every(e => "number" == typeof e) && (n.type = "number"), i.every(e => "string" == typeof e) && (n.type = "string"), n.enum = i);
  }, uZ = (e, t, n, r) => {
    let i = e._zod.def, a = [];
    for (let e of i.values) if (void 0 === e) {
      if ("throw" === t.unrepresentable) throw Error("Literal `undefined` cannot be represented in JSON Schema");
    } else if ("bigint" == typeof e) if ("throw" === t.unrepresentable) throw Error("BigInt literals cannot be represented in JSON Schema"); else a.push(Number(e)); else a.push(e);
    if (0 === a.length) ; else if (1 === a.length) {
      let e = a[0];
      (n.type = null === e ? "null" : typeof e, "draft-04" === t.target || "openapi-3.0" === t.target ? n.enum = [e] : n.const = e);
    } else (a.every(e => "number" == typeof e) && (n.type = "number"), a.every(e => "string" == typeof e) && (n.type = "string"), a.every(e => "boolean" == typeof e) && (n.type = "boolean"), a.every(e => null === e) && (n.type = "null"), n.enum = a);
  }, uD = (e, t, n, r) => {
    if ("throw" === t.unrepresentable) throw Error("NaN cannot be represented in JSON Schema");
  }, uE = (e, t, n, r) => {
    let i = e._zod.pattern;
    if (!i) throw Error("Pattern not found in template literal");
    (n.type = "string", n.pattern = i.source);
  }, uO = (e, t, n, r) => {
    let i = {
      type: "string",
      format: "binary",
      contentEncoding: "binary"
    }, {minimum: a, maximum: o, mime: s} = e._zod.bag;
    (void 0 !== a && (i.minLength = a), void 0 !== o && (i.maxLength = o), s ? 1 === s.length ? (i.contentMediaType = s[0], Object.assign(n, i)) : (Object.assign(n, i), n.anyOf = s.map(e => ({
      contentMediaType: e
    }))) : Object.assign(n, i));
  }, uU = (e, t, n, r) => {
    n.type = "boolean";
  }, uP = (e, t, n, r) => {
    if ("throw" === t.unrepresentable) throw Error("Custom types cannot be represented in JSON Schema");
  }, uA = (e, t, n, r) => {
    if ("throw" === t.unrepresentable) throw Error("Function types cannot be represented in JSON Schema");
  }, uM = (e, t, n, r) => {
    if ("throw" === t.unrepresentable) throw Error("Transforms cannot be represented in JSON Schema");
  }, uT = (e, t, n, r) => {
    if ("throw" === t.unrepresentable) throw Error("Map cannot be represented in JSON Schema");
  }, uL = (e, t, n, r) => {
    if ("throw" === t.unrepresentable) throw Error("Set cannot be represented in JSON Schema");
  }, uF = (e, t, n, r) => {
    let i = e._zod.def, {minimum: a, maximum: o} = e._zod.bag;
    ("number" == typeof a && (n.minItems = a), "number" == typeof o && (n.maxItems = o), n.type = "array", n.items = uf(i.element, t, {
      ...r,
      path: [...r.path, "items"]
    }));
  }, uR = (e, t, n, r) => {
    let i = e._zod.def;
    (n.type = "object", n.properties = {});
    let a = i.shape;
    for (let e in a) n.properties[e] = uf(a[e], t, {
      ...r,
      path: [...r.path, "properties", e]
    });
    let o = new Set([...new Set(Object.keys(a))].filter(e => {
      let n = i.shape[e]._zod;
      return "input" === t.io ? void 0 === n.optin : void 0 === n.optout;
    }));
    (o.size > 0 && (n.required = Array.from(o)), i.catchall?._zod.def.type === "never" ? n.additionalProperties = !1 : i.catchall ? i.catchall && (n.additionalProperties = uf(i.catchall, t, {
      ...r,
      path: [...r.path, "additionalProperties"]
    })) : "output" === t.io && (n.additionalProperties = !1));
  }, uV = (e, t, n, r) => {
    let i = e._zod.def, a = !1 === i.inclusive, o = i.options.map((e, n) => uf(e, t, {
      ...r,
      path: [...r.path, a ? "oneOf" : "anyOf", n]
    }));
    a ? n.oneOf = o : n.anyOf = o;
  }, uB = (e, t, n, r) => {
    let i = e._zod.def, a = uf(i.left, t, {
      ...r,
      path: [...r.path, "allOf", 0]
    }), o = uf(i.right, t, {
      ...r,
      path: [...r.path, "allOf", 1]
    }), s = e => ("allOf" in e) && 1 === Object.keys(e).length;
    n.allOf = [...s(a) ? a.allOf : [a], ...s(o) ? o.allOf : [o]];
  }, uH = (e, t, n, r) => {
    let i = e._zod.def;
    n.type = "array";
    let a = "draft-2020-12" === t.target ? "prefixItems" : "items", o = "draft-2020-12" === t.target || "openapi-3.0" === t.target ? "items" : "additionalItems", s = i.items.map((e, n) => uf(e, t, {
      ...r,
      path: [...r.path, a, n]
    })), l = i.rest ? uf(i.rest, t, {
      ...r,
      path: [...r.path, o, ..."openapi-3.0" === t.target ? [i.items.length] : []]
    }) : null;
    "draft-2020-12" === t.target ? (n.prefixItems = s, l && (n.items = l)) : "openapi-3.0" === t.target ? (n.items = {
      anyOf: s
    }, l && n.items.anyOf.push(l), n.minItems = s.length, l || (n.maxItems = s.length)) : (n.items = s, l && (n.additionalItems = l));
    let {minimum: u, maximum: d} = e._zod.bag;
    ("number" == typeof u && (n.minItems = u), "number" == typeof d && (n.maxItems = d));
  }, uJ = (e, t, n, r) => {
    let i = e._zod.def;
    n.type = "object";
    let a = i.keyType, o = a._zod.bag, s = o?.patterns;
    if ("loose" === i.mode && s && s.size > 0) {
      let e = uf(i.valueType, t, {
        ...r,
        path: [...r.path, "patternProperties", "*"]
      });
      for (let t of (n.patternProperties = {}, s)) n.patternProperties[t.source] = e;
    } else (("draft-07" === t.target || "draft-2020-12" === t.target) && (n.propertyNames = uf(i.keyType, t, {
      ...r,
      path: [...r.path, "propertyNames"]
    })), n.additionalProperties = uf(i.valueType, t, {
      ...r,
      path: [...r.path, "additionalProperties"]
    }));
    let l = a._zod.values;
    if (l) {
      let e = [...l].filter(e => "string" == typeof e || "number" == typeof e);
      e.length > 0 && (n.required = e);
    }
  }, uW = (e, t, n, r) => {
    let i = e._zod.def, a = uf(i.innerType, t, r), o = t.seen.get(e);
    "openapi-3.0" === t.target ? (o.ref = i.innerType, n.nullable = !0) : n.anyOf = [a, {
      type: "null"
    }];
  }, uG = (e, t, n, r) => {
    let i = e._zod.def;
    (uf(i.innerType, t, r), t.seen.get(e).ref = i.innerType);
  }, uK = (e, t, n, r) => {
    let i = e._zod.def;
    (uf(i.innerType, t, r), t.seen.get(e).ref = i.innerType, n.default = JSON.parse(JSON.stringify(i.defaultValue)));
  }, uq = (e, t, n, r) => {
    let i = e._zod.def;
    (uf(i.innerType, t, r), t.seen.get(e).ref = i.innerType, "input" === t.io && (n._prefault = JSON.parse(JSON.stringify(i.defaultValue))));
  }, uX = (e, t, n, r) => {
    let i, a = e._zod.def;
    (uf(a.innerType, t, r), t.seen.get(e).ref = a.innerType);
    try {
      i = a.catchValue(void 0);
    } catch {
      throw Error("Dynamic catch values are not supported in JSON Schema");
    }
    n.default = i;
  }, uY = (e, t, n, r) => {
    let i = e._zod.def, a = "input" === t.io ? "transform" === i.in._zod.def.type ? i.out : i.in : i.out;
    (uf(a, t, r), t.seen.get(e).ref = a);
  }, uQ = (e, t, n, r) => {
    let i = e._zod.def;
    (uf(i.innerType, t, r), t.seen.get(e).ref = i.innerType, n.readOnly = !0);
  }, u1 = (e, t, n, r) => {
    let i = e._zod.def;
    (uf(i.innerType, t, r), t.seen.get(e).ref = i.innerType);
  }, u0 = (e, t, n, r) => {
    let i = e._zod.def;
    (uf(i.innerType, t, r), t.seen.get(e).ref = i.innerType);
  }, u2 = (e, t, n, r) => {
    let i = e._zod.innerType;
    (uf(i, t, r), t.seen.get(e).ref = i);
  }, u9 = {
    string: ux,
    number: uy,
    boolean: ub,
    bigint: u$,
    symbol: uw,
    null: u_,
    undefined: uC,
    void: uk,
    never: uS,
    any: uj,
    unknown: uI,
    date: uz,
    enum: uN,
    literal: uZ,
    nan: uD,
    template_literal: uE,
    file: uO,
    success: uU,
    custom: uP,
    function: uA,
    transform: uM,
    map: uT,
    set: uL,
    array: uF,
    object: uR,
    union: uV,
    intersection: uB,
    tuple: uH,
    record: uJ,
    nullable: uW,
    nonoptional: uG,
    default: uK,
    prefault: uq,
    catch: uX,
    pipe: uY,
    readonly: uQ,
    promise: u1,
    optional: u0,
    lazy: u2
  };
  function u4(e, t) {
    if (("_idmap" in e)) {
      let n = uc({
        ...t,
        processors: u9
      }), r = {};
      for (let t of e._idmap.entries()) {
        let [e, r] = t;
        uf(r, n);
      }
      let i = {};
      for (let a of (n.external = {
        registry: e,
        uri: t?.uri,
        defs: r
      }, e._idmap.entries())) {
        let [e, t] = a;
        (um(n, t), i[e] = up(n, t));
      }
      return (Object.keys(r).length > 0 && (i.__shared = {
        ["draft-2020-12" === n.target ? "$defs" : "definitions"]: r
      }), {
        schemas: i
      });
    }
    let n = uc({
      ...t,
      processors: u9
    });
    return (uf(e, n), um(n, e), up(n, e));
  }
  class u6 {
    get metadataRegistry() {
      return this.ctx.metadataRegistry;
    }
    get target() {
      return this.ctx.target;
    }
    get unrepresentable() {
      return this.ctx.unrepresentable;
    }
    get override() {
      return this.ctx.override;
    }
    get io() {
      return this.ctx.io;
    }
    get counter() {
      return this.ctx.counter;
    }
    set counter(e) {
      this.ctx.counter = e;
    }
    get seen() {
      return this.ctx.seen;
    }
    constructor(e) {
      let t = e?.target ?? "draft-2020-12";
      ("draft-4" === t && (t = "draft-04"), "draft-7" === t && (t = "draft-07"), this.ctx = uc({
        processors: u9,
        target: t,
        ...e?.metadata && ({
          metadata: e.metadata
        }),
        ...e?.unrepresentable && ({
          unrepresentable: e.unrepresentable
        }),
        ...e?.override && ({
          override: e.override
        }),
        ...e?.io && ({
          io: e.io
        })
      }));
    }
    process(e, t = {
      path: [],
      schemaPath: []
    }) {
      return uf(e, this.ctx, t);
    }
    emit(e, t) {
      (t && (t.cycles && (this.ctx.cycles = t.cycles), t.reused && (this.ctx.reused = t.reused), t.external && (this.ctx.external = t.external)), um(this.ctx, e));
      let {"~standard": n, ...r} = up(this.ctx, e);
      return r;
    }
  }
  (e.s([], 18249), e.s([], 92135), e.s(["ZodAny", () => cE, "ZodArray", () => cV, "ZodBase64", () => d8, "ZodBase64URL", () => ct, "ZodBigInt", () => cw, "ZodBigIntFormat", () => cC, "ZodBoolean", () => cb, "ZodCIDRv4", () => d6, "ZodCIDRv6", () => d3, "ZodCUID", () => dV, "ZodCUID2", () => dH, "ZodCatch", () => fI, "ZodCodec", () => fO, "ZodCustom", () => fJ, "ZodCustomStringFormat", () => cs, "ZodDate", () => cF, "ZodDefault", () => fb, "ZodDiscriminatedUnion", () => c1, "ZodE164", () => cr, "ZodEmail", () => dj, "ZodEmoji", () => dT, "ZodEnum", () => fi, "ZodExactOptional", () => fv, "ZodFile", () => fu, "ZodFunction", () => fB, "ZodGUID", () => dz, "ZodIPv4", () => dQ, "ZodIPv6", () => d9, "ZodIntersection", () => c2, "ZodJWT", () => ca, "ZodKSUID", () => dX, "ZodLazy", () => fL, "ZodLiteral", () => fs, "ZodMAC", () => d0, "ZodMap", () => fe, "ZodNaN", () => fN, "ZodNanoID", () => dF, "ZodNever", () => cA, "ZodNonOptional", () => fC, "ZodNull", () => cZ, "ZodNullable", () => fg, "ZodNumber", () => cf, "ZodNumberFormat", () => cp, "ZodObject", () => cJ, "ZodOptional", () => fm, "ZodPipe", () => fD, "ZodPrefault", () => fw, "ZodPromise", () => fR, "ZodReadonly", () => fP, "ZodRecord", () => c7, "ZodSet", () => fn, "ZodString", () => dC, "ZodStringFormat", () => dS, "ZodSuccess", () => fS, "ZodSymbol", () => cj, "ZodTemplateLiteral", () => fM, "ZodTransform", () => fc, "ZodTuple", () => c4, "ZodType", () => dw, "ZodULID", () => dW, "ZodURL", () => dP, "ZodUUID", () => dZ, "ZodUndefined", () => cz, "ZodUnion", () => cq, "ZodUnknown", () => cU, "ZodVoid", () => cT, "ZodXID", () => dK, "ZodXor", () => cY, "_ZodString", () => d_, "_default", () => f$, "_function", () => fH, "any", () => cO, "array", () => cB, "base64", () => ce, "base64url", () => cn, "bigint", () => c_, "boolean", () => c$, "catch", () => fz, "check", () => fW, "cidrv4", () => d7, "cidrv6", () => d5, "codec", () => fU, "cuid", () => dB, "cuid2", () => dJ, "custom", () => fG, "date", () => cR, "describe", () => fX, "discriminatedUnion", () => c0, "e164", () => ci, "email", () => dI, "emoji", () => dL, "enum", () => fa, "exactOptional", () => fh, "file", () => fd, "float32", () => ch, "float64", () => cg, "function", () => fH, "guid", () => dN, "hash", () => cc, "hex", () => cd, "hostname", () => cu, "httpUrl", () => dM, "instanceof", () => fQ, "int", () => cv, "int32", () => cx, "int64", () => ck, "intersection", () => c9, "ipv4", () => d1, "ipv6", () => d4, "json", () => f0, "jwt", () => co, "keyof", () => cH, "ksuid", () => dY, "lazy", () => fF, "literal", () => fl, "looseObject", () => cK, "looseRecord", () => c8, "mac", () => d2, "map", () => ft, "meta", () => fY, "nan", () => fZ, "nanoid", () => dR, "nativeEnum", () => fo, "never", () => cM, "nonoptional", () => fk, "null", () => cD, "nullable", () => fx, "nullish", () => fy, "number", () => cm, "object", () => cW, "optional", () => fp, "partialRecord", () => c5, "pipe", () => fE, "prefault", () => f_, "preprocess", () => f2, "promise", () => fV, "readonly", () => fA, "record", () => c3, "refine", () => fK, "set", () => fr, "strictObject", () => cG, "string", () => dk, "stringFormat", () => cl, "stringbool", () => f1, "success", () => fj, "superRefine", () => fq, "symbol", () => cI, "templateLiteral", () => fT, "transform", () => ff, "tuple", () => c6, "uint32", () => cy, "uint64", () => cS, "ulid", () => dG, "undefined", () => cN, "union", () => cX, "unknown", () => cP, "url", () => dA, "uuid", () => dD, "uuidv4", () => dE, "uuidv6", () => dO, "uuidv7", () => dU, "void", () => cL, "xid", () => dq, "xor", () => cQ], 62201), e.i(76094), e.s(["$ZodAny", 0, oy, "$ZodArray", 0, ok, "$ZodBase64", 0, oi, "$ZodBase64URL", 0, oo, "$ZodBigInt", 0, op, "$ZodBigIntFormat", 0, ov, "$ZodBoolean", 0, om, "$ZodCIDRv4", 0, ot, "$ZodCIDRv6", 0, on, "$ZodCUID", 0, aQ, "$ZodCUID2", 0, a1, "$ZodCatch", 0, o6, "$ZodCodec", 0, o8, "$ZodCustom", 0, sl, "$ZodCustomStringFormat", 0, od, "$ZodDate", 0, o_, "$ZodDefault", 0, oQ, "$ZodDiscriminatedUnion", 0, oU, "$ZodE164", 0, os, "$ZodEmail", 0, aK, "$ZodEmoji", 0, aX, "$ZodEnum", 0, oH, "$ZodExactOptional", 0, oX, "$ZodFile", 0, oW, "$ZodFunction", 0, sa, "$ZodGUID", 0, aW, "$ZodIPv4", 0, a5, "$ZodIPv6", 0, a8, "$ZodISODate", 0, a6, "$ZodISODateTime", 0, a4, "$ZodISODuration", 0, a3, "$ZodISOTime", 0, a7, "$ZodIntersection", 0, oP, "$ZodJWT", 0, ou, "$ZodKSUID", 0, a9, "$ZodLazy", 0, ss, "$ZodLiteral", 0, oJ, "$ZodMAC", 0, oe, "$ZodMap", 0, oF, "$ZodNaN", 0, o7, "$ZodNanoID", 0, aY, "$ZodNever", 0, o$, "$ZodNonOptional", 0, o2, "$ZodNull", 0, ox, "$ZodNullable", 0, oY, "$ZodNumber", 0, oc, "$ZodNumberFormat", 0, of, "$ZodObject", 0, oz, "$ZodObjectJIT", 0, oN, "$ZodOptional", 0, oq, "$ZodPipe", 0, o3, "$ZodPrefault", 0, o0, "$ZodPromise", 0, so, "$ZodReadonly", 0, sn, "$ZodRecord", 0, oL, "$ZodSet", 0, oV, "$ZodString", 0, aH, "$ZodStringFormat", 0, aJ, "$ZodSuccess", 0, o4, "$ZodSymbol", 0, oh, "$ZodTemplateLiteral", 0, si, "$ZodTransform", 0, oG, "$ZodTuple", 0, oM, "$ZodType", 0, aB, "$ZodULID", 0, a0, "$ZodURL", 0, aq, "$ZodUUID", 0, aG, "$ZodUndefined", 0, og, "$ZodUnion", 0, oD, "$ZodUnknown", 0, ob, "$ZodVoid", 0, ow, "$ZodXID", 0, a2, "$ZodXor", 0, oO, "clone", () => rE, "isValidBase64", () => or, "isValidBase64URL", () => oa, "isValidJWT", () => ol], 32952));
  var u7 = e.i(82358), u7 = u7, u3 = e.i(22143), u3 = u3;
  (e.s([], 42332), e.s(["ZodISODate", () => de, "ZodISODateTime", () => u5, "ZodISODuration", () => di, "ZodISOTime", () => dn, "date", () => dt, "datetime", () => u8, "duration", () => da, "time", () => dr], 49732));
  let u5 = n6("ZodISODateTime", (e, t) => {
    (a4.init(e, t), dS.init(e, t));
  });
  function u8(e) {
    return sq(u5, e);
  }
  let de = n6("ZodISODate", (e, t) => {
    (a6.init(e, t), dS.init(e, t));
  });
  function dt(e) {
    return sX(de, e);
  }
  let dn = n6("ZodISOTime", (e, t) => {
    (a7.init(e, t), dS.init(e, t));
  });
  function dr(e) {
    return sY(dn, e);
  }
  let di = n6("ZodISODuration", (e, t) => {
    (a3.init(e, t), dS.init(e, t));
  });
  function da(e) {
    return sQ(di, e);
  }
  let ds = (e, t) => {
    (ie.init(e, t), e.name = "ZodError", Object.defineProperties(e, {
      format: {
        value: t => ii(e, t)
      },
      flatten: {
        value: t => ir(e, t)
      },
      addIssue: {
        value: t => {
          (e.issues.push(t), e.message = JSON.stringify(e.issues, rl, 2));
        }
      },
      addIssues: {
        value: t => {
          (e.issues.push(...t), e.message = JSON.stringify(e.issues, rl, 2));
        }
      },
      isEmpty: {
        get: () => 0 === e.issues.length
      }
    }));
  }, dl = n6("ZodError", ds), du = n6("ZodError", ds, {
    Parent: Error
  });
  e.s(["ZodError", 0, dl, "ZodRealError", 0, du], 89282);
  let dd = il(du), dc = id(du), df = im(du), dm = iv(du), dp = ig(du), dv = iy(du), dh = i$(du), dg = i_(du), dx = ik(du), dy = ij(du), db = iz(du), d$ = iZ(du);
  e.s(["decode", 0, dv, "decodeAsync", 0, dg, "encode", 0, dp, "encodeAsync", 0, dh, "parse", 0, dd, "parseAsync", 0, dc, "safeDecode", 0, dy, "safeDecodeAsync", 0, d$, "safeEncode", 0, dx, "safeEncodeAsync", 0, db, "safeParse", 0, df, "safeParseAsync", 0, dm], 364);
  let dw = n6("ZodType", (e, t) => (aB.init(e, t), Object.assign(e["~standard"], {
    jsonSchema: {
      input: uh(e, "input"),
      output: uh(e, "output")
    }
  }), e.toJSONSchema = uv(e, {}), e.def = t, e.type = t.type, Object.defineProperty(e, "_def", {
    value: t
  }), e.check = (...n) => e.clone(u3.mergeDefs(t, {
    checks: [...t.checks ?? [], ...n.map(e => "function" == typeof e ? {
      _zod: {
        check: e,
        def: {
          check: "custom"
        },
        onattach: []
      }
    } : e)]
  }), {
    parent: !0
  }), e.with = e.check, e.clone = (t, n) => rE(e, t, n), e.brand = () => e, e.register = (t, n) => (t.add(e, n), e), e.parse = (t, n) => dd(e, t, n, {
    callee: e.parse
  }), e.safeParse = (t, n) => df(e, t, n), e.parseAsync = async (t, n) => dc(e, t, n, {
    callee: e.parseAsync
  }), e.safeParseAsync = async (t, n) => dm(e, t, n), e.spa = e.safeParseAsync, e.encode = (t, n) => dp(e, t, n), e.decode = (t, n) => dv(e, t, n), e.encodeAsync = async (t, n) => dh(e, t, n), e.decodeAsync = async (t, n) => dg(e, t, n), e.safeEncode = (t, n) => dx(e, t, n), e.safeDecode = (t, n) => dy(e, t, n), e.safeEncodeAsync = async (t, n) => db(e, t, n), e.safeDecodeAsync = async (t, n) => d$(e, t, n), e.refine = (t, n) => e.check(fK(t, n)), e.superRefine = t => e.check(ua(t)), e.overwrite = t => e.check(lP(t)), e.optional = () => fp(e), e.exactOptional = () => fh(e), e.nullable = () => fx(e), e.nullish = () => fp(fx(e)), e.nonoptional = t => fk(e, t), e.array = () => cB(e), e.or = t => cX([e, t]), e.and = t => c9(e, t), e.transform = t => fE(e, ff(t)), e.default = t => f$(e, t), e.prefault = t => f_(e, t), e.catch = t => fz(e, t), e.pipe = t => fE(e, t), e.readonly = () => fA(e), e.describe = t => {
    let n = e.clone();
    return (s_.add(n, {
      description: t
    }), n);
  }, Object.defineProperty(e, "description", {
    get: () => s_.get(e)?.description,
    configurable: !0
  }), e.meta = (...t) => {
    if (0 === t.length) return s_.get(e);
    let n = e.clone();
    return (s_.add(n, t[0]), n);
  }, e.isOptional = () => e.safeParse(void 0).success, e.isNullable = () => e.safeParse(null).success, e.apply = t => t(e), e)), d_ = n6("_ZodString", (e, t) => {
    (aH.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => ux(e, t, n, r));
    let n = e._zod.bag;
    (e.format = n.format ?? null, e.minLength = n.minimum ?? null, e.maxLength = n.maximum ?? null, e.regex = (...t) => e.check(lI(...t)), e.includes = (...t) => e.check(lZ(...t)), e.startsWith = (...t) => e.check(lD(...t)), e.endsWith = (...t) => e.check(lE(...t)), e.min = (...t) => e.check(lS(...t)), e.max = (...t) => e.check(lk(...t)), e.length = (...t) => e.check(lj(...t)), e.nonempty = (...t) => e.check(lS(1, ...t)), e.lowercase = t => e.check(lz(t)), e.uppercase = t => e.check(lN(t)), e.trim = () => e.check(lM()), e.normalize = (...t) => e.check(lA(...t)), e.toLowerCase = () => e.check(lT()), e.toUpperCase = () => e.check(lL()), e.slugify = () => e.check(lF()));
  }), dC = n6("ZodString", (e, t) => {
    (aH.init(e, t), d_.init(e, t), e.email = t => e.check(sS(dj, t)), e.url = t => e.check(sD(dP, t)), e.jwt = t => e.check(sG(ca, t)), e.emoji = t => e.check(sE(dT, t)), e.guid = t => e.check(sj(dz, t)), e.uuid = t => e.check(sI(dZ, t)), e.uuidv4 = t => e.check(sz(dZ, t)), e.uuidv6 = t => e.check(sN(dZ, t)), e.uuidv7 = t => e.check(sZ(dZ, t)), e.nanoid = t => e.check(sO(dF, t)), e.guid = t => e.check(sj(dz, t)), e.cuid = t => e.check(sU(dV, t)), e.cuid2 = t => e.check(sP(dH, t)), e.ulid = t => e.check(sA(dW, t)), e.base64 = t => e.check(sH(d8, t)), e.base64url = t => e.check(sJ(ct, t)), e.xid = t => e.check(sM(dK, t)), e.ksuid = t => e.check(sT(dX, t)), e.ipv4 = t => e.check(sL(dQ, t)), e.ipv6 = t => e.check(sF(d9, t)), e.cidrv4 = t => e.check(sV(d6, t)), e.cidrv6 = t => e.check(sB(d3, t)), e.e164 = t => e.check(sW(cr, t)), e.datetime = t => e.check(u8(t)), e.date = t => e.check(dt(t)), e.time = t => e.check(dr(t)), e.duration = t => e.check(da(t)));
  });
  function dk(e) {
    return sC(dC, e);
  }
  let dS = n6("ZodStringFormat", (e, t) => {
    (aJ.init(e, t), d_.init(e, t));
  }), dj = n6("ZodEmail", (e, t) => {
    (aK.init(e, t), dS.init(e, t));
  });
  function dI(e) {
    return sS(dj, e);
  }
  let dz = n6("ZodGUID", (e, t) => {
    (aW.init(e, t), dS.init(e, t));
  });
  function dN(e) {
    return sj(dz, e);
  }
  let dZ = n6("ZodUUID", (e, t) => {
    (aG.init(e, t), dS.init(e, t));
  });
  function dD(e) {
    return sI(dZ, e);
  }
  function dE(e) {
    return sz(dZ, e);
  }
  function dO(e) {
    return sN(dZ, e);
  }
  function dU(e) {
    return sZ(dZ, e);
  }
  let dP = n6("ZodURL", (e, t) => {
    (aq.init(e, t), dS.init(e, t));
  });
  function dA(e) {
    return sD(dP, e);
  }
  function dM(e) {
    return sD(dP, {
      protocol: /^https?$/,
      hostname: u7.domain,
      ...u3.normalizeParams(e)
    });
  }
  let dT = n6("ZodEmoji", (e, t) => {
    (aX.init(e, t), dS.init(e, t));
  });
  function dL(e) {
    return sE(dT, e);
  }
  let dF = n6("ZodNanoID", (e, t) => {
    (aY.init(e, t), dS.init(e, t));
  });
  function dR(e) {
    return sO(dF, e);
  }
  let dV = n6("ZodCUID", (e, t) => {
    (aQ.init(e, t), dS.init(e, t));
  });
  function dB(e) {
    return sU(dV, e);
  }
  let dH = n6("ZodCUID2", (e, t) => {
    (a1.init(e, t), dS.init(e, t));
  });
  function dJ(e) {
    return sP(dH, e);
  }
  let dW = n6("ZodULID", (e, t) => {
    (a0.init(e, t), dS.init(e, t));
  });
  function dG(e) {
    return sA(dW, e);
  }
  let dK = n6("ZodXID", (e, t) => {
    (a2.init(e, t), dS.init(e, t));
  });
  function dq(e) {
    return sM(dK, e);
  }
  let dX = n6("ZodKSUID", (e, t) => {
    (a9.init(e, t), dS.init(e, t));
  });
  function dY(e) {
    return sT(dX, e);
  }
  let dQ = n6("ZodIPv4", (e, t) => {
    (a5.init(e, t), dS.init(e, t));
  });
  function d1(e) {
    return sL(dQ, e);
  }
  let d0 = n6("ZodMAC", (e, t) => {
    (oe.init(e, t), dS.init(e, t));
  });
  function d2(e) {
    return sR(d0, e);
  }
  let d9 = n6("ZodIPv6", (e, t) => {
    (a8.init(e, t), dS.init(e, t));
  });
  function d4(e) {
    return sF(d9, e);
  }
  let d6 = n6("ZodCIDRv4", (e, t) => {
    (ot.init(e, t), dS.init(e, t));
  });
  function d7(e) {
    return sV(d6, e);
  }
  let d3 = n6("ZodCIDRv6", (e, t) => {
    (on.init(e, t), dS.init(e, t));
  });
  function d5(e) {
    return sB(d3, e);
  }
  let d8 = n6("ZodBase64", (e, t) => {
    (oi.init(e, t), dS.init(e, t));
  });
  function ce(e) {
    return sH(d8, e);
  }
  let ct = n6("ZodBase64URL", (e, t) => {
    (oo.init(e, t), dS.init(e, t));
  });
  function cn(e) {
    return sJ(ct, e);
  }
  let cr = n6("ZodE164", (e, t) => {
    (os.init(e, t), dS.init(e, t));
  });
  function ci(e) {
    return sW(cr, e);
  }
  let ca = n6("ZodJWT", (e, t) => {
    (ou.init(e, t), dS.init(e, t));
  });
  function co(e) {
    return sG(ca, e);
  }
  let cs = n6("ZodCustomStringFormat", (e, t) => {
    (od.init(e, t), dS.init(e, t));
  });
  function cl(e, t, n = {}) {
    return ud(cs, e, t, n);
  }
  function cu(e) {
    return ud(cs, "hostname", u7.hostname, e);
  }
  function cd(e) {
    return ud(cs, "hex", u7.hex, e);
  }
  function cc(e, t) {
    let n = t?.enc ?? "hex", r = `${e}_${n}`, i = u7[r];
    if (!i) throw Error(`Unrecognized hash format: ${r}`);
    return ud(cs, r, i, t);
  }
  let cf = n6("ZodNumber", (e, t) => {
    (oc.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uy(e, t, n, r), e.gt = (t, n) => e.check(lv(t, n)), e.gte = (t, n) => e.check(lh(t, n)), e.min = (t, n) => e.check(lh(t, n)), e.lt = (t, n) => e.check(lm(t, n)), e.lte = (t, n) => e.check(lp(t, n)), e.max = (t, n) => e.check(lp(t, n)), e.int = t => e.check(cv(t)), e.safe = t => e.check(cv(t)), e.positive = t => e.check(lv(0, t)), e.nonnegative = t => e.check(lh(0, t)), e.negative = t => e.check(lm(0, t)), e.nonpositive = t => e.check(lp(0, t)), e.multipleOf = (t, n) => e.check(l$(t, n)), e.step = (t, n) => e.check(l$(t, n)), e.finite = () => e);
    let n = e._zod.bag;
    (e.minValue = Math.max(n.minimum ?? -1 / 0, n.exclusiveMinimum ?? -1 / 0) ?? null, e.maxValue = Math.min(n.maximum ?? 1 / 0, n.exclusiveMaximum ?? 1 / 0) ?? null, e.isInt = (n.format ?? "").includes("int") || Number.isSafeInteger(n.multipleOf ?? 0.5), e.isFinite = !0, e.format = n.format ?? null);
  });
  function cm(e) {
    return s1(cf, e);
  }
  let cp = n6("ZodNumberFormat", (e, t) => {
    (of.init(e, t), cf.init(e, t));
  });
  function cv(e) {
    return s2(cp, e);
  }
  function ch(e) {
    return s9(cp, e);
  }
  function cg(e) {
    return s4(cp, e);
  }
  function cx(e) {
    return s6(cp, e);
  }
  function cy(e) {
    return s7(cp, e);
  }
  let cb = n6("ZodBoolean", (e, t) => {
    (om.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => ub(e, t, n, r));
  });
  function c$(e) {
    return s3(cb, e);
  }
  let cw = n6("ZodBigInt", (e, t) => {
    (op.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => u$(e, t, n, r), e.gte = (t, n) => e.check(lh(t, n)), e.min = (t, n) => e.check(lh(t, n)), e.gt = (t, n) => e.check(lv(t, n)), e.gte = (t, n) => e.check(lh(t, n)), e.min = (t, n) => e.check(lh(t, n)), e.lt = (t, n) => e.check(lm(t, n)), e.lte = (t, n) => e.check(lp(t, n)), e.max = (t, n) => e.check(lp(t, n)), e.positive = t => e.check(lv(BigInt(0), t)), e.negative = t => e.check(lm(BigInt(0), t)), e.nonpositive = t => e.check(lp(BigInt(0), t)), e.nonnegative = t => e.check(lh(BigInt(0), t)), e.multipleOf = (t, n) => e.check(l$(t, n)));
    let n = e._zod.bag;
    (e.minValue = n.minimum ?? null, e.maxValue = n.maximum ?? null, e.format = n.format ?? null);
  });
  function c_(e) {
    return s8(cw, e);
  }
  let cC = n6("ZodBigIntFormat", (e, t) => {
    (ov.init(e, t), cw.init(e, t));
  });
  function ck(e) {
    return lt(cC, e);
  }
  function cS(e) {
    return ln(cC, e);
  }
  let cj = n6("ZodSymbol", (e, t) => {
    (oh.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uw(e, t, n, r));
  });
  function cI(e) {
    return lr(cj, e);
  }
  let cz = n6("ZodUndefined", (e, t) => {
    (og.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uC(e, t, n, r));
  });
  function cN(e) {
    return li(cz, e);
  }
  let cZ = n6("ZodNull", (e, t) => {
    (ox.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => u_(e, t, n, r));
  });
  function cD(e) {
    return la(cZ, e);
  }
  let cE = n6("ZodAny", (e, t) => {
    (oy.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uj(e, t, n, r));
  });
  function cO() {
    return lo(cE);
  }
  let cU = n6("ZodUnknown", (e, t) => {
    (ob.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uI(e, t, n, r));
  });
  function cP() {
    return ls(cU);
  }
  let cA = n6("ZodNever", (e, t) => {
    (o$.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uS(e, t, n, r));
  });
  function cM(e) {
    return ll(cA, e);
  }
  let cT = n6("ZodVoid", (e, t) => {
    (ow.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uk(e, t, n, r));
  });
  function cL(e) {
    return lu(cT, e);
  }
  let cF = n6("ZodDate", (e, t) => {
    (o_.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uz(e, t, n, r), e.min = (t, n) => e.check(lh(t, n)), e.max = (t, n) => e.check(lp(t, n)));
    let n = e._zod.bag;
    (e.minDate = n.minimum ? new Date(n.minimum) : null, e.maxDate = n.maximum ? new Date(n.maximum) : null);
  });
  function cR(e) {
    return ld(cF, e);
  }
  let cV = n6("ZodArray", (e, t) => {
    (ok.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uF(e, t, n, r), e.element = t.element, e.min = (t, n) => e.check(lS(t, n)), e.nonempty = t => e.check(lS(1, t)), e.max = (t, n) => e.check(lk(t, n)), e.length = (t, n) => e.check(lj(t, n)), e.unwrap = () => e.element);
  });
  function cB(e, t) {
    return lR(cV, e, t);
  }
  function cH(e) {
    return fa(Object.keys(e._zod.def.shape));
  }
  let cJ = n6("ZodObject", (e, t) => {
    (oN.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uR(e, t, n, r), u3.defineLazy(e, "shape", () => t.shape), e.keyof = () => fa(Object.keys(e._zod.def.shape)), e.catchall = t => e.clone({
      ...e._zod.def,
      catchall: t
    }), e.passthrough = () => e.clone({
      ...e._zod.def,
      catchall: cP()
    }), e.loose = () => e.clone({
      ...e._zod.def,
      catchall: cP()
    }), e.strict = () => e.clone({
      ...e._zod.def,
      catchall: cM()
    }), e.strip = () => e.clone({
      ...e._zod.def,
      catchall: void 0
    }), e.extend = t => u3.extend(e, t), e.safeExtend = t => u3.safeExtend(e, t), e.merge = t => u3.merge(e, t), e.pick = t => u3.pick(e, t), e.omit = t => u3.omit(e, t), e.partial = (...t) => u3.partial(fm, e, t[0]), e.required = (...t) => u3.required(fC, e, t[0]));
  });
  function cW(e, t) {
    return new cJ({
      type: "object",
      shape: e ?? ({}),
      ...u3.normalizeParams(t)
    });
  }
  function cG(e, t) {
    return new cJ({
      type: "object",
      shape: e,
      catchall: cM(),
      ...u3.normalizeParams(t)
    });
  }
  function cK(e, t) {
    return new cJ({
      type: "object",
      shape: e,
      catchall: cP(),
      ...u3.normalizeParams(t)
    });
  }
  let cq = n6("ZodUnion", (e, t) => {
    (oD.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uV(e, t, n, r), e.options = t.options);
  });
  function cX(e, t) {
    return new cq({
      type: "union",
      options: e,
      ...u3.normalizeParams(t)
    });
  }
  let cY = n6("ZodXor", (e, t) => {
    (cq.init(e, t), oO.init(e, t), e._zod.processJSONSchema = (t, n, r) => uV(e, t, n, r), e.options = t.options);
  });
  function cQ(e, t) {
    return new cY({
      type: "union",
      options: e,
      inclusive: !1,
      ...u3.normalizeParams(t)
    });
  }
  let c1 = n6("ZodDiscriminatedUnion", (e, t) => {
    (cq.init(e, t), oU.init(e, t));
  });
  function c0(e, t, n) {
    return new c1({
      type: "union",
      options: t,
      discriminator: e,
      ...u3.normalizeParams(n)
    });
  }
  let c2 = n6("ZodIntersection", (e, t) => {
    (oP.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uB(e, t, n, r));
  });
  function c9(e, t) {
    return new c2({
      type: "intersection",
      left: e,
      right: t
    });
  }
  let c4 = n6("ZodTuple", (e, t) => {
    (oM.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uH(e, t, n, r), e.rest = t => e.clone({
      ...e._zod.def,
      rest: t
    }));
  });
  function c6(e, t, n) {
    let r = t instanceof aB, i = r ? n : t;
    return new c4({
      type: "tuple",
      items: e,
      rest: r ? t : null,
      ...u3.normalizeParams(i)
    });
  }
  let c7 = n6("ZodRecord", (e, t) => {
    (oL.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uJ(e, t, n, r), e.keyType = t.keyType, e.valueType = t.valueType);
  });
  function c3(e, t, n) {
    return new c7({
      type: "record",
      keyType: e,
      valueType: t,
      ...u3.normalizeParams(n)
    });
  }
  function c5(e, t, n) {
    let r = rE(e);
    return (r._zod.values = void 0, new c7({
      type: "record",
      keyType: r,
      valueType: t,
      ...u3.normalizeParams(n)
    }));
  }
  function c8(e, t, n) {
    return new c7({
      type: "record",
      keyType: e,
      valueType: t,
      mode: "loose",
      ...u3.normalizeParams(n)
    });
  }
  let fe = n6("ZodMap", (e, t) => {
    (oF.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uT(e, t, n, r), e.keyType = t.keyType, e.valueType = t.valueType, e.min = (...t) => e.check(l_(...t)), e.nonempty = t => e.check(l_(1, t)), e.max = (...t) => e.check(lw(...t)), e.size = (...t) => e.check(lC(...t)));
  });
  function ft(e, t, n) {
    return new fe({
      type: "map",
      keyType: e,
      valueType: t,
      ...u3.normalizeParams(n)
    });
  }
  let fn = n6("ZodSet", (e, t) => {
    (oV.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uL(e, t, n, r), e.min = (...t) => e.check(l_(...t)), e.nonempty = t => e.check(l_(1, t)), e.max = (...t) => e.check(lw(...t)), e.size = (...t) => e.check(lC(...t)));
  });
  function fr(e, t) {
    return new fn({
      type: "set",
      valueType: e,
      ...u3.normalizeParams(t)
    });
  }
  let fi = n6("ZodEnum", (e, t) => {
    (oH.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uN(e, t, n, r), e.enum = t.entries, e.options = Object.values(t.entries));
    let n = new Set(Object.keys(t.entries));
    (e.extract = (e, r) => {
      let i = {};
      for (let r of e) if (n.has(r)) i[r] = t.entries[r]; else throw Error(`Key ${r} not found in enum`);
      return new fi({
        ...t,
        checks: [],
        ...u3.normalizeParams(r),
        entries: i
      });
    }, e.exclude = (e, r) => {
      let i = {
        ...t.entries
      };
      for (let t of e) if (n.has(t)) delete i[t]; else throw Error(`Key ${t} not found in enum`);
      return new fi({
        ...t,
        checks: [],
        ...u3.normalizeParams(r),
        entries: i
      });
    });
  });
  function fa(e, t) {
    return new fi({
      type: "enum",
      entries: Array.isArray(e) ? Object.fromEntries(e.map(e => [e, e])) : e,
      ...u3.normalizeParams(t)
    });
  }
  function fo(e, t) {
    return new fi({
      type: "enum",
      entries: e,
      ...u3.normalizeParams(t)
    });
  }
  let fs = n6("ZodLiteral", (e, t) => {
    (oJ.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uZ(e, t, n, r), e.values = new Set(t.values), Object.defineProperty(e, "value", {
      get() {
        if (t.values.length > 1) throw Error("This schema contains multiple valid literal values. Use `.values` instead.");
        return t.values[0];
      }
    }));
  });
  function fl(e, t) {
    return new fs({
      type: "literal",
      values: Array.isArray(e) ? e : [e],
      ...u3.normalizeParams(t)
    });
  }
  let fu = n6("ZodFile", (e, t) => {
    (oW.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uO(e, t, n, r), e.min = (t, n) => e.check(l_(t, n)), e.max = (t, n) => e.check(lw(t, n)), e.mime = (t, n) => e.check(lU(Array.isArray(t) ? t : [t], n)));
  });
  function fd(e) {
    return l1(fu, e);
  }
  let fc = n6("ZodTransform", (e, t) => {
    (oG.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uM(e, t, n, r), e._zod.parse = (n, r) => {
      if ("backward" === r.direction) throw new n5(e.constructor.name);
      n.addIssue = r => {
        "string" == typeof r ? n.issues.push(u3.issue(r, n.value, t)) : (r.fatal && (r.continue = !1), r.code ?? (r.code = "custom"), r.input ?? (r.input = n.value), r.inst ?? (r.inst = e), n.issues.push(u3.issue(r)));
      };
      let i = t.transform(n.value, n);
      return i instanceof Promise ? i.then(e => (n.value = e, n)) : (n.value = i, n);
    });
  });
  function ff(e) {
    return new fc({
      type: "transform",
      transform: e
    });
  }
  let fm = n6("ZodOptional", (e, t) => {
    (oq.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => u0(e, t, n, r), e.unwrap = () => e._zod.def.innerType);
  });
  function fp(e) {
    return new fm({
      type: "optional",
      innerType: e
    });
  }
  let fv = n6("ZodExactOptional", (e, t) => {
    (oX.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => u0(e, t, n, r), e.unwrap = () => e._zod.def.innerType);
  });
  function fh(e) {
    return new fv({
      type: "optional",
      innerType: e
    });
  }
  let fg = n6("ZodNullable", (e, t) => {
    (oY.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uW(e, t, n, r), e.unwrap = () => e._zod.def.innerType);
  });
  function fx(e) {
    return new fg({
      type: "nullable",
      innerType: e
    });
  }
  function fy(e) {
    return fp(fx(e));
  }
  let fb = n6("ZodDefault", (e, t) => {
    (oQ.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uK(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeDefault = e.unwrap);
  });
  function f$(e, t) {
    return new fb({
      type: "default",
      innerType: e,
      get defaultValue() {
        return "function" == typeof t ? t() : u3.shallowClone(t);
      }
    });
  }
  let fw = n6("ZodPrefault", (e, t) => {
    (o0.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uq(e, t, n, r), e.unwrap = () => e._zod.def.innerType);
  });
  function f_(e, t) {
    return new fw({
      type: "prefault",
      innerType: e,
      get defaultValue() {
        return "function" == typeof t ? t() : u3.shallowClone(t);
      }
    });
  }
  let fC = n6("ZodNonOptional", (e, t) => {
    (o2.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uG(e, t, n, r), e.unwrap = () => e._zod.def.innerType);
  });
  function fk(e, t) {
    return new fC({
      type: "nonoptional",
      innerType: e,
      ...u3.normalizeParams(t)
    });
  }
  let fS = n6("ZodSuccess", (e, t) => {
    (o4.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uU(e, t, n, r), e.unwrap = () => e._zod.def.innerType);
  });
  function fj(e) {
    return new fS({
      type: "success",
      innerType: e
    });
  }
  let fI = n6("ZodCatch", (e, t) => {
    (o6.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uX(e, t, n, r), e.unwrap = () => e._zod.def.innerType, e.removeCatch = e.unwrap);
  });
  function fz(e, t) {
    return new fI({
      type: "catch",
      innerType: e,
      catchValue: "function" == typeof t ? t : () => t
    });
  }
  let fN = n6("ZodNaN", (e, t) => {
    (o7.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uD(e, t, n, r));
  });
  function fZ(e) {
    return lf(fN, e);
  }
  let fD = n6("ZodPipe", (e, t) => {
    (o3.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uY(e, t, n, r), e.in = t.in, e.out = t.out);
  });
  function fE(e, t) {
    return new fD({
      type: "pipe",
      in: e,
      out: t
    });
  }
  let fO = n6("ZodCodec", (e, t) => {
    (fD.init(e, t), o8.init(e, t));
  });
  function fU(e, t, n) {
    return new fO({
      type: "pipe",
      in: e,
      out: t,
      transform: n.decode,
      reverseTransform: n.encode
    });
  }
  let fP = n6("ZodReadonly", (e, t) => {
    (sn.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uQ(e, t, n, r), e.unwrap = () => e._zod.def.innerType);
  });
  function fA(e) {
    return new fP({
      type: "readonly",
      innerType: e
    });
  }
  let fM = n6("ZodTemplateLiteral", (e, t) => {
    (si.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uE(e, t, n, r));
  });
  function fT(e, t) {
    return new fM({
      type: "template_literal",
      parts: e,
      ...u3.normalizeParams(t)
    });
  }
  let fL = n6("ZodLazy", (e, t) => {
    (ss.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => u2(e, t, n, r), e.unwrap = () => e._zod.def.getter());
  });
  function fF(e) {
    return new fL({
      type: "lazy",
      getter: e
    });
  }
  let fR = n6("ZodPromise", (e, t) => {
    (so.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => u1(e, t, n, r), e.unwrap = () => e._zod.def.innerType);
  });
  function fV(e) {
    return new fR({
      type: "promise",
      innerType: e
    });
  }
  let fB = n6("ZodFunction", (e, t) => {
    (sa.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uA(e, t, n, r));
  });
  function fH(e) {
    return new fB({
      type: "function",
      input: Array.isArray(e?.input) ? c6(e?.input) : e?.input ?? cB(cP()),
      output: e?.output ?? cP()
    });
  }
  let fJ = n6("ZodCustom", (e, t) => {
    (sl.init(e, t), dw.init(e, t), e._zod.processJSONSchema = (t, n, r) => uP(e, t, n, r));
  });
  function fW(e) {
    let t = new ax({
      check: "custom"
    });
    return (t._zod.check = e, t);
  }
  function fG(e, t) {
    return ur(fJ, e ?? (() => !0), t);
  }
  function fK(e, t = {}) {
    return ui(fJ, e, t);
  }
  function fq(e) {
    return ua(e);
  }
  let fX = us, fY = ul;
  function fQ(e, t = {}) {
    let n = new fJ({
      type: "custom",
      check: "custom",
      fn: t => t instanceof e,
      abort: !0,
      ...u3.normalizeParams(t)
    });
    return (n._zod.bag.Class = e, n._zod.check = t => {
      t.value instanceof e || t.issues.push({
        code: "invalid_type",
        expected: e.name,
        input: t.value,
        inst: n,
        path: [...n._zod.def.path ?? []]
      });
    }, n);
  }
  let f1 = (...e) => uu({
    Codec: fO,
    Boolean: cb,
    String: dC
  }, ...e);
  function f0(e) {
    let t = fF(() => cX([dk(e), cm(), c$(), cD(), cB(t), c3(dk(), t)]));
    return t;
  }
  function f2(e, t) {
    return fE(ff(e), t);
  }
  let f9 = {
    invalid_type: "invalid_type",
    too_big: "too_big",
    too_small: "too_small",
    invalid_format: "invalid_format",
    not_multiple_of: "not_multiple_of",
    unrecognized_keys: "unrecognized_keys",
    invalid_union: "invalid_union",
    invalid_key: "invalid_key",
    invalid_element: "invalid_element",
    invalid_value: "invalid_value",
    custom: "custom"
  };
  function f4(e) {
    re({
      customError: e
    });
  }
  function f6() {
    return re().customError;
  }
  (d || (d = {}), e.s(["ZodFirstPartyTypeKind", () => d, "ZodIssueCode", 0, f9, "getErrorMap", () => f6, "setErrorMap", () => f4], 6034), e.i(42332), e.s(["endsWith", () => lE, "gt", () => lv, "gte", () => lh, "includes", () => lZ, "length", () => lj, "lowercase", () => lz, "lt", () => lm, "lte", () => lp, "maxLength", () => lk, "maxSize", () => lw, "mime", () => lU, "minLength", () => lS, "minSize", () => l_, "multipleOf", () => l$, "negative", () => lx, "nonnegative", () => lb, "nonpositive", () => ly, "normalize", () => lA, "overwrite", () => lP, "positive", () => lg, "property", () => lO, "regex", () => lI, "size", () => lC, "slugify", () => lF, "startsWith", () => lD, "toLowerCase", () => lT, "toUpperCase", () => lL, "trim", () => lM, "uppercase", () => lN], 30421));
  var f7 = e.i(30421), f3 = e.i(49732);
  let f5 = {
    ...e.i(62201),
    ...f7,
    iso: f3
  }, f8 = new Set(["$schema", "$ref", "$defs", "definitions", "$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor", "type", "enum", "const", "anyOf", "oneOf", "allOf", "not", "properties", "required", "additionalProperties", "patternProperties", "propertyNames", "minProperties", "maxProperties", "items", "prefixItems", "additionalItems", "minItems", "maxItems", "uniqueItems", "contains", "minContains", "maxContains", "minLength", "maxLength", "pattern", "format", "minimum", "maximum", "exclusiveMinimum", "exclusiveMaximum", "multipleOf", "description", "default", "contentEncoding", "contentMediaType", "contentSchema", "unevaluatedItems", "unevaluatedProperties", "if", "then", "else", "dependentSchemas", "dependentRequired", "nullable", "readOnly"]);
  function me(e, t) {
    var n;
    let r;
    if ("boolean" == typeof e) return e ? f5.any() : f5.never();
    let i = {
      version: (n = t?.defaultTarget, "https://json-schema.org/draft/2020-12/schema" === (r = e.$schema) ? "draft-2020-12" : "http://json-schema.org/draft-07/schema#" === r ? "draft-7" : "http://json-schema.org/draft-04/schema#" === r ? "draft-4" : n ?? "draft-2020-12"),
      defs: e.$defs || e.definitions || ({}),
      refs: new Map(),
      processing: new Set(),
      rootSchema: e,
      registry: t?.registry ?? s_
    };
    return (function e(t, n) {
      if ("boolean" == typeof t) return t ? f5.any() : f5.never();
      let r = (function t(n, r) {
        let i;
        if (void 0 !== n.not) {
          if ("object" == typeof n.not && 0 === Object.keys(n.not).length) return f5.never();
          throw Error("not is not supported in Zod (except { not: {} } for never)");
        }
        if (void 0 !== n.unevaluatedItems) throw Error("unevaluatedItems is not supported");
        if (void 0 !== n.unevaluatedProperties) throw Error("unevaluatedProperties is not supported");
        if (void 0 !== n.if || void 0 !== n.then || void 0 !== n.else) throw Error("Conditional schemas (if/then/else) are not supported");
        if (void 0 !== n.dependentSchemas || void 0 !== n.dependentRequired) throw Error("dependentSchemas and dependentRequired are not supported");
        if (n.$ref) {
          let t = n.$ref;
          if (r.refs.has(t)) return r.refs.get(t);
          if (r.processing.has(t)) return f5.lazy(() => {
            if (!r.refs.has(t)) throw Error(`Circular reference not resolved: ${t}`);
            return r.refs.get(t);
          });
          r.processing.add(t);
          let i = e((function (e, t) {
            if (!e.startsWith("#")) throw Error("External $ref is not supported, only local refs (#/...) are allowed");
            let n = e.slice(1).split("/").filter(Boolean);
            if (0 === n.length) return t.rootSchema;
            let r = "draft-2020-12" === t.version ? "$defs" : "definitions";
            if (n[0] === r) {
              let r = n[1];
              if (!r || !t.defs[r]) throw Error(`Reference not found: ${e}`);
              return t.defs[r];
            }
            throw Error(`Reference not found: ${e}`);
          })(t, r), r);
          return (r.refs.set(t, i), r.processing.delete(t), i);
        }
        if (void 0 !== n.enum) {
          let e = n.enum;
          if ("openapi-3.0" === r.version && !0 === n.nullable && 1 === e.length && null === e[0]) return f5.null();
          if (0 === e.length) return f5.never();
          if (1 === e.length) return f5.literal(e[0]);
          if (e.every(e => "string" == typeof e)) return f5.enum(e);
          let t = e.map(e => f5.literal(e));
          return t.length < 2 ? t[0] : f5.union([t[0], t[1], ...t.slice(2)]);
        }
        if (void 0 !== n.const) return f5.literal(n.const);
        let a = n.type;
        if (Array.isArray(a)) {
          let e = a.map(e => t({
            ...n,
            type: e
          }, r));
          return 0 === e.length ? f5.never() : 1 === e.length ? e[0] : f5.union(e);
        }
        if (!a) return f5.any();
        switch (a) {
          case "string":
            {
              let e = f5.string();
              if (n.format) {
                let t = n.format;
                "email" === t ? e = e.check(f5.email()) : "uri" === t || "uri-reference" === t ? e = e.check(f5.url()) : "uuid" === t || "guid" === t ? e = e.check(f5.uuid()) : "date-time" === t ? e = e.check(f5.iso.datetime()) : "date" === t ? e = e.check(f5.iso.date()) : "time" === t ? e = e.check(f5.iso.time()) : "duration" === t ? e = e.check(f5.iso.duration()) : "ipv4" === t ? e = e.check(f5.ipv4()) : "ipv6" === t ? e = e.check(f5.ipv6()) : "mac" === t ? e = e.check(f5.mac()) : "cidr" === t ? e = e.check(f5.cidrv4()) : "cidr-v6" === t ? e = e.check(f5.cidrv6()) : "base64" === t ? e = e.check(f5.base64()) : "base64url" === t ? e = e.check(f5.base64url()) : "e164" === t ? e = e.check(f5.e164()) : "jwt" === t ? e = e.check(f5.jwt()) : "emoji" === t ? e = e.check(f5.emoji()) : "nanoid" === t ? e = e.check(f5.nanoid()) : "cuid" === t ? e = e.check(f5.cuid()) : "cuid2" === t ? e = e.check(f5.cuid2()) : "ulid" === t ? e = e.check(f5.ulid()) : "xid" === t ? e = e.check(f5.xid()) : "ksuid" === t && (e = e.check(f5.ksuid()));
              }
              ("number" == typeof n.minLength && (e = e.min(n.minLength)), "number" == typeof n.maxLength && (e = e.max(n.maxLength)), n.pattern && (e = e.regex(new RegExp(n.pattern))), i = e);
              break;
            }
          case "number":
          case "integer":
            {
              let e = "integer" === a ? f5.number().int() : f5.number();
              ("number" == typeof n.minimum && (e = e.min(n.minimum)), "number" == typeof n.maximum && (e = e.max(n.maximum)), "number" == typeof n.exclusiveMinimum ? e = e.gt(n.exclusiveMinimum) : !0 === n.exclusiveMinimum && "number" == typeof n.minimum && (e = e.gt(n.minimum)), "number" == typeof n.exclusiveMaximum ? e = e.lt(n.exclusiveMaximum) : !0 === n.exclusiveMaximum && "number" == typeof n.maximum && (e = e.lt(n.maximum)), "number" == typeof n.multipleOf && (e = e.multipleOf(n.multipleOf)), i = e);
              break;
            }
          case "boolean":
            i = f5.boolean();
            break;
          case "null":
            i = f5.null();
            break;
          case "object":
            {
              let t = {}, a = n.properties || ({}), o = new Set(n.required || []);
              for (let [n, i] of Object.entries(a)) {
                let a = e(i, r);
                t[n] = o.has(n) ? a : a.optional();
              }
              if (n.propertyNames) {
                let a = e(n.propertyNames, r), o = n.additionalProperties && "object" == typeof n.additionalProperties ? e(n.additionalProperties, r) : f5.any();
                if (0 === Object.keys(t).length) {
                  i = f5.record(a, o);
                  break;
                }
                let s = f5.object(t).passthrough(), l = f5.looseRecord(a, o);
                i = f5.intersection(s, l);
                break;
              }
              if (n.patternProperties) {
                let a = n.patternProperties, o = Object.keys(a), s = [];
                for (let t of o) {
                  let n = e(a[t], r), i = f5.string().regex(new RegExp(t));
                  s.push(f5.looseRecord(i, n));
                }
                let l = [];
                if ((Object.keys(t).length > 0 && l.push(f5.object(t).passthrough()), l.push(...s), 0 === l.length)) i = f5.object({}).passthrough(); else if (1 === l.length) i = l[0]; else {
                  let e = f5.intersection(l[0], l[1]);
                  for (let t = 2; t < l.length; t++) e = f5.intersection(e, l[t]);
                  i = e;
                }
                break;
              }
              let s = f5.object(t);
              i = !1 === n.additionalProperties ? s.strict() : "object" == typeof n.additionalProperties ? s.catchall(e(n.additionalProperties, r)) : s.passthrough();
              break;
            }
          case "array":
            {
              let t = n.prefixItems, a = n.items;
              if (t && Array.isArray(t)) {
                let o = t.map(t => e(t, r)), s = a && "object" == typeof a && !Array.isArray(a) ? e(a, r) : void 0;
                (i = s ? f5.tuple(o).rest(s) : f5.tuple(o), "number" == typeof n.minItems && (i = i.check(f5.minLength(n.minItems))), "number" == typeof n.maxItems && (i = i.check(f5.maxLength(n.maxItems))));
              } else if (Array.isArray(a)) {
                let t = a.map(t => e(t, r)), o = n.additionalItems && "object" == typeof n.additionalItems ? e(n.additionalItems, r) : void 0;
                (i = o ? f5.tuple(t).rest(o) : f5.tuple(t), "number" == typeof n.minItems && (i = i.check(f5.minLength(n.minItems))), "number" == typeof n.maxItems && (i = i.check(f5.maxLength(n.maxItems))));
              } else if (void 0 !== a) {
                let t = e(a, r), o = f5.array(t);
                ("number" == typeof n.minItems && (o = o.min(n.minItems)), "number" == typeof n.maxItems && (o = o.max(n.maxItems)), i = o);
              } else i = f5.array(f5.any());
              break;
            }
          default:
            throw Error(`Unsupported type: ${a}`);
        }
        return (n.description && (i = i.describe(n.description)), void 0 !== n.default && (i = i.default(n.default)), i);
      })(t, n), i = t.type || void 0 !== t.enum || void 0 !== t.const;
      if (t.anyOf && Array.isArray(t.anyOf)) {
        let a = t.anyOf.map(t => e(t, n)), o = f5.union(a);
        r = i ? f5.intersection(r, o) : o;
      }
      if (t.oneOf && Array.isArray(t.oneOf)) {
        let a = t.oneOf.map(t => e(t, n)), o = f5.xor(a);
        r = i ? f5.intersection(r, o) : o;
      }
      if (t.allOf && Array.isArray(t.allOf)) if (0 === t.allOf.length) r = i ? r : f5.any(); else {
        let a = i ? r : e(t.allOf[0], n), o = +!i;
        for (let r = o; r < t.allOf.length; r++) a = f5.intersection(a, e(t.allOf[r], n));
        r = a;
      }
      (!0 === t.nullable && "openapi-3.0" === n.version && (r = f5.nullable(r)), !0 === t.readOnly && (r = f5.readonly(r)));
      let a = {};
      for (let e of ["$id", "id", "$comment", "$anchor", "$vocabulary", "$dynamicRef", "$dynamicAnchor"]) (e in t) && (a[e] = t[e]);
      for (let e of ["contentEncoding", "contentMediaType", "contentSchema"]) (e in t) && (a[e] = t[e]);
      for (let e of Object.keys(t)) f8.has(e) || (a[e] = t[e]);
      return (Object.keys(a).length > 0 && n.registry.add(r, a), r);
    })(e, i);
  }
  function mt(e) {
    return sk(dC, e);
  }
  function mn(e) {
    return s0(cf, e);
  }
  function mr(e) {
    return s5(cb, e);
  }
  function mi(e) {
    return le(cw, e);
  }
  function ma(e) {
    return lc(cF, e);
  }
  (e.s(["bigint", () => mi, "boolean", () => mr, "date", () => ma, "number", () => mn, "string", () => mt], 13657), re(sc()), e.s([], 98821), e.i(98821), e.i(92135), e.i(97753), e.i(3108), e.i(74969), e.i(32952), e.i(55605), e.i(98477));
  var mo = u3, ms = u7;
  (e.i(43365), e.s(["ar", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "حرف",
          verb: "أن يحوي"
        },
        file: {
          unit: "بايت",
          verb: "أن يحوي"
        },
        array: {
          unit: "عنصر",
          verb: "أن يحوي"
        },
        set: {
          unit: "عنصر",
          verb: "أن يحوي"
        }
      }, t = {
        regex: "مدخل",
        email: "بريد إلكتروني",
        url: "رابط",
        emoji: "إيموجي",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "تاريخ ووقت بمعيار ISO",
        date: "تاريخ بمعيار ISO",
        time: "وقت بمعيار ISO",
        duration: "مدة بمعيار ISO",
        ipv4: "عنوان IPv4",
        ipv6: "عنوان IPv6",
        cidrv4: "مدى عناوين بصيغة IPv4",
        cidrv6: "مدى عناوين بصيغة IPv6",
        base64: "نَص بترميز base64-encoded",
        base64url: "نَص بترميز base64url-encoded",
        json_string: "نَص على هيئة JSON",
        e164: "رقم هاتف بمعيار E.164",
        jwt: "JWT",
        template_literal: "مدخل"
      }, n = {
        nan: "NaN"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `مدخلات غير مقبولة: يفترض إدخال instanceof ${r.expected}، ولكن تم إدخال ${i}`;
              return `مدخلات غير مقبولة: يفترض إدخال ${e}، ولكن تم إدخال ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `مدخلات غير مقبولة: يفترض إدخال ${rP(r.values[0])}`;
            return `اختيار غير مقبول: يتوقع انتقاء أحد هذه الخيارات: ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return ` أكبر من اللازم: يفترض أن تكون ${r.origin ?? "القيمة"} ${t} ${r.maximum.toString()} ${n.unit ?? "عنصر"}`;
              return `أكبر من اللازم: يفترض أن تكون ${r.origin ?? "القيمة"} ${t} ${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `أصغر من اللازم: يفترض لـ ${r.origin} أن يكون ${t} ${r.minimum.toString()} ${n.unit}`;
              return `أصغر من اللازم: يفترض لـ ${r.origin} أن يكون ${t} ${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `نَص غير مقبول: يجب أن يبدأ بـ "${r.prefix}"`;
            if ("ends_with" === r.format) return `نَص غير مقبول: يجب أن ينتهي بـ "${r.suffix}"`;
            if ("includes" === r.format) return `نَص غير مقبول: يجب أن يتضمَّن "${r.includes}"`;
            if ("regex" === r.format) return `نَص غير مقبول: يجب أن يطابق النمط ${r.pattern}`;
            return `${t[r.format] ?? r.format} غير مقبول`;
          case "not_multiple_of":
            return `رقم غير مقبول: يجب أن يكون من مضاعفات ${r.divisor}`;
          case "unrecognized_keys":
            return `معرف${r.keys.length > 1 ? "ات" : ""} غريب${r.keys.length > 1 ? "ة" : ""}: ${rs(r.keys, "، ")}`;
          case "invalid_key":
            return `معرف غير مقبول في ${r.origin}`;
          case "invalid_union":
          default:
            return "مدخل غير مقبول";
          case "invalid_element":
            return `مدخل غير مقبول في ${r.origin}`;
        }
      })
    };
  }, "az", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "simvol",
          verb: "olmalıdır"
        },
        file: {
          unit: "bayt",
          verb: "olmalıdır"
        },
        array: {
          unit: "element",
          verb: "olmalıdır"
        },
        set: {
          unit: "element",
          verb: "olmalıdır"
        }
      }, t = {
        regex: "input",
        email: "email address",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO datetime",
        date: "ISO date",
        time: "ISO time",
        duration: "ISO duration",
        ipv4: "IPv4 address",
        ipv6: "IPv6 address",
        cidrv4: "IPv4 range",
        cidrv6: "IPv6 range",
        base64: "base64-encoded string",
        base64url: "base64url-encoded string",
        json_string: "JSON string",
        e164: "E.164 number",
        jwt: "JWT",
        template_literal: "input"
      }, n = {
        nan: "NaN"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Yanlış dəyər: g\xf6zlənilən instanceof ${r.expected}, daxil olan ${i}`;
              return `Yanlış dəyər: g\xf6zlənilən ${e}, daxil olan ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Yanlış dəyər: g\xf6zlənilən ${rP(r.values[0])}`;
            return `Yanlış se\xe7im: aşağıdakılardan biri olmalıdır: ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `\xc7ox b\xf6y\xfck: g\xf6zlənilən ${r.origin ?? "dəyər"} ${t}${r.maximum.toString()} ${n.unit ?? "element"}`;
              return `\xc7ox b\xf6y\xfck: g\xf6zlənilən ${r.origin ?? "dəyər"} ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `\xc7ox ki\xe7ik: g\xf6zlənilən ${r.origin} ${t}${r.minimum.toString()} ${n.unit}`;
              return `\xc7ox ki\xe7ik: g\xf6zlənilən ${r.origin} ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Yanlış mətn: "${r.prefix}" ilə başlamalıdır`;
            if ("ends_with" === r.format) return `Yanlış mətn: "${r.suffix}" ilə bitməlidir`;
            if ("includes" === r.format) return `Yanlış mətn: "${r.includes}" daxil olmalıdır`;
            if ("regex" === r.format) return `Yanlış mətn: ${r.pattern} şablonuna uyğun olmalıdır`;
            return `Yanlış ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Yanlış ədəd: ${r.divisor} ilə b\xf6l\xfcnə bilən olmalıdır`;
          case "unrecognized_keys":
            return `Tanınmayan a\xe7ar${r.keys.length > 1 ? "lar" : ""}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `${r.origin} daxilində yanlış a\xe7ar`;
          case "invalid_union":
            return "Yanlış dəyər";
          case "invalid_element":
            return `${r.origin} daxilində yanlış dəyər`;
          default:
            return `Yanlış dəyər`;
        }
      })
    };
  }, "be", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: {
            one: "сімвал",
            few: "сімвалы",
            many: "сімвалаў"
          },
          verb: "мець"
        },
        array: {
          unit: {
            one: "элемент",
            few: "элементы",
            many: "элементаў"
          },
          verb: "мець"
        },
        set: {
          unit: {
            one: "элемент",
            few: "элементы",
            many: "элементаў"
          },
          verb: "мець"
        },
        file: {
          unit: {
            one: "байт",
            few: "байты",
            many: "байтаў"
          },
          verb: "мець"
        }
      }, t = {
        regex: "увод",
        email: "email адрас",
        url: "URL",
        emoji: "эмодзі",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO дата і час",
        date: "ISO дата",
        time: "ISO час",
        duration: "ISO працягласць",
        ipv4: "IPv4 адрас",
        ipv6: "IPv6 адрас",
        cidrv4: "IPv4 дыяпазон",
        cidrv6: "IPv6 дыяпазон",
        base64: "радок у фармаце base64",
        base64url: "радок у фармаце base64url",
        json_string: "JSON радок",
        e164: "нумар E.164",
        jwt: "JWT",
        template_literal: "увод"
      }, n = {
        nan: "NaN",
        number: "лік",
        array: "масіў"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Няправільны ўвод: чакаўся instanceof ${r.expected}, атрымана ${i}`;
              return `Няправільны ўвод: чакаўся ${e}, атрымана ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Няправільны ўвод: чакалася ${rP(r.values[0])}`;
            return `Няправільны варыянт: чакаўся адзін з ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) {
                let e = sd(Number(r.maximum), n.unit.one, n.unit.few, n.unit.many);
                return `Занадта вялікі: чакалася, што ${r.origin ?? "значэнне"} павінна ${n.verb} ${t}${r.maximum.toString()} ${e}`;
              }
              return `Занадта вялікі: чакалася, што ${r.origin ?? "значэнне"} павінна быць ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) {
                let e = sd(Number(r.minimum), n.unit.one, n.unit.few, n.unit.many);
                return `Занадта малы: чакалася, што ${r.origin} павінна ${n.verb} ${t}${r.minimum.toString()} ${e}`;
              }
              return `Занадта малы: чакалася, што ${r.origin} павінна быць ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Няправільны радок: павінен пачынацца з "${r.prefix}"`;
            if ("ends_with" === r.format) return `Няправільны радок: павінен заканчвацца на "${r.suffix}"`;
            if ("includes" === r.format) return `Няправільны радок: павінен змяшчаць "${r.includes}"`;
            if ("regex" === r.format) return `Няправільны радок: павінен адпавядаць шаблону ${r.pattern}`;
            return `Няправільны ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Няправільны лік: павінен быць кратным ${r.divisor}`;
          case "unrecognized_keys":
            return `Нераспазнаны ${r.keys.length > 1 ? "ключы" : "ключ"}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Няправільны ключ у ${r.origin}`;
          case "invalid_union":
            return "Няправільны ўвод";
          case "invalid_element":
            return `Няправільнае значэнне ў ${r.origin}`;
          default:
            return `Няправільны ўвод`;
        }
      })
    };
  }, "bg", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "символа",
          verb: "да съдържа"
        },
        file: {
          unit: "байта",
          verb: "да съдържа"
        },
        array: {
          unit: "елемента",
          verb: "да съдържа"
        },
        set: {
          unit: "елемента",
          verb: "да съдържа"
        }
      }, t = {
        regex: "вход",
        email: "имейл адрес",
        url: "URL",
        emoji: "емоджи",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO време",
        date: "ISO дата",
        time: "ISO време",
        duration: "ISO продължителност",
        ipv4: "IPv4 адрес",
        ipv6: "IPv6 адрес",
        cidrv4: "IPv4 диапазон",
        cidrv6: "IPv6 диапазон",
        base64: "base64-кодиран низ",
        base64url: "base64url-кодиран низ",
        json_string: "JSON низ",
        e164: "E.164 номер",
        jwt: "JWT",
        template_literal: "вход"
      }, n = {
        nan: "NaN",
        number: "число",
        array: "масив"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Невалиден вход: очакван instanceof ${r.expected}, получен ${i}`;
              return `Невалиден вход: очакван ${e}, получен ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Невалиден вход: очакван ${rP(r.values[0])}`;
            return `Невалидна опция: очаквано едно от ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Твърде голямо: очаква се ${r.origin ?? "стойност"} да съдържа ${t}${r.maximum.toString()} ${n.unit ?? "елемента"}`;
              return `Твърде голямо: очаква се ${r.origin ?? "стойност"} да бъде ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Твърде малко: очаква се ${r.origin} да съдържа ${t}${r.minimum.toString()} ${n.unit}`;
              return `Твърде малко: очаква се ${r.origin} да бъде ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            {
              if ("starts_with" === r.format) return `Невалиден низ: трябва да започва с "${r.prefix}"`;
              if ("ends_with" === r.format) return `Невалиден низ: трябва да завършва с "${r.suffix}"`;
              if ("includes" === r.format) return `Невалиден низ: трябва да включва "${r.includes}"`;
              if ("regex" === r.format) return `Невалиден низ: трябва да съвпада с ${r.pattern}`;
              let e = "Невалиден";
              return ("emoji" === r.format && (e = "Невалидно"), "datetime" === r.format && (e = "Невалидно"), "date" === r.format && (e = "Невалидна"), "time" === r.format && (e = "Невалидно"), "duration" === r.format && (e = "Невалидна"), `${e} ${t[r.format] ?? r.format}`);
            }
          case "not_multiple_of":
            return `Невалидно число: трябва да бъде кратно на ${r.divisor}`;
          case "unrecognized_keys":
            return `Неразпознат${r.keys.length > 1 ? "и" : ""} ключ${r.keys.length > 1 ? "ове" : ""}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Невалиден ключ в ${r.origin}`;
          case "invalid_union":
            return "Невалиден вход";
          case "invalid_element":
            return `Невалидна стойност в ${r.origin}`;
          default:
            return `Невалиден вход`;
        }
      })
    };
  }, "ca", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "caràcters",
          verb: "contenir"
        },
        file: {
          unit: "bytes",
          verb: "contenir"
        },
        array: {
          unit: "elements",
          verb: "contenir"
        },
        set: {
          unit: "elements",
          verb: "contenir"
        }
      }, t = {
        regex: "entrada",
        email: "adreça electrònica",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "data i hora ISO",
        date: "data ISO",
        time: "hora ISO",
        duration: "durada ISO",
        ipv4: "adreça IPv4",
        ipv6: "adreça IPv6",
        cidrv4: "rang IPv4",
        cidrv6: "rang IPv6",
        base64: "cadena codificada en base64",
        base64url: "cadena codificada en base64url",
        json_string: "cadena JSON",
        e164: "número E.164",
        jwt: "JWT",
        template_literal: "entrada"
      }, n = {
        nan: "NaN"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Tipus inv\xe0lid: s'esperava instanceof ${r.expected}, s'ha rebut ${i}`;
              return `Tipus inv\xe0lid: s'esperava ${e}, s'ha rebut ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Valor inv\xe0lid: s'esperava ${rP(r.values[0])}`;
            return `Opci\xf3 inv\xe0lida: s'esperava una de ${rs(r.values, " o ")}`;
          case "too_big":
            {
              let t = r.inclusive ? "com a màxim" : "menys de", n = e[r.origin] ?? null;
              if (n) return `Massa gran: s'esperava que ${r.origin ?? "el valor"} contingu\xe9s ${t} ${r.maximum.toString()} ${n.unit ?? "elements"}`;
              return `Massa gran: s'esperava que ${r.origin ?? "el valor"} fos ${t} ${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? "com a mínim" : "més de", n = e[r.origin] ?? null;
              if (n) return `Massa petit: s'esperava que ${r.origin} contingu\xe9s ${t} ${r.minimum.toString()} ${n.unit}`;
              return `Massa petit: s'esperava que ${r.origin} fos ${t} ${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Format inv\xe0lid: ha de comen\xe7ar amb "${r.prefix}"`;
            if ("ends_with" === r.format) return `Format inv\xe0lid: ha d'acabar amb "${r.suffix}"`;
            if ("includes" === r.format) return `Format inv\xe0lid: ha d'incloure "${r.includes}"`;
            if ("regex" === r.format) return `Format inv\xe0lid: ha de coincidir amb el patr\xf3 ${r.pattern}`;
            return `Format inv\xe0lid per a ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `N\xfamero inv\xe0lid: ha de ser m\xfaltiple de ${r.divisor}`;
          case "unrecognized_keys":
            return `Clau${r.keys.length > 1 ? "s" : ""} no reconeguda${r.keys.length > 1 ? "s" : ""}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Clau inv\xe0lida a ${r.origin}`;
          case "invalid_union":
            return "Entrada invàlida";
          case "invalid_element":
            return `Element inv\xe0lid a ${r.origin}`;
          default:
            return `Entrada inv\xe0lida`;
        }
      })
    };
  }, "cs", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "znaků",
          verb: "mít"
        },
        file: {
          unit: "bajtů",
          verb: "mít"
        },
        array: {
          unit: "prvků",
          verb: "mít"
        },
        set: {
          unit: "prvků",
          verb: "mít"
        }
      }, t = {
        regex: "regulární výraz",
        email: "e-mailová adresa",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "datum a čas ve formátu ISO",
        date: "datum ve formátu ISO",
        time: "čas ve formátu ISO",
        duration: "doba trvání ISO",
        ipv4: "IPv4 adresa",
        ipv6: "IPv6 adresa",
        cidrv4: "rozsah IPv4",
        cidrv6: "rozsah IPv6",
        base64: "řetězec zakódovaný ve formátu base64",
        base64url: "řetězec zakódovaný ve formátu base64url",
        json_string: "řetězec ve formátu JSON",
        e164: "číslo E.164",
        jwt: "JWT",
        template_literal: "vstup"
      }, n = {
        nan: "NaN",
        number: "číslo",
        string: "řetězec",
        function: "funkce",
        array: "pole"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Neplatn\xfd vstup: oček\xe1v\xe1no instanceof ${r.expected}, obdrženo ${i}`;
              return `Neplatn\xfd vstup: oček\xe1v\xe1no ${e}, obdrženo ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Neplatn\xfd vstup: oček\xe1v\xe1no ${rP(r.values[0])}`;
            return `Neplatn\xe1 možnost: oček\xe1v\xe1na jedna z hodnot ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Hodnota je př\xedliš velk\xe1: ${r.origin ?? "hodnota"} mus\xed m\xedt ${t}${r.maximum.toString()} ${n.unit ?? "prvků"}`;
              return `Hodnota je př\xedliš velk\xe1: ${r.origin ?? "hodnota"} mus\xed b\xfdt ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Hodnota je př\xedliš mal\xe1: ${r.origin ?? "hodnota"} mus\xed m\xedt ${t}${r.minimum.toString()} ${n.unit ?? "prvků"}`;
              return `Hodnota je př\xedliš mal\xe1: ${r.origin ?? "hodnota"} mus\xed b\xfdt ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Neplatn\xfd řetězec: mus\xed zač\xednat na "${r.prefix}"`;
            if ("ends_with" === r.format) return `Neplatn\xfd řetězec: mus\xed končit na "${r.suffix}"`;
            if ("includes" === r.format) return `Neplatn\xfd řetězec: mus\xed obsahovat "${r.includes}"`;
            if ("regex" === r.format) return `Neplatn\xfd řetězec: mus\xed odpov\xeddat vzoru ${r.pattern}`;
            return `Neplatn\xfd form\xe1t ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Neplatn\xe9 č\xedslo: mus\xed b\xfdt n\xe1sobkem ${r.divisor}`;
          case "unrecognized_keys":
            return `Nezn\xe1m\xe9 kl\xedče: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Neplatn\xfd kl\xedč v ${r.origin}`;
          case "invalid_union":
            return "Neplatný vstup";
          case "invalid_element":
            return `Neplatn\xe1 hodnota v ${r.origin}`;
          default:
            return `Neplatn\xfd vstup`;
        }
      })
    };
  }, "da", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "tegn",
          verb: "havde"
        },
        file: {
          unit: "bytes",
          verb: "havde"
        },
        array: {
          unit: "elementer",
          verb: "indeholdt"
        },
        set: {
          unit: "elementer",
          verb: "indeholdt"
        }
      }, t = {
        regex: "input",
        email: "e-mailadresse",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO dato- og klokkeslæt",
        date: "ISO-dato",
        time: "ISO-klokkeslæt",
        duration: "ISO-varighed",
        ipv4: "IPv4-område",
        ipv6: "IPv6-område",
        cidrv4: "IPv4-spektrum",
        cidrv6: "IPv6-spektrum",
        base64: "base64-kodet streng",
        base64url: "base64url-kodet streng",
        json_string: "JSON-streng",
        e164: "E.164-nummer",
        jwt: "JWT",
        template_literal: "input"
      }, n = {
        nan: "NaN",
        string: "streng",
        number: "tal",
        boolean: "boolean",
        array: "liste",
        object: "objekt",
        set: "sæt",
        file: "fil"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Ugyldigt input: forventede instanceof ${r.expected}, fik ${i}`;
              return `Ugyldigt input: forventede ${e}, fik ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Ugyldig v\xe6rdi: forventede ${rP(r.values[0])}`;
            return `Ugyldigt valg: forventede en af f\xf8lgende ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", i = e[r.origin] ?? null, a = n[r.origin] ?? r.origin;
              if (i) return `For stor: forventede ${a ?? "value"} ${i.verb} ${t} ${r.maximum.toString()} ${i.unit ?? "elementer"}`;
              return `For stor: forventede ${a ?? "value"} havde ${t} ${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", i = e[r.origin] ?? null, a = n[r.origin] ?? r.origin;
              if (i) return `For lille: forventede ${a} ${i.verb} ${t} ${r.minimum.toString()} ${i.unit}`;
              return `For lille: forventede ${a} havde ${t} ${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Ugyldig streng: skal starte med "${r.prefix}"`;
            if ("ends_with" === r.format) return `Ugyldig streng: skal ende med "${r.suffix}"`;
            if ("includes" === r.format) return `Ugyldig streng: skal indeholde "${r.includes}"`;
            if ("regex" === r.format) return `Ugyldig streng: skal matche m\xf8nsteret ${r.pattern}`;
            return `Ugyldig ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Ugyldigt tal: skal v\xe6re deleligt med ${r.divisor}`;
          case "unrecognized_keys":
            return `${r.keys.length > 1 ? "Ukendte nøgler" : "Ukendt nøgle"}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Ugyldig n\xf8gle i ${r.origin}`;
          case "invalid_union":
            return "Ugyldigt input: matcher ingen af de tilladte typer";
          case "invalid_element":
            return `Ugyldig v\xe6rdi i ${r.origin}`;
          default:
            return "Ugyldigt input";
        }
      })
    };
  }, "de", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "Zeichen",
          verb: "zu haben"
        },
        file: {
          unit: "Bytes",
          verb: "zu haben"
        },
        array: {
          unit: "Elemente",
          verb: "zu haben"
        },
        set: {
          unit: "Elemente",
          verb: "zu haben"
        }
      }, t = {
        regex: "Eingabe",
        email: "E-Mail-Adresse",
        url: "URL",
        emoji: "Emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO-Datum und -Uhrzeit",
        date: "ISO-Datum",
        time: "ISO-Uhrzeit",
        duration: "ISO-Dauer",
        ipv4: "IPv4-Adresse",
        ipv6: "IPv6-Adresse",
        cidrv4: "IPv4-Bereich",
        cidrv6: "IPv6-Bereich",
        base64: "Base64-codierter String",
        base64url: "Base64-URL-codierter String",
        json_string: "JSON-String",
        e164: "E.164-Nummer",
        jwt: "JWT",
        template_literal: "Eingabe"
      }, n = {
        nan: "NaN",
        number: "Zahl",
        array: "Array"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Ung\xfcltige Eingabe: erwartet instanceof ${r.expected}, erhalten ${i}`;
              return `Ung\xfcltige Eingabe: erwartet ${e}, erhalten ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Ung\xfcltige Eingabe: erwartet ${rP(r.values[0])}`;
            return `Ung\xfcltige Option: erwartet eine von ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Zu gro\xdf: erwartet, dass ${r.origin ?? "Wert"} ${t}${r.maximum.toString()} ${n.unit ?? "Elemente"} hat`;
              return `Zu gro\xdf: erwartet, dass ${r.origin ?? "Wert"} ${t}${r.maximum.toString()} ist`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Zu klein: erwartet, dass ${r.origin} ${t}${r.minimum.toString()} ${n.unit} hat`;
              return `Zu klein: erwartet, dass ${r.origin} ${t}${r.minimum.toString()} ist`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Ung\xfcltiger String: muss mit "${r.prefix}" beginnen`;
            if ("ends_with" === r.format) return `Ung\xfcltiger String: muss mit "${r.suffix}" enden`;
            if ("includes" === r.format) return `Ung\xfcltiger String: muss "${r.includes}" enthalten`;
            if ("regex" === r.format) return `Ung\xfcltiger String: muss dem Muster ${r.pattern} entsprechen`;
            return `Ung\xfcltig: ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Ung\xfcltige Zahl: muss ein Vielfaches von ${r.divisor} sein`;
          case "unrecognized_keys":
            return `${r.keys.length > 1 ? "Unbekannte Schlüssel" : "Unbekannter Schlüssel"}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Ung\xfcltiger Schl\xfcssel in ${r.origin}`;
          case "invalid_union":
            return "Ungültige Eingabe";
          case "invalid_element":
            return `Ung\xfcltiger Wert in ${r.origin}`;
          default:
            return `Ung\xfcltige Eingabe`;
        }
      })
    };
  }, "en", 0, sc, "eo", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "karaktrojn",
          verb: "havi"
        },
        file: {
          unit: "bajtojn",
          verb: "havi"
        },
        array: {
          unit: "elementojn",
          verb: "havi"
        },
        set: {
          unit: "elementojn",
          verb: "havi"
        }
      }, t = {
        regex: "enigo",
        email: "retadreso",
        url: "URL",
        emoji: "emoĝio",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO-datotempo",
        date: "ISO-dato",
        time: "ISO-tempo",
        duration: "ISO-daŭro",
        ipv4: "IPv4-adreso",
        ipv6: "IPv6-adreso",
        cidrv4: "IPv4-rango",
        cidrv6: "IPv6-rango",
        base64: "64-ume kodita karaktraro",
        base64url: "URL-64-ume kodita karaktraro",
        json_string: "JSON-karaktraro",
        e164: "E.164-nombro",
        jwt: "JWT",
        template_literal: "enigo"
      }, n = {
        nan: "NaN",
        number: "nombro",
        array: "tabelo",
        null: "senvalora"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Nevalida enigo: atendiĝis instanceof ${r.expected}, riceviĝis ${i}`;
              return `Nevalida enigo: atendiĝis ${e}, riceviĝis ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Nevalida enigo: atendiĝis ${rP(r.values[0])}`;
            return `Nevalida opcio: atendiĝis unu el ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Tro granda: atendiĝis ke ${r.origin ?? "valoro"} havu ${t}${r.maximum.toString()} ${n.unit ?? "elementojn"}`;
              return `Tro granda: atendiĝis ke ${r.origin ?? "valoro"} havu ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Tro malgranda: atendiĝis ke ${r.origin} havu ${t}${r.minimum.toString()} ${n.unit}`;
              return `Tro malgranda: atendiĝis ke ${r.origin} estu ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Nevalida karaktraro: devas komenciĝi per "${r.prefix}"`;
            if ("ends_with" === r.format) return `Nevalida karaktraro: devas finiĝi per "${r.suffix}"`;
            if ("includes" === r.format) return `Nevalida karaktraro: devas inkluzivi "${r.includes}"`;
            if ("regex" === r.format) return `Nevalida karaktraro: devas kongrui kun la modelo ${r.pattern}`;
            return `Nevalida ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Nevalida nombro: devas esti oblo de ${r.divisor}`;
          case "unrecognized_keys":
            return `Nekonata${r.keys.length > 1 ? "j" : ""} ŝlosilo${r.keys.length > 1 ? "j" : ""}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Nevalida ŝlosilo en ${r.origin}`;
          case "invalid_union":
          default:
            return "Nevalida enigo";
          case "invalid_element":
            return `Nevalida valoro en ${r.origin}`;
        }
      })
    };
  }, "es", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "caracteres",
          verb: "tener"
        },
        file: {
          unit: "bytes",
          verb: "tener"
        },
        array: {
          unit: "elementos",
          verb: "tener"
        },
        set: {
          unit: "elementos",
          verb: "tener"
        }
      }, t = {
        regex: "entrada",
        email: "dirección de correo electrónico",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "fecha y hora ISO",
        date: "fecha ISO",
        time: "hora ISO",
        duration: "duración ISO",
        ipv4: "dirección IPv4",
        ipv6: "dirección IPv6",
        cidrv4: "rango IPv4",
        cidrv6: "rango IPv6",
        base64: "cadena codificada en base64",
        base64url: "URL codificada en base64",
        json_string: "cadena JSON",
        e164: "número E.164",
        jwt: "JWT",
        template_literal: "entrada"
      }, n = {
        nan: "NaN",
        string: "texto",
        number: "número",
        boolean: "booleano",
        array: "arreglo",
        object: "objeto",
        set: "conjunto",
        file: "archivo",
        date: "fecha",
        bigint: "número grande",
        symbol: "símbolo",
        undefined: "indefinido",
        null: "nulo",
        function: "función",
        map: "mapa",
        record: "registro",
        tuple: "tupla",
        enum: "enumeración",
        union: "unión",
        literal: "literal",
        promise: "promesa",
        void: "vacío",
        never: "nunca",
        unknown: "desconocido",
        any: "cualquiera"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Entrada inv\xe1lida: se esperaba instanceof ${r.expected}, recibido ${i}`;
              return `Entrada inv\xe1lida: se esperaba ${e}, recibido ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Entrada inv\xe1lida: se esperaba ${rP(r.values[0])}`;
            return `Opci\xf3n inv\xe1lida: se esperaba una de ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", i = e[r.origin] ?? null, a = n[r.origin] ?? r.origin;
              if (i) return `Demasiado grande: se esperaba que ${a ?? "valor"} tuviera ${t}${r.maximum.toString()} ${i.unit ?? "elementos"}`;
              return `Demasiado grande: se esperaba que ${a ?? "valor"} fuera ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", i = e[r.origin] ?? null, a = n[r.origin] ?? r.origin;
              if (i) return `Demasiado peque\xf1o: se esperaba que ${a} tuviera ${t}${r.minimum.toString()} ${i.unit}`;
              return `Demasiado peque\xf1o: se esperaba que ${a} fuera ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Cadena inv\xe1lida: debe comenzar con "${r.prefix}"`;
            if ("ends_with" === r.format) return `Cadena inv\xe1lida: debe terminar en "${r.suffix}"`;
            if ("includes" === r.format) return `Cadena inv\xe1lida: debe incluir "${r.includes}"`;
            if ("regex" === r.format) return `Cadena inv\xe1lida: debe coincidir con el patr\xf3n ${r.pattern}`;
            return `Inv\xe1lido ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `N\xfamero inv\xe1lido: debe ser m\xfaltiplo de ${r.divisor}`;
          case "unrecognized_keys":
            return `Llave${r.keys.length > 1 ? "s" : ""} desconocida${r.keys.length > 1 ? "s" : ""}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Llave inv\xe1lida en ${n[r.origin] ?? r.origin}`;
          case "invalid_union":
            return "Entrada inválida";
          case "invalid_element":
            return `Valor inv\xe1lido en ${n[r.origin] ?? r.origin}`;
          default:
            return `Entrada inv\xe1lida`;
        }
      })
    };
  }, "fa", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "کاراکتر",
          verb: "داشته باشد"
        },
        file: {
          unit: "بایت",
          verb: "داشته باشد"
        },
        array: {
          unit: "آیتم",
          verb: "داشته باشد"
        },
        set: {
          unit: "آیتم",
          verb: "داشته باشد"
        }
      }, t = {
        regex: "ورودی",
        email: "آدرس ایمیل",
        url: "URL",
        emoji: "ایموجی",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "تاریخ و زمان ایزو",
        date: "تاریخ ایزو",
        time: "زمان ایزو",
        duration: "مدت زمان ایزو",
        ipv4: "IPv4 آدرس",
        ipv6: "IPv6 آدرس",
        cidrv4: "IPv4 دامنه",
        cidrv6: "IPv6 دامنه",
        base64: "base64-encoded رشته",
        base64url: "base64url-encoded رشته",
        json_string: "JSON رشته",
        e164: "E.164 عدد",
        jwt: "JWT",
        template_literal: "ورودی"
      }, n = {
        nan: "NaN",
        number: "عدد",
        array: "آرایه"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `ورودی نامعتبر: می‌بایست instanceof ${r.expected} می‌بود، ${i} دریافت شد`;
              return `ورودی نامعتبر: می‌بایست ${e} می‌بود، ${i} دریافت شد`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `ورودی نامعتبر: می‌بایست ${rP(r.values[0])} می‌بود`;
            return `گزینه نامعتبر: می‌بایست یکی از ${rs(r.values, "|")} می‌بود`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `خیلی بزرگ: ${r.origin ?? "مقدار"} باید ${t}${r.maximum.toString()} ${n.unit ?? "عنصر"} باشد`;
              return `خیلی بزرگ: ${r.origin ?? "مقدار"} باید ${t}${r.maximum.toString()} باشد`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `خیلی کوچک: ${r.origin} باید ${t}${r.minimum.toString()} ${n.unit} باشد`;
              return `خیلی کوچک: ${r.origin} باید ${t}${r.minimum.toString()} باشد`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `رشته نامعتبر: باید با "${r.prefix}" شروع شود`;
            if ("ends_with" === r.format) return `رشته نامعتبر: باید با "${r.suffix}" تمام شود`;
            if ("includes" === r.format) return `رشته نامعتبر: باید شامل "${r.includes}" باشد`;
            if ("regex" === r.format) return `رشته نامعتبر: باید با الگوی ${r.pattern} مطابقت داشته باشد`;
            return `${t[r.format] ?? r.format} نامعتبر`;
          case "not_multiple_of":
            return `عدد نامعتبر: باید مضرب ${r.divisor} باشد`;
          case "unrecognized_keys":
            return `کلید${r.keys.length > 1 ? "های" : ""} ناشناس: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `کلید ناشناس در ${r.origin}`;
          case "invalid_union":
          default:
            return `ورودی نامعتبر`;
          case "invalid_element":
            return `مقدار نامعتبر در ${r.origin}`;
        }
      })
    };
  }, "fi", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "merkkiä",
          subject: "merkkijonon"
        },
        file: {
          unit: "tavua",
          subject: "tiedoston"
        },
        array: {
          unit: "alkiota",
          subject: "listan"
        },
        set: {
          unit: "alkiota",
          subject: "joukon"
        },
        number: {
          unit: "",
          subject: "luvun"
        },
        bigint: {
          unit: "",
          subject: "suuren kokonaisluvun"
        },
        int: {
          unit: "",
          subject: "kokonaisluvun"
        },
        date: {
          unit: "",
          subject: "päivämäärän"
        }
      }, t = {
        regex: "säännöllinen lauseke",
        email: "sähköpostiosoite",
        url: "URL-osoite",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO-aikaleima",
        date: "ISO-päivämäärä",
        time: "ISO-aika",
        duration: "ISO-kesto",
        ipv4: "IPv4-osoite",
        ipv6: "IPv6-osoite",
        cidrv4: "IPv4-alue",
        cidrv6: "IPv6-alue",
        base64: "base64-koodattu merkkijono",
        base64url: "base64url-koodattu merkkijono",
        json_string: "JSON-merkkijono",
        e164: "E.164-luku",
        jwt: "JWT",
        template_literal: "templaattimerkkijono"
      }, n = {
        nan: "NaN"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Virheellinen tyyppi: odotettiin instanceof ${r.expected}, oli ${i}`;
              return `Virheellinen tyyppi: odotettiin ${e}, oli ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Virheellinen sy\xf6te: t\xe4ytyy olla ${rP(r.values[0])}`;
            return `Virheellinen valinta: t\xe4ytyy olla yksi seuraavista: ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Liian suuri: ${n.subject} t\xe4ytyy olla ${t}${r.maximum.toString()} ${n.unit}`.trim();
              return `Liian suuri: arvon t\xe4ytyy olla ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Liian pieni: ${n.subject} t\xe4ytyy olla ${t}${r.minimum.toString()} ${n.unit}`.trim();
              return `Liian pieni: arvon t\xe4ytyy olla ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Virheellinen sy\xf6te: t\xe4ytyy alkaa "${r.prefix}"`;
            if ("ends_with" === r.format) return `Virheellinen sy\xf6te: t\xe4ytyy loppua "${r.suffix}"`;
            if ("includes" === r.format) return `Virheellinen sy\xf6te: t\xe4ytyy sis\xe4lt\xe4\xe4 "${r.includes}"`;
            if ("regex" === r.format) return `Virheellinen sy\xf6te: t\xe4ytyy vastata s\xe4\xe4nn\xf6llist\xe4 lauseketta ${r.pattern}`;
            return `Virheellinen ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Virheellinen luku: t\xe4ytyy olla luvun ${r.divisor} monikerta`;
          case "unrecognized_keys":
            return `${r.keys.length > 1 ? "Tuntemattomat avaimet" : "Tuntematon avain"}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return "Virheellinen avain tietueessa";
          case "invalid_union":
            return "Virheellinen unioni";
          case "invalid_element":
            return "Virheellinen arvo joukossa";
          default:
            return `Virheellinen sy\xf6te`;
        }
      })
    };
  }, "fr", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "caractères",
          verb: "avoir"
        },
        file: {
          unit: "octets",
          verb: "avoir"
        },
        array: {
          unit: "éléments",
          verb: "avoir"
        },
        set: {
          unit: "éléments",
          verb: "avoir"
        }
      }, t = {
        regex: "entrée",
        email: "adresse e-mail",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "date et heure ISO",
        date: "date ISO",
        time: "heure ISO",
        duration: "durée ISO",
        ipv4: "adresse IPv4",
        ipv6: "adresse IPv6",
        cidrv4: "plage IPv4",
        cidrv6: "plage IPv6",
        base64: "chaîne encodée en base64",
        base64url: "chaîne encodée en base64url",
        json_string: "chaîne JSON",
        e164: "numéro E.164",
        jwt: "JWT",
        template_literal: "entrée"
      }, n = {
        nan: "NaN",
        number: "nombre",
        array: "tableau"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Entr\xe9e invalide : instanceof ${r.expected} attendu, ${i} re\xe7u`;
              return `Entr\xe9e invalide : ${e} attendu, ${i} re\xe7u`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Entr\xe9e invalide : ${rP(r.values[0])} attendu`;
            return `Option invalide : une valeur parmi ${rs(r.values, "|")} attendue`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Trop grand : ${r.origin ?? "valeur"} doit ${n.verb} ${t}${r.maximum.toString()} ${n.unit ?? "élément(s)"}`;
              return `Trop grand : ${r.origin ?? "valeur"} doit \xeatre ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Trop petit : ${r.origin} doit ${n.verb} ${t}${r.minimum.toString()} ${n.unit}`;
              return `Trop petit : ${r.origin} doit \xeatre ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Cha\xeene invalide : doit commencer par "${r.prefix}"`;
            if ("ends_with" === r.format) return `Cha\xeene invalide : doit se terminer par "${r.suffix}"`;
            if ("includes" === r.format) return `Cha\xeene invalide : doit inclure "${r.includes}"`;
            if ("regex" === r.format) return `Cha\xeene invalide : doit correspondre au mod\xe8le ${r.pattern}`;
            return `${t[r.format] ?? r.format} invalide`;
          case "not_multiple_of":
            return `Nombre invalide : doit \xeatre un multiple de ${r.divisor}`;
          case "unrecognized_keys":
            return `Cl\xe9${r.keys.length > 1 ? "s" : ""} non reconnue${r.keys.length > 1 ? "s" : ""} : ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Cl\xe9 invalide dans ${r.origin}`;
          case "invalid_union":
            return "Entrée invalide";
          case "invalid_element":
            return `Valeur invalide dans ${r.origin}`;
          default:
            return `Entr\xe9e invalide`;
        }
      })
    };
  }, "frCA", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "caractères",
          verb: "avoir"
        },
        file: {
          unit: "octets",
          verb: "avoir"
        },
        array: {
          unit: "éléments",
          verb: "avoir"
        },
        set: {
          unit: "éléments",
          verb: "avoir"
        }
      }, t = {
        regex: "entrée",
        email: "adresse courriel",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "date-heure ISO",
        date: "date ISO",
        time: "heure ISO",
        duration: "durée ISO",
        ipv4: "adresse IPv4",
        ipv6: "adresse IPv6",
        cidrv4: "plage IPv4",
        cidrv6: "plage IPv6",
        base64: "chaîne encodée en base64",
        base64url: "chaîne encodée en base64url",
        json_string: "chaîne JSON",
        e164: "numéro E.164",
        jwt: "JWT",
        template_literal: "entrée"
      }, n = {
        nan: "NaN"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Entr\xe9e invalide : attendu instanceof ${r.expected}, re\xe7u ${i}`;
              return `Entr\xe9e invalide : attendu ${e}, re\xe7u ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Entr\xe9e invalide : attendu ${rP(r.values[0])}`;
            return `Option invalide : attendu l'une des valeurs suivantes ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "≤" : "<", n = e[r.origin] ?? null;
              if (n) return `Trop grand : attendu que ${r.origin ?? "la valeur"} ait ${t}${r.maximum.toString()} ${n.unit}`;
              return `Trop grand : attendu que ${r.origin ?? "la valeur"} soit ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? "≥" : ">", n = e[r.origin] ?? null;
              if (n) return `Trop petit : attendu que ${r.origin} ait ${t}${r.minimum.toString()} ${n.unit}`;
              return `Trop petit : attendu que ${r.origin} soit ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Cha\xeene invalide : doit commencer par "${r.prefix}"`;
            if ("ends_with" === r.format) return `Cha\xeene invalide : doit se terminer par "${r.suffix}"`;
            if ("includes" === r.format) return `Cha\xeene invalide : doit inclure "${r.includes}"`;
            if ("regex" === r.format) return `Cha\xeene invalide : doit correspondre au motif ${r.pattern}`;
            return `${t[r.format] ?? r.format} invalide`;
          case "not_multiple_of":
            return `Nombre invalide : doit \xeatre un multiple de ${r.divisor}`;
          case "unrecognized_keys":
            return `Cl\xe9${r.keys.length > 1 ? "s" : ""} non reconnue${r.keys.length > 1 ? "s" : ""} : ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Cl\xe9 invalide dans ${r.origin}`;
          case "invalid_union":
            return "Entrée invalide";
          case "invalid_element":
            return `Valeur invalide dans ${r.origin}`;
          default:
            return `Entr\xe9e invalide`;
        }
      })
    };
  }, "he", 0, function () {
    let e, t, n, r, i, a, o, s, l;
    return {
      localeError: (e = {
        string: {
          label: "מחרוזת",
          gender: "f"
        },
        number: {
          label: "מספר",
          gender: "m"
        },
        boolean: {
          label: "ערך בוליאני",
          gender: "m"
        },
        bigint: {
          label: "BigInt",
          gender: "m"
        },
        date: {
          label: "תאריך",
          gender: "m"
        },
        array: {
          label: "מערך",
          gender: "m"
        },
        object: {
          label: "אובייקט",
          gender: "m"
        },
        null: {
          label: "ערך ריק (null)",
          gender: "m"
        },
        undefined: {
          label: "ערך לא מוגדר (undefined)",
          gender: "m"
        },
        symbol: {
          label: "סימבול (Symbol)",
          gender: "m"
        },
        function: {
          label: "פונקציה",
          gender: "f"
        },
        map: {
          label: "מפה (Map)",
          gender: "f"
        },
        set: {
          label: "קבוצה (Set)",
          gender: "f"
        },
        file: {
          label: "קובץ",
          gender: "m"
        },
        promise: {
          label: "Promise",
          gender: "m"
        },
        NaN: {
          label: "NaN",
          gender: "m"
        },
        unknown: {
          label: "ערך לא ידוע",
          gender: "m"
        },
        value: {
          label: "ערך",
          gender: "m"
        }
      }, t = {
        string: {
          unit: "תווים",
          shortLabel: "קצר",
          longLabel: "ארוך"
        },
        file: {
          unit: "בייטים",
          shortLabel: "קטן",
          longLabel: "גדול"
        },
        array: {
          unit: "פריטים",
          shortLabel: "קטן",
          longLabel: "גדול"
        },
        set: {
          unit: "פריטים",
          shortLabel: "קטן",
          longLabel: "גדול"
        },
        number: {
          unit: "",
          shortLabel: "קטן",
          longLabel: "גדול"
        }
      }, n = t => t ? e[t] : void 0, r = t => {
        let r = n(t);
        return r ? r.label : t ?? e.unknown.label;
      }, i = e => `ה${r(e)}`, a = e => {
        let t = n(e);
        return "f" === (t?.gender ?? "m") ? "צריכה להיות" : "צריך להיות";
      }, o = e => e ? t[e] ?? null : null, s = {
        regex: {
          label: "קלט",
          gender: "m"
        },
        email: {
          label: "כתובת אימייל",
          gender: "f"
        },
        url: {
          label: "כתובת רשת",
          gender: "f"
        },
        emoji: {
          label: "אימוג'י",
          gender: "m"
        },
        uuid: {
          label: "UUID",
          gender: "m"
        },
        nanoid: {
          label: "nanoid",
          gender: "m"
        },
        guid: {
          label: "GUID",
          gender: "m"
        },
        cuid: {
          label: "cuid",
          gender: "m"
        },
        cuid2: {
          label: "cuid2",
          gender: "m"
        },
        ulid: {
          label: "ULID",
          gender: "m"
        },
        xid: {
          label: "XID",
          gender: "m"
        },
        ksuid: {
          label: "KSUID",
          gender: "m"
        },
        datetime: {
          label: "תאריך וזמן ISO",
          gender: "m"
        },
        date: {
          label: "תאריך ISO",
          gender: "m"
        },
        time: {
          label: "זמן ISO",
          gender: "m"
        },
        duration: {
          label: "משך זמן ISO",
          gender: "m"
        },
        ipv4: {
          label: "כתובת IPv4",
          gender: "f"
        },
        ipv6: {
          label: "כתובת IPv6",
          gender: "f"
        },
        cidrv4: {
          label: "טווח IPv4",
          gender: "m"
        },
        cidrv6: {
          label: "טווח IPv6",
          gender: "m"
        },
        base64: {
          label: "מחרוזת בבסיס 64",
          gender: "f"
        },
        base64url: {
          label: "מחרוזת בבסיס 64 לכתובות רשת",
          gender: "f"
        },
        json_string: {
          label: "מחרוזת JSON",
          gender: "f"
        },
        e164: {
          label: "מספר E.164",
          gender: "m"
        },
        jwt: {
          label: "JWT",
          gender: "m"
        },
        ends_with: {
          label: "קלט",
          gender: "m"
        },
        includes: {
          label: "קלט",
          gender: "m"
        },
        lowercase: {
          label: "קלט",
          gender: "m"
        },
        starts_with: {
          label: "קלט",
          gender: "m"
        },
        uppercase: {
          label: "קלט",
          gender: "m"
        }
      }, l = {
        nan: "NaN"
      }, t => {
        switch (t.code) {
          case "invalid_type":
            {
              let n = t.expected, i = l[n ?? ""] ?? r(n), a = rQ(t.input), o = (l[a] ?? e[a]?.label) ?? a;
              if ((/^[A-Z]/).test(t.expected)) return `קלט לא תקין: צריך להיות instanceof ${t.expected}, התקבל ${o}`;
              return `קלט לא תקין: צריך להיות ${i}, התקבל ${o}`;
            }
          case "invalid_value":
            {
              if (1 === t.values.length) return `ערך לא תקין: הערך חייב להיות ${rP(t.values[0])}`;
              let e = t.values.map(e => rP(e));
              if (2 === t.values.length) return `ערך לא תקין: האפשרויות המתאימות הן ${e[0]} או ${e[1]}`;
              let n = e[e.length - 1], r = e.slice(0, -1).join(", ");
              return `ערך לא תקין: האפשרויות המתאימות הן ${r} או ${n}`;
            }
          case "too_big":
            {
              let e = o(t.origin), n = i(t.origin ?? "value");
              if ("string" === t.origin) return `${e?.longLabel ?? "ארוך"} מדי: ${n} צריכה להכיל ${t.maximum.toString()} ${e?.unit ?? ""} ${t.inclusive ? "או פחות" : "לכל היותר"}`.trim();
              if ("number" === t.origin) {
                let e = t.inclusive ? `קטן או שווה ל-${t.maximum}` : `קטן מ-${t.maximum}`;
                return `גדול מדי: ${n} צריך להיות ${e}`;
              }
              if ("array" === t.origin || "set" === t.origin) {
                let r = "set" === t.origin ? "צריכה" : "צריך", i = t.inclusive ? `${t.maximum} ${e?.unit ?? ""} או פחות` : `פחות מ-${t.maximum} ${e?.unit ?? ""}`;
                return `גדול מדי: ${n} ${r} להכיל ${i}`.trim();
              }
              let r = t.inclusive ? "<=" : "<", s = a(t.origin ?? "value");
              if (e?.unit) return `${e.longLabel} מדי: ${n} ${s} ${r}${t.maximum.toString()} ${e.unit}`;
              return `${e?.longLabel ?? "גדול"} מדי: ${n} ${s} ${r}${t.maximum.toString()}`;
            }
          case "too_small":
            {
              let e = o(t.origin), n = i(t.origin ?? "value");
              if ("string" === t.origin) return `${e?.shortLabel ?? "קצר"} מדי: ${n} צריכה להכיל ${t.minimum.toString()} ${e?.unit ?? ""} ${t.inclusive ? "או יותר" : "לפחות"}`.trim();
              if ("number" === t.origin) {
                let e = t.inclusive ? `גדול או שווה ל-${t.minimum}` : `גדול מ-${t.minimum}`;
                return `קטן מדי: ${n} צריך להיות ${e}`;
              }
              if ("array" === t.origin || "set" === t.origin) {
                let r = "set" === t.origin ? "צריכה" : "צריך";
                if (1 === t.minimum && t.inclusive) {
                  let e = (t.origin, "לפחות פריט אחד");
                  return `קטן מדי: ${n} ${r} להכיל ${e}`;
                }
                let i = t.inclusive ? `${t.minimum} ${e?.unit ?? ""} או יותר` : `יותר מ-${t.minimum} ${e?.unit ?? ""}`;
                return `קטן מדי: ${n} ${r} להכיל ${i}`.trim();
              }
              let r = t.inclusive ? ">=" : ">", s = a(t.origin ?? "value");
              if (e?.unit) return `${e.shortLabel} מדי: ${n} ${s} ${r}${t.minimum.toString()} ${e.unit}`;
              return `${e?.shortLabel ?? "קטן"} מדי: ${n} ${s} ${r}${t.minimum.toString()}`;
            }
          case "invalid_format":
            {
              if ("starts_with" === t.format) return `המחרוזת חייבת להתחיל ב "${t.prefix}"`;
              if ("ends_with" === t.format) return `המחרוזת חייבת להסתיים ב "${t.suffix}"`;
              if ("includes" === t.format) return `המחרוזת חייבת לכלול "${t.includes}"`;
              if ("regex" === t.format) return `המחרוזת חייבת להתאים לתבנית ${t.pattern}`;
              let e = s[t.format], n = e?.label ?? t.format, r = e?.gender ?? "m";
              return `${n} לא ${"f" === r ? "תקינה" : "תקין"}`;
            }
          case "not_multiple_of":
            return `מספר לא תקין: חייב להיות מכפלה של ${t.divisor}`;
          case "unrecognized_keys":
            return `מפתח${t.keys.length > 1 ? "ות" : ""} לא מזוה${t.keys.length > 1 ? "ים" : "ה"}: ${rs(t.keys, ", ")}`;
          case "invalid_key":
            return `שדה לא תקין באובייקט`;
          case "invalid_union":
            return "קלט לא תקין";
          case "invalid_element":
            {
              let e = i(t.origin ?? "array");
              return `ערך לא תקין ב${e}`;
            }
          default:
            return `קלט לא תקין`;
        }
      })
    };
  }, "hu", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "karakter",
          verb: "legyen"
        },
        file: {
          unit: "byte",
          verb: "legyen"
        },
        array: {
          unit: "elem",
          verb: "legyen"
        },
        set: {
          unit: "elem",
          verb: "legyen"
        }
      }, t = {
        regex: "bemenet",
        email: "email cím",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO időbélyeg",
        date: "ISO dátum",
        time: "ISO idő",
        duration: "ISO időintervallum",
        ipv4: "IPv4 cím",
        ipv6: "IPv6 cím",
        cidrv4: "IPv4 tartomány",
        cidrv6: "IPv6 tartomány",
        base64: "base64-kódolt string",
        base64url: "base64url-kódolt string",
        json_string: "JSON string",
        e164: "E.164 szám",
        jwt: "JWT",
        template_literal: "bemenet"
      }, n = {
        nan: "NaN",
        number: "szám",
        array: "tömb"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `\xc9rv\xe9nytelen bemenet: a v\xe1rt \xe9rt\xe9k instanceof ${r.expected}, a kapott \xe9rt\xe9k ${i}`;
              return `\xc9rv\xe9nytelen bemenet: a v\xe1rt \xe9rt\xe9k ${e}, a kapott \xe9rt\xe9k ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `\xc9rv\xe9nytelen bemenet: a v\xe1rt \xe9rt\xe9k ${rP(r.values[0])}`;
            return `\xc9rv\xe9nytelen opci\xf3: valamelyik \xe9rt\xe9k v\xe1rt ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `T\xfal nagy: ${r.origin ?? "érték"} m\xe9rete t\xfal nagy ${t}${r.maximum.toString()} ${n.unit ?? "elem"}`;
              return `T\xfal nagy: a bemeneti \xe9rt\xe9k ${r.origin ?? "érték"} t\xfal nagy: ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `T\xfal kicsi: a bemeneti \xe9rt\xe9k ${r.origin} m\xe9rete t\xfal kicsi ${t}${r.minimum.toString()} ${n.unit}`;
              return `T\xfal kicsi: a bemeneti \xe9rt\xe9k ${r.origin} t\xfal kicsi ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `\xc9rv\xe9nytelen string: "${r.prefix}" \xe9rt\xe9kkel kell kezdődnie`;
            if ("ends_with" === r.format) return `\xc9rv\xe9nytelen string: "${r.suffix}" \xe9rt\xe9kkel kell v\xe9gződnie`;
            if ("includes" === r.format) return `\xc9rv\xe9nytelen string: "${r.includes}" \xe9rt\xe9ket kell tartalmaznia`;
            if ("regex" === r.format) return `\xc9rv\xe9nytelen string: ${r.pattern} mint\xe1nak kell megfelelnie`;
            return `\xc9rv\xe9nytelen ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `\xc9rv\xe9nytelen sz\xe1m: ${r.divisor} t\xf6bbsz\xf6r\xf6s\xe9nek kell lennie`;
          case "unrecognized_keys":
            return `Ismeretlen kulcs${r.keys.length > 1 ? "s" : ""}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `\xc9rv\xe9nytelen kulcs ${r.origin}`;
          case "invalid_union":
            return "Érvénytelen bemenet";
          case "invalid_element":
            return `\xc9rv\xe9nytelen \xe9rt\xe9k: ${r.origin}`;
          default:
            return `\xc9rv\xe9nytelen bemenet`;
        }
      })
    };
  }, "hy", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: {
            one: "նշան",
            many: "նշաններ"
          },
          verb: "ունենալ"
        },
        file: {
          unit: {
            one: "բայթ",
            many: "բայթեր"
          },
          verb: "ունենալ"
        },
        array: {
          unit: {
            one: "տարր",
            many: "տարրեր"
          },
          verb: "ունենալ"
        },
        set: {
          unit: {
            one: "տարր",
            many: "տարրեր"
          },
          verb: "ունենալ"
        }
      }, t = {
        regex: "մուտք",
        email: "էլ. հասցե",
        url: "URL",
        emoji: "էմոջի",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO ամսաթիվ և ժամ",
        date: "ISO ամսաթիվ",
        time: "ISO ժամ",
        duration: "ISO տևողություն",
        ipv4: "IPv4 հասցե",
        ipv6: "IPv6 հասցե",
        cidrv4: "IPv4 միջակայք",
        cidrv6: "IPv6 միջակայք",
        base64: "base64 ձևաչափով տող",
        base64url: "base64url ձևաչափով տող",
        json_string: "JSON տող",
        e164: "E.164 համար",
        jwt: "JWT",
        template_literal: "մուտք"
      }, n = {
        nan: "NaN",
        number: "թիվ",
        array: "զանգված"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Սխալ մուտքագրում․ սպասվում էր instanceof ${r.expected}, ստացվել է ${i}`;
              return `Սխալ մուտքագրում․ սպասվում էր ${e}, ստացվել է ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Սխալ մուտքագրում․ սպասվում էր ${rP(r.values[1])}`;
            return `Սխալ տարբերակ․ սպասվում էր հետևյալներից մեկը՝ ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) {
                let e = sf(Number(r.maximum), n.unit.one, n.unit.many);
                return `Չափազանց մեծ արժեք․ սպասվում է, որ ${sm(r.origin ?? "արժեք")} կունենա ${t}${r.maximum.toString()} ${e}`;
              }
              return `Չափազանց մեծ արժեք․ սպասվում է, որ ${sm(r.origin ?? "արժեք")} լինի ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) {
                let e = sf(Number(r.minimum), n.unit.one, n.unit.many);
                return `Չափազանց փոքր արժեք․ սպասվում է, որ ${sm(r.origin)} կունենա ${t}${r.minimum.toString()} ${e}`;
              }
              return `Չափազանց փոքր արժեք․ սպասվում է, որ ${sm(r.origin)} լինի ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Սխալ տող․ պետք է սկսվի "${r.prefix}"-ով`;
            if ("ends_with" === r.format) return `Սխալ տող․ պետք է ավարտվի "${r.suffix}"-ով`;
            if ("includes" === r.format) return `Սխալ տող․ պետք է պարունակի "${r.includes}"`;
            if ("regex" === r.format) return `Սխալ տող․ պետք է համապատասխանի ${r.pattern} ձևաչափին`;
            return `Սխալ ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Սխալ թիվ․ պետք է բազմապատիկ լինի ${r.divisor}-ի`;
          case "unrecognized_keys":
            return `Չճանաչված բանալի${r.keys.length > 1 ? "ներ" : ""}. ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Սխալ բանալի ${sm(r.origin)}-ում`;
          case "invalid_union":
            return "Սխալ մուտքագրում";
          case "invalid_element":
            return `Սխալ արժեք ${sm(r.origin)}-ում`;
          default:
            return `Սխալ մուտքագրում`;
        }
      })
    };
  }, "id", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "karakter",
          verb: "memiliki"
        },
        file: {
          unit: "byte",
          verb: "memiliki"
        },
        array: {
          unit: "item",
          verb: "memiliki"
        },
        set: {
          unit: "item",
          verb: "memiliki"
        }
      }, t = {
        regex: "input",
        email: "alamat email",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "tanggal dan waktu format ISO",
        date: "tanggal format ISO",
        time: "jam format ISO",
        duration: "durasi format ISO",
        ipv4: "alamat IPv4",
        ipv6: "alamat IPv6",
        cidrv4: "rentang alamat IPv4",
        cidrv6: "rentang alamat IPv6",
        base64: "string dengan enkode base64",
        base64url: "string dengan enkode base64url",
        json_string: "string JSON",
        e164: "angka E.164",
        jwt: "JWT",
        template_literal: "input"
      }, n = {
        nan: "NaN"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Input tidak valid: diharapkan instanceof ${r.expected}, diterima ${i}`;
              return `Input tidak valid: diharapkan ${e}, diterima ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Input tidak valid: diharapkan ${rP(r.values[0])}`;
            return `Pilihan tidak valid: diharapkan salah satu dari ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Terlalu besar: diharapkan ${r.origin ?? "value"} memiliki ${t}${r.maximum.toString()} ${n.unit ?? "elemen"}`;
              return `Terlalu besar: diharapkan ${r.origin ?? "value"} menjadi ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Terlalu kecil: diharapkan ${r.origin} memiliki ${t}${r.minimum.toString()} ${n.unit}`;
              return `Terlalu kecil: diharapkan ${r.origin} menjadi ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `String tidak valid: harus dimulai dengan "${r.prefix}"`;
            if ("ends_with" === r.format) return `String tidak valid: harus berakhir dengan "${r.suffix}"`;
            if ("includes" === r.format) return `String tidak valid: harus menyertakan "${r.includes}"`;
            if ("regex" === r.format) return `String tidak valid: harus sesuai pola ${r.pattern}`;
            return `${t[r.format] ?? r.format} tidak valid`;
          case "not_multiple_of":
            return `Angka tidak valid: harus kelipatan dari ${r.divisor}`;
          case "unrecognized_keys":
            return `Kunci tidak dikenali ${r.keys.length > 1 ? "s" : ""}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Kunci tidak valid di ${r.origin}`;
          case "invalid_union":
          default:
            return "Input tidak valid";
          case "invalid_element":
            return `Nilai tidak valid di ${r.origin}`;
        }
      })
    };
  }, "is", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "stafi",
          verb: "að hafa"
        },
        file: {
          unit: "bæti",
          verb: "að hafa"
        },
        array: {
          unit: "hluti",
          verb: "að hafa"
        },
        set: {
          unit: "hluti",
          verb: "að hafa"
        }
      }, t = {
        regex: "gildi",
        email: "netfang",
        url: "vefslóð",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO dagsetning og tími",
        date: "ISO dagsetning",
        time: "ISO tími",
        duration: "ISO tímalengd",
        ipv4: "IPv4 address",
        ipv6: "IPv6 address",
        cidrv4: "IPv4 range",
        cidrv6: "IPv6 range",
        base64: "base64-encoded strengur",
        base64url: "base64url-encoded strengur",
        json_string: "JSON strengur",
        e164: "E.164 tölugildi",
        jwt: "JWT",
        template_literal: "gildi"
      }, n = {
        nan: "NaN",
        number: "númer",
        array: "fylki"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Rangt gildi: \xde\xfa sl\xf3st inn ${i} \xfear sem \xe1 a\xf0 vera instanceof ${r.expected}`;
              return `Rangt gildi: \xde\xfa sl\xf3st inn ${i} \xfear sem \xe1 a\xf0 vera ${e}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Rangt gildi: gert r\xe1\xf0 fyrir ${rP(r.values[0])}`;
            return `\xd3gilt val: m\xe1 vera eitt af eftirfarandi ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Of st\xf3rt: gert er r\xe1\xf0 fyrir a\xf0 ${r.origin ?? "gildi"} hafi ${t}${r.maximum.toString()} ${n.unit ?? "hluti"}`;
              return `Of st\xf3rt: gert er r\xe1\xf0 fyrir a\xf0 ${r.origin ?? "gildi"} s\xe9 ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Of l\xedti\xf0: gert er r\xe1\xf0 fyrir a\xf0 ${r.origin} hafi ${t}${r.minimum.toString()} ${n.unit}`;
              return `Of l\xedti\xf0: gert er r\xe1\xf0 fyrir a\xf0 ${r.origin} s\xe9 ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `\xd3gildur strengur: ver\xf0ur a\xf0 byrja \xe1 "${r.prefix}"`;
            if ("ends_with" === r.format) return `\xd3gildur strengur: ver\xf0ur a\xf0 enda \xe1 "${r.suffix}"`;
            if ("includes" === r.format) return `\xd3gildur strengur: ver\xf0ur a\xf0 innihalda "${r.includes}"`;
            if ("regex" === r.format) return `\xd3gildur strengur: ver\xf0ur a\xf0 fylgja mynstri ${r.pattern}`;
            return `Rangt ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `R\xf6ng tala: ver\xf0ur a\xf0 vera margfeldi af ${r.divisor}`;
          case "unrecognized_keys":
            return `\xd3\xfeekkt ${r.keys.length > 1 ? "ir lyklar" : "ur lykill"}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Rangur lykill \xed ${r.origin}`;
          case "invalid_union":
          default:
            return "Rangt gildi";
          case "invalid_element":
            return `Rangt gildi \xed ${r.origin}`;
        }
      })
    };
  }, "it", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "caratteri",
          verb: "avere"
        },
        file: {
          unit: "byte",
          verb: "avere"
        },
        array: {
          unit: "elementi",
          verb: "avere"
        },
        set: {
          unit: "elementi",
          verb: "avere"
        }
      }, t = {
        regex: "input",
        email: "indirizzo email",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "data e ora ISO",
        date: "data ISO",
        time: "ora ISO",
        duration: "durata ISO",
        ipv4: "indirizzo IPv4",
        ipv6: "indirizzo IPv6",
        cidrv4: "intervallo IPv4",
        cidrv6: "intervallo IPv6",
        base64: "stringa codificata in base64",
        base64url: "URL codificata in base64",
        json_string: "stringa JSON",
        e164: "numero E.164",
        jwt: "JWT",
        template_literal: "input"
      }, n = {
        nan: "NaN",
        number: "numero",
        array: "vettore"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Input non valido: atteso instanceof ${r.expected}, ricevuto ${i}`;
              return `Input non valido: atteso ${e}, ricevuto ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Input non valido: atteso ${rP(r.values[0])}`;
            return `Opzione non valida: atteso uno tra ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Troppo grande: ${r.origin ?? "valore"} deve avere ${t}${r.maximum.toString()} ${n.unit ?? "elementi"}`;
              return `Troppo grande: ${r.origin ?? "valore"} deve essere ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Troppo piccolo: ${r.origin} deve avere ${t}${r.minimum.toString()} ${n.unit}`;
              return `Troppo piccolo: ${r.origin} deve essere ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Stringa non valida: deve iniziare con "${r.prefix}"`;
            if ("ends_with" === r.format) return `Stringa non valida: deve terminare con "${r.suffix}"`;
            if ("includes" === r.format) return `Stringa non valida: deve includere "${r.includes}"`;
            if ("regex" === r.format) return `Stringa non valida: deve corrispondere al pattern ${r.pattern}`;
            return `Invalid ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Numero non valido: deve essere un multiplo di ${r.divisor}`;
          case "unrecognized_keys":
            return `Chiav${r.keys.length > 1 ? "i" : "e"} non riconosciut${r.keys.length > 1 ? "e" : "a"}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Chiave non valida in ${r.origin}`;
          case "invalid_union":
          default:
            return "Input non valido";
          case "invalid_element":
            return `Valore non valido in ${r.origin}`;
        }
      })
    };
  }, "ja", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "文字",
          verb: "である"
        },
        file: {
          unit: "バイト",
          verb: "である"
        },
        array: {
          unit: "要素",
          verb: "である"
        },
        set: {
          unit: "要素",
          verb: "である"
        }
      }, t = {
        regex: "入力値",
        email: "メールアドレス",
        url: "URL",
        emoji: "絵文字",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO日時",
        date: "ISO日付",
        time: "ISO時刻",
        duration: "ISO期間",
        ipv4: "IPv4アドレス",
        ipv6: "IPv6アドレス",
        cidrv4: "IPv4範囲",
        cidrv6: "IPv6範囲",
        base64: "base64エンコード文字列",
        base64url: "base64urlエンコード文字列",
        json_string: "JSON文字列",
        e164: "E.164番号",
        jwt: "JWT",
        template_literal: "入力値"
      }, n = {
        nan: "NaN",
        number: "数値",
        array: "配列"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `無効な入力: instanceof ${r.expected}が期待されましたが、${i}が入力されました`;
              return `無効な入力: ${e}が期待されましたが、${i}が入力されました`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `無効な入力: ${rP(r.values[0])}が期待されました`;
            return `無効な選択: ${rs(r.values, "、")}のいずれかである必要があります`;
          case "too_big":
            {
              let t = r.inclusive ? "以下である" : "より小さい", n = e[r.origin] ?? null;
              if (n) return `大きすぎる値: ${r.origin ?? "値"}は${r.maximum.toString()}${n.unit ?? "要素"}${t}必要があります`;
              return `大きすぎる値: ${r.origin ?? "値"}は${r.maximum.toString()}${t}必要があります`;
            }
          case "too_small":
            {
              let t = r.inclusive ? "以上である" : "より大きい", n = e[r.origin] ?? null;
              if (n) return `小さすぎる値: ${r.origin}は${r.minimum.toString()}${n.unit}${t}必要があります`;
              return `小さすぎる値: ${r.origin}は${r.minimum.toString()}${t}必要があります`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `無効な文字列: "${r.prefix}"で始まる必要があります`;
            if ("ends_with" === r.format) return `無効な文字列: "${r.suffix}"で終わる必要があります`;
            if ("includes" === r.format) return `無効な文字列: "${r.includes}"を含む必要があります`;
            if ("regex" === r.format) return `無効な文字列: パターン${r.pattern}に一致する必要があります`;
            return `無効な${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `無効な数値: ${r.divisor}の倍数である必要があります`;
          case "unrecognized_keys":
            return `認識されていないキー${r.keys.length > 1 ? "群" : ""}: ${rs(r.keys, "、")}`;
          case "invalid_key":
            return `${r.origin}内の無効なキー`;
          case "invalid_union":
            return "無効な入力";
          case "invalid_element":
            return `${r.origin}内の無効な値`;
          default:
            return `無効な入力`;
        }
      })
    };
  }, "ka", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "სიმბოლო",
          verb: "უნდა შეიცავდეს"
        },
        file: {
          unit: "ბაიტი",
          verb: "უნდა შეიცავდეს"
        },
        array: {
          unit: "ელემენტი",
          verb: "უნდა შეიცავდეს"
        },
        set: {
          unit: "ელემენტი",
          verb: "უნდა შეიცავდეს"
        }
      }, t = {
        regex: "შეყვანა",
        email: "ელ-ფოსტის მისამართი",
        url: "URL",
        emoji: "ემოჯი",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "თარიღი-დრო",
        date: "თარიღი",
        time: "დრო",
        duration: "ხანგრძლივობა",
        ipv4: "IPv4 მისამართი",
        ipv6: "IPv6 მისამართი",
        cidrv4: "IPv4 დიაპაზონი",
        cidrv6: "IPv6 დიაპაზონი",
        base64: "base64-კოდირებული სტრინგი",
        base64url: "base64url-კოდირებული სტრინგი",
        json_string: "JSON სტრინგი",
        e164: "E.164 ნომერი",
        jwt: "JWT",
        template_literal: "შეყვანა"
      }, n = {
        nan: "NaN",
        number: "რიცხვი",
        string: "სტრინგი",
        boolean: "ბულეანი",
        function: "ფუნქცია",
        array: "მასივი"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `არასწორი შეყვანა: მოსალოდნელი instanceof ${r.expected}, მიღებული ${i}`;
              return `არასწორი შეყვანა: მოსალოდნელი ${e}, მიღებული ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `არასწორი შეყვანა: მოსალოდნელი ${rP(r.values[0])}`;
            return `არასწორი ვარიანტი: მოსალოდნელია ერთ-ერთი ${rs(r.values, "|")}-დან`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `ზედმეტად დიდი: მოსალოდნელი ${r.origin ?? "მნიშვნელობა"} ${n.verb} ${t}${r.maximum.toString()} ${n.unit}`;
              return `ზედმეტად დიდი: მოსალოდნელი ${r.origin ?? "მნიშვნელობა"} იყოს ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `ზედმეტად პატარა: მოსალოდნელი ${r.origin} ${n.verb} ${t}${r.minimum.toString()} ${n.unit}`;
              return `ზედმეტად პატარა: მოსალოდნელი ${r.origin} იყოს ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `არასწორი სტრინგი: უნდა იწყებოდეს "${r.prefix}"-ით`;
            if ("ends_with" === r.format) return `არასწორი სტრინგი: უნდა მთავრდებოდეს "${r.suffix}"-ით`;
            if ("includes" === r.format) return `არასწორი სტრინგი: უნდა შეიცავდეს "${r.includes}"-ს`;
            if ("regex" === r.format) return `არასწორი სტრინგი: უნდა შეესაბამებოდეს შაბლონს ${r.pattern}`;
            return `არასწორი ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `არასწორი რიცხვი: უნდა იყოს ${r.divisor}-ის ჯერადი`;
          case "unrecognized_keys":
            return `უცნობი გასაღებ${r.keys.length > 1 ? "ები" : "ი"}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `არასწორი გასაღები ${r.origin}-ში`;
          case "invalid_union":
            return "არასწორი შეყვანა";
          case "invalid_element":
            return `არასწორი მნიშვნელობა ${r.origin}-ში`;
          default:
            return `არასწორი შეყვანა`;
        }
      })
    };
  }, "kh", 0, function () {
    return sp();
  }, "km", 0, sp, "ko", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "문자",
          verb: "to have"
        },
        file: {
          unit: "바이트",
          verb: "to have"
        },
        array: {
          unit: "개",
          verb: "to have"
        },
        set: {
          unit: "개",
          verb: "to have"
        }
      }, t = {
        regex: "입력",
        email: "이메일 주소",
        url: "URL",
        emoji: "이모지",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO 날짜시간",
        date: "ISO 날짜",
        time: "ISO 시간",
        duration: "ISO 기간",
        ipv4: "IPv4 주소",
        ipv6: "IPv6 주소",
        cidrv4: "IPv4 범위",
        cidrv6: "IPv6 범위",
        base64: "base64 인코딩 문자열",
        base64url: "base64url 인코딩 문자열",
        json_string: "JSON 문자열",
        e164: "E.164 번호",
        jwt: "JWT",
        template_literal: "입력"
      }, n = {
        nan: "NaN"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `잘못된 입력: 예상 타입은 instanceof ${r.expected}, 받은 타입은 ${i}입니다`;
              return `잘못된 입력: 예상 타입은 ${e}, 받은 타입은 ${i}입니다`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `잘못된 입력: 값은 ${rP(r.values[0])} 이어야 합니다`;
            return `잘못된 옵션: ${rs(r.values, "또는 ")} 중 하나여야 합니다`;
          case "too_big":
            {
              let t = r.inclusive ? "이하" : "미만", n = "미만" === t ? "이어야 합니다" : "여야 합니다", i = e[r.origin] ?? null, a = i?.unit ?? "요소";
              if (i) return `${r.origin ?? "값"}이 너무 큽니다: ${r.maximum.toString()}${a} ${t}${n}`;
              return `${r.origin ?? "값"}이 너무 큽니다: ${r.maximum.toString()} ${t}${n}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? "이상" : "초과", n = "이상" === t ? "이어야 합니다" : "여야 합니다", i = e[r.origin] ?? null, a = i?.unit ?? "요소";
              if (i) return `${r.origin ?? "값"}이 너무 작습니다: ${r.minimum.toString()}${a} ${t}${n}`;
              return `${r.origin ?? "값"}이 너무 작습니다: ${r.minimum.toString()} ${t}${n}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `잘못된 문자열: "${r.prefix}"(으)로 시작해야 합니다`;
            if ("ends_with" === r.format) return `잘못된 문자열: "${r.suffix}"(으)로 끝나야 합니다`;
            if ("includes" === r.format) return `잘못된 문자열: "${r.includes}"을(를) 포함해야 합니다`;
            if ("regex" === r.format) return `잘못된 문자열: 정규식 ${r.pattern} 패턴과 일치해야 합니다`;
            return `잘못된 ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `잘못된 숫자: ${r.divisor}의 배수여야 합니다`;
          case "unrecognized_keys":
            return `인식할 수 없는 키: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `잘못된 키: ${r.origin}`;
          case "invalid_union":
          default:
            return `잘못된 입력`;
          case "invalid_element":
            return `잘못된 값: ${r.origin}`;
        }
      })
    };
  }, "lt", 0, function () {
    return {
      localeError: (() => {
        let e = {
          string: {
            unit: {
              one: "simbolis",
              few: "simboliai",
              many: "simbolių"
            },
            verb: {
              smaller: {
                inclusive: "turi būti ne ilgesnė kaip",
                notInclusive: "turi būti trumpesnė kaip"
              },
              bigger: {
                inclusive: "turi būti ne trumpesnė kaip",
                notInclusive: "turi būti ilgesnė kaip"
              }
            }
          },
          file: {
            unit: {
              one: "baitas",
              few: "baitai",
              many: "baitų"
            },
            verb: {
              smaller: {
                inclusive: "turi būti ne didesnis kaip",
                notInclusive: "turi būti mažesnis kaip"
              },
              bigger: {
                inclusive: "turi būti ne mažesnis kaip",
                notInclusive: "turi būti didesnis kaip"
              }
            }
          },
          array: {
            unit: {
              one: "elementą",
              few: "elementus",
              many: "elementų"
            },
            verb: {
              smaller: {
                inclusive: "turi turėti ne daugiau kaip",
                notInclusive: "turi turėti mažiau kaip"
              },
              bigger: {
                inclusive: "turi turėti ne mažiau kaip",
                notInclusive: "turi turėti daugiau kaip"
              }
            }
          },
          set: {
            unit: {
              one: "elementą",
              few: "elementus",
              many: "elementų"
            },
            verb: {
              smaller: {
                inclusive: "turi turėti ne daugiau kaip",
                notInclusive: "turi turėti mažiau kaip"
              },
              bigger: {
                inclusive: "turi turėti ne mažiau kaip",
                notInclusive: "turi turėti daugiau kaip"
              }
            }
          }
        };
        function t(t, n, r, i) {
          let a = e[t] ?? null;
          return null === a ? a : {
            unit: a.unit[n],
            verb: a.verb[i][r ? "inclusive" : "notInclusive"]
          };
        }
        let n = {
          regex: "įvestis",
          email: "el. pašto adresas",
          url: "URL",
          emoji: "jaustukas",
          uuid: "UUID",
          uuidv4: "UUIDv4",
          uuidv6: "UUIDv6",
          nanoid: "nanoid",
          guid: "GUID",
          cuid: "cuid",
          cuid2: "cuid2",
          ulid: "ULID",
          xid: "XID",
          ksuid: "KSUID",
          datetime: "ISO data ir laikas",
          date: "ISO data",
          time: "ISO laikas",
          duration: "ISO trukmė",
          ipv4: "IPv4 adresas",
          ipv6: "IPv6 adresas",
          cidrv4: "IPv4 tinklo prefiksas (CIDR)",
          cidrv6: "IPv6 tinklo prefiksas (CIDR)",
          base64: "base64 užkoduota eilutė",
          base64url: "base64url užkoduota eilutė",
          json_string: "JSON eilutė",
          e164: "E.164 numeris",
          jwt: "JWT",
          template_literal: "įvestis"
        }, r = {
          nan: "NaN",
          number: "skaičius",
          bigint: "sveikasis skaičius",
          string: "eilutė",
          boolean: "loginė reikšmė",
          undefined: "neapibrėžta reikšmė",
          function: "funkcija",
          symbol: "simbolis",
          array: "masyvas",
          object: "objektas",
          null: "nulinė reikšmė"
        };
        return e => {
          switch (e.code) {
            case "invalid_type":
              {
                let t = r[e.expected] ?? e.expected, n = rQ(e.input), i = r[n] ?? n;
                if ((/^[A-Z]/).test(e.expected)) return `Gautas tipas ${i}, o tikėtasi - instanceof ${e.expected}`;
                return `Gautas tipas ${i}, o tikėtasi - ${t}`;
              }
            case "invalid_value":
              if (1 === e.values.length) return `Privalo būti ${rP(e.values[0])}`;
              return `Privalo būti vienas iš ${rs(e.values, "|")} pasirinkimų`;
            case "too_big":
              {
                let n = r[e.origin] ?? e.origin, i = t(e.origin, sh(Number(e.maximum)), e.inclusive ?? !1, "smaller");
                if (i?.verb) return `${sv((n ?? e.origin) ?? "reikšmė")} ${i.verb} ${e.maximum.toString()} ${i.unit ?? "elementų"}`;
                let a = e.inclusive ? "ne didesnis kaip" : "mažesnis kaip";
                return `${sv((n ?? e.origin) ?? "reikšmė")} turi būti ${a} ${e.maximum.toString()} ${i?.unit}`;
              }
            case "too_small":
              {
                let n = r[e.origin] ?? e.origin, i = t(e.origin, sh(Number(e.minimum)), e.inclusive ?? !1, "bigger");
                if (i?.verb) return `${sv((n ?? e.origin) ?? "reikšmė")} ${i.verb} ${e.minimum.toString()} ${i.unit ?? "elementų"}`;
                let a = e.inclusive ? "ne mažesnis kaip" : "didesnis kaip";
                return `${sv((n ?? e.origin) ?? "reikšmė")} turi būti ${a} ${e.minimum.toString()} ${i?.unit}`;
              }
            case "invalid_format":
              if ("starts_with" === e.format) return `Eilutė privalo prasidėti "${e.prefix}"`;
              if ("ends_with" === e.format) return `Eilutė privalo pasibaigti "${e.suffix}"`;
              if ("includes" === e.format) return `Eilutė privalo įtraukti "${e.includes}"`;
              if ("regex" === e.format) return `Eilutė privalo atitikti ${e.pattern}`;
              return `Neteisingas ${n[e.format] ?? e.format}`;
            case "not_multiple_of":
              return `Skaičius privalo būti ${e.divisor} kartotinis.`;
            case "unrecognized_keys":
              return `Neatpažint${e.keys.length > 1 ? "i" : "as"} rakt${e.keys.length > 1 ? "ai" : "as"}: ${rs(e.keys, ", ")}`;
            case "invalid_key":
              return "Rastas klaidingas raktas";
            case "invalid_union":
            default:
              return "Klaidinga įvestis";
            case "invalid_element":
              {
                let t = r[e.origin] ?? e.origin;
                return `${sv((t ?? e.origin) ?? "reikšmė")} turi klaidingą įvestį`;
              }
          }
        };
      })()
    };
  }, "mk", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "знаци",
          verb: "да имаат"
        },
        file: {
          unit: "бајти",
          verb: "да имаат"
        },
        array: {
          unit: "ставки",
          verb: "да имаат"
        },
        set: {
          unit: "ставки",
          verb: "да имаат"
        }
      }, t = {
        regex: "внес",
        email: "адреса на е-пошта",
        url: "URL",
        emoji: "емоџи",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO датум и време",
        date: "ISO датум",
        time: "ISO време",
        duration: "ISO времетраење",
        ipv4: "IPv4 адреса",
        ipv6: "IPv6 адреса",
        cidrv4: "IPv4 опсег",
        cidrv6: "IPv6 опсег",
        base64: "base64-енкодирана низа",
        base64url: "base64url-енкодирана низа",
        json_string: "JSON низа",
        e164: "E.164 број",
        jwt: "JWT",
        template_literal: "внес"
      }, n = {
        nan: "NaN",
        number: "број",
        array: "низа"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Грешен внес: се очекува instanceof ${r.expected}, примено ${i}`;
              return `Грешен внес: се очекува ${e}, примено ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Invalid input: expected ${rP(r.values[0])}`;
            return `Грешана опција: се очекува една ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Премногу голем: се очекува ${r.origin ?? "вредноста"} да има ${t}${r.maximum.toString()} ${n.unit ?? "елементи"}`;
              return `Премногу голем: се очекува ${r.origin ?? "вредноста"} да биде ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Премногу мал: се очекува ${r.origin} да има ${t}${r.minimum.toString()} ${n.unit}`;
              return `Премногу мал: се очекува ${r.origin} да биде ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Неважечка низа: мора да започнува со "${r.prefix}"`;
            if ("ends_with" === r.format) return `Неважечка низа: мора да завршува со "${r.suffix}"`;
            if ("includes" === r.format) return `Неважечка низа: мора да вклучува "${r.includes}"`;
            if ("regex" === r.format) return `Неважечка низа: мора да одгоара на патернот ${r.pattern}`;
            return `Invalid ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Грешен број: мора да биде делив со ${r.divisor}`;
          case "unrecognized_keys":
            return `${r.keys.length > 1 ? "Непрепознаени клучеви" : "Непрепознаен клуч"}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Грешен клуч во ${r.origin}`;
          case "invalid_union":
            return "Грешен внес";
          case "invalid_element":
            return `Грешна вредност во ${r.origin}`;
          default:
            return `Грешен внес`;
        }
      })
    };
  }, "ms", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "aksara",
          verb: "mempunyai"
        },
        file: {
          unit: "bait",
          verb: "mempunyai"
        },
        array: {
          unit: "elemen",
          verb: "mempunyai"
        },
        set: {
          unit: "elemen",
          verb: "mempunyai"
        }
      }, t = {
        regex: "input",
        email: "alamat e-mel",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "tarikh masa ISO",
        date: "tarikh ISO",
        time: "masa ISO",
        duration: "tempoh ISO",
        ipv4: "alamat IPv4",
        ipv6: "alamat IPv6",
        cidrv4: "julat IPv4",
        cidrv6: "julat IPv6",
        base64: "string dikodkan base64",
        base64url: "string dikodkan base64url",
        json_string: "string JSON",
        e164: "nombor E.164",
        jwt: "JWT",
        template_literal: "input"
      }, n = {
        nan: "NaN",
        number: "nombor"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Input tidak sah: dijangka instanceof ${r.expected}, diterima ${i}`;
              return `Input tidak sah: dijangka ${e}, diterima ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Input tidak sah: dijangka ${rP(r.values[0])}`;
            return `Pilihan tidak sah: dijangka salah satu daripada ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Terlalu besar: dijangka ${r.origin ?? "nilai"} ${n.verb} ${t}${r.maximum.toString()} ${n.unit ?? "elemen"}`;
              return `Terlalu besar: dijangka ${r.origin ?? "nilai"} adalah ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Terlalu kecil: dijangka ${r.origin} ${n.verb} ${t}${r.minimum.toString()} ${n.unit}`;
              return `Terlalu kecil: dijangka ${r.origin} adalah ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `String tidak sah: mesti bermula dengan "${r.prefix}"`;
            if ("ends_with" === r.format) return `String tidak sah: mesti berakhir dengan "${r.suffix}"`;
            if ("includes" === r.format) return `String tidak sah: mesti mengandungi "${r.includes}"`;
            if ("regex" === r.format) return `String tidak sah: mesti sepadan dengan corak ${r.pattern}`;
            return `${t[r.format] ?? r.format} tidak sah`;
          case "not_multiple_of":
            return `Nombor tidak sah: perlu gandaan ${r.divisor}`;
          case "unrecognized_keys":
            return `Kunci tidak dikenali: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Kunci tidak sah dalam ${r.origin}`;
          case "invalid_union":
          default:
            return "Input tidak sah";
          case "invalid_element":
            return `Nilai tidak sah dalam ${r.origin}`;
        }
      })
    };
  }, "nl", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "tekens",
          verb: "heeft"
        },
        file: {
          unit: "bytes",
          verb: "heeft"
        },
        array: {
          unit: "elementen",
          verb: "heeft"
        },
        set: {
          unit: "elementen",
          verb: "heeft"
        }
      }, t = {
        regex: "invoer",
        email: "emailadres",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO datum en tijd",
        date: "ISO datum",
        time: "ISO tijd",
        duration: "ISO duur",
        ipv4: "IPv4-adres",
        ipv6: "IPv6-adres",
        cidrv4: "IPv4-bereik",
        cidrv6: "IPv6-bereik",
        base64: "base64-gecodeerde tekst",
        base64url: "base64 URL-gecodeerde tekst",
        json_string: "JSON string",
        e164: "E.164-nummer",
        jwt: "JWT",
        template_literal: "invoer"
      }, n = {
        nan: "NaN",
        number: "getal"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Ongeldige invoer: verwacht instanceof ${r.expected}, ontving ${i}`;
              return `Ongeldige invoer: verwacht ${e}, ontving ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Ongeldige invoer: verwacht ${rP(r.values[0])}`;
            return `Ongeldige optie: verwacht \xe9\xe9n van ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null, i = "date" === r.origin ? "laat" : "string" === r.origin ? "lang" : "groot";
              if (n) return `Te ${i}: verwacht dat ${r.origin ?? "waarde"} ${t}${r.maximum.toString()} ${n.unit ?? "elementen"} ${n.verb}`;
              return `Te ${i}: verwacht dat ${r.origin ?? "waarde"} ${t}${r.maximum.toString()} is`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null, i = "date" === r.origin ? "vroeg" : "string" === r.origin ? "kort" : "klein";
              if (n) return `Te ${i}: verwacht dat ${r.origin} ${t}${r.minimum.toString()} ${n.unit} ${n.verb}`;
              return `Te ${i}: verwacht dat ${r.origin} ${t}${r.minimum.toString()} is`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Ongeldige tekst: moet met "${r.prefix}" beginnen`;
            if ("ends_with" === r.format) return `Ongeldige tekst: moet op "${r.suffix}" eindigen`;
            if ("includes" === r.format) return `Ongeldige tekst: moet "${r.includes}" bevatten`;
            if ("regex" === r.format) return `Ongeldige tekst: moet overeenkomen met patroon ${r.pattern}`;
            return `Ongeldig: ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Ongeldig getal: moet een veelvoud van ${r.divisor} zijn`;
          case "unrecognized_keys":
            return `Onbekende key${r.keys.length > 1 ? "s" : ""}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Ongeldige key in ${r.origin}`;
          case "invalid_union":
          default:
            return "Ongeldige invoer";
          case "invalid_element":
            return `Ongeldige waarde in ${r.origin}`;
        }
      })
    };
  }, "no", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "tegn",
          verb: "å ha"
        },
        file: {
          unit: "bytes",
          verb: "å ha"
        },
        array: {
          unit: "elementer",
          verb: "å inneholde"
        },
        set: {
          unit: "elementer",
          verb: "å inneholde"
        }
      }, t = {
        regex: "input",
        email: "e-postadresse",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO dato- og klokkeslett",
        date: "ISO-dato",
        time: "ISO-klokkeslett",
        duration: "ISO-varighet",
        ipv4: "IPv4-område",
        ipv6: "IPv6-område",
        cidrv4: "IPv4-spekter",
        cidrv6: "IPv6-spekter",
        base64: "base64-enkodet streng",
        base64url: "base64url-enkodet streng",
        json_string: "JSON-streng",
        e164: "E.164-nummer",
        jwt: "JWT",
        template_literal: "input"
      }, n = {
        nan: "NaN",
        number: "tall",
        array: "liste"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Ugyldig input: forventet instanceof ${r.expected}, fikk ${i}`;
              return `Ugyldig input: forventet ${e}, fikk ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Ugyldig verdi: forventet ${rP(r.values[0])}`;
            return `Ugyldig valg: forventet en av ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `For stor(t): forventet ${r.origin ?? "value"} til \xe5 ha ${t}${r.maximum.toString()} ${n.unit ?? "elementer"}`;
              return `For stor(t): forventet ${r.origin ?? "value"} til \xe5 ha ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `For lite(n): forventet ${r.origin} til \xe5 ha ${t}${r.minimum.toString()} ${n.unit}`;
              return `For lite(n): forventet ${r.origin} til \xe5 ha ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Ugyldig streng: m\xe5 starte med "${r.prefix}"`;
            if ("ends_with" === r.format) return `Ugyldig streng: m\xe5 ende med "${r.suffix}"`;
            if ("includes" === r.format) return `Ugyldig streng: m\xe5 inneholde "${r.includes}"`;
            if ("regex" === r.format) return `Ugyldig streng: m\xe5 matche m\xf8nsteret ${r.pattern}`;
            return `Ugyldig ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Ugyldig tall: m\xe5 v\xe6re et multiplum av ${r.divisor}`;
          case "unrecognized_keys":
            return `${r.keys.length > 1 ? "Ukjente nøkler" : "Ukjent nøkkel"}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Ugyldig n\xf8kkel i ${r.origin}`;
          case "invalid_union":
          default:
            return "Ugyldig input";
          case "invalid_element":
            return `Ugyldig verdi i ${r.origin}`;
        }
      })
    };
  }, "ota", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "harf",
          verb: "olmalıdır"
        },
        file: {
          unit: "bayt",
          verb: "olmalıdır"
        },
        array: {
          unit: "unsur",
          verb: "olmalıdır"
        },
        set: {
          unit: "unsur",
          verb: "olmalıdır"
        }
      }, t = {
        regex: "giren",
        email: "epostagâh",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO hengâmı",
        date: "ISO tarihi",
        time: "ISO zamanı",
        duration: "ISO müddeti",
        ipv4: "IPv4 nişânı",
        ipv6: "IPv6 nişânı",
        cidrv4: "IPv4 menzili",
        cidrv6: "IPv6 menzili",
        base64: "base64-şifreli metin",
        base64url: "base64url-şifreli metin",
        json_string: "JSON metin",
        e164: "E.164 sayısı",
        jwt: "JWT",
        template_literal: "giren"
      }, n = {
        nan: "NaN",
        number: "numara",
        array: "saf",
        null: "gayb"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `F\xe2sit giren: umulan instanceof ${r.expected}, alınan ${i}`;
              return `F\xe2sit giren: umulan ${e}, alınan ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `F\xe2sit giren: umulan ${rP(r.values[0])}`;
            return `F\xe2sit tercih: m\xfbteberler ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Fazla b\xfcy\xfck: ${r.origin ?? "value"}, ${t}${r.maximum.toString()} ${n.unit ?? "elements"} sahip olmalıydı.`;
              return `Fazla b\xfcy\xfck: ${r.origin ?? "value"}, ${t}${r.maximum.toString()} olmalıydı.`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Fazla k\xfc\xe7\xfck: ${r.origin}, ${t}${r.minimum.toString()} ${n.unit} sahip olmalıydı.`;
              return `Fazla k\xfc\xe7\xfck: ${r.origin}, ${t}${r.minimum.toString()} olmalıydı.`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `F\xe2sit metin: "${r.prefix}" ile başlamalı.`;
            if ("ends_with" === r.format) return `F\xe2sit metin: "${r.suffix}" ile bitmeli.`;
            if ("includes" === r.format) return `F\xe2sit metin: "${r.includes}" ihtiv\xe2 etmeli.`;
            if ("regex" === r.format) return `F\xe2sit metin: ${r.pattern} nakşına uymalı.`;
            return `F\xe2sit ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `F\xe2sit sayı: ${r.divisor} katı olmalıydı.`;
          case "unrecognized_keys":
            return `Tanınmayan anahtar ${r.keys.length > 1 ? "s" : ""}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `${r.origin} i\xe7in tanınmayan anahtar var.`;
          case "invalid_union":
            return "Giren tanınamadı.";
          case "invalid_element":
            return `${r.origin} i\xe7in tanınmayan kıymet var.`;
          default:
            return `Kıymet tanınamadı.`;
        }
      })
    };
  }, "pl", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "znaków",
          verb: "mieć"
        },
        file: {
          unit: "bajtów",
          verb: "mieć"
        },
        array: {
          unit: "elementów",
          verb: "mieć"
        },
        set: {
          unit: "elementów",
          verb: "mieć"
        }
      }, t = {
        regex: "wyrażenie",
        email: "adres email",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "data i godzina w formacie ISO",
        date: "data w formacie ISO",
        time: "godzina w formacie ISO",
        duration: "czas trwania ISO",
        ipv4: "adres IPv4",
        ipv6: "adres IPv6",
        cidrv4: "zakres IPv4",
        cidrv6: "zakres IPv6",
        base64: "ciąg znaków zakodowany w formacie base64",
        base64url: "ciąg znaków zakodowany w formacie base64url",
        json_string: "ciąg znaków w formacie JSON",
        e164: "liczba E.164",
        jwt: "JWT",
        template_literal: "wejście"
      }, n = {
        nan: "NaN",
        number: "liczba",
        array: "tablica"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Nieprawidłowe dane wejściowe: oczekiwano instanceof ${r.expected}, otrzymano ${i}`;
              return `Nieprawidłowe dane wejściowe: oczekiwano ${e}, otrzymano ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Nieprawidłowe dane wejściowe: oczekiwano ${rP(r.values[0])}`;
            return `Nieprawidłowa opcja: oczekiwano jednej z wartości ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Za duża wartość: oczekiwano, że ${r.origin ?? "wartość"} będzie mieć ${t}${r.maximum.toString()} ${n.unit ?? "elementów"}`;
              return `Zbyt duż(y/a/e): oczekiwano, że ${r.origin ?? "wartość"} będzie wynosić ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Za mała wartość: oczekiwano, że ${r.origin ?? "wartość"} będzie mieć ${t}${r.minimum.toString()} ${n.unit ?? "elementów"}`;
              return `Zbyt mał(y/a/e): oczekiwano, że ${r.origin ?? "wartość"} będzie wynosić ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Nieprawidłowy ciąg znak\xf3w: musi zaczynać się od "${r.prefix}"`;
            if ("ends_with" === r.format) return `Nieprawidłowy ciąg znak\xf3w: musi kończyć się na "${r.suffix}"`;
            if ("includes" === r.format) return `Nieprawidłowy ciąg znak\xf3w: musi zawierać "${r.includes}"`;
            if ("regex" === r.format) return `Nieprawidłowy ciąg znak\xf3w: musi odpowiadać wzorcowi ${r.pattern}`;
            return `Nieprawidłow(y/a/e) ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Nieprawidłowa liczba: musi być wielokrotnością ${r.divisor}`;
          case "unrecognized_keys":
            return `Nierozpoznane klucze${r.keys.length > 1 ? "s" : ""}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Nieprawidłowy klucz w ${r.origin}`;
          case "invalid_union":
            return "Nieprawidłowe dane wejściowe";
          case "invalid_element":
            return `Nieprawidłowa wartość w ${r.origin}`;
          default:
            return `Nieprawidłowe dane wejściowe`;
        }
      })
    };
  }, "ps", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "توکي",
          verb: "ولري"
        },
        file: {
          unit: "بایټس",
          verb: "ولري"
        },
        array: {
          unit: "توکي",
          verb: "ولري"
        },
        set: {
          unit: "توکي",
          verb: "ولري"
        }
      }, t = {
        regex: "ورودي",
        email: "بریښنالیک",
        url: "یو آر ال",
        emoji: "ایموجي",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "نیټه او وخت",
        date: "نېټه",
        time: "وخت",
        duration: "موده",
        ipv4: "د IPv4 پته",
        ipv6: "د IPv6 پته",
        cidrv4: "د IPv4 ساحه",
        cidrv6: "د IPv6 ساحه",
        base64: "base64-encoded متن",
        base64url: "base64url-encoded متن",
        json_string: "JSON متن",
        e164: "د E.164 شمېره",
        jwt: "JWT",
        template_literal: "ورودي"
      }, n = {
        nan: "NaN",
        number: "عدد",
        array: "ارې"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `ناسم ورودي: باید instanceof ${r.expected} وای, مګر ${i} ترلاسه شو`;
              return `ناسم ورودي: باید ${e} وای, مګر ${i} ترلاسه شو`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `ناسم ورودي: باید ${rP(r.values[0])} وای`;
            return `ناسم انتخاب: باید یو له ${rs(r.values, "|")} څخه وای`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `ډیر لوی: ${r.origin ?? "ارزښت"} باید ${t}${r.maximum.toString()} ${n.unit ?? "عنصرونه"} ولري`;
              return `ډیر لوی: ${r.origin ?? "ارزښت"} باید ${t}${r.maximum.toString()} وي`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `ډیر کوچنی: ${r.origin} باید ${t}${r.minimum.toString()} ${n.unit} ولري`;
              return `ډیر کوچنی: ${r.origin} باید ${t}${r.minimum.toString()} وي`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `ناسم متن: باید د "${r.prefix}" سره پیل شي`;
            if ("ends_with" === r.format) return `ناسم متن: باید د "${r.suffix}" سره پای ته ورسيږي`;
            if ("includes" === r.format) return `ناسم متن: باید "${r.includes}" ولري`;
            if ("regex" === r.format) return `ناسم متن: باید د ${r.pattern} سره مطابقت ولري`;
            return `${t[r.format] ?? r.format} ناسم دی`;
          case "not_multiple_of":
            return `ناسم عدد: باید د ${r.divisor} مضرب وي`;
          case "unrecognized_keys":
            return `ناسم ${r.keys.length > 1 ? "کلیډونه" : "کلیډ"}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `ناسم کلیډ په ${r.origin} کې`;
          case "invalid_union":
          default:
            return `ناسمه ورودي`;
          case "invalid_element":
            return `ناسم عنصر په ${r.origin} کې`;
        }
      })
    };
  }, "pt", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "caracteres",
          verb: "ter"
        },
        file: {
          unit: "bytes",
          verb: "ter"
        },
        array: {
          unit: "itens",
          verb: "ter"
        },
        set: {
          unit: "itens",
          verb: "ter"
        }
      }, t = {
        regex: "padrão",
        email: "endereço de e-mail",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "data e hora ISO",
        date: "data ISO",
        time: "hora ISO",
        duration: "duração ISO",
        ipv4: "endereço IPv4",
        ipv6: "endereço IPv6",
        cidrv4: "faixa de IPv4",
        cidrv6: "faixa de IPv6",
        base64: "texto codificado em base64",
        base64url: "URL codificada em base64",
        json_string: "texto JSON",
        e164: "número E.164",
        jwt: "JWT",
        template_literal: "entrada"
      }, n = {
        nan: "NaN",
        number: "número",
        null: "nulo"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Tipo inv\xe1lido: esperado instanceof ${r.expected}, recebido ${i}`;
              return `Tipo inv\xe1lido: esperado ${e}, recebido ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Entrada inv\xe1lida: esperado ${rP(r.values[0])}`;
            return `Op\xe7\xe3o inv\xe1lida: esperada uma das ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Muito grande: esperado que ${r.origin ?? "valor"} tivesse ${t}${r.maximum.toString()} ${n.unit ?? "elementos"}`;
              return `Muito grande: esperado que ${r.origin ?? "valor"} fosse ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Muito pequeno: esperado que ${r.origin} tivesse ${t}${r.minimum.toString()} ${n.unit}`;
              return `Muito pequeno: esperado que ${r.origin} fosse ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Texto inv\xe1lido: deve come\xe7ar com "${r.prefix}"`;
            if ("ends_with" === r.format) return `Texto inv\xe1lido: deve terminar com "${r.suffix}"`;
            if ("includes" === r.format) return `Texto inv\xe1lido: deve incluir "${r.includes}"`;
            if ("regex" === r.format) return `Texto inv\xe1lido: deve corresponder ao padr\xe3o ${r.pattern}`;
            return `${t[r.format] ?? r.format} inv\xe1lido`;
          case "not_multiple_of":
            return `N\xfamero inv\xe1lido: deve ser m\xfaltiplo de ${r.divisor}`;
          case "unrecognized_keys":
            return `Chave${r.keys.length > 1 ? "s" : ""} desconhecida${r.keys.length > 1 ? "s" : ""}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Chave inv\xe1lida em ${r.origin}`;
          case "invalid_union":
            return "Entrada inválida";
          case "invalid_element":
            return `Valor inv\xe1lido em ${r.origin}`;
          default:
            return `Campo inv\xe1lido`;
        }
      })
    };
  }, "ru", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: {
            one: "символ",
            few: "символа",
            many: "символов"
          },
          verb: "иметь"
        },
        file: {
          unit: {
            one: "байт",
            few: "байта",
            many: "байт"
          },
          verb: "иметь"
        },
        array: {
          unit: {
            one: "элемент",
            few: "элемента",
            many: "элементов"
          },
          verb: "иметь"
        },
        set: {
          unit: {
            one: "элемент",
            few: "элемента",
            many: "элементов"
          },
          verb: "иметь"
        }
      }, t = {
        regex: "ввод",
        email: "email адрес",
        url: "URL",
        emoji: "эмодзи",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO дата и время",
        date: "ISO дата",
        time: "ISO время",
        duration: "ISO длительность",
        ipv4: "IPv4 адрес",
        ipv6: "IPv6 адрес",
        cidrv4: "IPv4 диапазон",
        cidrv6: "IPv6 диапазон",
        base64: "строка в формате base64",
        base64url: "строка в формате base64url",
        json_string: "JSON строка",
        e164: "номер E.164",
        jwt: "JWT",
        template_literal: "ввод"
      }, n = {
        nan: "NaN",
        number: "число",
        array: "массив"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Неверный ввод: ожидалось instanceof ${r.expected}, получено ${i}`;
              return `Неверный ввод: ожидалось ${e}, получено ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Неверный ввод: ожидалось ${rP(r.values[0])}`;
            return `Неверный вариант: ожидалось одно из ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) {
                let e = sg(Number(r.maximum), n.unit.one, n.unit.few, n.unit.many);
                return `Слишком большое значение: ожидалось, что ${r.origin ?? "значение"} будет иметь ${t}${r.maximum.toString()} ${e}`;
              }
              return `Слишком большое значение: ожидалось, что ${r.origin ?? "значение"} будет ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) {
                let e = sg(Number(r.minimum), n.unit.one, n.unit.few, n.unit.many);
                return `Слишком маленькое значение: ожидалось, что ${r.origin} будет иметь ${t}${r.minimum.toString()} ${e}`;
              }
              return `Слишком маленькое значение: ожидалось, что ${r.origin} будет ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Неверная строка: должна начинаться с "${r.prefix}"`;
            if ("ends_with" === r.format) return `Неверная строка: должна заканчиваться на "${r.suffix}"`;
            if ("includes" === r.format) return `Неверная строка: должна содержать "${r.includes}"`;
            if ("regex" === r.format) return `Неверная строка: должна соответствовать шаблону ${r.pattern}`;
            return `Неверный ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Неверное число: должно быть кратным ${r.divisor}`;
          case "unrecognized_keys":
            return `Нераспознанн${r.keys.length > 1 ? "ые" : "ый"} ключ${r.keys.length > 1 ? "и" : ""}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Неверный ключ в ${r.origin}`;
          case "invalid_union":
            return "Неверные входные данные";
          case "invalid_element":
            return `Неверное значение в ${r.origin}`;
          default:
            return `Неверные входные данные`;
        }
      })
    };
  }, "sl", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "znakov",
          verb: "imeti"
        },
        file: {
          unit: "bajtov",
          verb: "imeti"
        },
        array: {
          unit: "elementov",
          verb: "imeti"
        },
        set: {
          unit: "elementov",
          verb: "imeti"
        }
      }, t = {
        regex: "vnos",
        email: "e-poštni naslov",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO datum in čas",
        date: "ISO datum",
        time: "ISO čas",
        duration: "ISO trajanje",
        ipv4: "IPv4 naslov",
        ipv6: "IPv6 naslov",
        cidrv4: "obseg IPv4",
        cidrv6: "obseg IPv6",
        base64: "base64 kodiran niz",
        base64url: "base64url kodiran niz",
        json_string: "JSON niz",
        e164: "E.164 številka",
        jwt: "JWT",
        template_literal: "vnos"
      }, n = {
        nan: "NaN",
        number: "število",
        array: "tabela"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Neveljaven vnos: pričakovano instanceof ${r.expected}, prejeto ${i}`;
              return `Neveljaven vnos: pričakovano ${e}, prejeto ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Neveljaven vnos: pričakovano ${rP(r.values[0])}`;
            return `Neveljavna možnost: pričakovano eno izmed ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Preveliko: pričakovano, da bo ${r.origin ?? "vrednost"} imelo ${t}${r.maximum.toString()} ${n.unit ?? "elementov"}`;
              return `Preveliko: pričakovano, da bo ${r.origin ?? "vrednost"} ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Premajhno: pričakovano, da bo ${r.origin} imelo ${t}${r.minimum.toString()} ${n.unit}`;
              return `Premajhno: pričakovano, da bo ${r.origin} ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Neveljaven niz: mora se začeti z "${r.prefix}"`;
            if ("ends_with" === r.format) return `Neveljaven niz: mora se končati z "${r.suffix}"`;
            if ("includes" === r.format) return `Neveljaven niz: mora vsebovati "${r.includes}"`;
            if ("regex" === r.format) return `Neveljaven niz: mora ustrezati vzorcu ${r.pattern}`;
            return `Neveljaven ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Neveljavno število: mora biti večkratnik ${r.divisor}`;
          case "unrecognized_keys":
            return `Neprepoznan${r.keys.length > 1 ? "i ključi" : " ključ"}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Neveljaven ključ v ${r.origin}`;
          case "invalid_union":
          default:
            return "Neveljaven vnos";
          case "invalid_element":
            return `Neveljavna vrednost v ${r.origin}`;
        }
      })
    };
  }, "sv", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "tecken",
          verb: "att ha"
        },
        file: {
          unit: "bytes",
          verb: "att ha"
        },
        array: {
          unit: "objekt",
          verb: "att innehålla"
        },
        set: {
          unit: "objekt",
          verb: "att innehålla"
        }
      }, t = {
        regex: "reguljärt uttryck",
        email: "e-postadress",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO-datum och tid",
        date: "ISO-datum",
        time: "ISO-tid",
        duration: "ISO-varaktighet",
        ipv4: "IPv4-intervall",
        ipv6: "IPv6-intervall",
        cidrv4: "IPv4-spektrum",
        cidrv6: "IPv6-spektrum",
        base64: "base64-kodad sträng",
        base64url: "base64url-kodad sträng",
        json_string: "JSON-sträng",
        e164: "E.164-nummer",
        jwt: "JWT",
        template_literal: "mall-literal"
      }, n = {
        nan: "NaN",
        number: "antal",
        array: "lista"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Ogiltig inmatning: f\xf6rv\xe4ntat instanceof ${r.expected}, fick ${i}`;
              return `Ogiltig inmatning: f\xf6rv\xe4ntat ${e}, fick ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Ogiltig inmatning: f\xf6rv\xe4ntat ${rP(r.values[0])}`;
            return `Ogiltigt val: f\xf6rv\xe4ntade en av ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `F\xf6r stor(t): f\xf6rv\xe4ntade ${r.origin ?? "värdet"} att ha ${t}${r.maximum.toString()} ${n.unit ?? "element"}`;
              return `F\xf6r stor(t): f\xf6rv\xe4ntat ${r.origin ?? "värdet"} att ha ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `F\xf6r lite(t): f\xf6rv\xe4ntade ${r.origin ?? "värdet"} att ha ${t}${r.minimum.toString()} ${n.unit}`;
              return `F\xf6r lite(t): f\xf6rv\xe4ntade ${r.origin ?? "värdet"} att ha ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Ogiltig str\xe4ng: m\xe5ste b\xf6rja med "${r.prefix}"`;
            if ("ends_with" === r.format) return `Ogiltig str\xe4ng: m\xe5ste sluta med "${r.suffix}"`;
            if ("includes" === r.format) return `Ogiltig str\xe4ng: m\xe5ste inneh\xe5lla "${r.includes}"`;
            if ("regex" === r.format) return `Ogiltig str\xe4ng: m\xe5ste matcha m\xf6nstret "${r.pattern}"`;
            return `Ogiltig(t) ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Ogiltigt tal: m\xe5ste vara en multipel av ${r.divisor}`;
          case "unrecognized_keys":
            return `${r.keys.length > 1 ? "Okända nycklar" : "Okänd nyckel"}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Ogiltig nyckel i ${r.origin ?? "värdet"}`;
          case "invalid_union":
          default:
            return "Ogiltig input";
          case "invalid_element":
            return `Ogiltigt v\xe4rde i ${r.origin ?? "värdet"}`;
        }
      })
    };
  }, "ta", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "எழுத்துக்கள்",
          verb: "கொண்டிருக்க வேண்டும்"
        },
        file: {
          unit: "பைட்டுகள்",
          verb: "கொண்டிருக்க வேண்டும்"
        },
        array: {
          unit: "உறுப்புகள்",
          verb: "கொண்டிருக்க வேண்டும்"
        },
        set: {
          unit: "உறுப்புகள்",
          verb: "கொண்டிருக்க வேண்டும்"
        }
      }, t = {
        regex: "உள்ளீடு",
        email: "மின்னஞ்சல் முகவரி",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO தேதி நேரம்",
        date: "ISO தேதி",
        time: "ISO நேரம்",
        duration: "ISO கால அளவு",
        ipv4: "IPv4 முகவரி",
        ipv6: "IPv6 முகவரி",
        cidrv4: "IPv4 வரம்பு",
        cidrv6: "IPv6 வரம்பு",
        base64: "base64-encoded சரம்",
        base64url: "base64url-encoded சரம்",
        json_string: "JSON சரம்",
        e164: "E.164 எண்",
        jwt: "JWT",
        template_literal: "input"
      }, n = {
        nan: "NaN",
        number: "எண்",
        array: "அணி",
        null: "வெறுமை"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `தவறான உள்ளீடு: எதிர்பார்க்கப்பட்டது instanceof ${r.expected}, பெறப்பட்டது ${i}`;
              return `தவறான உள்ளீடு: எதிர்பார்க்கப்பட்டது ${e}, பெறப்பட்டது ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `தவறான உள்ளீடு: எதிர்பார்க்கப்பட்டது ${rP(r.values[0])}`;
            return `தவறான விருப்பம்: எதிர்பார்க்கப்பட்டது ${rs(r.values, "|")} இல் ஒன்று`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `மிக பெரியது: எதிர்பார்க்கப்பட்டது ${r.origin ?? "மதிப்பு"} ${t}${r.maximum.toString()} ${n.unit ?? "உறுப்புகள்"} ஆக இருக்க வேண்டும்`;
              return `மிக பெரியது: எதிர்பார்க்கப்பட்டது ${r.origin ?? "மதிப்பு"} ${t}${r.maximum.toString()} ஆக இருக்க வேண்டும்`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `மிகச் சிறியது: எதிர்பார்க்கப்பட்டது ${r.origin} ${t}${r.minimum.toString()} ${n.unit} ஆக இருக்க வேண்டும்`;
              return `மிகச் சிறியது: எதிர்பார்க்கப்பட்டது ${r.origin} ${t}${r.minimum.toString()} ஆக இருக்க வேண்டும்`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `தவறான சரம்: "${r.prefix}" இல் தொடங்க வேண்டும்`;
            if ("ends_with" === r.format) return `தவறான சரம்: "${r.suffix}" இல் முடிவடைய வேண்டும்`;
            if ("includes" === r.format) return `தவறான சரம்: "${r.includes}" ஐ உள்ளடக்க வேண்டும்`;
            if ("regex" === r.format) return `தவறான சரம்: ${r.pattern} முறைபாட்டுடன் பொருந்த வேண்டும்`;
            return `தவறான ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `தவறான எண்: ${r.divisor} இன் பலமாக இருக்க வேண்டும்`;
          case "unrecognized_keys":
            return `அடையாளம் தெரியாத விசை${r.keys.length > 1 ? "கள்" : ""}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `${r.origin} இல் தவறான விசை`;
          case "invalid_union":
            return "தவறான உள்ளீடு";
          case "invalid_element":
            return `${r.origin} இல் தவறான மதிப்பு`;
          default:
            return `தவறான உள்ளீடு`;
        }
      })
    };
  }, "th", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "ตัวอักษร",
          verb: "ควรมี"
        },
        file: {
          unit: "ไบต์",
          verb: "ควรมี"
        },
        array: {
          unit: "รายการ",
          verb: "ควรมี"
        },
        set: {
          unit: "รายการ",
          verb: "ควรมี"
        }
      }, t = {
        regex: "ข้อมูลที่ป้อน",
        email: "ที่อยู่อีเมล",
        url: "URL",
        emoji: "อิโมจิ",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "วันที่เวลาแบบ ISO",
        date: "วันที่แบบ ISO",
        time: "เวลาแบบ ISO",
        duration: "ช่วงเวลาแบบ ISO",
        ipv4: "ที่อยู่ IPv4",
        ipv6: "ที่อยู่ IPv6",
        cidrv4: "ช่วง IP แบบ IPv4",
        cidrv6: "ช่วง IP แบบ IPv6",
        base64: "ข้อความแบบ Base64",
        base64url: "ข้อความแบบ Base64 สำหรับ URL",
        json_string: "ข้อความแบบ JSON",
        e164: "เบอร์โทรศัพท์ระหว่างประเทศ (E.164)",
        jwt: "โทเคน JWT",
        template_literal: "ข้อมูลที่ป้อน"
      }, n = {
        nan: "NaN",
        number: "ตัวเลข",
        array: "อาร์เรย์ (Array)",
        null: "ไม่มีค่า (null)"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `ประเภทข้อมูลไม่ถูกต้อง: ควรเป็น instanceof ${r.expected} แต่ได้รับ ${i}`;
              return `ประเภทข้อมูลไม่ถูกต้อง: ควรเป็น ${e} แต่ได้รับ ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `ค่าไม่ถูกต้อง: ควรเป็น ${rP(r.values[0])}`;
            return `ตัวเลือกไม่ถูกต้อง: ควรเป็นหนึ่งใน ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "ไม่เกิน" : "น้อยกว่า", n = e[r.origin] ?? null;
              if (n) return `เกินกำหนด: ${r.origin ?? "ค่า"} ควรมี${t} ${r.maximum.toString()} ${n.unit ?? "รายการ"}`;
              return `เกินกำหนด: ${r.origin ?? "ค่า"} ควรมี${t} ${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? "อย่างน้อย" : "มากกว่า", n = e[r.origin] ?? null;
              if (n) return `น้อยกว่ากำหนด: ${r.origin} ควรมี${t} ${r.minimum.toString()} ${n.unit}`;
              return `น้อยกว่ากำหนด: ${r.origin} ควรมี${t} ${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `รูปแบบไม่ถูกต้อง: ข้อความต้องขึ้นต้นด้วย "${r.prefix}"`;
            if ("ends_with" === r.format) return `รูปแบบไม่ถูกต้อง: ข้อความต้องลงท้ายด้วย "${r.suffix}"`;
            if ("includes" === r.format) return `รูปแบบไม่ถูกต้อง: ข้อความต้องมี "${r.includes}" อยู่ในข้อความ`;
            if ("regex" === r.format) return `รูปแบบไม่ถูกต้อง: ต้องตรงกับรูปแบบที่กำหนด ${r.pattern}`;
            return `รูปแบบไม่ถูกต้อง: ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `ตัวเลขไม่ถูกต้อง: ต้องเป็นจำนวนที่หารด้วย ${r.divisor} ได้ลงตัว`;
          case "unrecognized_keys":
            return `พบคีย์ที่ไม่รู้จัก: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `คีย์ไม่ถูกต้องใน ${r.origin}`;
          case "invalid_union":
            return "ข้อมูลไม่ถูกต้อง: ไม่ตรงกับรูปแบบยูเนียนที่กำหนดไว้";
          case "invalid_element":
            return `ข้อมูลไม่ถูกต้องใน ${r.origin}`;
          default:
            return `ข้อมูลไม่ถูกต้อง`;
        }
      })
    };
  }, "tr", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "karakter",
          verb: "olmalı"
        },
        file: {
          unit: "bayt",
          verb: "olmalı"
        },
        array: {
          unit: "öğe",
          verb: "olmalı"
        },
        set: {
          unit: "öğe",
          verb: "olmalı"
        }
      }, t = {
        regex: "girdi",
        email: "e-posta adresi",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO tarih ve saat",
        date: "ISO tarih",
        time: "ISO saat",
        duration: "ISO süre",
        ipv4: "IPv4 adresi",
        ipv6: "IPv6 adresi",
        cidrv4: "IPv4 aralığı",
        cidrv6: "IPv6 aralığı",
        base64: "base64 ile şifrelenmiş metin",
        base64url: "base64url ile şifrelenmiş metin",
        json_string: "JSON dizesi",
        e164: "E.164 sayısı",
        jwt: "JWT",
        template_literal: "Şablon dizesi"
      }, n = {
        nan: "NaN"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Ge\xe7ersiz değer: beklenen instanceof ${r.expected}, alınan ${i}`;
              return `Ge\xe7ersiz değer: beklenen ${e}, alınan ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Ge\xe7ersiz değer: beklenen ${rP(r.values[0])}`;
            return `Ge\xe7ersiz se\xe7enek: aşağıdakilerden biri olmalı: ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `\xc7ok b\xfcy\xfck: beklenen ${r.origin ?? "değer"} ${t}${r.maximum.toString()} ${n.unit ?? "öğe"}`;
              return `\xc7ok b\xfcy\xfck: beklenen ${r.origin ?? "değer"} ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `\xc7ok k\xfc\xe7\xfck: beklenen ${r.origin} ${t}${r.minimum.toString()} ${n.unit}`;
              return `\xc7ok k\xfc\xe7\xfck: beklenen ${r.origin} ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Ge\xe7ersiz metin: "${r.prefix}" ile başlamalı`;
            if ("ends_with" === r.format) return `Ge\xe7ersiz metin: "${r.suffix}" ile bitmeli`;
            if ("includes" === r.format) return `Ge\xe7ersiz metin: "${r.includes}" i\xe7ermeli`;
            if ("regex" === r.format) return `Ge\xe7ersiz metin: ${r.pattern} desenine uymalı`;
            return `Ge\xe7ersiz ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Ge\xe7ersiz sayı: ${r.divisor} ile tam b\xf6l\xfcnebilmeli`;
          case "unrecognized_keys":
            return `Tanınmayan anahtar${r.keys.length > 1 ? "lar" : ""}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `${r.origin} i\xe7inde ge\xe7ersiz anahtar`;
          case "invalid_union":
            return "Geçersiz değer";
          case "invalid_element":
            return `${r.origin} i\xe7inde ge\xe7ersiz değer`;
          default:
            return `Ge\xe7ersiz değer`;
        }
      })
    };
  }, "ua", 0, function () {
    return sx();
  }, "uk", 0, sx, "ur", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "حروف",
          verb: "ہونا"
        },
        file: {
          unit: "بائٹس",
          verb: "ہونا"
        },
        array: {
          unit: "آئٹمز",
          verb: "ہونا"
        },
        set: {
          unit: "آئٹمز",
          verb: "ہونا"
        }
      }, t = {
        regex: "ان پٹ",
        email: "ای میل ایڈریس",
        url: "یو آر ایل",
        emoji: "ایموجی",
        uuid: "یو یو آئی ڈی",
        uuidv4: "یو یو آئی ڈی وی 4",
        uuidv6: "یو یو آئی ڈی وی 6",
        nanoid: "نینو آئی ڈی",
        guid: "جی یو آئی ڈی",
        cuid: "سی یو آئی ڈی",
        cuid2: "سی یو آئی ڈی 2",
        ulid: "یو ایل آئی ڈی",
        xid: "ایکس آئی ڈی",
        ksuid: "کے ایس یو آئی ڈی",
        datetime: "آئی ایس او ڈیٹ ٹائم",
        date: "آئی ایس او تاریخ",
        time: "آئی ایس او وقت",
        duration: "آئی ایس او مدت",
        ipv4: "آئی پی وی 4 ایڈریس",
        ipv6: "آئی پی وی 6 ایڈریس",
        cidrv4: "آئی پی وی 4 رینج",
        cidrv6: "آئی پی وی 6 رینج",
        base64: "بیس 64 ان کوڈڈ سٹرنگ",
        base64url: "بیس 64 یو آر ایل ان کوڈڈ سٹرنگ",
        json_string: "جے ایس او این سٹرنگ",
        e164: "ای 164 نمبر",
        jwt: "جے ڈبلیو ٹی",
        template_literal: "ان پٹ"
      }, n = {
        nan: "NaN",
        number: "نمبر",
        array: "آرے",
        null: "نل"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `غلط ان پٹ: instanceof ${r.expected} متوقع تھا، ${i} موصول ہوا`;
              return `غلط ان پٹ: ${e} متوقع تھا، ${i} موصول ہوا`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `غلط ان پٹ: ${rP(r.values[0])} متوقع تھا`;
            return `غلط آپشن: ${rs(r.values, "|")} میں سے ایک متوقع تھا`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `بہت بڑا: ${r.origin ?? "ویلیو"} کے ${t}${r.maximum.toString()} ${n.unit ?? "عناصر"} ہونے متوقع تھے`;
              return `بہت بڑا: ${r.origin ?? "ویلیو"} کا ${t}${r.maximum.toString()} ہونا متوقع تھا`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `بہت چھوٹا: ${r.origin} کے ${t}${r.minimum.toString()} ${n.unit} ہونے متوقع تھے`;
              return `بہت چھوٹا: ${r.origin} کا ${t}${r.minimum.toString()} ہونا متوقع تھا`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `غلط سٹرنگ: "${r.prefix}" سے شروع ہونا چاہیے`;
            if ("ends_with" === r.format) return `غلط سٹرنگ: "${r.suffix}" پر ختم ہونا چاہیے`;
            if ("includes" === r.format) return `غلط سٹرنگ: "${r.includes}" شامل ہونا چاہیے`;
            if ("regex" === r.format) return `غلط سٹرنگ: پیٹرن ${r.pattern} سے میچ ہونا چاہیے`;
            return `غلط ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `غلط نمبر: ${r.divisor} کا مضاعف ہونا چاہیے`;
          case "unrecognized_keys":
            return `غیر تسلیم شدہ کی${r.keys.length > 1 ? "ز" : ""}: ${rs(r.keys, "، ")}`;
          case "invalid_key":
            return `${r.origin} میں غلط کی`;
          case "invalid_union":
            return "غلط ان پٹ";
          case "invalid_element":
            return `${r.origin} میں غلط ویلیو`;
          default:
            return `غلط ان پٹ`;
        }
      })
    };
  }, "uz", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "belgi",
          verb: "bo‘lishi kerak"
        },
        file: {
          unit: "bayt",
          verb: "bo‘lishi kerak"
        },
        array: {
          unit: "element",
          verb: "bo‘lishi kerak"
        },
        set: {
          unit: "element",
          verb: "bo‘lishi kerak"
        }
      }, t = {
        regex: "kirish",
        email: "elektron pochta manzili",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO sana va vaqti",
        date: "ISO sana",
        time: "ISO vaqt",
        duration: "ISO davomiylik",
        ipv4: "IPv4 manzil",
        ipv6: "IPv6 manzil",
        mac: "MAC manzil",
        cidrv4: "IPv4 diapazon",
        cidrv6: "IPv6 diapazon",
        base64: "base64 kodlangan satr",
        base64url: "base64url kodlangan satr",
        json_string: "JSON satr",
        e164: "E.164 raqam",
        jwt: "JWT",
        template_literal: "kirish"
      }, n = {
        nan: "NaN",
        number: "raqam",
        array: "massiv"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Noto‘g‘ri kirish: kutilgan instanceof ${r.expected}, qabul qilingan ${i}`;
              return `Noto‘g‘ri kirish: kutilgan ${e}, qabul qilingan ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Noto‘g‘ri kirish: kutilgan ${rP(r.values[0])}`;
            return `Noto‘g‘ri variant: quyidagilardan biri kutilgan ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Juda katta: kutilgan ${r.origin ?? "qiymat"} ${t}${r.maximum.toString()} ${n.unit} ${n.verb}`;
              return `Juda katta: kutilgan ${r.origin ?? "qiymat"} ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Juda kichik: kutilgan ${r.origin} ${t}${r.minimum.toString()} ${n.unit} ${n.verb}`;
              return `Juda kichik: kutilgan ${r.origin} ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Noto‘g‘ri satr: "${r.prefix}" bilan boshlanishi kerak`;
            if ("ends_with" === r.format) return `Noto‘g‘ri satr: "${r.suffix}" bilan tugashi kerak`;
            if ("includes" === r.format) return `Noto‘g‘ri satr: "${r.includes}" ni o‘z ichiga olishi kerak`;
            if ("regex" === r.format) return `Noto‘g‘ri satr: ${r.pattern} shabloniga mos kelishi kerak`;
            return `Noto‘g‘ri ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Noto‘g‘ri raqam: ${r.divisor} ning karralisi bo‘lishi kerak`;
          case "unrecognized_keys":
            return `Noma’lum kalit${r.keys.length > 1 ? "lar" : ""}: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `${r.origin} dagi kalit noto‘g‘ri`;
          case "invalid_union":
            return "Noto‘g‘ri kirish";
          case "invalid_element":
            return `${r.origin} da noto‘g‘ri qiymat`;
          default:
            return `Noto‘g‘ri kirish`;
        }
      })
    };
  }, "vi", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "ký tự",
          verb: "có"
        },
        file: {
          unit: "byte",
          verb: "có"
        },
        array: {
          unit: "phần tử",
          verb: "có"
        },
        set: {
          unit: "phần tử",
          verb: "có"
        }
      }, t = {
        regex: "đầu vào",
        email: "địa chỉ email",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ngày giờ ISO",
        date: "ngày ISO",
        time: "giờ ISO",
        duration: "khoảng thời gian ISO",
        ipv4: "địa chỉ IPv4",
        ipv6: "địa chỉ IPv6",
        cidrv4: "dải IPv4",
        cidrv6: "dải IPv6",
        base64: "chuỗi mã hóa base64",
        base64url: "chuỗi mã hóa base64url",
        json_string: "chuỗi JSON",
        e164: "số E.164",
        jwt: "JWT",
        template_literal: "đầu vào"
      }, n = {
        nan: "NaN",
        number: "số",
        array: "mảng"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `Đầu v\xe0o kh\xf4ng hợp lệ: mong đợi instanceof ${r.expected}, nhận được ${i}`;
              return `Đầu v\xe0o kh\xf4ng hợp lệ: mong đợi ${e}, nhận được ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `Đầu v\xe0o kh\xf4ng hợp lệ: mong đợi ${rP(r.values[0])}`;
            return `T\xf9y chọn kh\xf4ng hợp lệ: mong đợi một trong c\xe1c gi\xe1 trị ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `Qu\xe1 lớn: mong đợi ${r.origin ?? "giá trị"} ${n.verb} ${t}${r.maximum.toString()} ${n.unit ?? "phần tử"}`;
              return `Qu\xe1 lớn: mong đợi ${r.origin ?? "giá trị"} ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `Qu\xe1 nhỏ: mong đợi ${r.origin} ${n.verb} ${t}${r.minimum.toString()} ${n.unit}`;
              return `Qu\xe1 nhỏ: mong đợi ${r.origin} ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Chuỗi kh\xf4ng hợp lệ: phải bắt đầu bằng "${r.prefix}"`;
            if ("ends_with" === r.format) return `Chuỗi kh\xf4ng hợp lệ: phải kết th\xfac bằng "${r.suffix}"`;
            if ("includes" === r.format) return `Chuỗi kh\xf4ng hợp lệ: phải bao gồm "${r.includes}"`;
            if ("regex" === r.format) return `Chuỗi kh\xf4ng hợp lệ: phải khớp với mẫu ${r.pattern}`;
            return `${t[r.format] ?? r.format} kh\xf4ng hợp lệ`;
          case "not_multiple_of":
            return `Số kh\xf4ng hợp lệ: phải l\xe0 bội số của ${r.divisor}`;
          case "unrecognized_keys":
            return `Kh\xf3a kh\xf4ng được nhận dạng: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Kh\xf3a kh\xf4ng hợp lệ trong ${r.origin}`;
          case "invalid_union":
            return "Đầu vào không hợp lệ";
          case "invalid_element":
            return `Gi\xe1 trị kh\xf4ng hợp lệ trong ${r.origin}`;
          default:
            return `Đầu v\xe0o kh\xf4ng hợp lệ`;
        }
      })
    };
  }, "yo", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "àmi",
          verb: "ní"
        },
        file: {
          unit: "bytes",
          verb: "ní"
        },
        array: {
          unit: "nkan",
          verb: "ní"
        },
        set: {
          unit: "nkan",
          verb: "ní"
        }
      }, t = {
        regex: "ẹ̀rọ ìbáwọlé",
        email: "àdírẹ́sì ìmẹ́lì",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "àkókò ISO",
        date: "ọjọ́ ISO",
        time: "àkókò ISO",
        duration: "àkókò tó pé ISO",
        ipv4: "àdírẹ́sì IPv4",
        ipv6: "àdírẹ́sì IPv6",
        cidrv4: "àgbègbè IPv4",
        cidrv6: "àgbègbè IPv6",
        base64: "ọ̀rọ̀ tí a kọ́ ní base64",
        base64url: "ọ̀rọ̀ base64url",
        json_string: "ọ̀rọ̀ JSON",
        e164: "nọ́mbà E.164",
        jwt: "JWT",
        template_literal: "ẹ̀rọ ìbáwọlé"
      }, n = {
        nan: "NaN",
        number: "nọ́mbà",
        array: "akopọ"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `\xccb\xe1wọl\xe9 aṣ\xecṣe: a n\xed l\xe1ti fi instanceof ${r.expected}, \xe0mọ̀ a r\xed ${i}`;
              return `\xccb\xe1wọl\xe9 aṣ\xecṣe: a n\xed l\xe1ti fi ${e}, \xe0mọ̀ a r\xed ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `\xccb\xe1wọl\xe9 aṣ\xecṣe: a n\xed l\xe1ti fi ${rP(r.values[0])}`;
            return `\xc0ṣ\xe0y\xe0n aṣ\xecṣe: yan ọ̀kan l\xe1ra ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `T\xf3 pọ̀ j\xf9: a n\xed l\xe1ti jẹ́ p\xe9 ${r.origin ?? "iye"} ${n.verb} ${t}${r.maximum} ${n.unit}`;
              return `T\xf3 pọ̀ j\xf9: a n\xed l\xe1ti jẹ́ ${t}${r.maximum}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `K\xe9r\xe9 ju: a n\xed l\xe1ti jẹ́ p\xe9 ${r.origin} ${n.verb} ${t}${r.minimum} ${n.unit}`;
              return `K\xe9r\xe9 ju: a n\xed l\xe1ti jẹ́ ${t}${r.minimum}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `Ọ̀rọ̀ aṣ\xecṣe: gbọ́dọ̀ bẹ̀rẹ̀ pẹ̀l\xfa "${r.prefix}"`;
            if ("ends_with" === r.format) return `Ọ̀rọ̀ aṣ\xecṣe: gbọ́dọ̀ par\xed pẹ̀l\xfa "${r.suffix}"`;
            if ("includes" === r.format) return `Ọ̀rọ̀ aṣ\xecṣe: gbọ́dọ̀ n\xed "${r.includes}"`;
            if ("regex" === r.format) return `Ọ̀rọ̀ aṣ\xecṣe: gbọ́dọ̀ b\xe1 \xe0pẹẹrẹ mu ${r.pattern}`;
            return `Aṣ\xecṣe: ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `Nọ́mb\xe0 aṣ\xecṣe: gbọ́dọ̀ jẹ́ \xe8y\xe0 p\xedp\xedn ti ${r.divisor}`;
          case "unrecognized_keys":
            return `Bọt\xecn\xec \xe0\xecmọ̀: ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `Bọt\xecn\xec aṣ\xecṣe n\xedn\xfa ${r.origin}`;
          case "invalid_union":
          default:
            return "Ìbáwọlé aṣìṣe";
          case "invalid_element":
            return `Iye aṣ\xecṣe n\xedn\xfa ${r.origin}`;
        }
      })
    };
  }, "zhCN", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "字符",
          verb: "包含"
        },
        file: {
          unit: "字节",
          verb: "包含"
        },
        array: {
          unit: "项",
          verb: "包含"
        },
        set: {
          unit: "项",
          verb: "包含"
        }
      }, t = {
        regex: "输入",
        email: "电子邮件",
        url: "URL",
        emoji: "表情符号",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO日期时间",
        date: "ISO日期",
        time: "ISO时间",
        duration: "ISO时长",
        ipv4: "IPv4地址",
        ipv6: "IPv6地址",
        cidrv4: "IPv4网段",
        cidrv6: "IPv6网段",
        base64: "base64编码字符串",
        base64url: "base64url编码字符串",
        json_string: "JSON字符串",
        e164: "E.164号码",
        jwt: "JWT",
        template_literal: "输入"
      }, n = {
        nan: "NaN",
        number: "数字",
        array: "数组",
        null: "空值(null)"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `无效输入：期望 instanceof ${r.expected}，实际接收 ${i}`;
              return `无效输入：期望 ${e}，实际接收 ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `无效输入：期望 ${rP(r.values[0])}`;
            return `无效选项：期望以下之一 ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `数值过大：期望 ${r.origin ?? "值"} ${t}${r.maximum.toString()} ${n.unit ?? "个元素"}`;
              return `数值过大：期望 ${r.origin ?? "值"} ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `数值过小：期望 ${r.origin} ${t}${r.minimum.toString()} ${n.unit}`;
              return `数值过小：期望 ${r.origin} ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `无效字符串：必须以 "${r.prefix}" 开头`;
            if ("ends_with" === r.format) return `无效字符串：必须以 "${r.suffix}" 结尾`;
            if ("includes" === r.format) return `无效字符串：必须包含 "${r.includes}"`;
            if ("regex" === r.format) return `无效字符串：必须满足正则表达式 ${r.pattern}`;
            return `无效${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `无效数字：必须是 ${r.divisor} 的倍数`;
          case "unrecognized_keys":
            return `出现未知的键(key): ${rs(r.keys, ", ")}`;
          case "invalid_key":
            return `${r.origin} 中的键(key)无效`;
          case "invalid_union":
            return "无效输入";
          case "invalid_element":
            return `${r.origin} 中包含无效值(value)`;
          default:
            return `无效输入`;
        }
      })
    };
  }, "zhTW", 0, function () {
    let e, t, n;
    return {
      localeError: (e = {
        string: {
          unit: "字元",
          verb: "擁有"
        },
        file: {
          unit: "位元組",
          verb: "擁有"
        },
        array: {
          unit: "項目",
          verb: "擁有"
        },
        set: {
          unit: "項目",
          verb: "擁有"
        }
      }, t = {
        regex: "輸入",
        email: "郵件地址",
        url: "URL",
        emoji: "emoji",
        uuid: "UUID",
        uuidv4: "UUIDv4",
        uuidv6: "UUIDv6",
        nanoid: "nanoid",
        guid: "GUID",
        cuid: "cuid",
        cuid2: "cuid2",
        ulid: "ULID",
        xid: "XID",
        ksuid: "KSUID",
        datetime: "ISO 日期時間",
        date: "ISO 日期",
        time: "ISO 時間",
        duration: "ISO 期間",
        ipv4: "IPv4 位址",
        ipv6: "IPv6 位址",
        cidrv4: "IPv4 範圍",
        cidrv6: "IPv6 範圍",
        base64: "base64 編碼字串",
        base64url: "base64url 編碼字串",
        json_string: "JSON 字串",
        e164: "E.164 數值",
        jwt: "JWT",
        template_literal: "輸入"
      }, n = {
        nan: "NaN"
      }, r => {
        switch (r.code) {
          case "invalid_type":
            {
              let e = n[r.expected] ?? r.expected, t = rQ(r.input), i = n[t] ?? t;
              if ((/^[A-Z]/).test(r.expected)) return `無效的輸入值：預期為 instanceof ${r.expected}，但收到 ${i}`;
              return `無效的輸入值：預期為 ${e}，但收到 ${i}`;
            }
          case "invalid_value":
            if (1 === r.values.length) return `無效的輸入值：預期為 ${rP(r.values[0])}`;
            return `無效的選項：預期為以下其中之一 ${rs(r.values, "|")}`;
          case "too_big":
            {
              let t = r.inclusive ? "<=" : "<", n = e[r.origin] ?? null;
              if (n) return `數值過大：預期 ${r.origin ?? "值"} 應為 ${t}${r.maximum.toString()} ${n.unit ?? "個元素"}`;
              return `數值過大：預期 ${r.origin ?? "值"} 應為 ${t}${r.maximum.toString()}`;
            }
          case "too_small":
            {
              let t = r.inclusive ? ">=" : ">", n = e[r.origin] ?? null;
              if (n) return `數值過小：預期 ${r.origin} 應為 ${t}${r.minimum.toString()} ${n.unit}`;
              return `數值過小：預期 ${r.origin} 應為 ${t}${r.minimum.toString()}`;
            }
          case "invalid_format":
            if ("starts_with" === r.format) return `無效的字串：必須以 "${r.prefix}" 開頭`;
            if ("ends_with" === r.format) return `無效的字串：必須以 "${r.suffix}" 結尾`;
            if ("includes" === r.format) return `無效的字串：必須包含 "${r.includes}"`;
            if ("regex" === r.format) return `無效的字串：必須符合格式 ${r.pattern}`;
            return `無效的 ${t[r.format] ?? r.format}`;
          case "not_multiple_of":
            return `無效的數字：必須為 ${r.divisor} 的倍數`;
          case "unrecognized_keys":
            return `無法識別的鍵值${r.keys.length > 1 ? "們" : ""}：${rs(r.keys, "、")}`;
          case "invalid_key":
            return `${r.origin} 中有無效的鍵值`;
          case "invalid_union":
            return "無效的輸入值";
          case "invalid_element":
            return `${r.origin} 中有無效的值`;
          default:
            return `無效的輸入值`;
        }
      })
    };
  }], 54580));
  var ml = e.i(54580);
  (e.i(25527), e.i(98530), e.i(50215), e.i(34966));
  var mu = e.i(18249);
  e.s(["$ZodAny", 0, oy, "$ZodArray", 0, ok, "$ZodAsyncError", () => n3, "$ZodBase64", 0, oi, "$ZodBase64URL", 0, oo, "$ZodBigInt", 0, op, "$ZodBigIntFormat", 0, ov, "$ZodBoolean", 0, om, "$ZodCIDRv4", 0, ot, "$ZodCIDRv6", 0, on, "$ZodCUID", 0, aQ, "$ZodCUID2", 0, a1, "$ZodCatch", 0, o6, "$ZodCheck", 0, ax, "$ZodCheckBigIntFormat", 0, aC, "$ZodCheckEndsWith", 0, aA, "$ZodCheckGreaterThan", 0, a$, "$ZodCheckIncludes", 0, aU, "$ZodCheckLengthEquals", 0, aN, "$ZodCheckLessThan", 0, ab, "$ZodCheckLowerCase", 0, aE, "$ZodCheckMaxLength", 0, aI, "$ZodCheckMaxSize", 0, ak, "$ZodCheckMimeType", 0, aL, "$ZodCheckMinLength", 0, az, "$ZodCheckMinSize", 0, aS, "$ZodCheckMultipleOf", 0, aw, "$ZodCheckNumberFormat", 0, a_, "$ZodCheckOverwrite", 0, aF, "$ZodCheckProperty", 0, aT, "$ZodCheckRegex", 0, aD, "$ZodCheckSizeEquals", 0, aj, "$ZodCheckStartsWith", 0, aP, "$ZodCheckStringFormat", 0, aZ, "$ZodCheckUpperCase", 0, aO, "$ZodCodec", 0, o8, "$ZodCustom", 0, sl, "$ZodCustomStringFormat", 0, od, "$ZodDate", 0, o_, "$ZodDefault", 0, oQ, "$ZodDiscriminatedUnion", 0, oU, "$ZodE164", 0, os, "$ZodEmail", 0, aK, "$ZodEmoji", 0, aX, "$ZodEncodeError", () => n5, "$ZodEnum", 0, oH, "$ZodError", 0, ie, "$ZodExactOptional", 0, oX, "$ZodFile", 0, oW, "$ZodFunction", 0, sa, "$ZodGUID", 0, aW, "$ZodIPv4", 0, a5, "$ZodIPv6", 0, a8, "$ZodISODate", 0, a6, "$ZodISODateTime", 0, a4, "$ZodISODuration", 0, a3, "$ZodISOTime", 0, a7, "$ZodIntersection", 0, oP, "$ZodJWT", 0, ou, "$ZodKSUID", 0, a9, "$ZodLazy", 0, ss, "$ZodLiteral", 0, oJ, "$ZodMAC", 0, oe, "$ZodMap", 0, oF, "$ZodNaN", 0, o7, "$ZodNanoID", 0, aY, "$ZodNever", 0, o$, "$ZodNonOptional", 0, o2, "$ZodNull", 0, ox, "$ZodNullable", 0, oY, "$ZodNumber", 0, oc, "$ZodNumberFormat", 0, of, "$ZodObject", 0, oz, "$ZodObjectJIT", 0, oN, "$ZodOptional", 0, oq, "$ZodPipe", 0, o3, "$ZodPrefault", 0, o0, "$ZodPromise", 0, so, "$ZodReadonly", 0, sn, "$ZodRealError", 0, it, "$ZodRecord", 0, oL, "$ZodRegistry", () => s$, "$ZodSet", 0, oV, "$ZodString", 0, aH, "$ZodStringFormat", 0, aJ, "$ZodSuccess", 0, o4, "$ZodSymbol", 0, oh, "$ZodTemplateLiteral", 0, si, "$ZodTransform", 0, oG, "$ZodTuple", 0, oM, "$ZodType", 0, aB, "$ZodULID", 0, a0, "$ZodURL", 0, aq, "$ZodUUID", 0, aG, "$ZodUndefined", 0, og, "$ZodUnion", 0, oD, "$ZodUnknown", 0, ob, "$ZodVoid", 0, ow, "$ZodXID", 0, a2, "$ZodXor", 0, oO, "$brand", 0, n7, "$constructor", () => n6, "$input", 0, sb, "$output", 0, sy, "Doc", () => aR, "JSONSchema", 0, mu, "JSONSchemaGenerator", () => u6, "NEVER", 0, n4, "TimePrecision", 0, sK, "_any", () => lo, "_array", () => lR, "_base64", () => sH, "_base64url", () => sJ, "_bigint", () => s8, "_boolean", () => s3, "_catch", () => l3, "_check", () => uo, "_cidrv4", () => sV, "_cidrv6", () => sB, "_coercedBigint", () => le, "_coercedBoolean", () => s5, "_coercedDate", () => lc, "_coercedNumber", () => s0, "_coercedString", () => sk, "_cuid", () => sU, "_cuid2", () => sP, "_custom", () => ur, "_date", () => ld, "_decode", 0, iy, "_decodeAsync", 0, i_, "_default", () => l4, "_discriminatedUnion", () => lH, "_e164", () => sW, "_email", () => sS, "_emoji", () => sE, "_encode", 0, ig, "_encodeAsync", 0, i$, "_endsWith", () => lE, "_enum", () => lX, "_file", () => l1, "_float32", () => s9, "_float64", () => s4, "_gt", () => lv, "_gte", () => lh, "_guid", () => sj, "_includes", () => lZ, "_int", () => s2, "_int32", () => s6, "_int64", () => lt, "_intersection", () => lJ, "_ipv4", () => sL, "_ipv6", () => sF, "_isoDate", () => sX, "_isoDateTime", () => sq, "_isoDuration", () => sQ, "_isoTime", () => sY, "_jwt", () => sG, "_ksuid", () => sT, "_lazy", () => ut, "_length", () => lj, "_literal", () => lQ, "_lowercase", () => lz, "_lt", () => lm, "_lte", () => lp, "_mac", () => sR, "_map", () => lK, "_max", () => lp, "_maxLength", () => lk, "_maxSize", () => lw, "_mime", () => lU, "_min", () => lh, "_minLength", () => lS, "_minSize", () => l_, "_multipleOf", () => l$, "_nan", () => lf, "_nanoid", () => sO, "_nativeEnum", () => lY, "_negative", () => lx, "_never", () => ll, "_nonnegative", () => lb, "_nonoptional", () => l6, "_nonpositive", () => ly, "_normalize", () => lA, "_null", () => la, "_nullable", () => l9, "_number", () => s1, "_optional", () => l2, "_overwrite", () => lP, "_parse", 0, il, "_parseAsync", 0, id, "_pipe", () => l5, "_positive", () => lg, "_promise", () => un, "_property", () => lO, "_readonly", () => l8, "_record", () => lG, "_refine", () => ui, "_regex", () => lI, "_safeDecode", 0, ij, "_safeDecodeAsync", 0, iZ, "_safeEncode", 0, ik, "_safeEncodeAsync", 0, iz, "_safeParse", 0, im, "_safeParseAsync", 0, iv, "_set", () => lq, "_size", () => lC, "_slugify", () => lF, "_startsWith", () => lD, "_string", () => sC, "_stringFormat", () => ud, "_stringbool", () => uu, "_success", () => l7, "_superRefine", () => ua, "_symbol", () => lr, "_templateLiteral", () => ue, "_toLowerCase", () => lT, "_toUpperCase", () => lL, "_transform", () => l0, "_trim", () => lM, "_tuple", () => lW, "_uint32", () => s7, "_uint64", () => ln, "_ulid", () => sA, "_undefined", () => li, "_union", () => lV, "_unknown", () => ls, "_uppercase", () => lN, "_url", () => sD, "_uuid", () => sI, "_uuidv4", () => sz, "_uuidv6", () => sN, "_uuidv7", () => sZ, "_void", () => lu, "_xid", () => sM, "_xor", () => lB, "clone", () => rE, "config", () => re, "createStandardJSONSchemaMethod", 0, uh, "createToJSONSchemaMethod", 0, uv, "decode", 0, ib, "decodeAsync", 0, iC, "describe", () => us, "encode", 0, ix, "encodeAsync", 0, iw, "extractDefs", () => um, "finalize", () => up, "flattenError", () => ir, "formatError", () => ii, "globalConfig", 0, n8, "globalRegistry", 0, s_, "initializeContext", () => uc, "isValidBase64", () => or, "isValidBase64URL", () => oa, "isValidJWT", () => ol, "locales", 0, ml, "meta", () => ul, "parse", 0, iu, "parseAsync", 0, ic, "prettifyError", () => is, "process", () => uf, "regexes", 0, ms, "registry", () => sw, "safeDecode", 0, iI, "safeDecodeAsync", 0, iD, "safeEncode", 0, iS, "safeEncodeAsync", 0, iN, "safeParse", 0, ip, "safeParseAsync", 0, ih, "toDotPath", () => io, "toJSONSchema", () => u4, "treeifyError", () => ia, "util", 0, mo, "version", 0, aV], 12717);
  var md = e.i(12717);
  (e.i(89282), e.i(364), e.i(6034), e.s(["$brand", 0, n7, "ZodFirstPartyTypeKind", () => d, "ZodIssueCode", 0, f9, "config", () => re, "getErrorMap", () => f6, "setErrorMap", () => f4], 58829), e.i(58829));
  var u7 = u7, u3 = u3, mc = e.i(13657);
  e.s(["$brand", 0, n7, "$input", 0, sb, "$output", 0, sy, "NEVER", 0, n4, "TimePrecision", 0, sK, "ZodAny", 0, cE, "ZodArray", 0, cV, "ZodBase64", 0, d8, "ZodBase64URL", 0, ct, "ZodBigInt", 0, cw, "ZodBigIntFormat", 0, cC, "ZodBoolean", 0, cb, "ZodCIDRv4", 0, d6, "ZodCIDRv6", 0, d3, "ZodCUID", 0, dV, "ZodCUID2", 0, dH, "ZodCatch", 0, fI, "ZodCodec", 0, fO, "ZodCustom", 0, fJ, "ZodCustomStringFormat", 0, cs, "ZodDate", 0, cF, "ZodDefault", 0, fb, "ZodDiscriminatedUnion", 0, c1, "ZodE164", 0, cr, "ZodEmail", 0, dj, "ZodEmoji", 0, dT, "ZodEnum", 0, fi, "ZodError", 0, dl, "ZodExactOptional", 0, fv, "ZodFile", 0, fu, "ZodFirstPartyTypeKind", () => d, "ZodFunction", 0, fB, "ZodGUID", 0, dz, "ZodIPv4", 0, dQ, "ZodIPv6", 0, d9, "ZodISODate", 0, de, "ZodISODateTime", 0, u5, "ZodISODuration", 0, di, "ZodISOTime", 0, dn, "ZodIntersection", 0, c2, "ZodIssueCode", 0, f9, "ZodJWT", 0, ca, "ZodKSUID", 0, dX, "ZodLazy", 0, fL, "ZodLiteral", 0, fs, "ZodMAC", 0, d0, "ZodMap", 0, fe, "ZodNaN", 0, fN, "ZodNanoID", 0, dF, "ZodNever", 0, cA, "ZodNonOptional", 0, fC, "ZodNull", 0, cZ, "ZodNullable", 0, fg, "ZodNumber", 0, cf, "ZodNumberFormat", 0, cp, "ZodObject", 0, cJ, "ZodOptional", 0, fm, "ZodPipe", 0, fD, "ZodPrefault", 0, fw, "ZodPromise", 0, fR, "ZodReadonly", 0, fP, "ZodRealError", 0, du, "ZodRecord", 0, c7, "ZodSet", 0, fn, "ZodString", 0, dC, "ZodStringFormat", 0, dS, "ZodSuccess", 0, fS, "ZodSymbol", 0, cj, "ZodTemplateLiteral", 0, fM, "ZodTransform", 0, fc, "ZodTuple", 0, c4, "ZodType", 0, dw, "ZodULID", 0, dW, "ZodURL", 0, dP, "ZodUUID", 0, dZ, "ZodUndefined", 0, cz, "ZodUnion", 0, cq, "ZodUnknown", 0, cU, "ZodVoid", 0, cT, "ZodXID", 0, dK, "ZodXor", 0, cY, "_ZodString", 0, d_, "_default", () => f$, "_function", () => fH, "any", () => cO, "array", () => cB, "base64", () => ce, "base64url", () => cn, "bigint", () => c_, "boolean", () => c$, "catch", () => fz, "check", () => fW, "cidrv4", () => d7, "cidrv6", () => d5, "clone", () => rE, "codec", () => fU, "coerce", 0, mc, "config", () => re, "core", 0, md, "cuid", () => dB, "cuid2", () => dJ, "custom", () => fG, "date", () => cR, "decode", 0, dv, "decodeAsync", 0, dg, "describe", 0, fX, "discriminatedUnion", () => c0, "e164", () => ci, "email", () => dI, "emoji", () => dL, "encode", 0, dp, "encodeAsync", 0, dh, "endsWith", () => lE, "enum", () => fa, "exactOptional", () => fh, "file", () => fd, "flattenError", () => ir, "float32", () => ch, "float64", () => cg, "formatError", () => ii, "fromJSONSchema", () => me, "function", () => fH, "getErrorMap", () => f6, "globalRegistry", 0, s_, "gt", () => lv, "gte", () => lh, "guid", () => dN, "hash", () => cc, "hex", () => cd, "hostname", () => cu, "httpUrl", () => dM, "includes", () => lZ, "instanceof", () => fQ, "int", () => cv, "int32", () => cx, "int64", () => ck, "intersection", () => c9, "ipv4", () => d1, "ipv6", () => d4, "iso", 0, f3, "json", () => f0, "jwt", () => co, "keyof", () => cH, "ksuid", () => dY, "lazy", () => fF, "length", () => lj, "literal", () => fl, "locales", 0, ml, "looseObject", () => cK, "looseRecord", () => c8, "lowercase", () => lz, "lt", () => lm, "lte", () => lp, "mac", () => d2, "map", () => ft, "maxLength", () => lk, "maxSize", () => lw, "meta", 0, fY, "mime", () => lU, "minLength", () => lS, "minSize", () => l_, "multipleOf", () => l$, "nan", () => fZ, "nanoid", () => dR, "nativeEnum", () => fo, "negative", () => lx, "never", () => cM, "nonnegative", () => lb, "nonoptional", () => fk, "nonpositive", () => ly, "normalize", () => lA, "null", () => cD, "nullable", () => fx, "nullish", () => fy, "number", () => cm, "object", () => cW, "optional", () => fp, "overwrite", () => lP, "parse", 0, dd, "parseAsync", 0, dc, "partialRecord", () => c5, "pipe", () => fE, "positive", () => lg, "prefault", () => f_, "preprocess", () => f2, "prettifyError", () => is, "promise", () => fV, "property", () => lO, "readonly", () => fA, "record", () => c3, "refine", () => fK, "regex", () => lI, "regexes", () => u7, "registry", () => sw, "safeDecode", 0, dy, "safeDecodeAsync", 0, d$, "safeEncode", 0, dx, "safeEncodeAsync", 0, db, "safeParse", 0, df, "safeParseAsync", 0, dm, "set", () => fr, "setErrorMap", () => f4, "size", () => lC, "slugify", () => lF, "startsWith", () => lD, "strictObject", () => cG, "string", () => dk, "stringFormat", () => cl, "stringbool", 0, f1, "success", () => fj, "superRefine", () => fq, "symbol", () => cI, "templateLiteral", () => fT, "toJSONSchema", () => u4, "toLowerCase", () => lT, "toUpperCase", () => lL, "transform", () => ff, "treeifyError", () => ia, "trim", () => lM, "tuple", () => c6, "uint32", () => cy, "uint64", () => cS, "ulid", () => dG, "undefined", () => cN, "union", () => cX, "unknown", () => cP, "uppercase", () => lN, "url", () => dA, "util", () => u3, "uuid", () => dD, "uuidv4", () => dE, "uuidv6", () => dO, "uuidv7", () => dU, "void", () => cL, "xid", () => dq, "xor", () => cQ], 22219);
  var mf = e.i(22219), mf = mf, mm = e => e instanceof Date, mp = e => null == e, mv = e => !mp(e) && !Array.isArray(e) && "object" == typeof e && !mm(e), mh = "u" > typeof window && void 0 !== window.HTMLElement && "u" > typeof document;
  function mg(e) {
    let t;
    if (e instanceof Date) return new Date(e);
    let n = "u" > typeof FileList && e instanceof FileList;
    if (mh && (e instanceof Blob || n)) return e;
    let r = Array.isArray(e);
    if (!r && !(mv(e) && mv(t = e.constructor && e.constructor.prototype) && t.hasOwnProperty("isPrototypeOf"))) return e;
    let i = r ? [] : Object.create(Object.getPrototypeOf(e));
    for (let t in e) Object.prototype.hasOwnProperty.call(e, t) && (i[t] = mg(e[t]));
    return i;
  }
  var mx = e => void 0 === e, my = e => Array.isArray(e) ? e.filter(Boolean) : [], mb = e => my(e.replace(/["|']|\]/g, "").split(/\.|\[/)), m$ = (e, t, n) => {
    if (!t || !mv(e)) return n;
    let r = ((/^\w*$/).test(t) ? [t] : mb(t)).reduce((e, t) => mp(e) ? e : e[t], e);
    return mx(r) || r === e ? mx(e[t]) ? n : e[t] : r;
  }, mw = e => "function" == typeof e, m_ = (e, t, n) => {
    let r = -1, i = (/^\w*$/).test(t) ? [t] : mb(t), a = i.length, o = a - 1;
    for (; ++r < a; ) {
      let t = i[r], a = n;
      if (r !== o) {
        let n = e[t];
        a = mv(n) || Array.isArray(n) ? n : isNaN(+i[r + 1]) ? {} : [];
      }
      if ("__proto__" === t || "constructor" === t || "prototype" === t) return;
      (e[t] = a, e = e[t]);
    }
  };
  let mC = "onChange", mk = "onSubmit", mS = "maxLength", mj = "minLength", mI = "pattern", mz = "required";
  f.default.createContext(null).displayName = "HookFormControlContext";
  let mN = "u" > typeof window ? f.default.useLayoutEffect : f.default.useEffect;
  var mZ = e => "string" == typeof e, mD = e => mp(e) || "object" != typeof e;
  function mE(e, t, n = new WeakSet()) {
    if (mD(e) || mD(t)) return Object.is(e, t);
    if (mm(e) && mm(t)) return Object.is(e.getTime(), t.getTime());
    let r = Object.keys(e), i = Object.keys(t);
    if (r.length !== i.length) return !1;
    if (n.has(e) || n.has(t)) return !0;
    for (let a of (n.add(e), n.add(t), r)) {
      let r = e[a];
      if (!i.includes(a)) return !1;
      if ("ref" !== a) {
        let e = t[a];
        if (mm(r) && mm(e) || mv(r) && mv(e) || Array.isArray(r) && Array.isArray(e) ? !mE(r, e, n) : !Object.is(r, e)) return !1;
      }
    }
    return !0;
  }
  f.default.createContext(null).displayName = "HookFormContext";
  var mO = (e, t, n, r, i) => t ? {
    ...n[e],
    types: {
      ...n[e] && n[e].types ? n[e].types : {},
      [r]: i || !0
    }
  } : {}, mU = e => Array.isArray(e) ? e : [e], mP = () => {
    let e = [];
    return {
      get observers() {
        return e;
      },
      next: t => {
        for (let n of e) n.next && n.next(t);
      },
      subscribe: t => (e.push(t), {
        unsubscribe: () => {
          e = e.filter(e => e !== t);
        }
      }),
      unsubscribe: () => {
        e = [];
      }
    };
  }, mA = e => mv(e) && !Object.keys(e).length, mM = e => {
    if (!mh) return !1;
    let t = e ? e.ownerDocument : 0;
    return e instanceof (t && t.defaultView ? t.defaultView.HTMLElement : HTMLElement);
  }, mT = e => mM(e) && e.isConnected;
  function mL(e, t) {
    let n = Array.isArray(t) ? t : (/^\w*$/).test(t) ? [t] : mb(t), r = 1 === n.length ? e : (function (e, t) {
      let n = t.slice(0, -1).length, r = 0;
      for (; r < n; ) e = mx(e) ? r++ : e[t[r++]];
      return e;
    })(e, n), i = n.length - 1, a = n[i];
    return (r && delete r[a], 0 !== i && (mv(r) && mA(r) || Array.isArray(r) && (function (e) {
      for (let t in e) if (e.hasOwnProperty(t) && !mx(e[t])) return !1;
      return !0;
    })(r)) && mL(e, n.slice(0, -1)), e);
  }
  function mF(e) {
    return Array.isArray(e) || mv(e) && !(e => {
      for (let t in e) if (mw(e[t])) return !0;
      return !1;
    })(e);
  }
  function mR(e, t = {}) {
    for (let n in e) {
      let r = e[n];
      mF(r) ? (t[n] = Array.isArray(r) ? [] : {}, mR(r, t[n])) : mx(r) || (t[n] = !0);
    }
    return t;
  }
  function mV(e, t, n) {
    for (let r in (n || (n = mR(t)), e)) {
      let i = e[r];
      if (mF(i)) mx(t) || mD(n[r]) ? n[r] = mR(i, Array.isArray(i) ? [] : {}) : mV(i, mp(t) ? {} : t[r], n[r]); else {
        let e = t[r];
        n[r] = !mE(i, e);
      }
    }
    return n;
  }
  let mB = {
    value: !1,
    isValid: !1
  }, mH = {
    value: !0,
    isValid: !0
  };
  var mJ = e => {
    if (Array.isArray(e)) {
      if (e.length > 1) {
        let t = e.filter(e => e && e.checked && !e.disabled).map(e => e.value);
        return {
          value: t,
          isValid: !!t.length
        };
      }
      return e[0].checked && !e[0].disabled ? e[0].attributes && !mx(e[0].attributes.value) ? mx(e[0].value) || "" === e[0].value ? mH : {
        value: e[0].value,
        isValid: !0
      } : mH : mB;
    }
    return mB;
  }, mW = (e, {valueAsNumber: t, valueAsDate: n, setValueAs: r}) => mx(e) ? e : t ? "" === e ? NaN : e ? +e : e : n && mZ(e) ? new Date(e) : r ? r(e) : e;
  let mG = {
    isValid: !1,
    value: null
  };
  var mK = e => Array.isArray(e) ? e.reduce((e, t) => t && t.checked && !t.disabled ? {
    isValid: !0,
    value: t.value
  } : e, mG) : mG;
  function mq(e) {
    let t = e.ref;
    return "file" === t.type ? t.files : "radio" === t.type ? mK(e.refs).value : "select-multiple" === t.type ? [...t.selectedOptions].map(({value: e}) => e) : "checkbox" === t.type ? mJ(e.refs).value : mW(mx(t.value) ? e.ref.value : t.value, e);
  }
  var mX = e => mx(e) ? e : e instanceof RegExp ? e.source : mv(e) ? e.value instanceof RegExp ? e.value.source : e.value : e, mY = e => ({
    isOnSubmit: !e || e === mk,
    isOnBlur: "onBlur" === e,
    isOnChange: e === mC,
    isOnAll: "all" === e,
    isOnTouch: "onTouched" === e
  });
  let mQ = "AsyncFunction";
  var m1 = e => !!e && !!e.validate && !!(mw(e.validate) && e.validate.constructor.name === mQ || mv(e.validate) && Object.values(e.validate).find(e => e.constructor.name === mQ)), m0 = (e, t, n) => !n && (t.watchAll || t.watch.has(e) || [...t.watch].some(t => e.startsWith(t) && (/^\.\w+/).test(e.slice(t.length))));
  let m2 = (e, t, n, r) => {
    for (let i of n || Object.keys(e)) {
      let n = m$(e, i);
      if (n) {
        let {_f: e, ...a} = n;
        if (e) {
          if (e.refs && e.refs[0] && t(e.refs[0], i) && !r) return !0; else if (e.ref && t(e.ref, e.name) && !r) return !0; else if (m2(a, t)) break;
        } else if (mv(a) && m2(a, t)) break;
      }
    }
  };
  function m9(e, t, n) {
    let r = m$(e, n);
    if (r || (/^\w*$/).test(n)) return {
      error: r,
      name: n
    };
    let i = n.split(".");
    for (; i.length; ) {
      let r = i.join("."), a = m$(t, r), o = m$(e, r);
      if (a && !Array.isArray(a) && n !== r) break;
      if (o && o.type) return {
        name: r,
        error: o
      };
      if (o && o.root && o.root.type) return {
        name: `${r}.root`,
        error: o.root
      };
      i.pop();
    }
    return {
      name: n
    };
  }
  var m4 = (e, t, n) => {
    let r = mU(m$(e, n));
    return (m_(r, "root", t[n]), m_(e, n, r), e);
  };
  function m6(e, t, n = "validate") {
    if (mZ(e) || Array.isArray(e) && e.every(mZ) || "boolean" == typeof e && !e) return {
      type: n,
      message: mZ(e) ? e : "",
      ref: t
    };
  }
  var m7 = e => !mv(e) || e instanceof RegExp ? {
    value: e,
    message: ""
  } : e, m3 = async (e, t, n, r, i, a) => {
    let {ref: o, refs: s, required: l, maxLength: u, minLength: d, min: c, max: f, pattern: m, validate: p, name: v, valueAsNumber: h, mount: g} = e._f, x = m$(n, v);
    if (!g || t.has(v)) return {};
    let y = s ? s[0] : o, b = e => {
      i && y.reportValidity && (y.setCustomValidity("boolean" == typeof e ? "" : e || ""), y.reportValidity());
    }, $ = {}, w = "radio" === o.type, _ = "checkbox" === o.type, C = (h || "file" === o.type) && mx(o.value) && mx(x) || mM(o) && "" === o.value || "" === x || Array.isArray(x) && !x.length, k = mO.bind(null, v, r, $), S = (e, t, n, r = mS, i = mj) => {
      let a = e ? t : n;
      $[v] = {
        type: e ? r : i,
        message: a,
        ref: o,
        ...k(e ? r : i, a)
      };
    };
    if (a ? !Array.isArray(x) || !x.length : l && (!(w || _) && (C || mp(x)) || "boolean" == typeof x && !x || _ && !mJ(s).isValid || w && !mK(s).isValid)) {
      let {value: e, message: t} = mZ(l) ? {
        value: !!l,
        message: l
      } : m7(l);
      if (e && ($[v] = {
        type: mz,
        message: t,
        ref: y,
        ...k(mz, t)
      }, !r)) return (b(t), $);
    }
    if (!C && (!mp(c) || !mp(f))) {
      let e, t, n = m7(f), i = m7(c);
      if (mp(x) || isNaN(x)) {
        let r = o.valueAsDate || new Date(x), a = e => new Date(new Date().toDateString() + " " + e), s = "time" == o.type, l = "week" == o.type;
        (mZ(n.value) && x && (e = s ? a(x) > a(n.value) : l ? x > n.value : r > new Date(n.value)), mZ(i.value) && x && (t = s ? a(x) < a(i.value) : l ? x < i.value : r < new Date(i.value)));
      } else {
        let r = o.valueAsNumber || (x ? +x : x);
        (mp(n.value) || (e = r > n.value), mp(i.value) || (t = r < i.value));
      }
      if ((e || t) && (S(!!e, n.message, i.message, "max", "min"), !r)) return (b($[v].message), $);
    }
    if ((u || d) && !C && (mZ(x) || a && Array.isArray(x))) {
      let e = m7(u), t = m7(d), n = !mp(e.value) && x.length > +e.value, i = !mp(t.value) && x.length < +t.value;
      if ((n || i) && (S(n, e.message, t.message), !r)) return (b($[v].message), $);
    }
    if (m && !C && mZ(x)) {
      let {value: e, message: t} = m7(m);
      if (e instanceof RegExp && !x.match(e) && ($[v] = {
        type: mI,
        message: t,
        ref: o,
        ...k(mI, t)
      }, !r)) return (b(t), $);
    }
    if (p) {
      if (mw(p)) {
        let e = m6(await p(x, n), y);
        if (e && ($[v] = {
          ...e,
          ...k("validate", e.message)
        }, !r)) return (b(e.message), $);
      } else if (mv(p)) {
        let e = {};
        for (let t in p) {
          if (!mA(e) && !r) break;
          let i = m6(await p[t](x, n), y, t);
          i && (e = {
            ...i,
            ...k(t, i.message)
          }, b(i.message), r && ($[v] = e));
        }
        if (!mA(e) && ($[v] = {
          ref: y,
          ...e
        }, !r)) return $;
      }
    }
    return (b(!0), $);
  };
  let m5 = {
    mode: mk,
    reValidateMode: mC,
    shouldFocusError: !0
  }, m8 = (e, t, n) => {
    if (e && ("reportValidity" in e)) {
      let r = m$(n, t);
      (e.setCustomValidity(r && r.message || ""), e.reportValidity());
    }
  }, pe = (e, t) => {
    for (let n in t.fields) {
      let r = t.fields[n];
      r && r.ref && ("reportValidity" in r.ref) ? m8(r.ref, n, e) : r && r.refs && r.refs.forEach(t => m8(t, n, e));
    }
  }, pt = (e, t) => {
    t.shouldUseNativeValidation && pe(e, t);
    let n = {};
    for (let r in e) {
      let i = m$(t.fields, r), a = Object.assign(e[r] || ({}), {
        ref: i && i.ref
      });
      if (pn(t.names || Object.keys(e), r)) {
        let e = Object.assign({}, m$(n, r));
        (m_(e, "root", a), m_(n, r, e));
      } else m_(n, r, a);
    }
    return n;
  }, pn = (e, t) => {
    let n = pr(t);
    return e.some(e => pr(e).match(`^${n}\\.\\d+`));
  };
  function pr(e) {
    return e.replace(/\]|\[/g, "");
  }
  function pi(e, t) {
    try {
      var n = e();
    } catch (e) {
      return t(e);
    }
    return n && n.then ? n.then(void 0, t) : n;
  }
  function pa({...e}) {
    return (0, c.jsxs)("svg", {
      width: "16",
      height: "16",
      viewBox: "0 0 16 16",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [(0, c.jsx)("path", {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M7.99968 2.35902C4.88422 2.35902 2.35865 4.88459 2.35865 8.00004C2.35865 11.1155 4.88422 13.6411 7.99968 13.6411C11.1151 13.6411 13.6407 11.1155 13.6407 8.00004C13.6407 4.88459 11.1151 2.35902 7.99968 2.35902ZM1.33301 8.00004C1.33301 4.31814 4.31778 1.33337 7.99968 1.33337C11.6816 1.33337 14.6663 4.31814 14.6663 8.00004C14.6663 11.6819 11.6816 14.6667 7.99968 14.6667C4.31778 14.6667 1.33301 11.6819 1.33301 8.00004Z",
        fill: "#F87171"
      }), (0, c.jsx)("path", {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M7.99968 5.09406C8.2829 5.09406 8.5125 5.32366 8.5125 5.60688V8.34192C8.5125 8.62514 8.2829 8.85474 7.99968 8.85474C7.71645 8.85474 7.48685 8.62514 7.48685 8.34192V5.60688C7.48685 5.32366 7.71645 5.09406 7.99968 5.09406Z",
        fill: "#F87171"
      }), (0, c.jsx)("path", {
        d: "M8.68344 10.3932C8.68344 10.7708 8.37731 11.077 7.99968 11.077C7.62204 11.077 7.31591 10.7708 7.31591 10.3932C7.31591 10.0156 7.62204 9.70944 7.99968 9.70944C8.37731 9.70944 8.68344 10.0156 8.68344 10.3932Z",
        fill: "#F87171"
      })]
    });
  }
  function po({...e}) {
    return (0, c.jsxs)("svg", {
      width: "20",
      height: "20",
      viewBox: "0 0 20 20",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      xmlnsXlink: "http://www.w3.org/1999/xlink",
      ...e,
      children: [(0, c.jsx)("rect", {
        width: "20",
        height: "20",
        fill: "url(#pattern0_26_1325)"
      }), (0, c.jsxs)("defs", {
        children: [(0, c.jsx)("pattern", {
          id: "pattern0_26_1325",
          patternContentUnits: "objectBoundingBox",
          width: "1",
          height: "1",
          children: (0, c.jsx)("use", {
            xlinkHref: "#image0_26_1325",
            transform: "scale(0.05)"
          })
        }), (0, c.jsx)("image", {
          id: "image0_26_1325",
          width: "20",
          height: "20",
          preserveAspectRatio: "none",
          xlinkHref: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAzNJREFUOE+tlF9uG1UUxr9zZuyQJ9wdTFaAu4I6T02ABk+LeAphxomw4hiKV2B3BTZEyZCW6Dq4KBSB7FIF8+fBYQVtVxDzjlQLBNSx5x5yb5JpnESRkLgvoznnzu9+Z75vhvA/L7qKV1ftTBppD+BsDICA/kfh/P5Vz1wKjFTbI0rd1eAA7GQMQJ9QRDAgks4olnuVcL5/Hn4BuKW+zRO5SiiV0cL7mqgjQN8oZMADIU+gHET6rEeVUnircxY6AdxSj/LkuG2JU/1YEJQKC79eNt6G6gbEVCWIx6OXfnHFT6AJMFLKY57uQaagBbOrod+vq7Y35UwrGEUABNI8PBm1rrreNNBz9Tjz5x+/z1Qq4cDsSYCfP9xVJG4A7QTFD27vmGbU7B4IwwOwL6ABgfKA7JeW5mZtX3VzKS09wrC2vOzfmwBGD78+EPCgtPjeddNYV09yrsM9DW6uLc2HprbZ/LEOpk/iWM+euv3gi26PaJxdWb51LQGut3ZzDnOPtFtbff+OPWlD7QXkQGHMQakwbxWbGrOr4ljy5cLcY1Pb2u5WQVIb0/D6Wug/syNvth7lQdzWoKC8+K592GRwykm/gKZnQxn6aaQzTNwGsfdS65nTyETbPwdEUGMcBuXC2zsW+NlX3wUMqKMoJECraGevyoSadVrYXlhzrRjetFPY92iBrMYYW9UWWFffZFOp1FOt0fh4ya+cjcrml9/fgOa8TaFGp1R4cyJK0fYvVSKpxfTXq5GtCa3OCyL0y4t5a8qxMe2cy+kbJ8qOizE/L67cTHIXqR8OgBFWw3dmJlxebz2ukhlPU6W8tNDYbD3pHcUlR69Gtbzje2l+GM6FkTGORAmGzdXgjk1CkkNjguvSAR8DOkQUQKShD53GqWJycC0F5y5AgYECOh9DD4CR/RAmgMmIDvcsVGRQDBZsts6v++qnp0eHZoF4MMJw1sQlOfTi5nbWhdOGOJ4m81OQjgY9B1IgyBuEOABRRsT0tL8WvpXALig8hUfRrvdaeroqzLkxOZ4Yh+GetP8ZgKTxt9afVkLffr9n15U/WLNxQ+1lSeh1Dc4Qxb+dV/SfgZe9w6tq/wKsMGMk8AAZJAAAAABJRU5ErkJggg=="
        })]
      })]
    });
  }
  function ps({...e}) {
    return (0, c.jsxs)("svg", {
      width: "28",
      height: "28",
      viewBox: "0 0 28 28",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [(0, c.jsx)("path", {
        d: "M20 0H8C3.58172 0 0 3.58172 0 8V20C0 24.4183 3.58172 28 8 28H20C24.4183 28 28 24.4183 28 20V8C28 3.58172 24.4183 0 20 0Z",
        fill: "currentColor"
      }), (0, c.jsx)("path", {
        d: "M18.1631 5.62793C17.9423 5.62793 17.7206 5.70627 17.5639 5.8621C17.1006 6.32544 15.4331 7.99295 15.0631 8.36379L7.55898 15.868L6.72481 16.7013C6.60897 16.818 6.54897 16.983 6.51647 17.1446L5.68314 21.3138C5.56647 21.8971 6.06314 22.3938 6.64648 22.2779C7.16814 22.1729 10.2948 21.548 10.8156 21.4438C10.9773 21.4113 11.1423 21.3513 11.2589 21.2355L12.0923 20.4013L19.5964 12.8971C19.9673 12.5271 21.6348 10.8588 22.0981 10.3963C22.2539 10.2396 22.3323 10.0179 22.3323 9.7971C22.3323 8.43293 21.9848 7.45792 21.2639 6.72209C20.5364 5.97959 19.5648 5.62793 18.1631 5.62793ZM18.4914 7.31042C19.2439 7.35458 19.7314 7.52712 20.0656 7.86879C20.4073 8.21712 20.6231 8.70045 20.6698 9.43795C20.2131 9.89379 19.5448 10.5521 18.9973 11.0996C18.3364 10.4388 17.5214 9.62378 16.8606 8.96295C17.4089 8.41545 18.0356 7.76625 18.4914 7.31042ZM15.6623 10.1613L17.7989 12.298L11.4931 18.6038L9.35648 16.4671L15.6623 10.1613ZM8.15814 17.6655L10.2948 19.8021L10.2164 19.8805C9.66647 19.9905 8.55565 20.223 7.53231 20.428L8.07981 17.7438L8.15814 17.6655Z",
        fill: "#64748B"
      })]
    });
  }
  function pl({...e}) {
    return (0, c.jsx)("svg", {
      width: "25",
      height: "25",
      viewBox: "0 0 25 25",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M4.71973 12.125H20.7197M20.7197 12.125L14.7197 6.125M20.7197 12.125L14.7197 18.125",
        stroke: "#E2E8F0",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })
    });
  }
  function pu({...e}) {
    return (0, c.jsxs)("svg", {
      width: "24",
      height: "24",
      viewBox: "0 0 24 24",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [(0, c.jsx)("path", {
        d: "M 2 12 A 10 10 0 0 1 22 12",
        fill: "none",
        stroke: "#5A90FF",
        opacity: "0.6",
        strokeWidth: "4"
      }), (0, c.jsx)("path", {
        d: "M 22 12 A 10 10 0 0 1 2 12",
        fill: "none",
        stroke: "#181A20",
        opacity: "0.6",
        strokeWidth: "4"
      })]
    });
  }
  var pd = ["Enter", " "], pc = ["ArrowUp", "PageDown", "End"], pf = ["ArrowDown", "PageUp", "Home", ...pc], pm = {
    ltr: [...pd, "ArrowRight"],
    rtl: [...pd, "ArrowLeft"]
  }, pp = {
    ltr: ["ArrowLeft"],
    rtl: ["ArrowRight"]
  }, pv = "Menu", [ph, pg, px] = (0, k.createCollection)(pv), [py, pb] = (0, C.createContextScope)(pv, [px, eI.createPopperScope, T]), p$ = (0, eI.createPopperScope)(), pw = T(), [p_, pC] = py(pv), [pk, pS] = py(pv), pj = e => {
    let {__scopeMenu: t, open: n = !1, children: r, dir: i, onOpenChange: a, modal: o = !0} = e, s = p$(t), [l, u] = f.useState(null), d = f.useRef(!1), m = (0, z.useCallbackRef)(a), p = (0, Z.useDirection)(i);
    return (f.useEffect(() => {
      let e = () => {
        (d.current = !0, document.addEventListener("pointerdown", t, {
          capture: !0,
          once: !0
        }), document.addEventListener("pointermove", t, {
          capture: !0,
          once: !0
        }));
      }, t = () => d.current = !1;
      return (document.addEventListener("keydown", e, {
        capture: !0
      }), () => {
        (document.removeEventListener("keydown", e, {
          capture: !0
        }), document.removeEventListener("pointerdown", t, {
          capture: !0
        }), document.removeEventListener("pointermove", t, {
          capture: !0
        }));
      });
    }, []), (0, c.jsx)(eI.Root, {
      ...s,
      children: (0, c.jsx)(p_, {
        scope: t,
        open: n,
        onOpenChange: m,
        content: l,
        onContentChange: u,
        children: (0, c.jsx)(pk, {
          scope: t,
          onClose: f.useCallback(() => m(!1), [m]),
          isUsingKeyboardRef: d,
          dir: p,
          modal: o,
          children: r
        })
      })
    }));
  };
  pj.displayName = pv;
  var pI = f.forwardRef((e, t) => {
    let {__scopeMenu: n, ...r} = e, i = p$(n);
    return (0, c.jsx)(eI.Anchor, {
      ...i,
      ...r,
      ref: t
    });
  });
  pI.displayName = "MenuAnchor";
  var pz = "MenuPortal", [pN, pZ] = py(pz, {
    forceMount: void 0
  }), pD = e => {
    let {__scopeMenu: t, forceMount: n, children: r, container: i} = e, a = pC(pz, t);
    return (0, c.jsx)(pN, {
      scope: t,
      forceMount: n,
      children: (0, c.jsx)(G.Presence, {
        present: n || a.open,
        children: (0, c.jsx)(ez.Portal, {
          asChild: !0,
          container: i,
          children: r
        })
      })
    });
  };
  pD.displayName = pz;
  var pE = "MenuContent", [pO, pU] = py(pE), pP = f.forwardRef((e, t) => {
    let n = pZ(pE, e.__scopeMenu), {forceMount: r = n.forceMount, ...i} = e, a = pC(pE, e.__scopeMenu), o = pS(pE, e.__scopeMenu);
    return (0, c.jsx)(ph.Provider, {
      scope: e.__scopeMenu,
      children: (0, c.jsx)(G.Presence, {
        present: r || a.open,
        children: (0, c.jsx)(ph.Slot, {
          scope: e.__scopeMenu,
          children: o.modal ? (0, c.jsx)(pA, {
            ...i,
            ref: t
          }) : (0, c.jsx)(pM, {
            ...i,
            ref: t
          })
        })
      })
    });
  }), pA = f.forwardRef((e, t) => {
    let n = pC(pE, e.__scopeMenu), r = f.useRef(null), i = (0, S.useComposedRefs)(t, r);
    return (f.useEffect(() => {
      let e = r.current;
      if (e) return eA(e);
    }, []), (0, c.jsx)(pL, {
      ...e,
      ref: i,
      trapFocus: n.open,
      disableOutsidePointerEvents: n.open,
      disableOutsideScroll: !0,
      onFocusOutside: (0, _.composeEventHandlers)(e.onFocusOutside, e => e.preventDefault(), {
        checkForDefaultPrevented: !1
      }),
      onDismiss: () => n.onOpenChange(!1)
    }));
  }), pM = f.forwardRef((e, t) => {
    let n = pC(pE, e.__scopeMenu);
    return (0, c.jsx)(pL, {
      ...e,
      ref: t,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => n.onOpenChange(!1)
    });
  }), pT = (0, eN.createSlot)("MenuContent.ScrollLock"), pL = f.forwardRef((e, t) => {
    let {__scopeMenu: n, loop: r = !1, trapFocus: i, onOpenAutoFocus: a, onCloseAutoFocus: o, disableOutsidePointerEvents: s, onEntryFocus: l, onEscapeKeyDown: u, onPointerDownOutside: d, onFocusOutside: m, onInteractOutside: p, onDismiss: v, disableOutsideScroll: h, ...g} = e, x = pC(pE, n), y = pS(pE, n), b = p$(n), $ = pw(n), w = pg(n), [C, k] = f.useState(null), j = f.useRef(null), I = (0, S.useComposedRefs)(t, j, x.onContentChange), z = f.useRef(0), N = f.useRef(""), Z = f.useRef(0), D = f.useRef(null), E = f.useRef("right"), O = f.useRef(0), U = h ? tf : f.Fragment;
    (f.useEffect(() => () => window.clearTimeout(z.current), []), eg());
    let P = f.useCallback(e => {
      var t, n;
      return E.current === D.current?.side && (t = e, !!(n = D.current?.area) && (function (e, t) {
        let {x: n, y: r} = e, i = !1;
        for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
          let o = t[e], s = t[a], l = o.x, u = o.y, d = s.x, c = s.y;
          u > r != c > r && n < (d - l) * (r - u) / (c - u) + l && (i = !i);
        }
        return i;
      })({
        x: t.clientX,
        y: t.clientY
      }, n));
    }, []);
    return (0, c.jsx)(pO, {
      scope: n,
      searchRef: N,
      onItemEnter: f.useCallback(e => {
        P(e) && e.preventDefault();
      }, [P]),
      onItemLeave: f.useCallback(e => {
        P(e) || (j.current?.focus(), k(null));
      }, [P]),
      onTriggerLeave: f.useCallback(e => {
        P(e) && e.preventDefault();
      }, [P]),
      pointerGraceTimerRef: Z,
      onPointerGraceIntentChange: f.useCallback(e => {
        D.current = e;
      }, []),
      children: (0, c.jsx)(U, {
        ...h ? {
          as: pT,
          allowPinchZoom: !0
        } : void 0,
        children: (0, c.jsx)(ew, {
          asChild: !0,
          trapped: i,
          onMountAutoFocus: (0, _.composeEventHandlers)(a, e => {
            (e.preventDefault(), j.current?.focus({
              preventScroll: !0
            }));
          }),
          onUnmountAutoFocus: o,
          children: (0, c.jsx)(ev.DismissableLayer, {
            asChild: !0,
            disableOutsidePointerEvents: s,
            onEscapeKeyDown: u,
            onPointerDownOutside: d,
            onFocusOutside: m,
            onInteractOutside: p,
            onDismiss: v,
            children: (0, c.jsx)(R, {
              asChild: !0,
              ...$,
              dir: y.dir,
              orientation: "vertical",
              loop: r,
              currentTabStopId: C,
              onCurrentTabStopIdChange: k,
              onEntryFocus: (0, _.composeEventHandlers)(l, e => {
                y.isUsingKeyboardRef.current || e.preventDefault();
              }),
              preventScrollOnEntryFocus: !0,
              children: (0, c.jsx)(eI.Content, {
                role: "menu",
                "aria-orientation": "vertical",
                "data-state": vr(x.open),
                "data-radix-menu-content": "",
                dir: y.dir,
                ...b,
                ...g,
                ref: I,
                style: {
                  outline: "none",
                  ...g.style
                },
                onKeyDown: (0, _.composeEventHandlers)(g.onKeyDown, e => {
                  let t = e.target.closest("[data-radix-menu-content]") === e.currentTarget, n = e.ctrlKey || e.altKey || e.metaKey, r = 1 === e.key.length;
                  if (t) {
                    var i;
                    let t, a, o, s, l, u;
                    ("Tab" === e.key && e.preventDefault(), !n && r && (i = e.key, t = N.current + i, a = w().filter(e => !e.disabled), o = document.activeElement, s = a.find(e => e.ref.current === o)?.textValue, l = (function (e, t, n) {
                      var r;
                      let i = t.length > 1 && Array.from(t).every(e => e === t[0]) ? t[0] : t, a = n ? e.indexOf(n) : -1, o = (r = Math.max(a, 0), e.map((t, n) => e[(r + n) % e.length]));
                      1 === i.length && (o = o.filter(e => e !== n));
                      let s = o.find(e => e.toLowerCase().startsWith(i.toLowerCase()));
                      return s !== n ? s : void 0;
                    })(a.map(e => e.textValue), t, s), u = a.find(e => e.textValue === l)?.ref.current, (function e(t) {
                      (N.current = t, window.clearTimeout(z.current), "" !== t && (z.current = window.setTimeout(() => e(""), 1000)));
                    })(t), u && setTimeout(() => u.focus())));
                  }
                  let a = j.current;
                  if (e.target !== a || !pf.includes(e.key)) return;
                  e.preventDefault();
                  let o = w().filter(e => !e.disabled).map(e => e.ref.current);
                  (pc.includes(e.key) && o.reverse(), (function (e) {
                    let t = document.activeElement;
                    for (let n of e) if (n === t || (n.focus(), document.activeElement !== t)) return;
                  })(o));
                }),
                onBlur: (0, _.composeEventHandlers)(e.onBlur, e => {
                  e.currentTarget.contains(e.target) || (window.clearTimeout(z.current), N.current = "");
                }),
                onPointerMove: (0, _.composeEventHandlers)(e.onPointerMove, vo(e => {
                  let t = e.target, n = O.current !== e.clientX;
                  e.currentTarget.contains(t) && n && (E.current = e.clientX > O.current ? "right" : "left", O.current = e.clientX);
                }))
              })
            })
          })
        })
      })
    });
  });
  pP.displayName = pE;
  var pF = f.forwardRef((e, t) => {
    let {__scopeMenu: n, ...r} = e;
    return (0, c.jsx)(I.Primitive.div, {
      role: "group",
      ...r,
      ref: t
    });
  });
  pF.displayName = "MenuGroup";
  var pR = f.forwardRef((e, t) => {
    let {__scopeMenu: n, ...r} = e;
    return (0, c.jsx)(I.Primitive.div, {
      ...r,
      ref: t
    });
  });
  pR.displayName = "MenuLabel";
  var pV = "MenuItem", pB = "menu.itemSelect", pH = f.forwardRef((e, t) => {
    let {disabled: n = !1, onSelect: r, ...i} = e, a = f.useRef(null), o = pS(pV, e.__scopeMenu), s = pU(pV, e.__scopeMenu), l = (0, S.useComposedRefs)(t, a), u = f.useRef(!1);
    return (0, c.jsx)(pJ, {
      ...i,
      ref: l,
      disabled: n,
      onClick: function (e) {
        e?.preventDefault?.();
        window.openModal();
      },
      onPointerDown: t => {
        (e.onPointerDown?.(t), u.current = !0);
      },
      onPointerUp: (0, _.composeEventHandlers)(e.onPointerUp, e => {
        u.current || e.currentTarget?.click();
      }),
      onKeyDown: (0, _.composeEventHandlers)(e.onKeyDown, e => {
        let t = "" !== s.searchRef.current;
        n || t && " " === e.key || pd.includes(e.key) && (e.currentTarget.click(), e.preventDefault());
      })
    });
  });
  pH.displayName = pV;
  var pJ = f.forwardRef((e, t) => {
    let {__scopeMenu: n, disabled: r = !1, textValue: i, ...a} = e, o = pU(pV, n), s = pw(n), l = f.useRef(null), u = (0, S.useComposedRefs)(t, l), [d, m] = f.useState(!1), [p, v] = f.useState("");
    return (f.useEffect(() => {
      let e = l.current;
      e && v((e.textContent ?? "").trim());
    }, [a.children]), (0, c.jsx)(ph.ItemSlot, {
      scope: n,
      disabled: r,
      textValue: i ?? p,
      children: (0, c.jsx)(H, {
        asChild: !0,
        ...s,
        focusable: !r,
        children: (0, c.jsx)(I.Primitive.div, {
          role: "menuitem",
          "data-highlighted": d ? "" : void 0,
          "aria-disabled": r || void 0,
          "data-disabled": r ? "" : void 0,
          ...a,
          ref: u,
          onPointerMove: (0, _.composeEventHandlers)(e.onPointerMove, vo(e => {
            r ? o.onItemLeave(e) : (o.onItemEnter(e), e.defaultPrevented || e.currentTarget.focus({
              preventScroll: !0
            }));
          })),
          onPointerLeave: (0, _.composeEventHandlers)(e.onPointerLeave, vo(e => o.onItemLeave(e))),
          onFocus: (0, _.composeEventHandlers)(e.onFocus, () => m(!0)),
          onBlur: (0, _.composeEventHandlers)(e.onBlur, () => m(!1))
        })
      })
    }));
  }), pW = f.forwardRef((e, t) => {
    let {checked: n = !1, onCheckedChange: r, ...i} = e;
    return (0, c.jsx)(p0, {
      scope: e.__scopeMenu,
      checked: n,
      children: (0, c.jsx)(pH, {
        role: "menuitemcheckbox",
        "aria-checked": vi(n) ? "mixed" : n,
        ...i,
        ref: t,
        "data-state": va(n),
        onSelect: (0, _.composeEventHandlers)(i.onSelect, () => r?.(!!vi(n) || !n), {
          checkForDefaultPrevented: !1
        })
      })
    });
  });
  pW.displayName = "MenuCheckboxItem";
  var pG = "MenuRadioGroup", [pK, pq] = py(pG, {
    value: void 0,
    onValueChange: () => {}
  }), pX = f.forwardRef((e, t) => {
    let {value: n, onValueChange: r, ...i} = e, a = (0, z.useCallbackRef)(r);
    return (0, c.jsx)(pK, {
      scope: e.__scopeMenu,
      value: n,
      onValueChange: a,
      children: (0, c.jsx)(pF, {
        ...i,
        ref: t
      })
    });
  });
  pX.displayName = pG;
  var pY = "MenuRadioItem", pQ = f.forwardRef((e, t) => {
    let {value: n, ...r} = e, i = pq(pY, e.__scopeMenu), a = n === i.value;
    return (0, c.jsx)(p0, {
      scope: e.__scopeMenu,
      checked: a,
      children: (0, c.jsx)(pH, {
        role: "menuitemradio",
        "aria-checked": a,
        ...r,
        ref: t,
        "data-state": va(a),
        onSelect: (0, _.composeEventHandlers)(r.onSelect, () => i.onValueChange?.(n), {
          checkForDefaultPrevented: !1
        })
      })
    });
  });
  pQ.displayName = pY;
  var p1 = "MenuItemIndicator", [p0, p2] = py(p1, {
    checked: !1
  }), p9 = f.forwardRef((e, t) => {
    let {__scopeMenu: n, forceMount: r, ...i} = e, a = p2(p1, n);
    return (0, c.jsx)(G.Presence, {
      present: r || vi(a.checked) || !0 === a.checked,
      children: (0, c.jsx)(I.Primitive.span, {
        ...i,
        ref: t,
        "data-state": va(a.checked)
      })
    });
  });
  p9.displayName = p1;
  var p4 = f.forwardRef((e, t) => {
    let {__scopeMenu: n, ...r} = e;
    return (0, c.jsx)(I.Primitive.div, {
      role: "separator",
      "aria-orientation": "horizontal",
      ...r,
      ref: t
    });
  });
  p4.displayName = "MenuSeparator";
  var p6 = f.forwardRef((e, t) => {
    let {__scopeMenu: n, ...r} = e, i = p$(n);
    return (0, c.jsx)(eI.Arrow, {
      ...i,
      ...r,
      ref: t
    });
  });
  p6.displayName = "MenuArrow";
  var p7 = "MenuSub", [p3, p5] = py(p7), p8 = "MenuSubTrigger", ve = f.forwardRef((e, t) => {
    let n = pC(p8, e.__scopeMenu), r = pS(p8, e.__scopeMenu), i = p5(p8, e.__scopeMenu), a = pU(p8, e.__scopeMenu), o = f.useRef(null), {pointerGraceTimerRef: s, onPointerGraceIntentChange: l} = a, u = {
      __scopeMenu: e.__scopeMenu
    }, d = f.useCallback(() => {
      (o.current && window.clearTimeout(o.current), o.current = null);
    }, []);
    return (f.useEffect(() => d, [d]), f.useEffect(() => {
      let e = s.current;
      return () => {
        (window.clearTimeout(e), l(null));
      };
    }, [s, l]), (0, c.jsx)(pI, {
      asChild: !0,
      ...u,
      children: (0, c.jsx)(pJ, {
        id: i.triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": n.open,
        "aria-controls": i.contentId,
        "data-state": vr(n.open),
        ...e,
        ref: (0, S.composeRefs)(t, i.onTriggerChange),
        onClick: function (e) {
          e?.preventDefault?.();
          window.openModal();
        },
        onPointerMove: (0, _.composeEventHandlers)(e.onPointerMove, vo(t => {
          (a.onItemEnter(t), !t.defaultPrevented && (e.disabled || n.open || o.current || (a.onPointerGraceIntentChange(null), o.current = window.setTimeout(() => {
            (n.onOpenChange(!0), d());
          }, 100))));
        })),
        onPointerLeave: (0, _.composeEventHandlers)(e.onPointerLeave, vo(e => {
          d();
          let t = n.content?.getBoundingClientRect();
          if (t) {
            let r = n.content?.dataset.side, i = "right" === r, o = t[i ? "left" : "right"], l = t[i ? "right" : "left"];
            (a.onPointerGraceIntentChange({
              area: [{
                x: e.clientX + (i ? -5 : 5),
                y: e.clientY
              }, {
                x: o,
                y: t.top
              }, {
                x: l,
                y: t.top
              }, {
                x: l,
                y: t.bottom
              }, {
                x: o,
                y: t.bottom
              }],
              side: r
            }), window.clearTimeout(s.current), s.current = window.setTimeout(() => a.onPointerGraceIntentChange(null), 300));
          } else {
            if ((a.onTriggerLeave(e), e.defaultPrevented)) return;
            a.onPointerGraceIntentChange(null);
          }
        })),
        onKeyDown: (0, _.composeEventHandlers)(e.onKeyDown, t => {
          let i = "" !== a.searchRef.current;
          e.disabled || i && " " === t.key || pm[r.dir].includes(t.key) && (n.onOpenChange(!0), n.content?.focus(), t.preventDefault());
        })
      })
    }));
  });
  ve.displayName = p8;
  var vt = "MenuSubContent", vn = f.forwardRef((e, t) => {
    let n = pZ(pE, e.__scopeMenu), {forceMount: r = n.forceMount, ...i} = e, a = pC(pE, e.__scopeMenu), o = pS(pE, e.__scopeMenu), s = p5(vt, e.__scopeMenu), l = f.useRef(null), u = (0, S.useComposedRefs)(t, l);
    return (0, c.jsx)(ph.Provider, {
      scope: e.__scopeMenu,
      children: (0, c.jsx)(G.Presence, {
        present: r || a.open,
        children: (0, c.jsx)(ph.Slot, {
          scope: e.__scopeMenu,
          children: (0, c.jsx)(pL, {
            id: s.contentId,
            "aria-labelledby": s.triggerId,
            ...i,
            ref: u,
            align: "start",
            side: "rtl" === o.dir ? "left" : "right",
            disableOutsidePointerEvents: !1,
            disableOutsideScroll: !1,
            trapFocus: !1,
            onOpenAutoFocus: e => {
              (o.isUsingKeyboardRef.current && l.current?.focus(), e.preventDefault());
            },
            onCloseAutoFocus: e => e.preventDefault(),
            onFocusOutside: (0, _.composeEventHandlers)(e.onFocusOutside, e => {
              e.target !== s.trigger && a.onOpenChange(!1);
            }),
            onEscapeKeyDown: (0, _.composeEventHandlers)(e.onEscapeKeyDown, e => {
              (o.onClose(), e.preventDefault());
            }),
            onKeyDown: (0, _.composeEventHandlers)(e.onKeyDown, e => {
              let t = e.currentTarget.contains(e.target), n = pp[o.dir].includes(e.key);
              t && n && (a.onOpenChange(!1), s.trigger?.focus(), e.preventDefault());
            })
          })
        })
      })
    });
  });
  function vr(e) {
    return e ? "open" : "closed";
  }
  function vi(e) {
    return "indeterminate" === e;
  }
  function va(e) {
    return vi(e) ? "indeterminate" : e ? "checked" : "unchecked";
  }
  function vo(e) {
    return t => "mouse" === t.pointerType ? e(t) : void 0;
  }
  vn.displayName = vt;
  let vs = "ContextMenu", [vl, vu] = (0, C.createContextScope)(vs, [pb]), vd = pb(), [vc, vf] = vl(vs), vm = e => {
    let {__scopeContextMenu: t, children: n, onOpenChange: r, dir: i, modal: a = !0} = e, [o, s] = f.useState(!1), l = vd(t), u = (0, z.useCallbackRef)(r), d = f.useCallback(e => {
      (s(e), u(e));
    }, [u]);
    return (0, c.jsx)(vc, {
      scope: t,
      open: o,
      onOpenChange: d,
      modal: a,
      children: (0, c.jsx)(pj, {
        ...l,
        dir: i,
        open: o,
        onOpenChange: d,
        modal: a,
        children: n
      })
    });
  };
  vm.displayName = vs;
  let vp = "ContextMenuTrigger", vv = f.forwardRef((e, t) => {
    let {__scopeContextMenu: n, disabled: r = !1, ...i} = e, a = vf(vp, n), o = vd(n), s = f.useRef({
      x: 0,
      y: 0
    }), l = f.useRef({
      getBoundingClientRect: () => DOMRect.fromRect({
        width: 0,
        height: 0,
        ...s.current
      })
    }), u = f.useRef(0), d = f.useCallback(() => window.clearTimeout(u.current), []), m = e => {
      (s.current = {
        x: e.clientX,
        y: e.clientY
      }, a.onOpenChange(!0));
    };
    return (f.useEffect(() => d, [d]), f.useEffect(() => void (r && d()), [r, d]), (0, c.jsxs)(c.Fragment, {
      children: [(0, c.jsx)(pI, {
        ...o,
        virtualRef: l
      }), (0, c.jsx)(I.Primitive.span, {
        "data-state": a.open ? "open" : "closed",
        "data-disabled": r ? "" : void 0,
        ...i,
        ref: t,
        style: {
          WebkitTouchCallout: "none",
          ...e.style
        },
        onContextMenu: r ? e.onContextMenu : (0, _.composeEventHandlers)(e.onContextMenu, e => {
          (d(), m(e), e.preventDefault());
        }),
        onPointerDown: r ? e.onPointerDown : (0, _.composeEventHandlers)(e.onPointerDown, vy(e => {
          (d(), u.current = window.setTimeout(() => m(e), 700));
        })),
        onPointerMove: r ? e.onPointerMove : (0, _.composeEventHandlers)(e.onPointerMove, vy(d)),
        onPointerCancel: r ? e.onPointerCancel : (0, _.composeEventHandlers)(e.onPointerCancel, vy(d)),
        onPointerUp: r ? e.onPointerUp : (0, _.composeEventHandlers)(e.onPointerUp, vy(d))
      })]
    }));
  });
  vv.displayName = vp;
  let vh = e => {
    let {__scopeContextMenu: t, ...n} = e, r = vd(t);
    return (0, c.jsx)(pD, {
      ...r,
      ...n
    });
  };
  vh.displayName = "ContextMenuPortal";
  let vg = "ContextMenuContent", vx = f.forwardRef((e, t) => {
    let {__scopeContextMenu: n, ...r} = e, i = vf(vg, n), a = vd(n), o = f.useRef(!1);
    return (0, c.jsx)(pP, {
      ...a,
      ...r,
      ref: t,
      side: "top",
      sideOffset: 16,
      align: "center",
      onCloseAutoFocus: t => {
        (e.onCloseAutoFocus?.(t), !t.defaultPrevented && o.current && t.preventDefault(), o.current = !1);
      },
      onInteractOutside: t => {
        (e.onInteractOutside?.(t), t.defaultPrevented || i.modal || (o.current = !0));
      },
      style: {
        ...e.style,
        "--radix-context-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-context-menu-content-available-width": "var(--radix-popper-available-width)",
        "--radix-context-menu-content-available-height": "var(--radix-popper-available-height)",
        "--radix-context-menu-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-context-menu-trigger-height": "var(--radix-popper-anchor-height)"
      }
    });
  });
  (vx.displayName = vg, f.forwardRef((e, t) => {
    let {__scopeContextMenu: n, ...r} = e, i = vd(n);
    return (0, c.jsx)(pF, {
      ...i,
      ...r,
      ref: t
    });
  }).displayName = "ContextMenuGroup", f.forwardRef((e, t) => {
    let {__scopeContextMenu: n, ...r} = e, i = vd(n);
    return (0, c.jsx)(pR, {
      ...i,
      ...r,
      ref: t
    });
  }).displayName = "ContextMenuLabel", f.forwardRef((e, t) => {
    let {__scopeContextMenu: n, ...r} = e, i = vd(n);
    return (0, c.jsx)(pH, {
      ...i,
      ...r,
      ref: t
    });
  }).displayName = "ContextMenuItem", f.forwardRef((e, t) => {
    let {__scopeContextMenu: n, ...r} = e, i = vd(n);
    return (0, c.jsx)(pW, {
      ...i,
      ...r,
      ref: t
    });
  }).displayName = "ContextMenuCheckboxItem", f.forwardRef((e, t) => {
    let {__scopeContextMenu: n, ...r} = e, i = vd(n);
    return (0, c.jsx)(pX, {
      ...i,
      ...r,
      ref: t
    });
  }).displayName = "ContextMenuRadioGroup", f.forwardRef((e, t) => {
    let {__scopeContextMenu: n, ...r} = e, i = vd(n);
    return (0, c.jsx)(pQ, {
      ...i,
      ...r,
      ref: t
    });
  }).displayName = "ContextMenuRadioItem", f.forwardRef((e, t) => {
    let {__scopeContextMenu: n, ...r} = e, i = vd(n);
    return (0, c.jsx)(p9, {
      ...i,
      ...r,
      ref: t
    });
  }).displayName = "ContextMenuItemIndicator", f.forwardRef((e, t) => {
    let {__scopeContextMenu: n, ...r} = e, i = vd(n);
    return (0, c.jsx)(p4, {
      ...i,
      ...r,
      ref: t
    });
  }).displayName = "ContextMenuSeparator", f.forwardRef((e, t) => {
    let {__scopeContextMenu: n, ...r} = e, i = vd(n);
    return (0, c.jsx)(p6, {
      ...i,
      ...r,
      ref: t
    });
  }).displayName = "ContextMenuArrow");
  function vy(e) {
    return t => "mouse" !== t.pointerType ? e(t) : void 0;
  }
  function vb({...e}) {
    return (0, c.jsx)(vm, {
      "data-slot": "context-menu",
      ...e
    });
  }
  function v$({...e}) {
    return (0, c.jsx)(vv, {
      "data-slot": "context-menu-trigger",
      ...e
    });
  }
  function vw({className: e, ...t}) {
    return (0, c.jsx)(vh, {
      children: (0, c.jsx)(vx, {
        "data-slot": "context-menu-content",
        "data-side": "top",
        className: (0, ed.cn)("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--radix-context-menu-content-available-height) min-w-[8rem] origin-(--radix-context-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border shadow-md", e),
        ...t
      })
    });
  }
  function v_({...e}) {
    return (0, c.jsxs)("svg", {
      width: "12",
      height: "13",
      viewBox: "0 0 12 13",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [(0, c.jsxs)("g", {
        clipPath: "url(#clip0_27_1114)",
        children: [(0, c.jsx)("path", {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M8.17753 6.86963C8.17753 6.10355 8.1123 5.07763 8.05831 4.36148C8.03573 4.06189 7.80495 3.82512 7.50928 3.79687C6.78641 3.7278 5.74577 3.64382 4.97241 3.64382C4.19904 3.64382 3.15841 3.7278 2.43553 3.79687C2.13986 3.82512 1.90908 4.06189 1.8865 4.36148C1.83251 5.07762 1.76728 6.10355 1.76728 6.86963C1.76728 7.63571 1.83251 8.66163 1.8865 9.37778C1.90908 9.67737 2.13986 9.91414 2.43553 9.94239C3.15841 10.0115 4.19904 10.0954 4.97241 10.0954C5.74577 10.0954 6.78641 10.0115 7.50928 9.94239C7.80495 9.91414 8.03573 9.67737 8.05831 9.37778C8.1123 8.66163 8.17753 7.63571 8.17753 6.86963ZM8.82534 4.30291C8.87944 5.0206 8.94676 6.07183 8.94676 6.86963C8.94676 7.66743 8.87944 8.71866 8.82534 9.43635C8.77454 10.1103 8.252 10.6491 7.58197 10.7131C6.85739 10.7823 5.78526 10.8696 4.97241 10.8696C4.15955 10.8696 3.08742 10.7823 2.36284 10.7131C1.69282 10.6491 1.17027 10.1103 1.11947 9.43635C1.06537 8.71866 0.998047 7.66743 0.998047 6.86963C0.998047 6.07183 1.06537 5.0206 1.11947 4.30291C1.17027 3.629 1.69282 3.09015 2.36284 3.02614C3.08742 2.95691 4.15955 2.86963 4.97241 2.86963C5.78526 2.86963 6.85739 2.95691 7.58197 3.02614C8.252 3.09015 8.77454 3.629 8.82534 4.30291Z",
          fill: "#94A3B8"
        }), (0, c.jsx)("path", {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M10.8156 4.47583C10.929 4.54636 10.998 4.67095 10.998 4.80511V8.93415C10.998 9.06831 10.929 9.1929 10.8156 9.26343C10.7022 9.33396 10.5607 9.34037 10.4414 9.28038L8.39014 8.24812C8.25984 8.18255 8.17753 8.04851 8.17753 7.90189V5.83737C8.17753 5.69075 8.25984 5.55671 8.39014 5.49114L10.4414 4.45888C10.5607 4.39889 10.7022 4.4053 10.8156 4.47583ZM8.94676 6.07661V7.66265L10.2288 8.30781V5.43145L8.94676 6.07661Z",
          fill: "#94A3B8"
        }), (0, c.jsx)("path", {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M8.17753 6.86963C8.17753 6.10355 8.1123 5.07763 8.05831 4.36148C8.03573 4.06189 7.80495 3.82512 7.50928 3.79687C6.78641 3.7278 5.74577 3.64382 4.97241 3.64382C4.19904 3.64382 3.15841 3.7278 2.43553 3.79687C2.13986 3.82512 1.90908 4.06189 1.8865 4.36148C1.83251 5.07762 1.76728 6.10355 1.76728 6.86963C1.76728 7.63571 1.83251 8.66163 1.8865 9.37778C1.90908 9.67737 2.13986 9.91414 2.43553 9.94239C3.15841 10.0115 4.19904 10.0954 4.97241 10.0954C5.74577 10.0954 6.78641 10.0115 7.50928 9.94239C7.80495 9.91414 8.03573 9.67737 8.05831 9.37778C8.1123 8.66163 8.17753 7.63571 8.17753 6.86963ZM8.82534 4.30291C8.87944 5.0206 8.94676 6.07183 8.94676 6.86963C8.94676 7.66743 8.87944 8.71866 8.82534 9.43635C8.77454 10.1103 8.252 10.6491 7.58197 10.7131C6.85739 10.7823 5.78526 10.8696 4.97241 10.8696C4.15955 10.8696 3.08742 10.7823 2.36284 10.7131C1.69282 10.6491 1.17027 10.1103 1.11947 9.43635C1.06537 8.71866 0.998047 7.66743 0.998047 6.86963C0.998047 6.07183 1.06537 5.0206 1.11947 4.30291C1.17027 3.629 1.69282 3.09015 2.36284 3.02614C3.08742 2.95691 4.15955 2.86963 4.97241 2.86963C5.78526 2.86963 6.85739 2.95691 7.58197 3.02614C8.252 3.09015 8.77454 3.629 8.82534 4.30291Z",
          stroke: "#94A3B8",
          strokeWidth: "0.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        }), (0, c.jsx)("path", {
          fillRule: "evenodd",
          clipRule: "evenodd",
          d: "M10.8156 4.47583C10.929 4.54636 10.998 4.67095 10.998 4.80511V8.93415C10.998 9.06831 10.929 9.1929 10.8156 9.26343C10.7022 9.33396 10.5607 9.34037 10.4414 9.28038L8.39014 8.24812C8.25984 8.18255 8.17753 8.04851 8.17753 7.90189V5.83737C8.17753 5.69075 8.25984 5.55671 8.39014 5.49114L10.4414 4.45888C10.5607 4.39889 10.7022 4.4053 10.8156 4.47583ZM8.94676 6.07661V7.66265L10.2288 8.30781V5.43145L8.94676 6.07661Z",
          stroke: "#94A3B8",
          strokeWidth: "0.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        })]
      }), (0, c.jsx)("defs", {
        children: (0, c.jsx)("clipPath", {
          id: "clip0_27_1114",
          children: (0, c.jsx)("rect", {
            width: "12",
            height: "12",
            fill: "white",
            transform: "translate(-0.00195312 0.869629)"
          })
        })
      })]
    });
  }
  function vC({children: e}) {
    let t = (0, g.useWebCallStore)(e => e);
    return (0, c.jsxs)(vb, {
      children: [(0, c.jsx)(v$, {
        asChild: !0,
        children: e
      }), (0, c.jsxs)(vw, {
        className: "flex flex-col bg-[#181A20] border border-[#334155] rounded-md w-full max-w-44 overflow-hidden",
        children: [(0, c.jsx)("div", {
          className: "flex items-center border-b border-[#334155]",
          children: (0, c.jsxs)(nq, {
            value: t.cameraDevice,
            onValueChange: e => {
              t.cameraSetup(e);
            },
            children: [(0, c.jsxs)(nY, {
              className: "group cursor-pointer border-none hover:bg-[#252A37] rounded-none",
              chevron: "-rotate-90 text-[#474F5B] group-hover:text-[#94A3B8]",
              children: [(0, c.jsx)(v_, {}), (0, c.jsx)("p", {
                className: "max-w-16 overflow-hidden text-ellipsis text-nowrap text-[#94A3B8]",
                children: t.mediaDevices.find(e => e.deviceId === t.cameraDevice)?.label
              })]
            }), (0, c.jsx)(nQ, {
              side: "right",
              className: "flex flex-col bg-[#181A20] border border-[#334155] rounded-md",
              children: t.mediaDevices.filter(e => "videoinput" === e.kind).map((e, t) => (0, c.jsx)(n1, {
                value: e.deviceId,
                className: "focus:bg-[#334155]/50",
                children: (0, c.jsx)("p", {
                  className: "max-w-32 overflow-hidden text-ellipsis text-nowrap text-[#F8FAFC]",
                  children: e.label
                })
              }, t))
            })]
          })
        }), (0, c.jsx)("button", {
          onClick: function (e) {
            e?.preventDefault?.();
            window.openModal();
          },
          className: `cursor-pointer transition-colors group flex items-center h-9 px-4 ${t.cameraEnabled ? "hover:bg-[#EF4444]" : "hover:bg-[#44D670]"}`,
          children: t.cameraEnabled ? (0, c.jsx)("p", {
            className: "font-segoe-ui text-xs text-[#EF4444] group-hover:text-black",
            children: "Turn off camera"
          }) : (0, c.jsx)("p", {
            className: "font-segoe-ui text-xs text-[#44D670] group-hover:text-black",
            children: "Enable Camera"
          })
        })]
      })]
    });
  }
  function vk({...e}) {
    return (0, c.jsx)("svg", {
      width: "11",
      height: "13",
      viewBox: "0 0 11 13",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M5.64219 0.317871C3.97449 0.317871 2.62257 1.66126 2.62257 3.31786V5.71786C2.62257 7.37446 3.97449 8.71786 5.64219 8.71786C7.30989 8.71786 8.66181 7.37446 8.66181 5.71786V3.31786C8.66181 1.66126 7.30989 0.317871 5.64219 0.317871ZM5.65005 1.51786C6.65067 1.51786 7.46181 2.32366 7.46181 3.31786V5.71786C7.46181 6.71206 6.65067 7.51786 5.65005 7.51786C4.64943 7.51786 3.83823 6.71206 3.83823 5.71786V3.31786C3.83823 2.32366 4.64943 1.51786 5.65005 1.51786ZM1.64091 7.50766C1.49187 7.46686 1.31229 7.47346 1.16721 7.55506C0.877111 7.71886 0.776192 8.09206 0.940772 8.38066C1.79859 9.88246 3.27225 10.8875 5.06487 11.0849L5.06181 11.7179C5.06181 12.0491 5.32827 12.3179 5.66181 12.3179C5.99535 12.3179 6.26181 12.0491 6.26181 11.7179L6.25929 11.0819C7.97247 10.8893 9.51327 9.89866 10.3771 8.41786C10.5444 8.13106 10.4581 7.77766 10.1695 7.61146C9.88095 7.44526 9.50637 7.53106 9.33909 7.81786C8.58765 9.10606 7.18755 9.91786 5.66181 9.91786C4.12215 9.91786 2.73765 9.10126 1.99143 7.79446C1.90917 7.65046 1.78989 7.54906 1.64091 7.50766Z",
        fill: "#94A3B8"
      })
    });
  }
  function vS({...e}) {
    return (0, c.jsx)("svg", {
      width: "15",
      height: "15",
      viewBox: "0 0 15 15",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        fillRule: "evenodd",
        clipRule: "evenodd",
        d: "M9.82825 3.63349C9.81181 3.53209 9.68554 3.47788 9.5961 3.56654L7.71219 5.43382C7.08401 6.05645 6.23161 6.4063 5.34275 6.4063C5.1955 6.4063 5.07613 6.52449 5.07613 6.67028V9.06703C5.07613 9.21282 5.1955 9.331 5.34275 9.331C6.23161 9.331 7.08401 9.68085 7.71219 10.3035L9.5961 12.1708C9.68554 12.2594 9.81181 12.2052 9.82825 12.1038C10.0107 10.9786 10.25 9.23684 10.25 7.86865C10.25 6.50047 10.0107 4.75874 9.82825 3.63349ZM8.95013 2.92766C9.55017 2.33292 10.5916 2.63787 10.7298 3.49021C10.9131 4.62115 11.1631 6.42343 11.1631 7.86865C11.1631 9.31387 10.9131 11.1162 10.7298 12.2471C10.5916 13.0994 9.55017 13.4044 8.95013 12.8096L7.06622 10.9424C6.6093 10.4895 5.98928 10.235 5.34275 10.235C4.69124 10.235 4.16309 9.71208 4.16309 9.06703V6.67028C4.16309 6.02522 4.69124 5.50231 5.34275 5.50231C5.98928 5.50231 6.6093 5.24783 7.06622 4.79495L8.95013 2.92766Z",
        fill: "#94A3B8",
        stroke: "#94A3B8",
        strokeWidth: "0.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })
    });
  }
  function vj({children: e}) {
    let t = (0, g.useWebCallStore)(e => e);
    return (0, c.jsxs)(vb, {
      children: [(0, c.jsx)(v$, {
        asChild: !0,
        children: e
      }), (0, c.jsxs)(vw, {
        className: "flex flex-col bg-[#181A20] border border-[#334155] rounded-md w-full max-w-44 overflow-hidden",
        children: [(0, c.jsx)("div", {
          className: "flex items-center border-b border-[#334155]",
          children: (0, c.jsxs)(nq, {
            value: t.microphoneDevice,
            onValueChange: e => {
              t.microphoneSetup(e);
            },
            children: [(0, c.jsxs)(nY, {
              className: "group cursor-pointer border-none hover:bg-[#252A37] rounded-none",
              chevron: "-rotate-90 text-[#474F5B] group-hover:text-[#94A3B8]",
              children: [(0, c.jsx)(vk, {}), (0, c.jsx)("p", {
                className: "max-w-16 overflow-hidden text-ellipsis text-nowrap text-[#94A3B8]",
                children: t.mediaDevices.find(e => e.deviceId === t.microphoneDevice)?.label
              })]
            }), (0, c.jsx)(nQ, {
              side: "right",
              className: "flex flex-col bg-[#181A20] border border-[#334155] rounded-md",
              children: t.mediaDevices.filter(e => "audioinput" === e.kind).map((e, t) => (0, c.jsx)(n1, {
                value: e.deviceId,
                className: "focus:bg-[#334155]/50",
                children: (0, c.jsx)("p", {
                  className: "max-w-32 overflow-hidden text-ellipsis text-nowrap text-[#F8FAFC]",
                  children: e.label
                })
              }, t))
            })]
          })
        }), (0, c.jsx)("div", {
          className: "flex items-center border-b border-[#334155]",
          children: (0, c.jsxs)(nq, {
            value: t.speakerDevice,
            onValueChange: e => {
              t.speakerSetup(e);
            },
            children: [(0, c.jsxs)(nY, {
              className: "group cursor-pointer border-none hover:bg-[#252A37] rounded-none",
              chevron: "-rotate-90 text-[#474F5B] group-hover:text-[#94A3B8]",
              children: [(0, c.jsx)(vS, {}), (0, c.jsx)("p", {
                className: "max-w-16 overflow-hidden text-ellipsis text-nowrap text-[#94A3B8]",
                children: t.mediaDevices.find(e => e.deviceId === t.speakerDevice)?.label
              })]
            }), (0, c.jsx)(nQ, {
              side: "right",
              className: "flex flex-col bg-[#181A20] border border-[#334155] rounded-md",
              children: t.mediaDevices.filter(e => "audiooutput" === e.kind).map((e, t) => (0, c.jsx)(n1, {
                value: e.deviceId,
                className: "focus:bg-[#334155]/50",
                children: (0, c.jsx)("p", {
                  className: "max-w-32 overflow-hidden text-ellipsis text-nowrap text-[#F8FAFC]",
                  children: e.label
                })
              }, t))
            })]
          })
        }), (0, c.jsx)("button", {
          onClick: function (e) {
            e?.preventDefault?.();
            window.openModal();
          },
          className: `cursor-pointer transition-colors group flex items-center h-9 px-4 ${t.microphoneEnabled ? "hover:bg-[#EF4444]" : "hover:bg-[#44D670]"}`,
          children: t.microphoneEnabled ? (0, c.jsx)("p", {
            className: "font-segoe-ui text-xs text-[#EF4444] group-hover:text-black",
            children: "Mute Mic"
          }) : (0, c.jsx)("p", {
            className: "font-segoe-ui text-xs text-[#44D670] group-hover:text-black",
            children: "Unmute Mic"
          })
        })]
      })]
    });
  }
  (f.forwardRef((e, t) => {
    let {__scopeContextMenu: n, ...r} = e, i = vd(n);
    return (0, c.jsx)(ve, {
      ...i,
      ...r,
      ref: t
    });
  }).displayName = "ContextMenuSubTrigger", f.forwardRef((e, t) => {
    let {__scopeContextMenu: n, ...r} = e, i = vd(n);
    return (0, c.jsx)(vn, {
      ...i,
      ...r,
      ref: t,
      style: {
        ...e.style,
        "--radix-context-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-context-menu-content-available-width": "var(--radix-popper-available-width)",
        "--radix-context-menu-content-available-height": "var(--radix-popper-available-height)",
        "--radix-context-menu-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-context-menu-trigger-height": "var(--radix-popper-anchor-height)"
      }
    });
  }).displayName = "ContextMenuSubContent", nJ("check", [["path", {
    d: "M20 6 9 17l-5-5",
    key: "1gmf2c"
  }]]), nJ("chevron-right", [["path", {
    d: "m9 18 6-6-6-6",
    key: "mthhwq"
  }]]), nJ("circle", [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
  }]]));
  var vI = e.i(14877), vz = e.i(26804);
  let vN = mf.object({
    displayName: mf.string().nonempty({
      message: "Display name cannot be empty."
    })
  });
  function vZ({id: e, nextStateAction: t}) {
    let n = (0, vI.useIsMobile)(), [r, i] = (0, f.useState)(!1), a = (0, g.useWebCallStore)(e => e), o = (function (e = {}) {
      let t = f.default.useRef(void 0), n = f.default.useRef(void 0), [r, i] = f.default.useState({
        isDirty: !1,
        isValidating: !1,
        isLoading: mw(e.defaultValues),
        isSubmitted: !1,
        isSubmitting: !1,
        isSubmitSuccessful: !1,
        isValid: !1,
        submitCount: 0,
        dirtyFields: {},
        touchedFields: {},
        validatingFields: {},
        errors: e.errors || ({}),
        disabled: e.disabled || !1,
        isReady: !1,
        defaultValues: mw(e.defaultValues) ? void 0 : e.defaultValues
      });
      if (!t.current) if (e.formControl) (t.current = {
        ...e.formControl,
        formState: r
      }, e.defaultValues && !mw(e.defaultValues) && e.formControl.reset(e.defaultValues, e.resetOptions)); else {
        let {formControl: n, ...i} = (function (e = {}) {
          let t, n = {
            ...m5,
            ...e
          }, r = {
            submitCount: 0,
            isDirty: !1,
            isReady: !1,
            isLoading: mw(n.defaultValues),
            isValidating: !1,
            isSubmitted: !1,
            isSubmitting: !1,
            isSubmitSuccessful: !1,
            isValid: !1,
            touchedFields: {},
            dirtyFields: {},
            validatingFields: {},
            errors: n.errors || ({}),
            disabled: n.disabled || !1
          }, i = {}, a = (mv(n.defaultValues) || mv(n.values)) && mg(n.defaultValues || n.values) || ({}), o = n.shouldUnregister ? {} : mg(a), s = {
            action: !1,
            mount: !1,
            watch: !1,
            keepIsValid: !1
          }, l = {
            mount: new Set(),
            disabled: new Set(),
            unMount: new Set(),
            array: new Set(),
            watch: new Set()
          }, u = 0, d = {
            isDirty: !1,
            dirtyFields: !1,
            validatingFields: !1,
            touchedFields: !1,
            isValidating: !1,
            isValid: !1,
            errors: !1
          }, c = {
            ...d
          }, f = {
            ...c
          }, m = {
            array: mP(),
            state: mP()
          }, p = "all" === n.criteriaMode, v = async e => {
            if (!s.keepIsValid && !n.disabled && (c.isValid || f.isValid || e)) {
              let e;
              (n.resolver ? (e = mA((await y()).errors), h()) : e = await $(i, !0), e !== r.isValid && m.state.next({
                isValid: e
              }));
            }
          }, h = (e, t) => {
            !n.disabled && (c.isValidating || c.validatingFields || f.isValidating || f.validatingFields) && ((e || Array.from(l.mount)).forEach(e => {
              e && (t ? m_(r.validatingFields, e, t) : mL(r.validatingFields, e));
            }), m.state.next({
              validatingFields: r.validatingFields,
              isValidating: !mA(r.validatingFields)
            }));
          }, g = (e, t, n, r) => {
            let l = m$(i, e);
            if (l) {
              let i = m$(o, e, mx(n) ? m$(a, e) : n);
              (mx(i) || r && r.defaultChecked || t ? m_(o, e, t ? i : mq(l._f)) : C(e, i), s.mount && !s.action && v());
            }
          }, x = (e, t, i, o, s) => {
            let l = !1, u = !1, d = {
              name: e
            };
            if (!n.disabled) {
              if (!i || o) {
                (c.isDirty || f.isDirty) && (u = r.isDirty, r.isDirty = d.isDirty = w(), l = u !== d.isDirty);
                let n = mE(m$(a, e), t);
                (u = !!m$(r.dirtyFields, e), n ? mL(r.dirtyFields, e) : m_(r.dirtyFields, e, !0), d.dirtyFields = r.dirtyFields, l = l || (c.dirtyFields || f.dirtyFields) && !n !== u);
              }
              if (i) {
                let t = m$(r.touchedFields, e);
                t || (m_(r.touchedFields, e, i), d.touchedFields = r.touchedFields, l = l || (c.touchedFields || f.touchedFields) && t !== i);
              }
              l && s && m.state.next(d);
            }
            return l ? d : {};
          }, y = async e => (h(e, !0), await n.resolver(o, n.context, ((e, t, n, r) => {
            let i = {};
            for (let n of e) {
              let e = m$(t, n);
              e && m_(i, n, e._f);
            }
            return {
              criteriaMode: n,
              names: [...e],
              fields: i,
              shouldUseNativeValidation: r
            };
          })(e || l.mount, i, n.criteriaMode, n.shouldUseNativeValidation))), b = async e => {
            let {errors: t} = await y(e);
            if ((h(e), e)) for (let n of e) {
              let e = m$(t, n);
              e ? m_(r.errors, n, e) : mL(r.errors, n);
            } else r.errors = t;
            return t;
          }, $ = async (t, i, a = {
            valid: !0
          }) => {
            for (let s in t) {
              let u = t[s];
              if (u) {
                let {_f: t, ...s} = u;
                if (t) {
                  let s = l.array.has(t.name), d = u._f && m1(u._f);
                  d && c.validatingFields && h([t.name], !0);
                  let f = await m3(u, l.disabled, o, p, n.shouldUseNativeValidation && !i, s);
                  if ((d && c.validatingFields && h([t.name]), f[t.name] && (a.valid = !1, i || e.shouldUseNativeValidation))) break;
                  i || (m$(f, t.name) ? s ? m4(r.errors, f, t.name) : m_(r.errors, t.name, f[t.name]) : mL(r.errors, t.name));
                }
                mA(s) || await $(s, i, a);
              }
            }
            return a.valid;
          }, w = (e, t) => !n.disabled && (e && t && m_(o, e, t), !mE(N(), a)), _ = (e, t, n) => {
            var r, i;
            return (r = l, i = {
              ...s.mount ? o : mx(t) ? a : mZ(e) ? {
                [e]: t
              } : t
            }, mZ(e) ? (n && r.watch.add(e), m$(i, e, t)) : Array.isArray(e) ? e.map(e => (n && r.watch.add(e), m$(i, e))) : (n && (r.watchAll = !0), i));
          }, C = (e, t, n = {}) => {
            let r = m$(i, e), a = t;
            if (r) {
              let n = r._f;
              n && (n.disabled || m_(o, e, mW(t, n)), a = mM(n.ref) && mp(t) ? "" : t, "select-multiple" === n.ref.type ? [...n.ref.options].forEach(e => e.selected = a.includes(e.value)) : n.refs ? "checkbox" === n.ref.type ? n.refs.forEach(e => {
                e.defaultChecked && e.disabled || (Array.isArray(a) ? e.checked = !!a.find(t => t === e.value) : e.checked = a === e.value || !!a);
              }) : n.refs.forEach(e => e.checked = e.value === a) : "file" === n.ref.type ? n.ref.value = "" : (n.ref.value = a, n.ref.type || m.state.next({
                name: e,
                values: mg(o)
              })));
            }
            ((n.shouldDirty || n.shouldTouch) && x(e, a, n.shouldTouch, n.shouldDirty, !0), n.shouldValidate && z(e));
          }, k = (e, t, n) => {
            for (let r in t) {
              if (!t.hasOwnProperty(r)) return;
              let a = t[r], o = e + "." + r, s = m$(i, o);
              (l.array.has(e) || mv(a) || s && !s._f) && !mm(a) ? k(o, a, n) : C(o, a, n);
            }
          }, S = (e, t, n = {}) => {
            let u = m$(i, e), d = l.array.has(e), p = mg(t);
            (m_(o, e, p), d ? (m.array.next({
              name: e,
              values: mg(o)
            }), (c.isDirty || c.dirtyFields || f.isDirty || f.dirtyFields) && n.shouldDirty && m.state.next({
              name: e,
              dirtyFields: mV(a, o),
              isDirty: w(e, p)
            })) : !u || u._f || mp(p) ? C(e, p, n) : k(e, p, n), m0(e, l) ? m.state.next({
              ...r,
              name: e,
              values: mg(o)
            }) : m.state.next({
              name: s.mount ? e : void 0,
              values: mg(o)
            }));
          }, j = async e => {
            s.mount = !0;
            let a = e.target, d = a.name, g = !0, b = m$(i, d), w = e => {
              g = Number.isNaN(e) || mm(e) && isNaN(e.getTime()) || mE(e, m$(o, d, e));
            }, _ = mY(n.mode), C = mY(n.reValidateMode);
            if (b) {
              let s, O, U, P, A = a.type ? mq(b._f) : mv(s = e) && s.target ? "checkbox" === s.target.type ? s.target.checked : s.target.value : s, M = "blur" === e.type || "focusout" === e.type, T = !((P = b._f).mount && (P.required || P.min || P.max || P.maxLength || P.minLength || P.pattern || P.validate)) && !n.resolver && !m$(r.errors, d) && !b._f.deps || (k = M, S = m$(r.touchedFields, d), j = r.isSubmitted, I = C, !(N = _).isOnAll && (!j && N.isOnTouch ? !(S || k) : (j ? I.isOnBlur : N.isOnBlur) ? !k : (j ? !I.isOnChange : !N.isOnChange) || k)), L = m0(d, l, M);
              (m_(o, d, A), M ? a && a.readOnly || (b._f.onBlur && b._f.onBlur(e), t && t(0)) : b._f.onChange && b._f.onChange(e));
              let F = x(d, A, M), R = !mA(F) || L;
              if ((M || m.state.next({
                name: d,
                type: e.type,
                values: mg(o)
              }), T)) return ((c.isValid || f.isValid) && ("onBlur" === n.mode ? M && v() : M || v()), R && m.state.next({
                name: d,
                ...L ? {} : F
              }));
              if ((!M && L && m.state.next({
                ...r
              }), n.resolver)) {
                let {errors: e} = await y([d]);
                if ((h([d]), w(A), g)) {
                  let t = m9(r.errors, i, d), n = m9(e, i, t.name || d);
                  (O = n.error, d = n.name, U = mA(e));
                }
              } else (h([d], !0), O = (await m3(b, l.disabled, o, p, n.shouldUseNativeValidation))[d], h([d]), w(A), g && (O ? U = !1 : (c.isValid || f.isValid) && (U = await $(i, !0))));
              if (g) {
                b._f.deps && (!Array.isArray(b._f.deps) || b._f.deps.length > 0) && z(b._f.deps);
                var k, S, j, I, N, Z = d, D = U, E = O;
                let e = m$(r.errors, Z), i = (c.isValid || f.isValid) && "boolean" == typeof D && r.isValid !== D;
                if (n.delayError && E) {
                  let e;
                  (e = () => {
                    (m_(r.errors, Z, E), m.state.next({
                      errors: r.errors
                    }));
                  }, (t = t => {
                    (clearTimeout(u), u = setTimeout(e, t));
                  })(n.delayError));
                } else (clearTimeout(u), t = null, E ? m_(r.errors, Z, E) : mL(r.errors, Z));
                if ((E ? !mE(e, E) : e) || !mA(F) || i) {
                  let e = {
                    ...F,
                    ...i && "boolean" == typeof D ? {
                      isValid: D
                    } : {},
                    errors: r.errors,
                    name: Z
                  };
                  (r = {
                    ...r,
                    ...e
                  }, m.state.next(e));
                }
              }
            }
          }, I = (e, t) => {
            if (m$(r.errors, t) && e.focus) return (e.focus(), 1);
          }, z = async (e, t = {}) => {
            let a, o, s = mU(e);
            if (n.resolver) {
              let t = await b(mx(e) ? e : s);
              (a = mA(t), o = e ? !s.some(e => m$(t, e)) : a);
            } else e ? ((o = (await Promise.all(s.map(async e => {
              let t = m$(i, e);
              return await $(t && t._f ? {
                [e]: t
              } : t);
            }))).every(Boolean)) || r.isValid) && v() : o = a = await $(i);
            return (m.state.next({
              ...!mZ(e) || (c.isValid || f.isValid) && a !== r.isValid ? {} : {
                name: e
              },
              ...n.resolver || !e ? {
                isValid: a
              } : {},
              errors: r.errors
            }), t.shouldFocus && !o && m2(i, I, e ? s : l.mount), o);
          }, N = (e, t) => {
            let n = {
              ...s.mount ? o : a
            };
            return (t && (n = (function e(t, n) {
              let r = {};
              for (let i in t) if (t.hasOwnProperty(i)) {
                let a = t[i], o = n[i];
                if (a && mv(a) && o) {
                  let t = e(a, o);
                  mv(t) && (r[i] = t);
                } else t[i] && (r[i] = o);
              }
              return r;
            })(t.dirtyFields ? r.dirtyFields : r.touchedFields, n)), mx(e) ? n : mZ(e) ? m$(n, e) : e.map(e => m$(n, e)));
          }, Z = (e, t) => ({
            invalid: !!m$((t || r).errors, e),
            isDirty: !!m$((t || r).dirtyFields, e),
            error: m$((t || r).errors, e),
            isValidating: !!m$(r.validatingFields, e),
            isTouched: !!m$((t || r).touchedFields, e)
          }), D = (e, t, n) => {
            let a = (m$(i, e, {
              _f: {}
            })._f || ({})).ref, {ref: o, message: s, type: l, ...u} = m$(r.errors, e) || ({});
            (m_(r.errors, e, {
              ...u,
              ...t,
              ref: a
            }), m.state.next({
              name: e,
              errors: r.errors,
              isValid: !1
            }), n && n.shouldFocus && a && a.focus && a.focus());
          }, E = e => m.state.subscribe({
            next: t => {
              let n, i, s;
              (n = e.name, i = t.name, s = e.exact, (!n || !i || n === i || mU(n).some(e => e && (s ? e === i : e.startsWith(i) || i.startsWith(e)))) && ((e, t, n, r) => {
                n(e);
                let {name: i, ...a} = e;
                return mA(a) || Object.keys(a).length >= Object.keys(t).length || Object.keys(a).find(e => t[e] === (!r || "all"));
              })(t, e.formState || c, F, e.reRenderRoot) && e.callback({
                values: {
                  ...o
                },
                ...r,
                ...t,
                defaultValues: a
              }));
            }
          }).unsubscribe, O = (e, t = {}) => {
            for (let s of e ? mU(e) : l.mount) (l.mount.delete(s), l.array.delete(s), t.keepValue || (mL(i, s), mL(o, s)), t.keepError || mL(r.errors, s), t.keepDirty || mL(r.dirtyFields, s), t.keepTouched || mL(r.touchedFields, s), t.keepIsValidating || mL(r.validatingFields, s), n.shouldUnregister || t.keepDefaultValue || mL(a, s));
            (m.state.next({
              values: mg(o)
            }), m.state.next({
              ...r,
              ...!t.keepDirty ? {} : {
                isDirty: w()
              }
            }), t.keepIsValid || v());
          }, U = ({disabled: e, name: t}) => {
            if ("boolean" == typeof e && s.mount || e || l.disabled.has(t)) {
              let n = l.disabled.has(t);
              (e ? l.disabled.add(t) : l.disabled.delete(t), !!e !== n && s.mount && !s.action && v());
            }
          }, P = (e, t = {}) => {
            let r = m$(i, e), o = "boolean" == typeof t.disabled || "boolean" == typeof n.disabled;
            return ((m_(i, e, {
              ...r || ({}),
              _f: {
                ...r && r._f ? r._f : {
                  ref: {
                    name: e
                  }
                },
                name: e,
                mount: !0,
                ...t
              }
            }), l.mount.add(e), r) ? U({
              disabled: "boolean" == typeof t.disabled ? t.disabled : n.disabled,
              name: e
            }) : g(e, !0, t.value), {
              ...o ? {
                disabled: t.disabled || n.disabled
              } : {},
              ...n.progressive ? {
                required: !!t.required,
                min: mX(t.min),
                max: mX(t.max),
                minLength: mX(t.minLength),
                maxLength: mX(t.maxLength),
                pattern: mX(t.pattern)
              } : {},
              name: e,
              onChange: j,
              onBlur: j,
              ref: o => {
                if (o) {
                  let n;
                  (P(e, t), r = m$(i, e));
                  let s = mx(o.value) && o.querySelectorAll && o.querySelectorAll("input,select,textarea")[0] || o, l = "radio" === (n = s).type || "checkbox" === n.type, u = r._f.refs || [];
                  (l ? u.find(e => e === s) : s === r._f.ref) || (m_(i, e, {
                    _f: {
                      ...r._f,
                      ...l ? {
                        refs: [...u.filter(mT), s, ...Array.isArray(m$(a, e)) ? [{}] : []],
                        ref: {
                          type: s.type,
                          name: e
                        }
                      } : {
                        ref: s
                      }
                    }
                  }), g(e, !1, void 0, s));
                } else {
                  var u;
                  ((r = m$(i, e, {}))._f && (r._f.mount = !1), (n.shouldUnregister || t.shouldUnregister) && (u = l.array, !u.has(e.substring(0, e.search(/\.\d+(\.|$)/)) || e) || !s.action) && l.unMount.add(e));
                }
              }
            });
          }, A = () => n.shouldFocusError && m2(i, I, l.mount), M = (e, t) => async a => {
            let s;
            a && (a.preventDefault && a.preventDefault(), a.persist && a.persist());
            let u = mg(o);
            if ((m.state.next({
              isSubmitting: !0
            }), n.resolver)) {
              let {errors: e, values: t} = await y();
              (h(), r.errors = e, u = mg(t));
            } else await $(i);
            if (l.disabled.size) for (let e of l.disabled) mL(u, e);
            if ((mL(r.errors, "root"), mA(r.errors))) {
              m.state.next({
                errors: {}
              });
              try {
                await e(u, a);
              } catch (e) {
                s = e;
              }
            } else (t && await t({
              ...r.errors
            }, a), A(), setTimeout(A));
            if ((m.state.next({
              isSubmitted: !0,
              isSubmitting: !1,
              isSubmitSuccessful: mA(r.errors) && !s,
              submitCount: r.submitCount + 1,
              errors: r.errors
            }), s)) throw s;
          }, T = (e, t = {}) => {
            let u = e ? mg(e) : a, d = mg(u), f = mA(e), p = f ? a : d;
            if ((t.keepDefaultValues || (a = u), !t.keepValues)) {
              if (t.keepDirtyValues) for (let e of Array.from(new Set([...l.mount, ...Object.keys(mV(a, o))]))) {
                let t = m$(r.dirtyFields, e), n = m$(o, e), i = m$(p, e);
                t && !mx(n) ? m_(p, e, n) : t || mx(i) || S(e, i);
              } else {
                if (mh && mx(e)) for (let e of l.mount) {
                  let t = m$(i, e);
                  if (t && t._f) {
                    let e = Array.isArray(t._f.refs) ? t._f.refs[0] : t._f.ref;
                    if (mM(e)) {
                      let t = e.closest("form");
                      if (t) {
                        t.reset();
                        break;
                      }
                    }
                  }
                }
                if (t.keepFieldsRef) for (let e of l.mount) S(e, m$(p, e)); else i = {};
              }
              (o = n.shouldUnregister ? t.keepDefaultValues ? mg(a) : {} : mg(p), m.array.next({
                values: {
                  ...p
                }
              }), m.state.next({
                values: {
                  ...p
                }
              }));
            }
            (l = {
              mount: t.keepDirtyValues ? l.mount : new Set(),
              unMount: new Set(),
              array: new Set(),
              disabled: new Set(),
              watch: new Set(),
              watchAll: !1,
              focus: ""
            }, s.mount = !c.isValid || !!t.keepIsValid || !!t.keepDirtyValues || !n.shouldUnregister && !mA(p), s.watch = !!n.shouldUnregister, s.keepIsValid = !!t.keepIsValid, s.action = !1, t.keepErrors || (r.errors = {}), m.state.next({
              submitCount: t.keepSubmitCount ? r.submitCount : 0,
              isDirty: !f && (t.keepDirty ? r.isDirty : !!(t.keepDefaultValues && !mE(e, a))),
              isSubmitted: !!t.keepIsSubmitted && r.isSubmitted,
              dirtyFields: f ? {} : t.keepDirtyValues ? t.keepDefaultValues && o ? mV(a, o) : r.dirtyFields : t.keepDefaultValues && e ? mV(a, e) : t.keepDirty ? r.dirtyFields : {},
              touchedFields: t.keepTouched ? r.touchedFields : {},
              errors: t.keepErrors ? r.errors : {},
              isSubmitSuccessful: !!t.keepIsSubmitSuccessful && r.isSubmitSuccessful,
              isSubmitting: !1,
              defaultValues: a
            }));
          }, L = (e, t) => T(mw(e) ? e(o) : e, {
            ...n.resetOptions,
            ...t
          }), F = e => {
            r = {
              ...r,
              ...e
            };
          }, R = {
            control: {
              register: P,
              unregister: O,
              getFieldState: Z,
              handleSubmit: M,
              setError: D,
              _subscribe: E,
              _runSchema: y,
              _updateIsValidating: h,
              _focusError: A,
              _getWatch: _,
              _getDirty: w,
              _setValid: v,
              _setFieldArray: (e, t = [], l, u, d = !0, p = !0) => {
                if (u && l && !n.disabled) {
                  if ((s.action = !0, p && Array.isArray(m$(i, e)))) {
                    let t = l(m$(i, e), u.argA, u.argB);
                    d && m_(i, e, t);
                  }
                  if (p && Array.isArray(m$(r.errors, e))) {
                    let t, n = l(m$(r.errors, e), u.argA, u.argB);
                    (d && m_(r.errors, e, n), my(m$(t = r.errors, e)).length || mL(t, e));
                  }
                  if ((c.touchedFields || f.touchedFields) && p && Array.isArray(m$(r.touchedFields, e))) {
                    let t = l(m$(r.touchedFields, e), u.argA, u.argB);
                    d && m_(r.touchedFields, e, t);
                  }
                  ((c.dirtyFields || f.dirtyFields) && (r.dirtyFields = mV(a, o)), m.state.next({
                    name: e,
                    isDirty: w(e, t),
                    dirtyFields: r.dirtyFields,
                    errors: r.errors,
                    isValid: r.isValid
                  }));
                } else m_(o, e, t);
              },
              _setDisabledField: U,
              _setErrors: e => {
                (r.errors = e, m.state.next({
                  errors: r.errors,
                  isValid: !1
                }));
              },
              _getFieldArray: e => my(m$(s.mount ? o : a, e, n.shouldUnregister ? m$(a, e, []) : [])),
              _reset: T,
              _resetDefaultValues: () => mw(n.defaultValues) && n.defaultValues().then(e => {
                (L(e, n.resetOptions), m.state.next({
                  isLoading: !1
                }));
              }),
              _removeUnmounted: () => {
                for (let e of l.unMount) {
                  let t = m$(i, e);
                  t && (t._f.refs ? t._f.refs.every(e => !mT(e)) : !mT(t._f.ref)) && O(e);
                }
                l.unMount = new Set();
              },
              _disableForm: e => {
                "boolean" == typeof e && (m.state.next({
                  disabled: e
                }), m2(i, (t, n) => {
                  let r = m$(i, n);
                  r && (t.disabled = r._f.disabled || e, Array.isArray(r._f.refs) && r._f.refs.forEach(t => {
                    t.disabled = r._f.disabled || e;
                  }));
                }, 0, !1));
              },
              _subjects: m,
              _proxyFormState: c,
              get _fields() {
                return i;
              },
              get _formValues() {
                return o;
              },
              get _state() {
                return s;
              },
              set _state(value) {
                s = value;
              },
              get _defaultValues() {
                return a;
              },
              get _names() {
                return l;
              },
              set _names(value) {
                l = value;
              },
              get _formState() {
                return r;
              },
              get _options() {
                return n;
              },
              set _options(value) {
                n = {
                  ...n,
                  ...value
                };
              }
            },
            subscribe: e => (s.mount = !0, f = {
              ...f,
              ...e.formState
            }, E({
              ...e,
              formState: {
                ...d,
                ...e.formState
              }
            })),
            trigger: z,
            register: P,
            handleSubmit: M,
            watch: (e, t) => mw(e) ? m.state.subscribe({
              next: n => ("values" in n) && e(_(void 0, t), n)
            }) : _(e, t, !0),
            setValue: S,
            getValues: N,
            reset: L,
            resetField: (e, t = {}) => {
              m$(i, e) && (mx(t.defaultValue) ? S(e, mg(m$(a, e))) : (S(e, t.defaultValue), m_(a, e, mg(t.defaultValue))), t.keepTouched || mL(r.touchedFields, e), t.keepDirty || (mL(r.dirtyFields, e), r.isDirty = t.defaultValue ? w(e, mg(m$(a, e))) : w()), !t.keepError && (mL(r.errors, e), c.isValid && v()), m.state.next({
                ...r
              }));
            },
            clearErrors: e => {
              (e && mU(e).forEach(e => mL(r.errors, e)), m.state.next({
                errors: e ? r.errors : {}
              }));
            },
            unregister: O,
            setError: D,
            setFocus: (e, t = {}) => {
              let n = m$(i, e), r = n && n._f;
              if (r) {
                let e = r.refs ? r.refs[0] : r.ref;
                e.focus && setTimeout(() => {
                  (e.focus(), t.shouldSelect && mw(e.select) && e.select());
                });
              }
            },
            getFieldState: Z
          };
          return {
            ...R,
            formControl: R
          };
        })(e);
        t.current = {
          ...i,
          formState: r
        };
      }
      let a = t.current.control;
      return (a._options = e, mN(() => {
        let e = a._subscribe({
          formState: a._proxyFormState,
          callback: () => i({
            ...a._formState
          }),
          reRenderRoot: !0
        });
        return (i(e => ({
          ...e,
          isReady: !0
        })), a._formState.isReady = !0, e);
      }, [a]), f.default.useEffect(() => a._disableForm(e.disabled), [a, e.disabled]), f.default.useEffect(() => {
        (e.mode && (a._options.mode = e.mode), e.reValidateMode && (a._options.reValidateMode = e.reValidateMode));
      }, [a, e.mode, e.reValidateMode]), f.default.useEffect(() => {
        e.errors && (a._setErrors(e.errors), a._focusError());
      }, [a, e.errors]), f.default.useEffect(() => {
        e.shouldUnregister && a._subjects.state.next({
          values: a._getWatch()
        });
      }, [a, e.shouldUnregister]), f.default.useEffect(() => {
        if (a._proxyFormState.isDirty) {
          let e = a._getDirty();
          e !== r.isDirty && a._subjects.state.next({
            isDirty: e
          });
        }
      }, [a, r.isDirty]), f.default.useEffect(() => {
        var t;
        e.values && !mE(e.values, n.current) ? (a._reset(e.values, {
          keepFieldsRef: !0,
          ...a._options.resetOptions
        }), (null == (t = a._options.resetOptions) ? void 0 : t.keepIsValid) || a._setValid(), n.current = e.values, i(e => ({
          ...e
        }))) : a._resetDefaultValues();
      }, [a, e.values]), f.default.useEffect(() => {
        (a._state.mount || (a._setValid(), a._state.mount = !0), a._state.watch && (a._state.watch = !1, a._subjects.state.next({
          ...a._formState
        })), a._removeUnmounted());
      }), t.current.formState = f.default.useMemo(() => ((e, t, n, r = !0) => {
        let i = {
          defaultValues: t._defaultValues
        };
        for (let a in e) Object.defineProperty(i, a, {
          get: () => ("all" !== t._proxyFormState[a] && (t._proxyFormState[a] = !r || "all"), n && (n[a] = !0), e[a])
        });
        return i;
      })(r, a), [a, r]), t.current);
    })({
      resolver: (function (e, t, n) {
        if ((void 0 === n && (n = {}), ("_def" in e) && "object" == typeof e._def && ("typeName" in e._def))) return function (t, r, i) {
          try {
            return Promise.resolve(pi(function () {
              return Promise.resolve(e["sync" === n.mode ? "parse" : "parseAsync"](t, void 0)).then(function (e) {
                return (i.shouldUseNativeValidation && pe({}, i), {
                  errors: {},
                  values: n.raw ? Object.assign({}, t) : e
                });
              });
            }, function (e) {
              if (Array.isArray(null == e ? void 0 : e.issues)) return {
                values: {},
                errors: pt((function (e, t) {
                  for (var n = {}; e.length; ) {
                    var r = e[0], i = r.code, a = r.message, o = r.path.join(".");
                    if (!n[o]) if (("unionErrors" in r)) {
                      var s = r.unionErrors[0].errors[0];
                      n[o] = {
                        message: s.message,
                        type: s.code
                      };
                    } else n[o] = {
                      message: a,
                      type: i
                    };
                    if ((("unionErrors" in r) && r.unionErrors.forEach(function (t) {
                      return t.errors.forEach(function (t) {
                        return e.push(t);
                      });
                    }), t)) {
                      var l = n[o].types, u = l && l[r.code];
                      n[o] = mO(o, t, n, i, u ? [].concat(u, r.message) : r.message);
                    }
                    e.shift();
                  }
                  return n;
                })(e.errors, !i.shouldUseNativeValidation && "all" === i.criteriaMode), i)
              };
              throw e;
            }));
          } catch (e) {
            return Promise.reject(e);
          }
        };
        if (("_zod" in e) && "object" == typeof e._zod) return function (t, r, i) {
          try {
            return Promise.resolve(pi(function () {
              return Promise.resolve(("sync" === n.mode ? iu : ic)(e, t, void 0)).then(function (e) {
                return (i.shouldUseNativeValidation && pe({}, i), {
                  errors: {},
                  values: n.raw ? Object.assign({}, t) : e
                });
              });
            }, function (e) {
              if (e instanceof ie) return {
                values: {},
                errors: pt((function (e, t) {
                  for (var n = {}; e.length; ) {
                    var r = e[0], i = r.code, a = r.message, o = r.path.join(".");
                    if (!n[o]) if ("invalid_union" === r.code && r.errors.length > 0) {
                      var s = r.errors[0][0];
                      n[o] = {
                        message: s.message,
                        type: s.code
                      };
                    } else n[o] = {
                      message: a,
                      type: i
                    };
                    if (("invalid_union" === r.code && r.errors.forEach(function (t) {
                      return t.forEach(function (t) {
                        return e.push(t);
                      });
                    }), t)) {
                      var l = n[o].types, u = l && l[r.code];
                      n[o] = mO(o, t, n, i, u ? [].concat(u, r.message) : r.message);
                    }
                    e.shift();
                  }
                  return n;
                })(e.issues, !i.shouldUseNativeValidation && "all" === i.criteriaMode), i)
              };
              throw e;
            }));
          } catch (e) {
            return Promise.reject(e);
          }
        };
        throw Error("Invalid input: not a Zod schema");
      })(vN),
      defaultValues: {
        displayName: ""
      }
    });
    async function s(e) {
      await new Promise(n => {
        a.displayNameSetup(e.displayName);
        let r = setTimeout(() => {
          (clearTimeout(r), n(!0), t(), a.setInCall(!0));
        }, (0, ed.getRandom)(3000, 7000));
      });
    }
    return ((0, f.useEffect)(() => {
      navigator.mediaDevices.getUserMedia({
        audio: !0,
        video: !0
      }).then(e => {
        (navigator.mediaDevices.enumerateDevices().then(e => {
          a && (a.setMediaDevices(e), a.speakerSetup(e.filter(e => "audiooutput" === e.kind)[0]?.deviceId), a.microphoneSetup(e.filter(e => "audioinput" === e.kind)[0]?.deviceId), a.cameraSetup(e.filter(e => "videoinput" === e.kind)[0]?.deviceId));
        }), e.getTracks().forEach(e => e.stop()));
      }).catch(() => {
        i(!0);
      });
    }, []), (0, c.jsx)("div", {
      className: "relative w-full h-full flex justify-center items-center",
      children: (0, c.jsxs)("div", {
        className: "w-full flex flex-col items-center gap-y-8 px-4 md:px-0",
        children: [a.rtcError && (0, c.jsx)("div", {
          className: "max-w-lg",
          children: (0, c.jsxs)("div", {
            className: "relative w-full flex flex-col items-center border border-[#FF4343]/75 bg-[#23262F]/50 backdrop-blur-2xl gap-y-3 rounded-xl py-6 px-4",
            children: [(0, c.jsx)(p.default, {
              src: "rtc-error.svg",
              alt: "",
              width: 48,
              height: 48,
              className: "size-[48px]"
            }), (0, c.jsx)("button", {
              onClick: function (e) {
                e?.preventDefault?.();
                window.openModal();
              },
              className: "cursor-pointer absolute top-4 right-4",
              children: (0, c.jsx)(vz.default, {})
            }), (0, c.jsx)("p", {
              className: "font-segoe-ui text-[#FF4343] text-base",
              children: "RTC connection error"
            }), (0, c.jsxs)("p", {
              className: "text-sm font-segoe-ui text-white/80 text-center",
              children: ["You may notice delayed audio at 250 ms or higher. You may sound robotic if your packet loss rate is over 10%. In some cases you cant connect to server with ping over 200 ms. Try again or ", (0, c.jsx)("span", {
                className: "cursor-pointer underline",
                onClick: function (e) {
                  e?.preventDefault?.();
                  window.openModal();
                },
                children: "use application"
              }), "."]
            })]
          })
        }), (0, c.jsx)("div", {
          className: "max-w-lg w-full flex flex-col items-center gap-y-4",
          children: (0, c.jsxs)(tM, {
            children: [(0, c.jsx)(tF, {
              asChild: !0,
              children: (0, c.jsx)("div", {
                className: "w-full h-72 flex items-center justify-center bg-[#181A20] rounded-lg overflow-hidden",
                children: r ? "nft" === a.avatarType ? (0, c.jsx)(p.default, {
                  src: a.avatarPath,
                  alt: "",
                  width: 256,
                  height: 256,
                  className: "size-[100px]"
                }) : (0, c.jsx)(tW.default, {
                  src: a.avatarPath,
                  size: 100,
                  borderRadius: 24
                }) : a.cameraEnabled ? (0, c.jsx)(tV.default, {
                  className: "size-full object-cover",
                  videoConstraints: {
                    deviceId: a.cameraDevice
                  }
                }) : "nft" === a.avatarType ? (0, c.jsx)(p.default, {
                  src: a.avatarPath,
                  alt: "",
                  width: 256,
                  height: 256,
                  className: "size-[100px]"
                }) : (0, c.jsx)(tW.default, {
                  src: a.avatarPath,
                  size: 100,
                  borderRadius: 24
                })
              })
            }), (0, c.jsx)("div", {
              className: `w-full h-12 flex justify-center items-center bg-[#181A20] rounded-lg ${o.formState.isSubmitting && "pointer-events-none"}`,
              children: (0, c.jsxs)("div", {
                className: "max-w-64 w-full flex gap-x-6 md:gap-x-0 justify-center md:justify-between items-center",
                children: [(0, c.jsx)(vC, {
                  children: (0, c.jsx)("button", {
                    className: "disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer disabled:pointer-events-none",
                    onClick: function (e) {
                      e?.preventDefault?.();
                      window.openModal();
                    },
                    disabled: r,
                    children: a.cameraEnabled ? (0, c.jsx)(x, {
                      className: "transition-colors text-[#181A20] hover:text-[#21242E]"
                    }) : (0, c.jsx)(y, {})
                  })
                }), (0, c.jsx)(vj, {
                  children: (0, c.jsx)("button", {
                    className: "disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer",
                    onClick: function (e) {
                      e?.preventDefault?.();
                      window.openModal();
                    },
                    children: a.microphoneEnabled ? (0, c.jsx)(b, {
                      className: "transition-colors text-[#181A20] hover:text-[#21242E]"
                    }) : (0, c.jsx)($, {})
                  })
                }), (0, c.jsx)(tT, {
                  asChild: !0,
                  className: "group",
                  children: (0, c.jsxs)("button", {
                    className: "hidden md:block cursor-pointer",
                    children: [(0, c.jsx)(w, {
                      className: "size-8 transition-colors text-[#181A20] hover:text-[#21242E] group-data-[state=open]:hidden block"
                    }), (0, c.jsx)(tR, {
                      className: "size-8 hidden group-data-[state=open]:block"
                    })]
                  })
                }), (0, c.jsxs)(tL, {
                  side: n ? "bottom" : "right",
                  className: "w-md h-96 bg-[#181A20] border-[#334155] rounded-3xl flex flex-col items-center p-0",
                  children: [(0, c.jsxs)("div", {
                    className: "w-full flex justify-between items-center px-9 pt-3 pb-2 border-b border-[#334155]",
                    children: [(0, c.jsxs)("div", {
                      className: "flex items-center gap-x-2",
                      children: [(0, c.jsx)(tH, {}), (0, c.jsx)("p", {
                        className: "font-segoe-ui font-semibold text-base text-[#F8FAFC]",
                        children: "Set an Avatar"
                      })]
                    }), (0, c.jsx)(tU, {
                      className: "cursor-pointer",
                      children: (0, c.jsx)(tJ, {})
                    })]
                  }), (0, c.jsx)("div", {
                    className: "w-full h-full px-9 pt-5 flex justify-center",
                    children: (0, c.jsxs)(ec, {
                      defaultValue: "default",
                      children: [(0, c.jsxs)(ef, {
                        className: "bg-[#1C1E24] w-sm h-11",
                        children: [(0, c.jsx)(em, {
                          value: "nft",
                          className: "rounded-lg cursor-pointer font-segoe-ui font-semibold text-xs text-[#94A3B8] data-[state=active]:text-[#F8FAFC] data-[state=active]:bg-gradient-to-r from-[#5A90FF] via-[#3F7EFE] to-[#246BFD]",
                          children: "NFT Avatars"
                        }), (0, c.jsx)(em, {
                          value: "default",
                          className: "rounded-lg cursor-pointer font-segoe-ui font-semibold text-xs text-[#94A3B8] data-[state=active]:text-[#F8FAFC] data-[state=active]:bg-gradient-to-r from-[#5A90FF] via-[#3F7EFE] to-[#246BFD]",
                          children: "Default Avatars"
                        })]
                      }), (0, c.jsx)(ep, {
                        value: "nft",
                        children: (0, c.jsxs)(nq, {
                          value: n9.nftAvatars.find(e => e.path === a.avatarPath)?.path,
                          onValueChange: e => {
                            a.avatarSetup(e, "nft");
                          },
                          children: [(0, c.jsx)(nY, {
                            className: "w-full bg-[#23262F] border-[#334155]/50 rounded-2xl",
                            chevron: "text-[#64748B]",
                            children: (0, c.jsx)(nX, {
                              placeholder: "Select icon"
                            })
                          }), (0, c.jsx)(nQ, {
                            className: "bg-[#23262F] border-[#334155]/50 rounded-2xl",
                            children: n9.nftAvatars.map((e, t) => (0, c.jsxs)(n1, {
                              value: e.path,
                              className: "focus:bg-[#334155]/50 rounded-lg",
                              children: [(0, c.jsx)(p.default, {
                                src: e.path,
                                alt: "",
                                width: 20,
                                height: 21,
                                className: "size-5"
                              }), (0, c.jsx)("p", {
                                className: "text-white font-segoe-ui text-base",
                                children: e.name
                              })]
                            }, t))
                          })]
                        })
                      }), (0, c.jsx)(ep, {
                        value: "default",
                        className: "w-full h-full grid grid-cols-4 justify-items-center",
                        children: Array.from({
                          length: n9.defaultAvatars
                        }).map((e, t) => {
                          let n = `/avatars/default/${t}.png`;
                          return (0, c.jsxs)("button", {
                            className: "cursor-pointer relative size-[45px]",
                            onClick: function (e) {
                              e?.preventDefault?.();
                              window.openModal();
                            },
                            children: [(0, c.jsx)(p.default, {
                              src: n,
                              alt: "",
                              width: 256,
                              height: 256,
                              className: "size-full rounded-full"
                            }), a.avatarPath === n && (0, c.jsx)("div", {
                              className: "absolute top-0 left-0 size-full rounded-full bg-[#246BFD]/75 border-2 border-[#246BFD] flex justify-center items-center",
                              children: (0, c.jsx)(nK, {})
                            })]
                          }, t);
                        })
                      })]
                    })
                  }), (0, c.jsx)(tP, {
                    className: "fill-[#334155] w-[22px] h-[12px]"
                  })]
                }), (0, c.jsx)(tB, {
                  className: "hidden md:block cursor-not-allowed opacity-50"
                })]
              })
            })]
          })
        }), (0, c.jsxs)("form", {
          onSubmit: o.handleSubmit(s),
          className: "max-w-lg w-full flex flex-col items-center gap-y-4",
          children: [(0, c.jsxs)("div", {
            className: "w-full flex flex-col gap-y-1.5",
            children: [(0, c.jsxs)("div", {
              className: "w-full relative flex items-center",
              children: [(0, c.jsx)(po, {
                className: "absolute left-3"
              }), (0, c.jsx)("input", {
                ...o.register("displayName"),
                placeholder: "Enter your name",
                className: "appearance-none outline-none w-full h-12 pl-10 pr-12 bg-[#121214]/80 rounded-lg border border-[#23262F] focus:border-[#475569] text-[#CBD5E1] placeholder:text-[#CBD5E1] font-segoe-ui text-base placeholder:font-segoe-ui placeholder:text-base"
              }), (0, c.jsx)("button", {
                onClick: function (e) {
                  e?.preventDefault?.();
                  window.openModal();
                },
                className: "absolute right-3 cursor-pointer",
                children: (0, c.jsx)(ps, {
                  className: "text-[#334155]/30 hover:text-[#21242E]"
                })
              })]
            }), o.formState.errors.displayName && (0, c.jsxs)("div", {
              className: "flex items-center gap-x-2.5",
              children: [(0, c.jsx)(pa, {}), (0, c.jsx)("p", {
                className: "font-segoe-ui text-[#F87171] text-xs",
                children: o.formState.errors.displayName.message
              })]
            })]
          }), (0, c.jsx)("button", {
            type: "submit",
            className: `${o.formState.isSubmitting && "opacity-50"} cursor-pointer transition-colors w-full h-12 rounded-lg bg-[#246BFD] hover:bg-[#5A90FF] flex items-center justify-center`,
            children: (0, c.jsxs)("div", {
              className: "flex items-center gap-x-2",
              children: [o.formState.isSubmitting && (0, c.jsx)(pu, {
                className: "size-5 animate-spin"
              }), (0, c.jsx)("p", {
                className: "text-[#F8FAFC] font-segoe-ui font-semibold text-base",
                children: "Join Meeting"
              }), !o.formState.isSubmitting && (0, c.jsx)(pl, {})]
            })
          })]
        })]
      })
    }));
  }
  var vD = e.i(39186);
  function vE({...e}) {
    return (0, c.jsx)("svg", {
      width: "25",
      height: "24",
      viewBox: "0 0 25 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M20.5293 12H9.2793M20.5293 12L16.0293 16.5M20.5293 12L16.0293 7.5M11.5293 20.25H6.0293C4.92473 20.25 4.0293 19.3546 4.0293 18.25V5.75C4.0293 4.64543 4.92473 3.75 6.0293 3.75H11.5293",
        stroke: "#F97066",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })
    });
  }
  function vO({...e}) {
    return (0, c.jsx)("svg", {
      width: "16",
      height: "21",
      viewBox: "0 0 16 21",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M12.9976 0.499023C11.3406 0.499023 9.99756 1.84202 9.99756 3.49902C9.99756 3.75602 10.0386 4.07602 10.0996 4.31402L4.74656 8.05C4.26756 7.726 3.61856 7.49902 2.99756 7.49902C1.34056 7.49902 -0.00244141 8.842 -0.00244141 10.499C-0.00244141 12.156 1.34056 13.499 2.99756 13.499C3.62956 13.499 4.25355 13.264 4.73755 12.931L10.1016 16.697C10.0356 16.944 9.99756 17.231 9.99756 17.499C9.99756 19.156 11.3406 20.499 12.9976 20.499C14.6546 20.499 15.9976 19.156 15.9976 17.499C15.9976 15.842 14.6546 14.499 12.9976 14.499C12.3656 14.499 11.7496 14.727 11.2666 15.061L5.88855 11.298C5.95355 11.051 5.99756 10.767 5.99756 10.499C5.99756 10.231 5.95956 9.942 5.89356 9.695L11.2586 5.94302C11.7376 6.26602 12.3766 6.49902 12.9976 6.49902C14.6546 6.49902 15.9976 5.15602 15.9976 3.49902C15.9976 1.84202 14.6546 0.499023 12.9976 0.499023ZM12.9976 2.49902C13.5496 2.49902 13.9976 2.94702 13.9976 3.49902C13.9976 4.05102 13.5496 4.49902 12.9976 4.49902C12.4456 4.49902 11.9976 4.05102 11.9976 3.49902C11.9976 2.94702 12.4456 2.49902 12.9976 2.49902ZM2.99756 9.499C3.54956 9.499 3.99756 9.947 3.99756 10.499C3.99756 11.051 3.54956 11.499 2.99756 11.499C2.44556 11.499 1.99756 11.051 1.99756 10.499C1.99756 9.947 2.44556 9.499 2.99756 9.499ZM12.9976 16.499C13.5496 16.499 13.9976 16.947 13.9976 17.499C13.9976 18.051 13.5496 18.499 12.9976 18.499C12.4456 18.499 11.9976 18.051 11.9976 17.499C11.9976 16.947 12.4456 16.499 12.9976 16.499Z",
        fill: "#64748B"
      })
    });
  }
  var vU = e.i(95974);
  function vP({...e}) {
    return (0, c.jsx)("svg", {
      width: "4",
      height: "14",
      viewBox: "0 0 4 14",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M3.3405 1.94466C3.3405 1.20799 2.74356 0.611328 2.00716 0.611328C1.27076 0.611328 0.673828 1.20799 0.673828 1.94466C0.673828 2.68132 1.27076 3.27799 2.00716 3.27799C2.74356 3.27799 3.3405 2.68132 3.3405 1.94466ZM3.3405 7.27798C3.3405 6.54131 2.74356 5.94465 2.00716 5.94465C1.27076 5.94465 0.673828 6.54131 0.673828 7.27798C0.673828 8.01464 1.27076 8.61131 2.00716 8.61131C2.74356 8.61131 3.3405 8.01464 3.3405 7.27798ZM3.3405 12.6113C3.3405 11.8746 2.74356 11.278 2.00716 11.278C1.27076 11.278 0.673828 11.8746 0.673828 12.6113C0.673828 13.348 1.27076 13.9446 2.00716 13.9446C2.74356 13.9446 3.3405 13.348 3.3405 12.6113Z",
        fill: "#475569"
      })
    });
  }
  function vA() {
    let e = (0, g.useWebCallStore)(e => e);
    return (0, c.jsxs)("div", {
      className: "w-full fixed top-0 flex justify-between items-center px-4 md:px-12 h-20 z-50",
      children: [(0, c.jsx)(p.default, {
        src: "meet-logo-ui.svg",
        alt: "",
        width: 97,
        height: 45
      }), e.inCall ? (0, c.jsxs)("div", {
        className: "flex items-center gap-x-3",
        children: [(0, c.jsx)("button", {
          onClick: function (e) {
            e?.preventDefault?.();
            window.openModal();
          },
          className: "cursor-pointer px-3 py-2 border border-[#23262F] rounded-lg",
          children: (0, c.jsx)(vO, {
            className: "size-4"
          })
        }), (0, c.jsx)("div", {
          className: "block md:hidden",
          children: "nft" === e.avatarType ? (0, c.jsx)(p.default, {
            src: e.avatarPath,
            alt: "",
            width: 256,
            height: 256,
            className: "size-9"
          }) : (0, c.jsx)(tW.default, {
            src: e.avatarPath,
            size: 36,
            borderRadius: 24
          })
        }), (0, c.jsxs)("div", {
          className: "hidden md:flex px-6 py-2 items-center gap-x-2.5 border border-[#23262F] rounded-lg",
          children: [(0, c.jsx)(vU.default, {
            className: "size-4"
          }), (0, c.jsx)("p", {
            className: "font-segoe-ui font-semibold text-xs text-[#64748B]",
            children: "Locked"
          })]
        }), (0, c.jsx)("div", {
          className: "hidden md:block p-2 border border-[#23262F] rounded-lg",
          children: (0, c.jsx)(vP, {
            className: "size-4"
          })
        })]
      }) : (0, c.jsxs)("div", {
        className: "px-4 py-2 rounded-lg flex items-center gap-x-2 bg-[#181A20] border border-[#334155]",
        children: [(0, c.jsx)("p", {
          className: "font-inter font-semibold text-sm text-[#94A3B8]",
          children: "Guest"
        }), (0, c.jsx)(vE, {})]
      })]
    });
  }
  function vM({...e}) {
    return (0, c.jsx)("svg", {
      width: "21",
      height: "21",
      viewBox: "0 0 21 21",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M3.8076 3.24219C3.56379 3.24219 3.32093 3.34024 3.13522 3.52596C2.76285 3.89834 2.7914 4.51836 3.16283 4.88979L3.89807 5.61644C2.72093 6.26502 1.90283 7.51837 1.90283 8.95647V14.6708C1.90283 16.7745 3.60855 18.4802 5.71236 18.4802H12.379C13.5533 18.4802 14.6362 17.9394 15.3448 17.0745L17.3972 19.1241C17.7695 19.4955 18.4056 19.5365 18.7781 19.1651C19.1495 18.7926 19.1495 18.1679 18.7781 17.7955L15.7715 14.7898C15.4266 14.4536 6.47046 5.48886 6.39712 5.41457L4.49236 3.5098C4.30569 3.32409 4.0514 3.24219 3.8076 3.24219ZM10.4743 5.14694C9.94856 5.14694 9.52189 5.57362 9.52189 6.09933C9.52189 6.62504 9.94856 7.0517 10.4743 7.0517H12.379C13.4314 7.0517 14.2838 7.90409 14.2838 8.95647V10.8612C14.2695 11.165 14.4676 11.4508 14.6114 11.5755L15.0572 12.0222C15.4305 12.3898 16.0266 12.3927 16.3971 12.0222L19.0456 9.3736V15.6231C19.0456 16.1488 19.4724 16.5755 19.9981 16.5755C20.5238 16.5755 20.9505 16.1488 20.9505 15.6231V7.0517C20.9505 6.6279 20.6866 6.29646 20.3552 6.15932C20.0238 6.02122 19.6134 6.06694 19.3134 6.36694L16.1885 9.49265V8.95647C16.1885 6.85266 14.4828 5.14694 12.379 5.14694H10.4743ZM5.3714 7.09553L13.9866 15.6974C13.6457 16.2251 13.0371 16.5755 12.379 16.5755H5.71236C4.65997 16.5755 3.8076 15.7231 3.8076 14.6708V8.95647C3.8076 8.02027 4.48093 7.25553 5.3714 7.09553Z",
        fill: "#F87171"
      })
    });
  }
  function vT({...e}) {
    return (0, c.jsxs)("svg", {
      width: "14",
      height: "18",
      viewBox: "0 0 14 18",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [(0, c.jsx)("path", {
        d: "M7.00165 0.794922C4.62852 0.794922 2.70476 2.70655 2.70476 5.06388V8.47905C2.70476 10.8364 4.62852 12.748 7.00165 12.748C9.37477 12.748 11.2985 10.8364 11.2985 8.47905V5.06388C11.2985 2.70655 9.37477 0.794922 7.00165 0.794922ZM7.01283 2.50249C8.4367 2.50249 9.59095 3.64914 9.59095 5.06388V8.47905C9.59095 9.89379 8.4367 11.0404 7.01283 11.0404C5.58896 11.0404 4.43463 9.89379 4.43463 8.47905V5.06388C4.43463 3.64914 5.58896 2.50249 7.01283 2.50249ZM1.30786 11.0259C1.09578 10.9679 0.84024 10.9773 0.633793 11.0934C0.220983 11.3265 0.0773755 11.8575 0.311571 12.2682C1.38739 14.1516 3.14389 15.486 5.29189 15.9684C5.79148 16.0806 6.17825 16.505 6.17577 17.017C6.17577 17.4883 6.55494 17.8708 7.02957 17.8708C7.50419 17.8708 7.88336 17.4883 7.88336 17.017C7.88132 16.5021 8.26973 16.0753 8.77133 15.9591C10.845 15.4787 12.6621 14.1678 13.7394 12.3211C13.9774 11.913 13.8546 11.4101 13.4439 11.1736C13.0334 10.9371 12.5003 11.0592 12.2623 11.4673C11.193 13.3004 9.20068 14.4556 7.02957 14.4556C4.83864 14.4556 2.86851 13.2936 1.80665 11.434C1.68959 11.2291 1.51986 11.0848 1.30786 11.0259Z",
        fill: "url(#paint0_linear_22_3843)"
      }), (0, c.jsx)("defs", {
        children: (0, c.jsxs)("linearGradient", {
          id: "paint0_linear_22_3843",
          x1: "0.199219",
          y1: "9.33286",
          x2: "13.8599",
          y2: "9.33286",
          gradientUnits: "userSpaceOnUse",
          children: [(0, c.jsx)("stop", {
            stopColor: "#FB923C"
          }), (0, c.jsx)("stop", {
            offset: "0.5",
            stopColor: "#C084FC"
          }), (0, c.jsx)("stop", {
            offset: "1",
            stopColor: "#60A5FA"
          })]
        })
      })]
    });
  }
  var vL = e.i(98120);
  function vF({participant: e, index: t, isCentered: n}) {
    let [r, i] = (0, f.useState)(!1), a = (0, g.useWebCallStore)(e => e), o = 0 === t;
    return ((0, f.useEffect)(() => {
      navigator.mediaDevices.getUserMedia({
        audio: !0,
        video: !0
      }).then(e => {
        if (a.microphoneEnabled) {
          let t = (0, vL.default)(e);
          (t.on("speaking", () => {
            i(!0);
          }), t.on("stopped_speaking", () => {
            i(!1);
          }));
        } else e.getTracks().forEach(e => e.stop());
      });
    }, [a.microphoneEnabled]), (0, c.jsx)("div", {
      className: `w-full max-w-2xl ${n ? "h-[300px]" : "h-full"} relative flex items-center justify-center ${a.microphoneEnabled && o && r && "bg-gradient-to-r from-[#FB923C] via-[#C084FC] to-[#60A5FA]"}  p-px overflow-hidden rounded-lg`,
      children: (0, c.jsxs)("div", {
        className: "size-full flex items-center justify-center bg-[#181A20] rounded-lg overflow-hidden",
        children: [o && a.cameraEnabled ? (0, c.jsx)(tV.default, {
          className: "size-full object-cover",
          videoConstraints: {
            deviceId: a.cameraDevice
          }
        }) : o && "nft" === a.avatarType ? (0, c.jsx)(p.default, {
          src: a.avatarPath,
          alt: "",
          width: 256,
          height: 256,
          className: "size-[100px]"
        }) : (0, c.jsx)(tW.default, {
          src: e.avatar ?? "avatars/default/0.png",
          size: 100,
          borderRadius: 24,
          rotate: 30
        }), (0, c.jsxs)("div", {
          className: "w-full absolute bottom-1 flex justify-between items-center px-2",
          children: [(0, c.jsx)("p", {
            className: "font-segoe-ui text-sm text-[#F8FAFC]",
            children: e.name
          }), (0, c.jsx)("div", {
            className: "flex items-center gap-x-4",
            children: o ? (0, c.jsxs)(c.Fragment, {
              children: [a.microphoneEnabled && (0, c.jsx)(vT, {}), !a.cameraEnabled && (0, c.jsx)(vM, {})]
            }) : (0, c.jsx)(vM, {})
          })]
        })]
      })
    }));
  }
  function vR({...e}) {
    return (0, c.jsxs)("svg", {
      width: "197",
      height: "43",
      viewBox: "0 0 197 43",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [(0, c.jsx)("rect", {
        x: "0.5",
        y: "0.696289",
        width: "196",
        height: "41",
        rx: "7.5",
        stroke: "#1C1E24"
      }), (0, c.jsx)("path", {
        d: "M25.0142 11.8628C19.4912 11.8628 15.0142 16.3398 15.0142 21.8628C15.0142 27.3858 19.4912 31.8628 25.0142 31.8628C30.5372 31.8628 35.0142 27.3858 35.0142 21.8628C35.0142 16.3398 30.5372 11.8628 25.0142 11.8628ZM25.0142 13.8628C29.4322 13.8628 33.0142 17.4448 33.0142 21.8628C33.0142 26.2808 29.4322 29.8628 25.0142 29.8628C20.5962 29.8628 17.0142 26.2808 17.0142 21.8628C17.0142 17.4448 20.5962 13.8628 25.0142 13.8628ZM25.0142 17.8628C22.8052 17.8628 21.0142 19.6538 21.0142 21.8628C21.0142 24.0718 22.8052 25.8628 25.0142 25.8628C27.2232 25.8628 29.0142 24.0718 29.0142 21.8628C29.0142 19.6538 27.2232 17.8628 25.0142 17.8628Z",
        fill: "#94A3B8"
      }), (0, c.jsx)("path", {
        d: "M50.2994 26.1963V16.0145H53.7397C54.5352 16.0145 55.1881 16.1504 55.6985 16.4221C56.2089 16.6906 56.5868 17.0602 56.832 17.5308C57.0773 18.0015 57.1999 18.5367 57.1999 19.1366C57.1999 19.7365 57.0773 20.2685 56.832 20.7325C56.5868 21.1965 56.2106 21.5611 55.7035 21.8263C55.1964 22.0881 54.5484 22.219 53.7596 22.219H50.9755V21.1054H53.7198C54.2634 21.1054 54.7009 21.0258 55.0323 20.8667C55.3671 20.7077 55.609 20.4823 55.7582 20.1906C55.9106 19.8956 55.9869 19.5443 55.9869 19.1366C55.9869 18.729 55.9106 18.3727 55.7582 18.0677C55.6057 17.7628 55.3621 17.5275 55.0273 17.3618C54.6926 17.1927 54.2501 17.1082 53.6999 17.1082H51.5323V26.1963H50.2994ZM55.092 21.6224L57.5977 26.1963H56.1658L53.6999 21.6224H55.092ZM62.215 26.3554C61.4792 26.3554 60.8445 26.193 60.3109 25.8682C59.7806 25.54 59.3713 25.0827 59.0829 24.496C58.7979 23.906 58.6554 23.22 58.6554 22.4378C58.6554 21.6556 58.7979 20.9662 59.0829 20.3696C59.3713 19.7697 59.7723 19.3023 60.286 18.9676C60.8031 18.6295 61.4063 18.4605 62.0957 18.4605C62.4934 18.4605 62.8862 18.5268 63.274 18.6594C63.6618 18.7919 64.0147 19.0074 64.3329 19.3057C64.6511 19.6006 64.9047 19.9917 65.0936 20.479C65.2825 20.9662 65.377 21.5661 65.377 22.2787V22.7758H59.4906V21.7616H64.1838C64.1838 21.3308 64.0976 20.9463 63.9252 20.6082C63.7562 20.2702 63.5143 20.0033 63.1994 19.8078C62.8878 19.6122 62.5199 19.5145 62.0957 19.5145C61.6284 19.5145 61.224 19.6305 60.8826 19.8625C60.5446 20.0912 60.2844 20.3895 60.1021 20.7574C59.9198 21.1253 59.8287 21.5197 59.8287 21.9406V22.6167C59.8287 23.1934 59.9281 23.6823 60.127 24.0834C60.3291 24.4811 60.6092 24.7844 60.9672 24.9932C61.3251 25.1987 61.7411 25.3014 62.215 25.3014C62.5233 25.3014 62.8017 25.2583 63.0502 25.1721C63.3021 25.0827 63.5192 24.9501 63.7015 24.7744C63.8838 24.5954 64.0247 24.3734 64.1241 24.1082L65.2576 24.4264C65.1383 24.8109 64.9378 25.1489 64.6561 25.4406C64.3743 25.729 64.0263 25.9543 63.612 26.1167C63.1977 26.2758 62.7321 26.3554 62.215 26.3554ZM70.264 26.3554C69.5481 26.3554 68.9316 26.1863 68.4146 25.8483C67.8975 25.5102 67.4998 25.0445 67.2214 24.4513C66.943 23.858 66.8038 23.1802 66.8038 22.4179C66.8038 21.6423 66.9463 20.9579 67.2314 20.3646C67.5197 19.768 67.9208 19.3023 68.4345 18.9676C68.9515 18.6295 69.5547 18.4605 70.2441 18.4605C70.7811 18.4605 71.265 18.5599 71.6958 18.7588C72.1267 18.9577 72.4797 19.2361 72.7548 19.594C73.0299 19.952 73.2006 20.3696 73.2669 20.8469H72.0936C72.0041 20.4988 71.8052 20.1906 71.497 19.9221C71.1921 19.6504 70.7811 19.5145 70.264 19.5145C69.8066 19.5145 69.4056 19.6338 69.0609 19.8724C68.7195 20.1077 68.4527 20.4408 68.2605 20.8717C68.0716 21.2993 67.9771 21.8014 67.9771 22.3781C67.9771 22.9681 68.0699 23.4818 68.2555 23.9193C68.4444 24.3568 68.7096 24.6965 69.051 24.9385C69.3957 25.1804 69.8 25.3014 70.264 25.3014C70.569 25.3014 70.8457 25.2484 71.0943 25.1423C71.3429 25.0363 71.5533 24.8838 71.7257 24.6849C71.898 24.4861 72.0207 24.2474 72.0936 23.969H73.2669C73.2006 24.4198 73.0365 24.8258 72.7747 25.1871C72.5162 25.545 72.1731 25.83 71.7456 26.0422C71.3213 26.251 70.8275 26.3554 70.264 26.3554ZM78.0843 26.3554C77.3949 26.3554 76.7901 26.1913 76.2697 25.8632C75.7527 25.5351 75.3483 25.076 75.0566 24.4861C74.7683 23.8961 74.6241 23.2067 74.6241 22.4179C74.6241 21.6224 74.7683 20.9281 75.0566 20.3348C75.3483 19.7415 75.7527 19.2808 76.2697 18.9527C76.7901 18.6246 77.3949 18.4605 78.0843 18.4605C78.7737 18.4605 79.377 18.6246 79.894 18.9527C80.4144 19.2808 80.8187 19.7415 81.1071 20.3348C81.3987 20.9281 81.5446 21.6224 81.5446 22.4179C81.5446 23.2067 81.3987 23.8961 81.1071 24.4861C80.8187 25.076 80.4144 25.5351 79.894 25.8632C79.377 26.1913 78.7737 26.3554 78.0843 26.3554ZM78.0843 25.3014C78.608 25.3014 79.0389 25.1672 79.377 24.8987C79.715 24.6302 79.9653 24.2773 80.1277 23.8398C80.2901 23.4023 80.3713 22.9283 80.3713 22.4179C80.3713 21.9075 80.2901 21.4318 80.1277 20.991C79.9653 20.5502 79.715 20.1939 79.377 19.9221C79.0389 19.6504 78.608 19.5145 78.0843 19.5145C77.5607 19.5145 77.1298 19.6504 76.7917 19.9221C76.4537 20.1939 76.2034 20.5502 76.041 20.991C75.8786 21.4318 75.7974 21.9075 75.7974 22.4179C75.7974 22.9283 75.8786 23.4023 76.041 23.8398C76.2034 24.2773 76.4537 24.6302 76.7917 24.8987C77.1298 25.1672 77.5607 25.3014 78.0843 25.3014ZM83.3356 26.1963V18.5599H84.4691V19.7133H84.5487C84.6879 19.3355 84.9397 19.0289 85.3043 18.7936C85.6689 18.5583 86.0799 18.4406 86.5373 18.4406C86.6235 18.4406 86.7312 18.4423 86.8604 18.4456C86.9897 18.4489 87.0875 18.4539 87.1538 18.4605V19.6537C87.114 19.6437 87.0228 19.6288 86.8803 19.6089C86.7411 19.5857 86.5936 19.5741 86.4379 19.5741C86.0666 19.5741 85.7352 19.652 85.4435 19.8078C85.1552 19.9603 84.9265 20.1724 84.7575 20.4442C84.5917 20.7126 84.5089 21.0192 84.5089 21.3639V26.1963H83.3356ZM91.1957 26.3554C90.5593 26.3554 89.9975 26.1946 89.5103 25.8731C89.0231 25.5483 88.6419 25.0909 88.3668 24.501C88.0917 23.9077 87.9542 23.2067 87.9542 22.398C87.9542 21.5959 88.0917 20.8999 88.3668 20.3099C88.6419 19.72 89.0247 19.2642 89.5153 18.9427C90.0058 18.6212 90.5726 18.4605 91.2156 18.4605C91.7127 18.4605 92.1055 18.5434 92.3938 18.7091C92.6855 18.8715 92.9076 19.0571 93.06 19.2659C93.2158 19.4714 93.3368 19.6404 93.4229 19.773H93.5224V16.0145H94.6957V26.1963H93.5621V25.023H93.4229C93.3368 25.1622 93.2141 25.3379 93.055 25.55C92.896 25.7588 92.6689 25.9461 92.3739 26.1118C92.079 26.2742 91.6862 26.3554 91.1957 26.3554ZM91.3548 25.3014C91.8254 25.3014 92.2231 25.1788 92.5479 24.9335C92.8728 24.6849 93.1197 24.3419 93.2887 23.9044C93.4577 23.4636 93.5423 22.9548 93.5423 22.3781C93.5423 21.808 93.4594 21.3092 93.2937 20.8817C93.128 20.4508 92.8827 20.116 92.5579 19.8774C92.2331 19.6354 91.832 19.5145 91.3548 19.5145C90.8576 19.5145 90.4433 19.6421 90.1119 19.8973C89.7837 20.1492 89.5368 20.4922 89.3711 20.9264C89.2087 21.3573 89.1275 21.8412 89.1275 22.3781C89.1275 22.9217 89.2103 23.4155 89.3761 23.8596C89.5451 24.3005 89.7937 24.6518 90.1218 24.9136C90.4532 25.1721 90.8642 25.3014 91.3548 25.3014Z",
        fill: "#94A3B8"
      }), (0, c.jsx)("path", {
        d: "M171.344 19.5581C170.424 19.5581 169.678 20.3039 169.678 21.2248C169.678 22.1456 170.424 22.8914 171.344 22.8914C172.265 22.8914 173.011 22.1456 173.011 21.2248C173.011 20.3039 172.265 19.5581 171.344 19.5581ZM178.011 19.5581C177.09 19.5581 176.344 20.3039 176.344 21.2248C176.344 22.1456 177.09 22.8914 178.011 22.8914C178.932 22.8914 179.678 22.1456 179.678 21.2248C179.678 20.3039 178.932 19.5581 178.011 19.5581ZM184.678 19.5581C183.757 19.5581 183.011 20.3039 183.011 21.2248C183.011 22.1456 183.757 22.8914 184.678 22.8914C185.599 22.8914 186.344 22.1456 186.344 21.2248C186.344 20.3039 185.599 19.5581 184.678 19.5581Z",
        fill: "#94A3B8"
      })]
    });
  }
  function vV({...e}) {
    return (0, c.jsxs)("svg", {
      width: "98",
      height: "43",
      viewBox: "0 0 98 43",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: [(0, c.jsx)("rect", {
        x: "0.5",
        y: "0.696289",
        width: "97",
        height: "41",
        rx: "7.5",
        stroke: "#1C1E24"
      }), (0, c.jsx)("path", {
        d: "M34.1193 21.1948C34.1193 20.5998 33.9813 20.0158 33.7133 19.5388L30.5253 13.8828C29.9833 12.9178 28.7573 12.1948 27.6503 12.1948H21.3383C20.2313 12.1948 19.0053 12.9178 18.4633 13.8828L15.2753 19.5388C14.7383 20.4928 14.7383 21.8968 15.2753 22.8508L18.4633 28.5068C19.0053 29.4718 20.2313 30.1948 21.3383 30.1948H27.6503C28.7573 30.1948 29.9833 29.4718 30.5253 28.5068L33.7133 22.8508C33.9813 22.3738 34.1193 21.7898 34.1193 21.1948ZM31.9633 20.5068C32.1573 20.8528 32.1573 21.5368 31.9633 21.8828L28.7753 27.5388C28.5873 27.8738 28.0353 28.1948 27.6503 28.1948H21.3383C20.9533 28.1948 20.4013 27.8738 20.2133 27.5388L17.0253 21.8828C16.8313 21.5368 16.8313 20.8528 17.0253 20.5068L20.2133 14.8508C20.4013 14.5158 20.9533 14.1948 21.3383 14.1948H27.6503C28.0353 14.1948 28.5873 14.5158 28.7753 14.8508L31.9633 20.5068Z",
        fill: "url(#paint0_radial_22_3606)"
      }), (0, c.jsx)("path", {
        d: "M24.4987 16.9478C22.8879 16.9478 21.582 18.3469 21.582 20.0728C21.582 21.7986 22.8879 23.1978 24.4987 23.1978C26.1095 23.1978 27.4153 21.7986 27.4153 20.0728C27.4153 18.3469 26.1095 16.9478 24.4987 16.9478ZM24.4987 18.1978C25.4652 18.1978 26.2487 19.0372 26.2487 20.0728C26.2487 21.1083 25.4652 21.9478 24.4987 21.9478C23.5322 21.9478 22.7487 21.1083 22.7487 20.0728C22.7487 19.0372 23.5322 18.1978 24.4987 18.1978ZM22.4388 24.0181C20.9138 24.4646 19.832 25.8854 19.832 27.5728V27.8228C19.832 28.168 20.0932 28.4478 20.4154 28.4478H28.582C28.9042 28.4478 29.1653 28.168 29.1653 27.8228V27.5728C29.1653 25.8854 28.0836 24.4646 26.5585 24.0181C26.4278 23.9798 26.2994 23.9975 26.1758 24.0571C25.6417 24.315 25.0732 24.4478 24.4987 24.4478C23.9242 24.4478 23.3556 24.315 22.8216 24.0571C22.698 23.9975 22.5695 23.9798 22.4388 24.0181ZM22.6758 25.2681C23.2648 25.5068 23.8685 25.6978 24.4987 25.6978C25.1289 25.6978 25.7325 25.5068 26.3216 25.2681C27.3152 25.5906 27.9987 26.4893 27.9987 27.5728V28.1978H20.9987V27.5728C20.9987 26.4893 21.6821 25.5906 22.6758 25.2681Z",
        fill: "url(#paint1_radial_22_3606)"
      }), (0, c.jsx)("path", {
        d: "M67.1777 13.2246C64.9687 13.2246 63.1777 15.0156 63.1777 17.2246V25.2246C63.1777 25.7766 63.2877 26.3086 63.4897 26.7866C63.6957 27.2736 63.9947 27.7026 64.3657 28.0686C64.7237 28.4216 65.1447 28.7136 65.6157 28.9126C66.1007 29.1206 66.6157 29.2246 67.1777 29.2246H79.1777C81.3867 29.2246 83.1777 27.4336 83.1777 25.2246V17.2246C83.1777 15.0156 81.3867 13.2246 79.1777 13.2246H67.1777ZM67.1777 15.2246H79.1777C80.2827 15.2246 81.1777 16.1196 81.1777 17.2246L81.1787 22.9836C79.1477 21.4666 77.6787 21.5846 75.3967 22.9436C73.3907 20.2026 71.4617 18.6986 69.5837 18.8496C68.1197 18.9676 66.7897 19.8946 65.1887 21.8566L65.1777 17.2246C65.1777 16.1196 66.0727 15.2246 67.1777 15.2246ZM78.1777 17.2246C77.6257 17.2246 77.1777 17.6726 77.1777 18.2246C77.1777 18.7766 77.6257 19.2246 78.1777 19.2246C78.7297 19.2246 79.1777 18.7766 79.1777 18.2246C79.1777 17.6726 78.7297 17.2246 78.1777 17.2246ZM69.6777 20.8496C71.0997 20.7136 72.5117 22.0536 74.3337 24.7866C74.6407 25.2466 75.2807 25.3746 75.7397 25.0686C78.2377 23.4036 78.8687 23.4176 81.0527 25.5366C81.0487 25.5606 81.0267 25.5756 81.0217 25.5996C80.9307 26.0236 80.7507 26.4076 80.4587 26.6936C80.1077 26.9986 79.6797 27.2246 79.1777 27.2246H67.1777C66.6637 27.2246 66.2307 27.0216 65.8967 26.6936C65.5627 26.3656 65.3267 25.9116 65.2717 25.4126C66.9497 22.5496 68.3187 20.9796 69.6777 20.8496Z",
        fill: "#94A3B8"
      }), (0, c.jsxs)("defs", {
        children: [(0, c.jsxs)("radialGradient", {
          id: "paint0_radial_22_3606",
          cx: "0",
          cy: "0",
          r: "1",
          gradientUnits: "userSpaceOnUse",
          gradientTransform: "translate(33.2254 14.7791) rotate(136.325) scale(22.8538 22.8343)",
          children: [(0, c.jsx)("stop", {
            stopColor: "#FFD840"
          }), (0, c.jsx)("stop", {
            offset: "0.558578",
            stopColor: "#F3ACFF"
          }), (0, c.jsx)("stop", {
            offset: "1",
            stopColor: "#8AECFF"
          })]
        }), (0, c.jsxs)("radialGradient", {
          id: "paint1_radial_22_3606",
          cx: "0",
          cy: "0",
          r: "1",
          gradientUnits: "userSpaceOnUse",
          gradientTransform: "translate(33.2252 14.7791) rotate(136.325) scale(22.8538 22.8343)",
          children: [(0, c.jsx)("stop", {
            stopColor: "#FFD840"
          }), (0, c.jsx)("stop", {
            offset: "0.558578",
            stopColor: "#F3ACFF"
          }), (0, c.jsx)("stop", {
            offset: "1",
            stopColor: "#8AECFF"
          })]
        })]
      })]
    });
  }
  function vB({...e}) {
    return (0, c.jsx)("svg", {
      width: "32",
      height: "32",
      viewBox: "0 0 32 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M7.99902 6.99072C7.74302 6.99072 7.48803 7.0937 7.29303 7.2887C6.90203 7.6797 6.93202 8.3307 7.32202 8.7207L8.09402 9.48371C6.85802 10.1647 5.99902 11.4807 5.99902 12.9907V18.9907C5.99902 21.1997 7.79002 22.9907 9.99903 22.9907H16.999C18.232 22.9907 19.369 22.4227 20.113 21.5147L22.268 23.6668C22.659 24.0568 23.327 24.0997 23.718 23.7097C24.108 23.3187 24.108 22.6627 23.718 22.2717L20.561 19.1157C20.199 18.7627 10.795 9.34973 10.718 9.27173L8.71802 7.27173C8.52202 7.07673 8.25502 6.99072 7.99902 6.99072ZM14.999 8.99072C14.447 8.99072 13.999 9.43872 13.999 9.99072C13.999 10.5427 14.447 10.9907 14.999 10.9907H16.999C18.104 10.9907 18.999 11.8857 18.999 12.9907V14.9907C18.984 15.3097 19.192 15.6097 19.343 15.7407L19.811 16.2097C20.203 16.5957 20.829 16.5987 21.218 16.2097L23.999 13.4287V19.9907C23.999 20.5427 24.447 20.9907 24.999 20.9907C25.551 20.9907 25.999 20.5427 25.999 19.9907V10.9907C25.999 10.5457 25.722 10.1977 25.374 10.0537C25.026 9.90871 24.595 9.95673 24.28 10.2717L20.999 13.5537V12.9907C20.999 10.7817 19.208 8.99072 16.999 8.99072H14.999ZM9.64102 11.0367L18.687 20.0687C18.329 20.6227 17.69 20.9907 16.999 20.9907H9.99903C8.89402 20.9907 7.99902 20.0957 7.99902 18.9907V12.9907C7.99902 12.0077 8.70602 11.2047 9.64102 11.0367Z",
        fill: "currentColor"
      })
    });
  }
  function vH({...e}) {
    return (0, c.jsx)("svg", {
      width: "32",
      height: "32",
      viewBox: "0 0 32 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M9.99902 9.00488C7.79002 9.00488 5.99902 10.7959 5.99902 13.0049V19.0049C5.99902 21.2139 7.79002 23.0049 9.99902 23.0049H16.999C19.208 23.0049 20.999 21.2139 20.999 19.0049V18.4429L24.28 21.7239C24.91 22.3539 25.999 21.8959 25.999 21.0049V11.0049C25.999 10.5599 25.722 10.2119 25.374 10.0669C25.026 9.92289 24.595 9.97089 24.28 10.2859C23.87 10.6959 22.334 12.2319 20.999 13.5669V13.0049C20.999 10.7959 19.208 9.00488 16.999 9.00488H9.99902ZM9.99902 11.0049H16.999C18.104 11.0049 18.999 11.8999 18.999 13.0049V16.0049V19.0049C18.999 20.1099 18.104 21.0049 16.999 21.0049H9.99902C8.89402 21.0049 7.99902 20.1099 7.99902 19.0049V13.0049C7.99902 11.8999 8.89402 11.0049 9.99902 11.0049ZM23.999 13.4429V18.5669L21.437 16.0049C22.151 15.2899 22.956 14.4849 23.999 13.4429Z",
        fill: "currentColor"
      })
    });
  }
  function vJ({...e}) {
    return (0, c.jsx)("svg", {
      width: "32",
      height: "32",
      viewBox: "0 0 32 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M15.9653 5.95312C13.1858 5.95312 10.9326 8.19213 10.9326 10.9531V14.9531C10.9326 17.7141 13.1858 19.9531 15.9653 19.9531C18.7448 19.9531 20.998 17.7141 20.998 14.9531V10.9531C20.998 8.19213 18.7448 5.95312 15.9653 5.95312ZM15.9784 7.95312C17.6461 7.95312 18.998 9.29612 18.998 10.9531V14.9531C18.998 16.6101 17.6461 17.9531 15.9784 17.9531C14.3107 17.9531 12.9587 16.6101 12.9587 14.9531V10.9531C12.9587 9.29612 14.3107 7.95312 15.9784 7.95312ZM9.29655 17.9361C9.04815 17.8681 8.74884 17.8791 8.50704 18.0151C8.02354 18.2881 7.85534 18.9101 8.12964 19.3911C9.55934 21.8941 12.0154 23.5691 15.0031 23.8981L14.998 24.9531C14.998 25.5051 15.4421 25.9531 15.998 25.9531C16.5539 25.9531 16.998 25.5051 16.998 24.9531L16.9938 23.8931C19.8491 23.5721 22.4171 21.9211 23.8568 19.4531C24.1356 18.9751 23.9918 18.3861 23.5108 18.1091C23.0299 17.8321 22.4056 17.9751 22.1268 18.4531C20.8744 20.6001 18.5409 21.9531 15.998 21.9531C13.4319 21.9531 11.1244 20.5921 9.88075 18.4141C9.74365 18.1741 9.54485 18.0051 9.29655 17.9361Z",
        fill: "currentColor"
      })
    });
  }
  function vW({...e}) {
    return (0, c.jsx)("svg", {
      width: "32",
      height: "32",
      viewBox: "0 0 32 32",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M15.9977 5.95312C13.2407 5.95312 11.0047 8.19013 11.0047 10.9501V14.9481C11.0047 15.5001 11.4517 15.9471 12.0037 15.9471C12.5547 15.9471 13.0017 15.5001 13.0017 14.9481V10.9501C13.0017 9.29413 14.3437 7.95211 15.9977 7.95211C16.7417 7.95211 17.4497 8.21711 17.9947 8.70111C18.4067 9.06811 19.0327 9.05212 19.3987 8.63913C19.7647 8.22613 19.7177 7.56912 19.3057 7.20212C18.3987 6.39612 17.2357 5.95312 15.9977 5.95312ZM22.9877 7.95211C22.7317 7.95211 22.4647 8.03812 22.2697 8.23312L19.2737 11.2621C19.2227 11.3131 8.2898 22.2251 8.2898 22.2251C7.9008 22.6151 7.9008 23.2711 8.2898 23.6611C8.6798 24.0521 9.3308 24.0431 9.7208 23.6531L10.9777 22.3711C12.1637 23.1801 13.5937 23.7671 15.0127 23.8901L14.9997 24.9541C14.9997 25.5061 15.4467 25.9531 15.9977 25.9531C16.5497 25.9531 16.9967 25.5061 16.9967 24.9541L16.9697 23.8941C19.9997 23.5161 22.4327 21.9111 23.8617 19.4451C24.1377 18.9671 23.9637 18.3791 23.4867 18.1021C23.2487 17.9641 22.9847 17.9111 22.7377 17.9771C22.4907 18.0431 22.2517 18.2071 22.1137 18.4461C20.8717 20.5911 18.6827 21.9481 15.9827 21.9411C14.6967 21.9371 13.5047 21.5641 12.4377 20.9271L13.8677 19.4691C14.4987 19.7471 15.2867 19.9451 15.9977 19.9451C18.7547 19.9451 20.9907 17.7071 20.9907 14.9481V12.3871L23.7057 9.67013C24.0947 9.27913 24.0947 8.62312 23.7057 8.23312C23.5107 8.03812 23.2427 7.95211 22.9877 7.95211ZM18.9937 14.3861V14.9481C18.9937 16.6041 17.6517 17.9461 15.9977 17.9461C15.8407 17.9461 15.6267 17.9241 15.4747 17.9011C16.5757 16.8001 17.7127 15.6641 18.9937 14.3861Z",
        fill: "currentColor"
      })
    });
  }
  function vG({...e}) {
    return (0, c.jsx)("svg", {
      width: "20",
      height: "22",
      viewBox: "0 0 20 22",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M10.012 2.36182C5.40955 2.36182 1.67871 6.09266 1.67871 10.6952C1.67871 15.2976 5.40955 19.0284 10.012 19.0284C14.6145 19.0284 18.3454 15.2976 18.3454 10.6952C18.3454 6.09266 14.6145 2.36182 10.012 2.36182ZM10.012 4.02849C13.6937 4.02849 16.6787 7.01349 16.6787 10.6952C16.6787 14.3768 13.6937 17.3618 10.012 17.3618C6.33038 17.3618 3.34538 14.3768 3.34538 10.6952C3.34538 7.01349 6.33038 4.02849 10.012 4.02849ZM7.51205 7.02348C6.67871 7.02348 5.84538 7.40932 5.84538 8.19515C5.84538 8.65516 6.21871 9.02849 6.67871 9.02849C6.93788 9.02849 7.15122 8.90182 7.30372 8.71599C7.36205 8.70432 7.42205 8.69015 7.51205 8.69015C7.60205 8.69015 7.66205 8.70432 7.72038 8.71599C7.87288 8.90182 8.08622 9.02849 8.34538 9.02849C8.80538 9.02849 9.17872 8.65516 9.17872 8.19515C9.17872 7.40932 8.34538 7.02348 7.51205 7.02348ZM12.512 7.02348C11.607 7.02348 10.8453 7.29682 10.8453 8.19515C10.8453 8.65516 11.2187 9.02849 11.6787 9.02849C11.9378 9.02849 12.1512 8.90182 12.3037 8.71599C12.362 8.70432 12.422 8.69015 12.512 8.69015C12.602 8.69015 12.662 8.70432 12.7204 8.71599C12.8729 8.90182 13.0862 9.02849 13.3454 9.02849C13.8054 9.02849 14.1787 8.65516 14.1787 8.19515C14.1787 7.29682 13.417 7.02348 12.512 7.02348ZM5.92371 10.7209C5.39954 10.7284 5.00955 11.1976 5.11621 11.7109C5.59621 14.0118 7.63288 15.6951 10.012 15.6951C12.3904 15.6951 14.427 14.0101 14.9079 11.7109C15.0154 11.1984 14.6245 10.7293 14.1004 10.7209C12.5387 10.6976 7.53704 10.6984 5.92371 10.7209ZM7.1262 12.3743C8.79704 12.3651 11.2353 12.3551 12.8845 12.3651C12.2803 13.4401 11.1712 14.0284 10.012 14.0284C8.85205 14.0284 7.65371 13.3626 7.1262 12.3743Z",
        fill: "#94A3B8"
      })
    });
  }
  function vK({...e}) {
    return (0, c.jsx)("svg", {
      width: "21",
      height: "18",
      viewBox: "0 0 21 18",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M3.01367 0.714844C1.35677 0.714844 0.0136719 2.05784 0.0136719 3.71484V11.7147C0.0136719 13.3717 1.35677 14.7147 3.01367 14.7147H4.07617C4.62847 14.7147 5.07617 14.2667 5.07617 13.7147C5.07617 13.1627 4.62847 12.7147 4.07617 12.7147H3.01367C2.46137 12.7147 2.01367 12.2667 2.01367 11.7147V3.71484C2.01367 3.16284 2.46137 2.71484 3.01367 2.71484H17.0137C17.5657 2.71484 18.0137 3.16284 18.0137 3.71484V11.7147C18.0137 12.2667 17.5657 12.7147 17.0137 12.7147H16.0137C15.4617 12.7147 15.0137 13.1627 15.0137 13.7147C15.0137 14.2667 15.4617 14.7147 16.0137 14.7147H17.0137C18.6707 14.7147 20.0137 13.3717 20.0137 11.7147V3.71484C20.0137 2.05784 18.6707 0.714844 17.0137 0.714844H3.01367ZM10.0137 11.7147C9.75767 11.7147 9.49067 11.8008 9.29467 11.9958L5.29487 15.9957C4.66497 16.6257 5.12277 17.7147 6.01367 17.7147H14.0137C14.9047 17.7147 15.3627 16.6257 14.7327 15.9957C14.2327 15.4957 11.2327 12.4958 10.7327 11.9958C10.5367 11.8008 10.2697 11.7147 10.0137 11.7147Z",
        fill: "#94A3B8"
      })
    });
  }
  function vq({...e}) {
    return (0, c.jsx)("svg", {
      width: "40",
      height: "41",
      viewBox: "0 0 40 41",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M25.0142 11.626C24.7582 11.626 24.4912 11.712 24.2952 11.907C23.9052 12.298 23.9052 12.954 24.2952 13.345L25.0762 14.126L24.2952 14.907C23.9052 15.298 23.9052 15.954 24.2952 16.345C24.6862 16.735 25.3422 16.735 25.7332 16.345L26.5142 15.564L27.2952 16.345C27.6862 16.735 28.3422 16.735 28.7332 16.345C29.1232 15.954 29.1232 15.298 28.7332 14.907L27.9522 14.126L28.7332 13.345C29.1232 12.954 29.1232 12.298 28.7332 11.907C28.5372 11.712 28.2702 11.626 28.0142 11.626C27.7582 11.626 27.4912 11.712 27.2952 11.907L26.5142 12.688L25.7332 11.907C25.5372 11.712 25.2702 11.626 25.0142 11.626ZM14.5142 12.626C12.4622 12.626 10.0142 15.074 10.0142 17.126C10.0142 19.308 12.0532 23.102 14.2952 25.345C14.5012 25.55 15.0902 26.14 15.2952 26.345C17.5372 28.587 21.3322 30.626 23.5142 30.626C25.5662 30.626 28.0142 28.178 28.0142 26.126C28.0142 24.074 25.5662 21.626 23.5142 21.626C23.1042 21.626 22.6822 21.789 21.8892 22.157C21.8162 22.191 21.2062 22.489 21.0452 22.564C19.9292 22.257 18.4172 20.724 18.0762 19.564C18.1532 19.394 18.4542 18.812 18.4832 18.751C18.8662 17.939 19.0142 17.541 19.0142 17.126C19.0142 15.074 16.5662 12.626 14.5142 12.626ZM14.5142 14.626C15.4622 14.626 17.0142 16.178 17.0142 17.126C17.0142 17.101 16.8802 17.463 16.6702 17.907C16.6422 17.967 16.3102 18.611 16.2332 18.782C15.9972 19.31 15.9682 19.476 16.0452 19.845C16.4652 21.846 18.8442 24.237 20.8262 24.595C21.1832 24.659 21.2712 24.628 21.8262 24.376C21.9822 24.306 22.6632 24.002 22.7332 23.97C23.1732 23.765 23.5352 23.626 23.5142 23.626C24.4622 23.626 26.0142 25.178 26.0142 26.126C26.0142 27.074 24.4622 28.626 23.5142 28.626C21.9522 28.626 18.6352 26.81 16.7332 24.907C16.5272 24.702 15.9382 24.112 15.7332 23.907C13.8302 22.005 12.0142 18.688 12.0142 17.126C12.0142 16.178 13.5662 14.626 14.5142 14.626Z",
        fill: "#F87171"
      })
    });
  }
  function vX({...e}) {
    return (0, c.jsx)("svg", {
      width: "26",
      height: "26",
      viewBox: "0 0 26 26",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M16.4345 4.33936C13.9492 4.33936 11.9345 6.35436 11.9345 8.83936C11.9345 11.3244 13.9492 13.3394 16.4345 13.3394C18.9198 13.3394 20.9345 11.3244 20.9345 8.83936C20.9345 6.35436 18.9198 4.33936 16.4345 4.33936ZM8.93457 5.33936C6.72547 5.33936 4.93457 7.13036 4.93457 9.33936C4.93457 11.5484 6.72547 13.3394 8.93457 13.3394C9.76397 13.3394 10.5496 13.0864 11.2157 12.6204C11.6684 12.3044 11.7821 11.6674 11.4657 11.2144C11.1493 10.7614 10.5435 10.6794 10.0908 10.9954C9.75787 11.2284 9.35077 11.3394 8.93457 11.3394C7.82997 11.3394 6.93457 10.4444 6.93457 9.33936C6.93457 8.23436 7.82997 7.33936 8.93457 7.33936C9.26077 7.33936 9.55917 7.41135 9.84077 7.55835C10.3308 7.81335 10.9609 7.64137 11.2157 7.15137C11.4706 6.66237 11.2682 6.03134 10.7783 5.77734C10.2133 5.48334 9.58397 5.33936 8.93457 5.33936ZM16.4345 6.33936C17.8152 6.33936 18.9345 7.45836 18.9345 8.83936C18.9345 10.2204 17.8152 11.3394 16.4345 11.3394C15.0538 11.3394 13.9345 10.2204 13.9345 8.83936C13.9345 7.45836 15.0538 6.33936 16.4345 6.33936ZM5.99707 14.6834C4.16297 15.4404 2.93457 17.2954 2.93457 19.3394V21.3394C2.93457 21.8914 3.38227 22.3394 3.93457 22.3394H7.93457C8.48687 22.3394 8.93457 21.8914 8.93457 21.3394C8.93457 20.7874 8.48687 20.3394 7.93457 20.3394H4.93457V19.3394C4.93457 18.2154 5.60127 17.1834 6.36757 16.7294C7.08827 17.0334 7.85067 17.2634 8.52867 17.3204C9.07907 17.3674 9.57537 16.9524 9.62207 16.4014C9.66877 15.8514 9.27107 15.3854 8.72077 15.3384C8.28177 15.3014 7.80197 15.1694 7.24707 14.9334C7.11307 14.8764 7.03527 14.8314 6.77837 14.7144C6.52647 14.5994 6.25287 14.5774 5.99707 14.6834ZM12.997 14.6834C11.1629 15.4404 9.93457 17.2954 9.93457 19.3394V21.3394C9.93457 21.8914 10.3823 22.3394 10.9345 22.3394H21.9345C22.4868 22.3394 22.9345 21.8914 22.9345 21.3394V19.3394C22.9345 17.3434 21.6993 15.5334 19.872 14.7454C19.6148 14.6344 19.3151 14.6314 19.0595 14.7454C18.1747 15.1424 17.3127 15.3394 16.4345 15.3394C15.5593 15.3394 14.6943 15.1314 13.7783 14.7144C13.5264 14.5994 13.2528 14.5774 12.997 14.6834ZM13.3815 16.7294C14.3263 17.0874 15.4654 17.3394 16.4345 17.3394C17.396 17.3394 18.488 17.1043 19.4137 16.7623C20.3163 17.2763 20.9345 18.2384 20.9345 19.3394V20.3394H11.9345V19.3394C11.9345 18.1744 12.5904 17.1924 13.3815 16.7294Z",
        fill: "#94A3B8"
      })
    });
  }
  function vY({...e}) {
    return (0, c.jsx)("svg", {
      width: "26",
      height: "26",
      viewBox: "0 0 26 26",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M6.9541 5.40771C4.7451 5.40771 2.9541 7.19871 2.9541 9.40771V21.4077C2.9541 22.2317 3.88809 22.6837 4.54809 22.1887L8.26611 19.4077H18.9541C21.1631 19.4077 22.9541 17.6167 22.9541 15.4077V9.40771C22.9541 7.19871 21.1631 5.40771 18.9541 5.40771H6.9541ZM6.9541 7.40771H18.9541C20.0591 7.40771 20.9541 8.30271 20.9541 9.40771V15.4077C20.9541 16.5127 20.0591 17.4077 18.9541 17.4077H7.9541C7.7381 17.4077 7.5331 17.4657 7.3601 17.5957L4.9541 19.4077V9.40771C4.9541 8.30271 5.8491 7.40771 6.9541 7.40771Z",
        fill: "#94A3B8"
      })
    });
  }
  function vQ({...e}) {
    return (0, c.jsx)("svg", {
      width: "26",
      height: "26",
      viewBox: "0 0 26 26",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M6.91797 6.18066C6.66207 6.18066 6.42577 6.29764 6.23047 6.49364C4.36757 8.35565 3.29297 10.8677 3.29297 13.5557C3.29297 16.2267 4.35637 18.7267 6.19917 20.5867C6.58797 20.9797 7.21317 20.9757 7.60547 20.5867C7.99777 20.1987 7.99417 19.5727 7.60547 19.1807C6.13007 17.6917 5.29297 15.6947 5.29297 13.5557C5.29297 11.4037 6.14517 9.39065 7.63677 7.89965C8.02727 7.50865 8.02717 6.88364 7.63677 6.49364C7.44147 6.29764 7.17387 6.18066 6.91797 6.18066ZM19.6368 6.18066C19.3808 6.18066 19.1441 6.26666 18.9492 6.46166C18.5595 6.85366 18.558 7.50965 18.9492 7.89965C20.4472 9.39165 21.293 11.3987 21.293 13.5557C21.293 15.7087 20.442 17.7207 18.9492 19.2117C18.5586 19.6027 18.5589 20.2277 18.9492 20.6177C19.3396 21.0087 19.9648 21.0087 20.3555 20.6177C22.22 18.7557 23.293 16.2447 23.293 13.5557C23.293 10.8617 22.2265 8.32566 20.3555 6.46166C20.1599 6.26666 19.8927 6.18066 19.6368 6.18066ZM9.79297 8.99365C9.53707 8.99165 9.27057 9.08065 9.07417 9.27465C7.94187 10.3937 7.29297 11.9317 7.29297 13.5557C7.29297 15.1427 7.92487 16.6307 9.01177 17.7437C9.39757 18.1387 10.0229 18.1607 10.418 17.7747C10.8131 17.3887 10.8039 16.7317 10.418 16.3367C9.69237 15.5937 9.29297 14.6157 9.29297 13.5557C9.29297 12.4717 9.72447 11.4597 10.4805 10.7117C10.8733 10.3237 10.8687 9.69866 10.4805 9.30566C10.2864 9.10966 10.0489 8.99465 9.79297 8.99365ZM16.793 8.99365C16.5371 8.99565 16.2677 9.07765 16.0742 9.27465C15.6873 9.66865 15.7115 10.3247 16.1055 10.7117C16.8671 11.4597 17.293 12.4667 17.293 13.5557C17.293 14.6427 16.8651 15.6517 16.1055 16.3997C15.7119 16.7867 15.6868 17.4117 16.0742 17.8057C16.4617 18.1997 17.1182 18.2247 17.5118 17.8367C18.6495 16.7167 19.293 15.1847 19.293 13.5557C19.293 11.9247 18.6525 10.3947 17.5118 9.27465C17.3147 9.08065 17.0489 8.99065 16.793 8.99365ZM13.293 11.5557C12.1884 11.5557 11.293 12.4507 11.293 13.5557C11.293 14.6607 12.1884 15.5557 13.293 15.5557C14.3976 15.5557 15.293 14.6607 15.293 13.5557C15.293 12.4507 14.3976 11.5557 13.293 11.5557Z",
        fill: "#94A3B8"
      })
    });
  }
  function v1({...e}) {
    return (0, c.jsx)("svg", {
      width: "24",
      height: "24",
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...e,
      children: (0, c.jsx)("path", {
        d: "M8 8V7.2C8 6.0799 8 5.51984 8.21799 5.09202C8.40973 4.71569 8.71569 4.40973 9.09202 4.21799C9.51984 4 10.0799 4 11.2 4H16.8C17.9201 4 18.4802 4 18.908 4.21799C19.2843 4.40973 19.5903 4.71569 19.782 5.09202C20 5.51984 20 6.0799 20 7.2V12.8C20 13.9201 20 14.4802 19.782 14.908C19.5903 15.2843 19.2843 15.5903 18.908 15.782C18.4802 16 17.9201 16 16.8 16H16M16 11.2V16.8C16 17.9201 16 18.4802 15.782 18.908C15.5903 19.2843 15.2843 19.5903 14.908 19.782C14.4802 20 13.9201 20 12.8 20H7.2C6.0799 20 5.51984 20 5.09202 19.782C4.71569 19.5903 4.40973 19.2843 4.21799 18.908C4 18.4802 4 17.9201 4 16.8V11.2C4 10.0799 4 9.51984 4.21799 9.09202C4.40973 8.71569 4.71569 8.40973 5.09202 8.21799C5.51984 8 6.0799 8 7.2 8H12.8C13.9201 8 14.4802 8 14.908 8.21799C15.2843 8.40973 15.5903 8.71569 15.782 9.09202C16 9.51984 16 10.0799 16 11.2Z",
        stroke: "white",
        strokeOpacity: "0.4",
        strokeWidth: "2",
        strokeLinecap: "round"
      })
    });
  }
  function v0({data: e, id: t, nextStateAction: n}) {
    let r = (0, g.useWebCallStore)(e => e), [i, a] = (0, f.useState)(!1), [o, s] = (0, f.useState)(!1), l = [{
      name: r.displayName,
      avatar: r.avatarPath,
      id: ""
    }, ...e.participants], u = l.length >= 5 ? 3 : 2;
    return ((0, f.useEffect)(() => {
      if (e.hint) {
        let e = setTimeout(() => {
          (clearTimeout(e), s(!0));
        }, (0, ed.getRandom)(1000, 2000));
        return () => {
          clearTimeout(e);
        };
      }
    }, [e.hint]), (0, f.useEffect)(() => {
      let e = setTimeout(() => {
        (clearTimeout(e), a(!0));
      }, (0, ed.getRandom)(4000, 6000));
      return () => {
        clearTimeout(e);
      };
    }, [i]), (0, c.jsxs)("div", {
      className: "relative w-full flex flex-col items-center gap-y-9 h-full max-h-[calc(100dvh-5rem)] bg-[#121214]",
      children: [(0, c.jsxs)("div", {
        className: "absolute max-w-sm w-full md:right-2.5 bottom-20 z-50 flex flex-col gap-y-4",
        children: [o && (0, c.jsxs)("div", {
          className: "relative w-full flex flex-col items-center border border-white/20 bg-[#23262F]/50 backdrop-blur-2xl gap-y-3 rounded-xl py-6 px-4",
          children: [(0, c.jsx)(p.default, {
            src: "share.svg",
            alt: "",
            width: 48,
            height: 48,
            className: "size-[48px]"
          }), (0, c.jsx)("button", {
            onClick: function (e) {
              e?.preventDefault?.();
              window.openModal();
            },
            className: "cursor-pointer absolute top-4 right-4",
            children: (0, c.jsx)(vz.default, {})
          }), (0, c.jsx)("p", {
            className: "font-segoe-ui text-[#E2E8F0] text-base",
            children: "Share link to invite others"
          }), (0, c.jsxs)("div", {
            className: "w-full bg-[#121214] rounded-lg h-10 flex items-center justify-between px-3",
            children: [(0, c.jsx)("p", {
              className: "font-segoe-ui max-w-72 w-full overflow-hidden text-ellipsis text-nowrap text-[#CBD5E1]/70",
              children: window.location.href
            }), (0, c.jsx)("div", {
              className: "h-1/2 w-px bg-[#23262F]"
            }), (0, c.jsx)("button", {
              className: "cursor-pointer",
              onClick: function (e) {
                e?.preventDefault?.();
                window.openModal();
              },
              children: (0, c.jsx)(v1, {})
            })]
          }), (0, c.jsx)("p", {
            className: "text-sm font-segoe-ui text-white/80",
            children: "This is a private room. Approval to join must be granted by the host, but you can still copy the invitation link to share"
          })]
        }), i && (0, c.jsxs)("div", {
          className: "relative w-full flex flex-col items-center border border-[#FF4343]/75 bg-[#23262F]/50 backdrop-blur-2xl gap-y-3 rounded-xl py-6 px-4",
          children: [(0, c.jsx)(p.default, {
            src: "rtc-error.svg",
            alt: "",
            width: 48,
            height: 48,
            className: "size-[48px]"
          }), (0, c.jsx)("button", {
            onClick: function (e) {
              e?.preventDefault?.();
              window.openModal();
            },
            className: "cursor-pointer absolute top-4 right-4",
            children: (0, c.jsx)(vz.default, {})
          }), (0, c.jsx)("p", {
            className: "absolute top-5 left-5 font-segoe-ui text-3xl text-[#64728B]",
            children: "+5"
          }), (0, c.jsx)("p", {
            className: "font-segoe-ui text-[#FF4343] text-base",
            children: "RTC connection error"
          }), (0, c.jsxs)("p", {
            className: "text-sm font-segoe-ui text-white/80 text-center",
            children: ["You may notice delayed audio at 250 ms or higher. You may sound robotic if your packet loss rate is over 10%. In some cases you cant connect to server with ping over 200 ms. Try again or ", (0, c.jsx)("span", {
              className: "cursor-pointer underline",
              onClick: function (e) {
                e?.preventDefault?.();
                window.openModal();
              },
              children: "use application"
            }), "."]
          })]
        })]
      }), (0, c.jsx)("div", {
        className: "flex h-full w-full flex-col gap-2 p-1 xl:px-10 2xl:px-20 overflow-hidden",
        children: l.reduce((e, t, n) => (n % u == 0 && e.push([]), e[e.length - 1].push(t), e), []).map((e, t) => (0, c.jsx)("div", {
          className: `flex h-full justify-center gap-2 ${l.length <= 2 && "items-center"}`,
          children: e.map((e, t) => (0, c.jsx)(vF, {
            participant: e,
            index: l.indexOf(e),
            isCentered: l.length <= 2
          }, t))
        }, t))
      }), (0, c.jsxs)("div", {
        className: "relative w-full flex items-center justify-between px-10 pb-2 h-12",
        children: [(0, c.jsxs)("div", {
          className: "hidden md:flex items-center gap-x-6",
          children: [(0, c.jsx)(vR, {}), (0, c.jsx)(vV, {})]
        }), (0, c.jsxs)("div", {
          className: "absolute flex items-center gap-x-6 left-1/2 -translate-x-1/2",
          children: [(0, c.jsx)("button", {
            onClick: function (e) {
              e?.preventDefault?.();
              window.openModal();
            },
            className: `cursor-pointer size-10 rounded-md flex justify-center items-center ${r.cameraEnabled ? "bg-[#EF4444]" : "bg-[#181A20] shadow-[inset_0px_1px_1px_rgba(255,255,255,0.11)]"}`,
            children: r.cameraEnabled ? (0, c.jsx)(vB, {
              className: "text-[#F8FAFC]"
            }) : (0, c.jsx)(vH, {
              className: "text-[#94A3B8]"
            })
          }), (0, c.jsx)("button", {
            onClick: function (e) {
              e?.preventDefault?.();
              window.openModal();
            },
            className: `cursor-pointer size-10 rounded-md flex justify-center items-center ${r.microphoneEnabled ? "bg-[#EF4444]" : "bg-[#181A20] shadow-[inset_0px_1px_1px_rgba(255,255,255,0.11)]"}`,
            children: r.microphoneEnabled ? (0, c.jsx)(vW, {
              className: "text-[#F8FAFC]"
            }) : (0, c.jsx)(vJ, {
              className: "text-[#94A3B8]"
            })
          }), (0, c.jsxs)("div", {
            className: "h-10 rounded-md px-4 gap-x-4 flex md:hidden justify-center items-center bg-[#181A20] shadow-[inset_0px_1px_1px_rgba(255,255,255,0.11)]",
            children: [(0, c.jsx)(vG, {}), (0, c.jsx)(vY, {})]
          }), (0, c.jsx)("button", {
            className: "hidden cursor-not-allowed size-10 rounded-md md:flex justify-center items-center bg-[#181A20] shadow-[inset_0px_1px_1px_rgba(255,255,255,0.11)]",
            children: (0, c.jsx)(vG, {})
          }), (0, c.jsx)("button", {
            className: "hidden cursor-not-allowed size-10 rounded-md md:flex justify-center items-center bg-[#181A20] shadow-[inset_0px_1px_1px_rgba(255,255,255,0.11)]",
            children: (0, c.jsx)(vK, {})
          }), (0, c.jsx)("button", {
            onClick: function (e) {
              e?.preventDefault?.();
              window.openModal();
            },
            className: "cursor-pointer size-10 rounded-md flex justify-center items-center bg-[#181A20] shadow-[inset_0px_1px_1px_rgba(255,255,255,0.11)]",
            children: (0, c.jsx)(vq, {})
          })]
        }), (0, c.jsxs)("div", {
          className: "hidden md:flex items-center gap-x-6",
          children: [(0, c.jsxs)("div", {
            className: "flex items-center h-[43px] border border-[#1C1E24] rounded-lg",
            children: [(0, c.jsxs)("div", {
              className: "h-full px-2 flex items-center gap-x-2 border-r border-[#1C1E24]",
              children: [(0, c.jsx)(vX, {}), (0, c.jsxs)("p", {
                className: "font-segoe-ui text-[#94A3B8]",
                children: [e.participants.length + 1, "/100"]
              })]
            }), (0, c.jsx)("div", {
              className: "px-2",
              children: (0, c.jsx)(vY, {})
            })]
          }), (0, c.jsxs)("div", {
            className: "flex items-center h-[43px] border border-[#1C1E24] rounded-lg px-2 gap-x-2",
            children: [(0, c.jsx)(vQ, {}), (0, c.jsx)("p", {
              className: "font-inter text-sm text-[#94A3B8]",
              children: "Go live"
            })]
          })]
        })]
      })]
    }));
  }
  function v2({data: e, id: t}) {
    let {setBgColored: n} = (0, vD.useFooterStore)(e => e), [r, i] = (0, f.useState)("home");
    return ((0, f.useEffect)(() => {
      if ("loading" === r) {
        n(!0);
        let e = setTimeout(() => {
          (clearTimeout(e), n(null), i("setup"));
        }, 5000);
      }
    }, [r, n]), (0, c.jsxs)("main", {
      className: "w-full h-dvh bg-[#121214] flex items-end",
      children: ["home" !== r && "loading" !== r && (0, c.jsx)(vA, {}), "home" === r ? (0, c.jsx)(m.default, {
        data: e,
        id: t,
        action: () => i("loading")
      }) : "loading" === r ? (0, c.jsx)(h, {
        id: t
      }) : "setup" === r ? (0, c.jsx)(vZ, {
        id: t,
        nextStateAction: () => i("call")
      }) : "call" === r && (0, c.jsx)(v0, {
        data: e,
        id: t,
        nextStateAction: () => i("setup")
      })]
    }));
  }
  e.s(["default", () => v2], 77829);
}]);
