import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  A as t,
  C as n,
  P as r,
  b as ee,
  j as te,
  l as i,
  o as a,
  p as o,
  s,
  w as c,
} from "./react.ClY5B17n.mjs";
import {
  $ as ne,
  A as l,
  I as re,
  L as u,
  O as d,
  St as f,
  U as p,
  a as ie,
  b as m,
  c as h,
  ct as ae,
  gt as oe,
  i as se,
  lt as ce,
  mt as le,
  ot as ue,
  pt as g,
  ut as _,
  v,
  w as y,
  x as b,
  yt as x,
} from "./framer.BhU-E8p6.mjs";
import { i as de, o as fe, t as S, w as C } from "./motion.BFcSLcYo.mjs";
import { a as pe, i as w, m as T, o as E, p as D, r as O } from "./toplevel-deps.BwIu7PEB.mjs";
import { i as k, n as me, r as he, t as ge } from "./shared-lib.DdtsyEpJ.mjs";
import { n as _e, r as ve } from "./a0myuPXaJ.DTTpMo6M.mjs";
var A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (s(),
      p(),
      S(),
      c(),
      T(),
      k(),
      E(),
      _e(),
      (A = f(C.div)),
      (j = f(b)),
      (M = re(D)),
      (N = {
        aRGqbvZED: `(max-width: 809.98px)`,
        kUDdOeuiQ: `(min-width: 1200px)`,
        P0ECWS6Vu: `(min-width: 810px) and (max-width: 1199.98px)`,
      }),
      (P = []),
      (F = `framer-PSCNU`),
      (I = {
        aRGqbvZED: `framer-v-1gdx3oo`,
        kUDdOeuiQ: `framer-v-rzilma`,
        P0ECWS6Vu: `framer-v-1f1c4c`,
      }),
      (L = (e, t, n) => (e && t ? `position` : n)),
      (R = { delay: 0, duration: 2.6, ease: [0.45, 0, 0.55, 1], type: `tween` }),
      (z = {
        opacity: 1,
        rotate: 6,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: -14,
      }),
      (B = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 48,
      }),
      (V = { delay: 0, duration: 1.1, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (H = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: V,
        x: 0,
        y: 48,
      }),
      (U = { delay: 0.1, duration: 1.1, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (W = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: U,
        x: 0,
        y: 48,
      }),
      (G = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (K = { Desktop: `kUDdOeuiQ`, Phone: `aRGqbvZED`, Tablet: `P0ECWS6Vu` }),
      (q = ({ value: e }) =>
        _()
          ? null
          : /*#__PURE__*/ a(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (J = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: K[r.variant] ?? r.variant ?? `kUDdOeuiQ`,
      })),
      (Y = /*#__PURE__*/ o(function (e, o) {
        let s = ee(null),
          c = o ?? s;
        n();
        let { activeLocale: ne, contentLocale: l, setLocale: re } = g(),
          u = ue(),
          { style: f, className: p, layoutId: _, variant: y, ...b } = J(e),
          x = te(() => ve({}, l), [l]);
        le(x);
        let [S, pe] = ce(y, N, !1),
          w = d(F, O, ge),
          T = t(h)?.isLayoutTemplate,
          E = !!t(fe)?.transition?.layout,
          k = L(T, E);
        return (
          oe(),
          ae({}),
          /*#__PURE__*/ a(h.Provider, {
            value: {
              activeVariantId: S,
              humanReadableVariantMap: K,
              primaryVariantId: `kUDdOeuiQ`,
              variantClassNames: I,
            },
            children: /*#__PURE__*/ i(de, {
              id: _ ?? `a0myuPXaJ`,
              children: [
                /*#__PURE__*/ a(q, { value: `html body { background: var(--token-hrvWDxbJ4); }` }),
                /*#__PURE__*/ a(C.div, {
                  ...b,
                  className: d(w, `framer-rzilma`, p),
                  ref: c,
                  style: { ...f },
                  children: /*#__PURE__*/ i(C.main, {
                    className: `framer-lyqe1n`,
                    "data-framer-name": `Main`,
                    layout: k,
                    children: [
                      /*#__PURE__*/ a(`div`, {
                        className: `framer-q1vbvo`,
                        "data-framer-name": `Glow`,
                      }),
                      /*#__PURE__*/ a(A, {
                        __framer__loop: z,
                        __framer__loopEffectEnabled: !0,
                        __framer__loopPauseOffscreen: !0,
                        __framer__loopRepeatDelay: 0,
                        __framer__loopRepeatType: `mirror`,
                        __framer__loopTransition: R,
                        __perspectiveFX: !1,
                        __targetOpacity: 1,
                        className: `framer-1es1eo2`,
                        "data-border": !0,
                        "data-framer-name": `Lost Tile`,
                        style: { rotate: -12 },
                      }),
                      /*#__PURE__*/ i(`div`, {
                        className: `framer-17sm31e`,
                        "data-framer-name": `Heading`,
                        children: [
                          /*#__PURE__*/ a(j, {
                            __framer__animate: { transition: V },
                            __framer__animateOnce: !0,
                            __framer__enter: B,
                            __framer__exit: H,
                            __framer__styleAppearEffectEnabled: !0,
                            __framer__threshold: 0,
                            __fromCanvasComponent: !0,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            children: /*#__PURE__*/ a(r, {
                              children: /*#__PURE__*/ a(`h1`, {
                                className: `framer-styles-preset-1b3ogm7`,
                                "data-styles-preset": `y1Km_LU8D`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-alignment": `center`,
                                  "--framer-text-color": `var(--token-BDtJxOWTr)`,
                                },
                                children: /*#__PURE__*/ a(`span`, {
                                  style: { "--framer-text-color": `var(--token-BDtJxOWTr)` },
                                  children: `This tile got lost.`,
                                }),
                              }),
                            }),
                            className: `framer-1a4zses`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ a(j, {
                            __framer__animate: { transition: U },
                            __framer__animateOnce: !0,
                            __framer__enter: B,
                            __framer__exit: W,
                            __framer__styleAppearEffectEnabled: !0,
                            __framer__threshold: 0,
                            __fromCanvasComponent: !0,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            children: /*#__PURE__*/ a(r, {
                              children: /*#__PURE__*/ a(`p`, {
                                className: `framer-styles-preset-1bajzxb`,
                                "data-styles-preset": `XTHm5YHg1`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-alignment": `center`,
                                  "--framer-text-color": `var(--token-G0Cc08zuH)`,
                                },
                                children: /*#__PURE__*/ a(`span`, {
                                  style: { "--framer-text-color": `var(--token-G0Cc08zuH)` },
                                  children: `The page you’re after isn’t here. The sweet bits are back home.`,
                                }),
                              }),
                            }),
                            className: `framer-jj8qv0`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        ],
                      }),
                      /*#__PURE__*/ a(m, {
                        links: [
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                          { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                        ],
                        children: (e) =>
                          /*#__PURE__*/ a(v, {
                            breakpoint: S,
                            overrides: {
                              aRGqbvZED: { y: (u?.y || 0) + 674.28 },
                              P0ECWS6Vu: { y: (u?.y || 0) + 662.28 },
                            },
                            children: /*#__PURE__*/ a(se, {
                              height: 52,
                              y: (u?.y || 0) + 732.28,
                              children: /*#__PURE__*/ a(ie, {
                                className: `framer-9esggk-container`,
                                nodeId: `ku5ZQ3Wjp`,
                                scopeId: `a0myuPXaJ`,
                                children: /*#__PURE__*/ a(v, {
                                  breakpoint: S,
                                  overrides: {
                                    aRGqbvZED: { aFpZI8JmQ: e[2] },
                                    P0ECWS6Vu: { aFpZI8JmQ: e[1] },
                                  },
                                  children: /*#__PURE__*/ a(D, {
                                    aFpZI8JmQ: e[0],
                                    height: `100%`,
                                    id: `ku5ZQ3Wjp`,
                                    layoutId: `ku5ZQ3Wjp`,
                                    SC9ZlMtp5: `Back home`,
                                    variant: G(`MuXDmsdo3`),
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                          }),
                      }),
                    ],
                  }),
                }),
                /*#__PURE__*/ a(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (X = [
        `.framer-PSCNU.framer-1p0m33j, .framer-PSCNU .framer-1p0m33j { display: block; }`,
        `.framer-PSCNU.framer-rzilma { align-content: center; align-items: center; background-color: var(--token-hrvWDxbJ4); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-PSCNU .framer-lyqe1n { align-content: center; align-items: center; background-color: var(--token-if9zLOCiJ); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 36px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 240px 40px 240px 40px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-PSCNU .framer-q1vbvo { background: radial-gradient(50% 50% at 50% 50%, var(--token-FdqgGdYMV) 0%, var(--token-z8tBizmZ8) 30%, rgba(0, 0, 0, 0) 70%); flex: none; height: 1000px; left: -300px; opacity: 0.35; pointer-events: none; position: absolute; right: -300px; top: -100px; z-index: 0; }`,
        `.framer-PSCNU .framer-1es1eo2 { --border-bottom-width: 1px; --border-color: rgba(255, 255, 255, 0.5); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; background: linear-gradient(140deg, var(--token-OfQ9EuUVv) 0%, var(--token-OCV_e_Pui) 34%, var(--token-FdqgGdYMV) 62%, var(--token-z8tBizmZ8) 100%); border-bottom-left-radius: 44px; border-bottom-right-radius: 44px; border-top-left-radius: 44px; border-top-right-radius: 44px; box-shadow: inset 0px 3px 3px 0px rgba(255, 255, 255, 0.7), 0px 40px 80px -30px rgba(151,151,151, 0.8); flex: none; height: 150px; position: relative; width: 150px; z-index: 1; }`,
        `.framer-PSCNU .framer-17sm31e { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; max-width: 860px; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-PSCNU .framer-1a4zses, .framer-PSCNU .framer-jj8qv0 { --framer-text-wrap-override: balance; flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-PSCNU .framer-9esggk-container { flex: none; height: auto; position: relative; width: auto; }`,
        ...w,
        ...me,
        `.framer-PSCNU[data-border="true"]::after, .framer-PSCNU [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-PSCNU.framer-rzilma { width: 810px; } .framer-PSCNU .framer-lyqe1n { padding: 170px 32px 150px 32px; }}`,
        `@media (max-width: 809.98px) { .framer-PSCNU.framer-rzilma { width: 390px; } .framer-PSCNU .framer-lyqe1n { gap: 52px; padding: 150px 20px 130px 20px; }}`,
      ]),
      (Z = x(Y, X, `framer-PSCNU`)),
      (Z.displayName = `404`),
      (Z.defaultProps = { height: 200, width: 1200 }),
      y(
        Z,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `../../assets/fonts/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `../../assets/fonts/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `../../assets/fonts/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `../../assets/fonts/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `../../assets/fonts/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `../../assets/fonts/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `../../assets/fonts/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...M,
          ...u(pe),
          ...u(he),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Z.loader = { load: (e, t) => ne([() => l(D, {}, t)], t) }),
      (Q = {
        exports: {
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `Framera0myuPXaJ`,
            slots: [],
            annotations: {
              framerIntrinsicHeight: `200`,
              framerResponsiveScreen: `true`,
              framerContractVersion: `1`,
              framerIntrinsicWidth: `1200`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"P0ECWS6Vu":{"layout":["fixed","auto"]},"aRGqbvZED":{"layout":["fixed","auto"]}}}`,
              framerImmutableVariables: `true`,
              framerColorSyntax: `true`,
              framerComponentViewportWidth: `true`,
              framerAcceptsLayoutTemplate: `true`,
              framerScrollSections: `false`,
              framerDisplayContentsDiv: `false`,
              framerAutoSizeImages: `true`,
              framerLayoutTemplateFlowEffect: `true`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { Q as __FramerMetadata__, Z as default, P as queryParamNames };
//# sourceMappingURL=njHG65NwC5thxuPxBTBPN3XF09RY9vPlO9ZUolrTVzM.Bj_QJg5x.mjs.map
