import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  E as t,
  I as n,
  L as r,
  N as i,
  O as a,
  P as o,
  R as s,
  S as c,
  _ as l,
  a as u,
  b as d,
  d as f,
  g as p,
  h as m,
  i as h,
  n as g,
  r as _,
  t as v,
  w as y,
  y as ee,
} from "./react.ClY5B17n.mjs";
import {
  Et as b,
  H as x,
  K as S,
  Q as C,
  U as w,
  V as T,
  W as E,
  Y as D,
  Z as O,
  f as k,
  g as te,
  gt as ne,
  h as re,
  it as ie,
  l as ae,
  nt as A,
  pt as j,
  q as M,
  s as N,
  st as P,
  tt as F,
  wt as I,
} from "./framer.BhU-E8p6.mjs";
import { n as L, t as R } from "./toplevel-deps.BwIu7PEB.mjs";
function z({ webPageId: e, children: t, style: n, ...r }) {
  let i = {}[e] ?? {};
  switch (e) {
    case `augiA20Il`:
    case `dqgf_0aY5`:
    case `Mb1wjydFe`:
    case `uMntOxyJF`:
    case `hR34RzyWB`:
    case `R9PAXs86H`:
    case `a0myuPXaJ`:
    case `xn6l9QJt5`:
    case `n6lZvjbLJ`:
    case `be5hRAsIB`:
      return f(R, { ...i, key: `MainLayout`, style: n }, t(!0));
    default:
      return t(!1);
  }
}
function B(e) {
  switch (e) {
    case `augiA20Il`:
    case `dqgf_0aY5`:
    case `Mb1wjydFe`:
    case `uMntOxyJF`:
    case `hR34RzyWB`:
    case `R9PAXs86H`:
    case `a0myuPXaJ`:
    case `xn6l9QJt5`:
    case `n6lZvjbLJ`:
    case `be5hRAsIB`:
      return [
        { hash: `1arjqh7`, mediaQuery: `(min-width: 1200px)` },
        { hash: `5dthlp`, mediaQuery: `(min-width: 810px) and (max-width: 1199.98px)` },
        { hash: `1a82ilm`, mediaQuery: `(max-width: 809.98px)` },
      ];
    default:
      return;
  }
}
function V({ routeId: e, pathVariables: t, localeId: n }) {
  return (
    (Q ??= C({
      routes: G,
      routeId: e,
      pathVariables: t,
      localeId: n,
      locales: K,
      collectionUtils: q,
    })),
    Q
  );
}
async function H({
  routeId: e,
  pathVariables: n,
  canonicalPathVariables: r,
  localeId: i,
  collectionItemId: u,
  contentLocaleId: p,
  shouldResolveInitialRouteContentState: m = !1,
}) {
  (A({
    checkServerSideRouter: !0,
    disableCustomCode: !1,
    disableHoverOnMobile: !1,
    editorBarDisableFrameAncestorsSecurity: !1,
    motionDivToDiv: !1,
    scrollRestoration: !0,
    synchronousNavigationOnDesktop: !1,
    yieldOnTap: !1,
  }),
    F(Y));
  let g = !X && G[e].abTestingParentId ? { ...G } : G;
  g !== G && D(g, e);
  let _ = G[e].page.preload(),
    v = G[e];
  if (m && u === void 0 && v.collectionId) {
    let t = await V({ routeId: e, pathVariables: n, localeId: i });
    ((p ??= t.contentLocaleId), (r ??= t.canonicalPathVariables));
  }
  let y = f(te, {
      isWebsite: !0,
      environment: `site`,
      routeId: e,
      pathVariables: n,
      canonicalPathVariables: r,
      routes: g,
      collectionUtils: q,
      serverDatabaseClient: J,
      framerSiteId: Y,
      notFoundPage: E(() => import("./njHG65NwC5thxuPxBTBPN3XF09RY9vPlO9ZUolrTVzM.Bj_QJg5x.mjs")),
      isReducedMotion: void 0,
      localeId: i,
      locales: K,
      preserveQueryParams: void 0,
      siteCanonicalURL: `https://sherbet.framer.website`,
      EditorBar:
        s === void 0
          ? void 0
          : (() => {
              if (Z) console.log(`[Framer On-Page Editing] Unavailable because navigator is bot`);
              else
                return E(async () => {
                  s.__framer_editorBarDependencies = {
                    __version: 3,
                    framer: { useCurrentRoute: P, useLocaleInfo: j, useRouter: ne },
                    react: {
                      createElement: f,
                      Fragment: o,
                      memo: c,
                      useCallback: a,
                      useEffect: ee,
                      useRef: d,
                      useState: l,
                      useLayoutEffect: t,
                    },
                    "react-dom": { createPortal: h },
                  };
                  let { createEditorBar: e } = await import(
                    `data:text/javascript,export%20const%20createEditorBar=()=>()=>null`
                  );
                  return { default: e() };
                });
            })(),
      adaptLayoutToTextDirection: !0,
      LayoutTemplate: z,
      loadSnippetsModule: new k(
        () => import("./pfQWfOFWh9izquej9swr8_T5ft6YdBkNkBrr4x3XAno.DXLwvbYT.mjs")
      ),
      initialCollectionItemId: u,
      initialContentLocaleIdOverride: p,
    }),
    b = f(ae, { children: y }),
    x = f(re, { children: b, value: { routes: {} } });
  return (await _, x);
}
function U() {
  X && s.__framer_events.push(arguments);
}
async function W(e, t) {
  function n(e, t, n = !0) {
    if (e.caught || s.__framer_hadFatalError) return;
    let r = t?.componentStack;
    if (n) {
      if (
        (console.warn(
          `Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:
`,
          e,
          r
        ),
        Math.random() > 0.01)
      )
        return;
    } else
      console.error(
        `Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:
`,
        e,
        r
      );
    U(n ? `published_site_load_recoverable_error` : `published_site_load_error`, {
      message: String(e),
      componentStack: r,
      stack: r ? void 0 : e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    });
  }
  try {
    let r, a, o, c, l, u, d;
    if (e)
      ((d = JSON.parse(t.dataset.framerHydrateV2)),
        (r = d.routeId),
        (a = d.localeId),
        (o = d.contentLocaleId),
        (c = d.pathVariables),
        (l = d.canonicalPathVariables),
        (u = d.breakpoints),
        (r = D(G, r)));
    else {
      D(G, void 0);
      let e = performance
        .getEntriesByType(`navigation`)[0]
        ?.serverTiming?.find((e) => e.name === `route`)?.description;
      if (e) {
        let t = new URLSearchParams(e);
        ((r = t.get(`id`)), (a = t.get(`locale`)));
        for (let [e, n] of t.entries()) e.startsWith(`var.`) && ((c ??= {}), (c[e.slice(4)] = n));
      }
      if (!r || !a) {
        let e = T(G, decodeURIComponent(location.pathname), !0, K);
        ((r = e.routeId), (a = e.localeId), (c = e.pathVariables));
      }
    }
    let f = H({
      routeId: r,
      localeId: a,
      contentLocaleId: o,
      pathVariables: c,
      canonicalPathVariables: l,
      collectionItemId: e ? d?.collectionItemId : void 0,
      shouldResolveInitialRouteContentState: !e,
    });
    s !== void 0 &&
      (async () => {
        let e = G[r],
          t = K.find(({ id: e }) => (a ? e === a : e === "default")).code,
          n;
        n =
          d?.collectionItemId === void 0
            ? e?.collectionId
              ? await (
                  await V({ routeId: r, pathVariables: c, localeId: a })
                ).collectionItemId
              : null
            : d.collectionItemId;
        let i = Intl.DateTimeFormat().resolvedOptions(),
          o = i.timeZone,
          l = i.locale;
        (await new Promise((e) => {
          document.prerendering
            ? document.addEventListener(`prerenderingchange`, e, { once: !0 })
            : e();
        }),
          s.__framer_events.push([
            `published_site_pageview`,
            {
              framerSiteId: Y,
              version: 2,
              routePath: e?.path || `/`,
              collectionItemId: n,
              framerLocale: t || null,
              webPageId: e?.abTestingVariantId ?? r,
              abTestId: e?.abTestId,
              referrer: document.referrer || null,
              url: s.location.href,
              hostname: s.location.hostname || null,
              pathname: s.location.pathname || null,
              hash: s.location.hash || null,
              search: s.location.search || null,
              timezone: o,
              locale: l,
            },
            `eager`,
          ]),
          await b({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }),
          document.dispatchEvent(
            new CustomEvent(`framer:pageview`, { detail: { framerLocale: t || null } })
          ));
      })();
    let p = await f;
    e
      ? (I(`framer-rewrite-breakpoints`, () => {
          (O(u), s.__framer_onRewriteBreakpoints?.(u));
        }),
        (Z ? (e) => e() : i)(() => {
          (M(), ie(), v(t, p, { onRecoverableError: n }));
        }))
      : (await S(), _(t, { onRecoverableError: n }).render(p));
  } catch (e) {
    throw (n(e, void 0, !1), e);
  }
}
var G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    if (
      (n(),
      w(),
      y(),
      u(),
      g(),
      L(),
      (G = {
        augiA20Il: {
          elements: {},
          page: E(() => import("./h-EbMxX_6sC0uqjpkOV-Pcov0_PG3VLkYosGQPCSKmA.DxifiJJZ.mjs")),
          path: `/`,
        },
        dqgf_0aY5: {
          elements: {},
          page: E(() => import("./y3wECgHgXSswWOy2lJ-PwEeuA6GyEE2CmCPsBcGPOGU.BYqKSnBy.mjs")),
          path: `/features`,
        },
        Mb1wjydFe: {
          elements: {},
          page: E(() => import("./ORMrekdPIIYBHJEVc8LYEt3UNDOcY_-cg0ABjxt-plM.B5MwtXEL.mjs")),
          path: `/pricing`,
        },
        uMntOxyJF: {
          elements: {},
          page: E(() => import("./TIGkZig2WZwzMWlwxgG3d4UPiGhwde_xJrHrsiOyV_c.BEexV_kE.mjs")),
          path: `/updates`,
        },
        hR34RzyWB: {
          elements: {},
          page: E(() => import("./jYYDjiHZSCIK2JMrbtlZCBzC6ouUHdO1TFKw1ADRpSw.o0ZSw3XU.mjs")),
          path: `/download`,
        },
        R9PAXs86H: {
          elements: {},
          page: E(() => import("./RgwWfLvhCMmzG1F8PBr9s9ZhB-P26MeLPond2VhBd0o.5b0hiWs8.mjs")),
          path: `/privacy`,
        },
        a0myuPXaJ: {
          elements: {},
          page: E(() => import("./njHG65NwC5thxuPxBTBPN3XF09RY9vPlO9ZUolrTVzM.Bj_QJg5x.mjs")),
          path: `/404`,
        },
        xn6l9QJt5: {
          elements: {},
          page: E(() => import("./6JN4jj6hEqWxiIgrzEiP005vOpQqQyVCWvhxSiv0q2E.CeX0g6Z8.mjs")),
          path: `/help`,
        },
        n6lZvjbLJ: {
          elements: {},
          page: E(() => import("./f6yscWhB1TSE_w4tOQjwlMAtzo-W7pkSKFiYRbRUw9I.ANTCeecp.mjs")),
          path: `/design-system`,
        },
        be5hRAsIB: {
          collectionId: `ZbCQM2Ock`,
          elements: {},
          page: E(() => import("./stt5ostXqhJU_DNj9N92AlK_E8YpxkBuCjYwkyYXD70.DAfowzRQ.mjs")),
          path: `/help/:yymoDGKLa`,
        },
      }),
      (K = [{ code: `en-US`, id: `default`, name: `English`, slug: ``, textDirection: `ltr` }]),
      (q = {
        ZbCQM2Ock: async () =>
          (await import("./ONVr8TMAVExjyMsYrLx_YvZBxGPvN12ASL9SnFggH_o.ujpHoPtm.mjs"))?.utils,
      }),
      (J = void 0),
      (Y = `1293c455eca12663e4bf3568bb6c8912a5876a9880bce34e1afa37ce6ed43429`),
      (X = typeof document < `u`),
      (Z = X && /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(r.userAgent)),
      X)
    ) {
      ((s.__framer_importFromPackage = (e, t) => () =>
        f(N, { error: `Package component not supported: "` + t + `" in "` + e + `"` })),
        (s.__framer_events = s.__framer_events || []),
        x());
      let e = document.getElementById(`main`);
      `framerHydrateV2` in e.dataset ? W(!0, e) : W(!1, e);
    }
  }))();
}
$();
export { B as getLayoutTemplateBreakpoints, H as getPageRoot };
//# sourceMappingURL=script_main.BA2WWnJx.mjs.map
