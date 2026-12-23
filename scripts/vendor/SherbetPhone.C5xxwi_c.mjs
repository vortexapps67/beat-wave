import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import { _ as t, l as n, o as r, s as i, w as a, y as o } from "./react.ClY5B17n.mjs";
import { T as s, U as c, dt as l, o as u } from "./framer.BhU-E8p6.mjs";
function d(e, t) {
  return e.length
    ? {
        backgroundImage: `url("${e[((t % e.length) + e.length) % e.length]}")`,
        backgroundSize: `cover`,
        backgroundPosition: `center`,
      }
    : { background: C[t % C.length] };
}
function f({ color: e }) {
  return /*#__PURE__*/ n(`div`, {
    style: {
      position: `absolute`,
      left: 0,
      right: 0,
      top: 0,
      height: S(54),
      display: `flex`,
      alignItems: `center`,
      justifyContent: `space-between`,
      padding: `0 ${S(32)} 0 ${S(36)}`,
      boxSizing: `border-box`,
      color: e,
      zIndex: 5,
      pointerEvents: `none`,
    },
    children: [
      /*#__PURE__*/ r(`span`, {
        style: {
          fontFamily: `Inter, system-ui, sans-serif`,
          fontWeight: 600,
          fontSize: S(16),
          letterSpacing: `-0.01em`,
        },
        children: `9:41`,
      }),
      /*#__PURE__*/ n(`div`, {
        style: { display: `flex`, alignItems: `center`, gap: S(6) },
        children: [
          /*#__PURE__*/ n(`svg`, {
            viewBox: `0 0 18 12`,
            style: { width: S(18), height: S(12) },
            fill: e,
            children: [
              /*#__PURE__*/ r(`rect`, { x: `0`, y: `8`, width: `3`, height: `4`, rx: `1` }),
              /*#__PURE__*/ r(`rect`, { x: `5`, y: `5.5`, width: `3`, height: `6.5`, rx: `1` }),
              /*#__PURE__*/ r(`rect`, { x: `10`, y: `3`, width: `3`, height: `9`, rx: `1` }),
              /*#__PURE__*/ r(`rect`, { x: `15`, y: `0`, width: `3`, height: `12`, rx: `1` }),
            ],
          }),
          /*#__PURE__*/ r(`svg`, {
            viewBox: `0 0 16 12`,
            style: { width: S(16), height: S(12) },
            fill: e,
            children: /*#__PURE__*/ r(`path`, {
              d: `M8 2.3c2.3 0 4.4.9 6 2.4l1.3-1.4A10.6 10.6 0 0 0 8 .4 10.6 10.6 0 0 0 .7 3.3L2 4.7a8.7 8.7 0 0 1 6-2.4zm0 3.9c1.3 0 2.5.5 3.4 1.3l1.3-1.4A6.8 6.8 0 0 0 8 4.3a6.8 6.8 0 0 0-4.7 1.8l1.3 1.4A5 5 0 0 1 8 6.2zm0 3.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2z`,
            }),
          }),
          /*#__PURE__*/ r(`div`, {
            style: {
              width: S(26),
              height: S(12.5),
              borderRadius: S(4),
              border: `${S(1.2)} solid ${e}`,
              opacity: 0.9,
              padding: S(1.6),
              boxSizing: `border-box`,
            },
            children: /*#__PURE__*/ r(`div`, {
              style: { width: `78%`, height: `100%`, borderRadius: S(2), background: e },
            }),
          }),
        ],
      }),
    ],
  });
}
function p({ t: e, active: t = 0 }) {
  let n = [w.home, w.orbit, null, w.people, w.heart];
  return /*#__PURE__*/ r(`div`, {
    style: {
      position: `absolute`,
      left: S(22),
      right: S(22),
      bottom: S(30),
      height: S(70),
      borderRadius: S(35),
      background: `rgba(255,255,255,0.86)`,
      backdropFilter: `blur(14px)`,
      WebkitBackdropFilter: `blur(14px)`,
      boxShadow: `0 ${S(10)} ${S(30)} rgba(30,30,30,0.14)`,
      display: `flex`,
      alignItems: `center`,
      justifyContent: `space-around`,
      padding: `0 ${S(10)}`,
      boxSizing: `border-box`,
    },
    children: n.map((n, i) =>
      n
        ? /*#__PURE__*/ r(
            `div`,
            {
              style: { width: S(24), height: S(24), opacity: i === t ? 1 : 0.38 },
              children: n(e.ink),
            },
            i
          )
        : /*#__PURE__*/ r(
            `div`,
            {
              style: {
                width: S(54),
                height: S(54),
                borderRadius: `50%`,
                background: e.accent,
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
                boxShadow: `0 ${S(8)} ${S(20)} rgba(113,113,113,0.4)`,
              },
              children: /*#__PURE__*/ r(`div`, {
                style: { width: S(24), height: S(24) },
                children: w.plus(e.accentInk),
              }),
            },
            i
          )
    ),
  });
}
function m({ t: e, list: t, title: i, sub: a }) {
  return /*#__PURE__*/ n(`div`, {
    style: { position: `absolute`, inset: 0, background: e.screen },
    children: [
      /*#__PURE__*/ r(f, { color: e.ink }),
      /*#__PURE__*/ n(`div`, {
        style: {
          position: `absolute`,
          top: S(66),
          left: S(22),
          right: S(22),
          display: `flex`,
          alignItems: `flex-end`,
          justifyContent: `space-between`,
        },
        children: [
          /*#__PURE__*/ n(`div`, {
            children: [
              /*#__PURE__*/ r(`div`, {
                style: {
                  ...e.display,
                  fontSize: S(34),
                  lineHeight: 1,
                  letterSpacing: `-0.035em`,
                  color: e.ink,
                },
                children: i,
              }),
              /*#__PURE__*/ r(`div`, {
                style: { ...e.body, fontSize: S(14), marginTop: S(8), color: e.muted },
                children: a,
              }),
            ],
          }),
          /*#__PURE__*/ r(`div`, {
            style: {
              width: S(44),
              height: S(44),
              borderRadius: `50%`,
              ...d(t, 7),
              border: `${S(2.5)} solid #fff`,
              boxShadow: `0 ${S(4)} ${S(12)} rgba(0,0,0,0.12)`,
            },
          }),
        ],
      }),
      /*#__PURE__*/ n(`div`, {
        style: {
          position: `absolute`,
          top: S(150),
          left: S(22),
          right: S(22),
          height: S(250),
          borderRadius: S(30),
          overflow: `hidden`,
          ...d(t, 0),
          boxShadow: `0 ${S(14)} ${S(30)} rgba(42,42,42,0.18)`,
        },
        children: [
          /*#__PURE__*/ r(`div`, {
            style: {
              position: `absolute`,
              inset: 0,
              background: `linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(10,10,10,0.62) 100%)`,
            },
          }),
          /*#__PURE__*/ n(`div`, {
            style: {
              position: `absolute`,
              left: S(20),
              bottom: S(18),
              right: S(20),
              color: `#fff`,
            },
            children: [
              /*#__PURE__*/ r(`div`, {
                style: {
                  ...e.display,
                  fontSize: S(22),
                  letterSpacing: `-0.02em`,
                  lineHeight: 1.05,
                },
                children: `Dracula`,
              }),
              /*#__PURE__*/ r(`div`, {
                style: { ...e.body, fontSize: S(13), opacity: 0.82, marginTop: S(4) },
                children: `Tame Impala · 3:42`,
              }),
            ],
          }),
          /*#__PURE__*/ r(`div`, {
            style: {
              position: `absolute`,
              right: S(16),
              top: S(16),
              width: S(38),
              height: S(38),
              borderRadius: `50%`,
              background: `rgba(255,255,255,0.28)`,
              backdropFilter: `blur(10px)`,
              WebkitBackdropFilter: `blur(10px)`,
              display: `flex`,
              alignItems: `center`,
              justifyContent: `center`,
            },
            children: /*#__PURE__*/ r(`div`, {
              style: { width: S(18), height: S(18) },
              children: w.heart(`#fff`),
            }),
          }),
        ],
      }),
      /*#__PURE__*/ r(`div`, {
        style: {
          position: `absolute`,
          top: S(420),
          left: S(22),
          right: S(22),
          display: `grid`,
          gridTemplateColumns: `repeat(3,1fr)`,
          gap: S(10),
        },
        children: [1, 2, 3, 4, 5, 6].map((e) =>
          /*#__PURE__*/ r(
            `div`,
            { style: { aspectRatio: `1`, borderRadius: S(20), ...d(t, e) } },
            e
          )
        ),
      }),
      /*#__PURE__*/ r(p, { t: e, active: 0 }),
    ],
  });
}
function h({ t: e, list: t }) {
  return /*#__PURE__*/ n(`div`, {
    style: { position: `absolute`, inset: 0, background: `#000` },
    children: [
      /*#__PURE__*/ r(`div`, {
        style: { position: `absolute`, left: 0, right: 0, top: S(100), height: S(560), ...d(t, 2) },
      }),
      /*#__PURE__*/ r(f, { color: `#fff` }),
      /*#__PURE__*/ r(`div`, {
        style: {
          position: `absolute`,
          top: S(56),
          left: S(22),
          right: S(22),
          display: `flex`,
          justifyContent: `space-between`,
        },
        children: [w.close, w.flash].map((e, t) =>
          /*#__PURE__*/ r(
            `div`,
            {
              style: {
                width: S(36),
                height: S(36),
                borderRadius: `50%`,
                background: `rgba(255,255,255,0.16)`,
                display: `flex`,
                alignItems: `center`,
                justifyContent: `center`,
              },
              children: /*#__PURE__*/ r(`div`, {
                style: { width: S(17), height: S(17) },
                children: e(`#fff`),
              }),
            },
            t
          )
        ),
      }),
      /*#__PURE__*/ r(`div`, {
        style: {
          position: `absolute`,
          left: `50%`,
          top: S(560),
          transform: `translateX(-50%)`,
          padding: `${S(10)} ${S(18)}`,
          borderRadius: S(30),
          background: `rgba(255,255,255,0.92)`,
          ...e.body,
          fontWeight: 600,
          fontSize: S(14),
          color: e.ink,
          whiteSpace: `nowrap`,
          boxShadow: `0 ${S(8)} ${S(20)} rgba(0,0,0,0.2)`,
        },
        children: `Listen together?`,
      }),
      /*#__PURE__*/ n(`div`, {
        style: {
          position: `absolute`,
          left: 0,
          right: 0,
          bottom: S(54),
          display: `flex`,
          alignItems: `center`,
          justifyContent: `space-between`,
          padding: `0 ${S(44)}`,
        },
        children: [
          /*#__PURE__*/ r(`div`, {
            style: {
              width: S(46),
              height: S(46),
              borderRadius: S(12),
              ...d(t, 5),
              border: `${S(2)} solid #fff`,
            },
          }),
          /*#__PURE__*/ r(`div`, {
            style: {
              width: S(82),
              height: S(82),
              borderRadius: `50%`,
              border: `${S(4)} solid #fff`,
              display: `flex`,
              alignItems: `center`,
              justifyContent: `center`,
            },
            children: /*#__PURE__*/ r(`div`, {
              style: { width: S(64), height: S(64), borderRadius: `50%`, background: e.accent },
            }),
          }),
          /*#__PURE__*/ r(`div`, {
            style: {
              width: S(46),
              height: S(46),
              borderRadius: `50%`,
              background: `rgba(255,255,255,0.16)`,
              display: `flex`,
              alignItems: `center`,
              justifyContent: `center`,
            },
            children: /*#__PURE__*/ r(`div`, {
              style: { width: S(20), height: S(20) },
              children: w.flip(`#fff`),
            }),
          }),
        ],
      }),
    ],
  });
}
function g({ t: e, list: t, title: i, sub: a, spin: o }) {
  let s = [];
  for (let e = 0; e < 26; e++) {
    let t = 1 - (e / 25) * 2,
      n = Math.sqrt(1 - t * t),
      r = e * 2.39996 + o;
    s.push({ x: Math.cos(r) * n, y: t, z: Math.sin(r) * n });
  }
  return /*#__PURE__*/ n(`div`, {
    style: {
      position: `absolute`,
      inset: 0,
      background: `radial-gradient(120% 70% at 50% 42%, #2a2a2a 0%, #141414 55%, #0a0a0a 100%)`,
    },
    children: [
      /*#__PURE__*/ r(f, { color: `#fff` }),
      /*#__PURE__*/ n(`div`, {
        style: { position: `absolute`, top: S(70), left: S(22), right: S(22), color: `#f2f2f2` },
        children: [
          /*#__PURE__*/ r(`div`, {
            style: { ...e.display, fontSize: S(34), letterSpacing: `-0.035em`, lineHeight: 1 },
            children: i,
          }),
          /*#__PURE__*/ r(`div`, {
            style: { ...e.body, fontSize: S(14), opacity: 0.6, marginTop: S(8) },
            children: a,
          }),
        ],
      }),
      /*#__PURE__*/ n(`div`, {
        style: { position: `absolute`, left: `50%`, top: S(420), width: 0, height: 0 },
        children: [
          /*#__PURE__*/ r(`div`, {
            style: {
              position: `absolute`,
              left: S(-90),
              top: S(-90),
              width: S(180),
              height: S(180),
              borderRadius: `50%`,
              background: `radial-gradient(circle, rgba(216,216,216,0.95) 0%, rgba(161,161,161,0.55) 35%, rgba(113,113,113,0) 70%)`,
              filter: `blur(${S(6)})`,
            },
          }),
          s
            .map((e, t) => ({ ...e, i: t }))
            .sort((e, t) => e.z - t.z)
            .map((e) => {
              let n = 44 * (0.55 + (e.z + 1) * 0.28);
              return /*#__PURE__*/ r(
                `div`,
                {
                  style: {
                    position: `absolute`,
                    left: S(e.x * 118 - n / 2),
                    top: S(e.y * 118 - n / 2),
                    width: S(n),
                    height: S(n),
                    borderRadius: S(n * 0.3),
                    ...d(t, e.i),
                    opacity: 0.35 + (e.z + 1) * 0.33,
                    boxShadow: `inset 0 0 0 ${S(1.5)} rgba(255,255,255,0.35)`,
                  },
                },
                e.i
              );
            }),
        ],
      }),
      /*#__PURE__*/ r(`div`, {
        style: {
          position: `absolute`,
          left: S(22),
          right: S(22),
          bottom: S(118),
          display: `flex`,
          gap: S(10),
        },
        children: [
          [`16-bit`, `FLAC`],
          [`0`, `trackers`],
          [`9`, `open`],
        ].map(([t, i], a) =>
          /*#__PURE__*/ n(
            `div`,
            {
              style: {
                flex: 1,
                padding: `${S(14)} ${S(12)}`,
                borderRadius: S(20),
                background: `rgba(248,248,248,0.08)`,
                border: `${S(1)} solid rgba(248,248,248,0.12)`,
                color: `#f2f2f2`,
              },
              children: [
                /*#__PURE__*/ r(`div`, {
                  style: { ...e.display, fontSize: S(24), letterSpacing: `-0.03em`, lineHeight: 1 },
                  children: t,
                }),
                /*#__PURE__*/ r(`div`, {
                  style: { ...e.body, fontSize: S(12), opacity: 0.6, marginTop: S(4) },
                  children: i,
                }),
              ],
            },
            a
          )
        ),
      }),
      /*#__PURE__*/ r(`div`, {
        style: {
          position: `absolute`,
          left: `50%`,
          bottom: S(30),
          transform: `translateX(-50%)`,
          width: S(134),
          height: S(5),
          borderRadius: S(3),
          background: `rgba(255,255,255,0.5)`,
        },
      }),
    ],
  });
}
function _({ t: e, list: t, title: i, progress: a }) {
  let o = Math.min(4, Math.floor(a * 5));
  return /*#__PURE__*/ n(`div`, {
    style: { position: `absolute`, inset: 0, background: `#000`, overflow: `hidden` },
    children: [
      /*#__PURE__*/ r(`div`, {
        style: {
          position: `absolute`,
          inset: 0,
          ...d(t, 3 + o),
          transform: `scale(${1.04 + (a * 5 - o) * 0.05})`,
          transformOrigin: `50% 40%`,
        },
      }),
      /*#__PURE__*/ r(`div`, {
        style: {
          position: `absolute`,
          inset: 0,
          background: `linear-gradient(180deg,rgba(0,0,0,0.35) 0%,rgba(0,0,0,0) 22%,rgba(0,0,0,0) 50%,rgba(10,10,10,0.78) 100%)`,
        },
      }),
      /*#__PURE__*/ r(f, { color: `#fff` }),
      /*#__PURE__*/ r(`div`, {
        style: {
          position: `absolute`,
          top: S(58),
          left: S(18),
          right: S(18),
          display: `flex`,
          gap: S(5),
        },
        children: Array.from({ length: 5 }).map((e, t) =>
          /*#__PURE__*/ r(
            `div`,
            {
              style: {
                flex: 1,
                height: S(3.5),
                borderRadius: S(2),
                background: `rgba(255,255,255,0.35)`,
                overflow: `hidden`,
              },
              children: /*#__PURE__*/ r(`div`, {
                style: {
                  height: `100%`,
                  background: `#fff`,
                  width: t < o ? `100%` : t === o ? `${(a * 5 - o) * 100}%` : `0%`,
                },
              }),
            },
            t
          )
        ),
      }),
      /*#__PURE__*/ n(`div`, {
        style: { position: `absolute`, left: S(24), right: S(24), bottom: S(64), color: `#fff` },
        children: [
          /*#__PURE__*/ r(`div`, {
            style: { ...e.display, fontSize: S(40), letterSpacing: `-0.04em`, lineHeight: 0.98 },
            children: i,
          }),
          /*#__PURE__*/ n(`div`, {
            style: { display: `flex`, alignItems: `center`, gap: S(10), marginTop: S(18) },
            children: [
              /*#__PURE__*/ r(`div`, {
                style: {
                  width: S(34),
                  height: S(34),
                  borderRadius: S(9),
                  background: e.lime,
                  display: `flex`,
                  alignItems: `center`,
                  justifyContent: `center`,
                },
                children: /*#__PURE__*/ r(`div`, {
                  style: { width: S(16), height: S(16) },
                  children: w.note(`#141400`),
                }),
              }),
              /*#__PURE__*/ r(`div`, {
                style: { ...e.body, fontSize: S(14), opacity: 0.9 },
                children: `Synced lyrics · 0:30`,
              }),
              /*#__PURE__*/ r(`div`, {
                style: {
                  marginLeft: `auto`,
                  width: S(44),
                  height: S(44),
                  borderRadius: `50%`,
                  background: `#fff`,
                  display: `flex`,
                  alignItems: `center`,
                  justifyContent: `center`,
                },
                children: /*#__PURE__*/ r(`div`, {
                  style: { width: S(18), height: S(18) },
                  children: w.share(e.ink),
                }),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function v({ t: e, list: t, title: i }) {
  let a = [
      [`Lisbon crew`, `6 people · 84 moments`, 0],
      [`Sunday family`, `4 people · 152 moments`, 3],
      [`Pool club`, `3 people · 39 moments`, 6],
    ],
    o = [`#FF8A1F`, `#b0b0b0`, `#FF6FA8`, `#FFC400`];
  return /*#__PURE__*/ n(`div`, {
    style: { position: `absolute`, inset: 0, background: e.screen },
    children: [
      /*#__PURE__*/ r(f, { color: e.ink }),
      /*#__PURE__*/ r(`div`, {
        style: { position: `absolute`, top: S(66), left: S(22), right: S(22) },
        children: /*#__PURE__*/ r(`div`, {
          style: {
            ...e.display,
            fontSize: S(34),
            letterSpacing: `-0.035em`,
            lineHeight: 1,
            color: e.ink,
          },
          children: i,
        }),
      }),
      /*#__PURE__*/ r(`div`, {
        style: {
          position: `absolute`,
          top: S(130),
          left: S(22),
          right: S(22),
          display: `flex`,
          flexDirection: `column`,
          gap: S(14),
        },
        children: a.map(([i, a, s], c) =>
          /*#__PURE__*/ n(
            `div`,
            {
              style: {
                borderRadius: S(26),
                background: `#fff`,
                padding: S(12),
                boxShadow: `0 ${S(8)} ${S(24)} rgba(42,42,42,0.08)`,
              },
              children: [
                /*#__PURE__*/ n(`div`, {
                  style: {
                    display: `grid`,
                    gridTemplateColumns: `2fr 1fr`,
                    gap: S(6),
                    height: S(120),
                  },
                  children: [
                    /*#__PURE__*/ r(`div`, { style: { borderRadius: S(16), ...d(t, s) } }),
                    /*#__PURE__*/ n(`div`, {
                      style: { display: `grid`, gridTemplateRows: `1fr 1fr`, gap: S(6) },
                      children: [
                        /*#__PURE__*/ r(`div`, { style: { borderRadius: S(14), ...d(t, s + 1) } }),
                        /*#__PURE__*/ r(`div`, { style: { borderRadius: S(14), ...d(t, s + 2) } }),
                      ],
                    }),
                  ],
                }),
                /*#__PURE__*/ n(`div`, {
                  style: {
                    display: `flex`,
                    alignItems: `center`,
                    justifyContent: `space-between`,
                    padding: `${S(12)} ${S(4)} ${S(2)}`,
                  },
                  children: [
                    /*#__PURE__*/ n(`div`, {
                      children: [
                        /*#__PURE__*/ r(`div`, {
                          style: {
                            ...e.display,
                            fontSize: S(17),
                            letterSpacing: `-0.02em`,
                            color: e.ink,
                          },
                          children: i,
                        }),
                        /*#__PURE__*/ r(`div`, {
                          style: { ...e.body, fontSize: S(12), color: e.muted, marginTop: S(2) },
                          children: a,
                        }),
                      ],
                    }),
                    /*#__PURE__*/ r(`div`, {
                      style: { display: `flex` },
                      children: o.map((e, t) =>
                        /*#__PURE__*/ r(
                          `div`,
                          {
                            style: {
                              width: S(26),
                              height: S(26),
                              borderRadius: `50%`,
                              background: e,
                              border: `${S(2.5)} solid #fff`,
                              marginLeft: t ? S(-9) : 0,
                            },
                          },
                          t
                        )
                      ),
                    }),
                  ],
                }),
              ],
            },
            c
          )
        ),
      }),
      /*#__PURE__*/ r(p, { t: e, active: 3 }),
    ],
  });
}
function y({
  width: e,
  screen: t,
  images: i,
  screenshot: a,
  title: o,
  sub: s,
  t: c,
  clock: l,
  shadow: u = !0,
}) {
  let d = (i || []).map(x).filter(Boolean),
    f = x(a),
    p;
  return (
    (p =
      t === `custom`
        ? f
          ? /*#__PURE__*/ r(`img`, {
              src: f,
              alt: ``,
              style: {
                position: `absolute`,
                inset: 0,
                width: `100%`,
                height: `100%`,
                objectFit: `cover`,
              },
            })
          : /*#__PURE__*/ r(m, { t: c, list: d, title: o, sub: s })
        : t === `capture`
          ? /*#__PURE__*/ r(h, { t: c, list: d })
          : t === `sphere`
            ? /*#__PURE__*/ r(g, { t: c, list: d, title: o, sub: s, spin: l * 0.35 })
            : t === `recap`
              ? /*#__PURE__*/ r(_, { t: c, list: d, title: o, progress: (l / 14) % 1 })
              : t === `shared`
                ? /*#__PURE__*/ r(v, { t: c, list: d, title: o })
                : /*#__PURE__*/ r(m, { t: c, list: d, title: o, sub: s })),
    /*#__PURE__*/ r(`div`, {
      style: {
        width: e,
        aspectRatio: `390 / 844`,
        position: `relative`,
        containerType: `inline-size`,
      },
      children: /*#__PURE__*/ n(`div`, {
        style: { position: `absolute`, inset: 0, "--u": `calc(100cqw / 390)` },
        children: [
          /*#__PURE__*/ r(`div`, {
            style: {
              position: `absolute`,
              left: S(-3),
              top: S(170),
              width: S(4),
              height: S(34),
              borderRadius: S(2),
              background: c.frame,
            },
          }),
          /*#__PURE__*/ r(`div`, {
            style: {
              position: `absolute`,
              left: S(-3),
              top: S(222),
              width: S(4),
              height: S(62),
              borderRadius: S(2),
              background: c.frame,
            },
          }),
          /*#__PURE__*/ r(`div`, {
            style: {
              position: `absolute`,
              left: S(-3),
              top: S(296),
              width: S(4),
              height: S(62),
              borderRadius: S(2),
              background: c.frame,
            },
          }),
          /*#__PURE__*/ r(`div`, {
            style: {
              position: `absolute`,
              right: S(-3),
              top: S(250),
              width: S(4),
              height: S(96),
              borderRadius: S(2),
              background: c.frame,
            },
          }),
          /*#__PURE__*/ r(`div`, {
            style: {
              position: `absolute`,
              inset: 0,
              borderRadius: S(64),
              background: c.frame,
              boxShadow: [
                `inset 0 0 0 ${S(1.5)} rgba(255,255,255,0.22)`,
                `inset 0 0 0 ${S(4)} rgba(0,0,0,0.6)`,
                u ? `0 ${S(50)} ${S(90)} rgba(0,0,0,0.5)` : ``,
                u ? `0 ${S(12)} ${S(28)} rgba(0,0,0,0.35)` : ``,
              ]
                .filter(Boolean)
                .join(`,`),
            },
          }),
          /*#__PURE__*/ n(`div`, {
            style: {
              position: `absolute`,
              inset: S(11),
              borderRadius: S(53),
              overflow: `hidden`,
              background: c.screen,
              transform: `translateZ(0)`,
            },
            children: [
              p,
              /*#__PURE__*/ r(`div`, {
                style: {
                  position: `absolute`,
                  left: `50%`,
                  top: S(11),
                  transform: `translateX(-50%)`,
                  width: S(118),
                  height: S(34),
                  borderRadius: S(20),
                  background: `#000`,
                  zIndex: 6,
                },
              }),
              /*#__PURE__*/ r(`div`, {
                style: {
                  position: `absolute`,
                  inset: 0,
                  background: `linear-gradient(115deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 28%, rgba(255,255,255,0) 100%)`,
                  pointerEvents: `none`,
                  zIndex: 7,
                },
              }),
            ],
          }),
        ],
      }),
    })
  );
}
function b(e) {
  let {
      screen: n = `grid`,
      screenshot: i,
      images: a = [],
      title: s = `Your library`,
      subtitle: c = `235+ downloads`,
      animate: u = !0,
      shadow: d = !0,
      frameColor: f = `#17100C`,
      screenColor: p = `#f2f2f2`,
      inkColor: m = `#121212`,
      accent: h = `#FF6A1F`,
      lime: g = `#b0b0b0`,
      displayFont: _,
      bodyFont: v,
      style: b,
    } = e,
    x = l(),
    [S, C] = t(2.2),
    w = u && !x && (n === `sphere` || n === `recap`);
  o(() => {
    if (!w) return;
    let e = 0,
      t = performance.now(),
      n = 2.2,
      r = (i) => {
        ((n += Math.min(0.05, (i - t) / 1e3)), (t = i), C(n), (e = requestAnimationFrame(r)));
      };
    return ((e = requestAnimationFrame(r)), () => cancelAnimationFrame(e));
  }, [w]);
  let T = {
    frame: f,
    screen: p,
    ink: m,
    muted: `rgba(17,17,17,0.5)`,
    accent: h,
    accentInk: `#fff`,
    lime: g,
    display: {
      fontFamily: `'Bricolage Grotesque', Inter, sans-serif`,
      fontWeight: 700,
      ...(_ || {}),
    },
    body: { fontFamily: `Inter, system-ui, sans-serif`, fontWeight: 400, ...(v || {}) },
  };
  return /*#__PURE__*/ r(`div`, {
    style: {
      ...b,
      position: `relative`,
      width: `100%`,
      height: `100%`,
      containerType: `size`,
      display: `flex`,
      alignItems: `center`,
      justifyContent: `center`,
    },
    children: /*#__PURE__*/ r(y, {
      width: `min(100cqw, calc(100cqh * 390 / 844))`,
      screen: n,
      images: a,
      screenshot: i,
      title: s,
      sub: c,
      t: T,
      clock: S,
      shadow: d,
    }),
  });
}
var x, S, C, w;
function T() {
  return (T = e(() => {
    (i(),
      a(),
      c(),
      (x = (e) => (typeof e == `string` ? e : e?.src || ``)),
      (S = (e) => `calc(var(--u) * ${e})`),
      (C = [
        `linear-gradient(135deg,#FFB36B,#E8480C)`,
        `linear-gradient(135deg,#FFF0A0,#FFAB24)`,
        `linear-gradient(135deg,#C9F06B,#7CBA00)`,
        `linear-gradient(135deg,#FFC9A8,#FF7A59)`,
        `linear-gradient(135deg,#e0e0e0,#FF8A1F)`,
        `linear-gradient(135deg,#FFD6E8,#FF6FA8)`,
      ]),
      (w = {
        plus: (e) =>
          /*#__PURE__*/ r(`svg`, {
            viewBox: `0 0 24 24`,
            width: `100%`,
            height: `100%`,
            fill: `none`,
            stroke: e,
            strokeWidth: `2.2`,
            strokeLinecap: `round`,
            children: /*#__PURE__*/ r(`path`, { d: `M12 5v14M5 12h14` }),
          }),
        home: (e) =>
          /*#__PURE__*/ r(`svg`, {
            viewBox: `0 0 24 24`,
            width: `100%`,
            height: `100%`,
            fill: `none`,
            stroke: e,
            strokeWidth: `2`,
            strokeLinejoin: `round`,
            children: /*#__PURE__*/ r(`path`, { d: `M4 10.5 12 4l8 6.5V20h-5.5v-5h-5v5H4z` }),
          }),
        orbit: (e) =>
          /*#__PURE__*/ n(`svg`, {
            viewBox: `0 0 24 24`,
            width: `100%`,
            height: `100%`,
            fill: `none`,
            stroke: e,
            strokeWidth: `2`,
            children: [
              /*#__PURE__*/ r(`circle`, { cx: `12`, cy: `12`, r: `4` }),
              /*#__PURE__*/ r(`ellipse`, {
                cx: `12`,
                cy: `12`,
                rx: `10`,
                ry: `4.5`,
                transform: `rotate(-20 12 12)`,
              }),
            ],
          }),
        people: (e) =>
          /*#__PURE__*/ n(`svg`, {
            viewBox: `0 0 24 24`,
            width: `100%`,
            height: `100%`,
            fill: `none`,
            stroke: e,
            strokeWidth: `2`,
            strokeLinecap: `round`,
            children: [
              /*#__PURE__*/ r(`circle`, { cx: `9`, cy: `8.5`, r: `3.5` }),
              /*#__PURE__*/ r(`path`, { d: `M2.5 19.5c.8-3.3 3.3-5 6.5-5s5.7 1.7 6.5 5` }),
              /*#__PURE__*/ r(`path`, {
                d: `M15.5 5.3a3.4 3.4 0 0 1 0 6.4M18 14.8c1.8.7 3 2.3 3.5 4.7`,
              }),
            ],
          }),
        camera: (e) =>
          /*#__PURE__*/ n(`svg`, {
            viewBox: `0 0 24 24`,
            width: `100%`,
            height: `100%`,
            fill: `none`,
            stroke: e,
            strokeWidth: `2`,
            strokeLinejoin: `round`,
            children: [
              /*#__PURE__*/ r(`path`, { d: `M4 8h3l2-3h6l2 3h3v11H4z` }),
              /*#__PURE__*/ r(`circle`, { cx: `12`, cy: `13`, r: `3.5` }),
            ],
          }),
        close: (e) =>
          /*#__PURE__*/ r(`svg`, {
            viewBox: `0 0 24 24`,
            width: `100%`,
            height: `100%`,
            fill: `none`,
            stroke: e,
            strokeWidth: `2.2`,
            strokeLinecap: `round`,
            children: /*#__PURE__*/ r(`path`, { d: `M6 6l12 12M18 6 6 18` }),
          }),
        flash: (e) =>
          /*#__PURE__*/ r(`svg`, {
            viewBox: `0 0 24 24`,
            width: `100%`,
            height: `100%`,
            fill: e,
            children: /*#__PURE__*/ r(`path`, { d: `M13 2 4 14h6l-1 8 9-12h-6z` }),
          }),
        flip: (e) =>
          /*#__PURE__*/ n(`svg`, {
            viewBox: `0 0 24 24`,
            width: `100%`,
            height: `100%`,
            fill: `none`,
            stroke: e,
            strokeWidth: `2`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`,
            children: [
              /*#__PURE__*/ r(`path`, { d: `M4 9a8 8 0 0 1 14-3l2 2M20 15a8 8 0 0 1-14 3l-2-2` }),
              /*#__PURE__*/ r(`path`, { d: `M20 4v4h-4M4 20v-4h4` }),
            ],
          }),
        heart: (e) =>
          /*#__PURE__*/ r(`svg`, {
            viewBox: `0 0 24 24`,
            width: `100%`,
            height: `100%`,
            fill: e,
            children: /*#__PURE__*/ r(`path`, {
              d: `M12 20.5s-8-4.7-8-10.6A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.9c0 5.9-8 10.6-8 10.6z`,
            }),
          }),
        play: (e) =>
          /*#__PURE__*/ r(`svg`, {
            viewBox: `0 0 24 24`,
            width: `100%`,
            height: `100%`,
            fill: e,
            children: /*#__PURE__*/ r(`path`, { d: `M7 4.5v15l12.5-7.5z` }),
          }),
        note: (e) =>
          /*#__PURE__*/ n(`svg`, {
            viewBox: `0 0 24 24`,
            width: `100%`,
            height: `100%`,
            fill: `none`,
            stroke: e,
            strokeWidth: `2`,
            strokeLinecap: `round`,
            children: [
              /*#__PURE__*/ r(`path`, { d: `M9 18V5l11-2v13` }),
              /*#__PURE__*/ r(`circle`, { cx: `6.5`, cy: `18`, r: `2.5` }),
              /*#__PURE__*/ r(`circle`, { cx: `17.5`, cy: `16`, r: `2.5` }),
            ],
          }),
        share: (e) =>
          /*#__PURE__*/ n(`svg`, {
            viewBox: `0 0 24 24`,
            width: `100%`,
            height: `100%`,
            fill: `none`,
            stroke: e,
            strokeWidth: `2`,
            strokeLinecap: `round`,
            strokeLinejoin: `round`,
            children: [
              /*#__PURE__*/ r(`path`, { d: `M12 15V3M7 8l5-5 5 5` }),
              /*#__PURE__*/ r(`path`, { d: `M5 12v8h14v-8` }),
            ],
          }),
        lock: (e) =>
          /*#__PURE__*/ n(`svg`, {
            viewBox: `0 0 24 24`,
            width: `100%`,
            height: `100%`,
            fill: `none`,
            stroke: e,
            strokeWidth: `2`,
            children: [
              /*#__PURE__*/ r(`rect`, { x: `5`, y: `10.5`, width: `14`, height: `10`, rx: `2.5` }),
              /*#__PURE__*/ r(`path`, { d: `M8 10.5V7.5a4 4 0 0 1 8 0v3` }),
            ],
          }),
      }),
      s(b, {
        screen: {
          type: u.Enum,
          title: `Screen`,
          options: [`grid`, `capture`, `sphere`, `recap`, `shared`, `custom`],
          optionTitles: [`Home`, `Camera`, `Sphere`, `Recap`, `Shared`, `Screenshot`],
          defaultValue: `grid`,
        },
        screenshot: {
          type: u.ResponsiveImage,
          title: `Screenshot`,
          hidden: (e) => e.screen !== `custom`,
        },
        images: {
          type: u.Array,
          title: `Photos`,
          control: { type: u.ResponsiveImage },
          hidden: (e) => e.screen === `custom` && !!e.screenshot,
        },
        title: { type: u.String, title: `Title`, defaultValue: `Your library` },
        subtitle: { type: u.String, title: `Subtitle`, defaultValue: `235+ downloads` },
        animate: { type: u.Boolean, title: `Animate`, defaultValue: !0 },
        shadow: { type: u.Boolean, title: `Shadow`, defaultValue: !0 },
        frameColor: { type: u.Color, title: `Frame`, defaultValue: `#17100C` },
        screenColor: { type: u.Color, title: `App BG`, defaultValue: `#f2f2f2` },
        inkColor: { type: u.Color, title: `App Text`, defaultValue: `#121212` },
        accent: { type: u.Color, title: `Accent`, defaultValue: `#FF6A1F` },
        lime: { type: u.Color, title: `Lime`, defaultValue: `#b0b0b0` },
        displayFont: {
          type: u.Font,
          title: `Display Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
        },
        bodyFont: {
          type: u.Font,
          title: `Body Font`,
          controls: `extended`,
          defaultFontType: `sans-serif`,
        },
      }));
  }))();
}
export { T as n, b as t };
//# sourceMappingURL=SherbetPhone.C5xxwi_c.mjs.map
