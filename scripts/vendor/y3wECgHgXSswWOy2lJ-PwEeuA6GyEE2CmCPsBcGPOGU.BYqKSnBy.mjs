import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import {
  A as t,
  C as n,
  P as r,
  b as i,
  c as a,
  d as o,
  j as s,
  l as c,
  m as l,
  o as u,
  p as d,
  s as ee,
  w as f,
} from "./react.ClY5B17n.mjs";
import {
  $ as te,
  Et as p,
  I as ne,
  L as m,
  O as re,
  St as h,
  T as ie,
  U as g,
  X as _,
  _ as ae,
  a as oe,
  c as se,
  ct as ce,
  ht as le,
  i as v,
  lt as ue,
  mt as de,
  n as fe,
  o as y,
  ot as pe,
  p as me,
  pt as he,
  r as ge,
  t as _e,
  u as ve,
  ut as ye,
  v as b,
  w as be,
  x,
  y as xe,
  yt as Se,
} from "./framer.BhU-E8p6.mjs";
import { i as Ce, o as we, t as Te, w as S } from "./motion.BFcSLcYo.mjs";
import {
  C as Ee,
  S as De,
  _ as Oe,
  a as ke,
  g as Ae,
  h as je,
  i as Me,
  o as Ne,
  r as Pe,
  v as Fe,
  w as Ie,
  x as Le,
} from "./toplevel-deps.BwIu7PEB.mjs";
import { i as Re, n as ze, r as Be, t as Ve } from "./shared-lib.DdtsyEpJ.mjs";
import { i as He, n as Ue, r as We, t as Ge } from "./JYiTR3eA8.DqBc6z4D.mjs";
import { n as Ke, t as C } from "./SherbetPhone.C5xxwi_c.mjs";
import { i as qe, n as Je, r as Ye, t as Xe } from "./lFDovgCkZ.Fs9pMd-H.mjs";
import { n as Ze, r as Qe } from "./dqgf_0aY5.yXgN7asm.mjs";
function w(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  );
}
function $e(e) {
  return typeof e == `function` ? e() : e;
}
function et(e, t) {
  return an[e] > an[t];
}
function tt(e) {
  let t;
  for (let n of e) {
    let e = $e(n);
    if (((t === void 0 || et(e, t)) && (t = e), t === `user-blocking`)) break;
  }
  return t;
}
function nt(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function T(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function E(e) {
  throw Error(`Unexpected value: ${e}`);
}
function rt(e) {
  return typeof e == `string`;
}
function D(e) {
  return Number.isFinite(e);
}
function O(e) {
  return e === null;
}
function k(e) {
  if (O(e)) return 0;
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
      E(e);
  }
}
function it(e) {
  let t = e.readUint16(),
    n = [];
  for (let r = 0; r < t; r++) {
    let t = A.read(e);
    n.push(t);
  }
  return { type: `array`, value: n };
}
function at(e, t) {
  for (let n of (e.writeUint16(t.value.length), t.value)) A.write(e, n);
}
function ot(e, t, n) {
  let r = e.value.length,
    i = t.value.length;
  if (r < i) return -1;
  if (r > i) return 1;
  for (let i = 0; i < r; i++) {
    let r = e.value[i],
      a = t.value[i],
      o = A.compare(r, a, n);
    if (o !== 0) return o;
  }
  return 0;
}
function st(e) {
  return { type: `boolean`, value: e.readUint8() !== 0 };
}
function ct(e, t) {
  e.writeUint8(+!!t.value);
}
function lt(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function ut(e) {
  return { type: `color`, value: e.readString() };
}
function dt(e, t) {
  e.writeString(t.value);
}
function ft(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function pt(e) {
  let t = e.readInt64();
  return { type: `date`, value: new Date(t).toISOString() };
}
function mt(e, t) {
  let n = new Date(t.value).getTime();
  e.writeInt64(n);
}
function ht(e, t) {
  let n = new Date(e.value),
    r = new Date(t.value);
  return n < r ? -1 : +(n > r);
}
function gt(e) {
  return { type: `enum`, value: e.readString() };
}
function _t(e, t) {
  e.writeString(t.value);
}
function vt(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function yt(e) {
  return { type: `file`, value: e.readString() };
}
function bt(e, t) {
  e.writeString(t.value);
}
function xt(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function St(e) {
  return { type: `link`, value: e.readJson() };
}
function Ct(e, t) {
  e.writeJson(t.value);
}
function wt(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function Tt(e) {
  return { type: `number`, value: e.readFloat64() };
}
function Et(e, t) {
  e.writeFloat64(t.value);
}
function Dt(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Ot(e) {
  let t = e.readUint16(),
    n = {};
  for (let r = 0; r < t; r++) {
    let t = e.readString();
    n[t] = A.read(e);
  }
  return { type: `object`, value: n };
}
function kt(e, t) {
  let n = Object.entries(t.value);
  for (let [t, r] of (e.writeUint16(n.length), n)) (e.writeString(t), A.write(e, r));
}
function At(e, t, n) {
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
      u = A.compare(c, l, n);
    if (u !== 0) return u;
  }
  return 0;
}
function jt(e) {
  return { type: `responsiveimage`, value: e.readJson() };
}
function Mt(e, t) {
  e.writeJson(t.value);
}
function Nt(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function Pt(e) {
  let t = e.readInt8();
  if (t === 0) return { type: `richtext`, value: e.readUint32() };
  if (t === 1) return { type: `richtext`, value: e.readString() };
  throw Error(`Invalid rich text pointer`);
}
function Ft(e, t) {
  if (D(t.value)) (e.writeInt8(0), e.writeUint32(t.value));
  else if (rt(t.value)) (e.writeInt8(1), e.writeString(t.value));
  else throw Error(`Invalid rich text pointer`);
}
function It(e, t) {
  let n = e.value,
    r = t.value;
  if ((D(n) && D(r)) || (rt(n) && rt(r))) return n < r ? -1 : +(n > r);
  throw Error(`Invalid rich text pointer`);
}
function Lt(e) {
  return { type: `string`, value: e.readString() };
}
function Rt(e, t) {
  e.writeString(t.value);
}
function zt(e, t, n) {
  let r = e.value,
    i = t.value;
  return (
    n.type === 0 && ((r = e.value.toLowerCase()), (i = t.value.toLowerCase())),
    r < i ? -1 : +(r > i)
  );
}
function Bt(e) {
  return { type: `vectorsetitem`, value: e.readUint32() };
}
function Vt(e, t) {
  e.writeUint32(t.value);
}
function Ht(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
async function Ut(e) {
  let t = Math.floor(sn * (Math.random() + 1) * 2 ** (e - 1));
  await new Promise((e) => {
    setTimeout(e, t);
  });
}
async function Wt(e, t) {
  let n = Kt(t),
    r = [],
    i = 0;
  for (let e of n) (r.push(`${e.from}-${e.to - 1}`), (i += e.to - e.from));
  let a = new URL(e),
    o = r.join(`,`);
  a.searchParams.set(`range`, o);
  let s = await z(a);
  if (s.status !== 200) throw Error(`Request failed: ${s.status} ${s.statusText}`);
  let c = await s.arrayBuffer(),
    l = new Uint8Array(c);
  if (l.length !== i) throw Error(`Request failed: Unexpected response length`);
  let u = new ln(),
    d = 0;
  for (let e of n) {
    let t = e.to - e.from,
      n = d + t,
      r = l.subarray(d, n);
    (u.write(e.from, r), (d = n));
  }
  return t.map((e) => u.read(e.from, e.to - e.from));
}
function Gt(e, t) {
  let n = e.length + t.length,
    r = new Uint8Array(n);
  return (r.set(e, 0), r.set(t, e.length), r);
}
function Kt(e) {
  T(e.length > 0, `Must have at least one range`);
  let t = [...e].sort((e, t) => e.from - t.from),
    n = [];
  for (let e of t) {
    let t = n.length - 1,
      r = n[t];
    r && e.from <= r.to ? (n[t] = { from: r.from, to: Math.max(r.to, e.to) }) : n.push(e);
  }
  return n;
}
function qt(e) {
  let t = {},
    n = e.readUint16();
  for (let r = 0; r < n; r++) {
    let n = e.readString();
    t[n] = A.read(e);
  }
  return t;
}
function* Jt(e) {
  for (let t of e) yield* t.prioritySources;
}
var Yt, A, Xt, j, Zt, M, Qt, $t, en, tn, nn, rn, an, N, on, P, F, I, L, R, sn, cn, z, ln, un, dn;
function fn() {
  return (fn = e(() => {
    (g(),
      (Xt = Object.create),
      (j = Object.defineProperty),
      (Zt = Object.getOwnPropertyDescriptor),
      (M = Object.getOwnPropertyNames),
      (Qt = Object.getPrototypeOf),
      ($t = Object.prototype.hasOwnProperty),
      (en = (e, t) =>
        function () {
          try {
            return (t || (0, e[M(e)[0]])((t = { exports: {} }).exports, t), t.exports);
          } catch (e) {
            throw ((t = 0), e);
          }
        }),
      (tn = (e, t, n, r) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (let i of M(t))
            $t.call(e, i) ||
              i === n ||
              j(e, i, { get: () => t[i], enumerable: !(r = Zt(t, i)) || r.enumerable });
        return e;
      }),
      (nn = (e, t, n) => (
        (n = e == null ? {} : Xt(Qt(e))),
        tn(!t && e && e.__esModule ? n : j(n, `default`, { value: e, enumerable: !0 }), e)
      )),
      (rn = nn(
        en({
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
      (an = { background: 0, "user-visible": 1, "user-blocking": 2 }),
      (N = {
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
      (on =
        ((Yt = class e {
          getOffset() {
            return this.offset;
          }
          ensureLength(e) {
            let t = this.bytes.length;
            if (!(this.offset + e <= t)) throw Error(`Reading out of bounds`);
          }
          readUint8() {
            let e = N.Uint8;
            this.ensureLength(e);
            let t = this.view.getUint8(this.offset);
            return ((this.offset += e), t);
          }
          readUint16() {
            let e = N.Uint16;
            this.ensureLength(e);
            let t = this.view.getUint16(this.offset);
            return ((this.offset += e), t);
          }
          readUint32() {
            let e = N.Uint32;
            this.ensureLength(e);
            let t = this.view.getUint32(this.offset);
            return ((this.offset += e), t);
          }
          readUint64() {
            let e = this.readBigUint64();
            return Number(e);
          }
          readBigUint64() {
            let e = N.BigUint64;
            this.ensureLength(e);
            let t = this.view.getBigUint64(this.offset);
            return ((this.offset += e), t);
          }
          readInt8() {
            let e = N.Int8;
            this.ensureLength(e);
            let t = this.view.getInt8(this.offset);
            return ((this.offset += e), t);
          }
          readInt16() {
            let e = N.Int16;
            this.ensureLength(e);
            let t = this.view.getInt16(this.offset);
            return ((this.offset += e), t);
          }
          readInt32() {
            let e = N.Int32;
            this.ensureLength(e);
            let t = this.view.getInt32(this.offset);
            return ((this.offset += e), t);
          }
          readInt64() {
            let e = this.readBigInt64();
            return Number(e);
          }
          readBigInt64() {
            let e = N.BigInt64;
            this.ensureLength(e);
            let t = this.view.getBigInt64(this.offset);
            return ((this.offset += e), t);
          }
          readFloat32() {
            let e = N.Float32;
            this.ensureLength(e);
            let t = this.view.getFloat32(this.offset);
            return ((this.offset += e), t);
          }
          readFloat64() {
            let e = N.Float64;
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
            (w(this, `bytes`, void 0),
              w(this, `offset`, 0),
              w(this, `view`, void 0),
              (this.bytes = e),
              (this.view = nt(this.bytes)));
          }
        }),
        w(Yt, `textDecoder`, new TextDecoder()),
        Yt)),
      (P = (e) => 2 ** e - 1),
      (F = (e) => -(2 ** (e - 1))),
      (I = (e) => 2 ** (e - 1) - 1),
      F(8),
      F(16),
      F(32),
      -(BigInt(2) ** BigInt(63)),
      P(8),
      P(16),
      P(32),
      BigInt(2) ** BigInt(64) - BigInt(1),
      I(8),
      I(16),
      I(32),
      BigInt(2) ** BigInt(63) - BigInt(1),
      (L = class e {
        static fromString(t) {
          let [n, r, i] = t.split(`/`).map(Number);
          return (
            T(D(n), `Invalid chunkId`),
            T(D(r), `Invalid offset`),
            T(D(i), `Invalid length`),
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
                  : (T(this.length === e.length), 0);
        }
        constructor(e, t, n) {
          (w(this, `chunkId`, void 0),
            w(this, `offset`, void 0),
            w(this, `length`, void 0),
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
              return it(e);
            case 2:
              return st(e);
            case 3:
              return ut(e);
            case 4:
              return pt(e);
            case 5:
              return gt(e);
            case 6:
              return yt(e);
            case 7:
              return St(e);
            case 8:
              return Tt(e);
            case 9:
              return Ot(e);
            case 10:
              return jt(e);
            case 11:
              return Pt(e);
            case 12:
              return Lt(e);
            case 13:
              return Bt(e);
            default:
              E(t);
          }
        }),
          (e.write = function (e, t) {
            let n = k(t);
            if ((e.writeUint8(n), !O(t)))
              switch (t.type) {
                case `array`:
                  return at(e, t);
                case `boolean`:
                  return ct(e, t);
                case `color`:
                  return dt(e, t);
                case `date`:
                  return mt(e, t);
                case `enum`:
                  return _t(e, t);
                case `file`:
                  return bt(e, t);
                case `link`:
                  return Ct(e, t);
                case `number`:
                  return Et(e, t);
                case `object`:
                  return kt(e, t);
                case `responsiveimage`:
                  return Mt(e, t);
                case `richtext`:
                  return Ft(e, t);
                case `vectorsetitem`:
                  return Vt(e, t);
                case `string`:
                  return Rt(e, t);
                default:
                  E(t);
              }
          }),
          (e.compare = function (e, t, n) {
            let r = k(e),
              i = k(t);
            if (r < i) return -1;
            if (r > i) return 1;
            if (O(e) || O(t)) return 0;
            switch (e.type) {
              case `array`:
                return (T(t.type === `array`), ot(e, t, n));
              case `boolean`:
                return (T(t.type === `boolean`), lt(e, t));
              case `color`:
                return (T(t.type === `color`), ft(e, t));
              case `date`:
                return (T(t.type === `date`), ht(e, t));
              case `enum`:
                return (T(t.type === `enum`), vt(e, t));
              case `file`:
                return (T(t.type === `file`), xt(e, t));
              case `link`:
                return (T(t.type === `link`), wt(e, t));
              case `number`:
                return (T(t.type === `number`), Dt(e, t));
              case `object`:
                return (T(t.type === `object`), At(e, t, n));
              case `responsiveimage`:
                return (T(t.type === `responsiveimage`), Nt(e, t));
              case `richtext`:
                return (T(t.type === `richtext`), It(e, t));
              case `vectorsetitem`:
                return (T(t.type === `vectorsetitem`), Ht(e, t));
              case `string`:
                return (T(t.type === `string`), zt(e, t, n));
              default:
                E(e);
            }
          }));
      })((A ||= {})),
      (R = 3),
      (sn = 250),
      (cn = [408, 429, 500, 502, 503, 504]),
      (z = async (e, t) => {
        let n = 0;
        for (;;) {
          try {
            let r = await fetch(e, t);
            if (!cn.includes(r.status) || ++n > R) return r;
          } catch (e) {
            if (t?.signal?.aborted || ++n > R) throw e;
          }
          await Ut(n);
        }
      }),
      (ln = class {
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
            if ((T(e, `Missing chunk`), !(n > e.end))) {
              if (n > e.start) {
                let r = n - e.start;
                ((t = Gt(e.data.subarray(0, r), t)), (n = e.start));
              }
              break;
            }
          }
          for (; a > i; a--) {
            let e = this.chunks[a - 1];
            if ((T(e, `Missing chunk`), !(r < e.start))) {
              if (r < e.end) {
                let n = r - e.start,
                  i = e.data.subarray(n);
                ((t = Gt(t, i)), (r = e.end));
              }
              break;
            }
          }
          let o = { start: n, end: r, data: t },
            s = a - i;
          this.chunks.splice(i, s, o);
        }
        constructor() {
          w(this, `chunks`, []);
        }
      }),
      (un = class {
        scanItems(e) {
          return (
            this.itemsPromise
              ? this.isScanning && e && this.scanPrioritySources.add(e)
              : ((this.isScanning = !0),
                e && this.scanPrioritySources.add(e),
                (this.itemsPromise = z(this.url)
                  .then(async (e) => {
                    if (!e.ok) throw Error(`Request failed: ${e.status} ${e.statusText}`);
                    let t = await e.arrayBuffer(),
                      n = new on(new Uint8Array(t)),
                      r = [],
                      i = n.readUint32();
                    for (let e = 0; e < i; e++) {
                      let e = tt(this.scanPrioritySources),
                        t = e ? p({ batch: !0, priority: e }) : void 0;
                      t && (await t);
                      let i = n.getOffset(),
                        a = qt(n),
                        o = n.getOffset() - i,
                        s = new L(this.id, i, o).toString(),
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
          (w(this, `id`, void 0),
            w(this, `url`, void 0),
            w(this, `itemsPromise`, void 0),
            w(this, `isScanning`, !1),
            w(this, `scanPrioritySources`, /* @__PURE__ */ new Set()),
            w(this, `itemPrioritySources`, /* @__PURE__ */ new Map()),
            w(
              this,
              `itemLoader`,
              new rn.default(
                async (e) => {
                  let t = e.map(({ pointer: e }) => {
                      let t = L.fromString(e);
                      return { from: t.offset, to: t.offset + t.length };
                    }),
                    n = await Wt(this.url, t),
                    r = [];
                  for (let t = 0; t < n.length; t++) {
                    let i = tt(Jt(e)),
                      a = i ? p({ batch: !0, priority: i }) : void 0;
                    a && (await a);
                    let o = n[t];
                    T(o, `Missing range bytes`);
                    let s = qt(new on(o)),
                      c = e[t]?.pointer;
                    (T(c, `Missing pointer`), r.push({ pointer: c, data: s }));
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
      (dn = class {
        async scanItems(e) {
          return (await Promise.all(this.chunks.map(async (t) => t.scanItems(e)))).flat();
        }
        resolveItems(e, t) {
          return Promise.all(
            e.map((e) => {
              let n = L.fromString(e),
                r = this.chunks[n.chunkId];
              return (T(r, `Missing chunk`), r.resolveItem(e, t));
            })
          );
        }
        compareItems(e, t) {
          let n = L.fromString(e.pointer),
            r = L.fromString(t.pointer);
          return n.compare(r);
        }
        compareValues(e, t, n) {
          return A.compare(e, t, n);
        }
        constructor(e) {
          (w(this, `options`, void 0),
            w(this, `id`, void 0),
            w(this, `schema`, void 0),
            w(this, `indexes`, void 0),
            w(this, `resolveRichText`, void 0),
            w(this, `resolveVectorSetItem`, void 0),
            w(this, `chunks`, void 0),
            (this.options = e),
            (this.chunks = this.options.chunks.map((e, t) => new un(t, e))),
            (this.schema = e.schema),
            (this.indexes = e.indexes),
            (this.resolveRichText = e.resolveRichText),
            (this.resolveVectorSetItem = e.resolveVectorSetItem),
            (this.id = e.id));
        }
      }));
  }))();
}
function pn(e) {
  return typeof e == `object` && !!e && !(/*#__PURE__*/ l(e)) && vn in e;
}
function mn(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function hn(e, t, n) {
  for (let [r, i] of Object.entries(t)) {
    let t = e[r];
    typeof i == `number` ? (e[r] = n(i, t)) : gn(t, i, n);
  }
}
function gn(e, t, n) {
  if (typeof t != `number`) {
    if (Array.isArray(t)) {
      if (!Array.isArray(e)) return;
      let [r] = t;
      for (let t = 0; t < e.length; t++) {
        let i = e[t];
        typeof r == `number` ? (e[t] = n(r, i)) : gn(i, r, n);
      }
      return;
    }
    typeof e != `object` || !e || Array.isArray(e) || hn(e, t, n);
  }
}
function _n(e) {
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
          return /*#__PURE__*/ o(me, e, ...i);
        }
        case 3: {
          let [, r, i, a] = n;
          hn(i, a, (n, r) => {
            if (n === 1) return r && t(r);
            if (typeof r != `string`) return r;
            let i = e[r];
            return i ? (pn(i) && i.preload(), i) : r;
          });
          let o = e[r];
          return (
            mn(o, `Module not found`),
            pn(o) && o.preload(),
            /*#__PURE__*/ u(ge, {
              componentIdentifier: r,
              children: (e) => /*#__PURE__*/ u(_e, { component: o, props: { ...e, ...i } }),
            })
          );
        }
        case 4: {
          let [, e, r, ...i] = n,
            a = i.map(t);
          return o(e === `a` ? S.a : e, r, ...a);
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
var B, V, vn, yn, bn;
function xn() {
  return (xn = e(() => {
    (ee(),
      g(),
      f(),
      (vn = `preload`),
      (yn =
        (((B = yn || {})[(B.Fragment = 1)] = `Fragment`),
        (B[(B.Link = 2)] = `Link`),
        (B[(B.Module = 3)] = `Module`),
        (B[(B.Tag = 4)] = `Tag`),
        (B[(B.Text = 5)] = `Text`),
        B)),
      (bn =
        (((V = bn || {})[(V.RichText = 1)] = `RichText`),
        (V[(V.VectorSetItem = 2)] = `VectorSetItem`),
        V)));
  }))();
}
var Sn, Cn, wn, Tn, En;
function Dn() {
  return (Dn = e(() => {
    (g(),
      fn(),
      xn(),
      (Sn = {
        createdAt: { isNullable: !0, type: y.Date },
        HUljK64Jm: { isNullable: !0, type: y.ResponsiveImage },
        id: { isNullable: !1, type: y.String },
        IyCcjLQJA: { isNullable: !0, type: y.String },
        K1MpayFX5: { isNullable: !0, type: y.String },
        nextItemId: { isNullable: !0, type: y.String },
        previousItemId: { isNullable: !0, type: y.String },
        qpRYEhQDJ: { isNullable: !0, type: y.Number },
        updatedAt: { isNullable: !0, type: y.Date },
        zMqvXcWsd: { isNullable: !0, type: y.String },
      }),
      (Cn = []),
      (wn = (e) => {
        let t = Cn[e];
        if (t) return t().then((e) => e.default);
      }),
      (Tn = _n({})),
      new xe(),
      (En = {
        collectionByLocaleId: {
          default: new dn({
            chunks: [
              new URL(
                `./XwgryDHHd-chunk-default-0.framercms`,
                `https://framerusercontent.com/modules/caaJVKhxILPed0ZcSKp5/U0g4xZPqLCbTpDMCZjdQ/XwgryDHHd.js`
              ).href.replace(`/modules/`, `/cms/`),
            ],
            id: `0560e2e6-58bc-4748-b29b-c1e089a440bddefault`,
            indexes: [],
            resolveRichText: Tn,
            resolveVectorSetItem: wn,
            schema: Sn,
          }),
        },
        displayName: `Features`,
        id: `0560e2e6-58bc-4748-b29b-c1e089a440bd`,
      }),
      ie(En, {
        zMqvXcWsd: { defaultValue: ``, title: `Title`, type: y.String },
        K1MpayFX5: { preventLocalization: !1, title: `Slug`, type: y.String },
        IyCcjLQJA: { defaultValue: ``, displayTextArea: !0, title: `Text`, type: y.String },
        HUljK64Jm: { title: `Image`, type: y.ResponsiveImage },
        qpRYEhQDJ: { defaultValue: 0, title: `Order`, type: y.Number },
        createdAt: { title: `Created`, type: y.Date },
        updatedAt: { title: `Updated`, type: y.Date },
        previousItemId: {
          dataIdentifier: `local-module:collection/XwgryDHHd:default`,
          title: `Previous`,
          type: y.CollectionReference,
        },
        nextItemId: {
          dataIdentifier: `local-module:collection/XwgryDHHd:default`,
          title: `Next`,
          type: y.CollectionReference,
        },
      }));
  }))();
}
var H,
  U,
  W,
  On,
  G,
  kn,
  An,
  jn,
  Mn,
  Nn,
  K,
  q,
  Pn,
  J,
  Fn,
  In,
  Ln,
  Rn,
  zn,
  Y,
  Bn,
  X,
  Vn,
  Hn,
  Un,
  Wn,
  Gn,
  Kn,
  qn,
  Jn,
  Yn,
  Xn,
  Zn,
  Qn,
  $n,
  er,
  tr,
  nr,
  rr,
  ir,
  ar,
  or,
  sr,
  cr,
  lr,
  ur,
  dr,
  Z,
  fr,
  pr,
  Q,
  mr,
  hr,
  gr,
  _r,
  vr,
  yr,
  br,
  xr,
  Sr,
  Cr,
  wr,
  Tr,
  Er,
  Dr,
  Or,
  $,
  kr;
function Ar() {
  return (Ar = e(() => {
    (ee(),
      g(),
      Te(),
      f(),
      Ke(),
      Dn(),
      He(),
      qe(),
      Fe(),
      Ie(),
      Re(),
      Ne(),
      Ze(),
      (H = h(x)),
      (U = h(S.div)),
      (W = h(ve)),
      (On = ne(C)),
      (G = h(oe)),
      (kn = {
        E5geItAQl: `(max-width: 809.98px)`,
        mD9wk_C15: `(min-width: 810px) and (max-width: 1199.98px)`,
        Vy3hhC3nB: `(min-width: 1200px)`,
      }),
      (An = []),
      (jn = `framer-k9AN8`),
      (Mn = {
        E5geItAQl: `framer-v-4whrl`,
        mD9wk_C15: `framer-v-cwit4r`,
        Vy3hhC3nB: `framer-v-10gajef`,
      }),
      (Nn = (e, t, n) => (e && t ? `position` : n)),
      (K = {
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
      (q = { delay: 0, duration: 1.1, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (Pn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: q,
        x: 0,
        y: 48,
      }),
      (J = { delay: 0.1, duration: 1.1, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (Fn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: J,
        x: 0,
        y: 48,
      }),
      (In = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 60,
      }),
      (Ln = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: q,
        x: 0,
        y: 60,
      }),
      (Rn = {
        opacity: 1,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: { damping: 24, delay: 0, mass: 1, stiffness: 260, type: `spring` },
        y: -8,
      }),
      (zn = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (Y = () => ({
        from: { alias: `rykaB3OFV`, data: En, type: `Collection` },
        limit: { type: `LiteralValue`, value: 5001 },
        orderBy: [{ collection: `rykaB3OFV`, name: `qpRYEhQDJ`, type: `Identifier` }],
        select: [
          { collection: `rykaB3OFV`, name: `HUljK64Jm`, type: `Identifier` },
          { collection: `rykaB3OFV`, name: `zMqvXcWsd`, type: `Identifier` },
          { collection: `rykaB3OFV`, name: `IyCcjLQJA`, type: `Identifier` },
          { collection: `rykaB3OFV`, name: `K1MpayFX5`, type: `Identifier` },
          { collection: `rykaB3OFV`, name: `id`, type: `Identifier` },
        ],
      })),
      (Bn = ({ query: e, pageSize: t, children: n }) => n(le(e))),
      (X = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 30,
      }),
      (Vn = { delay: 0.45, duration: 1.2, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (Hn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Vn,
        x: 0,
        y: 30,
      }),
      (Un = {
        opacity: 0,
        rotate: -20,
        rotateX: 0,
        rotateY: 0,
        scale: 0.5,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0,
      }),
      (Wn = { delay: 0, duration: 1.4, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (Gn = {
        opacity: 0,
        rotate: -20,
        rotateX: 0,
        rotateY: 0,
        scale: 0.5,
        skewX: 0,
        skewY: 0,
        transition: Wn,
        x: 0,
        y: 0,
      }),
      (Kn = { delay: 0.52, duration: 1.2, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (qn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Kn,
        x: 0,
        y: 30,
      }),
      (Jn = { delay: 0.5900000000000001, duration: 1.2, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (Yn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Jn,
        x: 0,
        y: 30,
      }),
      (Xn = {
        opacity: 0,
        rotate: 16,
        rotateX: 0,
        rotateY: 0,
        scale: 0.5,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0,
      }),
      (Zn = { delay: 0.15, duration: 1.4, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (Qn = {
        opacity: 0,
        rotate: 16,
        rotateX: 0,
        rotateY: 0,
        scale: 0.5,
        skewX: 0,
        skewY: 0,
        transition: Zn,
        x: 0,
        y: 0,
      }),
      ($n = { delay: 0.66, duration: 1.2, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (er = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: $n,
        x: 0,
        y: 30,
      }),
      (tr = { delay: 0.73, duration: 1.2, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (nr = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: tr,
        x: 0,
        y: 30,
      }),
      (rr = {
        opacity: 0,
        rotate: -12,
        rotateX: 0,
        rotateY: 0,
        scale: 0.5,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 0,
      }),
      (ir = { delay: 0.3, duration: 1.4, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (ar = {
        opacity: 0,
        rotate: -12,
        rotateX: 0,
        rotateY: 0,
        scale: 0.5,
        skewX: 0,
        skewY: 0,
        transition: ir,
        x: 0,
        y: 0,
      }),
      (or = { delay: 0.8, duration: 1.2, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (sr = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: or,
        x: 0,
        y: 30,
      }),
      (cr = { delay: 0.1, duration: 1.3, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (lr = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: cr,
        x: 0,
        y: 48,
      }),
      (ur = { delay: 0.2, duration: 1.3, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (dr = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: ur,
        x: 0,
        y: 48,
      }),
      (Z = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        x: 0,
        y: 90,
      }),
      (fr = { delay: 0, duration: 1.5, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (pr = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: fr,
        x: 0,
        y: 90,
      }),
      (Q = (e, t) => {
        if (e && typeof e == `object`) return { ...e, alt: t };
      }),
      (mr = { delay: 0.5, duration: 1.3, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (hr = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: mr,
        x: 0,
        y: 30,
      }),
      (gr = { delay: 0.15, duration: 1.5, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (_r = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: gr,
        x: 0,
        y: 90,
      }),
      (vr = { delay: 0.65, duration: 1.3, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (yr = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: vr,
        x: 0,
        y: 30,
      }),
      (br = { delay: 0.3, duration: 1.5, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (xr = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: br,
        x: 0,
        y: 90,
      }),
      (Sr = { delay: 0.8, duration: 1.3, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (Cr = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Sr,
        x: 0,
        y: 30,
      }),
      (wr = { Desktop: `Vy3hhC3nB`, Phone: `E5geItAQl`, Tablet: `mD9wk_C15` }),
      (Tr = ({ value: e }) =>
        ye()
          ? null
          : /*#__PURE__*/ u(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Er = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: wr[r.variant] ?? r.variant ?? `Vy3hhC3nB`,
      })),
      (Dr = /*#__PURE__*/ d(function (e, o) {
        let l = i(null),
          d = o ?? l;
        n();
        let { activeLocale: ee, contentLocale: f, setLocale: te } = he();
        pe();
        let { style: p, className: ne, layoutId: m, variant: h, ...ie } = Er(e),
          g = s(() => Qe({}, f), [f]);
        de(g);
        let [_, oe] = ue(h, kn, !1),
          le = re(jn, Pe, Ve, Le, Ge, Xe, je),
          y = t(se)?.isLayoutTemplate,
          me = !!t(we)?.transition?.layout,
          ge = Nn(y, me);
        return (
          ce({}),
          /*#__PURE__*/ u(se.Provider, {
            value: {
              activeVariantId: _,
              humanReadableVariantMap: wr,
              primaryVariantId: `Vy3hhC3nB`,
              variantClassNames: Mn,
            },
            children: /*#__PURE__*/ c(Ce, {
              id: m ?? `dqgf_0aY5`,
              children: [
                /*#__PURE__*/ u(Tr, { value: `html body { background: var(--token-hrvWDxbJ4); }` }),
                /*#__PURE__*/ u(S.div, {
                  ...ie,
                  className: re(le, `framer-10gajef`, ne),
                  ref: d,
                  style: { ...p },
                  children: /*#__PURE__*/ c(S.main, {
                    className: `framer-t3tt5b`,
                    "data-framer-name": `Main`,
                    layout: ge,
                    children: [
                      /*#__PURE__*/ u(`div`, {
                        className: `framer-vi3zxb`,
                        "data-framer-name": `Glow`,
                      }),
                      /*#__PURE__*/ c(`div`, {
                        className: `framer-1grsr4r`,
                        "data-framer-name": `Heading`,
                        children: [
                          /*#__PURE__*/ u(H, {
                            __framer__animate: { transition: q },
                            __framer__animateOnce: !0,
                            __framer__enter: K,
                            __framer__exit: Pn,
                            __framer__styleAppearEffectEnabled: !0,
                            __framer__threshold: 0,
                            __fromCanvasComponent: !0,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            children: /*#__PURE__*/ u(r, {
                              children: /*#__PURE__*/ u(`h1`, {
                                className: `framer-styles-preset-1b3ogm7`,
                                "data-styles-preset": `y1Km_LU8D`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-alignment": `center`,
                                  "--framer-text-color": `var(--token-BDtJxOWTr)`,
                                },
                                children: /*#__PURE__*/ u(`span`, {
                                  style: { "--framer-text-color": `var(--token-BDtJxOWTr)` },
                                  children: `Small app. Big year.`,
                                }),
                              }),
                            }),
                            className: `framer-1j217cc`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ u(H, {
                            __framer__animate: { transition: J },
                            __framer__animateOnce: !0,
                            __framer__enter: K,
                            __framer__exit: Fn,
                            __framer__styleAppearEffectEnabled: !0,
                            __framer__threshold: 0,
                            __fromCanvasComponent: !0,
                            __perspectiveFX: !1,
                            __targetOpacity: 1,
                            children: /*#__PURE__*/ u(r, {
                              children: /*#__PURE__*/ u(`p`, {
                                className: `framer-styles-preset-1bajzxb`,
                                "data-styles-preset": `XTHm5YHg1`,
                                dir: `auto`,
                                style: {
                                  "--framer-text-alignment": `center`,
                                  "--framer-text-color": `var(--token-G0Cc08zuH)`,
                                },
                                children: /*#__PURE__*/ u(`span`, {
                                  style: { "--framer-text-color": `var(--token-G0Cc08zuH)` },
                                  children: `Everything BeatWave does is built for pure, ad-free playback.`,
                                }),
                              }),
                            }),
                            className: `framer-1nes313`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        ],
                      }),
                      /*#__PURE__*/ u(`div`, {
                        className: `framer-1nvnd12`,
                        "data-framer-name": `Features`,
                        children: /*#__PURE__*/ u(fe, {
                          children: /*#__PURE__*/ u(Bn, {
                            query: Y(),
                            children: (e, t, n) =>
                              /*#__PURE__*/ u(a, {
                                children: e?.map(
                                  (
                                    {
                                      HUljK64Jm: e,
                                      id: t,
                                      IyCcjLQJA: n,
                                      K1MpayFX5: i,
                                      zMqvXcWsd: a,
                                    },
                                    o
                                  ) => (
                                    (a ??= ``),
                                    (n ??= ``),
                                    (i ??= ``),
                                    /*#__PURE__*/ u(
                                      Ce,
                                      {
                                        id: `rykaB3OFV-${t}`,
                                        children: /*#__PURE__*/ u(ae.Provider, {
                                          value: { K1MpayFX5: i },
                                          children: /*#__PURE__*/ c(U, {
                                            __framer__animate: { transition: q },
                                            __framer__animateOnce: !0,
                                            __framer__enter: In,
                                            __framer__exit: Ln,
                                            __framer__styleAppearEffectEnabled: !0,
                                            __framer__threshold: 0,
                                            __perspectiveFX: !1,
                                            __targetOpacity: 1,
                                            className: `framer-7szqs3`,
                                            "data-border": !0,
                                            "data-framer-name": `Feature`,
                                            whileHover: Rn,
                                            children: [
                                              /*#__PURE__*/ u(ve, {
                                                background: { alt: ``, fit: `fill`, ...zn(e) },
                                                className: `framer-msws4h`,
                                                "data-framer-name": `Image`,
                                              }),
                                              /*#__PURE__*/ c(`div`, {
                                                className: `framer-1fxagfa`,
                                                "data-framer-name": `Text`,
                                                children: [
                                                  /*#__PURE__*/ u(x, {
                                                    __fromCanvasComponent: !0,
                                                    children: /*#__PURE__*/ u(r, {
                                                      children: /*#__PURE__*/ u(`h3`, {
                                                        className: `framer-styles-preset-h76yf1`,
                                                        "data-styles-preset": `V1969ctML`,
                                                        dir: `auto`,
                                                        style: {
                                                          "--framer-text-color": `var(--token-BDtJxOWTr)`,
                                                        },
                                                        children: /*#__PURE__*/ u(`span`, {
                                                          style: {
                                                            "--framer-text-color": `var(--token-BDtJxOWTr)`,
                                                          },
                                                          children: `Title`,
                                                        }),
                                                      }),
                                                    }),
                                                    className: `framer-1usahth`,
                                                    fonts: [`Inter`],
                                                    text: a,
                                                    verticalAlignment: `top`,
                                                    withExternalLayout: !0,
                                                  }),
                                                  /*#__PURE__*/ u(x, {
                                                    __fromCanvasComponent: !0,
                                                    children: /*#__PURE__*/ u(r, {
                                                      children: /*#__PURE__*/ u(`p`, {
                                                        className: `framer-styles-preset-11ixqq2`,
                                                        "data-styles-preset": `JYiTR3eA8`,
                                                        dir: `auto`,
                                                        style: {
                                                          "--framer-text-color": `var(--token-G0Cc08zuH)`,
                                                        },
                                                        children: /*#__PURE__*/ u(`span`, {
                                                          style: {
                                                            "--framer-text-color": `var(--token-G0Cc08zuH)`,
                                                          },
                                                          children: `Text`,
                                                        }),
                                                      }),
                                                    }),
                                                    className: `framer-1xwhnyb`,
                                                    fonts: [`Inter`],
                                                    text: n,
                                                    verticalAlignment: `top`,
                                                    withExternalLayout: !0,
                                                  }),
                                                ],
                                              }),
                                            ],
                                          }),
                                        }),
                                      },
                                      t
                                    )
                                  )
                                ),
                              }),
                          }),
                        }),
                      }),
                      /*#__PURE__*/ u(`section`, {
                        className: `framer-z1rhpj`,
                        "data-framer-name": `Manifesto`,
                        children: /*#__PURE__*/ c(`div`, {
                          className: `framer-mmdnco`,
                          "data-framer-name": `Statement`,
                          children: [
                            /*#__PURE__*/ u(H, {
                              __framer__animate: { transition: Vn },
                              __framer__animateOnce: !0,
                              __framer__enter: X,
                              __framer__exit: Hn,
                              __framer__styleAppearEffectEnabled: !0,
                              __framer__threshold: 0,
                              __fromCanvasComponent: !0,
                              __perspectiveFX: !1,
                              __targetOpacity: 1,
                              children: /*#__PURE__*/ u(r, {
                                children: /*#__PURE__*/ u(`h2`, {
                                  className: `framer-styles-preset-v61cyk`,
                                  "data-styles-preset": `lFDovgCkZ`,
                                  dir: `auto`,
                                  style: { "--framer-text-color": `var(--token-nxnU_Afz2)` },
                                  children: /*#__PURE__*/ u(`span`, {
                                    style: { "--framer-text-color": `var(--token-nxnU_Afz2)` },
                                    children: `Most music apps have`,
                                  }),
                                }),
                              }),
                              className: `framer-17gqdjf`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ u(b, {
                              breakpoint: _,
                              overrides: {
                                E5geItAQl: {
                                  background: {
                                    alt: ``,
                                    fit: `fill`,
                                    pixelHeight: 1e3,
                                    pixelWidth: 1e3,
                                    sizes: `84px`,
                                    src: `../../assets/images/beatwave%20abt-portrait.png`,
                                    srcSet: `../../assets/images/beatwave%20abt-portrait.png 512w,../../assets/images/beatwave%20abt-portrait.png 1000w`,
                                  },
                                },
                                mD9wk_C15: {
                                  background: {
                                    alt: ``,
                                    fit: `fill`,
                                    pixelHeight: 1e3,
                                    pixelWidth: 1e3,
                                    sizes: `120px`,
                                    src: `../../assets/images/beatwave%20abt-portrait.png`,
                                    srcSet: `../../assets/images/beatwave%20abt-portrait.png 512w,../../assets/images/beatwave%20abt-portrait.png 1000w`,
                                  },
                                },
                              },
                              children: /*#__PURE__*/ u(W, {
                                __framer__animate: { transition: Wn },
                                __framer__animateOnce: !0,
                                __framer__enter: Un,
                                __framer__exit: Gn,
                                __framer__styleAppearEffectEnabled: !0,
                                __framer__threshold: 0,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  pixelHeight: 1e3,
                                  pixelWidth: 1e3,
                                  sizes: `150px`,
                                  src: `../../assets/images/beatwave%20abt-portrait.png`,
                                  srcSet: `../../assets/images/beatwave%20abt-portrait.png 512w,../../assets/images/beatwave%20abt-portrait.png 1000w`,
                                },
                                className: `framer-1fdb0d2`,
                                "data-framer-name": `Photo Pill`,
                                style: { rotate: -5 },
                              }),
                            }),
                            /*#__PURE__*/ u(H, {
                              __framer__animate: { transition: Kn },
                              __framer__animateOnce: !0,
                              __framer__enter: X,
                              __framer__exit: qn,
                              __framer__styleAppearEffectEnabled: !0,
                              __framer__threshold: 0,
                              __fromCanvasComponent: !0,
                              __perspectiveFX: !1,
                              __targetOpacity: 1,
                              children: /*#__PURE__*/ u(r, {
                                children: /*#__PURE__*/ u(`h2`, {
                                  className: `framer-styles-preset-v61cyk`,
                                  "data-styles-preset": `lFDovgCkZ`,
                                  dir: `auto`,
                                  style: { "--framer-text-color": `var(--token-nxnU_Afz2)` },
                                  children: /*#__PURE__*/ u(`span`, {
                                    style: { "--framer-text-color": `var(--token-nxnU_Afz2)` },
                                    children: `endless ad breaks.`,
                                  }),
                                }),
                              }),
                              className: `framer-1ersi26`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ u(H, {
                              __framer__animate: { transition: Jn },
                              __framer__animateOnce: !0,
                              __framer__enter: X,
                              __framer__exit: Yn,
                              __framer__styleAppearEffectEnabled: !0,
                              __framer__threshold: 0,
                              __fromCanvasComponent: !0,
                              __perspectiveFX: !1,
                              __targetOpacity: 1,
                              children: /*#__PURE__*/ u(r, {
                                children: /*#__PURE__*/ u(`h2`, {
                                  className: `framer-styles-preset-v61cyk`,
                                  "data-styles-preset": `lFDovgCkZ`,
                                  dir: `auto`,
                                  style: { "--framer-text-color": `var(--token-nxnU_Afz2)` },
                                  children: /*#__PURE__*/ u(`span`, {
                                    style: { "--framer-text-color": `var(--token-nxnU_Afz2)` },
                                    children: `They track every skip`,
                                  }),
                                }),
                              }),
                              className: `framer-jlq7gr`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ u(b, {
                              breakpoint: _,
                              overrides: {
                                E5geItAQl: {
                                  background: {
                                    alt: ``,
                                    fit: `fill`,
                                    pixelHeight: 1e3,
                                    pixelWidth: 1e3,
                                    sizes: `84px`,
                                    src: `../../assets/images/beatwave%20player-portrait.png`,
                                    srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                  },
                                },
                                mD9wk_C15: {
                                  background: {
                                    alt: ``,
                                    fit: `fill`,
                                    pixelHeight: 1e3,
                                    pixelWidth: 1e3,
                                    sizes: `120px`,
                                    src: `../../assets/images/beatwave%20player-portrait.png`,
                                    srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                  },
                                },
                              },
                              children: /*#__PURE__*/ u(W, {
                                __framer__animate: { transition: Zn },
                                __framer__animateOnce: !0,
                                __framer__enter: Xn,
                                __framer__exit: Qn,
                                __framer__styleAppearEffectEnabled: !0,
                                __framer__threshold: 0,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  pixelHeight: 1e3,
                                  pixelWidth: 1e3,
                                  sizes: `150px`,
                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                  srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                },
                                className: `framer-10m1zb9`,
                                "data-framer-name": `Photo Pill`,
                                style: { rotate: 4 },
                              }),
                            }),
                            /*#__PURE__*/ u(H, {
                              __framer__animate: { transition: $n },
                              __framer__animateOnce: !0,
                              __framer__enter: X,
                              __framer__exit: er,
                              __framer__styleAppearEffectEnabled: !0,
                              __framer__threshold: 0,
                              __fromCanvasComponent: !0,
                              __perspectiveFX: !1,
                              __targetOpacity: 1,
                              children: /*#__PURE__*/ u(r, {
                                children: /*#__PURE__*/ u(`h2`, {
                                  className: `framer-styles-preset-v61cyk`,
                                  "data-styles-preset": `lFDovgCkZ`,
                                  dir: `auto`,
                                  style: { "--framer-text-color": `var(--token-nxnU_Afz2)` },
                                  children: /*#__PURE__*/ u(`span`, {
                                    style: { "--framer-text-color": `var(--token-nxnU_Afz2)` },
                                    children: `and every play.`,
                                  }),
                                }),
                              }),
                              className: `framer-1tb9sxx`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ u(H, {
                              __framer__animate: { transition: tr },
                              __framer__animateOnce: !0,
                              __framer__enter: X,
                              __framer__exit: nr,
                              __framer__styleAppearEffectEnabled: !0,
                              __framer__threshold: 0,
                              __fromCanvasComponent: !0,
                              __perspectiveFX: !1,
                              __targetOpacity: 1,
                              children: /*#__PURE__*/ u(r, {
                                children: /*#__PURE__*/ u(`h2`, {
                                  className: `framer-styles-preset-v61cyk`,
                                  "data-styles-preset": `lFDovgCkZ`,
                                  dir: `auto`,
                                  style: { "--framer-text-color": `var(--token-nxnU_Afz2)` },
                                  children: /*#__PURE__*/ u(`span`, {
                                    style: { "--framer-text-color": `var(--token-nxnU_Afz2)` },
                                    children: `BeatWave plays`,
                                  }),
                                }),
                              }),
                              className: `framer-12kuv0a`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ u(b, {
                              breakpoint: _,
                              overrides: {
                                E5geItAQl: {
                                  background: {
                                    alt: ``,
                                    fit: `fill`,
                                    pixelHeight: 1e3,
                                    pixelWidth: 1e3,
                                    sizes: `84px`,
                                    src: `../../assets/images/beatwave%20player-portrait.png`,
                                    srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                  },
                                },
                                mD9wk_C15: {
                                  background: {
                                    alt: ``,
                                    fit: `fill`,
                                    pixelHeight: 1e3,
                                    pixelWidth: 1e3,
                                    sizes: `120px`,
                                    src: `../../assets/images/beatwave%20player-portrait.png`,
                                    srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                  },
                                },
                              },
                              children: /*#__PURE__*/ u(W, {
                                __framer__animate: { transition: ir },
                                __framer__animateOnce: !0,
                                __framer__enter: rr,
                                __framer__exit: ar,
                                __framer__styleAppearEffectEnabled: !0,
                                __framer__threshold: 0,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                background: {
                                  alt: ``,
                                  fit: `fill`,
                                  pixelHeight: 1e3,
                                  pixelWidth: 1e3,
                                  sizes: `150px`,
                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                  srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                },
                                className: `framer-l9dbwf`,
                                "data-framer-name": `Photo Pill`,
                                style: { rotate: -3 },
                              }),
                            }),
                            /*#__PURE__*/ u(H, {
                              __framer__animate: { transition: or },
                              __framer__animateOnce: !0,
                              __framer__enter: X,
                              __framer__exit: sr,
                              __framer__styleAppearEffectEnabled: !0,
                              __framer__threshold: 0,
                              __fromCanvasComponent: !0,
                              __perspectiveFX: !1,
                              __targetOpacity: 1,
                              children: /*#__PURE__*/ u(r, {
                                children: /*#__PURE__*/ u(`h2`, {
                                  className: `framer-styles-preset-v61cyk`,
                                  "data-styles-preset": `lFDovgCkZ`,
                                  dir: `auto`,
                                  style: { "--framer-text-color": `var(--token-FdqgGdYMV)` },
                                  children: /*#__PURE__*/ u(`span`, {
                                    style: { "--framer-text-color": `var(--token-FdqgGdYMV)` },
                                    children: `just music.`,
                                  }),
                                }),
                              }),
                              className: `framer-1xmwo7o`,
                              fonts: [`Inter`],
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          ],
                        }),
                      }),
                      /*#__PURE__*/ c(`section`, {
                        className: `framer-94l67a`,
                        "data-framer-name": `How It Works`,
                        children: [
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-9ng05z`,
                            "data-framer-name": `Glow`,
                          }),
                          /*#__PURE__*/ c(`div`, {
                            className: `framer-12xmc9j`,
                            "data-framer-name": `Heading`,
                            children: [
                              /*#__PURE__*/ u(H, {
                                __framer__animate: { transition: cr },
                                __framer__animateOnce: !0,
                                __framer__enter: K,
                                __framer__exit: lr,
                                __framer__styleAppearEffectEnabled: !0,
                                __framer__threshold: 0,
                                __fromCanvasComponent: !0,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                children: /*#__PURE__*/ u(r, {
                                  children: /*#__PURE__*/ u(`h2`, {
                                    className: `framer-styles-preset-v61cyk`,
                                    "data-styles-preset": `lFDovgCkZ`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--token-BDtJxOWTr)`,
                                    },
                                    children: /*#__PURE__*/ u(`span`, {
                                      style: { "--framer-text-color": `var(--token-BDtJxOWTr)` },
                                      children: `Three taps. That’s the whole player.`,
                                    }),
                                  }),
                                }),
                                className: `framer-c3t3s6`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                              /*#__PURE__*/ u(H, {
                                __framer__animate: { transition: ur },
                                __framer__animateOnce: !0,
                                __framer__enter: K,
                                __framer__exit: dr,
                                __framer__styleAppearEffectEnabled: !0,
                                __framer__threshold: 0,
                                __fromCanvasComponent: !0,
                                __perspectiveFX: !1,
                                __targetOpacity: 1,
                                children: /*#__PURE__*/ u(r, {
                                  children: /*#__PURE__*/ u(`p`, {
                                    className: `framer-styles-preset-1bajzxb`,
                                    "data-styles-preset": `XTHm5YHg1`,
                                    dir: `auto`,
                                    style: {
                                      "--framer-text-alignment": `center`,
                                      "--framer-text-color": `var(--token-G0Cc08zuH)`,
                                    },
                                    children: /*#__PURE__*/ u(`span`, {
                                      style: { "--framer-text-color": `var(--token-G0Cc08zuH)` },
                                      children: `Open it, search it, listen to it. BeatWave stays out of your way.`,
                                    }),
                                  }),
                                }),
                                className: `framer-bu04op`,
                                fonts: [`Inter`],
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            ],
                          }),
                          /*#__PURE__*/ c(`div`, {
                            className: `framer-1e06lky`,
                            "data-framer-name": `Steps`,
                            children: [
                              /*#__PURE__*/ c(`div`, {
                                className: `framer-1h70zuj`,
                                "data-framer-name": `Step 1`,
                                children: [
                                  /*#__PURE__*/ c(`div`, {
                                    className: `framer-rfxuiv`,
                                    "data-framer-name": `Phone Stage`,
                                    children: [
                                      /*#__PURE__*/ u(`div`, {
                                        className: `framer-1ife3dv`,
                                        "data-framer-name": `Glow`,
                                      }),
                                      /*#__PURE__*/ u(v, {
                                        children: /*#__PURE__*/ u(G, {
                                          __framer__animate: { transition: fr },
                                          __framer__animateOnce: !0,
                                          __framer__enter: Z,
                                          __framer__exit: pr,
                                          __framer__styleAppearEffectEnabled: !0,
                                          __framer__threshold: 0,
                                          __perspectiveFX: !1,
                                          __targetOpacity: 1,
                                          className: `framer-1a25rrb-container`,
                                          "data-framer-name": `Phone`,
                                          isAuthoredByUser: !0,
                                          name: `Phone`,
                                          nodeId: `bClRObQIP`,
                                          rendersWithMotion: !0,
                                          scopeId: `dqgf_0aY5`,
                                          style: { rotate: -4 },
                                          children: /*#__PURE__*/ u(C, {
                                            accent: `rgb(142,142,142)`,
                                            animate: !0,
                                            bodyFont: {
                                              fontFamily: `"Inter", "Inter Placeholder", sans-serif`,
                                              fontSize: `16px`,
                                              fontStyle: `normal`,
                                              fontWeight: 400,
                                              letterSpacing: `0em`,
                                              lineHeight: `1em`,
                                            },
                                            displayFont: {
                                              fontFamily: `"Bricolage Grotesque", "Bricolage Grotesque Placeholder", sans-serif`,
                                              fontSize: `16px`,
                                              fontStyle: `normal`,
                                              fontWeight: 700,
                                              letterSpacing: `0em`,
                                              lineHeight: `1em`,
                                            },
                                            frameColor: `rgb(18,18,18)`,
                                            height: `100%`,
                                            id: `bClRObQIP`,
                                            images: [
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20abt-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20abt-portrait.png 512w,../../assets/images/beatwave%20abt-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20home-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20home-portrait.png 512w,../../assets/images/beatwave%20home-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave-hero-phone.png`,
                                                  srcSet: `../../assets/images/beatwave-hero-phone.png 512w,../../assets/images/beatwave-hero-phone.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20home-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20home-portrait.png 512w,../../assets/images/beatwave%20home-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20abt-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20abt-portrait.png 512w,../../assets/images/beatwave%20abt-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave-hero-phone.png`,
                                                  srcSet: `../../assets/images/beatwave-hero-phone.png 512w,../../assets/images/beatwave-hero-phone.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20abt-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20abt-portrait.png 512w,../../assets/images/beatwave%20abt-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20abt-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20abt-portrait.png 512w,../../assets/images/beatwave%20abt-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `./assets/images/beatwave%20abt-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20abt-portrait.png 512w,./assets/images/beatwave%20abt-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `./assets/images/beatwave%20home-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20home-portrait.png 512w,./assets/images/beatwave%20home-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `./assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20player-portrait.png 512w,./assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                            ],
                                            inkColor: `rgb(17,17,17)`,
                                            layoutId: `bClRObQIP`,
                                            lime: `rgb(208,208,208)`,
                                            name: `Phone`,
                                            screen: `capture`,
                                            screenColor: `rgb(248,248,248)`,
                                            shadow: !0,
                                            style: { height: `100%`, width: `100%` },
                                            subtitle: `235+ downloads`,
                                            title: `Your library`,
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ c(U, {
                                    __framer__animate: { transition: mr },
                                    __framer__animateOnce: !0,
                                    __framer__enter: X,
                                    __framer__exit: hr,
                                    __framer__styleAppearEffectEnabled: !0,
                                    __framer__threshold: 0,
                                    __perspectiveFX: !1,
                                    __targetOpacity: 1,
                                    className: `framer-11vhvyc`,
                                    "data-framer-name": `Text`,
                                    children: [
                                      /*#__PURE__*/ u(`div`, {
                                        className: `framer-11rlttk`,
                                        "data-framer-name": `Number`,
                                        children: /*#__PURE__*/ u(x, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ u(r, {
                                            children: /*#__PURE__*/ u(`p`, {
                                              className: `framer-styles-preset-13f6dqg`,
                                              "data-styles-preset": `Nx8p1IkMh`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-nxnU_Afz2)`,
                                              },
                                              children: /*#__PURE__*/ u(`span`, {
                                                style: {
                                                  "--framer-text-color": `var(--token-nxnU_Afz2)`,
                                                },
                                                children: `1`,
                                              }),
                                            }),
                                          }),
                                          className: `framer-1sbslwe`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                      /*#__PURE__*/ u(x, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ u(r, {
                                          children: /*#__PURE__*/ u(`h3`, {
                                            className: `framer-styles-preset-h76yf1`,
                                            "data-styles-preset": `V1969ctML`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-BDtJxOWTr)`,
                                            },
                                            children: /*#__PURE__*/ u(`span`, {
                                              style: {
                                                "--framer-text-color": `var(--token-BDtJxOWTr)`,
                                              },
                                              children: `Search`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-1ssgylp`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ u(x, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ u(r, {
                                          children: /*#__PURE__*/ u(`p`, {
                                            className: `framer-styles-preset-11ixqq2`,
                                            "data-styles-preset": `JYiTR3eA8`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-alignment": `center`,
                                              "--framer-text-color": `var(--token-G0Cc08zuH)`,
                                            },
                                            children: /*#__PURE__*/ u(`span`, {
                                              style: {
                                                "--framer-text-color": `var(--token-G0Cc08zuH)`,
                                              },
                                              children: `Find any track, album, or artist instantly. No forced login, no clutter.`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-ss6h3`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ c(`div`, {
                                className: `framer-6p7y51`,
                                "data-framer-name": `Step 2`,
                                children: [
                                  /*#__PURE__*/ c(`div`, {
                                    className: `framer-bazn2g`,
                                    "data-framer-name": `Phone Stage`,
                                    children: [
                                      /*#__PURE__*/ u(`div`, {
                                        className: `framer-1l730ro`,
                                        "data-framer-name": `Glow`,
                                      }),
                                      /*#__PURE__*/ u(v, {
                                        children: /*#__PURE__*/ u(G, {
                                          __framer__animate: { transition: gr },
                                          __framer__animateOnce: !0,
                                          __framer__enter: Z,
                                          __framer__exit: _r,
                                          __framer__styleAppearEffectEnabled: !0,
                                          __framer__threshold: 0,
                                          __perspectiveFX: !1,
                                          __targetOpacity: 1,
                                          className: `framer-1omrxzl-container`,
                                          "data-framer-name": `Phone`,
                                          isAuthoredByUser: !0,
                                          name: `Phone`,
                                          nodeId: `u0NQWwqNc`,
                                          rendersWithMotion: !0,
                                          scopeId: `dqgf_0aY5`,
                                          children: /*#__PURE__*/ u(C, {
                                            accent: `rgb(142,142,142)`,
                                            animate: !0,
                                            bodyFont: {
                                              fontFamily: `"Inter", "Inter Placeholder", sans-serif`,
                                              fontSize: `16px`,
                                              fontStyle: `normal`,
                                              fontWeight: 400,
                                              letterSpacing: `0em`,
                                              lineHeight: `1em`,
                                            },
                                            displayFont: {
                                              fontFamily: `"Bricolage Grotesque", "Bricolage Grotesque Placeholder", sans-serif`,
                                              fontSize: `16px`,
                                              fontStyle: `normal`,
                                              fontWeight: 700,
                                              letterSpacing: `0em`,
                                              lineHeight: `1em`,
                                            },
                                            frameColor: `rgb(18,18,18)`,
                                            height: `100%`,
                                            id: `u0NQWwqNc`,
                                            images: [
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20abt-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20abt-portrait.png 512w,../../assets/images/beatwave%20abt-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20home-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20home-portrait.png 512w,../../assets/images/beatwave%20home-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave-hero-phone.png`,
                                                  srcSet: `../../assets/images/beatwave-hero-phone.png 512w,../../assets/images/beatwave-hero-phone.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20home-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20home-portrait.png 512w,../../assets/images/beatwave%20home-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20abt-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20abt-portrait.png 512w,../../assets/images/beatwave%20abt-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave-hero-phone.png`,
                                                  srcSet: `../../assets/images/beatwave-hero-phone.png 512w,../../assets/images/beatwave-hero-phone.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20abt-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20abt-portrait.png 512w,../../assets/images/beatwave%20abt-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20abt-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20abt-portrait.png 512w,../../assets/images/beatwave%20abt-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `./assets/images/beatwave%20abt-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20abt-portrait.png 512w,./assets/images/beatwave%20abt-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `./assets/images/beatwave%20home-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20home-portrait.png 512w,./assets/images/beatwave%20home-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `./assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20player-portrait.png 512w,./assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                            ],
                                            inkColor: `rgb(17,17,17)`,
                                            layoutId: `u0NQWwqNc`,
                                            lime: `rgb(208,208,208)`,
                                            name: `Phone`,
                                            screen: `grid`,
                                            screenColor: `rgb(248,248,248)`,
                                            shadow: !0,
                                            style: { height: `100%`, width: `100%` },
                                            subtitle: `235+ downloads`,
                                            title: `Your library`,
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ c(U, {
                                    __framer__animate: { transition: vr },
                                    __framer__animateOnce: !0,
                                    __framer__enter: X,
                                    __framer__exit: yr,
                                    __framer__styleAppearEffectEnabled: !0,
                                    __framer__threshold: 0,
                                    __perspectiveFX: !1,
                                    __targetOpacity: 1,
                                    className: `framer-y352g2`,
                                    "data-framer-name": `Text`,
                                    children: [
                                      /*#__PURE__*/ u(`div`, {
                                        className: `framer-zr2pcj`,
                                        "data-framer-name": `Number`,
                                        children: /*#__PURE__*/ u(x, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ u(r, {
                                            children: /*#__PURE__*/ u(`p`, {
                                              className: `framer-styles-preset-13f6dqg`,
                                              "data-styles-preset": `Nx8p1IkMh`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-nxnU_Afz2)`,
                                              },
                                              children: /*#__PURE__*/ u(`span`, {
                                                style: {
                                                  "--framer-text-color": `var(--token-nxnU_Afz2)`,
                                                },
                                                children: `2`,
                                              }),
                                            }),
                                          }),
                                          className: `framer-o3pydj`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                      /*#__PURE__*/ u(x, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ u(r, {
                                          children: /*#__PURE__*/ u(`h3`, {
                                            className: `framer-styles-preset-h76yf1`,
                                            "data-styles-preset": `V1969ctML`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-BDtJxOWTr)`,
                                            },
                                            children: /*#__PURE__*/ u(`span`, {
                                              style: {
                                                "--framer-text-color": `var(--token-BDtJxOWTr)`,
                                              },
                                              children: `Stream`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-12vfa4e`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ u(x, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ u(r, {
                                          children: /*#__PURE__*/ u(`p`, {
                                            className: `framer-styles-preset-11ixqq2`,
                                            "data-styles-preset": `JYiTR3eA8`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-alignment": `center`,
                                              "--framer-text-color": `var(--token-G0Cc08zuH)`,
                                            },
                                            children: /*#__PURE__*/ u(`span`, {
                                              style: {
                                                "--framer-text-color": `var(--token-G0Cc08zuH)`,
                                              },
                                              children: `Press play with zero ads, gapless transitions, and background audio.`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-vqmp66`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ c(`div`, {
                                className: `framer-10h0o4q`,
                                "data-framer-name": `Step 3`,
                                children: [
                                  /*#__PURE__*/ c(`div`, {
                                    className: `framer-v3gwwv`,
                                    "data-framer-name": `Phone Stage`,
                                    children: [
                                      /*#__PURE__*/ u(`div`, {
                                        className: `framer-tyxw5s`,
                                        "data-framer-name": `Glow`,
                                      }),
                                      /*#__PURE__*/ u(v, {
                                        children: /*#__PURE__*/ u(G, {
                                          __framer__animate: { transition: br },
                                          __framer__animateOnce: !0,
                                          __framer__enter: Z,
                                          __framer__exit: xr,
                                          __framer__styleAppearEffectEnabled: !0,
                                          __framer__threshold: 0,
                                          __perspectiveFX: !1,
                                          __targetOpacity: 1,
                                          className: `framer-zc05bx-container`,
                                          "data-framer-name": `Phone`,
                                          isAuthoredByUser: !0,
                                          name: `Phone`,
                                          nodeId: `iHs5j7JTj`,
                                          rendersWithMotion: !0,
                                          scopeId: `dqgf_0aY5`,
                                          style: { rotate: 4 },
                                          children: /*#__PURE__*/ u(C, {
                                            accent: `rgb(142,142,142)`,
                                            animate: !0,
                                            bodyFont: {
                                              fontFamily: `"Inter", "Inter Placeholder", sans-serif`,
                                              fontSize: `16px`,
                                              fontStyle: `normal`,
                                              fontWeight: 400,
                                              letterSpacing: `0em`,
                                              lineHeight: `1em`,
                                            },
                                            displayFont: {
                                              fontFamily: `"Bricolage Grotesque", "Bricolage Grotesque Placeholder", sans-serif`,
                                              fontSize: `16px`,
                                              fontStyle: `normal`,
                                              fontWeight: 700,
                                              letterSpacing: `0em`,
                                              lineHeight: `1em`,
                                            },
                                            frameColor: `rgb(18,18,18)`,
                                            height: `100%`,
                                            id: `iHs5j7JTj`,
                                            images: [
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20abt-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20abt-portrait.png 512w,../../assets/images/beatwave%20abt-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20home-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20home-portrait.png 512w,../../assets/images/beatwave%20home-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave-hero-phone.png`,
                                                  srcSet: `../../assets/images/beatwave-hero-phone.png 512w,../../assets/images/beatwave-hero-phone.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20home-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20home-portrait.png 512w,../../assets/images/beatwave%20home-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20player-portrait.png 512w,../../assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20abt-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20abt-portrait.png 512w,../../assets/images/beatwave%20abt-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave-hero-phone.png`,
                                                  srcSet: `../../assets/images/beatwave-hero-phone.png 512w,../../assets/images/beatwave-hero-phone.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20album-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20album-portrait.png 512w,../../assets/images/beatwave%20album-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20abt-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20abt-portrait.png 512w,../../assets/images/beatwave%20abt-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20abt-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20abt-portrait.png 512w,../../assets/images/beatwave%20abt-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `./assets/images/beatwave%20abt-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20abt-portrait.png 512w,./assets/images/beatwave%20abt-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `../../assets/images/beatwave%20search-portrait.png`,
                                                  srcSet: `../../assets/images/beatwave%20search-portrait.png 512w,../../assets/images/beatwave%20search-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `./assets/images/beatwave%20home-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20home-portrait.png 512w,./assets/images/beatwave%20home-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                              Q(
                                                {
                                                  pixelHeight: 1e3,
                                                  pixelWidth: 1e3,
                                                  src: `./assets/images/beatwave%20player-portrait.png`,
                                                  srcSet: `./assets/images/beatwave%20player-portrait.png 512w,./assets/images/beatwave%20player-portrait.png 1000w`,
                                                },
                                                ``
                                              ),
                                            ],
                                            inkColor: `rgb(17,17,17)`,
                                            layoutId: `iHs5j7JTj`,
                                            lime: `rgb(208,208,208)`,
                                            name: `Phone`,
                                            screen: `recap`,
                                            screenColor: `rgb(248,248,248)`,
                                            shadow: !0,
                                            style: { height: `100%`, width: `100%` },
                                            subtitle: `235+ downloads`,
                                            title: `Built by VortexApps`,
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ c(U, {
                                    __framer__animate: { transition: Sr },
                                    __framer__animateOnce: !0,
                                    __framer__enter: X,
                                    __framer__exit: Cr,
                                    __framer__styleAppearEffectEnabled: !0,
                                    __framer__threshold: 0,
                                    __perspectiveFX: !1,
                                    __targetOpacity: 1,
                                    className: `framer-47p6od`,
                                    "data-framer-name": `Text`,
                                    children: [
                                      /*#__PURE__*/ u(`div`, {
                                        className: `framer-1jct64i`,
                                        "data-framer-name": `Number`,
                                        children: /*#__PURE__*/ u(x, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ u(r, {
                                            children: /*#__PURE__*/ u(`p`, {
                                              className: `framer-styles-preset-13f6dqg`,
                                              "data-styles-preset": `Nx8p1IkMh`,
                                              dir: `auto`,
                                              style: {
                                                "--framer-text-color": `var(--token-nxnU_Afz2)`,
                                              },
                                              children: /*#__PURE__*/ u(`span`, {
                                                style: {
                                                  "--framer-text-color": `var(--token-nxnU_Afz2)`,
                                                },
                                                children: `3`,
                                              }),
                                            }),
                                          }),
                                          className: `framer-juxg36`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                      /*#__PURE__*/ u(x, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ u(r, {
                                          children: /*#__PURE__*/ u(`h3`, {
                                            className: `framer-styles-preset-h76yf1`,
                                            "data-styles-preset": `V1969ctML`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-color": `var(--token-BDtJxOWTr)`,
                                            },
                                            children: /*#__PURE__*/ u(`span`, {
                                              style: {
                                                "--framer-text-color": `var(--token-BDtJxOWTr)`,
                                              },
                                              children: `Sync`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-15nycpl`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ u(x, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ u(r, {
                                          children: /*#__PURE__*/ u(`p`, {
                                            className: `framer-styles-preset-11ixqq2`,
                                            "data-styles-preset": `JYiTR3eA8`,
                                            dir: `auto`,
                                            style: {
                                              "--framer-text-alignment": `center`,
                                              "--framer-text-color": `var(--token-G0Cc08zuH)`,
                                            },
                                            children: /*#__PURE__*/ u(`span`, {
                                              style: {
                                                "--framer-text-color": `var(--token-G0Cc08zuH)`,
                                              },
                                              children: `Engineered by VortexApps — Akshansh Sinha & Aarav Sharma in Patna, India.`,
                                            }),
                                          }),
                                        }),
                                        className: `framer-1inay85`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
                /*#__PURE__*/ u(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Or = [
        `.framer-k9AN8.framer-1gajp85, .framer-k9AN8 .framer-1gajp85 { display: block; }`,
        `.framer-k9AN8.framer-10gajef { align-content: center; align-items: center; background-color: var(--token-hrvWDxbJ4); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-k9AN8 .framer-t3tt5b { align-content: center; align-items: center; background-color: var(--token-if9zLOCiJ); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 72px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 190px 0px 0px 0px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-k9AN8 .framer-vi3zxb { background: radial-gradient(50% 50% at 50% 50%, var(--token-FdqgGdYMV) 0%, var(--token-z8tBizmZ8) 30%, rgba(0, 0, 0, 0) 70%); flex: none; height: 1000px; left: -300px; opacity: 0.35; pointer-events: none; position: absolute; right: -300px; top: -480px; z-index: 0; }`,
        `.framer-k9AN8 .framer-1grsr4r { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; max-width: 860px; padding: 0px 40px 0px 40px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-k9AN8 .framer-1j217cc, .framer-k9AN8 .framer-1nes313, .framer-k9AN8 .framer-c3t3s6, .framer-k9AN8 .framer-ss6h3, .framer-k9AN8 .framer-vqmp66, .framer-k9AN8 .framer-1inay85 { --framer-text-wrap-override: balance; flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-k9AN8 .framer-1nvnd12 { display: grid; flex: none; gap: 24px; grid-auto-rows: min-content; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); height: min-content; justify-content: center; max-width: 1320px; padding: 0px 40px 120px 40px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-k9AN8 .framer-7szqs3 { --border-bottom-width: 1px; --border-color: var(--token-tBTd_V41W); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; align-self: start; background-color: var(--token-vrxGqrpBC); border-bottom-left-radius: 36px; border-bottom-right-radius: 36px; border-top-left-radius: 36px; border-top-right-radius: 36px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; justify-self: start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; will-change: var(--framer-will-change-effect-override, transform); }`,
        `.framer-k9AN8 .framer-msws4h { flex: none; height: 300px; position: relative; width: 100%; }`,
        `.framer-k9AN8 .framer-1fxagfa { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; padding: 26px 28px 30px 28px; position: relative; width: 100%; }`,
        `.framer-k9AN8 .framer-1usahth, .framer-k9AN8 .framer-1xwhnyb { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-k9AN8 .framer-z1rhpj { align-content: center; align-items: center; background-color: var(--token-BDtJxOWTr); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 170px 40px 170px 40px; position: relative; width: 100%; }`,
        `.framer-k9AN8 .framer-mmdnco { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: wrap; gap: 14px 16px; height: min-content; justify-content: center; max-width: 1080px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-k9AN8 .framer-17gqdjf, .framer-k9AN8 .framer-1ersi26, .framer-k9AN8 .framer-jlq7gr, .framer-k9AN8 .framer-1tb9sxx, .framer-k9AN8 .framer-12kuv0a, .framer-k9AN8 .framer-1xmwo7o, .framer-k9AN8 .framer-1sbslwe, .framer-k9AN8 .framer-1ssgylp, .framer-k9AN8 .framer-o3pydj, .framer-k9AN8 .framer-12vfa4e, .framer-k9AN8 .framer-juxg36, .framer-k9AN8 .framer-15nycpl { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-k9AN8 .framer-1fdb0d2, .framer-k9AN8 .framer-10m1zb9, .framer-k9AN8 .framer-l9dbwf { border-bottom-left-radius: 40px; border-bottom-right-radius: 40px; border-top-left-radius: 40px; border-top-right-radius: 40px; box-shadow: 0px 14px 30px 0px rgba(45,45,45, 0.18); flex: none; height: 74px; position: relative; width: 150px; }`,
        `.framer-k9AN8 .framer-94l67a { align-content: center; align-items: center; background-color: var(--token-if9zLOCiJ); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 80px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 150px 40px 170px 40px; position: relative; width: 100%; }`,
        `.framer-k9AN8 .framer-9ng05z { background: radial-gradient(50% 50% at 50% 100%, var(--token-FdqgGdYMV) 0%, rgba(0, 0, 0, 0) 100%); bottom: -200px; flex: none; height: 700px; left: 0px; opacity: 0.32; pointer-events: none; position: absolute; right: 0px; }`,
        `.framer-k9AN8 .framer-12xmc9j { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; max-width: 760px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-k9AN8 .framer-bu04op { --framer-text-wrap-override: balance; flex: none; height: auto; max-width: 520px; position: relative; width: 100%; }`,
        `.framer-k9AN8 .framer-1e06lky { display: grid; flex: none; gap: 64px 24px; grid-auto-rows: min-content; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); height: min-content; justify-content: center; max-width: 1100px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-k9AN8 .framer-1h70zuj, .framer-k9AN8 .framer-10h0o4q { align-content: center; align-items: center; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; justify-self: start; padding: 56px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-k9AN8 .framer-rfxuiv, .framer-k9AN8 .framer-bazn2g, .framer-k9AN8 .framer-v3gwwv { flex: none; height: 600px; overflow: visible; position: relative; width: 300px; }`,
        `.framer-k9AN8 .framer-1ife3dv { background: radial-gradient(50% 50% at 50% 50%, var(--token-FdqgGdYMV) 0%, rgba(0, 0, 0, 0) 70%); bottom: 40px; flex: none; left: -60px; opacity: 0.55; position: absolute; right: -60px; top: 80px; }`,
        `.framer-k9AN8 .framer-1a25rrb-container, .framer-k9AN8 .framer-1omrxzl-container, .framer-k9AN8 .framer-zc05bx-container { flex: none; height: 584px; left: 15px; position: absolute; top: 8px; width: 270px; }`,
        `.framer-k9AN8 .framer-11vhvyc, .framer-k9AN8 .framer-y352g2, .framer-k9AN8 .framer-47p6od { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; max-width: 300px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-k9AN8 .framer-11rlttk, .framer-k9AN8 .framer-zr2pcj, .framer-k9AN8 .framer-1jct64i { align-content: center; align-items: center; background-color: var(--token-OqkxDdhUp); border-bottom-left-radius: 20px; border-bottom-right-radius: 20px; border-top-left-radius: 20px; border-top-right-radius: 20px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 40px; justify-content: center; padding: 0px; position: relative; width: 40px; }`,
        `.framer-k9AN8 .framer-6p7y51 { align-content: center; align-items: center; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; justify-self: start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-k9AN8 .framer-1l730ro { background: radial-gradient(50% 50% at 50% 50%, var(--token-OfQ9EuUVv) 0%, rgba(0, 0, 0, 0) 70%); bottom: 40px; flex: none; left: -60px; opacity: 0.5; position: absolute; right: -60px; top: 80px; }`,
        `.framer-k9AN8 .framer-tyxw5s { background: radial-gradient(50% 50% at 50% 50%, var(--token-lTPfn7ciA) 0%, rgba(0, 0, 0, 0) 70%); bottom: 40px; flex: none; left: -60px; opacity: 0.5; position: absolute; right: -60px; top: 80px; }`,
        ...Me,
        ...ze,
        ...De,
        ...Ue,
        ...Je,
        ...Ae,
        `.framer-k9AN8[data-border="true"]::after, .framer-k9AN8 [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-k9AN8.framer-10gajef { width: 810px; } .framer-k9AN8 .framer-t3tt5b { padding: 170px 0px 0px 0px; } .framer-k9AN8 .framer-1grsr4r { padding: 0px 32px 0px 32px; } .framer-k9AN8 .framer-1nvnd12 { padding: 0px 32px 120px 32px; } .framer-k9AN8 .framer-z1rhpj { padding: 130px 32px 130px 32px; } .framer-k9AN8 .framer-1fdb0d2, .framer-k9AN8 .framer-10m1zb9, .framer-k9AN8 .framer-l9dbwf { height: 60px; width: 120px; } .framer-k9AN8 .framer-94l67a { padding: 120px 32px 140px 32px; } .framer-k9AN8 .framer-1e06lky { gap: 48px 16px; grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); } .framer-k9AN8 .framer-1h70zuj, .framer-k9AN8 .framer-10h0o4q { gap: 28px; padding: 0px; } .framer-k9AN8 .framer-rfxuiv, .framer-k9AN8 .framer-bazn2g, .framer-k9AN8 .framer-v3gwwv { height: 470px; width: 220px; } .framer-k9AN8 .framer-1a25rrb-container, .framer-k9AN8 .framer-1omrxzl-container, .framer-k9AN8 .framer-zc05bx-container { height: 433px; left: 10px; top: 6px; width: 200px; } .framer-k9AN8 .framer-6p7y51 { gap: 28px; }}`,
        `@media (max-width: 809.98px) { .framer-k9AN8.framer-10gajef { width: 390px; } .framer-k9AN8 .framer-t3tt5b { gap: 52px; padding: 150px 0px 0px 0px; } .framer-k9AN8 .framer-1grsr4r { padding: 0px 20px 0px 20px; } .framer-k9AN8 .framer-1nvnd12 { padding: 0px 20px 120px 20px; } .framer-k9AN8 .framer-z1rhpj { padding: 100px 20px 100px 20px; } .framer-k9AN8 .framer-mmdnco { gap: 8px 10px; } .framer-k9AN8 .framer-1fdb0d2, .framer-k9AN8 .framer-10m1zb9, .framer-k9AN8 .framer-l9dbwf { height: 44px; width: 84px; } .framer-k9AN8 .framer-94l67a { padding: 96px 20px 110px 20px; } .framer-k9AN8 .framer-1h70zuj, .framer-k9AN8 .framer-10h0o4q { padding: 0px; }}`,
      ]),
      ($ = Se(Dr, Or, `framer-k9AN8`)),
      ($.displayName = `Features`),
      ($.defaultProps = { height: 200, width: 1200 }),
      be(
        $,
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
          ...On,
          ...m(ke),
          ...m(Be),
          ...m(Ee),
          ...m(We),
          ...m(Ye),
          ...m(Oe),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = {
        load: (e, t) => {
          let n = t.locale,
            r = t.priority,
            i = _.get(Y(), n, r);
          return te([() => i.preload()], t);
        },
      }),
      (kr = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `Framerdqgf_0aY5`,
            slots: [],
            annotations: {
              framerAutoSizeImages: `true`,
              framerIntrinsicHeight: `200`,
              framerComponentViewportWidth: `true`,
              framerResponsiveScreen: `true`,
              framerLayoutTemplateFlowEffect: `true`,
              framerScrollSections: `false`,
              framerColorSyntax: `true`,
              framerContractVersion: `1`,
              framerIntrinsicWidth: `1200`,
              framerImmutableVariables: `true`,
              framerDisplayContentsDiv: `false`,
              framerAcceptsLayoutTemplate: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"mD9wk_C15":{"layout":["fixed","auto"]},"E5geItAQl":{"layout":["fixed","auto"]}}}`,
            },
          },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
Ar();
export { kr as __FramerMetadata__, $ as default, An as queryParamNames };
//# sourceMappingURL=y3wECgHgXSswWOy2lJ-PwEeuA6GyEE2CmCPsBcGPOGU.BYqKSnBy.mjs.map
