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
  L as l,
  O as u,
  St as d,
  U as f,
  c as p,
  ct as m,
  lt as ne,
  mt as re,
  ot as h,
  pt as g,
  ut as _,
  w as v,
  x as y,
  yt as b,
} from "./framer.BhU-E8p6.mjs";
import { i as x, o as S, t as C, w } from "./motion.BFcSLcYo.mjs";
import { i as T, n as E, r as D, t as O } from "./shared-lib.DdtsyEpJ.mjs";
import { i as k, n as A, r as j, t as M } from "./onPhypsar.BhyNcdYN.mjs";
import { n as N, r as P } from "./R9PAXs86H.dalszFdO.mjs";
var F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (s(),
      f(),
      C(),
      c(),
      k(),
      T(),
      N(),
      (F = d(y)),
      (I = {
        HV8D6seP4: `(max-width: 809.98px)`,
        nB9RpThlB: `(min-width: 1200px)`,
        q6rVRXjod: `(min-width: 810px) and (max-width: 1199.98px)`,
      }),
      (L = []),
      (R = `framer-WTu6Q`),
      (z = {
        HV8D6seP4: `framer-v-k5ufuo`,
        nB9RpThlB: `framer-v-1k5qeds`,
        q6rVRXjod: `framer-v-jrrj09`,
      }),
      (B = (e, t, n) => (e && t ? `position` : n)),
      (V = {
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
      (H = { delay: 0, duration: 1.1, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (U = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: H,
        x: 0,
        y: 48,
      }),
      (W = { delay: 0.1, duration: 1.1, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (G = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: W,
        x: 0,
        y: 48,
      }),
      (K = { Desktop: `nB9RpThlB`, Phone: `HV8D6seP4`, Tablet: `q6rVRXjod` }),
      (q = ({ value: e }) =>
        _()
          ? null
          : /*#__PURE__*/ a(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (J = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: K[r.variant] ?? r.variant ?? `nB9RpThlB`,
      })),
      (Y = /*#__PURE__*/ o(function (e, o) {
        let s = ee(null),
          c = o ?? s;
        n();
        let { activeLocale: l, contentLocale: d, setLocale: f } = g();
        h();
        let { style: _, className: v, layoutId: b, variant: C, ...T } = J(e),
          E = te(() => P({}, d), [d]);
        re(E);
        let [D, k] = ne(C, I, !1),
          A = u(R, M, O),
          j = t(p)?.isLayoutTemplate,
          N = !!t(S)?.transition?.layout,
          L = B(j, N);
        return (
          m({}),
          /*#__PURE__*/ a(p.Provider, {
            value: {
              activeVariantId: D,
              humanReadableVariantMap: K,
              primaryVariantId: `nB9RpThlB`,
              variantClassNames: z,
            },
            children: /*#__PURE__*/ i(x, {
              id: b ?? `R9PAXs86H`,
              children: [
                /*#__PURE__*/ a(q, { value: `html body { background: var(--token-hrvWDxbJ4); }` }),
                /*#__PURE__*/ a(w.div, {
                  ...T,
                  className: u(A, `framer-1k5qeds`, v),
                  ref: c,
                  style: { ..._ },
                  children: /*#__PURE__*/ i(w.main, {
                    className: `framer-rci8q`,
                    "data-framer-name": `Main`,
                    layout: L,
                    children: [
                      /*#__PURE__*/ i(`div`, {
                        className: `framer-10kwedo`,
                        "data-framer-name": `Heading`,
                        children: [
                          /*#__PURE__*/ a(F, {
                            __framer__animate: { transition: H },
                            __framer__animateOnce: !0,
                            __framer__enter: V,
                            __framer__exit: U,
                            __framer__styleAppearEffectEnabled: !0,
                            __framer__threshold: 0,
                            __fromCanvasComponent: !0,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            children: /*#__PURE__*/ a(r, {
                              children: /*#__PURE__*/ a(`h1`, {
                                className: `framer-styles-preset-tkj3mq`,
                                "data-styles-preset": `onPhypsar`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-alignment": `center`,
                                  "--framer-text-color": `var(--token-BDtJxOWTr)`,
                                },
                                children: /*#__PURE__*/ a(`span`, {
                                  style: { "--framer-text-color": `var(--token-BDtJxOWTr)` },
                                  children: `Privacy, in plain words.`,
                                }),
                              }),
                            }),
                            className: `framer-uwjtwn`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ a(F, {
                            __framer__animate: { transition: W },
                            __framer__animateOnce: !0,
                            __framer__enter: V,
                            __framer__exit: G,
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
                                  children: `Last updated November 2026.`,
                                }),
                              }),
                            }),
                            className: `framer-h4devm`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        ],
                      }),
                      /*#__PURE__*/ a(y, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ i(r, {
                          children: [
                            /*#__PURE__*/ a(`p`, { dir: `auto` }),
                            /*#__PURE__*/ a(`h2`, {
                              dir: `auto`,
                              children: /*#__PURE__*/ a(`span`, {
                                style: {
                                  "--font-selector": `R0Y7QnJpY29sYWdlIEdyb3Rlc3F1ZS03MDA=`,
                                  "--framer-font-family": `"Bricolage Grotesque"`,
                                  "--framer-font-size": `30px`,
                                  "--framer-font-style": `normal`,
                                  "--framer-font-variation-axes": `normal`,
                                  "--framer-font-weight": `700`,
                                  "--framer-letter-spacing": `-0.03em`,
                                  "--framer-text-color": `var(--token-BDtJxOWTr)`,
                                },
                                children: `What we collect`,
                              }),
                            }),
                            /*#__PURE__*/ a(`p`, {
                              dir: `auto`,
                              children: /*#__PURE__*/ a(`span`, {
                                style: {
                                  "--font-selector": `SW50ZXI=`,
                                  "--framer-font-family": `"Inter"`,
                                  "--framer-font-size": `18px`,
                                  "--framer-font-style": `normal`,
                                  "--framer-font-variation-axes": `normal`,
                                  "--framer-font-weight": `400`,
                                  "--framer-text-color": `var(--token-BdsyNDrjr)`,
                                },
                                children: `Your email address, the tiles you choose to sync, and basic crash reports. That’s it.`,
                              }),
                            }),
                            /*#__PURE__*/ a(`h2`, {
                              dir: `auto`,
                              children: /*#__PURE__*/ a(`span`, {
                                style: {
                                  "--font-selector": `R0Y7QnJpY29sYWdlIEdyb3Rlc3F1ZS03MDA=`,
                                  "--framer-font-family": `"Bricolage Grotesque"`,
                                  "--framer-font-size": `30px`,
                                  "--framer-font-style": `normal`,
                                  "--framer-font-variation-axes": `normal`,
                                  "--framer-font-weight": `700`,
                                  "--framer-letter-spacing": `-0.03em`,
                                  "--framer-text-color": `var(--token-BDtJxOWTr)`,
                                },
                                children: `What we never do`,
                              }),
                            }),
                            /*#__PURE__*/ a(`p`, {
                              dir: `auto`,
                              children: /*#__PURE__*/ a(`span`, {
                                style: {
                                  "--font-selector": `SW50ZXI=`,
                                  "--framer-font-family": `"Inter"`,
                                  "--framer-font-size": `18px`,
                                  "--framer-font-style": `normal`,
                                  "--framer-font-variation-axes": `normal`,
                                  "--framer-font-weight": `400`,
                                  "--framer-text-color": `var(--token-BdsyNDrjr)`,
                                },
                                children: `We don’t sell data, show ads or use your photos to train any model. There are no public profiles.`,
                              }),
                            }),
                            /*#__PURE__*/ a(`h2`, {
                              dir: `auto`,
                              children: /*#__PURE__*/ a(`span`, {
                                style: {
                                  "--font-selector": `R0Y7QnJpY29sYWdlIEdyb3Rlc3F1ZS03MDA=`,
                                  "--framer-font-family": `"Bricolage Grotesque"`,
                                  "--framer-font-size": `30px`,
                                  "--framer-font-style": `normal`,
                                  "--framer-font-variation-axes": `normal`,
                                  "--framer-font-weight": `700`,
                                  "--framer-letter-spacing": `-0.03em`,
                                  "--framer-text-color": `var(--token-BDtJxOWTr)`,
                                },
                                children: `Where your tiles live`,
                              }),
                            }),
                            /*#__PURE__*/ a(`p`, {
                              dir: `auto`,
                              children: /*#__PURE__*/ a(`span`, {
                                style: {
                                  "--font-selector": `SW50ZXI=`,
                                  "--framer-font-family": `"Inter"`,
                                  "--framer-font-size": `18px`,
                                  "--framer-font-style": `normal`,
                                  "--framer-font-variation-axes": `normal`,
                                  "--framer-font-weight": `400`,
                                  "--framer-text-color": `var(--token-BdsyNDrjr)`,
                                },
                                children: `Tiles are encrypted on your phone before they sync. 4 synced lyric styles are visible only to the people you invite.`,
                              }),
                            }),
                            /*#__PURE__*/ a(`h2`, {
                              dir: `auto`,
                              children: /*#__PURE__*/ a(`span`, {
                                style: {
                                  "--font-selector": `R0Y7QnJpY29sYWdlIEdyb3Rlc3F1ZS03MDA=`,
                                  "--framer-font-family": `"Bricolage Grotesque"`,
                                  "--framer-font-size": `30px`,
                                  "--framer-font-style": `normal`,
                                  "--framer-font-variation-axes": `normal`,
                                  "--framer-font-weight": `700`,
                                  "--framer-letter-spacing": `-0.03em`,
                                  "--framer-text-color": `var(--token-BDtJxOWTr)`,
                                },
                                children: `Your controls`,
                              }),
                            }),
                            /*#__PURE__*/ a(`p`, {
                              dir: `auto`,
                              children: /*#__PURE__*/ a(`span`, {
                                style: {
                                  "--font-selector": `SW50ZXI=`,
                                  "--framer-font-family": `"Inter"`,
                                  "--framer-font-size": `18px`,
                                  "--framer-font-style": `normal`,
                                  "--framer-font-variation-axes": `normal`,
                                  "--framer-font-weight": `400`,
                                  "--framer-text-color": `var(--token-BdsyNDrjr)`,
                                },
                                children: `Export or delete everything from Settings at any time. Deleted means deleted, from every server, within 30 days.`,
                              }),
                            }),
                            /*#__PURE__*/ a(`h2`, {
                              dir: `auto`,
                              children: /*#__PURE__*/ a(`span`, {
                                style: {
                                  "--font-selector": `R0Y7QnJpY29sYWdlIEdyb3Rlc3F1ZS03MDA=`,
                                  "--framer-font-family": `"Bricolage Grotesque"`,
                                  "--framer-font-size": `30px`,
                                  "--framer-font-style": `normal`,
                                  "--framer-font-variation-axes": `normal`,
                                  "--framer-font-weight": `700`,
                                  "--framer-letter-spacing": `-0.03em`,
                                  "--framer-text-color": `var(--token-BDtJxOWTr)`,
                                },
                                children: `Questions`,
                              }),
                            }),
                            /*#__PURE__*/ a(`p`, {
                              dir: `auto`,
                              children: /*#__PURE__*/ a(`span`, {
                                style: {
                                  "--font-selector": `SW50ZXI=`,
                                  "--framer-font-family": `"Inter"`,
                                  "--framer-font-size": `18px`,
                                  "--framer-font-style": `normal`,
                                  "--framer-font-variation-axes": `normal`,
                                  "--framer-font-weight": `400`,
                                  "--framer-text-color": `var(--token-BdsyNDrjr)`,
                                },
                                children: `Write to privacy@sherbet.app and a real person will answer.`,
                              }),
                            }),
                          ],
                        }),
                        className: `framer-1kb1og4`,
                        "data-framer-name": `Policy`,
                        fonts: [`GF;Bricolage Grotesque-700`, `Inter`],
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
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
        `.framer-WTu6Q.framer-ax1r7s, .framer-WTu6Q .framer-ax1r7s { display: block; }`,
        `.framer-WTu6Q.framer-1k5qeds { align-content: center; align-items: center; background-color: var(--token-hrvWDxbJ4); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-WTu6Q .framer-rci8q { align-content: center; align-items: center; background-color: var(--token-if9zLOCiJ); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 56px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 190px 40px 170px 40px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-WTu6Q .framer-10kwedo { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; max-width: 860px; padding: 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-WTu6Q .framer-uwjtwn, .framer-WTu6Q .framer-h4devm { --framer-text-wrap-override: balance; flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-WTu6Q .framer-1kb1og4 { --framer-paragraph-spacing: 22px; flex: none; height: auto; max-width: 680px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; z-index: 1; }`,
        ...A,
        ...E,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-WTu6Q.framer-1k5qeds { width: 810px; } .framer-WTu6Q .framer-rci8q { padding: 170px 32px 150px 32px; }}`,
        `@media (max-width: 809.98px) { .framer-WTu6Q.framer-1k5qeds { width: 390px; } .framer-WTu6Q .framer-rci8q { gap: 52px; padding: 150px 20px 130px 20px; }}`,
      ]),
      (Z = b(Y, X, `framer-WTu6Q`)),
      (Z.displayName = `Privacy`),
      (Z.defaultProps = { height: 200, width: 1200 }),
      v(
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
              {
                cssFamilyName: `Bricolage Grotesque`,
                source: `google`,
                style: `normal`,
                uiFamilyName: `Bricolage Grotesque`,
                url: `../../assets/fonts/3y9U6as8bTXq_nANBjzKo3IeZx8z6up5BeSl5jBNz_19PpbpMXuECpwUxJBOm_OJWiaaD30YfKfjZZoLvfzlyMg-3ebb44.woff2`,
                weight: `700`,
              },
            ],
          },
          ...l(j),
          ...l(D),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Q = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramerR9PAXs86H`,
            slots: [],
            annotations: {
              framerContractVersion: `1`,
              framerLayoutTemplateFlowEffect: `true`,
              framerColorSyntax: `true`,
              framerIntrinsicHeight: `200`,
              framerAutoSizeImages: `true`,
              framerIntrinsicWidth: `1200`,
              framerScrollSections: `false`,
              framerAcceptsLayoutTemplate: `true`,
              framerDisplayContentsDiv: `false`,
              framerComponentViewportWidth: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"q6rVRXjod":{"layout":["fixed","auto"]},"HV8D6seP4":{"layout":["fixed","auto"]}}}`,
              framerResponsiveScreen: `true`,
              framerImmutableVariables: `true`,
            },
          },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { Q as __FramerMetadata__, Z as default, L as queryParamNames };
//# sourceMappingURL=RgwWfLvhCMmzG1F8PBr9s9ZhB-P26MeLPond2VhBd0o.5b0hiWs8.mjs.map
