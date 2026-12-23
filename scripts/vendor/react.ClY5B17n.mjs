import { n as e, t } from "./rolldown-runtime.CsN_8e7u.mjs";
var n, r, i;
function a() {
  return (a = t(() => {
    if (
      ((n = typeof document < `u` ? globalThis.navigator : void 0),
      (r = typeof document < `u` ? globalThis.window : void 0),
      (i = typeof document > `u` ? {} : void 0),
      typeof document > `u`)
    ) {
      let e = Object.prototype.toString;
      Object.prototype.toString = function (...t) {
        return this === i ? `[object global]` : e.call(this, ...t);
      };
    }
  }))();
}
var o = /* @__PURE__ */ e({
  Children: () => Ce,
  Component: () => we,
  Fragment: () => Te,
  Profiler: () => Ee,
  PureComponent: () => De,
  StrictMode: () => Oe,
  Suspense: () => ke,
  __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: () => Ae,
  act: () => je,
  cloneElement: () => Me,
  createContext: () => Ne,
  createElement: () => Pe,
  createFactory: () => Fe,
  createRef: () => Ie,
  default: () => b,
  forwardRef: () => Le,
  isValidElement: () => Re,
  lazy: () => ze,
  memo: () => Be,
  startTransition: () => Ve,
  unstable_act: () => He,
  useCallback: () => Ue,
  useContext: () => We,
  useDebugValue: () => Ge,
  useDeferredValue: () => Ke,
  useEffect: () => qe,
  useId: () => Je,
  useImperativeHandle: () => Ye,
  useInsertionEffect: () => Xe,
  useLayoutEffect: () => Ze,
  useMemo: () => Qe,
  useReducer: () => $e,
  useRef: () => et,
  useState: () => tt,
  useSyncExternalStore: () => nt,
  useTransition: () => rt,
  version: () => it,
});
function s(e) {
  return typeof e != `object` || !e
    ? null
    : ((e = (de && e[de]) || e[`@@iterator`]), typeof e == `function` ? e : null);
}
function c(e, t, n) {
  ((this.props = e), (this.context = t), (this.refs = me), (this.updater = n || fe));
}
function l() {}
function u(e, t, n) {
  ((this.props = e), (this.context = t), (this.refs = me), (this.updater = n || fe));
}
function d(e, t, n) {
  var r,
    i = {},
    a = null,
    o = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (o = t.ref), t.key !== void 0 && (a = `` + t.key), t))
      _e.call(t, r) && !ye.hasOwnProperty(r) && (i[r] = t[r]);
  var s = arguments.length - 2;
  if (s === 1) i.children = n;
  else if (1 < s) {
    for (var c = Array(s), l = 0; l < s; l++) c[l] = arguments[l + 2];
    i.children = c;
  }
  if (e && e.defaultProps) for (r in ((s = e.defaultProps), s)) i[r] === void 0 && (i[r] = s[r]);
  return { $$typeof: ee, type: e, key: a, ref: o, props: i, _owner: ve.current };
}
function f(e, t) {
  return { $$typeof: ee, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function p(e) {
  return typeof e == `object` && !!e && e.$$typeof === ee;
}
function m(e) {
  var t = { "=": `=0`, ":": `=2` };
  return (
    `$` +
    e.replace(/[=:]/g, function (e) {
      return t[e];
    })
  );
}
function h(e, t) {
  return typeof e == `object` && e && e.key != null ? m(`` + e.key) : t.toString(36);
}
function g(e, t, n, r, i) {
  var a = typeof e;
  (a !== `undefined` && a !== `boolean`) || (e = null);
  var o = !1;
  if (e === null) o = !0;
  else
    switch (a) {
      case `string`:
      case `number`:
        o = !0;
        break;
      case `object`:
        switch (e.$$typeof) {
          case ee:
          case te:
            o = !0;
        }
    }
  if (o)
    return (
      (o = e),
      (i = i(o)),
      (e = r === `` ? `.` + h(o, 0) : r),
      ge(i)
        ? ((n = ``),
          e != null && (n = e.replace(be, `$&/`) + `/`),
          g(i, t, n, ``, function (e) {
            return e;
          }))
        : i != null &&
          (p(i) &&
            (i = f(
              i,
              n +
                (!i.key || (o && o.key === i.key) ? `` : (`` + i.key).replace(be, `$&/`) + `/`) +
                e
            )),
          t.push(i)),
      1
    );
  if (((o = 0), (r = r === `` ? `.` : r + `:`), ge(e)))
    for (var c = 0; c < e.length; c++) {
      a = e[c];
      var l = r + h(a, c);
      o += g(a, t, n, l, i);
    }
  else if (((l = s(e)), typeof l == `function`))
    for (e = l.call(e), c = 0; !(a = e.next()).done;)
      ((a = a.value), (l = r + h(a, c++)), (o += g(a, t, n, l, i)));
  else if (a === `object`)
    throw (
      (t = String(e)),
      Error(
        `Objects are not valid as a React child (found: ` +
          (t === `[object Object]` ? `object with keys {` + Object.keys(e).join(`, `) + `}` : t) +
          `). If you meant to render a collection of children, use an array instead.`
      )
    );
  return o;
}
function _(e, t, n) {
  if (e == null) return e;
  var r = [],
    i = 0;
  return (
    g(e, r, ``, ``, function (e) {
      return t.call(n, e, i++);
    }),
    r
  );
}
function v(e) {
  if (e._status === -1) {
    var t = e._result;
    ((t = t()),
      t.then(
        function (t) {
          (e._status !== 0 && e._status !== -1) || ((e._status = 1), (e._result = t));
        },
        function (t) {
          (e._status !== 0 && e._status !== -1) || ((e._status = 2), (e._result = t));
        }
      ),
      e._status === -1 && ((e._status = 0), (e._result = t)));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
function y() {
  throw Error(`act(...) is not supported in production builds of React.`);
}
var b,
  ee,
  te,
  ne,
  re,
  ie,
  ae,
  oe,
  se,
  ce,
  le,
  ue,
  de,
  fe,
  pe,
  me,
  he,
  ge,
  _e,
  ve,
  ye,
  be,
  x,
  xe,
  Se,
  Ce,
  we,
  Te,
  Ee,
  De,
  Oe,
  ke,
  Ae,
  je,
  Me,
  Ne,
  Pe,
  Fe,
  Ie,
  Le,
  Re,
  ze,
  Be,
  Ve,
  He,
  Ue,
  We,
  Ge,
  Ke,
  qe,
  Je,
  Ye,
  Xe,
  Ze,
  Qe,
  $e,
  et,
  tt,
  nt,
  rt,
  it;
function at() {
  return (at = t(() => {
    ((b = {}),
      (ee = Symbol.for(`react.element`)),
      (te = Symbol.for(`react.portal`)),
      (ne = Symbol.for(`react.fragment`)),
      (re = Symbol.for(`react.strict_mode`)),
      (ie = Symbol.for(`react.profiler`)),
      (ae = Symbol.for(`react.provider`)),
      (oe = Symbol.for(`react.context`)),
      (se = Symbol.for(`react.forward_ref`)),
      (ce = Symbol.for(`react.suspense`)),
      (le = Symbol.for(`react.memo`)),
      (ue = Symbol.for(`react.lazy`)),
      (de = Symbol.iterator),
      (fe = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      }),
      (pe = Object.assign),
      (me = {}),
      (c.prototype.isReactComponent = {}),
      (c.prototype.setState = function (e, t) {
        if (typeof e != `object` && typeof e != `function` && e != null)
          throw Error(
            `setState(...): takes an object of state variables to update or a function which returns an object of state variables.`
          );
        this.updater.enqueueSetState(this, e, t, `setState`);
      }),
      (c.prototype.forceUpdate = function (e) {
        this.updater.enqueueForceUpdate(this, e, `forceUpdate`);
      }),
      (l.prototype = c.prototype),
      (he = u.prototype = new l()),
      (he.constructor = u),
      pe(he, c.prototype),
      (he.isPureReactComponent = !0),
      (ge = Array.isArray),
      (_e = Object.prototype.hasOwnProperty),
      (ve = { current: null }),
      (ye = { key: !0, ref: !0, __self: !0, __source: !0 }),
      (be = /\/+/g),
      (x = { current: null }),
      (xe = { transition: null }),
      (Se = { ReactCurrentDispatcher: x, ReactCurrentBatchConfig: xe, ReactCurrentOwner: ve }),
      (b.Children = {
        map: _,
        forEach: function (e, t, n) {
          _(
            e,
            function () {
              t.apply(this, arguments);
            },
            n
          );
        },
        count: function (e) {
          var t = 0;
          return (
            _(e, function () {
              t++;
            }),
            t
          );
        },
        toArray: function (e) {
          return (
            _(e, function (e) {
              return e;
            }) || []
          );
        },
        only: function (e) {
          if (!p(e))
            throw Error(`React.Children.only expected to receive a single React element child.`);
          return e;
        },
      }),
      (b.Component = c),
      (b.Fragment = ne),
      (b.Profiler = ie),
      (b.PureComponent = u),
      (b.StrictMode = re),
      (b.Suspense = ce),
      (b.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Se),
      (b.act = y),
      (b.cloneElement = function (e, t, n) {
        if (e == null)
          throw Error(
            `React.cloneElement(...): The argument must be a React element, but you passed ` +
              e +
              `.`
          );
        var r = pe({}, e.props),
          i = e.key,
          a = e.ref,
          o = e._owner;
        if (t != null) {
          if (
            (t.ref !== void 0 && ((a = t.ref), (o = ve.current)),
            t.key !== void 0 && (i = `` + t.key),
            e.type && e.type.defaultProps)
          )
            var s = e.type.defaultProps;
          for (c in t)
            _e.call(t, c) &&
              !ye.hasOwnProperty(c) &&
              (r[c] = t[c] === void 0 && s !== void 0 ? s[c] : t[c]);
        }
        var c = arguments.length - 2;
        if (c === 1) r.children = n;
        else if (1 < c) {
          s = Array(c);
          for (var l = 0; l < c; l++) s[l] = arguments[l + 2];
          r.children = s;
        }
        return { $$typeof: ee, type: e.type, key: i, ref: a, props: r, _owner: o };
      }),
      (b.createContext = function (e) {
        return (
          (e = {
            $$typeof: oe,
            _currentValue: e,
            _currentValue2: e,
            _threadCount: 0,
            Provider: null,
            Consumer: null,
            _defaultValue: null,
            _globalName: null,
          }),
          (e.Provider = { $$typeof: ae, _context: e }),
          (e.Consumer = e)
        );
      }),
      (b.createElement = d),
      (b.createFactory = function (e) {
        var t = d.bind(null, e);
        return ((t.type = e), t);
      }),
      (b.createRef = function () {
        return { current: null };
      }),
      (b.forwardRef = function (e) {
        return { $$typeof: se, render: e };
      }),
      (b.isValidElement = p),
      (b.lazy = function (e) {
        return { $$typeof: ue, _payload: { _status: -1, _result: e }, _init: v };
      }),
      (b.memo = function (e, t) {
        return { $$typeof: le, type: e, compare: t === void 0 ? null : t };
      }),
      (b.startTransition = function (e) {
        var t = xe.transition;
        xe.transition = {};
        try {
          e();
        } finally {
          xe.transition = t;
        }
      }),
      (b.unstable_act = y),
      (b.useCallback = function (e, t) {
        return x.current.useCallback(e, t);
      }),
      (b.useContext = function (e) {
        return x.current.useContext(e);
      }),
      (b.useDebugValue = function () {}),
      (b.useDeferredValue = function (e) {
        return x.current.useDeferredValue(e);
      }),
      (b.useEffect = function (e, t) {
        return x.current.useEffect(e, t);
      }),
      (b.useId = function () {
        return x.current.useId();
      }),
      (b.useImperativeHandle = function (e, t, n) {
        return x.current.useImperativeHandle(e, t, n);
      }),
      (b.useInsertionEffect = function (e, t) {
        return x.current.useInsertionEffect(e, t);
      }),
      (b.useLayoutEffect = function (e, t) {
        return x.current.useLayoutEffect(e, t);
      }),
      (b.useMemo = function (e, t) {
        return x.current.useMemo(e, t);
      }),
      (b.useReducer = function (e, t, n) {
        return x.current.useReducer(e, t, n);
      }),
      (b.useRef = function (e) {
        return x.current.useRef(e);
      }),
      (b.useState = function (e) {
        return x.current.useState(e);
      }),
      (b.useSyncExternalStore = function (e, t, n) {
        return x.current.useSyncExternalStore(e, t, n);
      }),
      (b.useTransition = function () {
        return x.current.useTransition();
      }),
      (b.version = `18.3.1`),
      (Ce = b.Children),
      (we = b.Component),
      (Te = b.Fragment),
      (Ee = b.Profiler),
      (De = b.PureComponent),
      (Oe = b.StrictMode),
      (ke = b.Suspense),
      (Ae = b.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED),
      (je = b.act),
      (Me = b.cloneElement),
      (Ne = b.createContext),
      (Pe = b.createElement),
      (Fe = b.createFactory),
      (Ie = b.createRef),
      (Le = b.forwardRef),
      (Re = b.isValidElement),
      (ze = b.lazy),
      (Be = b.memo),
      (Ve = b.startTransition),
      (He = b.unstable_act),
      (Ue = b.useCallback),
      (We = b.useContext),
      (Ge = b.useDebugValue),
      (Ke = b.useDeferredValue),
      (qe = b.useEffect),
      (Je = b.useId),
      (Ye = b.useImperativeHandle),
      (Xe = b.useInsertionEffect),
      (Ze = b.useLayoutEffect),
      (Qe = b.useMemo),
      ($e = b.useReducer),
      (et = b.useRef),
      (tt = b.useState),
      (nt = b.useSyncExternalStore),
      (rt = b.useTransition),
      (it = b.version));
  }))();
}
function ot(e, t, n) {
  var r,
    i = {},
    a = null,
    o = null;
  for (r in (n !== void 0 && (a = `` + n),
  t.key !== void 0 && (a = `` + t.key),
  t.ref !== void 0 && (o = t.ref),
  t))
    ft.call(t, r) && !mt.hasOwnProperty(r) && (i[r] = t[r]);
  if (e && e.defaultProps) for (r in ((t = e.defaultProps), t)) i[r] === void 0 && (i[r] = t[r]);
  return { $$typeof: ut, type: e, key: a, ref: o, props: i, _owner: pt.current };
}
var st, ct, lt, ut, dt, ft, pt, mt, ht, gt, _t;
function vt() {
  return (vt = t(() => {
    (at(), (st = o));
    try {
      st = b;
    } catch {}
    ((ct = {}),
      (lt = st),
      (ut = Symbol.for(`react.element`)),
      (dt = Symbol.for(`react.fragment`)),
      (ft = Object.prototype.hasOwnProperty),
      (pt = lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner),
      (mt = { key: !0, ref: !0, __self: !0, __source: !0 }),
      (ct.Fragment = dt),
      (ct.jsx = ot),
      (ct.jsxs = ot),
      (ht = ct.Fragment),
      (gt = ct.jsx),
      (_t = ct.jsxs));
  }))();
}
var yt = /* @__PURE__ */ e({
  default: () => S,
  unstable_IdlePriority: () => $t,
  unstable_ImmediatePriority: () => en,
  unstable_LowPriority: () => tn,
  unstable_NormalPriority: () => nn,
  unstable_Profiling: () => rn,
  unstable_UserBlockingPriority: () => an,
  unstable_cancelCallback: () => on,
  unstable_continueExecution: () => sn,
  unstable_forceFrameRate: () => cn,
  unstable_getCurrentPriorityLevel: () => ln,
  unstable_getFirstCallbackNode: () => un,
  unstable_next: () => dn,
  unstable_now: () => Qt,
  unstable_pauseExecution: () => fn,
  unstable_requestPaint: () => pn,
  unstable_runWithPriority: () => mn,
  unstable_scheduleCallback: () => hn,
  unstable_shouldYield: () => gn,
  unstable_wrapCallback: () => _n,
});
function bt(e, t) {
  var n = e.length;
  for (e.push(t); 0 < n;) {
    var r = (n - 1) >>> 1,
      i = e[r];
    if (!(0 < Ct(i, t))) break;
    ((e[r] = t), (e[n] = i), (n = r));
  }
}
function xt(e) {
  return e.length === 0 ? null : e[0];
}
function St(e) {
  if (e.length === 0) return null;
  var t = e[0],
    n = e.pop();
  if (n !== t) {
    e[0] = n;
    for (var r = 0, i = e.length, a = i >>> 1; r < a;) {
      var o = 2 * (r + 1) - 1,
        s = e[o],
        c = o + 1,
        l = e[c];
      if (0 > Ct(s, n))
        c < i && 0 > Ct(l, s)
          ? ((e[r] = l), (e[c] = n), (r = c))
          : ((e[r] = s), (e[o] = n), (r = o));
      else {
        if (!(c < i && 0 > Ct(l, n))) break;
        ((e[r] = l), (e[c] = n), (r = c));
      }
    }
  }
  return t;
}
function Ct(e, t) {
  var n = e.sortIndex - t.sortIndex;
  return n === 0 ? e.id - t.id : n;
}
function wt(e) {
  for (var t = xt(Ft); t !== null;) {
    if (t.callback === null) St(Ft);
    else {
      if (!(t.startTime <= e)) break;
      (St(Ft), (t.sortIndex = t.expirationTime), bt(Pt, t));
    }
    t = xt(Ft);
  }
}
function Tt(e) {
  if (((Bt = !1), wt(e), !zt)) {
    if (xt(Pt) !== null) ((zt = !0), kt(Et));
    else {
      var t = xt(Ft);
      t !== null && At(Tt, t.startTime - e);
    }
  }
}
function Et(e, t) {
  ((zt = !1), Bt && ((Bt = !1), Ht(Kt), (Kt = -1)), (Rt = !0));
  var n = C;
  try {
    for (wt(t), Lt = xt(Pt); Lt !== null && (!(Lt.expirationTime > t) || (e && !Dt()));) {
      var r = Lt.callback;
      if (typeof r == `function`) {
        ((Lt.callback = null), (C = Lt.priorityLevel));
        var i = r(Lt.expirationTime <= t);
        ((t = S.unstable_now()),
          typeof i == `function` ? (Lt.callback = i) : Lt === xt(Pt) && St(Pt),
          wt(t));
      } else St(Pt);
      Lt = xt(Pt);
    }
    if (Lt !== null) var a = !0;
    else {
      var o = xt(Ft);
      (o !== null && At(Tt, o.startTime - t), (a = !1));
    }
    return a;
  } finally {
    ((Lt = null), (C = n), (Rt = !1));
  }
}
function Dt() {
  return !(S.unstable_now() - Jt < qt);
}
function Ot() {
  if (Gt !== null) {
    var e = S.unstable_now();
    Jt = e;
    var t = !0;
    try {
      t = Gt(!0, e);
    } finally {
      t ? Yt() : ((Wt = !1), (Gt = null));
    }
  } else Wt = !1;
}
function kt(e) {
  ((Gt = e), Wt || ((Wt = !0), Yt()));
}
function At(e, t) {
  Kt = Vt(function () {
    e(S.unstable_now());
  }, t);
}
var S,
  jt,
  Mt,
  Nt,
  Pt,
  Ft,
  It,
  Lt,
  C,
  Rt,
  zt,
  Bt,
  Vt,
  Ht,
  Ut,
  Wt,
  Gt,
  Kt,
  qt,
  Jt,
  Yt,
  Xt,
  Zt,
  Qt,
  $t,
  en,
  tn,
  nn,
  rn,
  an,
  on,
  sn,
  cn,
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  hn,
  gn,
  _n;
function vn() {
  return (vn = t(() => {
    (a(),
      (S = {}),
      typeof performance == `object` && typeof performance.now == `function`
        ? ((jt = performance),
          (S.unstable_now = function () {
            return jt.now();
          }))
        : ((Mt = Date),
          (Nt = Mt.now()),
          (S.unstable_now = function () {
            return Mt.now() - Nt;
          })),
      (Pt = []),
      (Ft = []),
      (It = 1),
      (Lt = null),
      (C = 3),
      (Rt = !1),
      (zt = !1),
      (Bt = !1),
      (Vt = typeof setTimeout == `function` ? setTimeout : null),
      (Ht = typeof clearTimeout == `function` ? clearTimeout : null),
      (Ut = typeof setImmediate < `u` ? setImmediate : null),
      n !== void 0 &&
        n.scheduling !== void 0 &&
        n.scheduling.isInputPending !== void 0 &&
        n.scheduling.isInputPending.bind(n.scheduling),
      (Wt = !1),
      (Gt = null),
      (Kt = -1),
      (qt = 5),
      (Jt = -1),
      typeof Ut == `function`
        ? (Yt = function () {
            Ut(Ot);
          })
        : typeof MessageChannel < `u`
          ? ((Xt = new MessageChannel()),
            (Zt = Xt.port2),
            (Xt.port1.onmessage = Ot),
            (Yt = function () {
              Zt.postMessage(null);
            }))
          : (Yt = function () {
              Vt(Ot, 0);
            }),
      (S.unstable_IdlePriority = 5),
      (S.unstable_ImmediatePriority = 1),
      (S.unstable_LowPriority = 4),
      (S.unstable_NormalPriority = 3),
      (S.unstable_Profiling = null),
      (S.unstable_UserBlockingPriority = 2),
      (S.unstable_cancelCallback = function (e) {
        e.callback = null;
      }),
      (S.unstable_continueExecution = function () {
        zt || Rt || ((zt = !0), kt(Et));
      }),
      (S.unstable_forceFrameRate = function (e) {
        0 > e || 125 < e
          ? console.error(
              `forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`
            )
          : (qt = 0 < e ? Math.floor(1e3 / e) : 5);
      }),
      (S.unstable_getCurrentPriorityLevel = function () {
        return C;
      }),
      (S.unstable_getFirstCallbackNode = function () {
        return xt(Pt);
      }),
      (S.unstable_next = function (e) {
        switch (C) {
          case 1:
          case 2:
          case 3:
            var t = 3;
            break;
          default:
            t = C;
        }
        var n = C;
        C = t;
        try {
          return e();
        } finally {
          C = n;
        }
      }),
      (S.unstable_pauseExecution = function () {}),
      (S.unstable_requestPaint = function () {}),
      (S.unstable_runWithPriority = function (e, t) {
        switch (e) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            e = 3;
        }
        var n = C;
        C = e;
        try {
          return t();
        } finally {
          C = n;
        }
      }),
      (S.unstable_scheduleCallback = function (e, t, n) {
        var r = S.unstable_now();
        switch (
          (typeof n == `object` && n
            ? ((n = n.delay), (n = typeof n == `number` && 0 < n ? r + n : r))
            : (n = r),
          e)
        ) {
          case 1:
            var i = -1;
            break;
          case 2:
            i = 250;
            break;
          case 5:
            i = 0x3fffffff;
            break;
          case 4:
            i = 1e4;
            break;
          default:
            i = 5e3;
        }
        return (
          (i = n + i),
          (e = {
            id: It++,
            callback: t,
            priorityLevel: e,
            startTime: n,
            expirationTime: i,
            sortIndex: -1,
          }),
          n > r
            ? ((e.sortIndex = n),
              bt(Ft, e),
              xt(Pt) === null &&
                e === xt(Ft) &&
                (Bt ? (Ht(Kt), (Kt = -1)) : (Bt = !0), At(Tt, n - r)))
            : ((e.sortIndex = i), bt(Pt, e), zt || Rt || ((zt = !0), kt(Et))),
          e
        );
      }),
      (S.unstable_shouldYield = Dt),
      (S.unstable_wrapCallback = function (e) {
        var t = C;
        return function () {
          var n = C;
          C = t;
          try {
            return e.apply(this, arguments);
          } finally {
            C = n;
          }
        };
      }),
      (Qt = S.unstable_now),
      ($t = S.unstable_IdlePriority),
      (en = S.unstable_ImmediatePriority),
      (tn = S.unstable_LowPriority),
      (nn = S.unstable_NormalPriority),
      (rn = S.unstable_Profiling),
      (an = S.unstable_UserBlockingPriority),
      (on = S.unstable_cancelCallback),
      (sn = S.unstable_continueExecution),
      (cn = S.unstable_forceFrameRate),
      (ln = S.unstable_getCurrentPriorityLevel),
      (un = S.unstable_getFirstCallbackNode),
      (dn = S.unstable_next),
      (fn = S.unstable_pauseExecution),
      (pn = S.unstable_requestPaint),
      (mn = S.unstable_runWithPriority),
      (hn = S.unstable_scheduleCallback),
      (gn = S.unstable_shouldYield),
      (_n = S.unstable_wrapCallback));
  }))();
}
var yn = /* @__PURE__ */ e({
  __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: () => gp,
  createPortal: () => _p,
  createRoot: () => vp,
  default: () => hp,
  findDOMNode: () => yp,
  flushSync: () => bp,
  hydrate: () => xp,
  hydrateRoot: () => Sp,
  render: () => Cp,
  unmountComponentAtNode: () => wp,
  unstable_batchedUpdates: () => Tp,
  unstable_renderSubtreeIntoContainer: () => Ep,
  version: () => Dp,
});
function w(e) {
  for (
    var t = `https://reactjs.org/docs/error-decoder.html?invariant=` + e, n = 1;
    n < arguments.length;
    n++
  )
    t += `&args[]=` + encodeURIComponent(arguments[n]);
  return (
    `Minified React error #` +
    e +
    `; visit ` +
    t +
    ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
  );
}
function bn(e, t) {
  (xn(e, t), xn(e + `Capture`, t));
}
function xn(e, t) {
  for (qc[e] = t, e = 0; e < t.length; e++) Kc.add(t[e]);
}
function Sn(e) {
  return Yc.call(Qc, e) ? !0 : Yc.call(Zc, e) ? !1 : Xc.test(e) ? (Qc[e] = !0) : ((Zc[e] = !0), !1);
}
function Cn(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case `function`:
    case `symbol`:
      return !0;
    case `boolean`:
      return r
        ? !1
        : n === null
          ? ((e = e.toLowerCase().slice(0, 5)), e !== `data-` && e !== `aria-`)
          : !n.acceptsBooleans;
    default:
      return !1;
  }
}
function wn(e, t, n, r) {
  if (t == null || Cn(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return !1 === t;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function T(e, t, n, r, i, a, o) {
  ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = i),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = a),
    (this.removeEmptyString = o));
}
function Tn(e) {
  return e[1].toUpperCase();
}
function En(e, t, n, r) {
  var i = N.hasOwnProperty(t) ? N[t] : null;
  (i === null
    ? r || !(2 < t.length) || (t[0] !== `o` && t[0] !== `O`) || (t[1] !== `n` && t[1] !== `N`)
    : i.type !== 0) &&
    (wn(t, n, i, r) && (n = null),
    r || i === null
      ? Sn(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, `` + n))
      : i.mustUseProperty
        ? (e[i.propertyName] = n === null ? i.type !== 3 && `` : n)
        : ((t = i.attributeName),
          (r = i.attributeNamespace),
          n === null
            ? e.removeAttribute(t)
            : ((i = i.type),
              (n = i === 3 || (i === 4 && !0 === n) ? `` : `` + n),
              r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
function Dn(e) {
  return typeof e != `object` || !e
    ? null
    : ((e = (ml && e[ml]) || e[`@@iterator`]), typeof e == `function` ? e : null);
}
function On(e) {
  if (hl === void 0)
    try {
      throw Error();
    } catch (e) {
      var t = e.stack.trim().match(/\n( *(at )?)/);
      hl = (t && t[1]) || ``;
    }
  return (
    `
` +
    hl +
    e
  );
}
function kn(e, t) {
  if (!e || gl) return ``;
  gl = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t) {
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == `object` && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (e) {
          var r = e;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (e) {
          r = e;
        }
        e.call(t.prototype);
      }
    } else {
      try {
        throw Error();
      } catch (e) {
        r = e;
      }
      e();
    }
  } catch (t) {
    if (t && r && typeof t.stack == `string`) {
      for (
        var i = t.stack.split(`
`),
          a = r.stack.split(`
`),
          o = i.length - 1,
          s = a.length - 1;
        1 <= o && 0 <= s && i[o] !== a[s];
      )
        s--;
      for (; 1 <= o && 0 <= s; o--, s--)
        if (i[o] !== a[s]) {
          if (o !== 1 || s !== 1)
            do
              if ((o--, s--, 0 > s || i[o] !== a[s])) {
                var c =
                  `
` + i[o].replace(` at new `, ` at `);
                return (
                  e.displayName &&
                    c.includes(`<anonymous>`) &&
                    (c = c.replace(`<anonymous>`, e.displayName)),
                  c
                );
              }
            while (1 <= o && 0 <= s);
          break;
        }
    }
  } finally {
    ((gl = !1), (Error.prepareStackTrace = n));
  }
  return (e = e ? e.displayName || e.name : ``) ? On(e) : ``;
}
function An(e) {
  switch (e.tag) {
    case 5:
      return On(e.type);
    case 16:
      return On(`Lazy`);
    case 13:
      return On(`Suspense`);
    case 19:
      return On(`SuspenseList`);
    case 0:
    case 2:
    case 15:
      return ((e = kn(e.type, !1)), e);
    case 11:
      return ((e = kn(e.type.render, !1)), e);
    case 1:
      return ((e = kn(e.type, !0)), e);
    default:
      return ``;
  }
}
function jn(e) {
  if (e == null) return null;
  if (typeof e == `function`) return e.displayName || e.name || null;
  if (typeof e == `string`) return e;
  switch (e) {
    case rl:
      return `Fragment`;
    case nl:
      return `Portal`;
    case al:
      return `Profiler`;
    case il:
      return `StrictMode`;
    case ll:
      return `Suspense`;
    case ul:
      return `SuspenseList`;
  }
  if (typeof e == `object`)
    switch (e.$$typeof) {
      case sl:
        return (e.displayName || `Context`) + `.Consumer`;
      case ol:
        return (e._context.displayName || `Context`) + `.Provider`;
      case cl:
        var t = e.render;
        return (
          (e = e.displayName),
          (e ||=
            ((e = t.displayName || t.name || ``),
            e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`)),
          e
        );
      case dl:
        return ((t = e.displayName || null), t === null ? jn(e.type) || `Memo` : t);
      case fl:
        ((t = e._payload), (e = e._init));
        try {
          return jn(e(t));
        } catch {}
    }
  return null;
}
function Mn(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return `Cache`;
    case 9:
      return (t.displayName || `Context`) + `.Consumer`;
    case 10:
      return (t._context.displayName || `Context`) + `.Provider`;
    case 18:
      return `DehydratedFragment`;
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ``),
        t.displayName || (e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`)
      );
    case 7:
      return `Fragment`;
    case 5:
      return t;
    case 4:
      return `Portal`;
    case 3:
      return `Root`;
    case 6:
      return `Text`;
    case 16:
      return jn(t);
    case 8:
      return t === il ? `StrictMode` : `Mode`;
    case 22:
      return `Offscreen`;
    case 12:
      return `Profiler`;
    case 21:
      return `Scope`;
    case 13:
      return `Suspense`;
    case 19:
      return `SuspenseList`;
    case 25:
      return `TracingMarker`;
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == `function`) return t.displayName || t.name || null;
      if (typeof t == `string`) return t;
  }
  return null;
}
function Nn(e) {
  switch (typeof e) {
    case `boolean`:
    case `number`:
    case `string`:
    case `undefined`:
    case `object`:
      return e;
    default:
      return ``;
  }
}
function Pn(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === `input` && (t === `checkbox` || t === `radio`);
}
function Fn(e) {
  var t = Pn(e) ? `checked` : `value`,
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = `` + e[t];
  if (
    !e.hasOwnProperty(t) &&
    n !== void 0 &&
    typeof n.get == `function` &&
    typeof n.set == `function`
  ) {
    var i = n.get,
      a = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return i.call(this);
        },
        set: function (e) {
          ((r = `` + e), a.call(this, e));
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (e) {
          r = `` + e;
        },
        stopTracking: function () {
          ((e._valueTracker = null), delete e[t]);
        },
      }
    );
  }
}
function In(e) {
  e._valueTracker ||= Fn(e);
}
function Ln(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = ``;
  return (
    e && (r = Pn(e) ? (e.checked ? `true` : `false`) : e.value),
    (e = r),
    e !== n && (t.setValue(e), !0)
  );
}
function Rn(e) {
  if (((e ||= typeof document < `u` ? document : void 0), e === void 0)) return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function zn(e, t) {
  var n = t.checked;
  return P({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function Bn(e, t) {
  var n = t.defaultValue == null ? `` : t.defaultValue,
    r = t.checked == null ? t.defaultChecked : t.checked;
  ((n = Nn(t.value == null ? n : t.value)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled: t.type === `checkbox` || t.type === `radio` ? t.checked != null : t.value != null,
    }));
}
function Vn(e, t) {
  ((t = t.checked), t != null && En(e, `checked`, t, !1));
}
function Hn(e, t) {
  Vn(e, t);
  var n = Nn(t.value),
    r = t.type;
  if (n != null)
    r === `number`
      ? ((n === 0 && e.value === ``) || e.value != n) && (e.value = `` + n)
      : e.value !== `` + n && (e.value = `` + n);
  else if (r === `submit` || r === `reset`) {
    e.removeAttribute(`value`);
    return;
  }
  (t.hasOwnProperty(`value`)
    ? Wn(e, t.type, n)
    : t.hasOwnProperty(`defaultValue`) && Wn(e, t.type, Nn(t.defaultValue)),
    t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked));
}
function Un(e, t, n) {
  if (t.hasOwnProperty(`value`) || t.hasOwnProperty(`defaultValue`)) {
    var r = t.type;
    if (!((r !== `submit` && r !== `reset`) || (t.value !== void 0 && t.value !== null))) return;
    ((t = `` + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t));
  }
  ((n = e.name),
    n !== `` && (e.name = ``),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== `` && (e.name = n));
}
function Wn(e, t, n) {
  (t === `number` && Rn(e.ownerDocument) === e) ||
    (n == null
      ? (e.defaultValue = `` + e._wrapperState.initialValue)
      : e.defaultValue !== `` + n && (e.defaultValue = `` + n));
}
function Gn(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var i = 0; i < n.length; i++) t[`$` + n[i]] = !0;
    for (n = 0; n < e.length; n++)
      ((i = t.hasOwnProperty(`$` + e[n].value)),
        e[n].selected !== i && (e[n].selected = i),
        i && r && (e[n].defaultSelected = !0));
  } else {
    for (n = `` + Nn(n), t = null, i = 0; i < e.length; i++) {
      if (e[i].value === n) {
        ((e[i].selected = !0), r && (e[i].defaultSelected = !0));
        return;
      }
      t !== null || e[i].disabled || (t = e[i]);
    }
    t !== null && (t.selected = !0);
  }
}
function Kn(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(w(91));
  return P({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: `` + e._wrapperState.initialValue,
  });
}
function qn(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(w(92));
      if (_l(n)) {
        if (1 < n.length) throw Error(w(93));
        n = n[0];
      }
      t = n;
    }
    ((t ??= ``), (n = t));
  }
  e._wrapperState = { initialValue: Nn(n) };
}
function Jn(e, t) {
  var n = Nn(t.value),
    r = Nn(t.defaultValue);
  (n != null &&
    ((n = `` + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = `` + r));
}
function Yn(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== `` && t !== null && (e.value = t);
}
function Xn(e) {
  switch (e) {
    case `svg`:
      return `http://www.w3.org/2000/svg`;
    case `math`:
      return `http://www.w3.org/1998/Math/MathML`;
    default:
      return `http://www.w3.org/1999/xhtml`;
  }
}
function Zn(e, t) {
  return e == null || e === `http://www.w3.org/1999/xhtml`
    ? Xn(t)
    : e === `http://www.w3.org/2000/svg` && t === `foreignObject`
      ? `http://www.w3.org/1999/xhtml`
      : e;
}
function Qn(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
function $n(e, t, n) {
  return t == null || typeof t == `boolean` || t === ``
    ? ``
    : n || typeof t != `number` || t === 0 || (bl.hasOwnProperty(e) && bl[e])
      ? (`` + t).trim()
      : t + `px`;
}
function er(e, t) {
  for (var n in ((e = e.style), t))
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf(`--`) === 0,
        i = $n(n, t[n], r);
      (n === `float` && (n = `cssFloat`), r ? e.setProperty(n, i) : (e[n] = i));
    }
}
function tr(e, t) {
  if (t) {
    if (Sl[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(w(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(w(60));
      if (typeof t.dangerouslySetInnerHTML != `object` || !(`__html` in t.dangerouslySetInnerHTML))
        throw Error(w(61));
    }
    if (t.style != null && typeof t.style != `object`) throw Error(w(62));
  }
}
function nr(e, t) {
  if (e.indexOf(`-`) === -1) return typeof t.is == `string`;
  switch (e) {
    case `annotation-xml`:
    case `color-profile`:
    case `font-face`:
    case `font-face-src`:
    case `font-face-uri`:
    case `font-face-format`:
    case `font-face-name`:
    case `missing-glyph`:
      return !1;
    default:
      return !0;
  }
}
function rr(e) {
  return (
    (e = e.target || e.srcElement || r),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
function ir(e) {
  if ((e = Ki(e))) {
    if (typeof wl != `function`) throw Error(w(280));
    var t = e.stateNode;
    t && ((t = Ji(t)), wl(e.stateNode, e.type, t));
  }
}
function ar(e) {
  Tl ? (El ? El.push(e) : (El = [e])) : (Tl = e);
}
function or() {
  if (Tl) {
    var e = Tl,
      t = El;
    if (((El = Tl = null), ir(e), t)) for (e = 0; e < t.length; e++) ir(t[e]);
  }
}
function sr(e, t) {
  return e(t);
}
function cr() {}
function lr(e, t, n) {
  if (Dl) return e(t, n);
  Dl = !0;
  try {
    return sr(e, t, n);
  } finally {
    ((Dl = !1), (Tl !== null || El !== null) && (cr(), or()));
  }
}
function ur(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Ji(n);
  if (r === null) return null;
  switch (((n = r[t]), t)) {
    case `onClick`:
    case `onClickCapture`:
    case `onDoubleClick`:
    case `onDoubleClickCapture`:
    case `onMouseDown`:
    case `onMouseDownCapture`:
    case `onMouseMove`:
    case `onMouseMoveCapture`:
    case `onMouseUp`:
    case `onMouseUpCapture`:
    case `onMouseEnter`:
      ((r = !r.disabled) ||
        ((e = e.type), (r = e !== `button` && e !== `input` && e !== `select` && e !== `textarea`)),
        (e = !r));
      break;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != `function`) throw Error(w(231, t, typeof n));
  return n;
}
function dr(e, t, n, r, i, a, o, s, c) {
  var l = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, l);
  } catch (e) {
    this.onError(e);
  }
}
function fr(e, t, n, r, i, a, o, s, c) {
  ((Al = !1), (jl = null), dr.apply(Pl, arguments));
}
function pr(e, t, n, r, i, a, o, s, c) {
  if ((fr.apply(this, arguments), Al)) {
    if (!Al) throw Error(w(198));
    var l = jl;
    ((Al = !1), (jl = null), Ml || ((Ml = !0), (Nl = l)));
  }
}
function mr(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return;) t = t.return;
  else {
    e = t;
    do ((t = e), t.flags & 4098 && (n = t.return), (e = t.return));
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function hr(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if ((t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)), t !== null))
      return t.dehydrated;
  }
  return null;
}
function gr(e) {
  if (mr(e) !== e) throw Error(w(188));
}
function _r(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = mr(e)), t === null)) throw Error(w(188));
    return t === e ? e : null;
  }
  for (var n = e, r = t; ;) {
    var i = n.return;
    if (i === null) break;
    var a = i.alternate;
    if (a === null) {
      if (((r = i.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (i.child === a.child) {
      for (a = i.child; a;) {
        if (a === n) return (gr(i), e);
        if (a === r) return (gr(i), t);
        a = a.sibling;
      }
      throw Error(w(188));
    }
    if (n.return !== r.return) ((n = i), (r = a));
    else {
      for (var o = !1, s = i.child; s;) {
        if (s === n) {
          ((o = !0), (n = i), (r = a));
          break;
        }
        if (s === r) {
          ((o = !0), (r = i), (n = a));
          break;
        }
        s = s.sibling;
      }
      if (!o) {
        for (s = a.child; s;) {
          if (s === n) {
            ((o = !0), (n = a), (r = i));
            break;
          }
          if (s === r) {
            ((o = !0), (r = a), (n = i));
            break;
          }
          s = s.sibling;
        }
        if (!o) throw Error(w(189));
      }
    }
    if (n.alternate !== r) throw Error(w(190));
  }
  if (n.tag !== 3) throw Error(w(188));
  return n.stateNode.current === n ? e : t;
}
function vr(e) {
  return ((e = _r(e)), e === null ? null : yr(e));
}
function yr(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null;) {
    var t = yr(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
function br(e) {
  if (Kl && typeof Kl.onCommitFiberRoot == `function`)
    try {
      Kl.onCommitFiberRoot(Gl, e, void 0, (e.current.flags & 128) == 128);
    } catch {}
}
function xr(e) {
  return ((e >>>= 0), e === 0 ? 32 : (31 - ((Jl(e) / Yl) | 0)) | 0);
}
function Sr(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 0x7c00000;
    case 0x8000000:
      return 0x8000000;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 0x40000000:
      return 0x40000000;
    default:
      return e;
  }
}
function Cr(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    i = e.suspendedLanes,
    a = e.pingedLanes,
    o = n & 0xfffffff;
  if (o !== 0) {
    var s = o & ~i;
    s === 0 ? ((a &= o), a !== 0 && (r = Sr(a))) : (r = Sr(s));
  } else ((o = n & ~i), o === 0 ? a !== 0 && (r = Sr(a)) : (r = Sr(o)));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    (t & i) === 0 &&
    ((i = r & -r), (a = t & -t), i >= a || (i === 16 && a & 4194240))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t;)
      ((n = 31 - ql(t)), (i = 1 << n), (r |= e[n]), (t &= ~i));
  return r;
}
function wr(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    default:
      return -1;
  }
}
function Tr(e, t) {
  for (
    var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes;
    0 < a;
  ) {
    var o = 31 - ql(a),
      s = 1 << o,
      c = i[o];
    (c === -1
      ? ((s & n) !== 0 && (s & r) === 0) || (i[o] = wr(s, t))
      : c <= t && (e.expiredLanes |= s),
      (a &= ~s));
  }
}
function Er(e) {
  return ((e = e.pendingLanes & -0x40000001), e === 0 ? (e & 0x40000000 ? 0x40000000 : 0) : e);
}
function Dr() {
  var e = Xl;
  return ((Xl <<= 1), !(Xl & 4194240) && (Xl = 64), e);
}
function Or(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function kr(e, t, n) {
  ((e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - ql(t)),
    (e[t] = n));
}
function Ar(e, t) {
  var n = e.pendingLanes & ~t;
  ((e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements));
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n;) {
    var i = 31 - ql(n),
      a = 1 << i;
    ((t[i] = 0), (r[i] = -1), (e[i] = -1), (n &= ~a));
  }
}
function jr(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n;) {
    var r = 31 - ql(n),
      i = 1 << r;
    ((i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i));
  }
}
function Mr(e) {
  return ((e &= -e), 1 < e ? (4 < e ? (e & 0xfffffff ? 16 : 536870912) : 4) : 1);
}
function Nr(e, t) {
  switch (e) {
    case `focusin`:
    case `focusout`:
      au = null;
      break;
    case `dragenter`:
    case `dragleave`:
      ou = null;
      break;
    case `mouseover`:
    case `mouseout`:
      su = null;
      break;
    case `pointerover`:
    case `pointerout`:
      cu.delete(t.pointerId);
      break;
    case `gotpointercapture`:
    case `lostpointercapture`:
      lu.delete(t.pointerId);
  }
}
function Pr(e, t, n, r, i, a) {
  return e === null || e.nativeEvent !== a
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: a,
        targetContainers: [i],
      }),
      t !== null && ((t = Ki(t)), t !== null && $l(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      i !== null && t.indexOf(i) === -1 && t.push(i),
      e);
}
function Fr(e, t, n, r, i) {
  switch (t) {
    case `focusin`:
      return ((au = Pr(au, e, t, n, r, i)), !0);
    case `dragenter`:
      return ((ou = Pr(ou, e, t, n, r, i)), !0);
    case `mouseover`:
      return ((su = Pr(su, e, t, n, r, i)), !0);
    case `pointerover`:
      var a = i.pointerId;
      return (cu.set(a, Pr(cu.get(a) || null, e, t, n, r, i)), !0);
    case `gotpointercapture`:
      return ((a = i.pointerId), lu.set(a, Pr(lu.get(a) || null, e, t, n, r, i)), !0);
  }
  return !1;
}
function Ir(e) {
  var t = Gi(e.target);
  if (t !== null) {
    var n = mr(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = hr(n)), t !== null)) {
          ((e.blockedOn = t),
            nu(e.priority, function () {
              eu(n);
            }));
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Lr(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length;) {
    var n = Gr(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n !== null) return ((t = Ki(n)), t !== null && $l(t), (e.blockedOn = n), !1);
    n = e.nativeEvent;
    var r = new n.constructor(n.type, n);
    ((Cl = r), n.target.dispatchEvent(r), (Cl = null), t.shift());
  }
  return !0;
}
function Rr(e, t, n) {
  Lr(e) && n.delete(t);
}
function zr() {
  ((ru = !1),
    au !== null && Lr(au) && (au = null),
    ou !== null && Lr(ou) && (ou = null),
    su !== null && Lr(su) && (su = null),
    cu.forEach(Rr),
    lu.forEach(Rr));
}
function Br(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    ru || ((ru = !0), Gc.unstable_scheduleCallback(Gc.unstable_NormalPriority, zr)));
}
function Vr(e) {
  function t(t) {
    return Br(t, e);
  }
  if (0 < iu.length) {
    Br(iu[0], e);
    for (var n = 1; n < iu.length; n++) {
      var r = iu[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    au !== null && Br(au, e),
      ou !== null && Br(ou, e),
      su !== null && Br(su, e),
      cu.forEach(t),
      lu.forEach(t),
      n = 0;
    n < uu.length;
    n++
  )
    ((r = uu[n]), r.blockedOn === e && (r.blockedOn = null));
  for (; 0 < uu.length && ((n = uu[0]), n.blockedOn === null);)
    (Ir(n), n.blockedOn === null && uu.shift());
}
function Hr(e, t, n, r) {
  var i = I,
    a = fu.transition;
  fu.transition = null;
  try {
    ((I = 1), Wr(e, t, n, r));
  } finally {
    ((I = i), (fu.transition = a));
  }
}
function Ur(e, t, n, r) {
  var i = I,
    a = fu.transition;
  fu.transition = null;
  try {
    ((I = 4), Wr(e, t, n, r));
  } finally {
    ((I = i), (fu.transition = a));
  }
}
function Wr(e, t, n, r) {
  if (pu) {
    var i = Gr(e, t, n, r);
    if (i === null) (Mi(e, t, r, mu, n), Nr(e, r));
    else if (Fr(i, e, t, n, r)) r.stopPropagation();
    else if ((Nr(e, r), t & 4 && -1 < du.indexOf(e))) {
      for (; i !== null;) {
        var a = Ki(i);
        if ((a !== null && Ql(a), (a = Gr(e, t, n, r)), a === null && Mi(e, t, r, mu, n), a === i))
          break;
        i = a;
      }
      i !== null && r.stopPropagation();
    } else Mi(e, t, r, null, n);
  }
}
function Gr(e, t, n, r) {
  if (((mu = null), (e = rr(r)), (e = Gi(e)), e !== null)) {
    if (((t = mr(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = hr(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  }
  return ((mu = e), null);
}
function Kr(e) {
  switch (e) {
    case `cancel`:
    case `click`:
    case `close`:
    case `contextmenu`:
    case `copy`:
    case `cut`:
    case `auxclick`:
    case `dblclick`:
    case `dragend`:
    case `dragstart`:
    case `drop`:
    case `focusin`:
    case `focusout`:
    case `input`:
    case `invalid`:
    case `keydown`:
    case `keypress`:
    case `keyup`:
    case `mousedown`:
    case `mouseup`:
    case `paste`:
    case `pause`:
    case `play`:
    case `pointercancel`:
    case `pointerdown`:
    case `pointerup`:
    case `ratechange`:
    case `reset`:
    case `resize`:
    case `seeked`:
    case `submit`:
    case `touchcancel`:
    case `touchend`:
    case `touchstart`:
    case `volumechange`:
    case `change`:
    case `selectionchange`:
    case `textInput`:
    case `compositionstart`:
    case `compositionend`:
    case `compositionupdate`:
    case `beforeblur`:
    case `afterblur`:
    case `beforeinput`:
    case `blur`:
    case `fullscreenchange`:
    case `focus`:
    case `hashchange`:
    case `popstate`:
    case `select`:
    case `selectstart`:
      return 1;
    case `drag`:
    case `dragenter`:
    case `dragexit`:
    case `dragleave`:
    case `dragover`:
    case `mousemove`:
    case `mouseout`:
    case `mouseover`:
    case `pointermove`:
    case `pointerout`:
    case `pointerover`:
    case `scroll`:
    case `toggle`:
    case `touchmove`:
    case `wheel`:
    case `mouseenter`:
    case `mouseleave`:
    case `pointerenter`:
    case `pointerleave`:
      return 4;
    case `message`:
      switch (zl()) {
        case Bl:
          return 1;
        case Vl:
          return 4;
        case Hl:
        case Ul:
          return 16;
        case Wl:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
function qr() {
  if (_u) return _u;
  var e,
    t,
    n = gu,
    r = n.length,
    i = `value` in hu ? hu.value : hu.textContent,
    a = i.length;
  for (e = 0; e < r && n[e] === i[e]; e++);
  var o = r - e;
  for (t = 1; t <= o && n[r - t] === i[a - t]; t++);
  return (_u = i.slice(e, 1 < t ? 1 - t : void 0));
}
function Jr(e) {
  var t = e.keyCode;
  return (
    `charCode` in e ? ((e = e.charCode), e === 0 && t === 13 && (e = 13)) : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function Yr() {
  return !0;
}
function Xr() {
  return !1;
}
function Zr(e) {
  function t(t, n, r, i, a) {
    for (var o in ((this._reactName = t),
    (this._targetInst = r),
    (this.type = n),
    (this.nativeEvent = i),
    (this.target = a),
    (this.currentTarget = null),
    e))
      e.hasOwnProperty(o) && ((t = e[o]), (this[o] = t ? t(i) : i[o]));
    return (
      (this.isDefaultPrevented = (
        i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented
      )
        ? Yr
        : Xr),
      (this.isPropagationStopped = Xr),
      this
    );
  }
  return (
    P(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var e = this.nativeEvent;
        e &&
          (e.preventDefault
            ? e.preventDefault()
            : typeof e.returnValue != `unknown` && (e.returnValue = !1),
          (this.isDefaultPrevented = Yr));
      },
      stopPropagation: function () {
        var e = this.nativeEvent;
        e &&
          (e.stopPropagation
            ? e.stopPropagation()
            : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0),
          (this.isPropagationStopped = Yr));
      },
      persist: function () {},
      isPersistent: Yr,
    }),
    t
  );
}
function Qr(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : !!(e = Pu[e]) && !!t[e];
}
function $r() {
  return Qr;
}
function ei(e, t) {
  switch (e) {
    case `keyup`:
      return Bu.indexOf(t.keyCode) !== -1;
    case `keydown`:
      return t.keyCode !== 229;
    case `keypress`:
    case `mousedown`:
    case `focusout`:
      return !0;
    default:
      return !1;
  }
}
function ti(e) {
  return ((e = e.detail), typeof e == `object` && `data` in e ? e.data : null);
}
function ni(e, t) {
  switch (e) {
    case `compositionend`:
      return ti(t);
    case `keypress`:
      return t.which === 32 ? ((Ku = !0), Gu) : null;
    case `textInput`:
      return ((e = t.data), e === Gu && Ku ? null : e);
    default:
      return null;
  }
}
function ri(e, t) {
  if (qu)
    return e === `compositionend` || (!Vu && ei(e, t))
      ? ((e = qr()), (_u = gu = hu = null), (qu = !1), e)
      : null;
  switch (e) {
    case `paste`:
      return null;
    case `keypress`:
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case `compositionend`:
      return Wu && t.locale !== `ko` ? null : t.data;
    default:
      return null;
  }
}
function ii(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === `input` ? !!Ju[e.type] : t === `textarea`;
}
function ai(e, t, n, r) {
  (ar(r),
    (t = Pi(t, `onChange`)),
    0 < t.length &&
      ((n = new Su(`onChange`, `change`, null, n, r)), e.push({ event: n, listeners: t })));
}
function oi(e) {
  Oi(e, 0);
}
function si(e) {
  if (Ln(qi(e))) return e;
}
function ci(e, t) {
  if (e === `change`) return t;
}
function li() {
  Yu && (Yu.detachEvent(`onpropertychange`, ui), (Xu = Yu = null));
}
function ui(e) {
  if (e.propertyName === `value` && si(Xu)) {
    var t = [];
    (ai(t, Xu, e, rr(e)), lr(oi, t));
  }
}
function di(e, t, n) {
  e === `focusin`
    ? (li(), (Yu = t), (Xu = n), Yu.attachEvent(`onpropertychange`, ui))
    : e === `focusout` && li();
}
function fi(e) {
  if (e === `selectionchange` || e === `keyup` || e === `keydown`) return si(Xu);
}
function pi(e, t) {
  if (e === `click`) return si(t);
}
function mi(e, t) {
  if (e === `input` || e === `change`) return si(t);
}
function hi(e, t) {
  return (e === t && (e !== 0 || 1 / e == 1 / t)) || (e !== e && t !== t);
}
function gi(e, t) {
  if (td(e, t)) return !0;
  if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var i = n[r];
    if (!Yc.call(t, i) || !td(e[i], t[i])) return !1;
  }
  return !0;
}
function _i(e) {
  for (; e && e.firstChild;) e = e.firstChild;
  return e;
}
function vi(e, t) {
  var n = _i(e);
  e = 0;
  for (var r; n;) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t)) return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n;) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = _i(n);
  }
}
function yi(e, t) {
  return (
    !(!e || !t) &&
    (e === t ||
      ((!e || e.nodeType !== 3) &&
        (t && t.nodeType === 3
          ? yi(e, t.parentNode)
          : `contains` in e
            ? e.contains(t)
            : !!e.compareDocumentPosition && !!(e.compareDocumentPosition(t) & 16))))
  );
}
function bi() {
  for (var e = r, t = Rn(); t instanceof e.HTMLIFrameElement;) {
    try {
      var n = typeof t.contentWindow.location.href == `string`;
    } catch {
      n = !1;
    }
    if (!n) break;
    ((e = t.contentWindow), (t = Rn(e.document)));
  }
  return t;
}
function xi(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === `input` &&
      (e.type === `text` ||
        e.type === `search` ||
        e.type === `tel` ||
        e.type === `url` ||
        e.type === `password`)) ||
      t === `textarea` ||
      e.contentEditable === `true`)
  );
}
function Si(e) {
  var t = bi(),
    n = e.focusedElem,
    i = e.selectionRange;
  if (t !== n && n && n.ownerDocument && yi(n.ownerDocument.documentElement, n)) {
    if (i !== null && xi(n)) {
      if (((t = i.start), (e = i.end), e === void 0 && (e = t), `selectionStart` in n))
        ((n.selectionStart = t), (n.selectionEnd = Math.min(e, n.value.length)));
      else if (((e = ((t = n.ownerDocument || document) && t.defaultView) || r), e.getSelection)) {
        e = e.getSelection();
        var a = n.textContent.length,
          o = Math.min(i.start, a);
        ((i = i.end === void 0 ? o : Math.min(i.end, a)),
          !e.extend && o > i && ((a = i), (i = o), (o = a)),
          (a = vi(n, o)));
        var s = vi(n, i);
        a &&
          s &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== a.node ||
            e.anchorOffset !== a.offset ||
            e.focusNode !== s.node ||
            e.focusOffset !== s.offset) &&
          ((t = t.createRange()),
          t.setStart(a.node, a.offset),
          e.removeAllRanges(),
          o > i
            ? (e.addRange(t), e.extend(s.node, s.offset))
            : (t.setEnd(s.node, s.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode);)
      e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == `function` && n.focus(), n = 0; n < t.length; n++)
      ((e = t[n]), (e.element.scrollLeft = e.left), (e.element.scrollTop = e.top));
  }
}
function Ci(e, t, n) {
  var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  od ||
    rd == null ||
    rd !== Rn(i) ||
    ((i = rd),
    `selectionStart` in i && xi(i)
      ? (i = { start: i.selectionStart, end: i.selectionEnd })
      : ((i = ((i.ownerDocument && i.ownerDocument.defaultView) || r).getSelection()),
        (i = {
          anchorNode: i.anchorNode,
          anchorOffset: i.anchorOffset,
          focusNode: i.focusNode,
          focusOffset: i.focusOffset,
        })),
    (ad && gi(ad, i)) ||
      ((ad = i),
      (i = Pi(id, `onSelect`)),
      0 < i.length &&
        ((t = new Su(`onSelect`, `select`, null, t, n)),
        e.push({ event: t, listeners: i }),
        (t.target = rd))));
}
function wi(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n[`Webkit` + e] = `webkit` + t),
    (n[`Moz` + e] = `moz` + t),
    n
  );
}
function Ti(e) {
  if (cd[e]) return cd[e];
  if (!sd[e]) return e;
  var t,
    n = sd[e];
  for (t in n) if (n.hasOwnProperty(t) && t in ld) return (cd[e] = n[t]);
  return e;
}
function Ei(e, t) {
  (md.set(e, t), bn(t, [e]));
}
function Di(e, t, n) {
  var r = e.type || `unknown-event`;
  ((e.currentTarget = n), pr(r, t, void 0, e), (e.currentTarget = null));
}
function Oi(e, t) {
  t = !!(t & 4);
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      i = r.event;
    r = r.listeners;
    e: {
      var a = void 0;
      if (t)
        for (var o = r.length - 1; 0 <= o; o--) {
          var s = r[o],
            c = s.instance,
            l = s.currentTarget;
          if (((s = s.listener), c !== a && i.isPropagationStopped())) break e;
          (Di(i, s, l), (a = c));
        }
      else
        for (o = 0; o < r.length; o++) {
          if (
            ((s = r[o]),
            (c = s.instance),
            (l = s.currentTarget),
            (s = s.listener),
            c !== a && i.isPropagationStopped())
          )
            break e;
          (Di(i, s, l), (a = c));
        }
    }
  }
  if (Ml) throw ((e = Nl), (Ml = !1), (Nl = null), e);
}
function E(e, t) {
  var n = t[Nd];
  n === void 0 && (n = t[Nd] = /* @__PURE__ */ new Set());
  var r = e + `__bubble`;
  n.has(r) || (ji(t, e, 2, !1), n.add(r));
}
function ki(e, t, n) {
  var r = 0;
  (t && (r |= 4), ji(n, e, r, t));
}
function Ai(e) {
  if (!e[bd]) {
    ((e[bd] = !0),
      Kc.forEach(function (t) {
        t !== `selectionchange` && (yd.has(t) || ki(t, !1, e), ki(t, !0, e));
      }));
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[bd] || ((t[bd] = !0), ki(`selectionchange`, !1, t));
  }
}
function ji(e, t, n, r) {
  switch (Kr(t)) {
    case 1:
      var i = Hr;
      break;
    case 4:
      i = Ur;
      break;
    default:
      i = Wr;
  }
  ((n = i.bind(null, t, n, e)),
    (i = void 0),
    !Ol || (t !== `touchstart` && t !== `touchmove` && t !== `wheel`) || (i = !0),
    r
      ? i === void 0
        ? e.addEventListener(t, n, !0)
        : e.addEventListener(t, n, { capture: !0, passive: i })
      : i === void 0
        ? e.addEventListener(t, n, !1)
        : e.addEventListener(t, n, { passive: i }));
}
function Mi(e, t, n, i, a) {
  var o = i;
  if (!(t & 1) && !(t & 2) && i !== null)
    e: for (;;) {
      if (i === null) return;
      var s = i.tag;
      if (s === 3 || s === 4) {
        var c = i.stateNode.containerInfo;
        if (c === a || (c.nodeType === 8 && c.parentNode === a)) break;
        if (s === 4)
          for (s = i.return; s !== null;) {
            var l = s.tag;
            if (
              (l === 3 || l === 4) &&
              ((l = s.stateNode.containerInfo), l === a || (l.nodeType === 8 && l.parentNode === a))
            )
              return;
            s = s.return;
          }
        for (; c !== null;) {
          if (((s = Gi(c)), s === null)) return;
          if (((l = s.tag), l === 5 || l === 6)) {
            i = o = s;
            continue e;
          }
          c = c.parentNode;
        }
      }
      i = i.return;
    }
  lr(function () {
    var i = o,
      a = rr(n),
      s = [];
    e: {
      var c = md.get(e);
      if (c !== void 0) {
        var l = Su,
          u = e;
        switch (e) {
          case `keypress`:
            if (Jr(n) === 0) break e;
          case `keydown`:
          case `keyup`:
            l = Fu;
            break;
          case `focusin`:
            ((u = `focus`), (l = Ou));
            break;
          case `focusout`:
            ((u = `blur`), (l = Ou));
            break;
          case `beforeblur`:
          case `afterblur`:
            l = Ou;
            break;
          case `click`:
            if (n.button === 2) break e;
          case `auxclick`:
          case `dblclick`:
          case `mousedown`:
          case `mousemove`:
          case `mouseup`:
          case `mouseout`:
          case `mouseover`:
          case `contextmenu`:
            l = Eu;
            break;
          case `drag`:
          case `dragend`:
          case `dragenter`:
          case `dragexit`:
          case `dragleave`:
          case `dragover`:
          case `dragstart`:
          case `drop`:
            l = Du;
            break;
          case `touchcancel`:
          case `touchend`:
          case `touchmove`:
          case `touchstart`:
            l = Lu;
            break;
          case ud:
          case dd:
          case fd:
            l = ku;
            break;
          case pd:
            l = Ru;
            break;
          case `scroll`:
            l = wu;
            break;
          case `wheel`:
            l = zu;
            break;
          case `copy`:
          case `cut`:
          case `paste`:
            l = Au;
            break;
          case `gotpointercapture`:
          case `lostpointercapture`:
          case `pointercancel`:
          case `pointerdown`:
          case `pointermove`:
          case `pointerout`:
          case `pointerover`:
          case `pointerup`:
            l = Iu;
        }
        var d = !!(t & 4),
          f = !d && e === `scroll`,
          p = d ? (c === null ? null : c + `Capture`) : c;
        d = [];
        for (var m, h = i; h !== null;) {
          m = h;
          var g = m.stateNode;
          if (
            (m.tag === 5 &&
              g !== null &&
              ((m = g), p !== null && ((g = ur(h, p)), g != null && d.push(Ni(h, g, m)))),
            f)
          )
            break;
          h = h.return;
        }
        0 < d.length && ((c = new l(c, u, null, n, a)), s.push({ event: c, listeners: d }));
      }
    }
    if (!(t & 7)) {
      if (
        ((c = e === `mouseover` || e === `pointerover`),
        (l = e === `mouseout` || e === `pointerout`),
        (!c || n === Cl || !(u = n.relatedTarget || n.fromElement) || (!Gi(u) && !u[Md])) &&
          (l || c) &&
          ((c = a.window === a ? a : (c = a.ownerDocument) ? c.defaultView || c.parentWindow : r),
          l
            ? ((u = n.relatedTarget || n.toElement),
              (l = i),
              (u = u ? Gi(u) : null),
              u !== null && ((f = mr(u)), u !== f || (u.tag !== 5 && u.tag !== 6)) && (u = null))
            : ((l = null), (u = i)),
          l !== u))
      ) {
        if (
          ((d = Eu),
          (g = `onMouseLeave`),
          (p = `onMouseEnter`),
          (h = `mouse`),
          (e !== `pointerout` && e !== `pointerover`) ||
            ((d = Iu), (g = `onPointerLeave`), (p = `onPointerEnter`), (h = `pointer`)),
          (f = l == null ? c : qi(l)),
          (m = u == null ? c : qi(u)),
          (c = new d(g, h + `leave`, l, n, a)),
          (c.target = f),
          (c.relatedTarget = m),
          (g = null),
          Gi(a) === i &&
            ((d = new d(p, h + `enter`, u, n, a)), (d.target = m), (d.relatedTarget = f), (g = d)),
          (f = g),
          l && u)
        )
          e: {
            for (d = l, p = u, h = 0, m = d; m; m = Fi(m)) h++;
            for (m = 0, g = p; g; g = Fi(g)) m++;
            for (; 0 < h - m;) ((d = Fi(d)), h--);
            for (; 0 < m - h;) ((p = Fi(p)), m--);
            for (; h--;) {
              if (d === p || (p !== null && d === p.alternate)) break e;
              ((d = Fi(d)), (p = Fi(p)));
            }
            d = null;
          }
        else d = null;
        (l !== null && Ii(s, c, l, d, !1), u !== null && f !== null && Ii(s, f, u, d, !0));
      }
      if (
        ((c = i ? qi(i) : r),
        (l = c.nodeName && c.nodeName.toLowerCase()),
        l === `select` || (l === `input` && c.type === `file`))
      )
        var _ = ci;
      else if (ii(c)) {
        if (Zu) _ = mi;
        else {
          _ = fi;
          var v = di;
        }
      } else
        (l = c.nodeName) &&
          l.toLowerCase() === `input` &&
          (c.type === `checkbox` || c.type === `radio`) &&
          (_ = pi);
      switch (
        ((_ &&= _(e, i))
          ? ai(s, _, n, a)
          : (v && v(e, c, i),
            e === `focusout` &&
              (v = c._wrapperState) &&
              v.controlled &&
              c.type === `number` &&
              Wn(c, `number`, c.value)),
        (v = i ? qi(i) : r),
        e)
      ) {
        case `focusin`:
          (ii(v) || v.contentEditable === `true`) && ((rd = v), (id = i), (ad = null));
          break;
        case `focusout`:
          ad = id = rd = null;
          break;
        case `mousedown`:
          od = !0;
          break;
        case `contextmenu`:
        case `mouseup`:
        case `dragend`:
          ((od = !1), Ci(s, n, a));
          break;
        case `selectionchange`:
          if (nd) break;
        case `keydown`:
        case `keyup`:
          Ci(s, n, a);
      }
      var y;
      if (Vu)
        e: {
          switch (e) {
            case `compositionstart`:
              var b = `onCompositionStart`;
              break e;
            case `compositionend`:
              b = `onCompositionEnd`;
              break e;
            case `compositionupdate`:
              b = `onCompositionUpdate`;
              break e;
          }
          b = void 0;
        }
      else
        qu
          ? ei(e, n) && (b = `onCompositionEnd`)
          : e === `keydown` && n.keyCode === 229 && (b = `onCompositionStart`);
      (b &&
        (Wu &&
          n.locale !== `ko` &&
          (qu || b !== `onCompositionStart`
            ? b === `onCompositionEnd` && qu && (y = qr())
            : ((hu = a), (gu = `value` in hu ? hu.value : hu.textContent), (qu = !0))),
        (v = Pi(i, b)),
        0 < v.length &&
          ((b = new ju(b, e, null, n, a)),
          s.push({ event: b, listeners: v }),
          y ? (b.data = y) : ((y = ti(n)), y !== null && (b.data = y)))),
        (y = Uu ? ni(e, n) : ri(e, n)) &&
          ((i = Pi(i, `onBeforeInput`)),
          0 < i.length &&
            ((a = new ju(`onBeforeInput`, `beforeinput`, null, n, a)),
            s.push({ event: a, listeners: i }),
            (a.data = y))));
    }
    Oi(s, t);
  });
}
function Ni(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Pi(e, t) {
  for (var n = t + `Capture`, r = []; e !== null;) {
    var i = e,
      a = i.stateNode;
    (i.tag === 5 &&
      a !== null &&
      ((i = a),
      (a = ur(e, n)),
      a != null && r.unshift(Ni(e, a, i)),
      (a = ur(e, t)),
      a != null && r.push(Ni(e, a, i))),
      (e = e.return));
  }
  return r;
}
function Fi(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Ii(e, t, n, r, i) {
  for (var a = t._reactName, o = []; n !== null && n !== r;) {
    var s = n,
      c = s.alternate,
      l = s.stateNode;
    if (c !== null && c === r) break;
    (s.tag === 5 &&
      l !== null &&
      ((s = l),
      i
        ? ((c = ur(n, a)), c != null && o.unshift(Ni(n, c, s)))
        : i || ((c = ur(n, a)), c != null && o.push(Ni(n, c, s)))),
      (n = n.return));
  }
  o.length !== 0 && e.push({ event: t, listeners: o });
}
function Li(e) {
  return (typeof e == `string` ? e : `` + e)
    .replace(
      xd,
      `
`
    )
    .replace(Sd, ``);
}
function Ri(e, t, n) {
  if (((t = Li(t)), Li(e) !== t && n)) throw Error(w(425));
}
function zi() {}
function Bi(e, t) {
  return (
    e === `textarea` ||
    e === `noscript` ||
    typeof t.children == `string` ||
    typeof t.children == `number` ||
    (typeof t.dangerouslySetInnerHTML == `object` &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
function Vi(e) {
  setTimeout(function () {
    throw e;
  });
}
function Hi(e, t) {
  var n = t,
    r = 0;
  do {
    var i = n.nextSibling;
    if ((e.removeChild(n), i && i.nodeType === 8)) {
      if (((n = i.data), n === `/$`)) {
        if (r === 0) {
          (e.removeChild(i), Vr(t));
          return;
        }
        r--;
      } else (n !== `$` && n !== `$?` && n !== `$!`) || r++;
    }
    n = i;
  } while (n);
  Vr(t);
}
function Ui(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === `$` || t === `$!` || t === `$?`)) break;
      if (t === `/$`) return null;
    }
  }
  return e;
}
function Wi(e) {
  e = e.previousSibling;
  for (var t = 0; e;) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === `$` || n === `$!` || n === `$?`) {
        if (t === 0) return e;
        t--;
      } else n === `/$` && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
function Gi(e) {
  var t = e[Ad];
  if (t) return t;
  for (var n = e.parentNode; n;) {
    if ((t = n[Md] || n[Ad])) {
      if (((n = t.alternate), t.child !== null || (n !== null && n.child !== null)))
        for (e = Wi(e); e !== null;) {
          if ((n = e[Ad])) return n;
          e = Wi(e);
        }
      return t;
    }
    ((e = n), (n = e.parentNode));
  }
  return null;
}
function Ki(e) {
  return (
    (e = e[Ad] || e[Md]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function qi(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(w(33));
}
function Ji(e) {
  return e[jd] || null;
}
function Yi(e) {
  return { current: e };
}
function D(e) {
  0 > Ld || ((e.current = Id[Ld]), (Id[Ld] = null), Ld--);
}
function O(e, t) {
  (Ld++, (Id[Ld] = e.current), (e.current = t));
}
function Xi(e, t) {
  var n = e.type.contextTypes;
  if (!n) return Rd;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var i,
    a = {};
  for (i in n) a[i] = t[i];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = a)),
    a
  );
}
function Zi(e) {
  return ((e = e.childContextTypes), e != null);
}
function Qi() {
  (D(R), D(L));
}
function $i(e, t, n) {
  if (L.current !== Rd) throw Error(w(168));
  (O(L, t), O(R, n));
}
function ea(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != `function`)) return n;
  for (var i in ((r = r.getChildContext()), r))
    if (!(i in t)) throw Error(w(108, Mn(e) || `Unknown`, i));
  return P({}, n, r);
}
function ta(e) {
  return (
    (e = ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || Rd),
    (zd = L.current),
    O(L, e),
    O(R, R.current),
    !0
  );
}
function na(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(w(169));
  (n
    ? ((e = ea(e, t, zd)), (r.__reactInternalMemoizedMergedChildContext = e), D(R), D(L), O(L, e))
    : D(R),
    O(R, n));
}
function ra(e) {
  Bd === null ? (Bd = [e]) : Bd.push(e);
}
function ia(e) {
  ((Vd = !0), ra(e));
}
function aa() {
  if (!Hd && Bd !== null) {
    Hd = !0;
    var e = 0,
      t = I;
    try {
      var n = Bd;
      for (I = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      ((Bd = null), (Vd = !1));
    } catch (t) {
      throw (Bd !== null && (Bd = Bd.slice(e + 1)), Fl(Bl, aa), t);
    } finally {
      ((I = t), (Hd = !1));
    }
  }
  return null;
}
function oa(e, t) {
  ((Ud[Wd++] = Kd), (Ud[Wd++] = Gd), (Gd = e), (Kd = t));
}
function sa(e, t, n) {
  ((qd[Jd++] = Xd), (qd[Jd++] = Zd), (qd[Jd++] = Yd), (Yd = e));
  var r = Xd;
  e = Zd;
  var i = 32 - ql(r) - 1;
  ((r &= ~(1 << i)), (n += 1));
  var a = 32 - ql(t) + i;
  if (30 < a) {
    var o = i - (i % 5);
    ((a = (r & ((1 << o) - 1)).toString(32)),
      (r >>= o),
      (i -= o),
      (Xd = (1 << (32 - ql(t) + i)) | (n << i) | r),
      (Zd = a + e));
  } else ((Xd = (1 << a) | (n << i) | r), (Zd = e));
}
function ca(e) {
  e.return !== null && (oa(e, 1), sa(e, 1, 0));
}
function la(e) {
  for (; e === Gd;) ((Gd = Ud[--Wd]), (Ud[Wd] = null), (Kd = Ud[--Wd]), (Ud[Wd] = null));
  for (; e === Yd;)
    ((Yd = qd[--Jd]),
      (qd[Jd] = null),
      (Zd = qd[--Jd]),
      (qd[Jd] = null),
      (Xd = qd[--Jd]),
      (qd[Jd] = null));
}
function ua(e, t) {
  var n = mc(5, null, null, 0);
  ((n.elementType = `DELETED`),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
}
function da(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t),
        t !== null && ((e.stateNode = t), (Qd = e), ($d = Ui(t.firstChild)), !0)
      );
    case 6:
      return (
        (t = e.pendingProps === `` || t.nodeType !== 3 ? null : t),
        t !== null && ((e.stateNode = t), (Qd = e), ($d = null), !0)
      );
    case 13:
      return (
        (t = t.nodeType === 8 ? t : null),
        t !== null &&
          ((n = Yd === null ? null : { id: Xd, overflow: Zd }),
          (e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 0x40000000 }),
          (n = mc(18, null, null, 0)),
          (n.stateNode = t),
          (n.return = e),
          (e.child = n),
          (Qd = e),
          ($d = null),
          !0)
      );
    default:
      return !1;
  }
}
function fa(e) {
  return !!(e.mode & 1) && !(e.flags & 128);
}
function pa(e) {
  if (z) {
    var t = $d;
    if (t) {
      var n = t;
      if (!da(e, t)) {
        if (fa(e)) throw Error(w(418));
        t = Ui(n.nextSibling);
        var r = Qd;
        t && da(e, t) ? ua(r, n) : ((e.flags = (e.flags & -4097) | 2), (z = !1), (Qd = e));
      }
    } else {
      if (fa(e)) throw Error(w(418));
      ((e.flags = (e.flags & -4097) | 2), (z = !1), (Qd = e));
    }
  }
}
function ma(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) e = e.return;
  Qd = e;
}
function ha(e) {
  if (e !== Qd) return !1;
  if (!z) return (ma(e), (z = !0), !1);
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type), (t = t !== `head` && t !== `body` && !Bi(e.type, e.memoizedProps))),
    (t &&= $d))
  ) {
    if (fa(e)) throw (ga(), Error(w(418)));
    for (; t;) (ua(e, t), (t = Ui(t.nextSibling)));
  }
  if ((ma(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e === null ? null : e.dehydrated), !e)) throw Error(w(317));
    e: {
      for (e = e.nextSibling, t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === `/$`) {
            if (t === 0) {
              $d = Ui(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== `$` && n !== `$!` && n !== `$?`) || t++;
        }
        e = e.nextSibling;
      }
      $d = null;
    }
  } else $d = Qd ? Ui(e.stateNode.nextSibling) : null;
  return !0;
}
function ga() {
  for (var e = $d; e;) e = Ui(e.nextSibling);
}
function _a() {
  (($d = Qd = null), (z = !1));
}
function va(e) {
  ef === null ? (ef = [e]) : ef.push(e);
}
function ya(e, t, n) {
  if (((e = n.ref), e !== null && typeof e != `function` && typeof e != `object`)) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(w(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(w(147, e));
      var i = r,
        a = `` + e;
      return t !== null && t.ref !== null && typeof t.ref == `function` && t.ref._stringRef === a
        ? t.ref
        : ((t = function (e) {
            var t = i.refs;
            e === null ? delete t[a] : (t[a] = e);
          }),
          (t._stringRef = a),
          t);
    }
    if (typeof e != `string`) throw Error(w(284));
    if (!n._owner) throw Error(w(290, e));
  }
  return e;
}
function ba(e, t) {
  throw (
    (e = Object.prototype.toString.call(t)),
    Error(
      w(31, e === `[object Object]` ? `object with keys {` + Object.keys(t).join(`, `) + `}` : e)
    )
  );
}
function xa(e) {
  return (0, e._init)(e._payload);
}
function Sa(e) {
  function t(t, n) {
    if (e) {
      var r = t.deletions;
      r === null ? ((t.deletions = [n]), (t.flags |= 16)) : r.push(n);
    }
  }
  function n(n, r) {
    if (!e) return null;
    for (; r !== null;) (t(n, r), (r = r.sibling));
    return null;
  }
  function r(e, t) {
    for (e = /* @__PURE__ */ new Map(); t !== null;)
      (t.key === null ? e.set(t.index, t) : e.set(t.key, t), (t = t.sibling));
    return e;
  }
  function i(e, t) {
    return ((e = _c(e, t)), (e.index = 0), (e.sibling = null), e);
  }
  function a(t, n, r) {
    return (
      (t.index = r),
      e
        ? ((r = t.alternate),
          r === null ? ((t.flags |= 2), n) : ((r = r.index), r < n ? ((t.flags |= 2), n) : r))
        : ((t.flags |= 1048576), n)
    );
  }
  function o(t) {
    return (e && t.alternate === null && (t.flags |= 2), t);
  }
  function s(e, t, n, r) {
    return t === null || t.tag !== 6
      ? ((t = xc(n, e.mode, r)), (t.return = e), t)
      : ((t = i(t, n)), (t.return = e), t);
  }
  function c(e, t, n, r) {
    var a = n.type;
    return a === rl
      ? u(e, t, n.props.children, r, n.key)
      : t !== null &&
          (t.elementType === a ||
            (typeof a == `object` && a && a.$$typeof === fl && xa(a) === t.type))
        ? ((r = i(t, n.props)), (r.ref = ya(e, t, n)), (r.return = e), r)
        : ((r = vc(n.type, n.key, n.props, null, e.mode, r)),
          (r.ref = ya(e, t, n)),
          (r.return = e),
          r);
  }
  function l(e, t, n, r) {
    return t === null ||
      t.tag !== 4 ||
      t.stateNode.containerInfo !== n.containerInfo ||
      t.stateNode.implementation !== n.implementation
      ? ((t = Sc(n, e.mode, r)), (t.return = e), t)
      : ((t = i(t, n.children || [])), (t.return = e), t);
  }
  function u(e, t, n, r, a) {
    return t === null || t.tag !== 7
      ? ((t = yc(n, e.mode, r, a)), (t.return = e), t)
      : ((t = i(t, n)), (t.return = e), t);
  }
  function d(e, t, n) {
    if ((typeof t == `string` && t !== ``) || typeof t == `number`)
      return ((t = xc(`` + t, e.mode, n)), (t.return = e), t);
    if (typeof t == `object` && t) {
      switch (t.$$typeof) {
        case tl:
          return (
            (n = vc(t.type, t.key, t.props, null, e.mode, n)),
            (n.ref = ya(e, null, t)),
            (n.return = e),
            n
          );
        case nl:
          return ((t = Sc(t, e.mode, n)), (t.return = e), t);
        case fl:
          return d(e, (0, t._init)(t._payload), n);
      }
      if (_l(t) || Dn(t)) return ((t = yc(t, e.mode, n, null)), (t.return = e), t);
      ba(e, t);
    }
    return null;
  }
  function f(e, t, n, r) {
    var i = t === null ? null : t.key;
    if ((typeof n == `string` && n !== ``) || typeof n == `number`)
      return i === null ? s(e, t, `` + n, r) : null;
    if (typeof n == `object` && n) {
      switch (n.$$typeof) {
        case tl:
          return n.key === i ? c(e, t, n, r) : null;
        case nl:
          return n.key === i ? l(e, t, n, r) : null;
        case fl:
          return ((i = n._init), f(e, t, i(n._payload), r));
      }
      if (_l(n) || Dn(n)) return i === null ? u(e, t, n, r, null) : null;
      ba(e, n);
    }
    return null;
  }
  function p(e, t, n, r, i) {
    if ((typeof r == `string` && r !== ``) || typeof r == `number`)
      return ((e = e.get(n) || null), s(t, e, `` + r, i));
    if (typeof r == `object` && r) {
      switch (r.$$typeof) {
        case tl:
          return ((e = e.get(r.key === null ? n : r.key) || null), c(t, e, r, i));
        case nl:
          return ((e = e.get(r.key === null ? n : r.key) || null), l(t, e, r, i));
        case fl:
          var a = r._init;
          return p(e, t, n, a(r._payload), i);
      }
      if (_l(r) || Dn(r)) return ((e = e.get(n) || null), u(t, e, r, i, null));
      ba(t, r);
    }
    return null;
  }
  function m(i, o, s, c) {
    for (var l = null, u = null, m = o, h = (o = 0), g = null; m !== null && h < s.length; h++) {
      m.index > h ? ((g = m), (m = null)) : (g = m.sibling);
      var _ = f(i, m, s[h], c);
      if (_ === null) {
        m === null && (m = g);
        break;
      }
      (e && m && _.alternate === null && t(i, m),
        (o = a(_, o, h)),
        u === null ? (l = _) : (u.sibling = _),
        (u = _),
        (m = g));
    }
    if (h === s.length) return (n(i, m), z && oa(i, h), l);
    if (m === null) {
      for (; h < s.length; h++)
        ((m = d(i, s[h], c)),
          m !== null && ((o = a(m, o, h)), u === null ? (l = m) : (u.sibling = m), (u = m)));
      return (z && oa(i, h), l);
    }
    for (m = r(i, m); h < s.length; h++)
      ((g = p(m, i, h, s[h], c)),
        g !== null &&
          (e && g.alternate !== null && m.delete(g.key === null ? h : g.key),
          (o = a(g, o, h)),
          u === null ? (l = g) : (u.sibling = g),
          (u = g)));
    return (
      e &&
        m.forEach(function (e) {
          return t(i, e);
        }),
      z && oa(i, h),
      l
    );
  }
  function h(i, o, s, c) {
    var l = Dn(s);
    if (typeof l != `function`) throw Error(w(150));
    if (((s = l.call(s)), s == null)) throw Error(w(151));
    for (
      var u = (l = null), m = o, h = (o = 0), g = null, _ = s.next();
      m !== null && !_.done;
      h++, _ = s.next()
    ) {
      m.index > h ? ((g = m), (m = null)) : (g = m.sibling);
      var v = f(i, m, _.value, c);
      if (v === null) {
        m === null && (m = g);
        break;
      }
      (e && m && v.alternate === null && t(i, m),
        (o = a(v, o, h)),
        u === null ? (l = v) : (u.sibling = v),
        (u = v),
        (m = g));
    }
    if (_.done) return (n(i, m), z && oa(i, h), l);
    if (m === null) {
      for (; !_.done; h++, _ = s.next())
        ((_ = d(i, _.value, c)),
          _ !== null && ((o = a(_, o, h)), u === null ? (l = _) : (u.sibling = _), (u = _)));
      return (z && oa(i, h), l);
    }
    for (m = r(i, m); !_.done; h++, _ = s.next())
      ((_ = p(m, i, h, _.value, c)),
        _ !== null &&
          (e && _.alternate !== null && m.delete(_.key === null ? h : _.key),
          (o = a(_, o, h)),
          u === null ? (l = _) : (u.sibling = _),
          (u = _)));
    return (
      e &&
        m.forEach(function (e) {
          return t(i, e);
        }),
      z && oa(i, h),
      l
    );
  }
  function g(e, r, a, s) {
    if (
      (typeof a == `object` && a && a.type === rl && a.key === null && (a = a.props.children),
      typeof a == `object` && a)
    ) {
      switch (a.$$typeof) {
        case tl:
          e: {
            for (var c = a.key, l = r; l !== null;) {
              if (l.key === c) {
                if (((c = a.type), c === rl)) {
                  if (l.tag === 7) {
                    (n(e, l.sibling), (r = i(l, a.props.children)), (r.return = e), (e = r));
                    break e;
                  }
                } else if (
                  l.elementType === c ||
                  (typeof c == `object` && c && c.$$typeof === fl && xa(c) === l.type)
                ) {
                  (n(e, l.sibling),
                    (r = i(l, a.props)),
                    (r.ref = ya(e, l, a)),
                    (r.return = e),
                    (e = r));
                  break e;
                }
                n(e, l);
                break;
              }
              (t(e, l), (l = l.sibling));
            }
            a.type === rl
              ? ((r = yc(a.props.children, e.mode, s, a.key)), (r.return = e), (e = r))
              : ((s = vc(a.type, a.key, a.props, null, e.mode, s)),
                (s.ref = ya(e, r, a)),
                (s.return = e),
                (e = s));
          }
          return o(e);
        case nl:
          e: {
            for (l = a.key; r !== null;) {
              if (r.key === l) {
                if (
                  r.tag === 4 &&
                  r.stateNode.containerInfo === a.containerInfo &&
                  r.stateNode.implementation === a.implementation
                ) {
                  (n(e, r.sibling), (r = i(r, a.children || [])), (r.return = e), (e = r));
                  break e;
                }
                n(e, r);
                break;
              }
              (t(e, r), (r = r.sibling));
            }
            ((r = Sc(a, e.mode, s)), (r.return = e), (e = r));
          }
          return o(e);
        case fl:
          return ((l = a._init), g(e, r, l(a._payload), s));
      }
      if (_l(a)) return m(e, r, a, s);
      if (Dn(a)) return h(e, r, a, s);
      ba(e, a);
    }
    return (typeof a == `string` && a !== ``) || typeof a == `number`
      ? ((a = `` + a),
        r !== null && r.tag === 6
          ? (n(e, r.sibling), (r = i(r, a)), (r.return = e), (e = r))
          : (n(e, r), (r = xc(a, e.mode, s)), (r.return = e), (e = r)),
        o(e))
      : n(e, r);
  }
  return g;
}
function Ca() {
  cf = sf = of = null;
}
function wa(e) {
  var t = af.current;
  (D(af), (e._currentValue = t));
}
function Ta(e, t, n) {
  for (; e !== null;) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) === t
        ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t)
        : ((e.childLanes |= t), r !== null && (r.childLanes |= t)),
      e === n)
    )
      break;
    e = e.return;
  }
}
function Ea(e, t) {
  ((of = e),
    (cf = sf = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      ((e.lanes & t) !== 0 && (W = !0), (e.firstContext = null)));
}
function Da(e) {
  var t = e._currentValue;
  if (cf !== e) {
    if (((e = { context: e, memoizedValue: t, next: null }), sf === null)) {
      if (of === null) throw Error(w(308));
      ((sf = e), (of.dependencies = { lanes: 0, firstContext: e }));
    } else sf = sf.next = e;
  }
  return t;
}
function Oa(e) {
  lf === null ? (lf = [e]) : lf.push(e);
}
function ka(e, t, n, r) {
  var i = t.interleaved;
  return (
    i === null ? ((n.next = n), Oa(t)) : ((n.next = i.next), (i.next = n)),
    (t.interleaved = n),
    Aa(e, r)
  );
}
function Aa(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;)
    ((e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return));
  return n.tag === 3 ? n.stateNode : null;
}
function ja(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function Ma(e, t) {
  ((e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      }));
}
function Na(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function Pa(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), J & 2)) {
    var i = r.pending;
    return (
      i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
      (r.pending = t),
      Aa(e, n)
    );
  }
  return (
    (i = r.interleaved),
    i === null ? ((t.next = t), Oa(r)) : ((t.next = i.next), (i.next = t)),
    (r.interleaved = t),
    Aa(e, n)
  );
}
function Fa(e, t, n) {
  if (((t = t.updateQueue), t !== null && ((t = t.shared), n & 4194240))) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), jr(e, n));
  }
}
function Ia(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r === null || ((r = r.updateQueue), n !== r))
    ((e = n.lastBaseUpdate),
      e === null ? (n.firstBaseUpdate = t) : (e.next = t),
      (n.lastBaseUpdate = t));
  else {
    var i = null,
      a = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var o = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        (a === null ? (i = a = o) : (a = a.next = o), (n = n.next));
      } while (n !== null);
      a === null ? (i = a = t) : (a = a.next = t);
    } else i = a = t;
    ((n = {
      baseState: r.baseState,
      firstBaseUpdate: i,
      lastBaseUpdate: a,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n));
  }
}
function La(e, t, n, r) {
  var i = e.updateQueue;
  uf = !1;
  var a = i.firstBaseUpdate,
    o = i.lastBaseUpdate,
    s = i.shared.pending;
  if (s !== null) {
    i.shared.pending = null;
    var c = s,
      l = c.next;
    ((c.next = null), o === null ? (a = l) : (o.next = l), (o = c));
    var u = e.alternate;
    u !== null &&
      ((u = u.updateQueue),
      (s = u.lastBaseUpdate),
      s !== o && (s === null ? (u.firstBaseUpdate = l) : (s.next = l), (u.lastBaseUpdate = c)));
  }
  if (a !== null) {
    var d = i.baseState;
    ((o = 0), (u = l = c = null), (s = a));
    do {
      var f = s.lane,
        p = s.eventTime;
      if ((r & f) === f) {
        u !== null &&
          (u = u.next =
            {
              eventTime: p,
              lane: 0,
              tag: s.tag,
              payload: s.payload,
              callback: s.callback,
              next: null,
            });
        e: {
          var m = e,
            h = s;
          switch (((f = t), (p = n), h.tag)) {
            case 1:
              if (((m = h.payload), typeof m == `function`)) {
                d = m.call(p, d, f);
                break e;
              }
              d = m;
              break e;
            case 3:
              m.flags = (m.flags & -65537) | 128;
            case 0:
              if (((m = h.payload), (f = typeof m == `function` ? m.call(p, d, f) : m), f == null))
                break e;
              d = P({}, d, f);
              break e;
            case 2:
              uf = !0;
          }
        }
        s.callback !== null &&
          s.lane !== 0 &&
          ((e.flags |= 64), (f = i.effects), f === null ? (i.effects = [s]) : f.push(s));
      } else
        ((p = {
          eventTime: p,
          lane: f,
          tag: s.tag,
          payload: s.payload,
          callback: s.callback,
          next: null,
        }),
          u === null ? ((l = u = p), (c = d)) : (u = u.next = p),
          (o |= f));
      if (((s = s.next), s === null)) {
        if (((s = i.shared.pending), s === null)) break;
        ((f = s), (s = f.next), (f.next = null), (i.lastBaseUpdate = f), (i.shared.pending = null));
      }
    } while (1);
    if (
      (u === null && (c = d),
      (i.baseState = c),
      (i.firstBaseUpdate = l),
      (i.lastBaseUpdate = u),
      (t = i.shared.interleaved),
      t !== null)
    ) {
      i = t;
      do ((o |= i.lane), (i = i.next));
      while (i !== t);
    } else a === null && (i.shared.lanes = 0);
    ((Gf |= o), (e.lanes = o), (e.memoizedState = d));
  }
}
function Ra(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        i = r.callback;
      if (i !== null) {
        if (((r.callback = null), (r = n), typeof i != `function`)) throw Error(w(191, i));
        i.call(r);
      }
    }
}
function za(e) {
  if (e === df) throw Error(w(174));
  return e;
}
function Ba(e, t) {
  switch ((O(mf, t), O(pf, e), O(ff, df), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Zn(null, ``);
      break;
    default:
      ((e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = Zn(t, e)));
  }
  (D(ff), O(ff, t));
}
function Va() {
  (D(ff), D(pf), D(mf));
}
function Ha(e) {
  za(mf.current);
  var t = za(ff.current),
    n = Zn(t, e.type);
  t !== n && (O(pf, e), O(ff, n));
}
function Ua(e) {
  pf.current === e && (D(ff), D(pf));
}
function Wa(e) {
  for (var t = e; t !== null;) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && ((n = n.dehydrated), n === null || n.data === `$?` || n.data === `$!`))
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      ((t.child.return = t), (t = t.child));
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null;) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    ((t.sibling.return = t.return), (t = t.sibling));
  }
  return null;
}
function Ga() {
  for (var e = 0; e < hf.length; e++) hf[e]._workInProgressVersionPrimary = null;
  hf.length = 0;
}
function k() {
  throw Error(w(321));
}
function Ka(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!td(e[n], t[n])) return !1;
  return !0;
}
function qa(e, t, n, r, i, a) {
  if (
    ((vf = a),
    (V = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (gf.current = e === null || e.memoizedState === null ? wf : Tf),
    (e = n(r, i)),
    bf)
  ) {
    a = 0;
    do {
      if (((bf = !1), (xf = 0), 25 <= a)) throw Error(w(301));
      ((a += 1), (U = H = null), (t.updateQueue = null), (gf.current = Ef), (e = n(r, i)));
    } while (bf);
  }
  if (
    ((gf.current = Cf),
    (t = H !== null && H.next !== null),
    (vf = 0),
    (U = H = V = null),
    (yf = !1),
    t)
  )
    throw Error(w(300));
  return e;
}
function Ja() {
  var e = xf !== 0;
  return ((xf = 0), e);
}
function Ya() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return (U === null ? (V.memoizedState = U = e) : (U = U.next = e), U);
}
function Xa() {
  if (H === null) {
    var e = V.alternate;
    e = e === null ? null : e.memoizedState;
  } else e = H.next;
  var t = U === null ? V.memoizedState : U.next;
  if (t !== null) ((U = t), (H = e));
  else {
    if (e === null) throw Error(w(310));
    ((H = e),
      (e = {
        memoizedState: H.memoizedState,
        baseState: H.baseState,
        baseQueue: H.baseQueue,
        queue: H.queue,
        next: null,
      }),
      U === null ? (V.memoizedState = U = e) : (U = U.next = e));
  }
  return U;
}
function Za(e, t) {
  return typeof t == `function` ? t(e) : t;
}
function Qa(e) {
  var t = Xa(),
    n = t.queue;
  if (n === null) throw Error(w(311));
  n.lastRenderedReducer = e;
  var r = H,
    i = r.baseQueue,
    a = n.pending;
  if (a !== null) {
    if (i !== null) {
      var o = i.next;
      ((i.next = a.next), (a.next = o));
    }
    ((r.baseQueue = i = a), (n.pending = null));
  }
  if (i !== null) {
    ((a = i.next), (r = r.baseState));
    var s = (o = null),
      c = null,
      l = a;
    do {
      var u = l.lane;
      if ((vf & u) === u)
        (c !== null &&
          (c = c.next =
            {
              lane: 0,
              action: l.action,
              hasEagerState: l.hasEagerState,
              eagerState: l.eagerState,
              next: null,
            }),
          (r = l.hasEagerState ? l.eagerState : e(r, l.action)));
      else {
        var d = {
          lane: u,
          action: l.action,
          hasEagerState: l.hasEagerState,
          eagerState: l.eagerState,
          next: null,
        };
        (c === null ? ((s = c = d), (o = r)) : (c = c.next = d), (V.lanes |= u), (Gf |= u));
      }
      l = l.next;
    } while (l !== null && l !== a);
    (c === null ? (o = r) : (c.next = s),
      td(r, t.memoizedState) || (W = !0),
      (t.memoizedState = r),
      (t.baseState = o),
      (t.baseQueue = c),
      (n.lastRenderedState = r));
  }
  if (((e = n.interleaved), e !== null)) {
    i = e;
    do ((a = i.lane), (V.lanes |= a), (Gf |= a), (i = i.next));
    while (i !== e);
  } else i === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function $a(e) {
  var t = Xa(),
    n = t.queue;
  if (n === null) throw Error(w(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    i = n.pending,
    a = t.memoizedState;
  if (i !== null) {
    n.pending = null;
    var o = (i = i.next);
    do ((a = e(a, o.action)), (o = o.next));
    while (o !== i);
    (td(a, t.memoizedState) || (W = !0),
      (t.memoizedState = a),
      t.baseQueue === null && (t.baseState = a),
      (n.lastRenderedState = a));
  }
  return [a, r];
}
function eo() {}
function to(e, t) {
  var n = V,
    r = Xa(),
    i = t(),
    a = !td(r.memoizedState, i);
  if (
    (a && ((r.memoizedState = i), (W = !0)),
    (r = r.queue),
    mo(io.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || a || (U !== null && U.memoizedState.tag & 1))
  ) {
    if (((n.flags |= 2048), co(9, ro.bind(null, n, r, i, t), void 0, null), Y === null))
      throw Error(w(349));
    vf & 30 || no(n, t, i);
  }
  return i;
}
function no(e, t, n) {
  ((e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = V.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }), (V.updateQueue = t), (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
}
function ro(e, t, n, r) {
  ((t.value = n), (t.getSnapshot = r), ao(t) && oo(e));
}
function io(e, t, n) {
  return n(function () {
    ao(t) && oo(e);
  });
}
function ao(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !td(e, n);
  } catch {
    return !0;
  }
}
function oo(e) {
  var t = Aa(e, 1);
  t !== null && Rs(t, e, 1, -1);
}
function so(e) {
  var t = Ya();
  return (
    typeof e == `function` && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Za,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = Eo.bind(null, V, e)),
    [t.memoizedState, e]
  );
}
function co(e, t, n, r) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
    (t = V.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }), (V.updateQueue = t), (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function lo() {
  return Xa().memoizedState;
}
function uo(e, t, n, r) {
  var i = Ya();
  ((V.flags |= e), (i.memoizedState = co(1 | t, n, void 0, r === void 0 ? null : r)));
}
function fo(e, t, n, r) {
  var i = Xa();
  r = r === void 0 ? null : r;
  var a = void 0;
  if (H !== null) {
    var o = H.memoizedState;
    if (((a = o.destroy), r !== null && Ka(r, o.deps))) {
      i.memoizedState = co(t, n, a, r);
      return;
    }
  }
  ((V.flags |= e), (i.memoizedState = co(1 | t, n, a, r)));
}
function po(e, t) {
  return uo(8390656, 8, e, t);
}
function mo(e, t) {
  return fo(2048, 8, e, t);
}
function ho(e, t) {
  return fo(4, 2, e, t);
}
function go(e, t) {
  return fo(4, 4, e, t);
}
function _o(e, t) {
  return typeof t == `function`
    ? ((e = e()),
      t(e),
      function () {
        t(null);
      })
    : t == null
      ? void 0
      : ((e = e()),
        (t.current = e),
        function () {
          t.current = null;
        });
}
function vo(e, t, n) {
  return ((n = n == null ? null : n.concat([e])), fo(4, 4, _o.bind(null, t, e), n));
}
function yo() {}
function bo(e, t) {
  var n = Xa();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Ka(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
}
function xo(e, t) {
  var n = Xa();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Ka(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function So(e, t, n) {
  return vf & 21
    ? (td(n, t) || ((n = Dr()), (V.lanes |= n), (Gf |= n), (e.baseState = !0)), t)
    : (e.baseState && ((e.baseState = !1), (W = !0)), (e.memoizedState = n));
}
function Co(e, t) {
  var n = I;
  ((I = n !== 0 && 4 > n ? n : 4), e(!0));
  var r = _f.transition;
  _f.transition = {};
  try {
    (e(!1), t());
  } finally {
    ((I = n), (_f.transition = r));
  }
}
function wo() {
  return Xa().memoizedState;
}
function To(e, t, n) {
  var r = Ls(e);
  if (((n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }), Do(e)))
    Oo(t, n);
  else if (((n = ka(e, t, n, r)), n !== null)) {
    var i = j();
    (Rs(n, e, r, i), ko(n, t, r));
  }
}
function Eo(e, t, n) {
  var r = Ls(e),
    i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Do(e)) Oo(t, i);
  else {
    var a = e.alternate;
    if (e.lanes === 0 && (a === null || a.lanes === 0) && ((a = t.lastRenderedReducer), a !== null))
      try {
        var o = t.lastRenderedState,
          s = a(o, n);
        if (((i.hasEagerState = !0), (i.eagerState = s), td(s, o))) {
          var c = t.interleaved;
          (c === null ? ((i.next = i), Oa(t)) : ((i.next = c.next), (c.next = i)),
            (t.interleaved = i));
          return;
        }
      } catch {}
    ((n = ka(e, t, i, r)), n !== null && ((i = j()), Rs(n, e, r, i), ko(n, t, r)));
  }
}
function Do(e) {
  var t = e.alternate;
  return e === V || (t !== null && t === V);
}
function Oo(e, t) {
  bf = yf = !0;
  var n = e.pending;
  (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)), (e.pending = t));
}
function ko(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), jr(e, n));
  }
}
function Ao(e, t) {
  if (e && e.defaultProps) {
    for (var n in ((t = P({}, t)), (e = e.defaultProps), e)) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function jo(e, t, n, r) {
  ((t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : P({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n));
}
function Mo(e, t, n, r, i, a, o) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == `function`
      ? e.shouldComponentUpdate(r, a, o)
      : !t.prototype || !t.prototype.isPureReactComponent || !gi(n, r) || !gi(i, a)
  );
}
function No(e, t, n) {
  var r = !1,
    i = Rd,
    a = t.contextType;
  return (
    typeof a == `object` && a
      ? (a = Da(a))
      : ((i = Zi(t) ? zd : L.current), (r = t.contextTypes), (a = (r = r != null) ? Xi(e, i) : Rd)),
    (t = new t(n, a)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = Df),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = i),
      (e.__reactInternalMemoizedMaskedChildContext = a)),
    t
  );
}
function Po(e, t, n, r) {
  ((e = t.state),
    typeof t.componentWillReceiveProps == `function` && t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == `function` &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && Df.enqueueReplaceState(t, t.state, null));
}
function Fo(e, t, n, r) {
  var i = e.stateNode;
  ((i.props = n), (i.state = e.memoizedState), (i.refs = {}), ja(e));
  var a = t.contextType;
  (typeof a == `object` && a
    ? (i.context = Da(a))
    : ((a = Zi(t) ? zd : L.current), (i.context = Xi(e, a))),
    (i.state = e.memoizedState),
    (a = t.getDerivedStateFromProps),
    typeof a == `function` && (jo(e, t, a, n), (i.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == `function` ||
      typeof i.getSnapshotBeforeUpdate == `function` ||
      (typeof i.UNSAFE_componentWillMount != `function` &&
        typeof i.componentWillMount != `function`) ||
      ((t = i.state),
      typeof i.componentWillMount == `function` && i.componentWillMount(),
      typeof i.UNSAFE_componentWillMount == `function` && i.UNSAFE_componentWillMount(),
      t !== i.state && Df.enqueueReplaceState(i, i.state, null),
      La(e, n, i, r),
      (i.state = e.memoizedState)),
    typeof i.componentDidMount == `function` && (e.flags |= 4194308));
}
function Io(e, t) {
  try {
    var n = ``,
      r = t;
    do ((n += An(r)), (r = r.return));
    while (r);
    var i = n;
  } catch (e) {
    i =
      `
Error generating stack: ` +
      e.message +
      `
` +
      e.stack;
  }
  return { value: e, source: t, stack: i, digest: null };
}
function Lo(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Ro(e, t) {
  try {
    console.error(t.value);
  } catch (e) {
    setTimeout(function () {
      throw e;
    });
  }
}
function zo(e, t, n) {
  ((n = Na(-1, n)), (n.tag = 3), (n.payload = { element: null }));
  var r = t.value;
  return (
    (n.callback = function () {
      (Qf || ((Qf = !0), ($f = r)), Ro(e, t));
    }),
    n
  );
}
function Bo(e, t, n) {
  ((n = Na(-1, n)), (n.tag = 3));
  var r = e.type.getDerivedStateFromError;
  if (typeof r == `function`) {
    var i = t.value;
    ((n.payload = function () {
      return r(i);
    }),
      (n.callback = function () {
        Ro(e, t);
      }));
  }
  var a = e.stateNode;
  return (
    a !== null &&
      typeof a.componentDidCatch == `function` &&
      (n.callback = function () {
        (Ro(e, t),
          typeof r != `function` &&
            (ep === null ? (ep = /* @__PURE__ */ new Set([this])) : ep.add(this)));
        var n = t.stack;
        this.componentDidCatch(t.value, { componentStack: n === null ? `` : n });
      }),
    n
  );
}
function Vo(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Of();
    var i = /* @__PURE__ */ new Set();
    r.set(t, i);
  } else ((i = r.get(t)), i === void 0 && ((i = /* @__PURE__ */ new Set()), r.set(t, i)));
  i.has(n) || (i.add(n), (e = cc.bind(null, e, t, n)), t.then(e, e));
}
function Ho(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) && ((t = e.memoizedState), (t = t === null || t.dehydrated !== null)), t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Uo(e, t, n, r, i) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = i), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null ? (n.tag = 17) : ((t = Na(-1, 1)), (t.tag = 2), Pa(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
function Wo(e, t, n, r) {
  t.child = e === null ? rf(t, null, n, r) : nf(t, e.child, n, r);
}
function Go(e, t, n, r, i) {
  n = n.render;
  var a = t.ref;
  return (
    Ea(t, i),
    (r = qa(e, t, n, r, a, i)),
    (n = Ja()),
    e !== null && !W
      ? ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~i), us(e, t, i))
      : (z && n && ca(t), (t.flags |= 1), Wo(e, t, r, i), t.child)
  );
}
function Ko(e, t, n, r, i) {
  if (e === null) {
    var a = n.type;
    return typeof a == `function` &&
      !hc(a) &&
      a.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = a), qo(e, t, a, r, i))
      : ((e = vc(n.type, null, r, t, t.mode, i)), (e.ref = t.ref), (e.return = t), (t.child = e));
  }
  if (((a = e.child), (e.lanes & i) === 0)) {
    var o = a.memoizedProps;
    if (((n = n.compare), (n = n === null ? gi : n), n(o, r) && e.ref === t.ref))
      return us(e, t, i);
  }
  return ((t.flags |= 1), (e = _c(a, r)), (e.ref = t.ref), (e.return = t), (t.child = e));
}
function qo(e, t, n, r, i) {
  if (e !== null) {
    var a = e.memoizedProps;
    if (gi(a, r) && e.ref === t.ref) {
      if (((W = !1), (t.pendingProps = r = a), (e.lanes & i) === 0))
        return ((t.lanes = e.lanes), us(e, t, i));
      e.flags & 131072 && (W = !0);
    }
  }
  return Xo(e, t, n, r, i);
}
function Jo(e, t, n) {
  var r = t.pendingProps,
    i = r.children,
    a = e === null ? null : e.memoizedState;
  if (r.mode === `hidden`) {
    if (!(t.mode & 1))
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        O(Uf, Hf),
        (Hf |= n));
    else {
      if (!(n & 0x40000000))
        return (
          (e = a === null ? n : a.baseLanes | n),
          (t.lanes = t.childLanes = 0x40000000),
          (t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }),
          (t.updateQueue = null),
          O(Uf, Hf),
          (Hf |= e),
          null
        );
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = a === null ? n : a.baseLanes),
        O(Uf, Hf),
        (Hf |= r));
    }
  } else
    (a === null ? (r = n) : ((r = a.baseLanes | n), (t.memoizedState = null)),
      O(Uf, Hf),
      (Hf |= r));
  return (Wo(e, t, i, n), t.child);
}
function Yo(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function Xo(e, t, n, r, i) {
  var a = Zi(n) ? zd : L.current;
  return (
    (a = Xi(t, a)),
    Ea(t, i),
    (n = qa(e, t, n, r, a, i)),
    (r = Ja()),
    e !== null && !W
      ? ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~i), us(e, t, i))
      : (z && r && ca(t), (t.flags |= 1), Wo(e, t, n, i), t.child)
  );
}
function Zo(e, t, n, r, i) {
  if (Zi(n)) {
    var a = !0;
    ta(t);
  } else a = !1;
  if ((Ea(t, i), t.stateNode === null)) (ls(e, t), No(t, n, r), Fo(t, n, r, i), (r = !0));
  else if (e === null) {
    var o = t.stateNode,
      s = t.memoizedProps;
    o.props = s;
    var c = o.context,
      l = n.contextType;
    typeof l == `object` && l ? (l = Da(l)) : ((l = Zi(n) ? zd : L.current), (l = Xi(t, l)));
    var u = n.getDerivedStateFromProps,
      d = typeof u == `function` || typeof o.getSnapshotBeforeUpdate == `function`;
    (d ||
      (typeof o.UNSAFE_componentWillReceiveProps != `function` &&
        typeof o.componentWillReceiveProps != `function`) ||
      ((s !== r || c !== l) && Po(t, o, r, l)),
      (uf = !1));
    var f = t.memoizedState;
    ((o.state = f),
      La(t, r, o, i),
      (c = t.memoizedState),
      s !== r || f !== c || R.current || uf
        ? (typeof u == `function` && (jo(t, n, u, r), (c = t.memoizedState)),
          (s = uf || Mo(t, n, s, r, f, c, l))
            ? (d ||
                (typeof o.UNSAFE_componentWillMount != `function` &&
                  typeof o.componentWillMount != `function`) ||
                (typeof o.componentWillMount == `function` && o.componentWillMount(),
                typeof o.UNSAFE_componentWillMount == `function` && o.UNSAFE_componentWillMount()),
              typeof o.componentDidMount == `function` && (t.flags |= 4194308))
            : (typeof o.componentDidMount == `function` && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = c)),
          (o.props = r),
          (o.state = c),
          (o.context = l),
          (r = s))
        : (typeof o.componentDidMount == `function` && (t.flags |= 4194308), (r = !1)));
  } else {
    ((o = t.stateNode),
      Ma(e, t),
      (s = t.memoizedProps),
      (l = t.type === t.elementType ? s : Ao(t.type, s)),
      (o.props = l),
      (d = t.pendingProps),
      (f = o.context),
      (c = n.contextType),
      typeof c == `object` && c ? (c = Da(c)) : ((c = Zi(n) ? zd : L.current), (c = Xi(t, c))));
    var p = n.getDerivedStateFromProps;
    ((u = typeof p == `function` || typeof o.getSnapshotBeforeUpdate == `function`) ||
      (typeof o.UNSAFE_componentWillReceiveProps != `function` &&
        typeof o.componentWillReceiveProps != `function`) ||
      ((s !== d || f !== c) && Po(t, o, r, c)),
      (uf = !1),
      (f = t.memoizedState),
      (o.state = f),
      La(t, r, o, i));
    var m = t.memoizedState;
    s !== d || f !== m || R.current || uf
      ? (typeof p == `function` && (jo(t, n, p, r), (m = t.memoizedState)),
        (l = uf || Mo(t, n, l, r, f, m, c) || !1)
          ? (u ||
              (typeof o.UNSAFE_componentWillUpdate != `function` &&
                typeof o.componentWillUpdate != `function`) ||
              (typeof o.componentWillUpdate == `function` && o.componentWillUpdate(r, m, c),
              typeof o.UNSAFE_componentWillUpdate == `function` &&
                o.UNSAFE_componentWillUpdate(r, m, c)),
            typeof o.componentDidUpdate == `function` && (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate == `function` && (t.flags |= 1024))
          : (typeof o.componentDidUpdate != `function` ||
              (s === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate != `function` ||
              (s === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = m)),
        (o.props = r),
        (o.state = m),
        (o.context = c),
        (r = l))
      : (typeof o.componentDidUpdate != `function` ||
          (s === e.memoizedProps && f === e.memoizedState) ||
          (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != `function` ||
          (s === e.memoizedProps && f === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return Qo(e, t, n, r, a, i);
}
function Qo(e, t, n, r, i, a) {
  Yo(e, t);
  var o = !!(t.flags & 128);
  if (!r && !o) return (i && na(t, n, !1), us(e, t, a));
  ((r = t.stateNode), (kf.current = t));
  var s = o && typeof n.getDerivedStateFromError != `function` ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && o
      ? ((t.child = nf(t, e.child, null, a)), (t.child = nf(t, null, s, a)))
      : Wo(e, t, s, a),
    (t.memoizedState = r.state),
    i && na(t, n, !0),
    t.child
  );
}
function $o(e) {
  var t = e.stateNode;
  (t.pendingContext
    ? $i(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && $i(e, t.context, !1),
    Ba(e, t.containerInfo));
}
function es(e, t, n, r, i) {
  return (_a(), va(i), (t.flags |= 256), Wo(e, t, n, r), t.child);
}
function ts(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function ns(e, t, n) {
  var r,
    i = t.pendingProps,
    a = B.current,
    o = !1,
    s = !!(t.flags & 128);
  if (
    ((r = s) || (r = (e === null || e.memoizedState !== null) && !!(a & 2)),
    r ? ((o = !0), (t.flags &= -129)) : (e !== null && e.memoizedState === null) || (a |= 1),
    O(B, a & 1),
    e === null)
  )
    return (
      pa(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? ((t.lanes = t.mode & 1 ? (e.data === `$!` ? 8 : 0x40000000) : 1), null)
        : ((s = i.children),
          (e = i.fallback),
          o
            ? ((i = t.mode),
              (o = t.child),
              (s = { mode: `hidden`, children: s }),
              !(i & 1) && o !== null
                ? ((o.childLanes = 0), (o.pendingProps = s))
                : (o = bc(s, i, 0, null)),
              (e = yc(e, i, n, null)),
              (o.return = t),
              (e.return = t),
              (o.sibling = e),
              (t.child = o),
              (t.child.memoizedState = ts(n)),
              (t.memoizedState = Af),
              e)
            : rs(t, s))
    );
  if (((a = e.memoizedState), a !== null && ((r = a.dehydrated), r !== null)))
    return as(e, t, s, i, r, a, n);
  if (o) {
    ((o = i.fallback), (s = t.mode), (a = e.child), (r = a.sibling));
    var c = { mode: `hidden`, children: i.children };
    return (
      !(s & 1) && t.child !== a
        ? ((i = t.child), (i.childLanes = 0), (i.pendingProps = c), (t.deletions = null))
        : ((i = _c(a, c)), (i.subtreeFlags = a.subtreeFlags & 0xe00000)),
      r === null ? ((o = yc(o, s, n, null)), (o.flags |= 2)) : (o = _c(r, o)),
      (o.return = t),
      (i.return = t),
      (i.sibling = o),
      (t.child = i),
      (i = o),
      (o = t.child),
      (s = e.child.memoizedState),
      (s =
        s === null
          ? ts(n)
          : { baseLanes: s.baseLanes | n, cachePool: null, transitions: s.transitions }),
      (o.memoizedState = s),
      (o.childLanes = e.childLanes & ~n),
      (t.memoizedState = Af),
      i
    );
  }
  return (
    (o = e.child),
    (e = o.sibling),
    (i = _c(o, { mode: `visible`, children: i.children })),
    !(t.mode & 1) && (i.lanes = n),
    (i.return = t),
    (i.sibling = null),
    e !== null &&
      ((n = t.deletions), n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = i),
    (t.memoizedState = null),
    i
  );
}
function rs(e, t) {
  return (
    (t = bc({ mode: `visible`, children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function is(e, t, n, r) {
  return (
    r !== null && va(r),
    nf(t, e.child, null, n),
    (e = rs(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function as(e, t, n, r, i, a, o) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = Lo(Error(w(422)))), is(e, t, o, r))
      : t.memoizedState === null
        ? ((a = r.fallback),
          (i = t.mode),
          (r = bc({ mode: `visible`, children: r.children }, i, 0, null)),
          (a = yc(a, i, o, null)),
          (a.flags |= 2),
          (r.return = t),
          (a.return = t),
          (r.sibling = a),
          (t.child = r),
          t.mode & 1 && nf(t, e.child, null, o),
          (t.child.memoizedState = ts(o)),
          (t.memoizedState = Af),
          a)
        : ((t.child = e.child), (t.flags |= 128), null);
  if (!(t.mode & 1)) return is(e, t, o, null);
  if (i.data === `$!`) {
    if (((r = i.nextSibling && i.nextSibling.dataset), r)) var s = r.dgst;
    return ((r = s), (a = Error(w(419))), (r = Lo(a, r, void 0)), is(e, t, o, r));
  }
  if (((s = (o & e.childLanes) !== 0), W || s)) {
    if (((r = Y), r !== null)) {
      switch (o & -o) {
        case 4:
          i = 2;
          break;
        case 16:
          i = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          i = 32;
          break;
        case 536870912:
          i = 268435456;
          break;
        default:
          i = 0;
      }
      ((i = (i & (r.suspendedLanes | o)) === 0 ? i : 0),
        i !== 0 && i !== a.retryLane && ((a.retryLane = i), Aa(e, i), Rs(r, e, i, -1)));
    }
    return (Qs(), (r = Lo(Error(w(421)))), is(e, t, o, r));
  }
  return i.data === `$?`
    ? ((t.flags |= 128), (t.child = e.child), (t = uc.bind(null, e)), (i._reactRetry = t), null)
    : ((e = a.treeContext),
      ($d = Ui(i.nextSibling)),
      (Qd = t),
      (z = !0),
      (ef = null),
      e !== null &&
        ((qd[Jd++] = Xd),
        (qd[Jd++] = Zd),
        (qd[Jd++] = Yd),
        (Xd = e.id),
        (Zd = e.overflow),
        (Yd = t)),
      (t = rs(t, r.children)),
      (t.flags |= 4096),
      t);
}
function os(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  (r !== null && (r.lanes |= t), Ta(e.return, t, n));
}
function ss(e, t, n, r, i) {
  var a = e.memoizedState;
  a === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: i,
      })
    : ((a.isBackwards = t),
      (a.rendering = null),
      (a.renderingStartTime = 0),
      (a.last = r),
      (a.tail = n),
      (a.tailMode = i));
}
function cs(e, t, n) {
  var r = t.pendingProps,
    i = r.revealOrder,
    a = r.tail;
  if ((Wo(e, t, r.children, n), (r = B.current), r & 2)) ((r = (r & 1) | 2), (t.flags |= 128));
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null;) {
        if (e.tag === 13) e.memoizedState !== null && os(e, n, t);
        else if (e.tag === 19) os(e, n, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    r &= 1;
  }
  if ((O(B, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (i) {
      case `forwards`:
        for (n = t.child, i = null; n !== null;)
          ((e = n.alternate), e !== null && Wa(e) === null && (i = n), (n = n.sibling));
        ((n = i),
          n === null ? ((i = t.child), (t.child = null)) : ((i = n.sibling), (n.sibling = null)),
          ss(t, !1, i, n, a));
        break;
      case `backwards`:
        for (n = null, i = t.child, t.child = null; i !== null;) {
          if (((e = i.alternate), e !== null && Wa(e) === null)) {
            t.child = i;
            break;
          }
          ((e = i.sibling), (i.sibling = n), (n = i), (i = e));
        }
        ss(t, !0, n, null, a);
        break;
      case `together`:
        ss(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function ls(e, t) {
  !(t.mode & 1) && e !== null && ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function us(e, t, n) {
  if ((e !== null && (t.dependencies = e.dependencies), (Gf |= t.lanes), (n & t.childLanes) === 0))
    return null;
  if (e !== null && t.child !== e.child) throw Error(w(153));
  if (t.child !== null) {
    for (e = t.child, n = _c(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;)
      ((e = e.sibling), (n = n.sibling = _c(e, e.pendingProps)), (n.return = t));
    n.sibling = null;
  }
  return t.child;
}
function ds(e, t, n) {
  switch (t.tag) {
    case 3:
      ($o(t), _a());
      break;
    case 5:
      Ha(t);
      break;
    case 1:
      Zi(t.type) && ta(t);
      break;
    case 4:
      Ba(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        i = t.memoizedProps.value;
      (O(af, r._currentValue), (r._currentValue = i));
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated === null
          ? (n & t.child.childLanes) === 0
            ? (O(B, B.current & 1), (e = us(e, t, n)), e === null ? null : e.sibling)
            : ns(e, t, n)
          : (O(B, B.current & 1), (t.flags |= 128), null);
      O(B, B.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return cs(e, t, n);
        t.flags |= 128;
      }
      if (
        ((i = t.memoizedState),
        i !== null && ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
        O(B, B.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return ((t.lanes = 0), Jo(e, t, n));
  }
  return us(e, t, n);
}
function fs(e, t) {
  if (!z)
    switch (e.tailMode) {
      case `hidden`:
        t = e.tail;
        for (var n = null; t !== null;) (t.alternate !== null && (n = t), (t = t.sibling));
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case `collapsed`:
        n = e.tail;
        for (var r = null; n !== null;) (n.alternate !== null && (r = n), (n = n.sibling));
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function A(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var i = e.child; i !== null;)
      ((n |= i.lanes | i.childLanes),
        (r |= i.subtreeFlags & 0xe00000),
        (r |= i.flags & 0xe00000),
        (i.return = e),
        (i = i.sibling));
  else
    for (i = e.child; i !== null;)
      ((n |= i.lanes | i.childLanes),
        (r |= i.subtreeFlags),
        (r |= i.flags),
        (i.return = e),
        (i = i.sibling));
  return ((e.subtreeFlags |= r), (e.childLanes = n), t);
}
function ps(e, t, n) {
  var r = t.pendingProps;
  switch ((la(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return (A(t), null);
    case 1:
      return (Zi(t.type) && Qi(), A(t), null);
    case 3:
      return (
        (r = t.stateNode),
        Va(),
        D(R),
        D(L),
        Ga(),
        r.pendingContext && ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e !== null && e.child !== null) ||
          (ha(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), ef !== null && (Hs(ef), (ef = null)))),
        A(t),
        null
      );
    case 5:
      Ua(t);
      var i = za(mf.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        (Mf(e, t, n, r, i), e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(w(166));
          return (A(t), null);
        }
        if (((e = za(ff.current)), ha(t))) {
          ((r = t.stateNode), (n = t.type));
          var a = t.memoizedProps;
          switch (((r[Ad] = t), (r[jd] = a), (e = !!(t.mode & 1)), n)) {
            case `dialog`:
              (E(`cancel`, r), E(`close`, r));
              break;
            case `iframe`:
            case `object`:
            case `embed`:
              E(`load`, r);
              break;
            case `video`:
            case `audio`:
              for (i = 0; i < vd.length; i++) E(vd[i], r);
              break;
            case `source`:
              E(`error`, r);
              break;
            case `img`:
            case `image`:
            case `link`:
              (E(`error`, r), E(`load`, r));
              break;
            case `details`:
              E(`toggle`, r);
              break;
            case `input`:
              (Bn(r, a), E(`invalid`, r));
              break;
            case `select`:
              ((r._wrapperState = { wasMultiple: !!a.multiple }), E(`invalid`, r));
              break;
            case `textarea`:
              (qn(r, a), E(`invalid`, r));
          }
          for (var o in (tr(n, a), (i = null), a))
            if (a.hasOwnProperty(o)) {
              var s = a[o];
              o === `children`
                ? typeof s == `string`
                  ? r.textContent !== s &&
                    (!0 !== a.suppressHydrationWarning && Ri(r.textContent, s, e),
                    (i = [`children`, s]))
                  : typeof s == `number` &&
                    r.textContent !== `` + s &&
                    (!0 !== a.suppressHydrationWarning && Ri(r.textContent, s, e),
                    (i = [`children`, `` + s]))
                : qc.hasOwnProperty(o) && s != null && o === `onScroll` && E(`scroll`, r);
            }
          switch (n) {
            case `input`:
              (In(r), Un(r, a, !0));
              break;
            case `textarea`:
              (In(r), Yn(r));
              break;
            case `select`:
            case `option`:
              break;
            default:
              typeof a.onClick == `function` && (r.onclick = zi);
          }
          ((r = i), (t.updateQueue = r), r !== null && (t.flags |= 4));
        } else {
          ((o = i.nodeType === 9 ? i : i.ownerDocument),
            e === `http://www.w3.org/1999/xhtml` && (e = Xn(n)),
            e === `http://www.w3.org/1999/xhtml`
              ? n === `script`
                ? ((e = o.createElement(`div`)),
                  (e.innerHTML = `<script><\/script>`),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == `string`
                  ? (e = o.createElement(n, { is: r.is }))
                  : ((e = o.createElement(n)),
                    n === `select` &&
                      ((o = e), r.multiple ? (o.multiple = !0) : r.size && (o.size = r.size)))
              : (e = o.createElementNS(e, n)),
            (e[Ad] = t),
            (e[jd] = r),
            jf(e, t, !1, !1),
            (t.stateNode = e));
          e: {
            switch (((o = nr(n, r)), n)) {
              case `dialog`:
                (E(`cancel`, e), E(`close`, e), (i = r));
                break;
              case `iframe`:
              case `object`:
              case `embed`:
                (E(`load`, e), (i = r));
                break;
              case `video`:
              case `audio`:
                for (i = 0; i < vd.length; i++) E(vd[i], e);
                i = r;
                break;
              case `source`:
                (E(`error`, e), (i = r));
                break;
              case `img`:
              case `image`:
              case `link`:
                (E(`error`, e), E(`load`, e), (i = r));
                break;
              case `details`:
                (E(`toggle`, e), (i = r));
                break;
              case `input`:
                (Bn(e, r), (i = zn(e, r)), E(`invalid`, e));
                break;
              case `option`:
                i = r;
                break;
              case `select`:
                ((e._wrapperState = { wasMultiple: !!r.multiple }),
                  (i = P({}, r, { value: void 0 })),
                  E(`invalid`, e));
                break;
              case `textarea`:
                (qn(e, r), (i = Kn(e, r)), E(`invalid`, e));
                break;
              default:
                i = r;
            }
            for (a in (tr(n, i), (s = i), s))
              if (s.hasOwnProperty(a)) {
                var c = s[a];
                a === `style`
                  ? er(e, c)
                  : a === `dangerouslySetInnerHTML`
                    ? ((c = c ? c.__html : void 0), c != null && yl(e, c))
                    : a === `children`
                      ? typeof c == `string`
                        ? (n !== `textarea` || c !== ``) && Qn(e, c)
                        : typeof c == `number` && Qn(e, `` + c)
                      : a !== `suppressContentEditableWarning` &&
                        a !== `suppressHydrationWarning` &&
                        a !== `autoFocus` &&
                        (qc.hasOwnProperty(a)
                          ? c != null && a === `onScroll` && E(`scroll`, e)
                          : c != null && En(e, a, c, o));
              }
            switch (n) {
              case `input`:
                (In(e), Un(e, r, !1));
                break;
              case `textarea`:
                (In(e), Yn(e));
                break;
              case `option`:
                r.value != null && e.setAttribute(`value`, `` + Nn(r.value));
                break;
              case `select`:
                ((e.multiple = !!r.multiple),
                  (a = r.value),
                  a == null
                    ? r.defaultValue != null && Gn(e, !!r.multiple, r.defaultValue, !0)
                    : Gn(e, !!r.multiple, a, !1));
                break;
              default:
                typeof i.onClick == `function` && (e.onclick = zi);
            }
            switch (n) {
              case `button`:
              case `input`:
              case `select`:
              case `textarea`:
                r = !!r.autoFocus;
                break e;
              case `img`:
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return (A(t), null);
    case 6:
      if (e && t.stateNode != null) Nf(e, t, e.memoizedProps, r);
      else {
        if (typeof r != `string` && t.stateNode === null) throw Error(w(166));
        if (((n = za(mf.current)), za(ff.current), ha(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[Ad] = t),
            (a = r.nodeValue !== n) && ((e = Qd), e !== null))
          )
            switch (e.tag) {
              case 3:
                Ri(r.nodeValue, n, !!(e.mode & 1));
                break;
              case 5:
                !0 !== e.memoizedProps.suppressHydrationWarning &&
                  Ri(r.nodeValue, n, !!(e.mode & 1));
            }
          a && (t.flags |= 4);
        } else
          ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[Ad] = t),
            (t.stateNode = r));
      }
      return (A(t), null);
    case 13:
      if (
        (D(B),
        (r = t.memoizedState),
        e === null || (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (z && $d !== null && t.mode & 1 && !(t.flags & 128))
          (ga(), _a(), (t.flags |= 98560), (a = !1));
        else if (((a = ha(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!a) throw Error(w(318));
            if (((a = t.memoizedState), (a = a === null ? null : a.dehydrated), !a))
              throw Error(w(317));
            a[Ad] = t;
          } else (_a(), !(t.flags & 128) && (t.memoizedState = null), (t.flags |= 4));
          (A(t), (a = !1));
        } else (ef !== null && (Hs(ef), (ef = null)), (a = !0));
        if (!a) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 && (e === null || B.current & 1 ? Q === 0 && (Q = 3) : Qs())),
          t.updateQueue !== null && (t.flags |= 4),
          A(t),
          null);
    case 4:
      return (Va(), e === null && Ai(t.stateNode.containerInfo), A(t), null);
    case 10:
      return (wa(t.type._context), A(t), null);
    case 17:
      return (Zi(t.type) && Qi(), A(t), null);
    case 19:
      if ((D(B), (a = t.memoizedState), a === null)) return (A(t), null);
      if (((r = !!(t.flags & 128)), (o = a.rendering), o === null)) {
        if (r) fs(a, !1);
        else {
          if (Q !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null;) {
              if (((o = Wa(e)), o !== null)) {
                for (
                  t.flags |= 128,
                    fs(a, !1),
                    r = o.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;
                )
                  ((a = n),
                    (e = r),
                    (a.flags &= 0xe00002),
                    (o = a.alternate),
                    o === null
                      ? ((a.childLanes = 0),
                        (a.lanes = e),
                        (a.child = null),
                        (a.subtreeFlags = 0),
                        (a.memoizedProps = null),
                        (a.memoizedState = null),
                        (a.updateQueue = null),
                        (a.dependencies = null),
                        (a.stateNode = null))
                      : ((a.childLanes = o.childLanes),
                        (a.lanes = o.lanes),
                        (a.child = o.child),
                        (a.subtreeFlags = 0),
                        (a.deletions = null),
                        (a.memoizedProps = o.memoizedProps),
                        (a.memoizedState = o.memoizedState),
                        (a.updateQueue = o.updateQueue),
                        (a.type = o.type),
                        (e = o.dependencies),
                        (a.dependencies =
                          e === null ? null : { lanes: e.lanes, firstContext: e.firstContext })),
                    (n = n.sibling));
                return (O(B, (B.current & 1) | 2), t.child);
              }
              e = e.sibling;
            }
          a.tail !== null &&
            F() > Xf &&
            ((t.flags |= 128), (r = !0), fs(a, !1), (t.lanes = 4194304));
        }
      } else {
        if (!r) {
          if (((e = Wa(o)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              fs(a, !0),
              a.tail === null && a.tailMode === `hidden` && !o.alternate && !z)
            )
              return (A(t), null);
          } else
            2 * F() - a.renderingStartTime > Xf &&
              n !== 0x40000000 &&
              ((t.flags |= 128), (r = !0), fs(a, !1), (t.lanes = 4194304));
        }
        a.isBackwards
          ? ((o.sibling = t.child), (t.child = o))
          : ((n = a.last), n === null ? (t.child = o) : (n.sibling = o), (a.last = o));
      }
      return a.tail === null
        ? (A(t), null)
        : ((t = a.tail),
          (a.rendering = t),
          (a.tail = t.sibling),
          (a.renderingStartTime = F()),
          (t.sibling = null),
          (n = B.current),
          O(B, r ? (n & 1) | 2 : n & 1),
          t);
    case 22:
    case 23:
      return (
        Js(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1 ? Hf & 0x40000000 && (A(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : A(t),
        null
      );
    case 24:
    case 25:
      return null;
  }
  throw Error(w(156, t.tag));
}
function ms(e, t) {
  switch ((la(t), t.tag)) {
    case 1:
      return (
        Zi(t.type) && Qi(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        Va(),
        D(R),
        D(L),
        Ga(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return (Ua(t), null);
    case 13:
      if ((D(B), (e = t.memoizedState), e !== null && e.dehydrated !== null)) {
        if (t.alternate === null) throw Error(w(340));
        _a();
      }
      return ((e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null);
    case 19:
      return (D(B), null);
    case 4:
      return (Va(), null);
    case 10:
      return (wa(t.type._context), null);
    case 22:
    case 23:
      return (Js(), null);
    default:
      return null;
  }
}
function hs(e, t) {
  var n = e.ref;
  if (n !== null) {
    if (typeof n == `function`)
      try {
        n(null);
      } catch (n) {
        M(e, t, n);
      }
    else n.current = null;
  }
}
function gs(e, t, n) {
  try {
    n();
  } catch (n) {
    M(e, t, n);
  }
}
function _s(e, t) {
  if (((Cd = pu), (e = bi()), xi(e))) {
    if (`selectionStart` in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || r;
        var i = n.getSelection && n.getSelection();
        if (i && i.rangeCount !== 0) {
          n = i.anchorNode;
          var a = i.anchorOffset,
            o = i.focusNode;
          i = i.focusOffset;
          try {
            (n.nodeType, o.nodeType);
          } catch {
            n = null;
            break e;
          }
          var s = 0,
            c = -1,
            l = -1,
            u = 0,
            d = 0,
            f = e,
            p = null;
          t: for (;;) {
            for (
              var m;
              f !== n || (a !== 0 && f.nodeType !== 3) || (c = s + a),
                f !== o || (i !== 0 && f.nodeType !== 3) || (l = s + i),
                f.nodeType === 3 && (s += f.nodeValue.length),
                (m = f.firstChild) !== null;
            )
              ((p = f), (f = m));
            for (;;) {
              if (f === e) break t;
              if (
                (p === n && ++u === a && (c = s),
                p === o && ++d === i && (l = s),
                (m = f.nextSibling) !== null)
              )
                break;
              ((f = p), (p = f.parentNode));
            }
            f = m;
          }
          n = c === -1 || l === -1 ? null : { start: c, end: l };
        } else n = null;
      }
    n ||= { start: 0, end: 0 };
  } else n = null;
  for (wd = { focusedElem: e, selectionRange: n }, pu = !1, K = t; K !== null;)
    if (((t = K), (e = t.child), t.subtreeFlags & 1028 && e !== null)) ((e.return = t), (K = e));
    else
      for (; K !== null;) {
        t = K;
        try {
          var h = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (h !== null) {
                  var g = h.memoizedProps,
                    _ = h.memoizedState,
                    v = t.stateNode;
                  v.__reactInternalSnapshotBeforeUpdate = v.getSnapshotBeforeUpdate(
                    t.elementType === t.type ? g : Ao(t.type, g),
                    _
                  );
                }
                break;
              case 3:
                var y = t.stateNode.containerInfo;
                y.nodeType === 1
                  ? (y.textContent = ``)
                  : y.nodeType === 9 && y.documentElement && y.removeChild(y.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(w(163));
            }
        } catch (e) {
          M(t, t.return, e);
        }
        if (((e = t.sibling), e !== null)) {
          ((e.return = t.return), (K = e));
          break;
        }
        K = t.return;
      }
  return ((h = If), (If = !1), h);
}
function vs(e, t, n) {
  var r = t.updateQueue;
  if (((r = r === null ? null : r.lastEffect), r !== null)) {
    var i = (r = r.next);
    do {
      if ((i.tag & e) === e) {
        var a = i.destroy;
        ((i.destroy = void 0), a !== void 0 && gs(t, n, a));
      }
      i = i.next;
    } while (i !== r);
  }
}
function ys(e, t) {
  if (((t = t.updateQueue), (t = t === null ? null : t.lastEffect), t !== null)) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function bs(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    (e.tag, (e = n), typeof t == `function` ? t(e) : (t.current = e));
  }
}
function xs(e) {
  var t = e.alternate;
  (t !== null && ((e.alternate = null), xs(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null && (delete t[Ad], delete t[jd], delete t[Nd], delete t[Pd], delete t[Fd])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null));
}
function Ss(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Cs(e) {
  e: for (;;) {
    for (; e.sibling === null;) {
      if (e.return === null || Ss(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      ((e.child.return = e), (e = e.child));
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function ws(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = zi)));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (ws(e, t, n), e = e.sibling; e !== null;) (ws(e, t, n), (e = e.sibling));
}
function Ts(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (Ts(e, t, n), e = e.sibling; e !== null;) (Ts(e, t, n), (e = e.sibling));
}
function Es(e, t, n) {
  for (n = n.child; n !== null;) (Ds(e, t, n), (n = n.sibling));
}
function Ds(e, t, n) {
  if (Kl && typeof Kl.onCommitFiberUnmount == `function`)
    try {
      Kl.onCommitFiberUnmount(Gl, n);
    } catch {}
  switch (n.tag) {
    case 5:
      G || hs(n, t);
    case 6:
      var r = q,
        i = Lf;
      ((q = null),
        Es(e, t, n),
        (q = r),
        (Lf = i),
        q !== null &&
          (Lf
            ? ((e = q),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : q.removeChild(n.stateNode)));
      break;
    case 18:
      q !== null &&
        (Lf
          ? ((e = q),
            (n = n.stateNode),
            e.nodeType === 8 ? Hi(e.parentNode, n) : e.nodeType === 1 && Hi(e, n),
            Vr(e))
          : Hi(q, n.stateNode));
      break;
    case 4:
      ((r = q),
        (i = Lf),
        (q = n.stateNode.containerInfo),
        (Lf = !0),
        Es(e, t, n),
        (q = r),
        (Lf = i));
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!G && ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))) {
        i = r = r.next;
        do {
          var a = i,
            o = a.destroy;
          ((a = a.tag), o !== void 0 && (a & 2 || a & 4) && gs(n, t, o), (i = i.next));
        } while (i !== r);
      }
      Es(e, t, n);
      break;
    case 1:
      if (!G && (hs(n, t), (r = n.stateNode), typeof r.componentWillUnmount == `function`))
        try {
          ((r.props = n.memoizedProps), (r.state = n.memoizedState), r.componentWillUnmount());
        } catch (e) {
          M(n, t, e);
        }
      Es(e, t, n);
      break;
    case 21:
      Es(e, t, n);
      break;
    case 22:
      n.mode & 1 ? ((G = (r = G) || n.memoizedState !== null), Es(e, t, n), (G = r)) : Es(e, t, n);
      break;
    default:
      Es(e, t, n);
  }
}
function Os(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    (n === null && (n = e.stateNode = new Ff()),
      t.forEach(function (t) {
        var r = dc.bind(null, e, t);
        n.has(t) || (n.add(t), t.then(r, r));
      }));
  }
}
function ks(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var i = n[r];
      try {
        var a = e,
          o = t,
          s = o;
        e: for (; s !== null;) {
          switch (s.tag) {
            case 5:
              ((q = s.stateNode), (Lf = !1));
              break e;
            case 3:
            case 4:
              ((q = s.stateNode.containerInfo), (Lf = !0));
              break e;
          }
          s = s.return;
        }
        if (q === null) throw Error(w(160));
        (Ds(a, o, i), (q = null), (Lf = !1));
        var c = i.alternate;
        (c !== null && (c.return = null), (i.return = null));
      } catch (e) {
        M(i, t, e);
      }
    }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null;) (As(t, e), (t = t.sibling));
}
function As(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((ks(t, e), js(e), r & 4)) {
        try {
          (vs(3, e, e.return), ys(3, e));
        } catch (t) {
          M(e, e.return, t);
        }
        try {
          vs(5, e, e.return);
        } catch (t) {
          M(e, e.return, t);
        }
      }
      break;
    case 1:
      (ks(t, e), js(e), r & 512 && n !== null && hs(n, n.return));
      break;
    case 5:
      if ((ks(t, e), js(e), r & 512 && n !== null && hs(n, n.return), e.flags & 32)) {
        var i = e.stateNode;
        try {
          Qn(i, ``);
        } catch (t) {
          M(e, e.return, t);
        }
      }
      if (r & 4 && ((i = e.stateNode), i != null)) {
        var a = e.memoizedProps,
          o = n === null ? a : n.memoizedProps,
          s = e.type,
          c = e.updateQueue;
        if (((e.updateQueue = null), c !== null))
          try {
            (s === `input` && a.type === `radio` && a.name != null && Vn(i, a), nr(s, o));
            var l = nr(s, a);
            for (o = 0; o < c.length; o += 2) {
              var u = c[o],
                d = c[o + 1];
              u === `style`
                ? er(i, d)
                : u === `dangerouslySetInnerHTML`
                  ? yl(i, d)
                  : u === `children`
                    ? Qn(i, d)
                    : En(i, u, d, l);
            }
            switch (s) {
              case `input`:
                Hn(i, a);
                break;
              case `textarea`:
                Jn(i, a);
                break;
              case `select`:
                var f = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!a.multiple;
                var p = a.value;
                p == null
                  ? f !== !!a.multiple &&
                    (a.defaultValue == null
                      ? Gn(i, !!a.multiple, a.multiple ? [] : ``, !1)
                      : Gn(i, !!a.multiple, a.defaultValue, !0))
                  : Gn(i, !!a.multiple, p, !1);
            }
            i[jd] = a;
          } catch (t) {
            M(e, e.return, t);
          }
      }
      break;
    case 6:
      if ((ks(t, e), js(e), r & 4)) {
        if (e.stateNode === null) throw Error(w(162));
        ((i = e.stateNode), (a = e.memoizedProps));
        try {
          i.nodeValue = a;
        } catch (t) {
          M(e, e.return, t);
        }
      }
      break;
    case 3:
      if ((ks(t, e), js(e), r & 4 && n !== null && n.memoizedState.isDehydrated))
        try {
          Vr(t.containerInfo);
        } catch (t) {
          M(e, e.return, t);
        }
      break;
    case 4:
      (ks(t, e), js(e));
      break;
    case 13:
      (ks(t, e),
        js(e),
        (i = e.child),
        i.flags & 8192 &&
          ((a = i.memoizedState !== null),
          (i.stateNode.isHidden = a),
          !a || (i.alternate !== null && i.alternate.memoizedState !== null) || (Yf = F())),
        r & 4 && Os(e));
      break;
    case 22:
      if (
        ((u = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((G = (l = G) || u), ks(t, e), (G = l)) : ks(t, e),
        js(e),
        r & 8192)
      ) {
        if (((l = e.memoizedState !== null), (e.stateNode.isHidden = l) && !u && e.mode & 1))
          for (K = e, u = e.child; u !== null;) {
            for (d = K = u; K !== null;) {
              switch (((f = K), (p = f.child), f.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  vs(4, f, f.return);
                  break;
                case 1:
                  hs(f, f.return);
                  var m = f.stateNode;
                  if (typeof m.componentWillUnmount == `function`) {
                    ((r = f), (n = f.return));
                    try {
                      ((t = r),
                        (m.props = t.memoizedProps),
                        (m.state = t.memoizedState),
                        m.componentWillUnmount());
                    } catch (e) {
                      M(r, n, e);
                    }
                  }
                  break;
                case 5:
                  hs(f, f.return);
                  break;
                case 22:
                  if (f.memoizedState !== null) {
                    Fs(d);
                    continue;
                  }
              }
              p === null ? Fs(d) : ((p.return = f), (K = p));
            }
            u = u.sibling;
          }
        e: for (u = null, d = e; ;) {
          if (d.tag === 5) {
            if (u === null) {
              u = d;
              try {
                ((i = d.stateNode),
                  l
                    ? ((a = i.style),
                      typeof a.setProperty == `function`
                        ? a.setProperty(`display`, `none`, `important`)
                        : (a.display = `none`))
                    : ((s = d.stateNode),
                      (c = d.memoizedProps.style),
                      (o = c != null && c.hasOwnProperty(`display`) ? c.display : null),
                      (s.style.display = $n(`display`, o))));
              } catch (t) {
                M(e, e.return, t);
              }
            }
          } else if (d.tag === 6) {
            if (u === null)
              try {
                d.stateNode.nodeValue = l ? `` : d.memoizedProps;
              } catch (t) {
                M(e, e.return, t);
              }
          } else if (
            ((d.tag !== 22 && d.tag !== 23) || d.memoizedState === null || d === e) &&
            d.child !== null
          ) {
            ((d.child.return = d), (d = d.child));
            continue;
          }
          if (d === e) break;
          for (; d.sibling === null;) {
            if (d.return === null || d.return === e) break e;
            (u === d && (u = null), (d = d.return));
          }
          (u === d && (u = null), (d.sibling.return = d.return), (d = d.sibling));
        }
      }
      break;
    case 19:
      (ks(t, e), js(e), r & 4 && Os(e));
      break;
    case 21:
      break;
    default:
      (ks(t, e), js(e));
  }
}
function js(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null;) {
          if (Ss(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(w(160));
      }
      switch (r.tag) {
        case 5:
          var i = r.stateNode;
          (r.flags & 32 && (Qn(i, ``), (r.flags &= -33)), Ts(e, Cs(e), i));
          break;
        case 3:
        case 4:
          var a = r.stateNode.containerInfo;
          ws(e, Cs(e), a);
          break;
        default:
          throw Error(w(161));
      }
    } catch (t) {
      M(e, e.return, t);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Ms(e, t, n) {
  ((K = e), Ns(e, t, n));
}
function Ns(e, t, n) {
  for (var r = !!(e.mode & 1); K !== null;) {
    var i = K,
      a = i.child;
    if (i.tag === 22 && r) {
      var o = i.memoizedState !== null || Pf;
      if (!o) {
        var s = i.alternate,
          c = (s !== null && s.memoizedState !== null) || G;
        s = Pf;
        var l = G;
        if (((Pf = o), (G = c) && !l))
          for (K = i; K !== null;)
            ((o = K),
              (c = o.child),
              (o.tag === 22 && o.memoizedState !== null) || c === null
                ? Is(i)
                : ((c.return = o), (K = c)));
        for (; a !== null;) ((K = a), Ns(a, t, n), (a = a.sibling));
        ((K = i), (Pf = s), (G = l));
      }
      Ps(e, t, n);
    } else i.subtreeFlags & 8772 && a !== null ? ((a.return = i), (K = a)) : Ps(e, t, n);
  }
}
function Ps(e) {
  for (; K !== null;) {
    var t = K;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              G || ys(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !G) {
                if (n === null) r.componentDidMount();
                else {
                  var i = t.elementType === t.type ? n.memoizedProps : Ao(t.type, n.memoizedProps);
                  r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
                }
              }
              var a = t.updateQueue;
              a !== null && Ra(t, a, r);
              break;
            case 3:
              var o = t.updateQueue;
              if (o !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                    case 1:
                      n = t.child.stateNode;
                  }
                Ra(t, o, n);
              }
              break;
            case 5:
              var s = t.stateNode;
              if (n === null && t.flags & 4) {
                n = s;
                var c = t.memoizedProps;
                switch (t.type) {
                  case `button`:
                  case `input`:
                  case `select`:
                  case `textarea`:
                    c.autoFocus && n.focus();
                    break;
                  case `img`:
                    c.src && (n.src = c.src);
                }
              }
              break;
            case 6:
            case 4:
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var l = t.alternate;
                if (l !== null) {
                  var u = l.memoizedState;
                  if (u !== null) {
                    var d = u.dehydrated;
                    d !== null && Vr(d);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(w(163));
          }
        G || (t.flags & 512 && bs(t));
      } catch (e) {
        M(t, t.return, e);
      }
    }
    if (t === e) {
      K = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      ((n.return = t.return), (K = n));
      break;
    }
    K = t.return;
  }
}
function Fs(e) {
  for (; K !== null;) {
    var t = K;
    if (t === e) {
      K = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      ((n.return = t.return), (K = n));
      break;
    }
    K = t.return;
  }
}
function Is(e) {
  for (; K !== null;) {
    var t = K;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            ys(4, t);
          } catch (e) {
            M(t, n, e);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == `function`) {
            var i = t.return;
            try {
              r.componentDidMount();
            } catch (e) {
              M(t, i, e);
            }
          }
          var a = t.return;
          try {
            bs(t);
          } catch (e) {
            M(t, a, e);
          }
          break;
        case 5:
          var o = t.return;
          try {
            bs(t);
          } catch (e) {
            M(t, o, e);
          }
      }
    } catch (e) {
      M(t, t.return, e);
    }
    if (t === e) {
      K = null;
      break;
    }
    var s = t.sibling;
    if (s !== null) {
      ((s.return = t.return), (K = s));
      break;
    }
    K = t.return;
  }
}
function j() {
  return J & 6 ? F() : op === -1 ? (op = F()) : op;
}
function Ls(e) {
  return e.mode & 1
    ? J & 2 && Z !== 0
      ? Z & -Z
      : tf.transition === null
        ? ((e = I), e === 0 && ((e = r.event), (e = e === void 0 ? 16 : Kr(e.type))), e)
        : (sp === 0 && (sp = Dr()), sp)
    : 1;
}
function Rs(e, t, n, r) {
  if (50 < ip) throw ((ip = 0), (ap = null), Error(w(185)));
  (kr(e, n, r),
    (J & 2 && e === Y) ||
      (e === Y && (!(J & 2) && (Kf |= n), Q === 4 && Ws(e, Z)),
      zs(e, r),
      n === 1 && J === 0 && !(t.mode & 1) && ((Xf = F() + 500), Vd && aa())));
}
function zs(e, t) {
  var n = e.callbackNode;
  Tr(e, t);
  var r = Cr(e, e === Y ? Z : 0);
  if (r === 0) (n !== null && Il(n), (e.callbackNode = null), (e.callbackPriority = 0));
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && Il(n), t === 1))
      (e.tag === 0 ? ia(Gs.bind(null, e)) : ra(Gs.bind(null, e)),
        Od(function () {
          !(J & 6) && aa();
        }),
        (n = null));
    else {
      switch (Mr(r)) {
        case 1:
          n = Bl;
          break;
        case 4:
          n = Vl;
          break;
        case 16:
          n = Hl;
          break;
        case 536870912:
          n = Wl;
          break;
        default:
          n = Hl;
      }
      n = fc(n, Bs.bind(null, e));
    }
    ((e.callbackPriority = t), (e.callbackNode = n));
  }
}
function Bs(e, t) {
  if (((op = -1), (sp = 0), J & 6)) throw Error(w(327));
  var n = e.callbackNode;
  if (oc() && e.callbackNode !== n) return null;
  var r = Cr(e, e === Y ? Z : 0);
  if (r === 0) return null;
  if (r & 30 || (r & e.expiredLanes) !== 0 || t) t = $s(e, r);
  else {
    t = r;
    var i = J;
    J |= 2;
    var a = Zs();
    (Y === e && Z === t) || ((Zf = null), (Xf = F() + 500), Ys(e, t));
    do
      try {
        tc();
        break;
      } catch (t) {
        Xs(e, t);
      }
    while (1);
    (Ca(), (zf.current = a), (J = i), X === null ? ((Y = null), (Z = 0), (t = Q)) : (t = 0));
  }
  if (t !== 0) {
    if ((t === 2 && ((i = Er(e)), i !== 0 && ((r = i), (t = Vs(e, i)))), t === 1))
      throw ((n = Wf), Ys(e, 0), Ws(e, r), zs(e, F()), n);
    if (t === 6) Ws(e, r);
    else {
      if (
        ((i = e.current.alternate),
        !(r & 30) &&
          !Us(i) &&
          ((t = $s(e, r)), t === 2 && ((a = Er(e)), a !== 0 && ((r = a), (t = Vs(e, a)))), t === 1))
      )
        throw ((n = Wf), Ys(e, 0), Ws(e, r), zs(e, F()), n);
      switch (((e.finishedWork = i), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(w(345));
        case 2:
          ic(e, $, Zf);
          break;
        case 3:
          if ((Ws(e, r), (r & 0x7c00000) === r && ((t = Yf + 500 - F()), 10 < t))) {
            if (Cr(e, 0) !== 0) break;
            if (((i = e.suspendedLanes), (i & r) !== r)) {
              (j(), (e.pingedLanes |= e.suspendedLanes & i));
              break;
            }
            e.timeoutHandle = Td(ic.bind(null, e, $, Zf), t);
            break;
          }
          ic(e, $, Zf);
          break;
        case 4:
          if ((Ws(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, i = -1; 0 < r;) {
            var o = 31 - ql(r);
            ((a = 1 << o), (o = t[o]), o > i && (i = o), (r &= ~a));
          }
          if (
            ((r = i),
            (r = F() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                  ? 480
                  : 1080 > r
                    ? 1080
                    : 1920 > r
                      ? 1920
                      : 3e3 > r
                        ? 3e3
                        : 4320 > r
                          ? 4320
                          : 1960 * Rf(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = Td(ic.bind(null, e, $, Zf), r);
            break;
          }
          ic(e, $, Zf);
          break;
        case 5:
          ic(e, $, Zf);
          break;
        default:
          throw Error(w(329));
      }
    }
  }
  return (zs(e, F()), e.callbackNode === n ? Bs.bind(null, e) : null);
}
function Vs(e, t) {
  var n = Jf;
  return (
    e.current.memoizedState.isDehydrated && (Ys(e, t).flags |= 256),
    (e = $s(e, t)),
    e !== 2 && ((t = $), ($ = n), t !== null && Hs(t)),
    e
  );
}
function Hs(e) {
  $ === null ? ($ = e) : $.push.apply($, e);
}
function Us(e) {
  for (var t = e; ;) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var i = n[r],
            a = i.getSnapshot;
          i = i.value;
          try {
            if (!td(a(), i)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null)) ((n.return = t), (t = n));
    else {
      if (t === e) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
  }
  return !0;
}
function Ws(e, t) {
  for (
    t &= ~qf, t &= ~Kf, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes;
    0 < t;
  ) {
    var n = 31 - ql(t),
      r = 1 << n;
    ((e[n] = -1), (t &= ~r));
  }
}
function Gs(e) {
  if (J & 6) throw Error(w(327));
  oc();
  var t = Cr(e, 0);
  if (!(t & 1)) return (zs(e, F()), null);
  var n = $s(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Er(e);
    r !== 0 && ((t = r), (n = Vs(e, r)));
  }
  if (n === 1) throw ((n = Wf), Ys(e, 0), Ws(e, t), zs(e, F()), n);
  if (n === 6) throw Error(w(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    ic(e, $, Zf),
    zs(e, F()),
    null
  );
}
function Ks(e, t) {
  var n = J;
  J |= 1;
  try {
    return e(t);
  } finally {
    ((J = n), J === 0 && ((Xf = F() + 500), Vd && aa()));
  }
}
function qs(e) {
  np !== null && np.tag === 0 && !(J & 6) && oc();
  var t = J;
  J |= 1;
  var n = Vf.transition,
    r = I;
  try {
    if (((Vf.transition = null), (I = 1), e)) return e();
  } finally {
    ((I = r), (Vf.transition = n), (J = t), !(J & 6) && aa());
  }
}
function Js() {
  ((Hf = Uf.current), D(Uf));
}
function Ys(e, t) {
  ((e.finishedWork = null), (e.finishedLanes = 0));
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), Ed(n)), X !== null))
    for (n = X.return; n !== null;) {
      var r = n;
      switch ((la(r), r.tag)) {
        case 1:
          ((r = r.type.childContextTypes), r != null && Qi());
          break;
        case 3:
          (Va(), D(R), D(L), Ga());
          break;
        case 5:
          Ua(r);
          break;
        case 4:
          Va();
          break;
        case 13:
        case 19:
          D(B);
          break;
        case 10:
          wa(r.type._context);
          break;
        case 22:
        case 23:
          Js();
      }
      n = n.return;
    }
  if (
    ((Y = e),
    (X = e = _c(e.current, null)),
    (Z = Hf = t),
    (Q = 0),
    (Wf = null),
    (qf = Kf = Gf = 0),
    ($ = Jf = null),
    lf !== null)
  ) {
    for (t = 0; t < lf.length; t++)
      if (((n = lf[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var i = r.next,
          a = n.pending;
        if (a !== null) {
          var o = a.next;
          ((a.next = i), (r.next = o));
        }
        n.pending = r;
      }
    lf = null;
  }
  return e;
}
function Xs(e, t) {
  do {
    var n = X;
    try {
      if ((Ca(), (gf.current = Cf), yf)) {
        for (var r = V.memoizedState; r !== null;) {
          var i = r.queue;
          (i !== null && (i.pending = null), (r = r.next));
        }
        yf = !1;
      }
      if (
        ((vf = 0),
        (U = H = V = null),
        (bf = !1),
        (xf = 0),
        (Bf.current = null),
        n === null || n.return === null)
      ) {
        ((Q = 1), (Wf = t), (X = null));
        break;
      }
      e: {
        var a = e,
          o = n.return,
          s = n,
          c = t;
        if (
          ((t = Z), (s.flags |= 32768), typeof c == `object` && c && typeof c.then == `function`)
        ) {
          var l = c,
            u = s,
            d = u.tag;
          if (!(u.mode & 1) && (d === 0 || d === 11 || d === 15)) {
            var f = u.alternate;
            f
              ? ((u.updateQueue = f.updateQueue),
                (u.memoizedState = f.memoizedState),
                (u.lanes = f.lanes))
              : ((u.updateQueue = null), (u.memoizedState = null));
          }
          var p = Ho(o);
          if (p !== null) {
            ((p.flags &= -257), Uo(p, o, s, a, t), p.mode & 1 && Vo(a, l, t), (t = p), (c = l));
            var m = t.updateQueue;
            if (m === null) {
              var h = /* @__PURE__ */ new Set();
              (h.add(c), (t.updateQueue = h));
            } else m.add(c);
            break e;
          }
          if (!(t & 1)) {
            (Vo(a, l, t), Qs());
            break e;
          }
          c = Error(w(426));
        } else if (z && s.mode & 1) {
          var g = Ho(o);
          if (g !== null) {
            (!(g.flags & 65536) && (g.flags |= 256), Uo(g, o, s, a, t), va(Io(c, s)));
            break e;
          }
        }
        ((a = c = Io(c, s)), Q !== 4 && (Q = 2), Jf === null ? (Jf = [a]) : Jf.push(a), (a = o));
        do {
          switch (a.tag) {
            case 3:
              ((a.flags |= 65536), (t &= -t), (a.lanes |= t));
              var _ = zo(a, c, t);
              Ia(a, _);
              break e;
            case 1:
              s = c;
              var v = a.type,
                y = a.stateNode;
              if (
                !(a.flags & 128) &&
                (typeof v.getDerivedStateFromError == `function` ||
                  (y !== null &&
                    typeof y.componentDidCatch == `function` &&
                    (ep === null || !ep.has(y))))
              ) {
                ((a.flags |= 65536), (t &= -t), (a.lanes |= t));
                var b = Bo(a, s, t);
                Ia(a, b);
                break e;
              }
          }
          a = a.return;
        } while (a !== null);
      }
      rc(n);
    } catch (e) {
      ((t = e), X === n && n !== null && (X = n = n.return));
      continue;
    }
    break;
  } while (1);
}
function Zs() {
  var e = zf.current;
  return ((zf.current = Cf), e === null ? Cf : e);
}
function Qs() {
  ((Q !== 0 && Q !== 3 && Q !== 2) || (Q = 4),
    Y === null || (!(Gf & 0xfffffff) && !(Kf & 0xfffffff)) || Ws(Y, Z));
}
function $s(e, t) {
  var n = J;
  J |= 2;
  var r = Zs();
  (Y === e && Z === t) || ((Zf = null), Ys(e, t));
  do
    try {
      ec();
      break;
    } catch (t) {
      Xs(e, t);
    }
  while (1);
  if ((Ca(), (J = n), (zf.current = r), X !== null)) throw Error(w(261));
  return ((Y = null), (Z = 0), Q);
}
function ec() {
  for (; X !== null;) nc(X);
}
function tc() {
  for (; X !== null && !Ll();) nc(X);
}
function nc(e) {
  var t = cp(e.alternate, e, Hf);
  ((e.memoizedProps = e.pendingProps), t === null ? rc(e) : (X = t), (Bf.current = null));
}
function rc(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = ms(n, t)), n !== null)) {
        ((n.flags &= 32767), (X = n));
        return;
      }
      if (e === null) {
        ((Q = 6), (X = null));
        return;
      }
      ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
    } else if (((n = ps(n, t, Hf)), n !== null)) {
      X = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      X = t;
      return;
    }
    X = t = e;
  } while (t !== null);
  Q === 0 && (Q = 5);
}
function ic(e, t, n) {
  var r = I,
    i = Vf.transition;
  try {
    ((Vf.transition = null), (I = 1), ac(e, t, n, r));
  } finally {
    ((Vf.transition = i), (I = r));
  }
  return null;
}
function ac(e, t, n, r) {
  do oc();
  while (np !== null);
  if (J & 6) throw Error(w(327));
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current)) throw Error(w(177));
  ((e.callbackNode = null), (e.callbackPriority = 0));
  var a = n.lanes | n.childLanes;
  if (
    (Ar(e, a),
    e === Y && ((X = Y = null), (Z = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      tp ||
      ((tp = !0),
      fc(Hl, function () {
        return (oc(), null);
      })),
    (a = !!(n.flags & 15990)),
    n.subtreeFlags & 15990 || a)
  ) {
    ((a = Vf.transition), (Vf.transition = null));
    var o = I;
    I = 1;
    var s = J;
    ((J |= 4),
      (Bf.current = null),
      _s(e, n),
      As(n, e),
      Si(wd),
      (pu = !!Cd),
      (wd = Cd = null),
      (e.current = n),
      Ms(n, e, i),
      Rl(),
      (J = s),
      (I = o),
      (Vf.transition = a));
  } else e.current = n;
  if (
    (tp && ((tp = !1), (np = e), (rp = i)),
    (a = e.pendingLanes),
    a === 0 && (ep = null),
    br(n.stateNode, r),
    zs(e, F()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      ((i = t[n]), r(i.value, { componentStack: i.stack, digest: i.digest }));
  if (Qf) throw ((Qf = !1), (e = $f), ($f = null), e);
  return (
    rp & 1 && e.tag !== 0 && oc(),
    (a = e.pendingLanes),
    a & 1 ? (e === ap ? ip++ : ((ip = 0), (ap = e))) : (ip = 0),
    aa(),
    null
  );
}
function oc() {
  if (np !== null) {
    var e = Mr(rp),
      t = Vf.transition,
      n = I;
    try {
      if (((Vf.transition = null), (I = 16 > e ? 16 : e), np === null)) var r = !1;
      else {
        if (((e = np), (np = null), (rp = 0), J & 6)) throw Error(w(331));
        var i = J;
        for (J |= 4, K = e.current; K !== null;) {
          var a = K,
            o = a.child;
          if (K.flags & 16) {
            var s = a.deletions;
            if (s !== null) {
              for (var c = 0; c < s.length; c++) {
                var l = s[c];
                for (K = l; K !== null;) {
                  var u = K;
                  switch (u.tag) {
                    case 0:
                    case 11:
                    case 15:
                      vs(8, u, a);
                  }
                  var d = u.child;
                  if (d !== null) ((d.return = u), (K = d));
                  else
                    for (; K !== null;) {
                      u = K;
                      var f = u.sibling,
                        p = u.return;
                      if ((xs(u), u === l)) {
                        K = null;
                        break;
                      }
                      if (f !== null) {
                        ((f.return = p), (K = f));
                        break;
                      }
                      K = p;
                    }
                }
              }
              var m = a.alternate;
              if (m !== null) {
                var h = m.child;
                if (h !== null) {
                  m.child = null;
                  do {
                    var g = h.sibling;
                    ((h.sibling = null), (h = g));
                  } while (h !== null);
                }
              }
              K = a;
            }
          }
          if (a.subtreeFlags & 2064 && o !== null) ((o.return = a), (K = o));
          else
            for (; K !== null;) {
              if (((a = K), a.flags & 2048))
                switch (a.tag) {
                  case 0:
                  case 11:
                  case 15:
                    vs(9, a, a.return);
                }
              var _ = a.sibling;
              if (_ !== null) {
                ((_.return = a.return), (K = _));
                break;
              }
              K = a.return;
            }
        }
        var v = e.current;
        for (K = v; K !== null;) {
          o = K;
          var y = o.child;
          if (o.subtreeFlags & 2064 && y !== null) ((y.return = o), (K = y));
          else
            for (o = v; K !== null;) {
              if (((s = K), s.flags & 2048))
                try {
                  switch (s.tag) {
                    case 0:
                    case 11:
                    case 15:
                      ys(9, s);
                  }
                } catch (e) {
                  M(s, s.return, e);
                }
              if (s === o) {
                K = null;
                break;
              }
              var b = s.sibling;
              if (b !== null) {
                ((b.return = s.return), (K = b));
                break;
              }
              K = s.return;
            }
        }
        if (((J = i), aa(), Kl && typeof Kl.onPostCommitFiberRoot == `function`))
          try {
            Kl.onPostCommitFiberRoot(Gl, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      ((I = n), (Vf.transition = t));
    }
  }
  return !1;
}
function sc(e, t, n) {
  ((t = Io(n, t)),
    (t = zo(e, t, 1)),
    (e = Pa(e, t, 1)),
    (t = j()),
    e !== null && (kr(e, 1, t), zs(e, t)));
}
function M(e, t, n) {
  if (e.tag === 3) sc(e, e, n);
  else
    for (; t !== null;) {
      if (t.tag === 3) {
        sc(t, e, n);
        break;
      }
      if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == `function` ||
          (typeof r.componentDidCatch == `function` && (ep === null || !ep.has(r)))
        ) {
          ((e = Io(n, e)),
            (e = Bo(t, e, 1)),
            (t = Pa(t, e, 1)),
            (e = j()),
            t !== null && (kr(t, 1, e), zs(t, e)));
          break;
        }
      }
      t = t.return;
    }
}
function cc(e, t, n) {
  var r = e.pingCache;
  (r !== null && r.delete(t),
    (t = j()),
    (e.pingedLanes |= e.suspendedLanes & n),
    Y === e &&
      (Z & n) === n &&
      (Q === 4 || (Q === 3 && (Z & 0x7c00000) === Z && 500 > F() - Yf) ? Ys(e, 0) : (qf |= n)),
    zs(e, t));
}
function lc(e, t) {
  t === 0 && (e.mode & 1 ? ((t = Zl), (Zl <<= 1), !(Zl & 0x7c00000) && (Zl = 4194304)) : (t = 1));
  var n = j();
  ((e = Aa(e, t)), e !== null && (kr(e, t, n), zs(e, n)));
}
function uc(e) {
  var t = e.memoizedState,
    n = 0;
  (t !== null && (n = t.retryLane), lc(e, n));
}
function dc(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        i = e.memoizedState;
      i !== null && (n = i.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(w(314));
  }
  (r !== null && r.delete(t), lc(e, n));
}
function fc(e, t) {
  return Fl(e, t);
}
function pc(e, t, n, r) {
  ((this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null));
}
function mc(e, t, n, r) {
  return new pc(e, t, n, r);
}
function hc(e) {
  return ((e = e.prototype), !(!e || !e.isReactComponent));
}
function gc(e) {
  if (typeof e == `function`) return +!!hc(e);
  if (e != null) {
    if (((e = e.$$typeof), e === cl)) return 11;
    if (e === dl) return 14;
  }
  return 2;
}
function _c(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = mc(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 0xe00000),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function vc(e, t, n, r, i, a) {
  var o = 2;
  if (((r = e), typeof e == `function`)) hc(e) && (o = 1);
  else if (typeof e == `string`) o = 5;
  else
    e: switch (e) {
      case rl:
        return yc(n.children, i, a, t);
      case il:
        ((o = 8), (i |= 8));
        break;
      case al:
        return ((e = mc(12, n, t, i | 2)), (e.elementType = al), (e.lanes = a), e);
      case ll:
        return ((e = mc(13, n, t, i)), (e.elementType = ll), (e.lanes = a), e);
      case ul:
        return ((e = mc(19, n, t, i)), (e.elementType = ul), (e.lanes = a), e);
      case pl:
        return bc(n, i, a, t);
      default:
        if (typeof e == `object` && e)
          switch (e.$$typeof) {
            case ol:
              o = 10;
              break e;
            case sl:
              o = 9;
              break e;
            case cl:
              o = 11;
              break e;
            case dl:
              o = 14;
              break e;
            case fl:
              ((o = 16), (r = null));
              break e;
          }
        throw Error(w(130, e == null ? e : typeof e, ``));
    }
  return ((t = mc(o, n, t, i)), (t.elementType = e), (t.type = r), (t.lanes = a), t);
}
function yc(e, t, n, r) {
  return ((e = mc(7, e, r, t)), (e.lanes = n), e);
}
function bc(e, t, n, r) {
  return (
    (e = mc(22, e, r, t)),
    (e.elementType = pl),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function xc(e, t, n) {
  return ((e = mc(6, e, null, t)), (e.lanes = n), e);
}
function Sc(e, t, n) {
  return (
    (t = mc(4, e.children === null ? [] : e.children, e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function Cc(e, t, n, r, i) {
  ((this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork = this.pingCache = this.current = this.pendingChildren = null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = Or(0)),
    (this.expirationTimes = Or(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = Or(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = i),
    (this.mutableSourceEagerHydrationData = null));
}
function wc(e, t, n, r, i, a, o, s, c) {
  return (
    (e = new Cc(e, t, n, s, c)),
    t === 1 ? ((t = 1), !0 === a && (t |= 8)) : (t = 0),
    (a = mc(3, null, null, t)),
    (e.current = a),
    (a.stateNode = e),
    (a.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    ja(a),
    e
  );
}
function Tc(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: nl,
    key: r == null ? null : `` + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function Ec(e) {
  if (!e) return Rd;
  e = e._reactInternals;
  e: {
    if (mr(e) !== e || e.tag !== 1) throw Error(w(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Zi(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(w(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Zi(n)) return ea(e, n, t);
  }
  return t;
}
function Dc(e, t, n, r, i, a, o, s, c) {
  return (
    (e = wc(n, r, !0, e, i, a, o, s, c)),
    (e.context = Ec(null)),
    (n = e.current),
    (r = j()),
    (i = Ls(n)),
    (a = Na(r, i)),
    (a.callback = t ?? null),
    Pa(n, a, i),
    (e.current.lanes = i),
    kr(e, i, r),
    zs(e, r),
    e
  );
}
function Oc(e, t, n, r) {
  var i = t.current,
    a = j(),
    o = Ls(i);
  return (
    (n = Ec(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = Na(a, o)),
    (t.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = Pa(i, t, o)),
    e !== null && (Rs(e, i, o, a), Fa(e, i, o)),
    o
  );
}
function kc(e) {
  return ((e = e.current), e.child ? (e.child.tag, e.child.stateNode) : null);
}
function Ac(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function jc(e, t) {
  (Ac(e, t), (e = e.alternate) && Ac(e, t));
}
function Mc() {
  return null;
}
function Nc(e) {
  this._internalRoot = e;
}
function Pc(e) {
  this._internalRoot = e;
}
function Fc(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function Ic(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== ` react-mount-point-unstable `))
  );
}
function Lc() {}
function Rc(e, t, n, r, i) {
  if (i) {
    if (typeof r == `function`) {
      var a = r;
      r = function () {
        var e = kc(o);
        a.call(e);
      };
    }
    var o = Dc(t, r, e, 0, null, !1, !1, ``, Lc);
    return (
      (e._reactRootContainer = o),
      (e[Md] = o.current),
      Ai(e.nodeType === 8 ? e.parentNode : e),
      qs(),
      o
    );
  }
  for (; (i = e.lastChild);) e.removeChild(i);
  if (typeof r == `function`) {
    var s = r;
    r = function () {
      var e = kc(c);
      s.call(e);
    };
  }
  var c = wc(e, 0, !1, null, null, !1, !1, ``, Lc);
  return (
    (e._reactRootContainer = c),
    (e[Md] = c.current),
    Ai(e.nodeType === 8 ? e.parentNode : e),
    qs(function () {
      Oc(t, c, n, r);
    }),
    c
  );
}
function zc(e, t, n, r, i) {
  var a = n._reactRootContainer;
  if (a) {
    var o = a;
    if (typeof i == `function`) {
      var s = i;
      i = function () {
        var e = kc(o);
        s.call(e);
      };
    }
    Oc(t, o, e, i);
  } else o = Rc(n, t, e, i, r);
  return kc(o);
}
function Bc() {
  if (
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` &&
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Bc);
    } catch (e) {
      console.error(e);
    }
}
var Vc,
  Hc,
  Uc,
  Wc,
  Gc,
  Kc,
  qc,
  Jc,
  Yc,
  Xc,
  Zc,
  Qc,
  N,
  $c,
  el,
  tl,
  nl,
  rl,
  il,
  al,
  ol,
  sl,
  cl,
  ll,
  ul,
  dl,
  fl,
  pl,
  ml,
  hl,
  P,
  gl,
  _l,
  vl,
  yl,
  bl,
  xl,
  Sl,
  Cl,
  wl,
  Tl,
  El,
  Dl,
  Ol,
  kl,
  Al,
  jl,
  Ml,
  Nl,
  Pl,
  Fl,
  Il,
  Ll,
  Rl,
  F,
  zl,
  Bl,
  Vl,
  Hl,
  Ul,
  Wl,
  Gl,
  Kl,
  ql,
  Jl,
  Yl,
  Xl,
  Zl,
  I,
  Ql,
  $l,
  eu,
  tu,
  nu,
  ru,
  iu,
  au,
  ou,
  su,
  cu,
  lu,
  uu,
  du,
  fu,
  pu,
  mu,
  hu,
  gu,
  _u,
  vu,
  yu,
  bu,
  xu,
  Su,
  Cu,
  wu,
  Tu,
  Eu,
  Du,
  Ou,
  ku,
  Au,
  ju,
  Mu,
  Nu,
  Pu,
  Fu,
  Iu,
  Lu,
  Ru,
  zu,
  Bu,
  Vu,
  Hu,
  Uu,
  Wu,
  Gu,
  Ku,
  qu,
  Ju,
  Yu,
  Xu,
  Zu,
  Qu,
  $u,
  ed,
  td,
  nd,
  rd,
  id,
  ad,
  od,
  sd,
  cd,
  ld,
  ud,
  dd,
  fd,
  pd,
  md,
  hd,
  gd,
  _d,
  vd,
  yd,
  bd,
  xd,
  Sd,
  Cd,
  wd,
  Td,
  Ed,
  Dd,
  Od,
  kd,
  Ad,
  jd,
  Md,
  Nd,
  Pd,
  Fd,
  Id,
  Ld,
  Rd,
  L,
  R,
  zd,
  Bd,
  Vd,
  Hd,
  Ud,
  Wd,
  Gd,
  Kd,
  qd,
  Jd,
  Yd,
  Xd,
  Zd,
  Qd,
  $d,
  z,
  ef,
  tf,
  nf,
  rf,
  af,
  of,
  sf,
  cf,
  lf,
  uf,
  df,
  ff,
  pf,
  mf,
  B,
  hf,
  gf,
  _f,
  vf,
  V,
  H,
  U,
  yf,
  bf,
  xf,
  Sf,
  Cf,
  wf,
  Tf,
  Ef,
  Df,
  Of,
  kf,
  W,
  Af,
  jf,
  Mf,
  Nf,
  Pf,
  G,
  Ff,
  K,
  If,
  q,
  Lf,
  Rf,
  zf,
  Bf,
  Vf,
  J,
  Y,
  X,
  Z,
  Hf,
  Uf,
  Q,
  Wf,
  Gf,
  Kf,
  qf,
  Jf,
  $,
  Yf,
  Xf,
  Zf,
  Qf,
  $f,
  ep,
  tp,
  np,
  rp,
  ip,
  ap,
  op,
  sp,
  cp,
  lp,
  up,
  dp,
  fp,
  pp,
  mp,
  hp,
  gp,
  _p,
  vp,
  yp,
  bp,
  xp,
  Sp,
  Cp,
  wp,
  Tp,
  Ep,
  Dp;
function Op() {
  return (Op = t(() => {
    (a(), at(), vn(), (Vc = o));
    try {
      Vc = b;
    } catch {}
    Hc = yt;
    try {
      Hc = S;
    } catch {}
    if (
      ((Uc = {}),
      (Wc = Vc),
      (Gc = Hc),
      (Kc = /* @__PURE__ */ new Set()),
      (qc = {}),
      (Jc = r !== void 0 && r.document !== void 0 && r.document.createElement !== void 0),
      (Yc = Object.prototype.hasOwnProperty),
      (Xc =
        /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/),
      (Zc = {}),
      (Qc = {}),
      (N = {}),
      `children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style`
        .split(` `)
        .forEach(function (e) {
          N[e] = new T(e, 0, !1, e, null, !1, !1);
        }),
      [
        [`acceptCharset`, `accept-charset`],
        [`className`, `class`],
        [`htmlFor`, `for`],
        [`httpEquiv`, `http-equiv`],
      ].forEach(function (e) {
        var t = e[0];
        N[t] = new T(t, 1, !1, e[1], null, !1, !1);
      }),
      [`contentEditable`, `draggable`, `spellCheck`, `value`].forEach(function (e) {
        N[e] = new T(e, 2, !1, e.toLowerCase(), null, !1, !1);
      }),
      [`autoReverse`, `externalResourcesRequired`, `focusable`, `preserveAlpha`].forEach(
        function (e) {
          N[e] = new T(e, 2, !1, e, null, !1, !1);
        }
      ),
      `allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope`
        .split(` `)
        .forEach(function (e) {
          N[e] = new T(e, 3, !1, e.toLowerCase(), null, !1, !1);
        }),
      [`checked`, `multiple`, `muted`, `selected`].forEach(function (e) {
        N[e] = new T(e, 3, !0, e, null, !1, !1);
      }),
      [`capture`, `download`].forEach(function (e) {
        N[e] = new T(e, 4, !1, e, null, !1, !1);
      }),
      [`cols`, `rows`, `size`, `span`].forEach(function (e) {
        N[e] = new T(e, 6, !1, e, null, !1, !1);
      }),
      [`rowSpan`, `start`].forEach(function (e) {
        N[e] = new T(e, 5, !1, e.toLowerCase(), null, !1, !1);
      }),
      ($c = /[\-:]([a-z])/g),
      `accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height`
        .split(` `)
        .forEach(function (e) {
          var t = e.replace($c, Tn);
          N[t] = new T(t, 1, !1, e, null, !1, !1);
        }),
      `xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type`
        .split(` `)
        .forEach(function (e) {
          var t = e.replace($c, Tn);
          N[t] = new T(t, 1, !1, e, `http://www.w3.org/1999/xlink`, !1, !1);
        }),
      [`xml:base`, `xml:lang`, `xml:space`].forEach(function (e) {
        var t = e.replace($c, Tn);
        N[t] = new T(t, 1, !1, e, `http://www.w3.org/XML/1998/namespace`, !1, !1);
      }),
      [`tabIndex`, `crossOrigin`].forEach(function (e) {
        N[e] = new T(e, 1, !1, e.toLowerCase(), null, !1, !1);
      }),
      (N.xlinkHref = new T(
        `xlinkHref`,
        1,
        !1,
        `xlink:href`,
        `http://www.w3.org/1999/xlink`,
        !0,
        !1
      )),
      [`src`, `href`, `action`, `formAction`].forEach(function (e) {
        N[e] = new T(e, 1, !1, e.toLowerCase(), null, !0, !0);
      }),
      (el = Wc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED),
      (tl = Symbol.for(`react.element`)),
      (nl = Symbol.for(`react.portal`)),
      (rl = Symbol.for(`react.fragment`)),
      (il = Symbol.for(`react.strict_mode`)),
      (al = Symbol.for(`react.profiler`)),
      (ol = Symbol.for(`react.provider`)),
      (sl = Symbol.for(`react.context`)),
      (cl = Symbol.for(`react.forward_ref`)),
      (ll = Symbol.for(`react.suspense`)),
      (ul = Symbol.for(`react.suspense_list`)),
      (dl = Symbol.for(`react.memo`)),
      (fl = Symbol.for(`react.lazy`)),
      (pl = Symbol.for(`react.offscreen`)),
      (ml = Symbol.iterator),
      (P = Object.assign),
      (gl = !1),
      (_l = Array.isArray),
      (yl = (function (e) {
        return typeof MSApp < `u` && MSApp.execUnsafeLocalFunction
          ? function (t, n, r, i) {
              MSApp.execUnsafeLocalFunction(function () {
                return e(t, n, r, i);
              });
            }
          : e;
      })(function (e, t) {
        if (e.namespaceURI !== `http://www.w3.org/2000/svg` || `innerHTML` in e) e.innerHTML = t;
        else {
          for (
            vl ||= document.createElement(`div`),
              vl.innerHTML = `<svg>` + t.valueOf().toString() + `</svg>`,
              t = vl.firstChild;
            e.firstChild;
          )
            e.removeChild(e.firstChild);
          for (; t.firstChild;) e.appendChild(t.firstChild);
        }
      })),
      (bl = {
        animationIterationCount: !0,
        aspectRatio: !0,
        borderImageOutset: !0,
        borderImageSlice: !0,
        borderImageWidth: !0,
        boxFlex: !0,
        boxFlexGroup: !0,
        boxOrdinalGroup: !0,
        columnCount: !0,
        columns: !0,
        flex: !0,
        flexGrow: !0,
        flexPositive: !0,
        flexShrink: !0,
        flexNegative: !0,
        flexOrder: !0,
        gridArea: !0,
        gridRow: !0,
        gridRowEnd: !0,
        gridRowSpan: !0,
        gridRowStart: !0,
        gridColumn: !0,
        gridColumnEnd: !0,
        gridColumnSpan: !0,
        gridColumnStart: !0,
        fontWeight: !0,
        lineClamp: !0,
        lineHeight: !0,
        opacity: !0,
        order: !0,
        orphans: !0,
        tabSize: !0,
        widows: !0,
        zIndex: !0,
        zoom: !0,
        fillOpacity: !0,
        floodOpacity: !0,
        stopOpacity: !0,
        strokeDasharray: !0,
        strokeDashoffset: !0,
        strokeMiterlimit: !0,
        strokeOpacity: !0,
        strokeWidth: !0,
      }),
      (xl = [`Webkit`, `ms`, `Moz`, `O`]),
      Object.keys(bl).forEach(function (e) {
        xl.forEach(function (t) {
          ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (bl[t] = bl[e]));
        });
      }),
      (Sl = P(
        { menuitem: !0 },
        {
          area: !0,
          base: !0,
          br: !0,
          col: !0,
          embed: !0,
          hr: !0,
          img: !0,
          input: !0,
          keygen: !0,
          link: !0,
          meta: !0,
          param: !0,
          source: !0,
          track: !0,
          wbr: !0,
        }
      )),
      (Cl = null),
      (wl = null),
      (Tl = null),
      (El = null),
      (Dl = !1),
      (Ol = !1),
      Jc)
    )
      try {
        ((kl = {}),
          Object.defineProperty(kl, "passive", {
            get: function () {
              Ol = !0;
            },
          }),
          r.addEventListener(`test`, kl, kl),
          r.removeEventListener(`test`, kl, kl));
      } catch {
        Ol = !1;
      }
    for (
      Al = !1,
        jl = null,
        Ml = !1,
        Nl = null,
        Pl = {
          onError: function (e) {
            ((Al = !0), (jl = e));
          },
        },
        Fl = Gc.unstable_scheduleCallback,
        Il = Gc.unstable_cancelCallback,
        Ll = Gc.unstable_shouldYield,
        Rl = Gc.unstable_requestPaint,
        F = Gc.unstable_now,
        zl = Gc.unstable_getCurrentPriorityLevel,
        Bl = Gc.unstable_ImmediatePriority,
        Vl = Gc.unstable_UserBlockingPriority,
        Hl = Gc.unstable_NormalPriority,
        Ul = Gc.unstable_LowPriority,
        Wl = Gc.unstable_IdlePriority,
        Gl = null,
        Kl = null,
        ql = Math.clz32 ? Math.clz32 : xr,
        Jl = Math.log,
        Yl = Math.LN2,
        Xl = 64,
        Zl = 4194304,
        I = 0,
        ru = !1,
        iu = [],
        au = null,
        ou = null,
        su = null,
        cu = /* @__PURE__ */ new Map(),
        lu = /* @__PURE__ */ new Map(),
        uu = [],
        du =
          `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit`.split(
            ` `
          ),
        fu = el.ReactCurrentBatchConfig,
        pu = !0,
        mu = null,
        hu = null,
        gu = null,
        _u = null,
        xu = {
          eventPhase: 0,
          bubbles: 0,
          cancelable: 0,
          timeStamp: function (e) {
            return e.timeStamp || Date.now();
          },
          defaultPrevented: 0,
          isTrusted: 0,
        },
        Su = Zr(xu),
        Cu = P({}, xu, { view: 0, detail: 0 }),
        wu = Zr(Cu),
        Tu = P({}, Cu, {
          screenX: 0,
          screenY: 0,
          clientX: 0,
          clientY: 0,
          pageX: 0,
          pageY: 0,
          ctrlKey: 0,
          shiftKey: 0,
          altKey: 0,
          metaKey: 0,
          getModifierState: $r,
          button: 0,
          buttons: 0,
          relatedTarget: function (e) {
            return e.relatedTarget === void 0
              ? e.fromElement === e.srcElement
                ? e.toElement
                : e.fromElement
              : e.relatedTarget;
          },
          movementX: function (e) {
            return (`movementX` in e)
              ? e.movementX
              : (e !== bu &&
                  (bu && e.type === `mousemove`
                    ? ((vu = e.screenX - bu.screenX), (yu = e.screenY - bu.screenY))
                    : (yu = vu = 0),
                  (bu = e)),
                vu);
          },
          movementY: function (e) {
            return (`movementY` in e) ? e.movementY : yu;
          },
        }),
        Eu = Zr(Tu),
        Du = Zr(P({}, Tu, { dataTransfer: 0 })),
        Ou = Zr(P({}, Cu, { relatedTarget: 0 })),
        ku = Zr(P({}, xu, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })),
        Au = Zr(
          P({}, xu, {
            clipboardData: function (e) {
              return (`clipboardData` in e) ? e.clipboardData : r.clipboardData;
            },
          })
        ),
        ju = Zr(P({}, xu, { data: 0 })),
        Mu = {
          Esc: `Escape`,
          Spacebar: ` `,
          Left: `ArrowLeft`,
          Up: `ArrowUp`,
          Right: `ArrowRight`,
          Down: `ArrowDown`,
          Del: `Delete`,
          Win: `OS`,
          Menu: `ContextMenu`,
          Apps: `ContextMenu`,
          Scroll: `ScrollLock`,
          MozPrintableKey: `Unidentified`,
        },
        Nu = {
          8: `Backspace`,
          9: `Tab`,
          12: `Clear`,
          13: `Enter`,
          16: `Shift`,
          17: `Control`,
          18: `Alt`,
          19: `Pause`,
          20: `CapsLock`,
          27: `Escape`,
          32: ` `,
          33: `PageUp`,
          34: `PageDown`,
          35: `End`,
          36: `Home`,
          37: `ArrowLeft`,
          38: `ArrowUp`,
          39: `ArrowRight`,
          40: `ArrowDown`,
          45: `Insert`,
          46: `Delete`,
          112: `F1`,
          113: `F2`,
          114: `F3`,
          115: `F4`,
          116: `F5`,
          117: `F6`,
          118: `F7`,
          119: `F8`,
          120: `F9`,
          121: `F10`,
          122: `F11`,
          123: `F12`,
          144: `NumLock`,
          145: `ScrollLock`,
          224: `Meta`,
        },
        Pu = { Alt: `altKey`, Control: `ctrlKey`, Meta: `metaKey`, Shift: `shiftKey` },
        Fu = Zr(
          P({}, Cu, {
            key: function (e) {
              if (e.key) {
                var t = Mu[e.key] || e.key;
                if (t !== `Unidentified`) return t;
              }
              return e.type === `keypress`
                ? ((e = Jr(e)), e === 13 ? `Enter` : String.fromCharCode(e))
                : e.type === `keydown` || e.type === `keyup`
                  ? Nu[e.keyCode] || `Unidentified`
                  : ``;
            },
            code: 0,
            location: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            repeat: 0,
            locale: 0,
            getModifierState: $r,
            charCode: function (e) {
              return e.type === `keypress` ? Jr(e) : 0;
            },
            keyCode: function (e) {
              return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0;
            },
            which: function (e) {
              return e.type === `keypress`
                ? Jr(e)
                : e.type === `keydown` || e.type === `keyup`
                  ? e.keyCode
                  : 0;
            },
          })
        ),
        Iu = Zr(
          P({}, Tu, {
            pointerId: 0,
            width: 0,
            height: 0,
            pressure: 0,
            tangentialPressure: 0,
            tiltX: 0,
            tiltY: 0,
            twist: 0,
            pointerType: 0,
            isPrimary: 0,
          })
        ),
        Lu = Zr(
          P({}, Cu, {
            touches: 0,
            targetTouches: 0,
            changedTouches: 0,
            altKey: 0,
            metaKey: 0,
            ctrlKey: 0,
            shiftKey: 0,
            getModifierState: $r,
          })
        ),
        Ru = Zr(P({}, xu, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })),
        zu = Zr(
          P({}, Tu, {
            deltaX: function (e) {
              return (`deltaX` in e) ? e.deltaX : (`wheelDeltaX` in e) ? -e.wheelDeltaX : 0;
            },
            deltaY: function (e) {
              return (`deltaY` in e)
                ? e.deltaY
                : (`wheelDeltaY` in e)
                  ? -e.wheelDeltaY
                  : (`wheelDelta` in e)
                    ? -e.wheelDelta
                    : 0;
            },
            deltaZ: 0,
            deltaMode: 0,
          })
        ),
        Bu = [9, 13, 27, 32],
        Vu = Jc && (`CompositionEvent` in r),
        Hu = null,
        Jc && (`documentMode` in document) && (Hu = document.documentMode),
        Uu = Jc && (`TextEvent` in r) && !Hu,
        Wu = Jc && (!Vu || (Hu && 8 < Hu && 11 >= Hu)),
        Gu = ` `,
        Ku = !1,
        qu = !1,
        Ju = {
          color: !0,
          date: !0,
          datetime: !0,
          "datetime-local": !0,
          email: !0,
          month: !0,
          number: !0,
          password: !0,
          range: !0,
          search: !0,
          tel: !0,
          text: !0,
          time: !0,
          url: !0,
          week: !0,
        },
        Yu = null,
        Xu = null,
        Zu = !1,
        Jc &&
          (Jc
            ? (($u = (`oninput` in document)),
              ($u ||=
                ((ed = document.createElement(`div`)),
                ed.setAttribute(`oninput`, `return;`),
                typeof ed.oninput == `function`)),
              (Qu = $u))
            : (Qu = !1),
          (Zu = Qu && (!document.documentMode || 9 < document.documentMode))),
        td = typeof Object.is == `function` ? Object.is : hi,
        nd = Jc && (`documentMode` in document) && 11 >= document.documentMode,
        rd = null,
        id = null,
        ad = null,
        od = !1,
        sd = {
          animationend: wi(`Animation`, `AnimationEnd`),
          animationiteration: wi(`Animation`, `AnimationIteration`),
          animationstart: wi(`Animation`, `AnimationStart`),
          transitionend: wi(`Transition`, `TransitionEnd`),
        },
        cd = {},
        ld = {},
        Jc &&
          ((ld = document.createElement(`div`).style),
          (`AnimationEvent` in r) ||
            (delete sd.animationend.animation,
            delete sd.animationiteration.animation,
            delete sd.animationstart.animation),
          (`TransitionEvent` in r) || delete sd.transitionend.transition),
        ud = Ti(`animationend`),
        dd = Ti(`animationiteration`),
        fd = Ti(`animationstart`),
        pd = Ti(`transitionend`),
        md = /* @__PURE__ */ new Map(),
        hd =
          `abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(
            ` `
          ),
        gd = 0;
      gd < hd.length;
      gd++
    )
      ((_d = hd[gd]), Ei(_d.toLowerCase(), `on` + (_d[0].toUpperCase() + _d.slice(1))));
    if (
      (Ei(ud, `onAnimationEnd`),
      Ei(dd, `onAnimationIteration`),
      Ei(fd, `onAnimationStart`),
      Ei(`dblclick`, `onDoubleClick`),
      Ei(`focusin`, `onFocus`),
      Ei(`focusout`, `onBlur`),
      Ei(pd, `onTransitionEnd`),
      xn(`onMouseEnter`, [`mouseout`, `mouseover`]),
      xn(`onMouseLeave`, [`mouseout`, `mouseover`]),
      xn(`onPointerEnter`, [`pointerout`, `pointerover`]),
      xn(`onPointerLeave`, [`pointerout`, `pointerover`]),
      bn(
        `onChange`,
        `change click focusin focusout input keydown keyup selectionchange`.split(` `)
      ),
      bn(
        `onSelect`,
        `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(
          ` `
        )
      ),
      bn(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]),
      bn(`onCompositionEnd`, `compositionend focusout keydown keypress keyup mousedown`.split(` `)),
      bn(
        `onCompositionStart`,
        `compositionstart focusout keydown keypress keyup mousedown`.split(` `)
      ),
      bn(
        `onCompositionUpdate`,
        `compositionupdate focusout keydown keypress keyup mousedown`.split(` `)
      ),
      (vd =
        `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(
          ` `
        )),
      (yd = new Set(`cancel close invalid load scroll toggle`.split(` `).concat(vd))),
      (bd = `_reactListening` + Math.random().toString(36).slice(2)),
      (xd = /\r\n?/g),
      (Sd = /\u0000|\uFFFD/g),
      (Cd = null),
      (wd = null),
      (Td = typeof setTimeout == `function` ? setTimeout : void 0),
      (Ed = typeof clearTimeout == `function` ? clearTimeout : void 0),
      (Dd = typeof Promise == `function` ? Promise : void 0),
      (Od =
        typeof queueMicrotask == `function`
          ? queueMicrotask
          : Dd === void 0
            ? Td
            : function (e) {
                return Dd.resolve(null).then(e).catch(Vi);
              }),
      (kd = Math.random().toString(36).slice(2)),
      (Ad = `__reactFiber$` + kd),
      (jd = `__reactProps$` + kd),
      (Md = `__reactContainer$` + kd),
      (Nd = `__reactEvents$` + kd),
      (Pd = `__reactListeners$` + kd),
      (Fd = `__reactHandles$` + kd),
      (Id = []),
      (Ld = -1),
      (Rd = {}),
      (L = Yi(Rd)),
      (R = Yi(!1)),
      (zd = Rd),
      (Bd = null),
      (Vd = !1),
      (Hd = !1),
      (Ud = []),
      (Wd = 0),
      (Gd = null),
      (Kd = 0),
      (qd = []),
      (Jd = 0),
      (Yd = null),
      (Xd = 1),
      (Zd = ``),
      (Qd = null),
      ($d = null),
      (z = !1),
      (ef = null),
      (tf = el.ReactCurrentBatchConfig),
      (nf = Sa(!0)),
      (rf = Sa(!1)),
      (af = Yi(null)),
      (of = null),
      (sf = null),
      (cf = null),
      (lf = null),
      (uf = !1),
      (df = {}),
      (ff = Yi(df)),
      (pf = Yi(df)),
      (mf = Yi(df)),
      (B = Yi(0)),
      (hf = []),
      (gf = el.ReactCurrentDispatcher),
      (_f = el.ReactCurrentBatchConfig),
      (vf = 0),
      (V = null),
      (H = null),
      (U = null),
      (yf = !1),
      (bf = !1),
      (xf = 0),
      (Sf = 0),
      (Cf = {
        readContext: Da,
        useCallback: k,
        useContext: k,
        useEffect: k,
        useImperativeHandle: k,
        useInsertionEffect: k,
        useLayoutEffect: k,
        useMemo: k,
        useReducer: k,
        useRef: k,
        useState: k,
        useDebugValue: k,
        useDeferredValue: k,
        useTransition: k,
        useMutableSource: k,
        useSyncExternalStore: k,
        useId: k,
        unstable_isNewReconciler: !1,
      }),
      (wf = {
        readContext: Da,
        useCallback: function (e, t) {
          return ((Ya().memoizedState = [e, t === void 0 ? null : t]), e);
        },
        useContext: Da,
        useEffect: po,
        useImperativeHandle: function (e, t, n) {
          return ((n = n == null ? null : n.concat([e])), uo(4194308, 4, _o.bind(null, t, e), n));
        },
        useLayoutEffect: function (e, t) {
          return uo(4194308, 4, e, t);
        },
        useInsertionEffect: function (e, t) {
          return uo(4, 2, e, t);
        },
        useMemo: function (e, t) {
          var n = Ya();
          return ((t = t === void 0 ? null : t), (e = e()), (n.memoizedState = [e, t]), e);
        },
        useReducer: function (e, t, n) {
          var r = Ya();
          return (
            (t = n === void 0 ? t : n(t)),
            (r.memoizedState = r.baseState = t),
            (e = {
              pending: null,
              interleaved: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: e,
              lastRenderedState: t,
            }),
            (r.queue = e),
            (e = e.dispatch = To.bind(null, V, e)),
            [r.memoizedState, e]
          );
        },
        useRef: function (e) {
          var t = Ya();
          return ((e = { current: e }), (t.memoizedState = e));
        },
        useState: so,
        useDebugValue: yo,
        useDeferredValue: function (e) {
          return (Ya().memoizedState = e);
        },
        useTransition: function () {
          var e = so(!1),
            t = e[0];
          return ((e = Co.bind(null, e[1])), (Ya().memoizedState = e), [t, e]);
        },
        useMutableSource: function () {},
        useSyncExternalStore: function (e, t, n) {
          var r = V,
            i = Ya();
          if (z) {
            if (n === void 0) throw Error(w(407));
            n = n();
          } else {
            if (((n = t()), Y === null)) throw Error(w(349));
            vf & 30 || no(r, t, n);
          }
          i.memoizedState = n;
          var a = { value: n, getSnapshot: t };
          return (
            (i.queue = a),
            po(io.bind(null, r, a, e), [e]),
            (r.flags |= 2048),
            co(9, ro.bind(null, r, a, n, t), void 0, null),
            n
          );
        },
        useId: function () {
          var e = Ya(),
            t = Y.identifierPrefix;
          if (z) {
            var n = Zd,
              r = Xd;
            ((n = (r & ~(1 << (32 - ql(r) - 1))).toString(32) + n),
              (t = `:` + t + `R` + n),
              (n = xf++),
              0 < n && (t += `H` + n.toString(32)),
              (t += `:`));
          } else ((n = Sf++), (t = `:` + t + `r` + n.toString(32) + `:`));
          return (e.memoizedState = t);
        },
        unstable_isNewReconciler: !1,
      }),
      (Tf = {
        readContext: Da,
        useCallback: bo,
        useContext: Da,
        useEffect: mo,
        useImperativeHandle: vo,
        useInsertionEffect: ho,
        useLayoutEffect: go,
        useMemo: xo,
        useReducer: Qa,
        useRef: lo,
        useState: function () {
          return Qa(Za);
        },
        useDebugValue: yo,
        useDeferredValue: function (e) {
          return So(Xa(), H.memoizedState, e);
        },
        useTransition: function () {
          return [Qa(Za)[0], Xa().memoizedState];
        },
        useMutableSource: eo,
        useSyncExternalStore: to,
        useId: wo,
        unstable_isNewReconciler: !1,
      }),
      (Ef = {
        readContext: Da,
        useCallback: bo,
        useContext: Da,
        useEffect: mo,
        useImperativeHandle: vo,
        useInsertionEffect: ho,
        useLayoutEffect: go,
        useMemo: xo,
        useReducer: $a,
        useRef: lo,
        useState: function () {
          return $a(Za);
        },
        useDebugValue: yo,
        useDeferredValue: function (e) {
          var t = Xa();
          return H === null ? (t.memoizedState = e) : So(t, H.memoizedState, e);
        },
        useTransition: function () {
          return [$a(Za)[0], Xa().memoizedState];
        },
        useMutableSource: eo,
        useSyncExternalStore: to,
        useId: wo,
        unstable_isNewReconciler: !1,
      }),
      (Df = {
        isMounted: function (e) {
          return !!(e = e._reactInternals) && mr(e) === e;
        },
        enqueueSetState: function (e, t, n) {
          e = e._reactInternals;
          var r = j(),
            i = Ls(e),
            a = Na(r, i);
          ((a.payload = t),
            n != null && (a.callback = n),
            (t = Pa(e, a, i)),
            t !== null && (Rs(t, e, i, r), Fa(t, e, i)));
        },
        enqueueReplaceState: function (e, t, n) {
          e = e._reactInternals;
          var r = j(),
            i = Ls(e),
            a = Na(r, i);
          ((a.tag = 1),
            (a.payload = t),
            n != null && (a.callback = n),
            (t = Pa(e, a, i)),
            t !== null && (Rs(t, e, i, r), Fa(t, e, i)));
        },
        enqueueForceUpdate: function (e, t) {
          e = e._reactInternals;
          var n = j(),
            r = Ls(e),
            i = Na(n, r);
          ((i.tag = 2),
            t != null && (i.callback = t),
            (t = Pa(e, i, r)),
            t !== null && (Rs(t, e, r, n), Fa(t, e, r)));
        },
      }),
      (Of = typeof WeakMap == `function` ? WeakMap : Map),
      (kf = el.ReactCurrentOwner),
      (W = !1),
      (Af = { dehydrated: null, treeContext: null, retryLane: 0 }),
      (jf = function (e, t) {
        for (var n = t.child; n !== null;) {
          if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
          else if (n.tag !== 4 && n.child !== null) {
            ((n.child.return = n), (n = n.child));
            continue;
          }
          if (n === t) break;
          for (; n.sibling === null;) {
            if (n.return === null || n.return === t) return;
            n = n.return;
          }
          ((n.sibling.return = n.return), (n = n.sibling));
        }
      }),
      (Mf = function (e, t, n, r) {
        var i = e.memoizedProps;
        if (i !== r) {
          ((e = t.stateNode), za(ff.current));
          var a = null;
          switch (n) {
            case `input`:
              ((i = zn(e, i)), (r = zn(e, r)), (a = []));
              break;
            case `select`:
              ((i = P({}, i, { value: void 0 })), (r = P({}, r, { value: void 0 })), (a = []));
              break;
            case `textarea`:
              ((i = Kn(e, i)), (r = Kn(e, r)), (a = []));
              break;
            default:
              typeof i.onClick != `function` && typeof r.onClick == `function` && (e.onclick = zi);
          }
          tr(n, r);
          var o;
          for (l in ((n = null), i))
            if (!r.hasOwnProperty(l) && i.hasOwnProperty(l) && i[l] != null) {
              if (l === `style`) {
                var s = i[l];
                for (o in s) s.hasOwnProperty(o) && ((n ||= {}), (n[o] = ``));
              } else
                l !== `dangerouslySetInnerHTML` &&
                  l !== `children` &&
                  l !== `suppressContentEditableWarning` &&
                  l !== `suppressHydrationWarning` &&
                  l !== `autoFocus` &&
                  (qc.hasOwnProperty(l) ? (a ||= []) : (a ||= []).push(l, null));
            }
          for (l in r) {
            var c = r[l];
            if (((s = i?.[l]), r.hasOwnProperty(l) && c !== s && (c != null || s != null))) {
              if (l === `style`) {
                if (s) {
                  for (o in s)
                    !s.hasOwnProperty(o) || (c && c.hasOwnProperty(o)) || ((n ||= {}), (n[o] = ``));
                  for (o in c) c.hasOwnProperty(o) && s[o] !== c[o] && ((n ||= {}), (n[o] = c[o]));
                } else (n || ((a ||= []), a.push(l, n)), (n = c));
              } else
                l === `dangerouslySetInnerHTML`
                  ? ((c = c ? c.__html : void 0),
                    (s = s ? s.__html : void 0),
                    c != null && s !== c && (a ||= []).push(l, c))
                  : l === `children`
                    ? (typeof c != `string` && typeof c != `number`) || (a ||= []).push(l, `` + c)
                    : l !== `suppressContentEditableWarning` &&
                      l !== `suppressHydrationWarning` &&
                      (qc.hasOwnProperty(l)
                        ? (c != null && l === `onScroll` && E(`scroll`, e),
                          a || s === c || (a = []))
                        : (a ||= []).push(l, c));
            }
          }
          n && (a ||= []).push(`style`, n);
          var l = a;
          (t.updateQueue = l) && (t.flags |= 4);
        }
      }),
      (Nf = function (e, t, n, r) {
        n !== r && (t.flags |= 4);
      }),
      (Pf = !1),
      (G = !1),
      (Ff = typeof WeakSet == `function` ? WeakSet : Set),
      (K = null),
      (If = !1),
      (q = null),
      (Lf = !1),
      (Rf = Math.ceil),
      (zf = el.ReactCurrentDispatcher),
      (Bf = el.ReactCurrentOwner),
      (Vf = el.ReactCurrentBatchConfig),
      (J = 0),
      (Y = null),
      (X = null),
      (Z = 0),
      (Hf = 0),
      (Uf = Yi(0)),
      (Q = 0),
      (Wf = null),
      (Gf = 0),
      (Kf = 0),
      (qf = 0),
      (Jf = null),
      ($ = null),
      (Yf = 0),
      (Xf = 1 / 0),
      (Zf = null),
      (Qf = !1),
      ($f = null),
      (ep = null),
      (tp = !1),
      (np = null),
      (rp = 0),
      (ip = 0),
      (ap = null),
      (op = -1),
      (sp = 0),
      (cp = function (e, t, n) {
        if (e !== null) {
          if (e.memoizedProps !== t.pendingProps || R.current) W = !0;
          else {
            if ((e.lanes & n) === 0 && !(t.flags & 128)) return ((W = !1), ds(e, t, n));
            W = !!(e.flags & 131072);
          }
        } else ((W = !1), z && t.flags & 1048576 && sa(t, Kd, t.index));
        switch (((t.lanes = 0), t.tag)) {
          case 2:
            var r = t.type;
            (ls(e, t), (e = t.pendingProps));
            var i = Xi(t, L.current);
            (Ea(t, n), (i = qa(null, t, r, e, i, n)));
            var a = Ja();
            return (
              (t.flags |= 1),
              typeof i == `object` && i && typeof i.render == `function` && i.$$typeof === void 0
                ? ((t.tag = 1),
                  (t.memoizedState = null),
                  (t.updateQueue = null),
                  Zi(r) ? ((a = !0), ta(t)) : (a = !1),
                  (t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null),
                  ja(t),
                  (i.updater = Df),
                  (t.stateNode = i),
                  (i._reactInternals = t),
                  Fo(t, r, e, n),
                  (t = Qo(null, t, r, !0, a, n)))
                : ((t.tag = 0), z && a && ca(t), Wo(null, t, i, n), (t = t.child)),
              t
            );
          case 16:
            r = t.elementType;
            e: {
              switch (
                (ls(e, t),
                (e = t.pendingProps),
                (i = r._init),
                (r = i(r._payload)),
                (t.type = r),
                (i = t.tag = gc(r)),
                (e = Ao(r, e)),
                i)
              ) {
                case 0:
                  t = Xo(null, t, r, e, n);
                  break e;
                case 1:
                  t = Zo(null, t, r, e, n);
                  break e;
                case 11:
                  t = Go(null, t, r, e, n);
                  break e;
                case 14:
                  t = Ko(null, t, r, Ao(r.type, e), n);
                  break e;
              }
              throw Error(w(306, r, ``));
            }
            return t;
          case 0:
            return (
              (r = t.type),
              (i = t.pendingProps),
              (i = t.elementType === r ? i : Ao(r, i)),
              Xo(e, t, r, i, n)
            );
          case 1:
            return (
              (r = t.type),
              (i = t.pendingProps),
              (i = t.elementType === r ? i : Ao(r, i)),
              Zo(e, t, r, i, n)
            );
          case 3:
            e: {
              if (($o(t), e === null)) throw Error(w(387));
              ((r = t.pendingProps),
                (a = t.memoizedState),
                (i = a.element),
                Ma(e, t),
                La(t, r, null, n));
              var o = t.memoizedState;
              if (((r = o.element), a.isDehydrated)) {
                if (
                  ((a = {
                    element: r,
                    isDehydrated: !1,
                    cache: o.cache,
                    pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
                    transitions: o.transitions,
                  }),
                  (t.updateQueue.baseState = a),
                  (t.memoizedState = a),
                  t.flags & 256)
                ) {
                  ((i = Io(Error(w(423)), t)), (t = es(e, t, r, n, i)));
                  break e;
                }
                if (r !== i) {
                  ((i = Io(Error(w(424)), t)), (t = es(e, t, r, n, i)));
                  break e;
                }
                for (
                  $d = Ui(t.stateNode.containerInfo.firstChild),
                    Qd = t,
                    z = !0,
                    ef = null,
                    n = rf(t, null, r, n),
                    t.child = n;
                  n;
                )
                  ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
              } else {
                if ((_a(), r === i)) {
                  t = us(e, t, n);
                  break e;
                }
                Wo(e, t, r, n);
              }
              t = t.child;
            }
            return t;
          case 5:
            return (
              Ha(t),
              e === null && pa(t),
              (r = t.type),
              (i = t.pendingProps),
              (a = e === null ? null : e.memoizedProps),
              (o = i.children),
              Bi(r, i) ? (o = null) : a !== null && Bi(r, a) && (t.flags |= 32),
              Yo(e, t),
              Wo(e, t, o, n),
              t.child
            );
          case 6:
            return (e === null && pa(t), null);
          case 13:
            return ns(e, t, n);
          case 4:
            return (
              Ba(t, t.stateNode.containerInfo),
              (r = t.pendingProps),
              e === null ? (t.child = nf(t, null, r, n)) : Wo(e, t, r, n),
              t.child
            );
          case 11:
            return (
              (r = t.type),
              (i = t.pendingProps),
              (i = t.elementType === r ? i : Ao(r, i)),
              Go(e, t, r, i, n)
            );
          case 7:
            return (Wo(e, t, t.pendingProps, n), t.child);
          case 8:
          case 12:
            return (Wo(e, t, t.pendingProps.children, n), t.child);
          case 10:
            e: {
              if (
                ((r = t.type._context),
                (i = t.pendingProps),
                (a = t.memoizedProps),
                (o = i.value),
                O(af, r._currentValue),
                (r._currentValue = o),
                a !== null)
              ) {
                if (td(a.value, o)) {
                  if (a.children === i.children && !R.current) {
                    t = us(e, t, n);
                    break e;
                  }
                } else
                  for (a = t.child, a !== null && (a.return = t); a !== null;) {
                    var s = a.dependencies;
                    if (s !== null) {
                      o = a.child;
                      for (var c = s.firstContext; c !== null;) {
                        if (c.context === r) {
                          if (a.tag === 1) {
                            ((c = Na(-1, n & -n)), (c.tag = 2));
                            var l = a.updateQueue;
                            if (l !== null) {
                              l = l.shared;
                              var u = l.pending;
                              (u === null ? (c.next = c) : ((c.next = u.next), (u.next = c)),
                                (l.pending = c));
                            }
                          }
                          ((a.lanes |= n),
                            (c = a.alternate),
                            c !== null && (c.lanes |= n),
                            Ta(a.return, n, t),
                            (s.lanes |= n));
                          break;
                        }
                        c = c.next;
                      }
                    } else if (a.tag === 10) o = a.type === t.type ? null : a.child;
                    else if (a.tag === 18) {
                      if (((o = a.return), o === null)) throw Error(w(341));
                      ((o.lanes |= n),
                        (s = o.alternate),
                        s !== null && (s.lanes |= n),
                        Ta(o, n, t),
                        (o = a.sibling));
                    } else o = a.child;
                    if (o !== null) o.return = a;
                    else
                      for (o = a; o !== null;) {
                        if (o === t) {
                          o = null;
                          break;
                        }
                        if (((a = o.sibling), a !== null)) {
                          ((a.return = o.return), (o = a));
                          break;
                        }
                        o = o.return;
                      }
                    a = o;
                  }
              }
              (Wo(e, t, i.children, n), (t = t.child));
            }
            return t;
          case 9:
            return (
              (i = t.type),
              (r = t.pendingProps.children),
              Ea(t, n),
              (i = Da(i)),
              (r = r(i)),
              (t.flags |= 1),
              Wo(e, t, r, n),
              t.child
            );
          case 14:
            return (
              (r = t.type),
              (i = Ao(r, t.pendingProps)),
              (i = Ao(r.type, i)),
              Ko(e, t, r, i, n)
            );
          case 15:
            return qo(e, t, t.type, t.pendingProps, n);
          case 17:
            return (
              (r = t.type),
              (i = t.pendingProps),
              (i = t.elementType === r ? i : Ao(r, i)),
              ls(e, t),
              (t.tag = 1),
              Zi(r) ? ((e = !0), ta(t)) : (e = !1),
              Ea(t, n),
              No(t, r, i),
              Fo(t, r, i, n),
              Qo(null, t, r, !0, e, n)
            );
          case 19:
            return cs(e, t, n);
          case 22:
            return Jo(e, t, n);
        }
        throw Error(w(156, t.tag));
      }),
      (lp =
        typeof reportError == `function`
          ? reportError
          : function (e) {
              console.error(e);
            }),
      (Pc.prototype.render = Nc.prototype.render =
        function (e) {
          var t = this._internalRoot;
          if (t === null) throw Error(w(409));
          Oc(e, t, null, null);
        }),
      (Pc.prototype.unmount = Nc.prototype.unmount =
        function () {
          var e = this._internalRoot;
          if (e !== null) {
            this._internalRoot = null;
            var t = e.containerInfo;
            (qs(function () {
              Oc(null, e, null, null);
            }),
              (t[Md] = null));
          }
        }),
      (Pc.prototype.unstable_scheduleHydration = function (e) {
        if (e) {
          var t = tu();
          e = { blockedOn: null, target: e, priority: t };
          for (var n = 0; n < uu.length && t !== 0 && t < uu[n].priority; n++);
          (uu.splice(n, 0, e), n === 0 && Ir(e));
        }
      }),
      (Ql = function (e) {
        switch (e.tag) {
          case 3:
            var t = e.stateNode;
            if (t.current.memoizedState.isDehydrated) {
              var n = Sr(t.pendingLanes);
              n !== 0 && (jr(t, n | 1), zs(t, F()), !(J & 6) && ((Xf = F() + 500), aa()));
            }
            break;
          case 13:
            (qs(function () {
              var t = Aa(e, 1);
              t !== null && Rs(t, e, 1, j());
            }),
              jc(e, 1));
        }
      }),
      ($l = function (e) {
        if (e.tag === 13) {
          var t = Aa(e, 0x8000000);
          (t !== null && Rs(t, e, 0x8000000, j()), jc(e, 0x8000000));
        }
      }),
      (eu = function (e) {
        if (e.tag === 13) {
          var t = Ls(e),
            n = Aa(e, t);
          (n !== null && Rs(n, e, t, j()), jc(e, t));
        }
      }),
      (tu = function () {
        return I;
      }),
      (nu = function (e, t) {
        var n = I;
        try {
          return ((I = e), t());
        } finally {
          I = n;
        }
      }),
      (wl = function (e, t, n) {
        switch (t) {
          case `input`:
            if ((Hn(e, n), (t = n.name), n.type === `radio` && t != null)) {
              for (n = e; n.parentNode;) n = n.parentNode;
              for (
                n = n.querySelectorAll(`input[name=` + JSON.stringify(`` + t) + `][type="radio"]`),
                  t = 0;
                t < n.length;
                t++
              ) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                  var i = Ji(r);
                  if (!i) throw Error(w(90));
                  (Ln(r), Hn(r, i));
                }
              }
            }
            break;
          case `textarea`:
            Jn(e, n);
            break;
          case `select`:
            ((t = n.value), t != null && Gn(e, !!n.multiple, t, !1));
        }
      }),
      (sr = Ks),
      (cr = qs),
      (up = { usingClientEntryPoint: !1, Events: [Ki, qi, Ji, ar, or, Ks] }),
      (dp = {
        findFiberByHostInstance: Gi,
        bundleType: 0,
        version: `18.3.1`,
        rendererPackageName: `react-dom`,
      }),
      (fp = {
        bundleType: dp.bundleType,
        version: dp.version,
        rendererPackageName: dp.rendererPackageName,
        rendererConfig: dp.rendererConfig,
        overrideHookState: null,
        overrideHookStateDeletePath: null,
        overrideHookStateRenamePath: null,
        overrideProps: null,
        overridePropsDeletePath: null,
        overridePropsRenamePath: null,
        setErrorHandler: null,
        setSuspenseHandler: null,
        scheduleUpdate: null,
        currentDispatcherRef: el.ReactCurrentDispatcher,
        findHostInstanceByFiber: function (e) {
          return ((e = vr(e)), e === null ? null : e.stateNode);
        },
        findFiberByHostInstance: dp.findFiberByHostInstance || Mc,
        findHostInstancesForRefresh: null,
        scheduleRefresh: null,
        scheduleRoot: null,
        setRefreshHandler: null,
        getCurrentFiber: null,
        reconcilerVersion: `18.3.1-next-f1338f8080-20240426`,
      }),
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` &&
        ((pp = __REACT_DEVTOOLS_GLOBAL_HOOK__), !pp.isDisabled && pp.supportsFiber))
    )
      try {
        ((Gl = pp.inject(fp)), (Kl = pp));
      } catch {}
    ((Uc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = up),
      (Uc.createPortal = function (e, t) {
        var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!Fc(t)) throw Error(w(200));
        return Tc(e, t, null, n);
      }),
      (Uc.createRoot = function (e, t) {
        if (!Fc(e)) throw Error(w(299));
        var n = !1,
          r = ``,
          i = lp;
        return (
          t != null &&
            (!0 === t.unstable_strictMode && (n = !0),
            t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
            t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
          (t = wc(e, 1, !1, null, null, n, !1, r, i)),
          (e[Md] = t.current),
          Ai(e.nodeType === 8 ? e.parentNode : e),
          new Nc(t)
        );
      }),
      (Uc.findDOMNode = function (e) {
        if (e == null) return null;
        if (e.nodeType === 1) return e;
        var t = e._reactInternals;
        if (t === void 0)
          throw typeof e.render == `function`
            ? Error(w(188))
            : ((e = Object.keys(e).join(`,`)), Error(w(268, e)));
        return ((e = vr(t)), (e = e === null ? null : e.stateNode), e);
      }),
      (Uc.flushSync = function (e) {
        return qs(e);
      }),
      (Uc.hydrate = function (e, t, n) {
        if (!Ic(t)) throw Error(w(200));
        return zc(null, e, t, !0, n);
      }),
      (Uc.hydrateRoot = function (e, t, n) {
        if (!Fc(e)) throw Error(w(405));
        var r = (n != null && n.hydratedSources) || null,
          i = !1,
          a = ``,
          o = lp;
        if (
          (n != null &&
            (!0 === n.unstable_strictMode && (i = !0),
            n.identifierPrefix !== void 0 && (a = n.identifierPrefix),
            n.onRecoverableError !== void 0 && (o = n.onRecoverableError)),
          (t = Dc(t, null, e, 1, n ?? null, i, !1, a, o)),
          (e[Md] = t.current),
          Ai(e),
          r)
        )
          for (e = 0; e < r.length; e++)
            ((n = r[e]),
              (i = n._getVersion),
              (i = i(n._source)),
              t.mutableSourceEagerHydrationData == null
                ? (t.mutableSourceEagerHydrationData = [n, i])
                : t.mutableSourceEagerHydrationData.push(n, i));
        return new Pc(t);
      }),
      (Uc.render = function (e, t, n) {
        if (!Ic(t)) throw Error(w(200));
        return zc(null, e, t, !1, n);
      }),
      (Uc.unmountComponentAtNode = function (e) {
        if (!Ic(e)) throw Error(w(40));
        return (
          !!e._reactRootContainer &&
          (qs(function () {
            zc(null, null, e, !1, function () {
              ((e._reactRootContainer = null), (e[Md] = null));
            });
          }),
          !0)
        );
      }),
      (Uc.unstable_batchedUpdates = Ks),
      (Uc.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
        if (!Ic(n)) throw Error(w(200));
        if (e == null || e._reactInternals === void 0) throw Error(w(38));
        return zc(e, t, n, !1, r);
      }),
      (Uc.version = `18.3.1-next-f1338f8080-20240426`),
      Bc(),
      (mp = Uc),
      (hp = mp),
      (gp = mp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED),
      (_p = mp.createPortal),
      (vp = mp.createRoot),
      (yp = mp.findDOMNode),
      (bp = mp.flushSync),
      (xp = mp.hydrate),
      (Sp = mp.hydrateRoot),
      (Cp = mp.render),
      (wp = mp.unmountComponentAtNode),
      (Tp = mp.unstable_batchedUpdates),
      (Ep = mp.unstable_renderSubtreeIntoContainer),
      (Dp = mp.version));
  }))();
}
var kp, Ap, jp, Mp, Np;
function Pp() {
  return (Pp = t(() => {
    (Op(), (kp = yn));
    try {
      kp = hp;
    } catch {}
    ((Ap = {}),
      (jp = kp),
      (Ap.createRoot = jp.createRoot),
      (Ap.hydrateRoot = jp.hydrateRoot),
      (Mp = Ap.createRoot),
      (Np = Ap.hydrateRoot));
  }))();
}
export {
  We as A,
  Je as C,
  nt as D,
  Ze as E,
  Me as F,
  a as I,
  n as L,
  Xe as M,
  Ve as N,
  Ue as O,
  Te as P,
  r as R,
  Be as S,
  Ce as T,
  tt as _,
  Op as a,
  et as b,
  ht as c,
  Pe as d,
  we as f,
  ze as g,
  ke as h,
  _p as i,
  Qe as j,
  o as k,
  _t as l,
  Re as m,
  Pp as n,
  gt as o,
  Le as p,
  Mp as r,
  vt as s,
  Np as t,
  Ne as u,
  Ke as v,
  at as w,
  b as x,
  qe as y,
};
//# sourceMappingURL=react.ClY5B17n.mjs.map
