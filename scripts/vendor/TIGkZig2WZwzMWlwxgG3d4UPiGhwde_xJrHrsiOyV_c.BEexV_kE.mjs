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
  L as m,
  O as h,
  St as g,
  T as ne,
  U as _,
  X as v,
  _ as re,
  c as y,
  ct as ie,
  ft as ae,
  ht as oe,
  lt as se,
  mt as ce,
  n as le,
  o as b,
  ot as ue,
  p as de,
  pt as fe,
  r as pe,
  t as me,
  u as he,
  ut as ge,
  w as _e,
  x,
  y as ve,
  yt as ye,
} from "./framer.BhU-E8p6.mjs";
import { i as be, o as xe, t as Se, w as S } from "./motion.BFcSLcYo.mjs";
import {
  a as Ce,
  c as we,
  i as Te,
  l as Ee,
  o as De,
  r as Oe,
  s as ke,
  u as Ae,
} from "./toplevel-deps.BwIu7PEB.mjs";
import { i as je, n as Me, r as Ne, t as Pe } from "./shared-lib.DdtsyEpJ.mjs";
import { i as Fe, n as Ie, r as Le, t as Re } from "./JYiTR3eA8.DqBc6z4D.mjs";
import { i as ze, n as Be, r as Ve, t as He } from "./lFDovgCkZ.Fs9pMd-H.mjs";
import { n as Ue, r as We } from "./uMntOxyJF.B4SrpeDy.mjs";
function C(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  );
}
function Ge(e) {
  return typeof e == `function` ? e() : e;
}
function Ke(e, t) {
  return F[e] > F[t];
}
function w(e) {
  let t;
  for (let n of e) {
    let e = Ge(n);
    if (((t === void 0 || Ke(e, t)) && (t = e), t === `user-blocking`)) break;
  }
  return t;
}
function qe(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function T(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function E(e) {
  throw Error(`Unexpected value: ${e}`);
}
function D(e) {
  return typeof e == `string`;
}
function O(e) {
  return Number.isFinite(e);
}
function k(e) {
  return e === null;
}
function A(e) {
  if (k(e)) return 0;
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
function Je(e) {
  let t = e.readUint16(),
    n = [];
  for (let r = 0; r < t; r++) {
    let t = M.read(e);
    n.push(t);
  }
  return { type: `array`, value: n };
}
function Ye(e, t) {
  for (let n of (e.writeUint16(t.value.length), t.value)) M.write(e, n);
}
function Xe(e, t, n) {
  let r = e.value.length,
    i = t.value.length;
  if (r < i) return -1;
  if (r > i) return 1;
  for (let i = 0; i < r; i++) {
    let r = e.value[i],
      a = t.value[i],
      o = M.compare(r, a, n);
    if (o !== 0) return o;
  }
  return 0;
}
function Ze(e) {
  return { type: `boolean`, value: e.readUint8() !== 0 };
}
function Qe(e, t) {
  e.writeUint8(+!!t.value);
}
function $e(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function et(e) {
  return { type: `color`, value: e.readString() };
}
function tt(e, t) {
  e.writeString(t.value);
}
function nt(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function rt(e) {
  let t = e.readInt64();
  return { type: `date`, value: new Date(t).toISOString() };
}
function it(e, t) {
  let n = new Date(t.value).getTime();
  e.writeInt64(n);
}
function at(e, t) {
  let n = new Date(e.value),
    r = new Date(t.value);
  return n < r ? -1 : +(n > r);
}
function ot(e) {
  return { type: `enum`, value: e.readString() };
}
function st(e, t) {
  e.writeString(t.value);
}
function ct(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function lt(e) {
  return { type: `file`, value: e.readString() };
}
function ut(e, t) {
  e.writeString(t.value);
}
function dt(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function ft(e) {
  return { type: `link`, value: e.readJson() };
}
function pt(e, t) {
  e.writeJson(t.value);
}
function mt(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function ht(e) {
  return { type: `number`, value: e.readFloat64() };
}
function gt(e, t) {
  e.writeFloat64(t.value);
}
function _t(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function vt(e) {
  let t = e.readUint16(),
    n = {};
  for (let r = 0; r < t; r++) {
    let t = e.readString();
    n[t] = M.read(e);
  }
  return { type: `object`, value: n };
}
function yt(e, t) {
  let n = Object.entries(t.value);
  for (let [t, r] of (e.writeUint16(n.length), n)) (e.writeString(t), M.write(e, r));
}
function bt(e, t, n) {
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
      u = M.compare(c, l, n);
    if (u !== 0) return u;
  }
  return 0;
}
function xt(e) {
  return { type: `responsiveimage`, value: e.readJson() };
}
function St(e, t) {
  e.writeJson(t.value);
}
function Ct(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function wt(e) {
  let t = e.readInt8();
  if (t === 0) return { type: `richtext`, value: e.readUint32() };
  if (t === 1) return { type: `richtext`, value: e.readString() };
  throw Error(`Invalid rich text pointer`);
}
function Tt(e, t) {
  if (O(t.value)) (e.writeInt8(0), e.writeUint32(t.value));
  else if (D(t.value)) (e.writeInt8(1), e.writeString(t.value));
  else throw Error(`Invalid rich text pointer`);
}
function Et(e, t) {
  let n = e.value,
    r = t.value;
  if ((O(n) && O(r)) || (D(n) && D(r))) return n < r ? -1 : +(n > r);
  throw Error(`Invalid rich text pointer`);
}
function Dt(e) {
  return { type: `string`, value: e.readString() };
}
function Ot(e, t) {
  e.writeString(t.value);
}
function kt(e, t, n) {
  let r = e.value,
    i = t.value;
  return (
    n.type === 0 && ((r = e.value.toLowerCase()), (i = t.value.toLowerCase())),
    r < i ? -1 : +(r > i)
  );
}
function At(e) {
  return { type: `vectorsetitem`, value: e.readUint32() };
}
function jt(e, t) {
  e.writeUint32(t.value);
}
function Mt(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
async function Nt(e) {
  let t = Math.floor(qt * (Math.random() + 1) * 2 ** (e - 1));
  await new Promise((e) => {
    setTimeout(e, t);
  });
}
async function Pt(e, t) {
  let n = It(t),
    r = [],
    i = 0;
  for (let e of n) (r.push(`${e.from}-${e.to - 1}`), (i += e.to - e.from));
  let a = new URL(e),
    o = r.join(`,`);
  a.searchParams.set(`range`, o);
  let s = await U(a);
  if (s.status !== 200) throw Error(`Request failed: ${s.status} ${s.statusText}`);
  let c = await s.arrayBuffer(),
    l = new Uint8Array(c);
  if (l.length !== i) throw Error(`Request failed: Unexpected response length`);
  let u = new Yt(),
    d = 0;
  for (let e of n) {
    let t = e.to - e.from,
      n = d + t,
      r = l.subarray(d, n);
    (u.write(e.from, r), (d = n));
  }
  return t.map((e) => u.read(e.from, e.to - e.from));
}
function Ft(e, t) {
  let n = e.length + t.length,
    r = new Uint8Array(n);
  return (r.set(e, 0), r.set(t, e.length), r);
}
function It(e) {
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
function Lt(e) {
  let t = {},
    n = e.readUint16();
  for (let r = 0; r < n; r++) {
    let n = e.readString();
    t[n] = M.read(e);
  }
  return t;
}
function* Rt(e) {
  for (let t of e) yield* t.prioritySources;
}
var j, M, zt, N, Bt, P, Vt, Ht, Ut, Wt, Gt, Kt, F, I, L, R, z, B, V, H, qt, Jt, U, Yt, Xt, Zt;
function Qt() {
  return (Qt = e(() => {
    (_(),
      (zt = Object.create),
      (N = Object.defineProperty),
      (Bt = Object.getOwnPropertyDescriptor),
      (P = Object.getOwnPropertyNames),
      (Vt = Object.getPrototypeOf),
      (Ht = Object.prototype.hasOwnProperty),
      (Ut = (e, t) =>
        function () {
          try {
            return (t || (0, e[P(e)[0]])((t = { exports: {} }).exports, t), t.exports);
          } catch (e) {
            throw ((t = 0), e);
          }
        }),
      (Wt = (e, t, n, r) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (let i of P(t))
            Ht.call(e, i) ||
              i === n ||
              N(e, i, { get: () => t[i], enumerable: !(r = Bt(t, i)) || r.enumerable });
        return e;
      }),
      (Gt = (e, t, n) => (
        (n = e == null ? {} : zt(Vt(e))),
        Wt(!t && e && e.__esModule ? n : N(n, `default`, { value: e, enumerable: !0 }), e)
      )),
      (Kt = Gt(
        Ut({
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
      (F = { background: 0, "user-visible": 1, "user-blocking": 2 }),
      (I = {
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
      (L =
        ((j = class e {
          getOffset() {
            return this.offset;
          }
          ensureLength(e) {
            let t = this.bytes.length;
            if (!(this.offset + e <= t)) throw Error(`Reading out of bounds`);
          }
          readUint8() {
            let e = I.Uint8;
            this.ensureLength(e);
            let t = this.view.getUint8(this.offset);
            return ((this.offset += e), t);
          }
          readUint16() {
            let e = I.Uint16;
            this.ensureLength(e);
            let t = this.view.getUint16(this.offset);
            return ((this.offset += e), t);
          }
          readUint32() {
            let e = I.Uint32;
            this.ensureLength(e);
            let t = this.view.getUint32(this.offset);
            return ((this.offset += e), t);
          }
          readUint64() {
            let e = this.readBigUint64();
            return Number(e);
          }
          readBigUint64() {
            let e = I.BigUint64;
            this.ensureLength(e);
            let t = this.view.getBigUint64(this.offset);
            return ((this.offset += e), t);
          }
          readInt8() {
            let e = I.Int8;
            this.ensureLength(e);
            let t = this.view.getInt8(this.offset);
            return ((this.offset += e), t);
          }
          readInt16() {
            let e = I.Int16;
            this.ensureLength(e);
            let t = this.view.getInt16(this.offset);
            return ((this.offset += e), t);
          }
          readInt32() {
            let e = I.Int32;
            this.ensureLength(e);
            let t = this.view.getInt32(this.offset);
            return ((this.offset += e), t);
          }
          readInt64() {
            let e = this.readBigInt64();
            return Number(e);
          }
          readBigInt64() {
            let e = I.BigInt64;
            this.ensureLength(e);
            let t = this.view.getBigInt64(this.offset);
            return ((this.offset += e), t);
          }
          readFloat32() {
            let e = I.Float32;
            this.ensureLength(e);
            let t = this.view.getFloat32(this.offset);
            return ((this.offset += e), t);
          }
          readFloat64() {
            let e = I.Float64;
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
            (C(this, `bytes`, void 0),
              C(this, `offset`, 0),
              C(this, `view`, void 0),
              (this.bytes = e),
              (this.view = qe(this.bytes)));
          }
        }),
        C(j, `textDecoder`, new TextDecoder()),
        j)),
      (R = (e) => 2 ** e - 1),
      (z = (e) => -(2 ** (e - 1))),
      (B = (e) => 2 ** (e - 1) - 1),
      z(8),
      z(16),
      z(32),
      -(BigInt(2) ** BigInt(63)),
      R(8),
      R(16),
      R(32),
      BigInt(2) ** BigInt(64) - BigInt(1),
      B(8),
      B(16),
      B(32),
      BigInt(2) ** BigInt(63) - BigInt(1),
      (V = class e {
        static fromString(t) {
          let [n, r, i] = t.split(`/`).map(Number);
          return (
            T(O(n), `Invalid chunkId`),
            T(O(r), `Invalid offset`),
            T(O(i), `Invalid length`),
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
          (C(this, `chunkId`, void 0),
            C(this, `offset`, void 0),
            C(this, `length`, void 0),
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
              return Je(e);
            case 2:
              return Ze(e);
            case 3:
              return et(e);
            case 4:
              return rt(e);
            case 5:
              return ot(e);
            case 6:
              return lt(e);
            case 7:
              return ft(e);
            case 8:
              return ht(e);
            case 9:
              return vt(e);
            case 10:
              return xt(e);
            case 11:
              return wt(e);
            case 12:
              return Dt(e);
            case 13:
              return At(e);
            default:
              E(t);
          }
        }),
          (e.write = function (e, t) {
            let n = A(t);
            if ((e.writeUint8(n), !k(t)))
              switch (t.type) {
                case `array`:
                  return Ye(e, t);
                case `boolean`:
                  return Qe(e, t);
                case `color`:
                  return tt(e, t);
                case `date`:
                  return it(e, t);
                case `enum`:
                  return st(e, t);
                case `file`:
                  return ut(e, t);
                case `link`:
                  return pt(e, t);
                case `number`:
                  return gt(e, t);
                case `object`:
                  return yt(e, t);
                case `responsiveimage`:
                  return St(e, t);
                case `richtext`:
                  return Tt(e, t);
                case `vectorsetitem`:
                  return jt(e, t);
                case `string`:
                  return Ot(e, t);
                default:
                  E(t);
              }
          }),
          (e.compare = function (e, t, n) {
            let r = A(e),
              i = A(t);
            if (r < i) return -1;
            if (r > i) return 1;
            if (k(e) || k(t)) return 0;
            switch (e.type) {
              case `array`:
                return (T(t.type === `array`), Xe(e, t, n));
              case `boolean`:
                return (T(t.type === `boolean`), $e(e, t));
              case `color`:
                return (T(t.type === `color`), nt(e, t));
              case `date`:
                return (T(t.type === `date`), at(e, t));
              case `enum`:
                return (T(t.type === `enum`), ct(e, t));
              case `file`:
                return (T(t.type === `file`), dt(e, t));
              case `link`:
                return (T(t.type === `link`), mt(e, t));
              case `number`:
                return (T(t.type === `number`), _t(e, t));
              case `object`:
                return (T(t.type === `object`), bt(e, t, n));
              case `responsiveimage`:
                return (T(t.type === `responsiveimage`), Ct(e, t));
              case `richtext`:
                return (T(t.type === `richtext`), Et(e, t));
              case `vectorsetitem`:
                return (T(t.type === `vectorsetitem`), Mt(e, t));
              case `string`:
                return (T(t.type === `string`), kt(e, t, n));
              default:
                E(e);
            }
          }));
      })((M ||= {})),
      (H = 3),
      (qt = 250),
      (Jt = [408, 429, 500, 502, 503, 504]),
      (U = async (e, t) => {
        let n = 0;
        for (;;) {
          try {
            let r = await fetch(e, t);
            if (!Jt.includes(r.status) || ++n > H) return r;
          } catch (e) {
            if (t?.signal?.aborted || ++n > H) throw e;
          }
          await Nt(n);
        }
      }),
      (Yt = class {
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
                ((t = Ft(e.data.subarray(0, r), t)), (n = e.start));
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
                ((t = Ft(t, i)), (r = e.end));
              }
              break;
            }
          }
          let o = { start: n, end: r, data: t },
            s = a - i;
          this.chunks.splice(i, s, o);
        }
        constructor() {
          C(this, `chunks`, []);
        }
      }),
      (Xt = class {
        scanItems(e) {
          return (
            this.itemsPromise
              ? this.isScanning && e && this.scanPrioritySources.add(e)
              : ((this.isScanning = !0),
                e && this.scanPrioritySources.add(e),
                (this.itemsPromise = U(this.url)
                  .then(async (e) => {
                    if (!e.ok) throw Error(`Request failed: ${e.status} ${e.statusText}`);
                    let t = await e.arrayBuffer(),
                      n = new L(new Uint8Array(t)),
                      r = [],
                      i = n.readUint32();
                    for (let e = 0; e < i; e++) {
                      let e = w(this.scanPrioritySources),
                        t = e ? p({ batch: !0, priority: e }) : void 0;
                      t && (await t);
                      let i = n.getOffset(),
                        a = Lt(n),
                        o = n.getOffset() - i,
                        s = new V(this.id, i, o).toString(),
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
          (C(this, `id`, void 0),
            C(this, `url`, void 0),
            C(this, `itemsPromise`, void 0),
            C(this, `isScanning`, !1),
            C(this, `scanPrioritySources`, /* @__PURE__ */ new Set()),
            C(this, `itemPrioritySources`, /* @__PURE__ */ new Map()),
            C(
              this,
              `itemLoader`,
              new Kt.default(
                async (e) => {
                  let t = e.map(({ pointer: e }) => {
                      let t = V.fromString(e);
                      return { from: t.offset, to: t.offset + t.length };
                    }),
                    n = await Pt(this.url, t),
                    r = [];
                  for (let t = 0; t < n.length; t++) {
                    let i = w(Rt(e)),
                      a = i ? p({ batch: !0, priority: i }) : void 0;
                    a && (await a);
                    let o = n[t];
                    T(o, `Missing range bytes`);
                    let s = Lt(new L(o)),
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
      (Zt = class {
        async scanItems(e) {
          return (await Promise.all(this.chunks.map(async (t) => t.scanItems(e)))).flat();
        }
        resolveItems(e, t) {
          return Promise.all(
            e.map((e) => {
              let n = V.fromString(e),
                r = this.chunks[n.chunkId];
              return (T(r, `Missing chunk`), r.resolveItem(e, t));
            })
          );
        }
        compareItems(e, t) {
          let n = V.fromString(e.pointer),
            r = V.fromString(t.pointer);
          return n.compare(r);
        }
        compareValues(e, t, n) {
          return M.compare(e, t, n);
        }
        constructor(e) {
          (C(this, `options`, void 0),
            C(this, `id`, void 0),
            C(this, `schema`, void 0),
            C(this, `indexes`, void 0),
            C(this, `resolveRichText`, void 0),
            C(this, `resolveVectorSetItem`, void 0),
            C(this, `chunks`, void 0),
            (this.options = e),
            (this.chunks = this.options.chunks.map((e, t) => new Xt(t, e))),
            (this.schema = e.schema),
            (this.indexes = e.indexes),
            (this.resolveRichText = e.resolveRichText),
            (this.resolveVectorSetItem = e.resolveVectorSetItem),
            (this.id = e.id));
        }
      }));
  }))();
}
function $t(e) {
  return typeof e == `object` && !!e && !(/*#__PURE__*/ l(e)) && an in e;
}
function en(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function tn(e, t, n) {
  for (let [r, i] of Object.entries(t)) {
    let t = e[r];
    typeof i == `number` ? (e[r] = n(i, t)) : nn(t, i, n);
  }
}
function nn(e, t, n) {
  if (typeof t != `number`) {
    if (Array.isArray(t)) {
      if (!Array.isArray(e)) return;
      let [r] = t;
      for (let t = 0; t < e.length; t++) {
        let i = e[t];
        typeof r == `number` ? (e[t] = n(r, i)) : nn(i, r, n);
      }
      return;
    }
    typeof e != `object` || !e || Array.isArray(e) || tn(e, t, n);
  }
}
function rn(e) {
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
          return /*#__PURE__*/ o(de, e, ...i);
        }
        case 3: {
          let [, r, i, a] = n;
          tn(i, a, (n, r) => {
            if (n === 1) return r && t(r);
            if (typeof r != `string`) return r;
            let i = e[r];
            return i ? ($t(i) && i.preload(), i) : r;
          });
          let o = e[r];
          return (
            en(o, `Module not found`),
            $t(o) && o.preload(),
            /*#__PURE__*/ u(pe, {
              componentIdentifier: r,
              children: (e) => /*#__PURE__*/ u(me, { component: o, props: { ...e, ...i } }),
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
var W, G, an, on, sn;
function cn() {
  return (cn = e(() => {
    (ee(),
      _(),
      f(),
      (an = `preload`),
      (on =
        (((W = on || {})[(W.Fragment = 1)] = `Fragment`),
        (W[(W.Link = 2)] = `Link`),
        (W[(W.Module = 3)] = `Module`),
        (W[(W.Tag = 4)] = `Tag`),
        (W[(W.Text = 5)] = `Text`),
        W)),
      (sn =
        (((G = sn || {})[(G.RichText = 1)] = `RichText`),
        (G[(G.VectorSetItem = 2)] = `VectorSetItem`),
        G)));
  }))();
}
var ln, un, dn, fn, K;
function pn() {
  return (pn = e(() => {
    (_(),
      Qt(),
      cn(),
      (ln = {
        createdAt: { isNullable: !0, type: b.Date },
        FDgxGkMmf: { isNullable: !0, type: b.String },
        id: { isNullable: !1, type: b.String },
        J8nhBO259: { isNullable: !0, type: b.ResponsiveImage },
        KwrG7jgrZ: { isNullable: !0, type: b.Date },
        nextItemId: { isNullable: !0, type: b.String },
        oNCMnnamw: { isNullable: !0, type: b.String },
        previousItemId: { isNullable: !0, type: b.String },
        updatedAt: { isNullable: !0, type: b.Date },
        wecEXG45d: { isNullable: !0, type: b.String },
        wNpHDUbaL: { isNullable: !0, type: b.String },
      }),
      (un = []),
      (dn = (e) => {
        let t = un[e];
        if (t) return t().then((e) => e.default);
      }),
      (fn = rn({})),
      new ve(),
      (K = {
        collectionByLocaleId: {
          default: new Zt({
            chunks: [
              new URL(
                `./fZEJUossN-chunk-default-0.framercms`,
                `https://framerusercontent.com/modules/0Q9TecxVEe2zQCkIrWDX/ccK7tCs6thJlHz6G2BS6/fZEJUossN.js`
              ).href.replace(`/modules/`, `/cms/`),
            ],
            id: `448abeff-602d-450e-86cb-5970b03f5eb3default`,
            indexes: [],
            resolveRichText: fn,
            resolveVectorSetItem: dn,
            schema: ln,
          }),
        },
        displayName: `GitHub`,
        id: `448abeff-602d-450e-86cb-5970b03f5eb3`,
      }),
      ne(K, {
        wecEXG45d: { defaultValue: ``, title: `Title`, type: b.String },
        oNCMnnamw: { preventLocalization: !1, title: `Slug`, type: b.String },
        FDgxGkMmf: { defaultValue: ``, title: `Version`, type: b.String },
        KwrG7jgrZ: { title: `Date`, type: b.Date },
        J8nhBO259: { title: `Image`, type: b.ResponsiveImage },
        wNpHDUbaL: { defaultValue: ``, displayTextArea: !0, title: `Notes`, type: b.String },
        createdAt: { title: `Created`, type: b.Date },
        updatedAt: { title: `Updated`, type: b.Date },
        previousItemId: {
          dataIdentifier: `local-module:collection/fZEJUossN:default`,
          title: `Previous`,
          type: b.CollectionReference,
        },
        nextItemId: {
          dataIdentifier: `local-module:collection/fZEJUossN:default`,
          title: `Next`,
          type: b.CollectionReference,
        },
      }));
  }))();
}
var q,
  mn,
  hn,
  gn,
  _n,
  vn,
  yn,
  J,
  Y,
  bn,
  X,
  xn,
  Sn,
  Cn,
  wn,
  Tn,
  En,
  Dn,
  Z,
  On,
  Q,
  kn,
  An,
  jn,
  Mn,
  $,
  Nn;
function Pn() {
  return (Pn = e(() => {
    (ee(),
      _(),
      Se(),
      f(),
      pn(),
      Ae(),
      Fe(),
      ze(),
      je(),
      De(),
      Ue(),
      (q = g(x)),
      (mn = g(S.div)),
      (hn = {
        Ljih5iVL4: `(min-width: 810px) and (max-width: 1199.98px)`,
        t3oI3qdEO: `(min-width: 1200px)`,
        Y_WVqeQE5: `(max-width: 809.98px)`,
      }),
      (gn = []),
      (_n = `framer-VTHyA`),
      (vn = {
        Ljih5iVL4: `framer-v-1m9cfh3`,
        t3oI3qdEO: `framer-v-bnrsdm`,
        Y_WVqeQE5: `framer-v-1owzzwv`,
      }),
      (yn = (e, t, n) => (e && t ? `position` : n)),
      (J = {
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
      (Y = { delay: 0, duration: 1.1, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (bn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Y,
        x: 0,
        y: 48,
      }),
      (X = { delay: 0.1, duration: 1.1, ease: [0.22, 1, 0.36, 1], type: `tween` }),
      (xn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: X,
        x: 0,
        y: 48,
      }),
      (Sn = {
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
      (Cn = {
        opacity: 0,
        rotate: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        skewX: 0,
        skewY: 0,
        transition: Y,
        x: 0,
        y: 60,
      }),
      (wn = (e) =>
        typeof e == `object` && e && typeof e.src == `string`
          ? e
          : typeof e == `string`
            ? { src: e }
            : void 0),
      (Tn = (e, t, n) => {
        if (typeof e != `string`) return ``;
        let r = new Date(e);
        if (isNaN(r.getTime())) return ``;
        let i = `en-US`;
        try {
          return r.toLocaleString(n || i, t);
        } catch {
          return r.toLocaleString(i, t);
        }
      }),
      (En = { dateStyle: `long`, timeZone: `UTC` }),
      (Dn = (e, t) => Tn(e, En, t)),
      (Z = () => ({
        from: { alias: `hjaNuSBdO`, data: K, type: `Collection` },
        limit: { type: `LiteralValue`, value: 5001 },
        orderBy: [
          { collection: `hjaNuSBdO`, direction: `desc`, name: `KwrG7jgrZ`, type: `Identifier` },
        ],
        select: [
          { collection: `hjaNuSBdO`, name: `J8nhBO259`, type: `Identifier` },
          { collection: `hjaNuSBdO`, name: `FDgxGkMmf`, type: `Identifier` },
          { collection: `hjaNuSBdO`, name: `KwrG7jgrZ`, type: `Identifier` },
          { collection: `hjaNuSBdO`, name: `wecEXG45d`, type: `Identifier` },
          { collection: `hjaNuSBdO`, name: `wNpHDUbaL`, type: `Identifier` },
          { collection: `hjaNuSBdO`, name: `oNCMnnamw`, type: `Identifier` },
          { collection: `hjaNuSBdO`, name: `id`, type: `Identifier` },
        ],
      })),
      (On = ({ query: e, pageSize: t, children: n }) => n(oe(e))),
      (Q = { Desktop: `t3oI3qdEO`, Phone: `Y_WVqeQE5`, Tablet: `Ljih5iVL4` }),
      (kn = ({ value: e }) =>
        ge()
          ? null
          : /*#__PURE__*/ u(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (An = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Q[r.variant] ?? r.variant ?? `t3oI3qdEO`,
      })),
      (jn = /*#__PURE__*/ d(function (e, o) {
        let l = i(null),
          d = o ?? l;
        n();
        let { activeLocale: ee, contentLocale: f, setLocale: te } = fe();
        ue();
        let { style: p, className: m, layoutId: g, variant: ne, ..._ } = An(e),
          v = s(() => We({}, f), [f]);
        ce(v);
        let [oe, b] = se(ne, hn, !1),
          de = h(_n, Oe, Pe, ke, He, Re),
          pe = t(y)?.isLayoutTemplate,
          me = !!t(xe)?.transition?.layout,
          ge = yn(pe, me),
          _e = ae();
        return (
          ie({}),
          /*#__PURE__*/ u(y.Provider, {
            value: {
              activeVariantId: oe,
              humanReadableVariantMap: Q,
              primaryVariantId: `t3oI3qdEO`,
              variantClassNames: vn,
            },
            children: /*#__PURE__*/ c(be, {
              id: g ?? `uMntOxyJF`,
              children: [
                /*#__PURE__*/ u(kn, { value: `html body { background: var(--token-hrvWDxbJ4); }` }),
                /*#__PURE__*/ u(S.div, {
                  ..._,
                  className: h(de, `framer-bnrsdm`, m),
                  ref: d,
                  style: { ...p },
                  children: /*#__PURE__*/ c(S.main, {
                    className: `framer-phtuey`,
                    "data-framer-name": `Main`,
                    layout: ge,
                    children: [
                      /*#__PURE__*/ c(`div`, {
                        className: `framer-27p7m6`,
                        "data-framer-name": `Heading`,
                        children: [
                          /*#__PURE__*/ u(q, {
                            __framer__animate: { transition: Y },
                            __framer__animateOnce: !0,
                            __framer__enter: J,
                            __framer__exit: bn,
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
                                  children: `Fresh scoops.`,
                                }),
                              }),
                            }),
                            className: `framer-yb3hin`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ u(q, {
                            __framer__animate: { transition: X },
                            __framer__animateOnce: !0,
                            __framer__enter: J,
                            __framer__exit: xn,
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
                                  children: `Everything new in BeatWave, newest first.`,
                                }),
                              }),
                            }),
                            className: `framer-k09ff5`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                        ],
                      }),
                      /*#__PURE__*/ u(`div`, {
                        className: `framer-1ycelx5`,
                        "data-framer-name": `Releases`,
                        children: /*#__PURE__*/ u(le, {
                          children: /*#__PURE__*/ u(On, {
                            query: Z(),
                            children: (e, t, n) =>
                              /*#__PURE__*/ u(a, {
                                children: e?.map(
                                  (
                                    {
                                      FDgxGkMmf: e,
                                      id: t,
                                      J8nhBO259: n,
                                      KwrG7jgrZ: i,
                                      oNCMnnamw: a,
                                      wecEXG45d: o,
                                      wNpHDUbaL: s,
                                    },
                                    l
                                  ) => {
                                    ((e ??= ``), (o ??= ``), (s ??= ``), (a ??= ``));
                                    let d = Dn(i, _e);
                                    return /*#__PURE__*/ u(
                                      be,
                                      {
                                        id: `hjaNuSBdO-${t}`,
                                        children: /*#__PURE__*/ u(re.Provider, {
                                          value: { oNCMnnamw: a },
                                          children: /*#__PURE__*/ c(mn, {
                                            __framer__animate: { transition: Y },
                                            __framer__animateOnce: !0,
                                            __framer__enter: Sn,
                                            __framer__exit: Cn,
                                            __framer__styleAppearEffectEnabled: !0,
                                            __framer__threshold: 0,
                                            __perspectiveFX: !1,
                                            __targetOpacity: 1,
                                            className: `framer-252erh`,
                                            "data-border": !0,
                                            "data-framer-name": `Release`,
                                            children: [
                                              /*#__PURE__*/ u(he, {
                                                background: {
                                                  alt: ``,
                                                  fit: `fill`,
                                                  sizes: `220px`,
                                                  ...wn(n),
                                                },
                                                className: `framer-a919pl`,
                                                "data-border": !0,
                                                "data-framer-name": `Image`,
                                              }),
                                              /*#__PURE__*/ c(`div`, {
                                                className: `framer-jzxnri`,
                                                "data-framer-name": `Text`,
                                                children: [
                                                  /*#__PURE__*/ c(`div`, {
                                                    className: `framer-1nbvmve`,
                                                    "data-framer-name": `Meta`,
                                                    children: [
                                                      /*#__PURE__*/ u(`div`, {
                                                        className: `framer-u56gjx`,
                                                        "data-framer-name": `Version`,
                                                        children: /*#__PURE__*/ u(x, {
                                                          __fromCanvasComponent: !0,
                                                          children: /*#__PURE__*/ u(r, {
                                                            children: /*#__PURE__*/ u(`p`, {
                                                              className: `framer-styles-preset-1xxra60`,
                                                              "data-styles-preset": `hzKy6d7xu`,
                                                              dir: `auto`,
                                                              style: {
                                                                "--framer-text-color": `var(--token-nxnU_Afz2)`,
                                                              },
                                                              children: /*#__PURE__*/ u(`span`, {
                                                                style: {
                                                                  "--framer-text-color": `var(--token-nxnU_Afz2)`,
                                                                },
                                                                children: `Version`,
                                                              }),
                                                            }),
                                                          }),
                                                          className: `framer-1fh6wty`,
                                                          fonts: [`Inter`],
                                                          text: e,
                                                          verticalAlignment: `top`,
                                                          withExternalLayout: !0,
                                                        }),
                                                      }),
                                                      /*#__PURE__*/ u(x, {
                                                        __fromCanvasComponent: !0,
                                                        children: /*#__PURE__*/ u(r, {
                                                          children: /*#__PURE__*/ u(`p`, {
                                                            className: `framer-styles-preset-1xxra60`,
                                                            "data-styles-preset": `hzKy6d7xu`,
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
                                                        className: `framer-1pb8n4q`,
                                                        fonts: [`Inter`],
                                                        text: /*#__PURE__*/ u(`time`, {
                                                          dateTime: i,
                                                          children: d,
                                                        }),
                                                        verticalAlignment: `top`,
                                                        withExternalLayout: !0,
                                                      }),
                                                    ],
                                                  }),
                                                  /*#__PURE__*/ u(x, {
                                                    __fromCanvasComponent: !0,
                                                    children: /*#__PURE__*/ u(r, {
                                                      children: /*#__PURE__*/ u(`h2`, {
                                                        className: `framer-styles-preset-v61cyk`,
                                                        "data-styles-preset": `lFDovgCkZ`,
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
                                                    className: `framer-122u74j`,
                                                    fonts: [`Inter`],
                                                    text: o,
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
                                                          children: `Notes`,
                                                        }),
                                                      }),
                                                    }),
                                                    className: `framer-h2sh73`,
                                                    fonts: [`Inter`],
                                                    text: s,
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
                                    );
                                  }
                                ),
                              }),
                          }),
                        }),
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
      (Mn = [
        `.framer-VTHyA.framer-f8bl8s, .framer-VTHyA .framer-f8bl8s { display: block; }`,
        `.framer-VTHyA.framer-bnrsdm { align-content: center; align-items: center; background-color: var(--token-hrvWDxbJ4); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 1200px; }`,
        `.framer-VTHyA .framer-phtuey { align-content: center; align-items: center; background-color: var(--token-if9zLOCiJ); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 80px; height: min-content; justify-content: flex-start; padding: 190px 40px 170px 40px; position: relative; width: 100%; z-index: 1; }`,
        `.framer-VTHyA .framer-27p7m6 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; max-width: 820px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-VTHyA .framer-yb3hin, .framer-VTHyA .framer-k09ff5, .framer-VTHyA .framer-122u74j, .framer-VTHyA .framer-h2sh73 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-VTHyA .framer-1ycelx5 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 22px; height: min-content; justify-content: flex-start; max-width: 980px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-VTHyA .framer-252erh { --border-bottom-width: 1px; --border-color: var(--token-tBTd_V41W); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: var(--token-vrxGqrpBC); border-bottom-left-radius: 40px; border-bottom-right-radius: 40px; border-top-left-radius: 40px; border-top-right-radius: 40px; display: flex; flex: none; flex-direction: row; flex-wrap: wrap; gap: 34px; height: min-content; justify-content: flex-start; padding: 18px 34px 18px 18px; position: relative; width: 100%; }`,
        `.framer-VTHyA .framer-a919pl { --border-bottom-width: 1px; --border-color: rgba(255, 255, 255, 0.2); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; border-bottom-left-radius: 30px; border-bottom-right-radius: 30px; border-top-left-radius: 30px; border-top-right-radius: 30px; flex: none; height: 220px; position: relative; width: 220px; }`,
        `.framer-VTHyA .framer-jzxnri { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 14px; height: min-content; justify-content: flex-start; min-width: 260px; padding: 0px; position: relative; width: 1px; }`,
        `.framer-VTHyA .framer-1nbvmve { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-VTHyA .framer-u56gjx { align-content: flex-start; align-items: flex-start; background-color: var(--token-OqkxDdhUp); border-bottom-left-radius: 999px; border-bottom-right-radius: 999px; border-top-left-radius: 999px; border-top-right-radius: 999px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 6px 12px 6px 12px; position: relative; width: min-content; }`,
        `.framer-VTHyA .framer-1fh6wty, .framer-VTHyA .framer-1pb8n4q { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        ...Te,
        ...Me,
        ...we,
        ...Be,
        ...Ie,
        `.framer-VTHyA[data-border="true"]::after, .framer-VTHyA [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1199.98px) { .framer-VTHyA.framer-bnrsdm { width: 810px; } .framer-VTHyA .framer-phtuey { padding: 170px 32px 150px 32px; }}`,
        `@media (max-width: 809.98px) { .framer-VTHyA.framer-bnrsdm { width: 390px; } .framer-VTHyA .framer-phtuey { gap: 52px; padding: 150px 20px 130px 20px; }}`,
      ]),
      ($ = ye(jn, Mn, `framer-VTHyA`)),
      ($.displayName = `GitHub`),
      ($.defaultProps = { height: 200, width: 1200 }),
      _e(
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
            ],
          },
          ...m(Ce),
          ...m(Ne),
          ...m(Ee),
          ...m(Ve),
          ...m(Le),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = {
        load: (e, t) => {
          let n = t.locale,
            r = t.priority,
            i = v.get(Z(), n, r);
          return te([() => i.preload()], t);
        },
      }),
      (Nn = {
        exports: {
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FrameruMntOxyJF`,
            slots: [],
            annotations: {
              framerAcceptsLayoutTemplate: `true`,
              framerAutoSizeImages: `true`,
              framerColorSyntax: `true`,
              framerComponentViewportWidth: `true`,
              framerContractVersion: `1`,
              framerScrollSections: `false`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"Ljih5iVL4":{"layout":["fixed","auto"]},"Y_WVqeQE5":{"layout":["fixed","auto"]}}}`,
              framerDisplayContentsDiv: `false`,
              framerIntrinsicWidth: `1200`,
              framerLayoutTemplateFlowEffect: `true`,
              framerImmutableVariables: `true`,
              framerIntrinsicHeight: `200`,
              framerResponsiveScreen: `true`,
            },
          },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
Pn();
export { Nn as __FramerMetadata__, $ as default, gn as queryParamNames };
//# sourceMappingURL=TIGkZig2WZwzMWlwxgG3d4UPiGhwde_xJrHrsiOyV_c.BEexV_kE.mjs.map
