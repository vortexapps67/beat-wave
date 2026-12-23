import { t as e } from "./rolldown-runtime.CsN_8e7u.mjs";
import { P as t, d as n, m as r, o as i, s as a, w as o } from "./react.ClY5B17n.mjs";
import {
  Et as s,
  T as c,
  U as l,
  o as u,
  p as d,
  r as ee,
  t as te,
  y as ne,
} from "./framer.BhU-E8p6.mjs";
import { w as re } from "./motion.BFcSLcYo.mjs";
function f(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 })
      : (e[t] = n),
    e
  );
}
function p(e) {
  return typeof e == `function` ? e() : e;
}
function ie(e, t) {
  return N[e] > N[t];
}
function m(e) {
  let t;
  for (let n of e) {
    let e = p(n);
    if (((t === void 0 || ie(e, t)) && (t = e), t === `user-blocking`)) break;
  }
  return t;
}
function h(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function g(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function _(e) {
  throw Error(`Unexpected value: ${e}`);
}
function v(e, t, n, r) {
  (g(e >= t, e, `outside lower bound for`, r), g(e <= n, e, `outside upper bound for`, r));
}
function y(e) {
  return typeof e == `string`;
}
function b(e) {
  return Number.isFinite(e);
}
function x(e) {
  return e === null;
}
function S(e) {
  if (x(e)) return 0;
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
      _(e);
  }
}
function ae(e) {
  let t = e.readUint16(),
    n = [];
  for (let r = 0; r < t; r++) {
    let t = D.read(e);
    n.push(t);
  }
  return { type: `array`, value: n };
}
function oe(e, t) {
  for (let n of (e.writeUint16(t.value.length), t.value)) D.write(e, n);
}
function se(e, t, n) {
  let r = e.value.length,
    i = t.value.length;
  if (r < i) return -1;
  if (r > i) return 1;
  for (let i = 0; i < r; i++) {
    let r = e.value[i],
      a = t.value[i],
      o = D.compare(r, a, n);
    if (o !== 0) return o;
  }
  return 0;
}
function ce(e) {
  return { type: `boolean`, value: e.readUint8() !== 0 };
}
function le(e, t) {
  e.writeUint8(+!!t.value);
}
function ue(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function de(e) {
  return { type: `color`, value: e.readString() };
}
function fe(e, t) {
  e.writeString(t.value);
}
function pe(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function me(e) {
  let t = e.readInt64();
  return { type: `date`, value: new Date(t).toISOString() };
}
function he(e, t) {
  let n = new Date(t.value).getTime();
  e.writeInt64(n);
}
function ge(e, t) {
  let n = new Date(e.value),
    r = new Date(t.value);
  return n < r ? -1 : +(n > r);
}
function _e(e) {
  return { type: `enum`, value: e.readString() };
}
function ve(e, t) {
  e.writeString(t.value);
}
function ye(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function be(e) {
  return { type: `file`, value: e.readString() };
}
function xe(e, t) {
  e.writeString(t.value);
}
function Se(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Ce(e) {
  return { type: `link`, value: e.readJson() };
}
function we(e, t) {
  e.writeJson(t.value);
}
function Te(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function Ee(e) {
  return { type: `number`, value: e.readFloat64() };
}
function De(e, t) {
  e.writeFloat64(t.value);
}
function Oe(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function ke(e) {
  let t = e.readUint16(),
    n = {};
  for (let r = 0; r < t; r++) {
    let t = e.readString();
    n[t] = D.read(e);
  }
  return { type: `object`, value: n };
}
function Ae(e, t) {
  let n = Object.entries(t.value);
  for (let [t, r] of (e.writeUint16(n.length), n)) (e.writeString(t), D.write(e, r));
}
function je(e, t, n) {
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
      u = D.compare(c, l, n);
    if (u !== 0) return u;
  }
  return 0;
}
function Me(e) {
  return { type: `responsiveimage`, value: e.readJson() };
}
function Ne(e, t) {
  e.writeJson(t.value);
}
function Pe(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function Fe(e) {
  let t = e.readInt8();
  if (t === 0) return { type: `richtext`, value: e.readUint32() };
  if (t === 1) return { type: `richtext`, value: e.readString() };
  throw Error(`Invalid rich text pointer`);
}
function Ie(e, t) {
  if (b(t.value)) (e.writeInt8(0), e.writeUint32(t.value));
  else if (y(t.value)) (e.writeInt8(1), e.writeString(t.value));
  else throw Error(`Invalid rich text pointer`);
}
function Le(e, t) {
  let n = e.value,
    r = t.value;
  if ((b(n) && b(r)) || (y(n) && y(r))) return n < r ? -1 : +(n > r);
  throw Error(`Invalid rich text pointer`);
}
function Re(e) {
  return { type: `string`, value: e.readString() };
}
function ze(e, t) {
  e.writeString(t.value);
}
function Be(e, t, n) {
  let r = e.value,
    i = t.value;
  return (
    n.type === 0 && ((r = e.value.toLowerCase()), (i = t.value.toLowerCase())),
    r < i ? -1 : +(r > i)
  );
}
function Ve(e) {
  return { type: `vectorsetitem`, value: e.readUint32() };
}
function He(e, t) {
  e.writeUint32(t.value);
}
function Ue(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
async function We(e) {
  let t = Math.floor(nt * (Math.random() + 1) * 2 ** (e - 1));
  await new Promise((e) => {
    setTimeout(e, t);
  });
}
async function C(e, t) {
  let n = Ge(t),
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
  let u = new it(),
    d = 0;
  for (let e of n) {
    let t = e.to - e.from,
      n = d + t,
      r = l.subarray(d, n);
    (u.write(e.from, r), (d = n));
  }
  return t.map((e) => u.read(e.from, e.to - e.from));
}
function w(e, t) {
  let n = e.length + t.length,
    r = new Uint8Array(n);
  return (r.set(e, 0), r.set(t, e.length), r);
}
function Ge(e) {
  g(e.length > 0, `Must have at least one range`);
  let t = [...e].sort((e, t) => e.from - t.from),
    n = [];
  for (let e of t) {
    let t = n.length - 1,
      r = n[t];
    r && e.from <= r.to ? (n[t] = { from: r.from, to: Math.max(r.to, e.to) }) : n.push(e);
  }
  return n;
}
function T(e) {
  let t = {},
    n = e.readUint16();
  for (let r = 0; r < n; r++) {
    let n = e.readString();
    t[n] = D.read(e);
  }
  return t;
}
function* Ke(e) {
  for (let t of e) yield* t.prioritySources;
}
var E,
  D,
  O,
  k,
  A,
  j,
  M,
  qe,
  Je,
  Ye,
  Xe,
  Ze,
  N,
  P,
  F,
  Qe,
  $e,
  I,
  L,
  R,
  z,
  B,
  et,
  V,
  tt,
  H,
  nt,
  rt,
  U,
  it,
  W,
  at,
  ot;
function st() {
  return (st = e(() => {
    (l(),
      (O = Object.create),
      (k = Object.defineProperty),
      (A = Object.getOwnPropertyDescriptor),
      (j = Object.getOwnPropertyNames),
      (M = Object.getPrototypeOf),
      (qe = Object.prototype.hasOwnProperty),
      (Je = (e, t) =>
        function () {
          try {
            return (t || (0, e[j(e)[0]])((t = { exports: {} }).exports, t), t.exports);
          } catch (e) {
            throw ((t = 0), e);
          }
        }),
      (Ye = (e, t, n, r) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (let i of j(t))
            qe.call(e, i) ||
              i === n ||
              k(e, i, { get: () => t[i], enumerable: !(r = A(t, i)) || r.enumerable });
        return e;
      }),
      (Xe = (e, t, n) => (
        (n = e == null ? {} : O(M(e))),
        Ye(!t && e && e.__esModule ? n : k(n, `default`, { value: e, enumerable: !0 }), e)
      )),
      (Ze = Xe(
        Je({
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
      (N = { background: 0, "user-visible": 1, "user-blocking": 2 }),
      (P = {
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
      (F =
        ((E = class e {
          getOffset() {
            return this.offset;
          }
          ensureLength(e) {
            let t = this.bytes.length;
            if (!(this.offset + e <= t)) throw Error(`Reading out of bounds`);
          }
          readUint8() {
            let e = P.Uint8;
            this.ensureLength(e);
            let t = this.view.getUint8(this.offset);
            return ((this.offset += e), t);
          }
          readUint16() {
            let e = P.Uint16;
            this.ensureLength(e);
            let t = this.view.getUint16(this.offset);
            return ((this.offset += e), t);
          }
          readUint32() {
            let e = P.Uint32;
            this.ensureLength(e);
            let t = this.view.getUint32(this.offset);
            return ((this.offset += e), t);
          }
          readUint64() {
            let e = this.readBigUint64();
            return Number(e);
          }
          readBigUint64() {
            let e = P.BigUint64;
            this.ensureLength(e);
            let t = this.view.getBigUint64(this.offset);
            return ((this.offset += e), t);
          }
          readInt8() {
            let e = P.Int8;
            this.ensureLength(e);
            let t = this.view.getInt8(this.offset);
            return ((this.offset += e), t);
          }
          readInt16() {
            let e = P.Int16;
            this.ensureLength(e);
            let t = this.view.getInt16(this.offset);
            return ((this.offset += e), t);
          }
          readInt32() {
            let e = P.Int32;
            this.ensureLength(e);
            let t = this.view.getInt32(this.offset);
            return ((this.offset += e), t);
          }
          readInt64() {
            let e = this.readBigInt64();
            return Number(e);
          }
          readBigInt64() {
            let e = P.BigInt64;
            this.ensureLength(e);
            let t = this.view.getBigInt64(this.offset);
            return ((this.offset += e), t);
          }
          readFloat32() {
            let e = P.Float32;
            this.ensureLength(e);
            let t = this.view.getFloat32(this.offset);
            return ((this.offset += e), t);
          }
          readFloat64() {
            let e = P.Float64;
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
            (f(this, `bytes`, void 0),
              f(this, `offset`, 0),
              f(this, `view`, void 0),
              (this.bytes = e),
              (this.view = h(this.bytes)));
          }
        }),
        f(E, `textDecoder`, new TextDecoder()),
        E)),
      (Qe = 1024),
      ($e = 1.5),
      (I = (e) => 2 ** e - 1),
      (L = (e) => -(2 ** (e - 1))),
      (R = (e) => 2 ** (e - 1) - 1),
      (z = {
        Uint8: 0,
        Uint16: 0,
        Uint32: 0,
        Uint64: 0,
        BigUint64: 0,
        Int8: L(8),
        Int16: L(16),
        Int32: L(32),
        Int64: -(2 ** 53 - 1),
        BigInt64: -(BigInt(2) ** BigInt(63)),
      }),
      (B = {
        Uint8: I(8),
        Uint16: I(16),
        Uint32: I(32),
        Uint64: 2 ** 53 - 1,
        BigUint64: BigInt(2) ** BigInt(64) - BigInt(1),
        Int8: R(8),
        Int16: R(16),
        Int32: R(32),
        Int64: 2 ** 53 - 1,
        BigInt64: BigInt(2) ** BigInt(63) - BigInt(1),
      }),
      (et = class {
        getOffset() {
          return this.offset;
        }
        slice(e = 0, t = this.offset) {
          return this.bytes.slice(e, t);
        }
        subarray(e = 0, t = this.offset) {
          return this.bytes.subarray(e, t);
        }
        ensureLength(e) {
          let t = this.bytes.length;
          if (this.offset + e <= t) return;
          let n = new Uint8Array(Math.ceil(t * $e) + e);
          (n.set(this.bytes), (this.bytes = n), (this.view = h(n)));
        }
        writeUint8(e) {
          v(e, z.Uint8, B.Uint8, `Uint8`);
          let t = P.Uint8;
          (this.ensureLength(t), this.view.setUint8(this.offset, e), (this.offset += t));
        }
        writeUint16(e) {
          v(e, z.Uint16, B.Uint16, `Uint16`);
          let t = P.Uint16;
          (this.ensureLength(t), this.view.setUint16(this.offset, e), (this.offset += t));
        }
        writeUint32(e) {
          v(e, z.Uint32, B.Uint32, `Uint32`);
          let t = P.Uint32;
          (this.ensureLength(t), this.view.setUint32(this.offset, e), (this.offset += t));
        }
        writeUint64(e) {
          v(e, z.Uint64, B.Uint64, `Uint64`);
          let t = BigInt(e);
          this.writeBigUint64(t);
        }
        writeBigUint64(e) {
          v(e, z.BigUint64, B.BigUint64, `BigUint64`);
          let t = P.BigUint64;
          (this.ensureLength(t), this.view.setBigUint64(this.offset, e), (this.offset += t));
        }
        writeInt8(e) {
          v(e, z.Int8, B.Int8, `Int8`);
          let t = P.Int8;
          (this.ensureLength(t), this.view.setInt8(this.offset, e), (this.offset += t));
        }
        writeInt16(e) {
          v(e, z.Int16, B.Int16, `Int16`);
          let t = P.Int16;
          (this.ensureLength(t), this.view.setInt16(this.offset, e), (this.offset += t));
        }
        writeInt32(e) {
          v(e, z.Int32, B.Int32, `Int32`);
          let t = P.Int32;
          (this.ensureLength(t), this.view.setInt32(this.offset, e), (this.offset += t));
        }
        writeInt64(e) {
          v(e, z.Int64, B.Int64, `Int64`);
          let t = BigInt(e);
          this.writeBigInt64(t);
        }
        writeBigInt64(e) {
          v(e, z.BigInt64, B.BigInt64, `BigInt64`);
          let t = P.BigInt64;
          (this.ensureLength(t), this.view.setBigInt64(this.offset, e), (this.offset += t));
        }
        writeFloat32(e) {
          let t = P.Float32;
          (this.ensureLength(t), this.view.setFloat32(this.offset, e), (this.offset += t));
        }
        writeFloat64(e) {
          let t = P.Float64;
          (this.ensureLength(t), this.view.setFloat64(this.offset, e), (this.offset += t));
        }
        writeBytes(e) {
          let t = e.length;
          (this.ensureLength(t), this.bytes.set(e, this.offset), (this.offset += t));
        }
        encodeString(e) {
          let t = this.encodedStrings.get(e);
          if (t) return t;
          let n = this.encoder.encode(e);
          return (this.encodedStrings.set(e, n), n);
        }
        writeString(e) {
          let t = this.encodeString(e),
            n = t.length;
          (this.writeUint32(n), this.writeBytes(t));
        }
        writeJson(e) {
          let t = JSON.stringify(e);
          this.writeString(t);
        }
        constructor() {
          (f(this, `offset`, 0),
            f(this, `bytes`, new Uint8Array(Qe)),
            f(this, `view`, h(this.bytes)),
            f(this, `encoder`, new TextEncoder()),
            f(this, `encodedStrings`, /* @__PURE__ */ new Map()));
        }
      }),
      (V = class e {
        static fromString(t) {
          let [n, r, i] = t.split(`/`).map(Number);
          return (
            g(b(n), `Invalid chunkId`),
            g(b(r), `Invalid offset`),
            g(b(i), `Invalid length`),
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
                  : (g(this.length === e.length), 0);
        }
        constructor(e, t, n) {
          (f(this, `chunkId`, void 0),
            f(this, `offset`, void 0),
            f(this, `length`, void 0),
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
              return ae(e);
            case 2:
              return ce(e);
            case 3:
              return de(e);
            case 4:
              return me(e);
            case 5:
              return _e(e);
            case 6:
              return be(e);
            case 7:
              return Ce(e);
            case 8:
              return Ee(e);
            case 9:
              return ke(e);
            case 10:
              return Me(e);
            case 11:
              return Fe(e);
            case 12:
              return Re(e);
            case 13:
              return Ve(e);
            default:
              _(t);
          }
        }),
          (e.write = function (e, t) {
            let n = S(t);
            if ((e.writeUint8(n), !x(t)))
              switch (t.type) {
                case `array`:
                  return oe(e, t);
                case `boolean`:
                  return le(e, t);
                case `color`:
                  return fe(e, t);
                case `date`:
                  return he(e, t);
                case `enum`:
                  return ve(e, t);
                case `file`:
                  return xe(e, t);
                case `link`:
                  return we(e, t);
                case `number`:
                  return De(e, t);
                case `object`:
                  return Ae(e, t);
                case `responsiveimage`:
                  return Ne(e, t);
                case `richtext`:
                  return Ie(e, t);
                case `vectorsetitem`:
                  return He(e, t);
                case `string`:
                  return ze(e, t);
                default:
                  _(t);
              }
          }),
          (e.compare = function (e, t, n) {
            let r = S(e),
              i = S(t);
            if (r < i) return -1;
            if (r > i) return 1;
            if (x(e) || x(t)) return 0;
            switch (e.type) {
              case `array`:
                return (g(t.type === `array`), se(e, t, n));
              case `boolean`:
                return (g(t.type === `boolean`), ue(e, t));
              case `color`:
                return (g(t.type === `color`), pe(e, t));
              case `date`:
                return (g(t.type === `date`), ge(e, t));
              case `enum`:
                return (g(t.type === `enum`), ye(e, t));
              case `file`:
                return (g(t.type === `file`), Se(e, t));
              case `link`:
                return (g(t.type === `link`), Te(e, t));
              case `number`:
                return (g(t.type === `number`), Oe(e, t));
              case `object`:
                return (g(t.type === `object`), je(e, t, n));
              case `responsiveimage`:
                return (g(t.type === `responsiveimage`), Pe(e, t));
              case `richtext`:
                return (g(t.type === `richtext`), Le(e, t));
              case `vectorsetitem`:
                return (g(t.type === `vectorsetitem`), Ue(e, t));
              case `string`:
                return (g(t.type === `string`), Be(e, t, n));
              default:
                _(e);
            }
          }));
      })((D ||= {})),
      (tt = class e {
        sortEntries() {
          this.entries.sort((e, t) => {
            for (let n = 0; n < this.fieldNames.length; n++) {
              let r = e.values[n],
                i = t.values[n],
                a = D.compare(r, i, this.options.collation);
              if (a !== 0) return a;
            }
            return e.pointer.compare(t.pointer);
          });
        }
        static async deserialize(t, n) {
          let r = new F(t),
            i = r.readJson(),
            a = r.readUint8(),
            o = [];
          for (let e = 0; e < a; e++) {
            let e = r.readString();
            o.push(e);
          }
          let s = new e(o, { collation: i }),
            c = r.readUint32(),
            l = () => {
              let e = [];
              for (let t = 0; t < a; t++) {
                let t = D.read(r);
                e.push(t);
              }
              let t = V.read(r);
              s.entries.push({ values: e, pointer: t });
            };
          for (let e = 0; e < c; e++) {
            let e = n?.();
            (e && (await e), l());
          }
          return s;
        }
        serialize() {
          let e = new et();
          for (let t of (e.writeJson(this.options.collation),
          e.writeUint8(this.fieldNames.length),
          this.fieldNames))
            e.writeString(t);
          for (let t of (this.sortEntries(), e.writeUint32(this.entries.length), this.entries)) {
            let { values: n, pointer: r } = t;
            for (let t of n) D.write(e, t);
            r.write(e);
          }
          return e.subarray();
        }
        addItem(e, t) {
          let n = this.fieldNames.map((t) => e.getField(t) ?? null);
          this.entries.push({ values: n, pointer: t });
        }
        constructor(e, t) {
          (f(this, `fieldNames`, void 0),
            f(this, `options`, void 0),
            f(this, `entries`, []),
            (this.fieldNames = e),
            (this.options = t));
        }
      }),
      (H = 3),
      (nt = 250),
      (rt = [408, 429, 500, 502, 503, 504]),
      (U = async (e, t) => {
        let n = 0;
        for (;;) {
          try {
            let r = await fetch(e, t);
            if (!rt.includes(r.status) || ++n > H) return r;
          } catch (e) {
            if (t?.signal?.aborted || ++n > H) throw e;
          }
          await We(n);
        }
      }),
      (it = class {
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
            if ((g(e, `Missing chunk`), !(n > e.end))) {
              if (n > e.start) {
                let r = n - e.start;
                ((t = w(e.data.subarray(0, r), t)), (n = e.start));
              }
              break;
            }
          }
          for (; a > i; a--) {
            let e = this.chunks[a - 1];
            if ((g(e, `Missing chunk`), !(r < e.start))) {
              if (r < e.end) {
                let n = r - e.start,
                  i = e.data.subarray(n);
                ((t = w(t, i)), (r = e.end));
              }
              break;
            }
          }
          let o = { start: n, end: r, data: t },
            s = a - i;
          this.chunks.splice(i, s, o);
        }
        constructor() {
          f(this, `chunks`, []);
        }
      }),
      (W = class {
        async loadModel() {
          let [e] = await C(this.options.url, [this.options.range]);
          return (
            g(e, `Failed to load model`),
            tt.deserialize(e, () => {
              let e = m(this.modelPrioritySources);
              if (e) return s({ batch: !0, priority: e });
            })
          );
        }
        async getModel(e) {
          return (
            this.model ||
              (e && this.modelPrioritySources.add(e),
              (this.modelPromise ??= this.loadModel().finally(() => {
                this.modelPrioritySources.clear();
              })),
              (this.model ??= await this.modelPromise)),
            this.model
          );
        }
        async lookupItems(e, t) {
          g(e.length === this.fields.length, `Invalid query length`);
          let n = [(await this.getModel(t)).entries];
          for (let [r, i] of e.entries()) {
            let e = [];
            for (let a of n) {
              let n,
                o = t ? s({ batch: !0, priority: p(t) }) : void 0;
              switch ((o && (await o), i.type)) {
                case `All`:
                  n = [a];
                  break;
                case `Equals`:
                  n = this.queryEquals(a, i, r);
                  break;
                case `NotEquals`:
                  n = this.queryNotEquals(a, i, r);
                  break;
                case `LessThan`:
                  n = this.queryLessThan(a, i, r);
                  break;
                case `GreaterThan`:
                  n = this.queryGreaterThan(a, i, r);
                  break;
                case `Contains`:
                  n = await this.queryContains(a, i, r, t);
                  break;
                case `StartsWith`:
                  n = await this.queryStartsWith(a, i, r, t);
                  break;
                case `EndsWith`:
                  n = await this.queryEndsWith(a, i, r, t);
                  break;
                default:
                  _(i);
              }
              e.push(...n);
            }
            n = e;
          }
          let r = [];
          for (let e of n)
            for (let n of e) {
              let e = t ? s({ batch: !0, priority: p(t) }) : void 0;
              e && (await e);
              let i = {};
              for (let e = 0; e < this.options.fieldNames.length; e++) {
                let t = this.options.fieldNames[e];
                i[t] = n.values[e];
              }
              r.push({ pointer: n.pointer.toString(), data: i });
            }
          return r;
        }
        queryEquals(e, t, n) {
          let r = this.getLeftMost(e, n, t.value),
            i = this.getRightMost(e, n, t.value),
            a = e.slice(r, i + 1);
          return a.length > 0 ? [a] : [];
        }
        queryNotEquals(e, t, n) {
          let r = this.getLeftMost(e, n, t.value),
            i = this.getRightMost(e, n, t.value),
            a = [],
            o = e.slice(0, r);
          o.length > 0 && a.push(o);
          let s = e.slice(i + 1);
          return (s.length > 0 && a.push(s), a);
        }
        queryLessThan(e, t, n) {
          let r = this.getRightMost(e, n, null);
          if (((e = e.slice(r + 1)), t.inclusive)) {
            let r = this.getRightMost(e, n, t.value),
              i = e.slice(0, r + 1);
            return i.length > 0 ? [i] : [];
          }
          let i = this.getLeftMost(e, n, t.value),
            a = e.slice(0, i);
          return a.length > 0 ? [a] : [];
        }
        queryGreaterThan(e, t, n) {
          let r = this.getRightMost(e, n, null);
          if (((e = e.slice(r + 1)), t.inclusive)) {
            let r = this.getLeftMost(e, n, t.value),
              i = e.slice(r);
            return i.length > 0 ? [i] : [];
          }
          let i = this.getRightMost(e, n, t.value),
            a = e.slice(i + 1);
          return a.length > 0 ? [a] : [];
        }
        queryContains(e, t, n, r) {
          return this.findItems(e, n, r, (e) => {
            if (e?.type !== u.String || t.value?.type !== u.String) return !1;
            let n = e.value,
              r = t.value.value;
            return (
              this.collation.type === 0 && ((n = n.toLowerCase()), (r = r.toLowerCase())),
              n.includes(r)
            );
          });
        }
        queryStartsWith(e, t, n, r) {
          return this.findItems(e, n, r, (e) => {
            if (e?.type !== u.String || t.value?.type !== u.String) return !1;
            let n = e.value,
              r = t.value.value;
            return (
              this.collation.type === 0 && ((n = n.toLowerCase()), (r = r.toLowerCase())),
              n.startsWith(r)
            );
          });
        }
        queryEndsWith(e, t, n, r) {
          return this.findItems(e, n, r, (e) => {
            if (e?.type !== u.String || t.value?.type !== u.String) return !1;
            let n = e.value,
              r = t.value.value;
            return (
              this.collation.type === 0 && ((n = n.toLowerCase()), (r = r.toLowerCase())),
              n.endsWith(r)
            );
          });
        }
        getLeftMost(e, t, n) {
          let r = 0,
            i = e.length;
          for (; r < i;) {
            let a = (r + i) >> 1,
              o = e[a].values[t];
            0 > D.compare(o, n, this.collation) ? (r = a + 1) : (i = a);
          }
          return r;
        }
        getRightMost(e, t, n) {
          let r = 0,
            i = e.length;
          for (; r < i;) {
            let a = (r + i) >> 1,
              o = e[a].values[t];
            D.compare(o, n, this.collation) > 0 ? (i = a) : (r = a + 1);
          }
          return i - 1;
        }
        async findItems(e, t, n, r) {
          let i = [],
            a = 0;
          for (let o = 0; o < e.length; o++) {
            let c = n ? s({ batch: !0, priority: p(n) }) : void 0;
            if ((c && (await c), !r(e[o].values[t]))) {
              if (a < o) {
                let t = e.slice(a, o);
                i.push(t);
              }
              a = o + 1;
            }
          }
          if (a < e.length) {
            let t = e.slice(a);
            i.push(t);
          }
          return i;
        }
        constructor(e) {
          (f(this, `options`, void 0),
            f(this, `schema`, void 0),
            f(this, `fields`, void 0),
            f(this, `supportedLookupTypes`, [
              `All`,
              `Equals`,
              `NotEquals`,
              `LessThan`,
              `GreaterThan`,
              `Contains`,
              `StartsWith`,
              `EndsWith`,
            ]),
            f(this, `modelPromise`, void 0),
            f(this, `model`, void 0),
            f(this, `modelPrioritySources`, /* @__PURE__ */ new Set()),
            f(this, `collation`, void 0),
            (this.options = e));
          let t = {},
            n = [];
          for (let e of this.options.fieldNames) {
            let r = this.options.collectionSchema[e];
            (g(r, `Missing definition for field`, e),
              (t[e] = r),
              n.push({ type: `Identifier`, name: e }));
          }
          ((this.schema = t), (this.fields = n), (this.collation = this.options.collation));
        }
      }),
      (at = class {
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
                      n = new F(new Uint8Array(t)),
                      r = [],
                      i = n.readUint32();
                    for (let e = 0; e < i; e++) {
                      let e = m(this.scanPrioritySources),
                        t = e ? s({ batch: !0, priority: e }) : void 0;
                      t && (await t);
                      let i = n.getOffset(),
                        a = T(n),
                        o = n.getOffset() - i,
                        c = new V(this.id, i, o).toString(),
                        l = { pointer: c, data: a };
                      (this.itemLoader.prime(
                        { pointer: c, prioritySources: /* @__PURE__ */ new Set() },
                        l
                      ),
                        r.push(l));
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
          (f(this, `id`, void 0),
            f(this, `url`, void 0),
            f(this, `itemsPromise`, void 0),
            f(this, `isScanning`, !1),
            f(this, `scanPrioritySources`, /* @__PURE__ */ new Set()),
            f(this, `itemPrioritySources`, /* @__PURE__ */ new Map()),
            f(
              this,
              `itemLoader`,
              new Ze.default(
                async (e) => {
                  let t = e.map(({ pointer: e }) => {
                      let t = V.fromString(e);
                      return { from: t.offset, to: t.offset + t.length };
                    }),
                    n = await C(this.url, t),
                    r = [];
                  for (let t = 0; t < n.length; t++) {
                    let i = m(Ke(e)),
                      a = i ? s({ batch: !0, priority: i }) : void 0;
                    a && (await a);
                    let o = n[t];
                    g(o, `Missing range bytes`);
                    let c = T(new F(o)),
                      l = e[t]?.pointer;
                    (g(l, `Missing pointer`), r.push({ pointer: l, data: c }));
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
      (ot = class {
        async scanItems(e) {
          return (await Promise.all(this.chunks.map(async (t) => t.scanItems(e)))).flat();
        }
        resolveItems(e, t) {
          return Promise.all(
            e.map((e) => {
              let n = V.fromString(e),
                r = this.chunks[n.chunkId];
              return (g(r, `Missing chunk`), r.resolveItem(e, t));
            })
          );
        }
        compareItems(e, t) {
          let n = V.fromString(e.pointer),
            r = V.fromString(t.pointer);
          return n.compare(r);
        }
        compareValues(e, t, n) {
          return D.compare(e, t, n);
        }
        constructor(e) {
          (f(this, `options`, void 0),
            f(this, `id`, void 0),
            f(this, `schema`, void 0),
            f(this, `indexes`, void 0),
            f(this, `resolveRichText`, void 0),
            f(this, `resolveVectorSetItem`, void 0),
            f(this, `chunks`, void 0),
            (this.options = e),
            (this.chunks = this.options.chunks.map((e, t) => new at(t, e))),
            (this.schema = e.schema),
            (this.indexes = e.indexes),
            (this.resolveRichText = e.resolveRichText),
            (this.resolveVectorSetItem = e.resolveVectorSetItem),
            (this.id = e.id));
        }
      }));
  }))();
}
function ct(e) {
  return typeof e == `object` && !!e && !(/*#__PURE__*/ r(e)) && pt in e;
}
function lt(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function ut(e, t, n) {
  for (let [r, i] of Object.entries(t)) {
    let t = e[r];
    typeof i == `number` ? (e[r] = n(i, t)) : dt(t, i, n);
  }
}
function dt(e, t, n) {
  if (typeof t != `number`) {
    if (Array.isArray(t)) {
      if (!Array.isArray(e)) return;
      let [r] = t;
      for (let t = 0; t < e.length; t++) {
        let i = e[t];
        typeof r == `number` ? (e[t] = n(r, i)) : dt(i, r, n);
      }
      return;
    }
    typeof e != `object` || !e || Array.isArray(e) || ut(e, t, n);
  }
}
function ft(e) {
  let r = /* @__PURE__ */ new Map();
  return (a) => {
    let o = r.get(a);
    if (o) return o;
    let s = (function r(a) {
      switch (a[0]) {
        case 1: {
          let [, ...e] = a,
            i = e.map(r);
          return /*#__PURE__*/ n(t, void 0, ...i);
        }
        case 2: {
          let [, e, ...t] = a,
            i = t.map(r);
          return /*#__PURE__*/ n(d, e, ...i);
        }
        case 3: {
          let [, t, n, o] = a;
          ut(n, o, (t, n) => {
            if (t === 1) return n && r(n);
            if (typeof n != `string`) return n;
            let i = e[n];
            return i ? (ct(i) && i.preload(), i) : n;
          });
          let s = e[t];
          return (
            lt(s, `Module not found`),
            ct(s) && s.preload(),
            /*#__PURE__*/ i(ee, {
              componentIdentifier: t,
              children: (e) => /*#__PURE__*/ i(te, { component: s, props: { ...e, ...n } }),
            })
          );
        }
        case 4: {
          let [, e, t, ...i] = a,
            o = i.map(r);
          return n(e === `a` ? re.a : e, t, ...o);
        }
        case 5: {
          let [, e] = a;
          return e;
        }
      }
    })(JSON.parse(a));
    return (r.set(a, s), s);
  };
}
var G, K, pt, mt, ht;
function gt() {
  return (gt = e(() => {
    (a(),
      l(),
      o(),
      (pt = `preload`),
      (mt =
        (((G = mt || {})[(G.Fragment = 1)] = `Fragment`),
        (G[(G.Link = 2)] = `Link`),
        (G[(G.Module = 3)] = `Module`),
        (G[(G.Tag = 4)] = `Tag`),
        (G[(G.Text = 5)] = `Text`),
        G)),
      (ht =
        (((K = ht || {})[(K.RichText = 1)] = `RichText`),
        (K[(K.VectorSetItem = 2)] = `VectorSetItem`),
        K)));
  }))();
}
var q, J, _t, Y, vt, yt, bt, xt, X, St, Ct, wt, Tt, Et, Dt, Z, Ot, kt, At, Q, $, jt, Mt, Nt;
function Pt() {
  return (Pt = e(() => {
    (l(),
      st(),
      gt(),
      (q = {
        cjjCy08Eo: { isNullable: !0, type: u.String },
        createdAt: { isNullable: !0, type: u.Date },
        DleH7aK32: { isNullable: !0, type: u.String },
        id: { isNullable: !1, type: u.String },
        nextItemId: { isNullable: !0, type: u.String },
        np3F3wWXA: { isNullable: !0, type: u.RichText },
        NT0uJWZaa: { isNullable: !0, type: u.Number },
        OpeQG1RmA: { isNullable: !0, type: u.String },
        previousItemId: { isNullable: !0, type: u.String },
        PxjqzZssa: { isNullable: !0, type: u.String },
        updatedAt: { isNullable: !0, type: u.Date },
        yymoDGKLa: { isNullable: !0, type: u.String },
      }),
      (J = new URL(
        `./ZbCQM2Ock-indexes-default-0.framercms`,
        `https://framerusercontent.com/modules/waJR49elgG9ngVsfkxUk/qpVqSqA9xwy0HjznuHsZ/ZbCQM2Ock.js`
      ).href.replace(`/modules/`, `/cms/`)),
      (_t = [`id`]),
      (Y = { type: 1 }),
      (vt = [`previousItemId`]),
      (yt = [`nextItemId`]),
      (bt = [`id`, `yymoDGKLa`]),
      (xt = [`yymoDGKLa`, `id`]),
      (X = { type: 0 }),
      (St = [`DleH7aK32`]),
      (Ct = [`yymoDGKLa`]),
      (wt = [`PxjqzZssa`]),
      (Tt = [`OpeQG1RmA`]),
      (Et = [`np3F3wWXA`]),
      (Dt = [`cjjCy08Eo`]),
      (Z = [`NT0uJWZaa`]),
      (Ot = []),
      (kt = (e) => {
        let t = Ot[e];
        if (t) return t().then((e) => e.default);
      }),
      (At = ft({})),
      (Q = new ne()),
      ($ = {
        collectionByLocaleId: {
          default: new ot({
            chunks: [
              new URL(
                `./ZbCQM2Ock-chunk-default-0.framercms`,
                `https://framerusercontent.com/modules/waJR49elgG9ngVsfkxUk/qpVqSqA9xwy0HjznuHsZ/ZbCQM2Ock.js`
              ).href.replace(`/modules/`, `/cms/`),
            ],
            id: `d0e3d1f6-9d5b-411a-92f5-554496fb3c0adefault`,
            indexes: [
              new W({
                collation: Y,
                collectionSchema: q,
                fieldNames: _t,
                range: { from: 0, to: 193 },
                url: J,
              }),
              new W({
                collation: Y,
                collectionSchema: q,
                fieldNames: vt,
                range: { from: 193, to: 385 },
                url: J,
              }),
              new W({
                collation: Y,
                collectionSchema: q,
                fieldNames: yt,
                range: { from: 385, to: 573 },
                url: J,
              }),
              new W({
                collation: Y,
                collectionSchema: q,
                fieldNames: bt,
                range: { from: 573, to: 877 },
                url: J,
              }),
              new W({
                collation: X,
                collectionSchema: q,
                fieldNames: xt,
                range: { from: 877, to: 1181 },
                url: J,
              }),
              new W({
                collation: X,
                collectionSchema: q,
                fieldNames: St,
                range: { from: 1181, to: 1479 },
                url: J,
              }),
              new W({
                collation: X,
                collectionSchema: q,
                fieldNames: Ct,
                range: { from: 1479, to: 1679 },
                url: J,
              }),
              new W({
                collation: X,
                collectionSchema: q,
                fieldNames: wt,
                range: { from: 1679, to: 1879 },
                url: J,
              }),
              new W({
                collation: X,
                collectionSchema: q,
                fieldNames: Tt,
                range: { from: 1879, to: 2515 },
                url: J,
              }),
              new W({
                collation: X,
                collectionSchema: q,
                fieldNames: Et,
                range: { from: 2515, to: 5679 },
                url: J,
              }),
              new W({
                collation: X,
                collectionSchema: q,
                fieldNames: Dt,
                range: { from: 5679, to: 5886 },
                url: J,
              }),
              new W({
                collation: X,
                collectionSchema: q,
                fieldNames: Z,
                range: { from: 5886, to: 6051 },
                url: J,
              }),
            ],
            resolveRichText: At,
            resolveVectorSetItem: kt,
            schema: q,
          }),
        },
        displayName: `Help Articles`,
        id: `d0e3d1f6-9d5b-411a-92f5-554496fb3c0a`,
      }),
      c($, {
        DleH7aK32: { defaultValue: ``, title: `Title`, type: u.String },
        yymoDGKLa: { preventLocalization: !1, title: `Slug`, type: u.String },
        PxjqzZssa: {
          dataIdentifier: `local-module:collection/AYXEGHd7z:default`,
          title: `Topic`,
          type: u.CollectionReference,
        },
        OpeQG1RmA: { defaultValue: ``, title: `Summary`, type: u.String },
        np3F3wWXA: { defaultValue: ``, title: `Body`, type: u.RichText },
        cjjCy08Eo: { defaultValue: ``, title: `Read Time`, type: u.String },
        NT0uJWZaa: { defaultValue: 0, title: `Order`, type: u.Number },
        createdAt: { title: `Created`, type: u.Date },
        updatedAt: { title: `Updated`, type: u.Date },
        previousItemId: {
          dataIdentifier: `local-module:collection/ZbCQM2Ock:default`,
          title: `Previous`,
          type: u.CollectionReference,
        },
        nextItemId: {
          dataIdentifier: `local-module:collection/ZbCQM2Ock:default`,
          title: `Next`,
          type: u.CollectionReference,
        },
      }),
      (jt = {}),
      (Mt = {
        async getSlugByRecordId(e, t) {
          let [n] = await Q.query(
            {
              from: { data: $, type: `Collection` },
              limit: { type: `LiteralValue`, value: 1 },
              select: [{ name: `yymoDGKLa`, type: `Identifier` }],
              where: {
                left: { name: `id`, type: `Identifier` },
                operator: `==`,
                right: { type: `LiteralValue`, value: e },
                type: `BinaryOperation`,
              },
            },
            t
          );
          return n?.yymoDGKLa;
        },
        async getRecordIdBySlug(e, t) {
          let [n] = await Q.query(
            {
              from: { data: $, type: `Collection` },
              limit: { type: `LiteralValue`, value: 1 },
              select: [{ name: `id`, type: `Identifier` }],
              where: {
                left: { name: `yymoDGKLa`, type: `Identifier` },
                operator: `==`,
                right: { type: `LiteralValue`, value: e },
                type: `BinaryOperation`,
              },
            },
            t
          );
          return n?.id;
        },
        getContentLocaleIdByRecordId(e, t) {},
      }),
      (Nt = {
        exports: {
          default: {
            type: `data`,
            name: `data`,
            annotations: {
              framerCollectionId: `ZbCQM2Ock`,
              framerEnumToDisplayNameUtils: `2`,
              framerSlug: `yymoDGKLa`,
              framerCollectionUtils: `1`,
              framerRecordIdKey: `id`,
              framerContractVersion: `1`,
              framerData: `true`,
              framerColorSyntax: `false`,
              framerAutoSizeImages: `true`,
            },
          },
          enumToDisplayNameFunctions: {
            type: `variable`,
            annotations: { framerContractVersion: `1` },
          },
          utils: { type: `variable`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
export { Mt as a, Pt as i, Nt as n, jt as r, $ as t };
//# sourceMappingURL=ZbCQM2Ock.mEDsYcKM.mjs.map
