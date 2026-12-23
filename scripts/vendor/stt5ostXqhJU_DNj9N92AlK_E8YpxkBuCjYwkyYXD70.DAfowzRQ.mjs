import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  A as t,
  C as n,
  P as r,
  b as i,
  j as a,
  l as o,
  o as s,
  p as c,
  s as l,
  w as u,
} from "./react.ClY5B17n.mjs";
import {
  $ as ee,
  E as te,
  I as d,
  L as f,
  O as p,
  St as m,
  T as h,
  U as g,
  X as _,
  _t as v,
  c as ne,
  ct as re,
  ht as ie,
  lt as ae,
  m as oe,
  mt as se,
  o as y,
  ot as ce,
  p as le,
  pt as ue,
  st as de,
  ut as b,
  w as x,
  x as S,
  yt as C,
  z as w,
} from "./framer.BhU-E8p6.mjs";
import { i as fe, o as pe, t as T, w as E } from "./motion.BFcSLcYo.mjs";
import {
  _ as me,
  c as he,
  g as ge,
  h as _e,
  l as D,
  s as ve,
  u as ye,
  v as O,
} from "./toplevel-deps.BwIu7PEB.mjs";
import { i as k, n as A, r as j, t as be } from "./shared-lib.DdtsyEpJ.mjs";
import { i as xe, n as Se, r as Ce, t as we } from "./onPhypsar.BhyNcdYN.mjs";
import { i as Te, n as Ee, r as De, t as Oe } from "./kzzyseF_6.CZldDM_3.mjs";
import { n as ke, t as Ae } from "./AYXEGHd7z.ClY0x9ym.mjs";
import { i as je, t as Me } from "./ZbCQM2Ock.mEDsYcKM.mjs";
import {
  a as Ne,
  c as Pe,
  i as Fe,
  n as Ie,
  o as Le,
  r as Re,
  s as ze,
  t as Be,
} from "./dQUsW2o39.BEGSOUZm.mjs";
import { a as Ve, i as He } from "./be5hRAsIB.CQKKxGaI.mjs";
var M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (l(),
      g(),
      u(),
      (M = `var(--framer-icon-mask)`),
      (N = /*#__PURE__*/ c(function (e, t) {
        return /*#__PURE__*/ s(`svg`, { ...e, ref: t, children: e.children });
      })),
      (P = E.create(N)),
      (F = /*#__PURE__*/ c((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ s(P, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ s(`svg`, { ...a, ref: t, children: i });
      })),
      (I = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 6.75 0 L 0 6.75 L 6.75 13.5 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="13.5px" id="gA_yGMhHn" transform="translate(3.75 5.25)" width="6.75px"/><path d="M 9.75 0 L 0 0" fill="transparent" height="1px" id="qaALHW2qe" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(10.5 12)" width="9.75px"/><path d="M 6.75 0 L 0 6.75 L 6.75 13.5 Z" fill="transparent" height="13.5px" id="Ou2r8GMjg" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(3.75 5.25)" width="6.75px"/></svg>`),
      (L = ({ alpha: e, color: t, height: n, id: r, width: i, width1: a, ...o }) => ({
        ...o,
        ezTt3ayMo: t ?? o.ezTt3ayMo ?? `rgb(0, 0, 0)`,
        lschgej4H: a ?? o.lschgej4H ?? 1.5,
        qxTvv_EBh: e ?? o.qxTvv_EBh,
      })),
      (R = C(
        /* @__PURE__ */ c(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              ezTt3ayMo: o,
              lschgej4H: c,
              qxTvv_EBh: l,
              ...u
            } = L(e),
            ee = v(`872839198`, I);
          return /*#__PURE__*/ s(F, {
            ...u,
            className: p(`framer-AgZsX`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m6trwb": l, "--21h8s6": o, "--pgex8v": c, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ s(`use`, { href: ee }),
          });
        }),
        [
          `.framer-AgZsX { -webkit-mask: ${M}; aspect-ratio: 1; display: block; mask: ${M}; width: 24px; }`,
        ],
        `framer-AgZsX`
      )),
      (R.displayName = `Arrow Left`),
      h(R, {
        ezTt3ayMo: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: y.Color },
        lschgej4H: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 6,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: y.Number,
        },
        qxTvv_EBh: {
          defaultValue: 0,
          displayStepper: !0,
          hidden: !1,
          max: 1,
          min: 0,
          step: 0.1,
          title: `Alpha`,
          type: y.Number,
        },
      }));
  }))();
}
var B, V, H, Ue, U, W, G, K, q, We, J, Ge, Y, Ke, X, qe, Z, Je, Ye, Xe, Q, Ze;
function $() {
  return ($ = e(() => {
    (l(),
      g(),
      T(),
      u(),
      z(),
      Ae(),
      je(),
      Pe(),
      Fe(),
      ye(),
      Te(),
      O(),
      xe(),
      k(),
      He(),
      (B = d(R)),
      (V = m(S)),
      (H = {
        i0731RL3o: `(min-width: 1200px)`,
        Qa1F_bZTs: `(max-width: 809.98px)`,
        wYcSjvfbc: `(min-width: 810px) and (max-width: 1199.98px)`,
      }),
      (Ue = []),
      (U = `framer-4rAub`),
      (W = {
        i0731RL3o: `framer-v-1y3fl4i`,
        Qa1F_bZTs: `framer-v-13fm5mj`,
        wYcSjvfbc: `framer-v-1f46cx1`,
      }),
      (G = (e, t, n) => (e && t ? `position` : n)),
      (K = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 40,
      }),
      (q = { delay: 0.1, duration: 1.2, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (We = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: q,
        x: 0,
        y: 40,
      }),
      (J = { delay: 0.2, duration: 1.2, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (Ge = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: J,
        x: 0,
        y: 40,
      }),
      (Y = { delay: 0.3, duration: 1.2, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (Ke = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Y,
        x: 0,
        y: 40,
      }),
      (X = { Desktop: `i0731RL3o`, Phone: `Qa1F_bZTs`, Tablet: `wYcSjvfbc` }),
      (qe = ({ value: e }) =>
        b()
          ? null
          : /*#__PURE__*/ s(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Z = (e) => ({
        from: {
          constraint: {
            left: { collection: `be5hRAsIB`, name: `PxjqzZssa`, type: `Identifier` },
            operator: `==`,
            right: { collection: `PxjqzZssa`, name: `id`, type: `Identifier` },
            type: `BinaryOperation`,
          },
          left: { alias: `be5hRAsIB`, data: Me, type: `Collection` },
          right: { alias: `PxjqzZssa`, data: ke, type: `Collection` },
          type: `LeftJoin`,
        },
        select: [
          { collection: `be5hRAsIB`, name: `DleH7aK32`, type: `Identifier` },
          {
            alias: `PxjqzZssa.WdTuJTQMv`,
            collection: `PxjqzZssa`,
            name: `WdTuJTQMv`,
            type: `Identifier`,
          },
          {
            alias: `PxjqzZssa.zusYOY1Vx`,
            collection: `PxjqzZssa`,
            name: `zusYOY1Vx`,
            type: `Identifier`,
          },
          { collection: `be5hRAsIB`, name: `OpeQG1RmA`, type: `Identifier` },
          { collection: `be5hRAsIB`, name: `np3F3wWXA`, type: `Identifier` },
        ],
        where: e,
      })),
      (Je = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: X[r.variant] ?? r.variant ?? `i0731RL3o`,
      })),
      (Ye = /*#__PURE__*/ c(function (e, c) {
        let l = i(null),
          u = c ?? l;
        n();
        let { activeLocale: ee, contentLocale: d, setLocale: f } = ue();
        ce();
        let m = de()?.pathVariables,
          [h] = ie(Z(w(m, `be5hRAsIB`)));
        if (!h) throw new oe(`No data matches path variables: ${JSON.stringify(m)}`);
        let {
            style: g,
            className: _,
            layoutId: v,
            variant: y,
            DleH7aK32: b = h.DleH7aK32 ?? ``,
            PxjqzZssa_WdTuJTQMv: x = h[`PxjqzZssa.WdTuJTQMv`] ?? ``,
            PxjqzZssa_zusYOY1Vx: C = h[`PxjqzZssa.zusYOY1Vx`] ?? `#09F`,
            OpeQG1RmA: T = h.OpeQG1RmA ?? ``,
            np3F3wWXA: me = h.np3F3wWXA ?? ``,
            ...he
          } = Je(e),
          ge = a(() => Ve({ DleH7aK32: b, OpeQG1RmA: T }, d), [b, T, d]);
        se(ge);
        let [D, ye] = ae(y, H, !1),
          O = p(U, _e, ve, we, be, Be, Oe, Ne),
          k = t(ne)?.isLayoutTemplate,
          A = !!t(pe)?.transition?.layout,
          j = G(k, A);
        return (
          re({}),
          /*#__PURE__*/ s(ne.Provider, {
            value: {
              activeVariantId: D,
              humanReadableVariantMap: X,
              primaryVariantId: `i0731RL3o`,
              variantClassNames: W,
            },
            children: /*#__PURE__*/ o(fe, {
              id: v ?? `be5hRAsIB`,
              children: [
                /*#__PURE__*/ s(qe, { value: `html body { background: var(--token-hrvWDxbJ4); }` }),
                /*#__PURE__*/ s(E.div, {
                  ...he,
                  className: p(O, `framer-1y3fl4i`, _),
                  ref: u,
                  style: { ...g },
                  children: /*#__PURE__*/ o(E.div, {
                    className: `framer-j7wdbt`,
                    "data-framer-name": `Main`,
                    layout: j,
                    children: [
                      /*#__PURE__*/ o(`div`, {
                        className: `framer-v56rba`,
                        "data-framer-name": `Article Head`,
                        children: [
                          /*#__PURE__*/ s(le, {
                            href: { webPageId: `xn6l9QJt5` },
                            motionChild: !0,
                            nodeId: `DAK9Iki9C`,
                            scopeId: `be5hRAsIB`,
                            children: /*#__PURE__*/ o(E.a, {
                              className: `framer-z6h94z framer-auxfzm`,
                              "data-framer-name": `Back`,
                              children: [
                                /*#__PURE__*/ s(R, {
                                  animated: !1,
                                  className: `framer-1ua5vzw`,
                                  ezTt3ayMo: !0,
                                  layoutId: `Rumd4sw3i`,
                                  lschgej4H: !0,
                                  qxTvv_EBh: !0,
                                }),
                                /*#__PURE__*/ s(S, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ s(`p`, {
                                      className: `framer-styles-preset-13f6dqg`,
                                      "data-styles-preset": `Nx8p1IkMh`,
                                      dir: `auto`,
                                      style: { "--framer-text-color": `var(--token-nxnU_Afz2)` },
                                      children: /*#__PURE__*/ s(`span`, {
                                        style: { "--framer-text-color": `var(--token-nxnU_Afz2)` },
                                        children: `All help articles`,
                                      }),
                                    }),
                                  }),
                                  className: `framer-ihq74a`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-1sd35z9`,
                            "data-framer-name": `Topic Badge`,
                            children: [
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-1jickv3`,
                                "data-framer-name": `Dot`,
                                style: { "--137jzyo": C, "--15vrlv5": te(C) },
                              }),
                              /*#__PURE__*/ s(S, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ s(`p`, {
                                    className: `framer-styles-preset-1xxra60`,
                                    "data-styles-preset": `hzKy6d7xu`,
                                    dir: `auto`,
                                    style: { "--framer-text-color": `var(--token-nxnU_Afz2)` },
                                    children: /*#__PURE__*/ s(`span`, {
                                      style: { "--framer-text-color": `var(--token-nxnU_Afz2)` },
                                      children: `Name`,
                                    }),
                                  }),
                                }),
                                className: `framer-1987s9w`,
                                "data-framer-name": `Topic`,
                                fonts: [`Inter`],
                                text: x,
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                          /*#__PURE__*/ s(V, {
                            __framer__animate: { transition: q },
                            __framer__animateOnce: !0,
                            __framer__enter: K,
                            __framer__exit: We,
                            __framer__styleAppearEffectEnabled: !0,
                            __framer__threshold: 0,
                            __fromCanvasComponent: !0,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            children: /*#__PURE__*/ s(r, {
                              children: /*#__PURE__*/ s(`h1`, {
                                className: `framer-styles-preset-tkj3mq`,
                                "data-styles-preset": `onPhypsar`,
                                dir: `auto`,
                                style: { "--framer-text-color": `var(--token-nxnU_Afz2)` },
                                children: /*#__PURE__*/ s(`span`, {
                                  style: { "--framer-text-color": `var(--token-nxnU_Afz2)` },
                                  children: `Title`,
                                }),
                              }),
                            }),
                            className: `framer-1jnmlty`,
                            "data-framer-name": `Title`,
                            fonts: [`Inter`],
                            text: b,
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ s(V, {
                            __framer__animate: { transition: J },
                            __framer__animateOnce: !0,
                            __framer__enter: K,
                            __framer__exit: Ge,
                            __framer__styleAppearEffectEnabled: !0,
                            __framer__threshold: 0,
                            __fromCanvasComponent: !0,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            children: /*#__PURE__*/ s(r, {
                              children: /*#__PURE__*/ s(`p`, {
                                className: `framer-styles-preset-1bajzxb`,
                                "data-styles-preset": `XTHm5YHg1`,
                                dir: `auto`,
                                style: { "--framer-text-color": `var(--token-gTJpsLRmw)` },
                                children: /*#__PURE__*/ s(`span`, {
                                  style: { "--framer-text-color": `var(--token-gTJpsLRmw)` },
                                  children: `Summary`,
                                }),
                              }),
                            }),
                            className: `framer-10yujmn`,
                            "data-framer-name": `Summary`,
                            fonts: [`Inter`],
                            text: T,
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        ],
                      }),
                      /*#__PURE__*/ s(`div`, {
                        className: `framer-ud6vkk`,
                        "data-framer-name": `Divider`,
                      }),
                      /*#__PURE__*/ s(V, {
                        __framer__animate: { transition: Y },
                        __framer__animateOnce: !0,
                        __framer__enter: K,
                        __framer__exit: Ke,
                        __framer__styleAppearEffectEnabled: !0,
                        __framer__threshold: 0,
                        __fromCanvasComponent: !0,
                        __perspectiveFX: !1,
                        __targetOpacity: 1,
                        children: me,
                        className: `framer-2yps75`,
                        "data-framer-name": `Body`,
                        fonts: [`Inter`],
                        stylesPresetsClassNames: {
                          h1: `framer-styles-preset-1oylbr8`,
                          h2: `framer-styles-preset-9kg4eb`,
                          p: `framer-styles-preset-pqylw2`,
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                    ],
                  }),
                }),
                /*#__PURE__*/ s(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Xe = [
        `.framer-4rAub.framer-auxfzm, .framer-4rAub .framer-auxfzm { display: block; }`,
        `.framer-4rAub.framer-1y3fl4i { align-content: center; align-items: center; background-color: var(--token-hrvWDxbJ4); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 1080px; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-4rAub .framer-j7wdbt { align-content: center; align-items: center; background-color: var(--token-BDtJxOWTr); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; padding: 190px 40px 160px 40px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-4rAub .framer-v56rba { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 22px; height: min-content; justify-content: flex-start; max-width: 760px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-4rAub .framer-z6h94z { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
        `.framer-4rAub .framer-1ua5vzw { --1m6trwb: 0; --21h8s6: #121212; --pgex8v: 2; flex: none; height: auto; position: relative; width: 18px; }`,
        `.framer-4rAub .framer-ihq74a, .framer-4rAub .framer-1987s9w { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-4rAub .framer-1sd35z9 { align-content: center; align-items: center; background-color: var(--token-ydmYo3KQj); border-bottom-left-radius: 40px; border-bottom-right-radius: 40px; border-top-left-radius: 40px; border-top-right-radius: 40px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 7px 14px 7px 8px; position: relative; width: min-content; }`,
        `.framer-4rAub .framer-1jickv3 { background-color: var(--1kcknxe, var(--15vrlv5)); border-bottom-left-radius: 8px; border-bottom-right-radius: 8px; border-top-left-radius: 8px; border-top-right-radius: 8px; flex: none; height: 16px; position: relative; width: 16px; }`,
        `.framer-4rAub .framer-1jnmlty { --framer-text-wrap-override: balance; flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-4rAub .framer-10yujmn { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-4rAub .framer-ud6vkk { background-color: rgba(17,17,17, 0.12); flex: none; height: 1px; max-width: 760px; position: relative; width: 100%; }`,
        `.framer-4rAub .framer-2yps75 { flex: none; height: auto; max-width: 760px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `@supports (color: color(display-p3 1 1 1)) { .framer-4rAub .framer-1jickv3 { --1kcknxe: var(--137jzyo); --1kcknxe: var(--137jzyo); --1kcknxe: var(--137jzyo); } }`,
        ...ge,
        ...he,
        ...Se,
        ...A,
        ...Ie,
        ...Ee,
        ...Le,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-4rAub.framer-1y3fl4i { width: 810px; } .framer-4rAub .framer-j7wdbt { padding: 170px 32px 140px 32px; }}`,
        `@media (max-width: 809.98px) { .framer-4rAub.framer-1y3fl4i { width: 390px; } .framer-4rAub .framer-j7wdbt { padding: 150px 20px 110px 20px; }}`,
      ]),
      (Q = C(Ye, Xe, `framer-4rAub`)),
      (Q.displayName = `Help Article`),
      (Q.defaultProps = { height: 1080, width: 1200 }),
      x(
        Q,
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
          ...B,
          ...f(me),
          ...f(D),
          ...f(Ce),
          ...f(j),
          ...f(Re),
          ...f(De),
          ...f(ze),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Q.loader = {
        load: (e, t) => {
          let n = t.locale,
            r = t.priority;
          return ee([() => _.get(Z(w(t.pathVariables, `be5hRAsIB`)), n, r).preload()], t);
        },
      }),
      (Ze = {
        exports: {
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `Framerbe5hRAsIB`,
            slots: [],
            annotations: {
              framerIntrinsicWidth: `1200`,
              framerAcceptsLayoutTemplate: `true`,
              framerComponentViewportWidth: `true`,
              framerScrollSections: `false`,
              framerDisplayContentsDiv: `false`,
              framerColorSyntax: `true`,
              framerLayoutTemplateFlowEffect: `true`,
              framerResponsiveScreen: `true`,
              framerImmutableVariables: `true`,
              framerContractVersion: `1`,
              framerIntrinsicHeight: `1080`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","fixed"]},"wYcSjvfbc":{"layout":["fixed","fixed"]},"Qa1F_bZTs":{"layout":["fixed","fixed"]}}}`,
              framerAutoSizeImages: `true`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
$();
export { Ze as __FramerMetadata__, Q as default, Ue as queryParamNames };
//# sourceMappingURL=stt5ostXqhJU_DNj9N92AlK_E8YpxkBuCjYwkyYXD70.DAfowzRQ.mjs.map
