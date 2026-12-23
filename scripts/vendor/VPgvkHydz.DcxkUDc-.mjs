import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  A as t,
  C as n,
  P as r,
  _ as i,
  b as a,
  d as o,
  j as s,
  l as c,
  m as l,
  o as u,
  p as d,
  s as f,
  w as p,
} from "./react.ClY5B17n.mjs";
import {
  $ as m,
  A as ee,
  Et as h,
  I as g,
  L as _,
  O as v,
  S as te,
  T as y,
  U as b,
  _t as ne,
  at as re,
  i as ie,
  o as x,
  ot as ae,
  p as oe,
  pt as se,
  r as S,
  t as C,
  vt as ce,
  w,
  x as T,
  y as E,
  yt as D,
} from "./framer.BhU-E8p6.mjs";
import { i as le, o as O, t as ue, w as k } from "./motion.BFcSLcYo.mjs";
import { C as A, S as j, m as de, p as M, w as fe, x as pe } from "./toplevel-deps.BwIu7PEB.mjs";
import { i as me, n as N, r as he, t as ge } from "./JYiTR3eA8.DqBc6z4D.mjs";
import { i as _e, n as ve, r as ye, t as be } from "./onPhypsar.BhyNcdYN.mjs";
var P, xe, Se, Ce, we, Te, F;
function Ee() {
  return (Ee = e(() => {
    (f(),
      b(),
      p(),
      (P = `var(--framer-icon-mask)`),
      (xe = /*#__PURE__*/ d(function (e, t) {
        return /*#__PURE__*/ u(`svg`, { ...e, ref: t, children: e.children });
      })),
      (Se = k.create(xe)),
      (Ce = /*#__PURE__*/ d((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ u(Se, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ u(`svg`, { ...a, ref: t, children: i });
      })),
      (we = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 1.5 16.5 C 0.672 16.5 0 15.828 0 15 L 0 1.5 C 0 0.672 0.672 0 1.5 0 L 15 0 C 15.828 0 16.5 0.672 16.5 1.5 L 16.5 15 C 16.5 15.828 15.828 16.5 15 16.5 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="16.5px" id="qUr6K2nJv" transform="translate(3.75 3.75)" width="16.5px"/><path d="M 0 0 L 16.5 0" fill="transparent" height="1px" id="MbfmAbWGf" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(3.75 12)" width="16.5px"/><path d="M 0 0 L 0 16.5" fill="transparent" height="16.5px" id="mcA57vhod" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(12 3.75)" width="1px"/></svg>`),
      (Te = ({ alpha: e, color: t, height: n, id: r, width: i, width1: a, ...o }) => ({
        ...o,
        ezTt3ayMo: t ?? o.ezTt3ayMo ?? `rgb(0, 0, 0)`,
        lschgej4H: a ?? o.lschgej4H ?? 1.5,
        qxTvv_EBh: e ?? o.qxTvv_EBh,
      })),
      (F = D(
        /* @__PURE__ */ d(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              ezTt3ayMo: o,
              lschgej4H: s,
              qxTvv_EBh: c,
              ...l
            } = Te(e),
            d = ne(`465907804`, we);
          return /*#__PURE__*/ u(Ce, {
            ...l,
            className: v(`framer-ohg0r`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m6trwb": c, "--21h8s6": o, "--pgex8v": s, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ u(`use`, { href: d }),
          });
        }),
        [
          `.framer-ohg0r { -webkit-mask: ${P}; aspect-ratio: 1; display: block; mask: ${P}; width: 24px; }`,
        ],
        `framer-ohg0r`
      )),
      (F.displayName = `Web`),
      y(F, {
        ezTt3ayMo: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: x.Color },
        lschgej4H: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 6,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: x.Number,
        },
        qxTvv_EBh: {
          defaultValue: 0,
          displayStepper: !0,
          hidden: !1,
          max: 1,
          min: 0,
          step: 0.1,
          title: `Alpha`,
          type: x.Number,
        },
      }));
  }))();
}
function De(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Oe, ke, Ae, je, Me, Ne, Pe, Fe, Ie, Le, Re, ze, I;
function Be() {
  return (Be = e(() => {
    (f(),
      b(),
      ue(),
      p(),
      Ee(),
      me(),
      fe(),
      (Oe = g(F)),
      (ke = [`Xe05Iy9v6`, `lsHfy8oOT`]),
      (Ae = `framer-bNQGk`),
      (je = { lsHfy8oOT: `framer-v-134n851`, Xe05Iy9v6: `framer-v-tl8njh` }),
      (Me = { damping: 34, delay: 0, mass: 1, stiffness: 300, type: `spring` }),
      (Ne = ({ value: e, children: n }) => {
        let r = t(O),
          i = e ?? r.transition,
          a = s(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ u(O.Provider, { value: a, children: n });
      }),
      (Pe = { Closed: `Xe05Iy9v6`, Open: `lsHfy8oOT` }),
      (Fe = k.create(r)),
      (Ie = ({ answer: e, height: t, id: n, question: r, width: i, ...a }) => ({
        ...a,
        Aya8cqWBM: r ?? a.Aya8cqWBM ?? `Is BeatWave really free?`,
        p_Sg3VOpI:
          e ?? a.p_Sg3VOpI ?? `Yes. Ad-free streaming, your sphere and mood colours are free forever.`,
        variant: Pe[a.variant] ?? a.variant ?? `Xe05Iy9v6`,
      })),
      (Le = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Re = /*#__PURE__*/ d(function (e, t) {
        let i = a(null),
          o = t ?? i,
          s = n(),
          { activeLocale: l, contentLocale: d, setLocale: f } = se();
        ae();
        let {
            style: p,
            className: m,
            layoutId: ee,
            variant: h,
            Aya8cqWBM: g,
            p_Sg3VOpI: _,
            ...te
          } = Ie(e),
          {
            baseVariant: y,
            classNames: b,
            clearLoadingGesture: ne,
            gestureHandlers: ie,
            gestureVariant: x,
            isLoading: oe,
            setGestureState: S,
            setVariant: C,
            variants: w,
          } = ce({
            cycleOrder: ke,
            defaultVariant: `Xe05Iy9v6`,
            ref: o,
            variant: h,
            variantClassNames: je,
          }),
          E = Le(e, w),
          D = [pe, ge],
          { activeVariantCallback: O, delay: ue } = re(y),
          A = O(async (...e) => {
            (S({ isPressed: !1 }), C(`lsHfy8oOT`));
          }),
          j = v(Ae, ...D),
          de = O(async (...e) => {
            (S({ isPressed: !1 }), C(`Xe05Iy9v6`));
          }),
          M = () => y === `lsHfy8oOT`;
        return /*#__PURE__*/ u(le, {
          id: ee ?? s,
          children: /*#__PURE__*/ u(Fe, {
            animate: w,
            initial: !1,
            children: /*#__PURE__*/ u(Ne, {
              value: Me,
              children: /*#__PURE__*/ c(k.div, {
                ...te,
                ...ie,
                className: v(j, `framer-tl8njh`, m, b),
                "data-framer-name": `Closed`,
                "data-highlight": !0,
                layoutDependency: E,
                layoutId: `Xe05Iy9v6`,
                onTap: A,
                ref: o,
                style: {
                  backgroundColor: `var(--token-hrvWDxbJ4)`,
                  borderBottomLeftRadius: 28,
                  borderBottomRightRadius: 28,
                  borderTopLeftRadius: 28,
                  borderTopRightRadius: 28,
                  boxShadow: `0px 1px 2px 0px rgba(16,16,16, 0.06), 0px 18px 40px -24px rgba(83,83,83, 0.35)`,
                  ...p,
                },
                ...De({ lsHfy8oOT: { "data-framer-name": `Open`, onTap: de } }, y, x),
                children: [
                  /*#__PURE__*/ c(k.div, {
                    className: `framer-15fof56`,
                    "data-framer-name": `Row`,
                    layoutDependency: E,
                    layoutId: `QlAP1ueIJ`,
                    children: [
                      /*#__PURE__*/ u(T, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ u(r, {
                          children: /*#__PURE__*/ u(k.h3, {
                            className: `framer-styles-preset-h76yf1`,
                            "data-styles-preset": `V1969ctML`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-a0htzi, var(--token-nxnU_Afz2))`,
                            },
                            children: /*#__PURE__*/ u(k.span, {
                              style: {
                                "--framer-text-color": `var(--extracted-1k2zljd, var(--token-nxnU_Afz2))`,
                              },
                              children: `Is BeatWave really free?`,
                            }),
                          }),
                        }),
                        className: `framer-1tx4f1x`,
                        "data-framer-name": `Question`,
                        fonts: [`Inter`],
                        layoutDependency: E,
                        layoutId: `m8d7eYkou`,
                        style: {
                          "--extracted-1k2zljd": `var(--token-nxnU_Afz2)`,
                          "--extracted-a0htzi": `var(--token-nxnU_Afz2)`,
                        },
                        text: g,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                      /*#__PURE__*/ u(k.div, {
                        className: `framer-166u4gt`,
                        "data-framer-name": `Toggle`,
                        layoutDependency: E,
                        layoutId: `pbu1gT0QU`,
                        style: {
                          backgroundColor: `var(--token-MwingsPN8)`,
                          borderBottomLeftRadius: 999,
                          borderBottomRightRadius: 999,
                          borderTopLeftRadius: 999,
                          borderTopRightRadius: 999,
                          rotate: 0,
                        },
                        variants: {
                          lsHfy8oOT: { backgroundColor: `var(--token-OqkxDdhUp)`, rotate: 45 },
                        },
                        children: /*#__PURE__*/ u(F, {
                          animated: !0,
                          className: `framer-n9tktq`,
                          layoutDependency: E,
                          layoutId: `E59NAloaF`,
                          style: { "--1m6trwb": 0, "--21h8s6": `rgb(16,16,16)`, "--pgex8v": 2 },
                        }),
                      }),
                    ],
                  }),
                  M() &&
                    /*#__PURE__*/ u(k.div, {
                      className: `framer-itqj8h`,
                      "data-framer-name": `Answer`,
                      layoutDependency: E,
                      layoutId: `V6o4JptW_`,
                      children: /*#__PURE__*/ u(T, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ u(r, {
                          children: /*#__PURE__*/ u(k.p, {
                            className: `framer-styles-preset-11ixqq2`,
                            "data-styles-preset": `JYiTR3eA8`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-gTJpsLRmw))`,
                            },
                            children: /*#__PURE__*/ u(k.span, {
                              style: {
                                "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-gTJpsLRmw))`,
                              },
                              children: `Yes. Ad-free streaming, your sphere and mood colours are free forever.`,
                            }),
                          }),
                        }),
                        className: `framer-1xrgrph`,
                        "data-framer-name": `Answer`,
                        fonts: [`Inter`],
                        layoutDependency: E,
                        layoutId: `d8AzLXpnR`,
                        style: {
                          "--extracted-1w3ko1f": `var(--token-gTJpsLRmw)`,
                          "--extracted-r6o4lv": `var(--token-gTJpsLRmw)`,
                        },
                        text: _,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                    }),
                ],
              }),
            }),
          }),
        });
      })),
      (ze = [
        `.framer-bNQGk.framer-1f9q9vi, .framer-bNQGk .framer-1f9q9vi { display: block; }`,
        `.framer-bNQGk.framer-tl8njh { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 26px 28px 26px 28px; position: relative; width: 640px; }`,
        `.framer-bNQGk .framer-15fof56 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-bNQGk .framer-1tx4f1x { flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-bNQGk .framer-166u4gt { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 40px; justify-content: center; padding: 0px; position: relative; width: 40px; }`,
        `.framer-bNQGk .framer-n9tktq { flex: none; height: auto; position: relative; width: 18px; }`,
        `.framer-bNQGk .framer-itqj8h { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 14px 60px 2px 0px; position: relative; width: 100%; }`,
        `.framer-bNQGk .framer-1xrgrph { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        ...j,
        ...N,
      ]),
      (I = D(Re, ze, `framer-bNQGk`)),
      (I.displayName = `FAQ Item`),
      (I.defaultProps = { height: 200, width: 640 }),
      y(I, {
        variant: {
          options: [`Xe05Iy9v6`, `lsHfy8oOT`],
          optionTitles: [`Closed`, `Open`],
          title: `Variant`,
          type: x.Enum,
        },
        Aya8cqWBM: { defaultValue: `Is BeatWave really free?`, title: `Question`, type: x.String },
        onAya8cqWBMChange: { changes: `Aya8cqWBM`, type: x.ChangeHandler },
        p_Sg3VOpI: {
          defaultValue: `Yes. Ad-free streaming, your sphere and mood colours are free forever.`,
          title: `Answer`,
          type: x.String,
        },
        onp_Sg3VOpIChange: { changes: `p_Sg3VOpI`, type: x.ChangeHandler },
      }),
      w(
        I,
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
          ...Oe,
          ..._(A),
          ..._(he),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
var Ve, He, Ue, We, Ge, Ke, L;
function qe() {
  return (qe = e(() => {
    (f(),
      b(),
      p(),
      (Ve = `var(--framer-icon-mask)`),
      (He = /*#__PURE__*/ d(function (e, t) {
        return /*#__PURE__*/ u(`svg`, { ...e, ref: t, children: e.children });
      })),
      (Ue = k.create(He)),
      (We = /*#__PURE__*/ d((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ u(Ue, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ u(`svg`, { ...a, ref: t, children: i });
      })),
      (Ge = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 18 0 L 1.5 0 C 0.672 0 0 0.672 0 1.5 L 0 15 C 0 15.828 0.672 16.5 1.5 16.5 L 18 16.5 C 18.828 16.5 19.5 15.828 19.5 15 L 19.5 1.5 C 19.5 0.672 18.828 0 18 0 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="16.5px" id="CcIDqS4bW" transform="translate(2.25 3.75)" width="19.5px"/><path d="M 0 5.25 L 3.75 9 L 12.75 0" fill="transparent" height="9px" id="txP0X4MiU" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(6 7.5)" width="12.75px"/></svg>`),
      (Ke = ({ alpha: e, color: t, height: n, id: r, width: i, width1: a, ...o }) => ({
        ...o,
        ezTt3ayMo: t ?? o.ezTt3ayMo ?? `rgb(0, 0, 0)`,
        lschgej4H: a ?? o.lschgej4H ?? 1.5,
        qxTvv_EBh: e ?? o.qxTvv_EBh,
      })),
      (L = D(
        /* @__PURE__ */ d(function (e, t) {
          let {
              style: n,
              className: r,
              layoutId: i,
              variant: a,
              ezTt3ayMo: o,
              lschgej4H: s,
              qxTvv_EBh: c,
              ...l
            } = Ke(e),
            d = ne(`4119102008`, Ge);
          return /*#__PURE__*/ u(We, {
            ...l,
            className: v(`framer-uMwCf`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m6trwb": c, "--21h8s6": o, "--pgex8v": s, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ u(`use`, { href: d }),
          });
        }),
        [
          `.framer-uMwCf { -webkit-mask: ${Ve}; aspect-ratio: 1; display: block; mask: ${Ve}; width: 24px; }`,
        ],
        `framer-uMwCf`
      )),
      (L.displayName = `Check`),
      y(L, {
        ezTt3ayMo: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: x.Color },
        lschgej4H: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 6,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: x.Number,
        },
        qxTvv_EBh: {
          defaultValue: 0,
          displayStepper: !0,
          hidden: !1,
          max: 1,
          min: 0,
          step: 0.1,
          title: `Alpha`,
          type: x.Number,
        },
      }));
  }))();
}
function R(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Je, Ye, Xe, Ze, Qe, $e, z, et, tt, nt, rt, it, at, ot, st, B;
function ct() {
  return (ct = e(() => {
    (f(),
      b(),
      ue(),
      p(),
      qe(),
      me(),
      _e(),
      fe(),
      de(),
      (Je = g(L)),
      (Ye = g(M)),
      (Xe = [`ZPIhCAyfu`, `lbLjNURWw`, `OUdW2Eeq2`]),
      (Ze = `framer-VyttN`),
      (Qe = {
        lbLjNURWw: `framer-v-1nqs5gx`,
        OUdW2Eeq2: `framer-v-1urbk53`,
        ZPIhCAyfu: `framer-v-ihc08k`,
      }),
      ($e = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (z = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (et = ({ value: e, children: n }) => {
        let r = t(O),
          i = e ?? r.transition,
          a = s(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ u(O.Provider, { value: a, children: n });
      }),
      (tt = { Default: `ZPIhCAyfu`, Featured: `lbLjNURWw`, Light: `OUdW2Eeq2` }),
      (nt = k.create(r)),
      (rt = (e, t) => {
        let [n, r] = i(e),
          [a, o] = i(e);
        return t ? [e, t] : (e !== a && (r(e), o(e)), [n, r]);
      }),
      (it = ({
        buttonLabel: e,
        buttonLink: t,
        description: n,
        feature1: r,
        feature2: i,
        feature3: a,
        feature4: o,
        feature5: s,
        height: c,
        id: l,
        name1: u,
        period: d,
        price: f,
        width: p,
        ...m
      }) => ({
        ...m,
        a29bIOHyQ: n ?? m.a29bIOHyQ ?? `Stream straight from your browser.`,
        al66OM4sR: d ?? m.al66OM4sR ?? `forever`,
        egnvU3XoH: u ?? m.egnvU3XoH ?? `Web`,
        IJc8ScPyZ: t ?? m.IJc8ScPyZ,
        lTrPKPqxa: e ?? m.lTrPKPqxa ?? `Open Web Player`,
        n1KAJ23Zw: f ?? m.n1KAJ23Zw ?? `Android`,
        ntGnq2Aw2: s ?? m.ntGnq2Aw2 ?? `Zero tracking`,
        oQk1VLxpI: r ?? m.oQk1VLxpI ?? `Zero install required`,
        PUnYMQUCi: i ?? m.PUnYMQUCi ?? `4 synced lyric styles`,
        qM1ykImcJ: o ?? m.qM1ykImcJ ?? `Adaptive artwork UI`,
        variant: tt[m.variant] ?? m.variant ?? `ZPIhCAyfu`,
        yU5ZKv_PX: a ?? m.yU5ZKv_PX ?? `Built by VortexApps`,
      })),
      (at = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (ot = /*#__PURE__*/ d(function (e, t) {
        let i = a(null),
          o = t ?? i,
          s = n(),
          { activeLocale: l, contentLocale: d, setLocale: f } = se(),
          p = ae(),
          {
            style: m,
            className: ee,
            layoutId: h,
            variant: g,
            egnvU3XoH: _,
            a29bIOHyQ: y,
            n1KAJ23Zw: b,
            al66OM4sR: ne,
            oQk1VLxpI: re,
            PUnYMQUCi: x,
            yU5ZKv_PX: oe,
            qM1ykImcJ: S,
            ntGnq2Aw2: C,
            lTrPKPqxa: w,
            onlTrPKPqxaChange: E,
            IJc8ScPyZ: D,
            ...O
          } = it(e),
          [ue, A] = rt(w, E),
          {
            baseVariant: j,
            classNames: de,
            clearLoadingGesture: fe,
            gestureHandlers: me,
            gestureVariant: N,
            isLoading: he,
            setGestureState: _e,
            setVariant: ve,
            variants: ye,
          } = ce({
            cycleOrder: Xe,
            defaultVariant: `ZPIhCAyfu`,
            ref: o,
            variant: g,
            variantClassNames: Qe,
          }),
          P = at(e, ye),
          xe = v(Ze, pe, ge, be);
        return /*#__PURE__*/ u(le, {
          id: h ?? s,
          children: /*#__PURE__*/ u(nt, {
            animate: ye,
            initial: !1,
            children: /*#__PURE__*/ u(et, {
              value: $e,
              children: /*#__PURE__*/ c(k.div, {
                ...O,
                ...me,
                className: v(xe, `framer-ihc08k`, ee, de),
                "data-border": !0,
                "data-framer-name": `Default`,
                layoutDependency: P,
                layoutId: `ZPIhCAyfu`,
                ref: o,
                style: {
                  "--border-bottom-width": `1px`,
                  "--border-color": `var(--token-tBTd_V41W)`,
                  "--border-left-width": `1px`,
                  "--border-right-width": `1px`,
                  "--border-style": `solid`,
                  "--border-top-width": `1px`,
                  background: `linear-gradient(170deg, var(--token-gesrJRBuj) 0%, var(--token-gesrJRBuj) 50%, var(--token-gesrJRBuj) 100%)`,
                  backgroundColor: `var(--token-gesrJRBuj)`,
                  borderBottomLeftRadius: 36,
                  borderBottomRightRadius: 36,
                  borderTopLeftRadius: 36,
                  borderTopRightRadius: 36,
                  boxShadow: `none`,
                  ...m,
                },
                variants: {
                  lbLjNURWw: {
                    "--border-color": `var(--token-FdqgGdYMV)`,
                    background: `linear-gradient(170deg, var(--token-z8tBizmZ8) -160%, var(--token-gesrJRBuj) 55.00000000000001%, var(--token-if9zLOCiJ) 100%)`,
                    backgroundColor: `rgba(0, 0, 0, 0)`,
                    boxShadow: `0px 30px 90px 0px rgba(142,142,142, 0.28)`,
                  },
                  OUdW2Eeq2: {
                    background: `linear-gradient(170deg, var(--token-BDtJxOWTr) 0%, var(--token-BDtJxOWTr) 50%, var(--token-BDtJxOWTr) 100%)`,
                    backgroundColor: `var(--token-BDtJxOWTr)`,
                    boxShadow: `none`,
                  },
                },
                ...R(
                  {
                    lbLjNURWw: { "data-framer-name": `Featured` },
                    OUdW2Eeq2: { "data-framer-name": `Light` },
                  },
                  j,
                  N
                ),
                children: [
                  /*#__PURE__*/ c(k.div, {
                    className: `framer-1jubx1j`,
                    "data-framer-name": `Top`,
                    layoutDependency: P,
                    layoutId: `PTQeNkh9G`,
                    children: [
                      /*#__PURE__*/ u(T, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ u(r, {
                          children: /*#__PURE__*/ u(k.h3, {
                            className: `framer-styles-preset-h76yf1`,
                            "data-styles-preset": `V1969ctML`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-a0htzi, var(--token-BDtJxOWTr))`,
                            },
                            children: /*#__PURE__*/ u(k.span, {
                              style: {
                                "--framer-text-color": `var(--extracted-1k2zljd, var(--token-BDtJxOWTr))`,
                              },
                              children: `Web`,
                            }),
                          }),
                        }),
                        className: `framer-sujln4`,
                        "data-framer-name": `Plan Name`,
                        fonts: [`Inter`],
                        layoutDependency: P,
                        layoutId: `NeVrpzyCS`,
                        style: {
                          "--extracted-1k2zljd": `var(--token-BDtJxOWTr)`,
                          "--extracted-a0htzi": `var(--token-BDtJxOWTr)`,
                        },
                        text: _,
                        variants: {
                          OUdW2Eeq2: {
                            "--extracted-1k2zljd": `var(--token-nxnU_Afz2)`,
                            "--extracted-a0htzi": `var(--token-nxnU_Afz2)`,
                          },
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...R(
                          {
                            OUdW2Eeq2: {
                              children: /*#__PURE__*/ u(r, {
                                children: /*#__PURE__*/ u(k.h3, {
                                  className: `framer-styles-preset-h76yf1`,
                                  "data-styles-preset": `V1969ctML`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-a0htzi, var(--token-nxnU_Afz2))`,
                                  },
                                  children: /*#__PURE__*/ u(k.span, {
                                    style: {
                                      "--framer-text-color": `var(--extracted-1k2zljd, var(--token-nxnU_Afz2))`,
                                    },
                                    children: `Web`,
                                  }),
                                }),
                              }),
                            },
                          },
                          j,
                          N
                        ),
                      }),
                      /*#__PURE__*/ u(T, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ u(r, {
                          children: /*#__PURE__*/ u(k.p, {
                            className: `framer-styles-preset-11ixqq2`,
                            "data-styles-preset": `JYiTR3eA8`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-G0Cc08zuH))`,
                            },
                            children: /*#__PURE__*/ u(k.span, {
                              style: {
                                "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-G0Cc08zuH))`,
                              },
                              children: `Stream straight from your browser.`,
                            }),
                          }),
                        }),
                        className: `framer-h4q500`,
                        "data-framer-name": `Description`,
                        fonts: [`Inter`],
                        layoutDependency: P,
                        layoutId: `Ag8e6Qrqf`,
                        style: {
                          "--extracted-1w3ko1f": `var(--token-G0Cc08zuH)`,
                          "--extracted-r6o4lv": `var(--token-G0Cc08zuH)`,
                        },
                        text: y,
                        variants: {
                          OUdW2Eeq2: {
                            "--extracted-1w3ko1f": `var(--token-gTJpsLRmw)`,
                            "--extracted-r6o4lv": `var(--token-gTJpsLRmw)`,
                          },
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...R(
                          {
                            OUdW2Eeq2: {
                              children: /*#__PURE__*/ u(r, {
                                children: /*#__PURE__*/ u(k.p, {
                                  className: `framer-styles-preset-11ixqq2`,
                                  "data-styles-preset": `JYiTR3eA8`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-gTJpsLRmw))`,
                                  },
                                  children: /*#__PURE__*/ u(k.span, {
                                    style: {
                                      "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-gTJpsLRmw))`,
                                    },
                                    children: `Stream straight from your browser.`,
                                  }),
                                }),
                              }),
                            },
                          },
                          j,
                          N
                        ),
                      }),
                    ],
                  }),
                  /*#__PURE__*/ c(k.div, {
                    className: `framer-llcnq3`,
                    "data-framer-name": `Price Row`,
                    layoutDependency: P,
                    layoutId: `GBlPuVodE`,
                    children: [
                      /*#__PURE__*/ u(T, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ u(r, {
                          children: /*#__PURE__*/ u(k.h1, {
                            className: `framer-styles-preset-tkj3mq`,
                            "data-styles-preset": `onPhypsar`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-gdpscs, var(--token-BDtJxOWTr))`,
                            },
                            children: /*#__PURE__*/ u(k.span, {
                              style: {
                                "--framer-text-color": `var(--extracted-1sp2osd, var(--token-BDtJxOWTr))`,
                              },
                              children: `Android`,
                            }),
                          }),
                        }),
                        className: `framer-qphyzk`,
                        "data-framer-name": `Price`,
                        fonts: [`Inter`],
                        layoutDependency: P,
                        layoutId: `WwfaxzBiO`,
                        style: {
                          "--extracted-1sp2osd": `var(--token-BDtJxOWTr)`,
                          "--extracted-gdpscs": `var(--token-BDtJxOWTr)`,
                        },
                        text: b,
                        variants: {
                          lbLjNURWw: {
                            "--extracted-1sp2osd": `var(--token-OCV_e_Pui)`,
                            "--extracted-gdpscs": `var(--token-OCV_e_Pui)`,
                          },
                          OUdW2Eeq2: {
                            "--extracted-1sp2osd": `var(--token-nxnU_Afz2)`,
                            "--extracted-gdpscs": `var(--token-nxnU_Afz2)`,
                          },
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...R(
                          {
                            lbLjNURWw: {
                              children: /*#__PURE__*/ u(r, {
                                children: /*#__PURE__*/ u(k.h1, {
                                  className: `framer-styles-preset-tkj3mq`,
                                  "data-styles-preset": `onPhypsar`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-gdpscs, var(--token-OCV_e_Pui))`,
                                  },
                                  children: /*#__PURE__*/ u(k.span, {
                                    style: {
                                      "--framer-text-color": `var(--extracted-1sp2osd, var(--token-OCV_e_Pui))`,
                                    },
                                    children: `Android`,
                                  }),
                                }),
                              }),
                            },
                            OUdW2Eeq2: {
                              children: /*#__PURE__*/ u(r, {
                                children: /*#__PURE__*/ u(k.h1, {
                                  className: `framer-styles-preset-tkj3mq`,
                                  "data-styles-preset": `onPhypsar`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-gdpscs, var(--token-nxnU_Afz2))`,
                                  },
                                  children: /*#__PURE__*/ u(k.span, {
                                    style: {
                                      "--framer-text-color": `var(--extracted-1sp2osd, var(--token-nxnU_Afz2))`,
                                    },
                                    children: `Android`,
                                  }),
                                }),
                              }),
                            },
                          },
                          j,
                          N
                        ),
                      }),
                      /*#__PURE__*/ u(T, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ u(r, {
                          children: /*#__PURE__*/ u(k.p, {
                            className: `framer-styles-preset-11ixqq2`,
                            "data-styles-preset": `JYiTR3eA8`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-G0Cc08zuH))`,
                            },
                            children: /*#__PURE__*/ u(k.span, {
                              style: {
                                "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-G0Cc08zuH))`,
                              },
                              children: `forever`,
                            }),
                          }),
                        }),
                        className: `framer-yuksx`,
                        "data-framer-name": `Period`,
                        fonts: [`Inter`],
                        layoutDependency: P,
                        layoutId: `b7i7s9RJ2`,
                        style: {
                          "--extracted-1w3ko1f": `var(--token-G0Cc08zuH)`,
                          "--extracted-r6o4lv": `var(--token-G0Cc08zuH)`,
                        },
                        text: ne,
                        variants: {
                          OUdW2Eeq2: {
                            "--extracted-1w3ko1f": `var(--token-gTJpsLRmw)`,
                            "--extracted-r6o4lv": `var(--token-gTJpsLRmw)`,
                          },
                        },
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...R(
                          {
                            OUdW2Eeq2: {
                              children: /*#__PURE__*/ u(r, {
                                children: /*#__PURE__*/ u(k.p, {
                                  className: `framer-styles-preset-11ixqq2`,
                                  "data-styles-preset": `JYiTR3eA8`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-gTJpsLRmw))`,
                                  },
                                  children: /*#__PURE__*/ u(k.span, {
                                    style: {
                                      "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-gTJpsLRmw))`,
                                    },
                                    children: `forever`,
                                  }),
                                }),
                              }),
                            },
                          },
                          j,
                          N
                        ),
                      }),
                    ],
                  }),
                  /*#__PURE__*/ u(k.div, {
                    className: `framer-iv973z`,
                    "data-framer-name": `Divider`,
                    layoutDependency: P,
                    layoutId: `wRckH_6m6`,
                    style: { backgroundColor: `rgba(248,248,248, 0.12)` },
                    variants: { OUdW2Eeq2: { backgroundColor: `var(--token-ydmYo3KQj)` } },
                  }),
                  /*#__PURE__*/ c(k.div, {
                    className: `framer-pukxsd`,
                    "data-framer-name": `Features`,
                    layoutDependency: P,
                    layoutId: `M0oWdL1xq`,
                    children: [
                      /*#__PURE__*/ c(k.div, {
                        className: `framer-isf7c1`,
                        "data-framer-name": `Feature`,
                        layoutDependency: P,
                        layoutId: `iVEZRFuqj`,
                        children: [
                          /*#__PURE__*/ u(k.div, {
                            className: `framer-1eb1279`,
                            "data-framer-name": `Check`,
                            layoutDependency: P,
                            layoutId: `YYm8CsTjc`,
                            style: {
                              backgroundColor: `var(--token-vrxGqrpBC)`,
                              borderBottomLeftRadius: 12,
                              borderBottomRightRadius: 12,
                              borderTopLeftRadius: 12,
                              borderTopRightRadius: 12,
                            },
                            variants: {
                              lbLjNURWw: { backgroundColor: `var(--token-OqkxDdhUp)` },
                              OUdW2Eeq2: { backgroundColor: `var(--token-ydmYo3KQj)` },
                            },
                            children: /*#__PURE__*/ u(L, {
                              animated: !0,
                              className: `framer-atnpcc`,
                              layoutDependency: P,
                              layoutId: `nf8boqKEs`,
                              style: {
                                "--1m6trwb": 0,
                                "--21h8s6": `rgb(248,248,248)`,
                                "--pgex8v": 3,
                              },
                              variants: {
                                lbLjNURWw: { "--21h8s6": `rgb(17,17,17)` },
                                OUdW2Eeq2: { "--21h8s6": `rgb(17,17,17)` },
                              },
                            }),
                          }),
                          /*#__PURE__*/ u(T, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ u(r, {
                              children: /*#__PURE__*/ u(k.p, {
                                className: `framer-styles-preset-11ixqq2`,
                                "data-styles-preset": `JYiTR3eA8`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-BDtJxOWTr))`,
                                },
                                children: /*#__PURE__*/ u(k.span, {
                                  style: {
                                    "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-BDtJxOWTr))`,
                                  },
                                  children: `Zero install required`,
                                }),
                              }),
                            }),
                            className: `framer-1jic2ok`,
                            "data-framer-name": `Feature Text`,
                            fonts: [`Inter`],
                            layoutDependency: P,
                            layoutId: `mRd3qxPk5`,
                            style: {
                              "--extracted-1w3ko1f": `var(--token-BDtJxOWTr)`,
                              "--extracted-r6o4lv": `var(--token-BDtJxOWTr)`,
                            },
                            text: re,
                            variants: {
                              OUdW2Eeq2: {
                                "--extracted-1w3ko1f": `var(--token-nxnU_Afz2)`,
                                "--extracted-r6o4lv": `var(--token-nxnU_Afz2)`,
                              },
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                            ...R(
                              {
                                OUdW2Eeq2: {
                                  children: /*#__PURE__*/ u(r, {
                                    children: /*#__PURE__*/ u(k.p, {
                                      className: `framer-styles-preset-11ixqq2`,
                                      "data-styles-preset": `JYiTR3eA8`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-nxnU_Afz2))`,
                                      },
                                      children: /*#__PURE__*/ u(k.span, {
                                        style: {
                                          "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-nxnU_Afz2))`,
                                        },
                                        children: `Zero install required`,
                                      }),
                                    }),
                                  }),
                                },
                              },
                              j,
                              N
                            ),
                          }),
                        ],
                      }),
                      /*#__PURE__*/ c(k.div, {
                        className: `framer-1cqylqx`,
                        "data-framer-name": `Feature`,
                        layoutDependency: P,
                        layoutId: `x2PolEh53`,
                        children: [
                          /*#__PURE__*/ u(k.div, {
                            className: `framer-1y6gnsj`,
                            "data-framer-name": `Check`,
                            layoutDependency: P,
                            layoutId: `ZzOkhHMlV`,
                            style: {
                              backgroundColor: `var(--token-vrxGqrpBC)`,
                              borderBottomLeftRadius: 12,
                              borderBottomRightRadius: 12,
                              borderTopLeftRadius: 12,
                              borderTopRightRadius: 12,
                            },
                            variants: {
                              lbLjNURWw: { backgroundColor: `var(--token-OqkxDdhUp)` },
                              OUdW2Eeq2: { backgroundColor: `var(--token-ydmYo3KQj)` },
                            },
                            children: /*#__PURE__*/ u(L, {
                              animated: !0,
                              className: `framer-k7e96p`,
                              layoutDependency: P,
                              layoutId: `CFdXotNDp`,
                              style: {
                                "--1m6trwb": 0,
                                "--21h8s6": `rgb(248,248,248)`,
                                "--pgex8v": 3,
                              },
                              variants: {
                                lbLjNURWw: { "--21h8s6": `rgb(17,17,17)` },
                                OUdW2Eeq2: { "--21h8s6": `rgb(17,17,17)` },
                              },
                            }),
                          }),
                          /*#__PURE__*/ u(T, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ u(r, {
                              children: /*#__PURE__*/ u(k.p, {
                                className: `framer-styles-preset-11ixqq2`,
                                "data-styles-preset": `JYiTR3eA8`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-BDtJxOWTr))`,
                                },
                                children: /*#__PURE__*/ u(k.span, {
                                  style: {
                                    "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-BDtJxOWTr))`,
                                  },
                                  children: `4 synced lyric styles`,
                                }),
                              }),
                            }),
                            className: `framer-1fmcyrr`,
                            "data-framer-name": `Feature Text`,
                            fonts: [`Inter`],
                            layoutDependency: P,
                            layoutId: `CEVbYFpX0`,
                            style: {
                              "--extracted-1w3ko1f": `var(--token-BDtJxOWTr)`,
                              "--extracted-r6o4lv": `var(--token-BDtJxOWTr)`,
                            },
                            text: x,
                            variants: {
                              OUdW2Eeq2: {
                                "--extracted-1w3ko1f": `var(--token-nxnU_Afz2)`,
                                "--extracted-r6o4lv": `var(--token-nxnU_Afz2)`,
                              },
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                            ...R(
                              {
                                OUdW2Eeq2: {
                                  children: /*#__PURE__*/ u(r, {
                                    children: /*#__PURE__*/ u(k.p, {
                                      className: `framer-styles-preset-11ixqq2`,
                                      "data-styles-preset": `JYiTR3eA8`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-nxnU_Afz2))`,
                                      },
                                      children: /*#__PURE__*/ u(k.span, {
                                        style: {
                                          "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-nxnU_Afz2))`,
                                        },
                                        children: `4 synced lyric styles`,
                                      }),
                                    }),
                                  }),
                                },
                              },
                              j,
                              N
                            ),
                          }),
                        ],
                      }),
                      /*#__PURE__*/ c(k.div, {
                        className: `framer-1jxpnh8`,
                        "data-framer-name": `Feature`,
                        layoutDependency: P,
                        layoutId: `V6BQFsSpk`,
                        children: [
                          /*#__PURE__*/ u(k.div, {
                            className: `framer-1ulyor7`,
                            "data-framer-name": `Check`,
                            layoutDependency: P,
                            layoutId: `cYgTjITG6`,
                            style: {
                              backgroundColor: `var(--token-vrxGqrpBC)`,
                              borderBottomLeftRadius: 12,
                              borderBottomRightRadius: 12,
                              borderTopLeftRadius: 12,
                              borderTopRightRadius: 12,
                            },
                            variants: {
                              lbLjNURWw: { backgroundColor: `var(--token-OqkxDdhUp)` },
                              OUdW2Eeq2: { backgroundColor: `var(--token-ydmYo3KQj)` },
                            },
                            children: /*#__PURE__*/ u(L, {
                              animated: !0,
                              className: `framer-55qire`,
                              layoutDependency: P,
                              layoutId: `rf6FHczzR`,
                              style: {
                                "--1m6trwb": 0,
                                "--21h8s6": `rgb(248,248,248)`,
                                "--pgex8v": 3,
                              },
                              variants: {
                                lbLjNURWw: { "--21h8s6": `rgb(17,17,17)` },
                                OUdW2Eeq2: { "--21h8s6": `rgb(17,17,17)` },
                              },
                            }),
                          }),
                          /*#__PURE__*/ u(T, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ u(r, {
                              children: /*#__PURE__*/ u(k.p, {
                                className: `framer-styles-preset-11ixqq2`,
                                "data-styles-preset": `JYiTR3eA8`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-BDtJxOWTr))`,
                                },
                                children: /*#__PURE__*/ u(k.span, {
                                  style: {
                                    "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-BDtJxOWTr))`,
                                  },
                                  children: `Built by VortexApps`,
                                }),
                              }),
                            }),
                            className: `framer-i7xwag`,
                            "data-framer-name": `Feature Text`,
                            fonts: [`Inter`],
                            layoutDependency: P,
                            layoutId: `yYhUDKSAF`,
                            style: {
                              "--extracted-1w3ko1f": `var(--token-BDtJxOWTr)`,
                              "--extracted-r6o4lv": `var(--token-BDtJxOWTr)`,
                            },
                            text: oe,
                            variants: {
                              OUdW2Eeq2: {
                                "--extracted-1w3ko1f": `var(--token-nxnU_Afz2)`,
                                "--extracted-r6o4lv": `var(--token-nxnU_Afz2)`,
                              },
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                            ...R(
                              {
                                OUdW2Eeq2: {
                                  children: /*#__PURE__*/ u(r, {
                                    children: /*#__PURE__*/ u(k.p, {
                                      className: `framer-styles-preset-11ixqq2`,
                                      "data-styles-preset": `JYiTR3eA8`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-nxnU_Afz2))`,
                                      },
                                      children: /*#__PURE__*/ u(k.span, {
                                        style: {
                                          "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-nxnU_Afz2))`,
                                        },
                                        children: `Built by VortexApps`,
                                      }),
                                    }),
                                  }),
                                },
                              },
                              j,
                              N
                            ),
                          }),
                        ],
                      }),
                      /*#__PURE__*/ c(k.div, {
                        className: `framer-phlhmv`,
                        "data-framer-name": `Feature`,
                        layoutDependency: P,
                        layoutId: `KvsH2psop`,
                        children: [
                          /*#__PURE__*/ u(k.div, {
                            className: `framer-5skybz`,
                            "data-framer-name": `Check`,
                            layoutDependency: P,
                            layoutId: `lJggZMxyK`,
                            style: {
                              backgroundColor: `var(--token-vrxGqrpBC)`,
                              borderBottomLeftRadius: 12,
                              borderBottomRightRadius: 12,
                              borderTopLeftRadius: 12,
                              borderTopRightRadius: 12,
                            },
                            variants: {
                              lbLjNURWw: { backgroundColor: `var(--token-OqkxDdhUp)` },
                              OUdW2Eeq2: { backgroundColor: `var(--token-ydmYo3KQj)` },
                            },
                            children: /*#__PURE__*/ u(L, {
                              animated: !0,
                              className: `framer-h1q68d`,
                              layoutDependency: P,
                              layoutId: `TahQ_nNme`,
                              style: {
                                "--1m6trwb": 0,
                                "--21h8s6": `rgb(248,248,248)`,
                                "--pgex8v": 3,
                              },
                              variants: {
                                lbLjNURWw: { "--21h8s6": `rgb(17,17,17)` },
                                OUdW2Eeq2: { "--21h8s6": `rgb(17,17,17)` },
                              },
                            }),
                          }),
                          /*#__PURE__*/ u(T, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ u(r, {
                              children: /*#__PURE__*/ u(k.p, {
                                className: `framer-styles-preset-11ixqq2`,
                                "data-styles-preset": `JYiTR3eA8`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-BDtJxOWTr))`,
                                },
                                children: /*#__PURE__*/ u(k.span, {
                                  style: {
                                    "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-BDtJxOWTr))`,
                                  },
                                  children: `Adaptive artwork UI`,
                                }),
                              }),
                            }),
                            className: `framer-sr87wt`,
                            "data-framer-name": `Feature Text`,
                            fonts: [`Inter`],
                            layoutDependency: P,
                            layoutId: `gEBurZpNy`,
                            style: {
                              "--extracted-1w3ko1f": `var(--token-BDtJxOWTr)`,
                              "--extracted-r6o4lv": `var(--token-BDtJxOWTr)`,
                            },
                            text: S,
                            variants: {
                              OUdW2Eeq2: {
                                "--extracted-1w3ko1f": `var(--token-nxnU_Afz2)`,
                                "--extracted-r6o4lv": `var(--token-nxnU_Afz2)`,
                              },
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                            ...R(
                              {
                                OUdW2Eeq2: {
                                  children: /*#__PURE__*/ u(r, {
                                    children: /*#__PURE__*/ u(k.p, {
                                      className: `framer-styles-preset-11ixqq2`,
                                      "data-styles-preset": `JYiTR3eA8`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-nxnU_Afz2))`,
                                      },
                                      children: /*#__PURE__*/ u(k.span, {
                                        style: {
                                          "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-nxnU_Afz2))`,
                                        },
                                        children: `Adaptive artwork UI`,
                                      }),
                                    }),
                                  }),
                                },
                              },
                              j,
                              N
                            ),
                          }),
                        ],
                      }),
                      /*#__PURE__*/ c(k.div, {
                        className: `framer-1fsa4vp`,
                        "data-framer-name": `Feature`,
                        layoutDependency: P,
                        layoutId: `oZ9gGVwOj`,
                        children: [
                          /*#__PURE__*/ u(k.div, {
                            className: `framer-7y3dv4`,
                            "data-framer-name": `Check`,
                            layoutDependency: P,
                            layoutId: `g1NjBzSw8`,
                            style: {
                              backgroundColor: `var(--token-vrxGqrpBC)`,
                              borderBottomLeftRadius: 12,
                              borderBottomRightRadius: 12,
                              borderTopLeftRadius: 12,
                              borderTopRightRadius: 12,
                            },
                            variants: {
                              lbLjNURWw: { backgroundColor: `var(--token-OqkxDdhUp)` },
                              OUdW2Eeq2: { backgroundColor: `var(--token-ydmYo3KQj)` },
                            },
                            children: /*#__PURE__*/ u(L, {
                              animated: !0,
                              className: `framer-kte1o`,
                              layoutDependency: P,
                              layoutId: `XGqxlAl0S`,
                              style: {
                                "--1m6trwb": 0,
                                "--21h8s6": `rgb(248,248,248)`,
                                "--pgex8v": 3,
                              },
                              variants: {
                                lbLjNURWw: { "--21h8s6": `rgb(17,17,17)` },
                                OUdW2Eeq2: { "--21h8s6": `rgb(17,17,17)` },
                              },
                            }),
                          }),
                          /*#__PURE__*/ u(T, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ u(r, {
                              children: /*#__PURE__*/ u(k.p, {
                                className: `framer-styles-preset-11ixqq2`,
                                "data-styles-preset": `JYiTR3eA8`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-BDtJxOWTr))`,
                                },
                                children: /*#__PURE__*/ u(k.span, {
                                  style: {
                                    "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-BDtJxOWTr))`,
                                  },
                                  children: `Zero tracking`,
                                }),
                              }),
                            }),
                            className: `framer-mf571q`,
                            "data-framer-name": `Feature Text`,
                            fonts: [`Inter`],
                            layoutDependency: P,
                            layoutId: `qV3laXjvQ`,
                            style: {
                              "--extracted-1w3ko1f": `var(--token-BDtJxOWTr)`,
                              "--extracted-r6o4lv": `var(--token-BDtJxOWTr)`,
                            },
                            text: C,
                            variants: {
                              OUdW2Eeq2: {
                                "--extracted-1w3ko1f": `var(--token-nxnU_Afz2)`,
                                "--extracted-r6o4lv": `var(--token-nxnU_Afz2)`,
                              },
                            },
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                            ...R(
                              {
                                OUdW2Eeq2: {
                                  children: /*#__PURE__*/ u(r, {
                                    children: /*#__PURE__*/ u(k.p, {
                                      className: `framer-styles-preset-11ixqq2`,
                                      "data-styles-preset": `JYiTR3eA8`,
                                      dir: `auto`,
                                      style: {
                                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-nxnU_Afz2))`,
                                      },
                                      children: /*#__PURE__*/ u(k.span, {
                                        style: {
                                          "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-nxnU_Afz2))`,
                                        },
                                        children: `Zero tracking`,
                                      }),
                                    }),
                                  }),
                                },
                              },
                              j,
                              N
                            ),
                          }),
                        ],
                      }),
                    ],
                  }),
                  /*#__PURE__*/ u(ie, {
                    height: 52,
                    width: `calc(${p?.width || `100vw`} - 72px)`,
                    y: (p?.y || 0) + 1061.56,
                    children: /*#__PURE__*/ u(te, {
                      className: `framer-yf663k-container`,
                      "data-framer-name": `Button`,
                      layoutDependency: P,
                      layoutId: `CqI5KtNeE-container`,
                      name: `Button`,
                      nodeId: `CqI5KtNeE`,
                      rendersWithMotion: !0,
                      scopeId: `mJraeAbIL`,
                      children: /*#__PURE__*/ u(M, {
                        aFpZI8JmQ: D,
                        height: `100%`,
                        id: `CqI5KtNeE`,
                        layoutId: `CqI5KtNeE`,
                        name: `Button`,
                        onSC9ZlMtp5Change: A,
                        SC9ZlMtp5: ue,
                        style: { width: `100%` },
                        variant: z(`p7y2PzfSO`),
                        width: `100%`,
                        ...R(
                          {
                            lbLjNURWw: { variant: z(`OYSFqHtQ6`) },
                            OUdW2Eeq2: { variant: z(`P7lvS3lkg`) },
                          },
                          j,
                          N
                        ),
                      }),
                    }),
                  }),
                ],
              }),
            }),
          }),
        });
      })),
      (st = [
        `.framer-VyttN.framer-12mwybx, .framer-VyttN .framer-12mwybx { display: block; }`,
        `.framer-VyttN.framer-ihc08k { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 26px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 36px; position: relative; width: 360px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-VyttN .framer-1jubx1j { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-VyttN .framer-sujln4, .framer-VyttN .framer-h4q500 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-VyttN .framer-llcnq3 { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-VyttN .framer-qphyzk, .framer-VyttN .framer-yuksx { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-VyttN .framer-iv973z { flex: none; height: 1px; position: relative; width: 100%; }`,
        `.framer-VyttN .framer-pukxsd { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 14px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-VyttN .framer-isf7c1, .framer-VyttN .framer-1cqylqx, .framer-VyttN .framer-1jxpnh8, .framer-VyttN .framer-phlhmv, .framer-VyttN .framer-1fsa4vp { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-VyttN .framer-1eb1279, .framer-VyttN .framer-1y6gnsj, .framer-VyttN .framer-1ulyor7, .framer-VyttN .framer-5skybz, .framer-VyttN .framer-7y3dv4 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 24px; justify-content: center; padding: 0px; position: relative; width: 24px; }`,
        `.framer-VyttN .framer-atnpcc, .framer-VyttN .framer-k7e96p, .framer-VyttN .framer-55qire, .framer-VyttN .framer-h1q68d, .framer-VyttN .framer-kte1o { flex: none; height: auto; position: relative; width: 14px; }`,
        `.framer-VyttN .framer-1jic2ok, .framer-VyttN .framer-1fmcyrr, .framer-VyttN .framer-i7xwag, .framer-VyttN .framer-sr87wt, .framer-VyttN .framer-mf571q { flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-VyttN .framer-yf663k-container { flex: none; height: auto; position: relative; width: 100%; }`,
        ...j,
        ...N,
        ...ve,
        `.framer-VyttN[data-border="true"]::after, .framer-VyttN [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (B = D(ot, st, `framer-VyttN`)),
      (B.displayName = `Plan Card`),
      (B.defaultProps = { height: 200, width: 200 }),
      y(B, {
        variant: {
          options: [`ZPIhCAyfu`, `lbLjNURWw`, `OUdW2Eeq2`],
          optionTitles: [`Default`, `Featured`, `Light`],
          title: `Variant`,
          type: x.Enum,
        },
        egnvU3XoH: { defaultValue: `Web`, title: `Name`, type: x.String },
        onegnvU3XoHChange: { changes: `egnvU3XoH`, type: x.ChangeHandler },
        a29bIOHyQ: {
          defaultValue: `Stream straight from your browser.`,
          title: `Description`,
          type: x.String,
        },
        ona29bIOHyQChange: { changes: `a29bIOHyQ`, type: x.ChangeHandler },
        n1KAJ23Zw: { defaultValue: `Android`, title: `Price`, type: x.String },
        onn1KAJ23ZwChange: { changes: `n1KAJ23Zw`, type: x.ChangeHandler },
        al66OM4sR: { defaultValue: `forever`, title: `Period`, type: x.String },
        onal66OM4sRChange: { changes: `al66OM4sR`, type: x.ChangeHandler },
        oQk1VLxpI: { defaultValue: `Zero install required`, title: `Feature 1`, type: x.String },
        onoQk1VLxpIChange: { changes: `oQk1VLxpI`, type: x.ChangeHandler },
        PUnYMQUCi: { defaultValue: `4 synced lyric styles`, title: `Feature 2`, type: x.String },
        onPUnYMQUCiChange: { changes: `PUnYMQUCi`, type: x.ChangeHandler },
        yU5ZKv_PX: { defaultValue: `Built by VortexApps`, title: `Feature 3`, type: x.String },
        onyU5ZKv_PXChange: { changes: `yU5ZKv_PX`, type: x.ChangeHandler },
        qM1ykImcJ: {
          defaultValue: `Adaptive artwork UI`,
          title: `Feature 4`,
          type: x.String,
        },
        onqM1ykImcJChange: { changes: `qM1ykImcJ`, type: x.ChangeHandler },
        ntGnq2Aw2: { defaultValue: `Zero tracking`, title: `Feature 5`, type: x.String },
        onntGnq2Aw2Change: { changes: `ntGnq2Aw2`, type: x.ChangeHandler },
        lTrPKPqxa: { defaultValue: `Open Web Player`, title: `Button Label`, type: x.String },
        onlTrPKPqxaChange: { changes: `lTrPKPqxa`, type: x.ChangeHandler },
        IJc8ScPyZ: { title: `Button Link`, type: x.Link },
      }),
      w(
        B,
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
          ...Je,
          ...Ye,
          ..._(A),
          ..._(he),
          ..._(ye),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (B.loader = { load: (e, t) => m([() => ee(M, {}, t)], t) }));
  }))();
}
function V(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  );
}
function lt(e) {
  return typeof e == `function` ? e() : e;
}
function ut(e, t) {
  return vn[e] > vn[t];
}
function dt(e) {
  let t;
  for (let n of e) {
    let e = lt(n);
    if (((t === void 0 || ut(e, t)) && (t = e), t === `user-blocking`)) break;
  }
  return t;
}
function ft(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function H(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function U(e) {
  throw Error(`Unexpected value: ${e}`);
}
function pt(e) {
  return typeof e == `string`;
}
function W(e) {
  return Number.isFinite(e);
}
function G(e) {
  return e === null;
}
function mt(e) {
  if (G(e)) return 0;
  switch (e.type) {
    case `array`:
      return 1;
    case `boolean`:
      return 2;
    case `color`:
      return 3;
    case `date`:
      return 4;
    case `enum`:
      return 5;
    case `file`:
      return 6;
    case `responsiveimage`:
      return 10;
    case `link`:
      return 7;
    case `number`:
      return 8;
    case `object`:
      return 9;
    case `richtext`:
      return 11;
    case `string`:
      return 12;
    case `vectorsetitem`:
      return 13;
    default:
      U(e);
  }
}
function ht(e) {
  let t = e.readUint16(),
    n = [];
  for (let r = 0; r < t; r++) {
    let t = K.read(e);
    n.push(t);
  }
  return { type: `array`, value: n };
}
function gt(e, t) {
  for (let n of (e.writeUint16(t.value.length), t.value)) K.write(e, n);
}
function _t(e, t, n) {
  let r = e.value.length,
    i = t.value.length;
  if (r < i) return -1;
  if (r > i) return 1;
  for (let i = 0; i < r; i++) {
    let r = e.value[i],
      a = t.value[i],
      o = K.compare(r, a, n);
    if (o !== 0) return o;
  }
  return 0;
}
function vt(e) {
  return { type: `boolean`, value: e.readUint8() !== 0 };
}
function yt(e, t) {
  e.writeUint8(+!!t.value);
}
function bt(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function xt(e) {
  return { type: `color`, value: e.readString() };
}
function St(e, t) {
  e.writeString(t.value);
}
function Ct(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function wt(e) {
  let t = e.readInt64();
  return { type: `date`, value: new Date(t).toISOString() };
}
function Tt(e, t) {
  let n = new Date(t.value).getTime();
  e.writeInt64(n);
}
function Et(e, t) {
  let n = new Date(e.value),
    r = new Date(t.value);
  return n < r ? -1 : +(n > r);
}
function Dt(e) {
  return { type: `enum`, value: e.readString() };
}
function Ot(e, t) {
  e.writeString(t.value);
}
function kt(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function At(e) {
  return { type: `file`, value: e.readString() };
}
function jt(e, t) {
  e.writeString(t.value);
}
function Mt(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Nt(e) {
  return { type: `link`, value: e.readJson() };
}
function Pt(e, t) {
  e.writeJson(t.value);
}
function Ft(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function It(e) {
  return { type: `number`, value: e.readFloat64() };
}
function Lt(e, t) {
  e.writeFloat64(t.value);
}
function Rt(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function zt(e) {
  let t = e.readUint16(),
    n = {};
  for (let r = 0; r < t; r++) {
    let t = e.readString();
    n[t] = K.read(e);
  }
  return { type: `object`, value: n };
}
function Bt(e, t) {
  let n = Object.entries(t.value);
  for (let [t, r] of (e.writeUint16(n.length), n)) (e.writeString(t), K.write(e, r));
}
function Vt(e, t, n) {
  let r = Object.keys(e.value).sort(),
    i = Object.keys(t.value).sort();
  if (r.length < i.length) return -1;
  if (r.length > i.length) return 1;
  for (let a = 0; a < r.length; a++) {
    let o = r[a],
      s = i[a];
    if (o < s) return -1;
    if (o > s) return 1;
    let c = e.value[o] ?? null,
      l = t.value[s] ?? null,
      u = K.compare(c, l, n);
    if (u !== 0) return u;
  }
  return 0;
}
function Ht(e) {
  return { type: `responsiveimage`, value: e.readJson() };
}
function Ut(e, t) {
  e.writeJson(t.value);
}
function Wt(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function Gt(e) {
  let t = e.readInt8();
  if (t === 0) return { type: `richtext`, value: e.readUint32() };
  if (t === 1) return { type: `richtext`, value: e.readString() };
  throw Error(`Invalid rich text pointer`);
}
function Kt(e, t) {
  if (W(t.value)) (e.writeInt8(0), e.writeUint32(t.value));
  else if (pt(t.value)) (e.writeInt8(1), e.writeString(t.value));
  else throw Error(`Invalid rich text pointer`);
}
function qt(e, t) {
  let n = e.value,
    r = t.value;
  if ((W(n) && W(r)) || (pt(n) && pt(r))) return n < r ? -1 : +(n > r);
  throw Error(`Invalid rich text pointer`);
}
function Jt(e) {
  return { type: `string`, value: e.readString() };
}
function Yt(e, t) {
  e.writeString(t.value);
}
function Xt(e, t, n) {
  let r = e.value,
    i = t.value;
  return (
    n.type === 0 && ((r = e.value.toLowerCase()), (i = t.value.toLowerCase())),
    r < i ? -1 : +(r > i)
  );
}
function Zt(e) {
  return { type: `vectorsetitem`, value: e.readUint32() };
}
function Qt(e, t) {
  e.writeUint32(t.value);
}
function $t(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
async function en(e) {
  let t = Math.floor(xn * (Math.random() + 1) * 2 ** (e - 1));
  await new Promise((e) => {
    setTimeout(e, t);
  });
}
async function tn(e, t) {
  let n = rn(t),
    r = [],
    i = 0;
  for (let e of n) (r.push(`${e.from}-${e.to - 1}`), (i += e.to - e.from));
  let a = new URL(e),
    o = r.join(`,`);
  a.searchParams.set(`range`, o);
  let s = await Cn(a);
  if (s.status !== 200) throw Error(`Request failed: ${s.status} ${s.statusText}`);
  let c = await s.arrayBuffer(),
    l = new Uint8Array(c);
  if (l.length !== i) throw Error(`Request failed: Unexpected response length`);
  let u = new wn(),
    d = 0;
  for (let e of n) {
    let t = e.to - e.from,
      n = d + t,
      r = l.subarray(d, n);
    (u.write(e.from, r), (d = n));
  }
  return t.map((e) => u.read(e.from, e.to - e.from));
}
function nn(e, t) {
  let n = e.length + t.length,
    r = new Uint8Array(n);
  return (r.set(e, 0), r.set(t, e.length), r);
}
function rn(e) {
  H(e.length > 0, `Must have at least one range`);
  let t = [...e].sort((e, t) => e.from - t.from),
    n = [];
  for (let e of t) {
    let t = n.length - 1,
      r = n[t];
    r && e.from <= r.to ? (n[t] = { from: r.from, to: Math.max(r.to, e.to) }) : n.push(e);
  }
  return n;
}
function an(e) {
  let t = {},
    n = e.readUint16();
  for (let r = 0; r < n; r++) {
    let n = e.readString();
    t[n] = K.read(e);
  }
  return t;
}
function* on(e) {
  for (let t of e) yield* t.prioritySources;
}
var sn,
  K,
  cn,
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  hn,
  gn,
  _n,
  vn,
  q,
  yn,
  J,
  Y,
  X,
  Z,
  bn,
  xn,
  Sn,
  Cn,
  wn,
  Tn,
  En;
function Dn() {
  return (Dn = e(() => {
    (b(),
      (cn = Object.create),
      (ln = Object.defineProperty),
      (un = Object.getOwnPropertyDescriptor),
      (dn = Object.getOwnPropertyNames),
      (fn = Object.getPrototypeOf),
      (pn = Object.prototype.hasOwnProperty),
      (mn = (e, t) =>
        function () {
          try {
            return (t || (0, e[dn(e)[0]])((t = { exports: {} }).exports, t), t.exports);
          } catch (e) {
            throw ((t = 0), e);
          }
        }),
      (hn = (e, t, n, r) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (let i of dn(t))
            pn.call(e, i) ||
              i === n ||
              ln(e, i, { get: () => t[i], enumerable: !(r = un(t, i)) || r.enumerable });
        return e;
      }),
      (gn = (e, t, n) => (
        (n = e == null ? {} : cn(fn(e))),
        hn(!t && e && e.__esModule ? n : ln(n, `default`, { value: e, enumerable: !0 }), e)
      )),
      (_n = gn(
        mn({
          "../../../node_modules/dataloader/index.js"(e, t) {
            var n,
              r = /* @__PURE__ */ (function () {
                function e(e, t) {
                  if (typeof e != `function`)
                    throw TypeError(
                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but got: ` +
                        e +
                        `.`
                    );
                  ((this._batchLoadFn = e),
                    (this._maxBatchSize = (function (e) {
                      if (e && !1 === e.batch) return 1;
                      var t = e && e.maxBatchSize;
                      if (t === void 0) return 1 / 0;
                      if (typeof t != `number` || t < 1)
                        throw TypeError(`maxBatchSize must be a positive number: ` + t);
                      return t;
                    })(t)),
                    (this._batchScheduleFn = (function (e) {
                      var t = e && e.batchScheduleFn;
                      if (t === void 0) return i;
                      if (typeof t != `function`)
                        throw TypeError(`batchScheduleFn must be a function: ` + t);
                      return t;
                    })(t)),
                    (this._cacheKeyFn = (function (e) {
                      var t = e && e.cacheKeyFn;
                      if (t === void 0)
                        return function (e) {
                          return e;
                        };
                      if (typeof t != `function`)
                        throw TypeError(`cacheKeyFn must be a function: ` + t);
                      return t;
                    })(t)),
                    (this._cacheMap = (function (e) {
                      if (e && !1 === e.cache) return null;
                      var t = e && e.cacheMap;
                      if (t === void 0) return /* @__PURE__ */ new Map();
                      if (t !== null) {
                        var n = [`get`, `set`, `delete`, `clear`].filter(function (e) {
                          return t && typeof t[e] != `function`;
                        });
                        if (n.length !== 0)
                          throw TypeError(`Custom cacheMap missing methods: ` + n.join(`, `));
                      }
                      return t;
                    })(t)),
                    (this._batch = null),
                    (this.name = t && t.name ? t.name : null));
                }
                var t = e.prototype;
                return (
                  (t.load = function (e) {
                    if (e == null)
                      throw TypeError(
                        `The loader.load() function must be called with a value, but got: ` +
                          String(e) +
                          `.`
                      );
                    var t = (function (e) {
                        var t = e._batch;
                        if (t !== null && !t.hasDispatched && t.keys.length < e._maxBatchSize)
                          return t;
                        var n = { hasDispatched: !1, keys: [], callbacks: [] };
                        return (
                          (e._batch = n),
                          e._batchScheduleFn(function () {
                            (function (e, t) {
                              var n;
                              if (((t.hasDispatched = !0), t.keys.length === 0)) o(t);
                              else {
                                try {
                                  n = e._batchLoadFn(t.keys);
                                } catch (n) {
                                  return a(
                                    e,
                                    t,
                                    TypeError(
                                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function errored synchronously: ` +
                                        String(n) +
                                        `.`
                                    )
                                  );
                                }
                                if (!n || typeof n.then != `function`)
                                  return a(
                                    e,
                                    t,
                                    TypeError(
                                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise: ` +
                                        String(n) +
                                        `.`
                                    )
                                  );
                                n.then(function (e) {
                                  if (!s(e))
                                    throw TypeError(
                                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise of an Array: ` +
                                        String(e) +
                                        `.`
                                    );
                                  if (e.length !== t.keys.length)
                                    throw TypeError(
                                      `DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise of an Array of the same length as the Array of keys.

Keys:
` +
                                        String(t.keys) +
                                        `

Values:
` +
                                        String(e)
                                    );
                                  o(t);
                                  for (var n = 0; n < t.callbacks.length; n++) {
                                    var r = e[n];
                                    r instanceof Error
                                      ? t.callbacks[n].reject(r)
                                      : t.callbacks[n].resolve(r);
                                  }
                                }).catch(function (n) {
                                  a(e, t, n);
                                });
                              }
                            })(e, n);
                          }),
                          n
                        );
                      })(this),
                      n = this._cacheMap,
                      r = this._cacheKeyFn(e);
                    if (n) {
                      var i = n.get(r);
                      if (i) {
                        var c = (t.cacheHits ||= []);
                        return new Promise(function (e) {
                          c.push(function () {
                            e(i);
                          });
                        });
                      }
                    }
                    t.keys.push(e);
                    var l = new Promise(function (e, n) {
                      t.callbacks.push({ resolve: e, reject: n });
                    });
                    return (n && n.set(r, l), l);
                  }),
                  (t.loadMany = function (e) {
                    if (!s(e))
                      throw TypeError(
                        `The loader.loadMany() function must be called with Array<key> but got: ` +
                          e +
                          `.`
                      );
                    for (var t = [], n = 0; n < e.length; n++)
                      t.push(
                        this.load(e[n]).catch(function (e) {
                          return e;
                        })
                      );
                    return Promise.all(t);
                  }),
                  (t.clear = function (e) {
                    var t = this._cacheMap;
                    if (t) {
                      var n = this._cacheKeyFn(e);
                      t.delete(n);
                    }
                    return this;
                  }),
                  (t.clearAll = function () {
                    var e = this._cacheMap;
                    return (e && e.clear(), this);
                  }),
                  (t.prime = function (e, t) {
                    var n = this._cacheMap;
                    if (n) {
                      var r,
                        i = this._cacheKeyFn(e);
                      n.get(i) === void 0 &&
                        (t instanceof Error
                          ? (r = Promise.reject(t)).catch(function () {})
                          : (r = Promise.resolve(t)),
                        n.set(i, r));
                    }
                    return this;
                  }),
                  e
                );
              })(),
              i =
                typeof process == `object` && typeof process.nextTick == `function`
                  ? function (e) {
                      ((n ||= Promise.resolve()),
                        n.then(function () {
                          process.nextTick(e);
                        }));
                    }
                  : typeof setImmediate == `function`
                    ? function (e) {
                        setImmediate(e);
                      }
                    : function (e) {
                        setTimeout(e);
                      };
            function a(e, t, n) {
              o(t);
              for (var r = 0; r < t.keys.length; r++)
                (e.clear(t.keys[r]), t.callbacks[r].reject(n));
            }
            function o(e) {
              if (e.cacheHits) for (var t = 0; t < e.cacheHits.length; t++) e.cacheHits[t]();
            }
            function s(e) {
              return (
                typeof e == `object` &&
                !!e &&
                typeof e.length == `number` &&
                (e.length === 0 ||
                  (e.length > 0 && Object.prototype.hasOwnProperty.call(e, e.length - 1)))
              );
            }
            t.exports = r;
          },
        })(),
        1
      )),
      (vn = { background: 0, "user-visible": 1, "user-blocking": 2 }),
      (q = {
        Uint8: 1,
        Uint16: 2,
        Uint32: 4,
        BigUint64: 8,
        Int8: 1,
        Int16: 2,
        Int32: 4,
        BigInt64: 8,
        Float32: 4,
        Float64: 8,
      }),
      (yn =
        ((sn = class e {
          getOffset() {
            return this.offset;
          }
          ensureLength(e) {
            let t = this.bytes.length;
            if (!(this.offset + e <= t)) throw Error(`Reading out of bounds`);
          }
          readUint8() {
            let e = q.Uint8;
            this.ensureLength(e);
            let t = this.view.getUint8(this.offset);
            return ((this.offset += e), t);
          }
          readUint16() {
            let e = q.Uint16;
            this.ensureLength(e);
            let t = this.view.getUint16(this.offset);
            return ((this.offset += e), t);
          }
          readUint32() {
            let e = q.Uint32;
            this.ensureLength(e);
            let t = this.view.getUint32(this.offset);
            return ((this.offset += e), t);
          }
          readUint64() {
            let e = this.readBigUint64();
            return Number(e);
          }
          readBigUint64() {
            let e = q.BigUint64;
            this.ensureLength(e);
            let t = this.view.getBigUint64(this.offset);
            return ((this.offset += e), t);
          }
          readInt8() {
            let e = q.Int8;
            this.ensureLength(e);
            let t = this.view.getInt8(this.offset);
            return ((this.offset += e), t);
          }
          readInt16() {
            let e = q.Int16;
            this.ensureLength(e);
            let t = this.view.getInt16(this.offset);
            return ((this.offset += e), t);
          }
          readInt32() {
            let e = q.Int32;
            this.ensureLength(e);
            let t = this.view.getInt32(this.offset);
            return ((this.offset += e), t);
          }
          readInt64() {
            let e = this.readBigInt64();
            return Number(e);
          }
          readBigInt64() {
            let e = q.BigInt64;
            this.ensureLength(e);
            let t = this.view.getBigInt64(this.offset);
            return ((this.offset += e), t);
          }
          readFloat32() {
            let e = q.Float32;
            this.ensureLength(e);
            let t = this.view.getFloat32(this.offset);
            return ((this.offset += e), t);
          }
          readFloat64() {
            let e = q.Float64;
            this.ensureLength(e);
            let t = this.view.getFloat64(this.offset);
            return ((this.offset += e), t);
          }
          readBytes(e) {
            let t = this.offset,
              n = t + e,
              r = this.bytes.subarray(t, n);
            return ((this.offset = n), r);
          }
          readString() {
            let t = this.readUint32(),
              n = this.readBytes(t);
            return e.textDecoder.decode(n);
          }
          readJson() {
            let e = this.readString();
            return JSON.parse(e);
          }
          constructor(e) {
            (V(this, `bytes`, void 0),
              V(this, `offset`, 0),
              V(this, `view`, void 0),
              (this.bytes = e),
              (this.view = ft(this.bytes)));
          }
        }),
        V(sn, `textDecoder`, new TextDecoder()),
        sn)),
      (J = (e) => 2 ** e - 1),
      (Y = (e) => -(2 ** (e - 1))),
      (X = (e) => 2 ** (e - 1) - 1),
      Y(8),
      Y(16),
      Y(32),
      -(BigInt(2) ** BigInt(63)),
      J(8),
      J(16),
      J(32),
      BigInt(2) ** BigInt(64) - BigInt(1),
      X(8),
      X(16),
      X(32),
      BigInt(2) ** BigInt(63) - BigInt(1),
      (Z = class e {
        static fromString(t) {
          let [n, r, i] = t.split(`/`).map(Number);
          return (
            H(W(n), `Invalid chunkId`),
            H(W(r), `Invalid offset`),
            H(W(i), `Invalid length`),
            new e(n, r, i)
          );
        }
        toString() {
          return `${this.chunkId}/${this.offset}/${this.length}`;
        }
        static read(t) {
          let n = t.readUint16(),
            r = t.readUint32(),
            i = t.readUint32();
          return new e(n, r, i);
        }
        write(e) {
          (e.writeUint16(this.chunkId), e.writeUint32(this.offset), e.writeUint32(this.length));
        }
        compare(e) {
          return this.chunkId < e.chunkId
            ? -1
            : this.chunkId > e.chunkId
              ? 1
              : this.offset < e.offset
                ? -1
                : this.offset > e.offset
                  ? 1
                  : (H(this.length === e.length), 0);
        }
        constructor(e, t, n) {
          (V(this, `chunkId`, void 0),
            V(this, `offset`, void 0),
            V(this, `length`, void 0),
            (this.chunkId = e),
            (this.offset = t),
            (this.length = n));
        }
      }),
      ((e) => {
        ((e.read = function (e) {
          let t = e.readUint8();
          switch (t) {
            case 0:
              return null;
            case 1:
              return ht(e);
            case 2:
              return vt(e);
            case 3:
              return xt(e);
            case 4:
              return wt(e);
            case 5:
              return Dt(e);
            case 6:
              return At(e);
            case 7:
              return Nt(e);
            case 8:
              return It(e);
            case 9:
              return zt(e);
            case 10:
              return Ht(e);
            case 11:
              return Gt(e);
            case 12:
              return Jt(e);
            case 13:
              return Zt(e);
            default:
              U(t);
          }
        }),
          (e.write = function (e, t) {
            let n = mt(t);
            if ((e.writeUint8(n), !G(t)))
              switch (t.type) {
                case `array`:
                  return gt(e, t);
                case `boolean`:
                  return yt(e, t);
                case `color`:
                  return St(e, t);
                case `date`:
                  return Tt(e, t);
                case `enum`:
                  return Ot(e, t);
                case `file`:
                  return jt(e, t);
                case `link`:
                  return Pt(e, t);
                case `number`:
                  return Lt(e, t);
                case `object`:
                  return Bt(e, t);
                case `responsiveimage`:
                  return Ut(e, t);
                case `richtext`:
                  return Kt(e, t);
                case `vectorsetitem`:
                  return Qt(e, t);
                case `string`:
                  return Yt(e, t);
                default:
                  U(t);
              }
          }),
          (e.compare = function (e, t, n) {
            let r = mt(e),
              i = mt(t);
            if (r < i) return -1;
            if (r > i) return 1;
            if (G(e) || G(t)) return 0;
            switch (e.type) {
              case `array`:
                return (H(t.type === `array`), _t(e, t, n));
              case `boolean`:
                return (H(t.type === `boolean`), bt(e, t));
              case `color`:
                return (H(t.type === `color`), Ct(e, t));
              case `date`:
                return (H(t.type === `date`), Et(e, t));
              case `enum`:
                return (H(t.type === `enum`), kt(e, t));
              case `file`:
                return (H(t.type === `file`), Mt(e, t));
              case `link`:
                return (H(t.type === `link`), Ft(e, t));
              case `number`:
                return (H(t.type === `number`), Rt(e, t));
              case `object`:
                return (H(t.type === `object`), Vt(e, t, n));
              case `responsiveimage`:
                return (H(t.type === `responsiveimage`), Wt(e, t));
              case `richtext`:
                return (H(t.type === `richtext`), qt(e, t));
              case `vectorsetitem`:
                return (H(t.type === `vectorsetitem`), $t(e, t));
              case `string`:
                return (H(t.type === `string`), Xt(e, t, n));
              default:
                U(e);
            }
          }));
      })((K ||= {})),
      (bn = 3),
      (xn = 250),
      (Sn = [408, 429, 500, 502, 503, 504]),
      (Cn = async (e, t) => {
        let n = 0;
        for (;;) {
          try {
            let r = await fetch(e, t);
            if (!Sn.includes(r.status) || ++n > bn) return r;
          } catch (e) {
            if (t?.signal?.aborted || ++n > bn) throw e;
          }
          await en(n);
        }
      }),
      (wn = class {
        read(e, t) {
          for (let n of this.chunks) {
            if (e < n.start) break;
            if (e > n.end) continue;
            if (e + t > n.end) break;
            let r = e - n.start,
              i = r + t;
            return n.data.slice(r, i);
          }
          throw Error(`Missing data`);
        }
        write(e, t) {
          let n = e,
            r = n + t.length,
            i = 0,
            a = this.chunks.length;
          for (; i < a; i++) {
            let e = this.chunks[i];
            if ((H(e, `Missing chunk`), !(n > e.end))) {
              if (n > e.start) {
                let r = n - e.start;
                ((t = nn(e.data.subarray(0, r), t)), (n = e.start));
              }
              break;
            }
          }
          for (; a > i; a--) {
            let e = this.chunks[a - 1];
            if ((H(e, `Missing chunk`), !(r < e.start))) {
              if (r < e.end) {
                let n = r - e.start,
                  i = e.data.subarray(n);
                ((t = nn(t, i)), (r = e.end));
              }
              break;
            }
          }
          let o = { start: n, end: r, data: t },
            s = a - i;
          this.chunks.splice(i, s, o);
        }
        constructor() {
          V(this, `chunks`, []);
        }
      }),
      (Tn = class {
        scanItems(e) {
          return (
            this.itemsPromise
              ? this.isScanning && e && this.scanPrioritySources.add(e)
              : ((this.isScanning = !0),
                e && this.scanPrioritySources.add(e),
                (this.itemsPromise = Cn(this.url)
                  .then(async (e) => {
                    if (!e.ok) throw Error(`Request failed: ${e.status} ${e.statusText}`);
                    let t = await e.arrayBuffer(),
                      n = new yn(new Uint8Array(t)),
                      r = [],
                      i = n.readUint32();
                    for (let e = 0; e < i; e++) {
                      let e = dt(this.scanPrioritySources),
                        t = e ? h({ batch: !0, priority: e }) : void 0;
                      t && (await t);
                      let i = n.getOffset(),
                        a = an(n),
                        o = n.getOffset() - i,
                        s = new Z(this.id, i, o).toString(),
                        c = { pointer: s, data: a };
                      (this.itemLoader.prime(
                        { pointer: s, prioritySources: /* @__PURE__ */ new Set() },
                        c
                      ),
                        r.push(c));
                    }
                    return r;
                  })
                  .finally(() => {
                    ((this.isScanning = !1), this.scanPrioritySources.clear());
                  }))),
            this.itemsPromise
          );
        }
        resolveItem(e, t) {
          let n = this.itemPrioritySources.get(e);
          (n || ((n = /* @__PURE__ */ new Set()), this.itemPrioritySources.set(e, n)),
            t && n.add(t));
          let r = this.itemLoader.load({ pointer: e, prioritySources: n }),
            i = () => this.itemPrioritySources.delete(e);
          return (r.then(i, i), r);
        }
        constructor(e, t) {
          (V(this, `id`, void 0),
            V(this, `url`, void 0),
            V(this, `itemsPromise`, void 0),
            V(this, `isScanning`, !1),
            V(this, `scanPrioritySources`, /* @__PURE__ */ new Set()),
            V(this, `itemPrioritySources`, /* @__PURE__ */ new Map()),
            V(
              this,
              `itemLoader`,
              new _n.default(
                async (e) => {
                  let t = e.map(({ pointer: e }) => {
                      let t = Z.fromString(e);
                      return { from: t.offset, to: t.offset + t.length };
                    }),
                    n = await tn(this.url, t),
                    r = [];
                  for (let t = 0; t < n.length; t++) {
                    let i = dt(on(e)),
                      a = i ? h({ batch: !0, priority: i }) : void 0;
                    a && (await a);
                    let o = n[t];
                    H(o, `Missing range bytes`);
                    let s = an(new yn(o)),
                      c = e[t]?.pointer;
                    (H(c, `Missing pointer`), r.push({ pointer: c, data: s }));
                  }
                  return r;
                },
                { maxBatchSize: 250, cacheKeyFn: (e) => e.pointer }
              )
            ),
            (this.id = e),
            (this.url = t));
        }
      }),
      (En = class {
        async scanItems(e) {
          return (await Promise.all(this.chunks.map(async (t) => t.scanItems(e)))).flat();
        }
        resolveItems(e, t) {
          return Promise.all(
            e.map((e) => {
              let n = Z.fromString(e),
                r = this.chunks[n.chunkId];
              return (H(r, `Missing chunk`), r.resolveItem(e, t));
            })
          );
        }
        compareItems(e, t) {
          let n = Z.fromString(e.pointer),
            r = Z.fromString(t.pointer);
          return n.compare(r);
        }
        compareValues(e, t, n) {
          return K.compare(e, t, n);
        }
        constructor(e) {
          (V(this, `options`, void 0),
            V(this, `id`, void 0),
            V(this, `schema`, void 0),
            V(this, `indexes`, void 0),
            V(this, `resolveRichText`, void 0),
            V(this, `resolveVectorSetItem`, void 0),
            V(this, `chunks`, void 0),
            (this.options = e),
            (this.chunks = this.options.chunks.map((e, t) => new Tn(t, e))),
            (this.schema = e.schema),
            (this.indexes = e.indexes),
            (this.resolveRichText = e.resolveRichText),
            (this.resolveVectorSetItem = e.resolveVectorSetItem),
            (this.id = e.id));
        }
      }));
  }))();
}
function On(e) {
  return typeof e == `object` && !!e && !(/*#__PURE__*/ l(e)) && Nn in e;
}
function kn(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function An(e, t, n) {
  for (let [r, i] of Object.entries(t)) {
    let t = e[r];
    typeof i == `number` ? (e[r] = n(i, t)) : jn(t, i, n);
  }
}
function jn(e, t, n) {
  if (typeof t != `number`) {
    if (Array.isArray(t)) {
      if (!Array.isArray(e)) return;
      let [r] = t;
      for (let t = 0; t < e.length; t++) {
        let i = e[t];
        typeof r == `number` ? (e[t] = n(r, i)) : jn(i, r, n);
      }
      return;
    }
    typeof e != `object` || !e || Array.isArray(e) || An(e, t, n);
  }
}
function Mn(e) {
  let t = /* @__PURE__ */ new Map();
  return (n) => {
    let i = t.get(n);
    if (i) return i;
    let a = (function t(n) {
      switch (n[0]) {
        case 1: {
          let [, ...e] = n,
            i = e.map(t);
          return /*#__PURE__*/ o(r, void 0, ...i);
        }
        case 2: {
          let [, e, ...r] = n,
            i = r.map(t);
          return /*#__PURE__*/ o(oe, e, ...i);
        }
        case 3: {
          let [, r, i, a] = n;
          An(i, a, (n, r) => {
            if (n === 1) return r && t(r);
            if (typeof r != `string`) return r;
            let i = e[r];
            return i ? (On(i) && i.preload(), i) : r;
          });
          let o = e[r];
          return (
            kn(o, `Module not found`),
            On(o) && o.preload(),
            /*#__PURE__*/ u(S, {
              componentIdentifier: r,
              children: (e) => /*#__PURE__*/ u(C, { component: o, props: { ...e, ...i } }),
            })
          );
        }
        case 4: {
          let [, e, r, ...i] = n,
            a = i.map(t);
          return o(e === `a` ? k.a : e, r, ...a);
        }
        case 5: {
          let [, e] = n;
          return e;
        }
      }
    })(JSON.parse(n));
    return (t.set(n, a), a);
  };
}
var Q, $, Nn, Pn, Fn;
function In() {
  return (In = e(() => {
    (f(),
      b(),
      p(),
      (Nn = `preload`),
      (Pn =
        (((Q = Pn || {})[(Q.Fragment = 1)] = `Fragment`),
        (Q[(Q.Link = 2)] = `Link`),
        (Q[(Q.Module = 3)] = `Module`),
        (Q[(Q.Tag = 4)] = `Tag`),
        (Q[(Q.Text = 5)] = `Text`),
        Q)),
      (Fn =
        ((($ = Fn || {})[($.RichText = 1)] = `RichText`),
        ($[($.VectorSetItem = 2)] = `VectorSetItem`),
        $)));
  }))();
}
var Ln, Rn, zn, Bn, Vn;
function Hn() {
  return (Hn = e(() => {
    (b(),
      Dn(),
      In(),
      (Ln = {
        aBZP7_8bB: { isNullable: !0, type: x.String },
        CIfIsZFA4: { isNullable: !0, type: x.String },
        createdAt: { isNullable: !0, type: x.Date },
        dVWiTCDTA: { isNullable: !0, type: x.String },
        E2ZcRbhbq: { isNullable: !0, type: x.Link },
        id: { isNullable: !1, type: x.String },
        KOBw7fI6u: { isNullable: !0, type: x.Number },
        nextItemId: { isNullable: !0, type: x.String },
        ol0IaV4bh: { isNullable: !0, type: x.String },
        previousItemId: { isNullable: !0, type: x.String },
        updatedAt: { isNullable: !0, type: x.Date },
        VcHyNPA7f: { isNullable: !0, type: x.String },
        x6Ab6v_Ki: { isNullable: !0, type: x.String },
        YEXLPq5Qk: { isNullable: !0, type: x.String },
        YkX_Dbaui: { isNullable: !0, type: x.String },
        yzUY2sLwd: { isNullable: !0, type: x.String },
        ZiJNfKaPy: { isNullable: !0, type: x.String },
        ZIY7qlfnG: { isNullable: !0, type: x.String },
      }),
      (Rn = []),
      (zn = (e) => {
        let t = Rn[e];
        if (t) return t().then((e) => e.default);
      }),
      (Bn = Mn({})),
      new E(),
      (Vn = {
        collectionByLocaleId: {
          default: new En({
            chunks: [
              new URL(
                `./VPgvkHydz-chunk-default-0.framercms`,
                `https://framerusercontent.com/modules/SDN1NDzy0ukkFlLIATTm/NSwvMZAdwVKSvo3dWxXN/VPgvkHydz.js`
              ).href.replace(`/modules/`, `/cms/`),
            ],
            id: `b310226b-1412-4dd6-9b46-e10396cff525default`,
            indexes: [],
            resolveRichText: Bn,
            resolveVectorSetItem: zn,
            schema: Ln,
          }),
        },
        displayName: `Plans`,
        id: `b310226b-1412-4dd6-9b46-e10396cff525`,
      }),
      y(Vn, {
        VcHyNPA7f: { defaultValue: ``, title: `Name`, type: x.String },
        aBZP7_8bB: { preventLocalization: !1, title: `Slug`, type: x.String },
        dVWiTCDTA: { defaultValue: ``, title: `Description`, type: x.String },
        CIfIsZFA4: { defaultValue: ``, title: `Price`, type: x.String },
        ZIY7qlfnG: { defaultValue: ``, title: `Period`, type: x.String },
        x6Ab6v_Ki: { defaultValue: ``, title: `Feature 1`, type: x.String },
        YkX_Dbaui: { defaultValue: ``, title: `Feature 2`, type: x.String },
        YEXLPq5Qk: { defaultValue: ``, title: `Feature 3`, type: x.String },
        ol0IaV4bh: { defaultValue: ``, title: `Feature 4`, type: x.String },
        yzUY2sLwd: { defaultValue: ``, title: `Feature 5`, type: x.String },
        ZiJNfKaPy: { defaultValue: ``, title: `Button Label`, type: x.String },
        E2ZcRbhbq: { title: `Button Link`, type: x.Link },
        KOBw7fI6u: { defaultValue: 0, title: `Order`, type: x.Number },
        createdAt: { title: `Created`, type: x.Date },
        updatedAt: { title: `Updated`, type: x.Date },
        previousItemId: {
          dataIdentifier: `local-module:collection/VPgvkHydz:default`,
          title: `Previous`,
          type: x.CollectionReference,
        },
        nextItemId: {
          dataIdentifier: `local-module:collection/VPgvkHydz:default`,
          title: `Next`,
          type: x.CollectionReference,
        },
      }));
  }))();
}
export { I as a, ct as i, Vn as n, Be as o, B as r, Hn as t };
//# sourceMappingURL=VPgvkHydz.DcxkUDc-.mjs.map
