import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import { U as t, y as n, z as r } from "./framer.BhU-E8p6.mjs";
import { i, t as a } from "./ZbCQM2Ock.mEDsYcKM.mjs";
function o(e, t) {
  let n = e?.DleH7aK32,
    r = e?.OpeQG1RmA;
  return {
    breakpoints: [
      { hash: `1y3fl4i`, mediaQuery: `(min-width: 1200px)` },
      { hash: `1f46cx1`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
      { hash: `13fm5mj`, mediaQuery: `(max-width: 809.98px)` },
    ],
    description: `${r === void 0 ? `{{OpeQG1RmA}}` : l(r)}`,
    elements: {},
    robots: `max-image-preview:large`,
    serializationId: `framer-4rAub`,
    socialImage: `../../assets/misc/lqk22srk5ONTtUIaORm3UXY12qQ.png`,
    title: `${n === void 0 ? `{{DleH7aK32}}` : l(n)} | BeatWave Help`,
    viewport: `width=device-width`,
  };
}
async function s(e, t) {
  let i = new n(),
    s = {
      from: { alias: `be5hRAsIB`, data: a, type: `Collection` },
      select: [
        { collection: `be5hRAsIB`, name: `DleH7aK32`, type: `Identifier` },
        { collection: `be5hRAsIB`, name: `OpeQG1RmA`, type: `Identifier` },
      ],
      where: r(e, `be5hRAsIB`),
    },
    c = await i.query(s, t);
  if (c.length === 0) throw Error(`No data matches pathVariables`);
  return o(c[0], t);
}
async function c(e, t) {
  let r = new n(),
    i = {
      from: { alias: `be5hRAsIB`, data: a, type: `Collection` },
      select: [
        { collection: `be5hRAsIB`, name: `DleH7aK32`, type: `Identifier` },
        { collection: `be5hRAsIB`, name: `OpeQG1RmA`, type: `Identifier` },
      ],
    };
  for (let t of e) i.select.push({ collection: `be5hRAsIB`, name: t, type: `Identifier` });
  return (await r.query(i, t)).map((n) => ({
    metadata: o(n, t),
    pathVariables: Object.fromEntries(e.map((e) => [e, n[e]])),
  }));
}
var l, u, d;
function f() {
  return (f = e(() => {
    (t(),
      i(),
      (l = (e) => (typeof e == `string` ? e : String(e))),
      (u = 1),
      (d = {
        exports: {
          fetchMetadata: {
            type: `function`,
            isAsync: !0,
            annotations: { framerContractVersion: `1` },
          },
          metadataVersion: { type: `variable`, annotations: { framerContractVersion: `1` } },
          fetchAllMetadata: {
            type: `function`,
            isAsync: !0,
            annotations: { framerContractVersion: `1` },
          },
          default: { type: `function`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
export { o as a, f as i, c as n, u as o, s as r, d as t };
//# sourceMappingURL=be5hRAsIB.CQKKxGaI.mjs.map
