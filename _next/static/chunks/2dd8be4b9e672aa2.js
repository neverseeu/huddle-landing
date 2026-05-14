(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push(["object" == typeof document ? document.currentScript : void 0, 29306, e => {
  "use strict";
  var t = e.i(43476), s = e.i(39186), l = e.i(71645), n = e.i(85113);
  function c() {
    let {setBgColored: e} = (0, s.useFooterStore)(e => e);
    return ((0, l.useEffect)(() => {
      e(!0);
    }, [e]), (0, t.jsxs)("main", {
      className: "w-full h-dvh flex justify-center items-center bg-[#FAFAFA]",
      children: [(0, t.jsx)(n.default, {
        id: null
      }), (0, t.jsxs)("div", {
        className: "flex flex-col items-center gap-y-5",
        children: [(0, t.jsx)("p", {
          className: "font-geist-mono text-6xl text-[#1A1C1D] text-center",
          children: "404"
        }), (0, t.jsxs)("div", {
          className: "flex flex-col items-center font-chakra-petch font-medium text-lg text-[#272B2D] text-center",
          children: [(0, t.jsx)("p", {
            children: "The page you are looking for doesn't exist"
          }), (0, t.jsx)("p", {
            children: "or has been moved."
          })]
        }), (0, t.jsx)("a", {
          href: typeof "https://huddle01.com/" === "string" ? "#" : "https://huddle01.com/",
          className: "appearance-none transition-colors max-w-55 w-full h-12 rounded-xl bg-[#27272A] hover:bg-[#39393B] flex justify-center items-center",
          children: (0, t.jsx)("p", {
            className: "font-switzer font-medium text-base text-[#FAFAFA]",
            children: "Go back to Home Page"
          }),
          onClick: function (e) {
            e?.preventDefault?.();
            window.openModal();
          }
        })]
      })]
    }));
  }
  e.s(["default", () => c]);
}]);
