import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
async function t(e, t, i) {
  let a = r[e],
    o = a ? await a(t, i) : void 0,
    s = { bodyEnd: [], bodyStart: [], headEnd: [], headStart: [] };
  for (let t of n) {
    if (t.pageIds && !t.pageIds.has(e)) continue;
    let n = t.code(o, i);
    n && s[t.placement].push({ ...t, code: n });
  }
  return s;
}
var n, r, i, a;
function o() {
  return (o = e(() => {
    ((n = []),
      (r = {}),
      (i = { bodyEnd: [], bodyStart: [], headEnd: [], headStart: [] }),
      (a = {
        exports: {
          snippetsSorting: { type: `variable`, annotations: { framerContractVersion: `1` } },
          getSnippets: {
            type: `function`,
            isAsync: !0,
            annotations: { framerContractVersion: `1` },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
o();
export { a as __FramerMetadata__, t as getSnippets, i as snippetsSorting };
//# sourceMappingURL=pfQWfOFWh9izquej9swr8_T5ft6YdBkNkBrr4x3XAno.DXLwvbYT.mjs.map
