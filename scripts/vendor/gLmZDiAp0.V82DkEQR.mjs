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
  I as d,
  L as f,
  O as p,
  R as ee,
  T as m,
  U as h,
  _t as g,
  k as _,
  o as v,
  ot as te,
  pt as ne,
  u as re,
  vt as ie,
  w as y,
  x as b,
  yt as x,
} from "./framer.BhU-E8p6.mjs";
import { i as ae, o as S, t as C, w } from "./motion.BFcSLcYo.mjs";
import {
  _ as T,
  c as E,
  g as oe,
  h as se,
  l as ce,
  s as le,
  u as ue,
  v as D,
} from "./toplevel-deps.BwIu7PEB.mjs";
import { i as de, n as fe, r as pe, t as me } from "./shared-lib.DdtsyEpJ.mjs";
var O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (l(),
      h(),
      u(),
      (O = `var(--framer-icon-mask)`),
      (k = /*#__PURE__*/ c(function (e, t) {
        return /*#__PURE__*/ s(`svg`, { ...e, ref: t, children: e.children });
      })),
      (A = w.create(k)),
      (j = /*#__PURE__*/ c((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ s(A, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ s(`svg`, { ...a, ref: t, children: i });
      })),
      (M = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0 0.736 L 0 17.259 C 0.005 17.527 0.153 17.772 0.388 17.902 C 0.623 18.031 0.91 18.025 1.139 17.886 L 14.647 9.625 C 14.866 9.492 15 9.254 15 8.997 C 15 8.741 14.866 8.503 14.647 8.37 L 1.139 0.109 C 0.91 -0.03 0.623 -0.036 0.388 0.093 C 0.153 0.222 0.005 0.468 0 0.736 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="17.99464343330372px" id="aA4uwAbk9" transform="translate(6.75 3.003)" width="15.000071766041629px"/><path d="M 0 0.736 L 0 17.259 C 0.005 17.527 0.153 17.772 0.388 17.902 C 0.623 18.031 0.91 18.025 1.139 17.886 L 14.647 9.625 C 14.866 9.492 15 9.254 15 8.997 C 15 8.741 14.866 8.503 14.647 8.37 L 1.139 0.109 C 0.91 -0.03 0.623 -0.036 0.388 0.093 C 0.153 0.222 0.005 0.468 0 0.736 Z" fill="transparent" height="17.99464343330372px" id="dfZTdlcyH" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(6.75 3.003)" width="15.000071766041629px"/></svg>`),
      (N = ({ alpha: e, color: t, height: n, id: r, width: i, width1: a, ...o }) => ({
        ...o,
        ezTt3ayMo: t ?? o.ezTt3ayMo ?? `rgb(0, 0, 0)`,
        lschgej4H: a ?? o.lschgej4H ?? 1.5,
        qxTvv_EBh: e ?? o.qxTvv_EBh,
      })),
      (P = x(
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
            } = N(e),
            d = g(`3492944464`, M);
          return /*#__PURE__*/ s(j, {
            ...u,
            className: p(`framer-Lyd6D`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m6trwb": l, "--21h8s6": o, "--pgex8v": c, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ s(`use`, { href: d }),
          });
        }),
        [
          `.framer-Lyd6D { -webkit-mask: ${O}; aspect-ratio: 1; display: block; mask: ${O}; width: 24px; }`,
        ],
        `framer-Lyd6D`
      )),
      (P.displayName = `Play`),
      m(P, {
        ezTt3ayMo: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: v.Color },
        lschgej4H: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 6,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: v.Number,
        },
        qxTvv_EBh: {
          defaultValue: 0,
          displayStepper: !0,
          hidden: !1,
          max: 1,
          min: 0,
          step: 0.1,
          title: `Alpha`,
          type: v.Number,
        },
      }));
  }))();
}
var I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (l(),
      h(),
      u(),
      (I = `var(--framer-icon-mask)`),
      (L = /*#__PURE__*/ c(function (e, t) {
        return /*#__PURE__*/ s(`svg`, { ...e, ref: t, children: e.children });
      })),
      (R = w.create(L)),
      (z = /*#__PURE__*/ c((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ s(R, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ s(`svg`, { ...a, ref: t, children: i });
      })),
      (B = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 9.749 15.477 L 14.879 18.632 C 15.151 18.797 15.496 18.782 15.753 18.594 C 16.01 18.406 16.128 18.082 16.053 17.772 L 14.658 11.886 L 19.223 7.948 C 19.461 7.739 19.552 7.409 19.455 7.108 C 19.357 6.806 19.09 6.592 18.774 6.563 L 12.783 6.075 L 10.475 0.488 C 10.354 0.193 10.068 0 9.749 0 C 9.431 0 9.144 0.193 9.023 0.488 L 6.715 6.075 L 0.724 6.563 C 0.406 6.59 0.136 6.806 0.038 7.109 C -0.06 7.412 0.034 7.745 0.275 7.953 L 4.84 11.89 L 3.445 17.772 C 3.37 18.082 3.488 18.406 3.745 18.594 C 4.002 18.782 4.347 18.797 4.619 18.632 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="18.746261605760054px" id="t6hF1mhP1" transform="translate(2.251 2.25)" width="19.49332240036336px"/><path d="M 9.749 15.477 L 14.879 18.632 C 15.151 18.797 15.496 18.782 15.753 18.594 C 16.01 18.406 16.128 18.082 16.053 17.772 L 14.658 11.886 L 19.223 7.948 C 19.461 7.739 19.552 7.409 19.455 7.108 C 19.357 6.806 19.09 6.592 18.774 6.563 L 12.783 6.075 L 10.475 0.488 C 10.354 0.193 10.068 0 9.749 0 C 9.431 0 9.144 0.193 9.023 0.488 L 6.715 6.075 L 0.724 6.563 C 0.406 6.59 0.136 6.806 0.038 7.109 C -0.06 7.412 0.034 7.745 0.275 7.953 L 4.84 11.89 L 3.445 17.772 C 3.37 18.082 3.488 18.406 3.745 18.594 C 4.002 18.782 4.347 18.797 4.619 18.632 Z" fill="transparent" height="18.746261605760054px" id="b0GcHZb5O" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(2.251 2.25)" width="19.49332240036336px"/></svg>`),
      (V = ({ alpha: e, color: t, height: n, id: r, width: i, width1: a, ...o }) => ({
        ...o,
        ezTt3ayMo: t ?? o.ezTt3ayMo ?? `rgb(0, 0, 0)`,
        lschgej4H: a ?? o.lschgej4H ?? 1.5,
        qxTvv_EBh: e ?? o.qxTvv_EBh,
      })),
      (H = x(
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
            } = V(e),
            d = g(`2930526878`, B);
          return /*#__PURE__*/ s(z, {
            ...u,
            className: p(`framer-YnhV6`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m6trwb": l, "--21h8s6": o, "--pgex8v": c, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ s(`use`, { href: d }),
          });
        }),
        [
          `.framer-YnhV6 { -webkit-mask: ${I}; aspect-ratio: 1; display: block; mask: ${I}; width: 24px; }`,
        ],
        `framer-YnhV6`
      )),
      (H.displayName = `Star`),
      m(H, {
        ezTt3ayMo: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: v.Color },
        lschgej4H: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 6,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: v.Number,
        },
        qxTvv_EBh: {
          defaultValue: 0,
          displayStepper: !0,
          hidden: !1,
          max: 1,
          min: 0,
          step: 0.1,
          title: `Alpha`,
          type: v.Number,
        },
      }));
  }))();
}
var W, he, G, ge, _e, ve, K;
function ye() {
  return (ye = e(() => {
    (l(),
      h(),
      u(),
      (W = `var(--framer-icon-mask)`),
      (he = /*#__PURE__*/ c(function (e, t) {
        return /*#__PURE__*/ s(`svg`, { ...e, ref: t, children: e.children });
      })),
      (G = w.create(he)),
      (ge = /*#__PURE__*/ c((e, t) => {
        let { animated: n, layoutId: r, children: i, ...a } = e;
        return n
          ? /*#__PURE__*/ s(G, { ...a, layoutId: r, ref: t, children: i })
          : /*#__PURE__*/ s(`svg`, { ...a, ref: t, children: i });
      })),
      (_e = `<svg display="block" role="presentation" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M 0.75 12 C 0.336 12 0 11.664 0 11.25 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 15.75 0 C 16.164 0 16.5 0.336 16.5 0.75 L 16.5 11.25 C 16.5 11.664 16.164 12 15.75 12 Z" fill-opacity="var(--1m6trwb, 0)" fill="var(--21h8s6, rgb(0, 0, 0))" height="12px" id="Dy4BPp211" transform="translate(3.75 8.25)" width="16.5px"/><path d="M 0.75 12 C 0.336 12 0 11.664 0 11.25 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 15.75 0 C 16.164 0 16.5 0.336 16.5 0.75 L 16.5 11.25 C 16.5 11.664 16.164 12 15.75 12 Z" fill="transparent" height="12px" id="i3GcJF_Sc" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(3.75 8.25)" width="16.5px"/><path d="M 0 6.75 L 0 3.75 C 0 1.679 1.679 0 3.75 0 C 5.821 0 7.5 1.679 7.5 3.75 L 7.5 6.75" fill="transparent" height="6.75px" id="jNbZQgaj4" stroke-dasharray="" stroke-linecap="round" stroke-linejoin="round" stroke-width="var(--pgex8v, 1.5)" stroke="var(--21h8s6, rgb(0, 0, 0))" transform="translate(8.25 1.5)" width="7.5px"/></svg>`),
      (ve = ({ alpha: e, color: t, height: n, id: r, width: i, width1: a, ...o }) => ({
        ...o,
        ezTt3ayMo: t ?? o.ezTt3ayMo ?? `rgb(0, 0, 0)`,
        lschgej4H: a ?? o.lschgej4H ?? 1.5,
        qxTvv_EBh: e ?? o.qxTvv_EBh,
      })),
      (K = x(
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
            } = ve(e),
            d = g(`1315369637`, _e);
          return /*#__PURE__*/ s(ge, {
            ...u,
            className: p(`framer-pOS9V`, r),
            layoutId: i,
            ref: t,
            role: `presentation`,
            style: { "--1m6trwb": l, "--21h8s6": o, "--pgex8v": c, ...n },
            viewBox: `0 0 24 24`,
            children: /*#__PURE__*/ s(`use`, { href: d }),
          });
        }),
        [
          `.framer-pOS9V { -webkit-mask: ${W}; aspect-ratio: 1; display: block; mask: ${W}; width: 24px; }`,
        ],
        `framer-pOS9V`
      )),
      (K.displayName = `Lock Simple`),
      m(K, {
        ezTt3ayMo: { defaultValue: `rgb(0, 0, 0)`, hidden: !1, title: `Color`, type: v.Color },
        lschgej4H: {
          defaultValue: 1.5,
          displayStepper: !0,
          hidden: !1,
          max: 6,
          min: 0,
          step: 0.5,
          title: `Width`,
          type: v.Number,
        },
        qxTvv_EBh: {
          defaultValue: 0,
          displayStepper: !0,
          hidden: !1,
          max: 1,
          min: 0,
          step: 0.1,
          title: `Alpha`,
          type: v.Number,
        },
      }));
  }))();
}
var q, J, Y;
function X() {
  return (X = e(() => {
    (h(),
      _.loadFonts([`GF;Bricolage Grotesque-500`, `Inter-Bold`, `Inter-BoldItalic`, `Inter-Italic`]),
      (q = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Bricolage Grotesque`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `Bricolage Grotesque`,
              url: `../../assets/fonts/3y9U6as8bTXq_nANBjzKo3IeZx8z6up5BeSl5jBNz_19PpbpMXuECpwUxJBOm_OJWiaaD30YfKfjZZoLvSniyMg-be7547.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/1K3W8DizY3v4emK8Mb08YHxTbs.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/VgYFWiwsAC5OYxAycRXXvhze58.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `normal`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/GIryZETIX4IFypco5pYZONKhJIo.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/ia3uin3hQWqDrVloC1zEtYHWw.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
              url: `../../assets/fonts/CfMzU8w2e7tHgF4T4rATMPuWosA.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
              url: `../../assets/fonts/867QObYax8ANsfX4TGEVU9YiCM.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+1F00-1FFF`,
              url: `../../assets/fonts/Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0370-03FF`,
              url: `../../assets/fonts/cdAe8hgZ1cMyLu9g005pAW3xMo.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
              url: `../../assets/fonts/DOfvtmE1UplCq161m6Hj8CSQYg.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
              url: `../../assets/fonts/pKRFNWFoZl77qYCAIp84lN1h944.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter`,
              openType: !0,
              source: `framer`,
              style: `italic`,
              uiFamilyName: `Inter`,
              unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
              url: `../../assets/fonts/tKtBcDnBMevsEEJKdNGhhkLzYo.woff2`,
              weight: `400`,
            },
          ],
        },
      ]),
      (J = [
        `.framer-ofjsz .framer-styles-preset-nunwom:not(.rich-text-wrapper), .framer-ofjsz .framer-styles-preset-nunwom.rich-text-wrapper p { --framer-font-family: "Bricolage Grotesque", "Bricolage Grotesque Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 30px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.03em; --framer-line-height: 1.15em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`,
        `@media (max-width: 1199px) and (min-width: 810px) { .framer-ofjsz .framer-styles-preset-nunwom:not(.rich-text-wrapper), .framer-ofjsz .framer-styles-preset-nunwom.rich-text-wrapper p { --framer-font-family: "Bricolage Grotesque", "Bricolage Grotesque Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 26px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.03em; --framer-line-height: 1.15em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-ofjsz .framer-styles-preset-nunwom:not(.rich-text-wrapper), .framer-ofjsz .framer-styles-preset-nunwom.rich-text-wrapper p { --framer-font-family: "Bricolage Grotesque", "Bricolage Grotesque Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 23px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.03em; --framer-line-height: 1.15em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: #666666; --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`,
      ]),
      (Y = `framer-ofjsz`));
  }))();
}
function be(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var xe, Se, Ce, we, Te, Z, Ee, De, Oe, ke, Ae, je, Me, Q;
function $() {
  return ($ = e(() => {
    (l(),
      h(),
      C(),
      u(),
      U(),
      ue(),
      X(),
      D(),
      de(),
      (xe = d(H)),
      (Se = [`nOPvXkWcN`, `lFMmQtJzo`]),
      (Ce = `framer-FTF9Q`),
      (we = { lFMmQtJzo: `framer-v-zywy2z`, nOPvXkWcN: `framer-v-kp079c` }),
      (Te = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (Z = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (Ee = ({ value: e, children: n }) => {
        let r = t(S),
          i = e ?? r.transition,
          o = a(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ s(S.Provider, { value: o, children: n });
      }),
      (De = { Photo: `nOPvXkWcN`, Quote: `lFMmQtJzo` }),
      (Oe = w.create(r)),
      (ke = ({ height: e, id: t, name1: n, photo: r, quote: i, streak: a, width: o, ...s }) => ({
        ...s,
        gUn6AWg_l:
          i ??
          s.gUn6AWg_l ??
          `No account signup, no ads, no telemetry. Just open the app and press play on your music.`,
        Pm8osFvzw: n ?? s.Pm8osFvzw ?? `Meera Nair`,
        r_vNhC_wr: r ?? s.r_vNhC_wr,
        ugbyOnKqW: a ?? s.ugbyOnKqW ?? `Creator · Vortex Apps`,
        variant: De[s.variant] ?? s.variant ?? `nOPvXkWcN`,
      })),
      (Ae = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (je = /*#__PURE__*/ c(function (e, t) {
        let a = i(null),
          c = t ?? a,
          l = n(),
          { activeLocale: u, contentLocale: d, setLocale: f } = ne(),
          m = te(),
          {
            style: h,
            className: g,
            layoutId: _,
            variant: v,
            gUn6AWg_l: y,
            Pm8osFvzw: x,
            ugbyOnKqW: S,
            r_vNhC_wr: C,
            ...T
          } = ke(e),
          {
            baseVariant: E,
            classNames: oe,
            clearLoadingGesture: ce,
            gestureHandlers: ue,
            gestureVariant: D,
            isLoading: de,
            setGestureState: fe,
            setVariant: pe,
            variants: O,
          } = ie({
            cycleOrder: Se,
            defaultVariant: `nOPvXkWcN`,
            ref: c,
            variant: v,
            variantClassNames: we,
          }),
          k = Ae(e, O),
          A = p(Ce, me, Y, se, le),
          j = () => E !== `lFMmQtJzo`;
        return /*#__PURE__*/ s(ae, {
          id: _ ?? l,
          children: /*#__PURE__*/ s(Oe, {
            animate: O,
            initial: !1,
            children: /*#__PURE__*/ s(Ee, {
              value: Te,
              children: /*#__PURE__*/ o(w.div, {
                ...T,
                ...ue,
                className: p(A, `framer-kp079c`, g, oe),
                "data-framer-name": `Photo`,
                layoutDependency: k,
                layoutId: `nOPvXkWcN`,
                ref: c,
                style: {
                  background: `linear-gradient(160deg, var(--token-hrvWDxbJ4) 0%, var(--token-hrvWDxbJ4) 100%)`,
                  backgroundColor: `var(--token-hrvWDxbJ4)`,
                  borderBottomLeftRadius: 30,
                  borderBottomRightRadius: 30,
                  borderTopLeftRadius: 30,
                  borderTopRightRadius: 30,
                  boxShadow: `0px 18px 40px 0px rgba(50,50,50, 0.08)`,
                  ...h,
                },
                variants: {
                  lFMmQtJzo: {
                    background: `linear-gradient(160deg, var(--token-OfQ9EuUVv) 0%, var(--token-OCV_e_Pui) 160%)`,
                    backgroundColor: `rgba(0, 0, 0, 0)`,
                  },
                },
                ...be({ lFMmQtJzo: { "data-framer-name": `Quote` } }, E, D),
                children: [
                  j() &&
                    /*#__PURE__*/ s(re, {
                      background: {
                        alt: ``,
                        fit: `fill`,
                        loading: ee((m?.y || 0) + 12),
                        sizes: `calc(${m?.width || `100vw`} - 24px)`,
                        ...Z(C),
                      },
                      className: `framer-15jm6lu`,
                      "data-framer-name": `Image`,
                      layoutDependency: k,
                      layoutId: `Zp2tXXnsB`,
                      style: {
                        borderBottomLeftRadius: 22,
                        borderBottomRightRadius: 22,
                        borderTopLeftRadius: 22,
                        borderTopRightRadius: 22,
                      },
                    }),
                  /*#__PURE__*/ o(w.div, {
                    className: `framer-oloi5j`,
                    "data-framer-name": `Body`,
                    layoutDependency: k,
                    layoutId: `jbd1GL4yK`,
                    children: [
                      /*#__PURE__*/ o(w.div, {
                        className: `framer-uyszbx`,
                        "data-framer-name": `Stars`,
                        layoutDependency: k,
                        layoutId: `LKpigM4mA`,
                        children: [
                          /*#__PURE__*/ s(H, {
                            animated: !0,
                            className: `framer-n7rmy8`,
                            layoutDependency: k,
                            layoutId: `ZfLZDTfn6`,
                            style: {
                              "--1m6trwb": 1,
                              "--21h8s6": `var(--token-FdqgGdYMV)`,
                              "--pgex8v": 2,
                            },
                          }),
                          /*#__PURE__*/ s(H, {
                            animated: !0,
                            className: `framer-jer8b`,
                            layoutDependency: k,
                            layoutId: `HP2Z1r6Ju`,
                            style: {
                              "--1m6trwb": 1,
                              "--21h8s6": `var(--token-FdqgGdYMV)`,
                              "--pgex8v": 2,
                            },
                          }),
                          /*#__PURE__*/ s(H, {
                            animated: !0,
                            className: `framer-1hkgx2g`,
                            layoutDependency: k,
                            layoutId: `wEZQ9nzI_`,
                            style: {
                              "--1m6trwb": 1,
                              "--21h8s6": `var(--token-FdqgGdYMV)`,
                              "--pgex8v": 2,
                            },
                          }),
                          /*#__PURE__*/ s(H, {
                            animated: !0,
                            className: `framer-u30qxj`,
                            layoutDependency: k,
                            layoutId: `qCuK6hS1T`,
                            style: {
                              "--1m6trwb": 1,
                              "--21h8s6": `var(--token-FdqgGdYMV)`,
                              "--pgex8v": 2,
                            },
                          }),
                          /*#__PURE__*/ s(H, {
                            animated: !0,
                            className: `framer-y5w8x8`,
                            layoutDependency: k,
                            layoutId: `a0_qwJ95x`,
                            style: {
                              "--1m6trwb": 1,
                              "--21h8s6": `var(--token-FdqgGdYMV)`,
                              "--pgex8v": 2,
                            },
                          }),
                        ],
                      }),
                      /*#__PURE__*/ s(b, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ s(r, {
                          children: /*#__PURE__*/ s(w.p, {
                            className: `framer-styles-preset-1bajzxb`,
                            "data-styles-preset": `XTHm5YHg1`,
                            dir: `auto`,
                            style: {
                              "--framer-text-color": `var(--extracted-r6o4lv, var(--token-nxnU_Afz2))`,
                            },
                            children: /*#__PURE__*/ s(w.span, {
                              style: {
                                "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-nxnU_Afz2))`,
                              },
                              children: `No account signup, no ads, no telemetry. Just open the app and press play on your music.`,
                            }),
                          }),
                        }),
                        className: `framer-1j2nrcg`,
                        "data-framer-name": `Quote`,
                        fonts: [`Inter`],
                        layoutDependency: k,
                        layoutId: `rDArMsyzl`,
                        style: {
                          "--extracted-1w3ko1f": `var(--token-nxnU_Afz2)`,
                          "--extracted-r6o4lv": `var(--token-nxnU_Afz2)`,
                        },
                        text: y,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...be(
                          {
                            lFMmQtJzo: {
                              children: /*#__PURE__*/ s(r, {
                                children: /*#__PURE__*/ s(w.p, {
                                  className: `framer-styles-preset-nunwom`,
                                  "data-styles-preset": `KV6oBjRyW`,
                                  dir: `auto`,
                                  style: {
                                    "--framer-text-color": `var(--extracted-r6o4lv, var(--token-nxnU_Afz2))`,
                                  },
                                  children: /*#__PURE__*/ s(w.span, {
                                    style: {
                                      "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-nxnU_Afz2))`,
                                    },
                                    children: `No account signup, no ads, no telemetry. Just open the app and press play on your music.`,
                                  }),
                                }),
                              }),
                            },
                          },
                          E,
                          D
                        ),
                      }),
                      /*#__PURE__*/ o(w.div, {
                        className: `framer-1b1sgum`,
                        "data-framer-name": `Who`,
                        layoutDependency: k,
                        layoutId: `WOeb_087p`,
                        children: [
                          /*#__PURE__*/ s(b, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ s(r, {
                              children: /*#__PURE__*/ s(w.p, {
                                className: `framer-styles-preset-13f6dqg`,
                                "data-styles-preset": `Nx8p1IkMh`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-nxnU_Afz2))`,
                                },
                                children: /*#__PURE__*/ s(w.span, {
                                  style: {
                                    "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-nxnU_Afz2))`,
                                  },
                                  children: `Meera Nair`,
                                }),
                              }),
                            }),
                            className: `framer-1wqj9bj`,
                            "data-framer-name": `Name`,
                            fonts: [`Inter`],
                            layoutDependency: k,
                            layoutId: `f2gCLZuFJ`,
                            style: {
                              "--extracted-1w3ko1f": `var(--token-nxnU_Afz2)`,
                              "--extracted-r6o4lv": `var(--token-nxnU_Afz2)`,
                            },
                            text: x,
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ s(b, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ s(r, {
                              children: /*#__PURE__*/ s(w.p, {
                                className: `framer-styles-preset-1xxra60`,
                                "data-styles-preset": `hzKy6d7xu`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-color": `var(--extracted-r6o4lv, var(--token-gTJpsLRmw))`,
                                },
                                children: /*#__PURE__*/ s(w.span, {
                                  style: {
                                    "--framer-text-color": `var(--extracted-1w3ko1f, var(--token-gTJpsLRmw))`,
                                  },
                                  children: `Creator · Vortex Apps`,
                                }),
                              }),
                            }),
                            className: `framer-1mbqbua`,
                            "data-framer-name": `Streak`,
                            fonts: [`Inter`],
                            layoutDependency: k,
                            layoutId: `wRhpqreh_`,
                            style: {
                              "--extracted-1w3ko1f": `var(--token-gTJpsLRmw)`,
                              "--extracted-r6o4lv": `var(--token-gTJpsLRmw)`,
                            },
                            text: S,
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            }),
          }),
        });
      })),
      (Me = [
        `.framer-FTF9Q.framer-p369z0, .framer-FTF9Q .framer-p369z0 { display: block; }`,
        `.framer-FTF9Q.framer-kp079c { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 12px; position: relative; width: 320px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-FTF9Q .framer-15jm6lu { flex: none; height: 210px; position: relative; width: 100%; }`,
        `.framer-FTF9Q .framer-oloi5j { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 18px; height: min-content; justify-content: flex-start; padding: 22px 14px 14px 14px; position: relative; width: 100%; }`,
        `.framer-FTF9Q .framer-uyszbx { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 2px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-FTF9Q .framer-n7rmy8, .framer-FTF9Q .framer-jer8b, .framer-FTF9Q .framer-1hkgx2g, .framer-FTF9Q .framer-u30qxj, .framer-FTF9Q .framer-y5w8x8 { flex: none; height: auto; position: relative; width: 16px; }`,
        `.framer-FTF9Q .framer-1j2nrcg { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-FTF9Q .framer-1b1sgum { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 2px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-FTF9Q .framer-1wqj9bj, .framer-FTF9Q .framer-1mbqbua { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-FTF9Q.framer-v-zywy2z.framer-kp079c { padding: 16px; }`,
        `.framer-FTF9Q.framer-v-zywy2z .framer-oloi5j { gap: 26px; padding: 20px 16px 16px 16px; }`,
        ...fe,
        ...J,
        ...oe,
        ...E,
      ]),
      (Q = x(je, Me, `framer-FTF9Q`)),
      (Q.displayName = `Review Card`),
      (Q.defaultProps = { height: 200, width: 200 }),
      m(Q, {
        variant: {
          options: [`nOPvXkWcN`, `lFMmQtJzo`],
          optionTitles: [`Photo`, `Quote`],
          title: `Variant`,
          type: v.Enum,
        },
        gUn6AWg_l: {
          defaultValue: `No account signup, no ads, no telemetry. Just open the app and press play on your music.`,
          title: `Quote`,
          type: v.String,
        },
        ongUn6AWg_lChange: { changes: `gUn6AWg_l`, type: v.ChangeHandler },
        Pm8osFvzw: { defaultValue: `Meera Nair`, title: `Name`, type: v.String },
        onPm8osFvzwChange: { changes: `Pm8osFvzw`, type: v.ChangeHandler },
        ugbyOnKqW: { defaultValue: `Creator · Vortex Apps`, title: `Streak`, type: v.String },
        onugbyOnKqWChange: { changes: `ugbyOnKqW`, type: v.ChangeHandler },
        r_vNhC_wr: { title: `Photo`, type: v.ResponsiveImage },
      }),
      y(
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
          ...xe,
          ...f(pe),
          ...f(q),
          ...f(T),
          ...f(ce),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
export {
  q as a,
  ye as c,
  P as d,
  F as f,
  J as i,
  H as l,
  $ as n,
  X as o,
  Y as r,
  K as s,
  Q as t,
  U as u,
};
//# sourceMappingURL=gLmZDiAp0.V82DkEQR.mjs.map
