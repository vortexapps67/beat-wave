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
function ie(e) {
  return typeof e == `function` ? e() : e;
}
function ae(e, t) {
  return N[e] > N[t];
}
function p(e) {
  let t;
  for (let n of e) {
    let e = ie(n);
    if (((t === void 0 || ae(e, t)) && (t = e), t === `user-blocking`)) break;
  }
  return t;
}
function oe(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function m(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function h(e) {
  throw Error(`Unexpected value: ${e}`);
}
function g(e) {
  return typeof e == `string`;
}
function _(e) {
  return Number.isFinite(e);
}
function v(e) {
  return e === null;
}
function y(e) {
  if (v(e)) return 0;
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
      h(e);
  }
}
function se(e) {
  let t = e.readUint16(),
    n = [];
  for (let r = 0; r < t; r++) {
    let t = C.read(e);
    n.push(t);
  }
  return { type: `array`, value: n };
}
function ce(e, t) {
  for (let n of (e.writeUint16(t.value.length), t.value)) C.write(e, n);
}
function le(e, t, n) {
  let r = e.value.length,
    i = t.value.length;
  if (r < i) return -1;
  if (r > i) return 1;
  for (let i = 0; i < r; i++) {
    let r = e.value[i],
      a = t.value[i],
      o = C.compare(r, a, n);
    if (o !== 0) return o;
  }
  return 0;
}
function ue(e) {
  return { type: `boolean`, value: e.readUint8() !== 0 };
}
function de(e, t) {
  e.writeUint8(+!!t.value);
}
function fe(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function pe(e) {
  return { type: `color`, value: e.readString() };
}
function me(e, t) {
  e.writeString(t.value);
}
function he(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function ge(e) {
  let t = e.readInt64();
  return { type: `date`, value: new Date(t).toISOString() };
}
function _e(e, t) {
  let n = new Date(t.value).getTime();
  e.writeInt64(n);
}
function ve(e, t) {
  let n = new Date(e.value),
    r = new Date(t.value);
  return n < r ? -1 : +(n > r);
}
function ye(e) {
  return { type: `enum`, value: e.readString() };
}
function be(e, t) {
  e.writeString(t.value);
}
function xe(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Se(e) {
  return { type: `file`, value: e.readString() };
}
function Ce(e, t) {
  e.writeString(t.value);
}
function we(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function Te(e) {
  return { type: `link`, value: e.readJson() };
}
function Ee(e, t) {
  e.writeJson(t.value);
}
function De(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function Oe(e) {
  return { type: `number`, value: e.readFloat64() };
}
function ke(e, t) {
  e.writeFloat64(t.value);
}
function Ae(e, t) {
  return e.value < t.value ? -1 : +(e.value > t.value);
}
function je(e) {
  let t = e.readUint16(),
    n = {};
  for (let r = 0; r < t; r++) {
    let t = e.readString();
    n[t] = C.read(e);
  }
  return { type: `object`, value: n };
}
function Me(e, t) {
  let n = Object.entries(t.value);
  for (let [t, r] of (e.writeUint16(n.length), n)) (e.writeString(t), C.write(e, r));
}
function Ne(e, t, n) {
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
      u = C.compare(c, l, n);
    if (u !== 0) return u;
  }
  return 0;
}
function Pe(e) {
  return { type: `responsiveimage`, value: e.readJson() };
}
function Fe(e, t) {
  e.writeJson(t.value);
}
function Ie(e, t) {
  let n = JSON.stringify(e.value),
    r = JSON.stringify(t.value);
  return n < r ? -1 : +(n > r);
}
function Le(e) {
  let t = e.readInt8();
  if (t === 0) return { type: `richtext`, value: e.readUint32() };
  if (t === 1) return { type: `richtext`, value: e.readString() };
  throw Error(`Invalid rich text pointer`);
}
function Re(e, t) {
  if (_(t.value)) (e.writeInt8(0), e.writeUint32(t.value));
  else if (g(t.value)) (e.writeInt8(1), e.writeString(t.value));
  else throw Error(`Invalid rich text pointer`);
}
function ze(e, t) {
  let n = e.value,
    r = t.value;
  if ((_(n) && _(r)) || (g(n) && g(r))) return n < r ? -1 : +(n > r);
  throw Error(`Invalid rich text pointer`);
}
function Be(e) {
  return { type: `string`, value: e.readString() };
}
function Ve(e, t) {
  e.writeString(t.value);
}
function He(e, t, n) {
  let r = e.value,
    i = t.value;
  return (
    n.type === 0 && ((r = e.value.toLowerCase()), (i = t.value.toLowerCase())),
    r < i ? -1 : +(r > i)
  );
}
function Ue(e) {
  return { type: `vectorsetitem`, value: e.readUint32() };
}
function We(e, t) {
  e.writeUint32(t.value);
}
function Ge(e, t) {
  let n = e.value,
    r = t.value;
  return n < r ? -1 : +(n > r);
}
async function Ke(e) {
  let t = Math.floor(V * (Math.random() + 1) * 2 ** (e - 1));
  await new Promise((e) => {
    setTimeout(e, t);
  });
}
async function qe(e, t) {
  let n = Je(t),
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
  let u = new W(),
    d = 0;
  for (let e of n) {
    let t = e.to - e.from,
      n = d + t,
      r = l.subarray(d, n);
    (u.write(e.from, r), (d = n));
  }
  return t.map((e) => u.read(e.from, e.to - e.from));
}
function b(e, t) {
  let n = e.length + t.length,
    r = new Uint8Array(n);
  return (r.set(e, 0), r.set(t, e.length), r);
}
function Je(e) {
  m(e.length > 0, `Must have at least one range`);
  let t = [...e].sort((e, t) => e.from - t.from),
    n = [];
  for (let e of t) {
    let t = n.length - 1,
      r = n[t];
    r && e.from <= r.to ? (n[t] = { from: r.from, to: Math.max(r.to, e.to) }) : n.push(e);
  }
  return n;
}
function x(e) {
  let t = {},
    n = e.readUint16();
  for (let r = 0; r < n; r++) {
    let n = e.readString();
    t[n] = C.read(e);
  }
  return t;
}
function* Ye(e) {
  for (let t of e) yield* t.prioritySources;
}
var S, C, w, T, E, D, O, k, Xe, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (l(),
      (w = Object.create),
      (T = Object.defineProperty),
      (E = Object.getOwnPropertyDescriptor),
      (D = Object.getOwnPropertyNames),
      (O = Object.getPrototypeOf),
      (k = Object.prototype.hasOwnProperty),
      (Xe = (e, t) =>
        function () {
          try {
            return (t || (0, e[D(e)[0]])((t = { exports: {} }).exports, t), t.exports);
          } catch (e) {
            throw ((t = 0), e);
          }
        }),
      (A = (e, t, n, r) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (let i of D(t))
            k.call(e, i) ||
              i === n ||
              T(e, i, { get: () => t[i], enumerable: !(r = E(t, i)) || r.enumerable });
        return e;
      }),
      (j = (e, t, n) => (
        (n = e == null ? {} : w(O(e))),
        A(!t && e && e.__esModule ? n : T(n, `default`, { value: e, enumerable: !0 }), e)
      )),
      (M = j(
        Xe({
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
        ((S = class e {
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
              (this.view = oe(this.bytes)));
          }
        }),
        f(S, `textDecoder`, new TextDecoder()),
        S)),
      (I = (e) => 2 ** e - 1),
      (L = (e) => -(2 ** (e - 1))),
      (R = (e) => 2 ** (e - 1) - 1),
      L(8),
      L(16),
      L(32),
      -(BigInt(2) ** BigInt(63)),
      I(8),
      I(16),
      I(32),
      BigInt(2) ** BigInt(64) - BigInt(1),
      R(8),
      R(16),
      R(32),
      BigInt(2) ** BigInt(63) - BigInt(1),
      (z = class e {
        static fromString(t) {
          let [n, r, i] = t.split(`/`).map(Number);
          return (
            m(_(n), `Invalid chunkId`),
            m(_(r), `Invalid offset`),
            m(_(i), `Invalid length`),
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
                  : (m(this.length === e.length), 0);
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
              return se(e);
            case 2:
              return ue(e);
            case 3:
              return pe(e);
            case 4:
              return ge(e);
            case 5:
              return ye(e);
            case 6:
              return Se(e);
            case 7:
              return Te(e);
            case 8:
              return Oe(e);
            case 9:
              return je(e);
            case 10:
              return Pe(e);
            case 11:
              return Le(e);
            case 12:
              return Be(e);
            case 13:
              return Ue(e);
            default:
              h(t);
          }
        }),
          (e.write = function (e, t) {
            let n = y(t);
            if ((e.writeUint8(n), !v(t)))
              switch (t.type) {
                case `array`:
                  return ce(e, t);
                case `boolean`:
                  return de(e, t);
                case `color`:
                  return me(e, t);
                case `date`:
                  return _e(e, t);
                case `enum`:
                  return be(e, t);
                case `file`:
                  return Ce(e, t);
                case `link`:
                  return Ee(e, t);
                case `number`:
                  return ke(e, t);
                case `object`:
                  return Me(e, t);
                case `responsiveimage`:
                  return Fe(e, t);
                case `richtext`:
                  return Re(e, t);
                case `vectorsetitem`:
                  return We(e, t);
                case `string`:
                  return Ve(e, t);
                default:
                  h(t);
              }
          }),
          (e.compare = function (e, t, n) {
            let r = y(e),
              i = y(t);
            if (r < i) return -1;
            if (r > i) return 1;
            if (v(e) || v(t)) return 0;
            switch (e.type) {
              case `array`:
                return (m(t.type === `array`), le(e, t, n));
              case `boolean`:
                return (m(t.type === `boolean`), fe(e, t));
              case `color`:
                return (m(t.type === `color`), he(e, t));
              case `date`:
                return (m(t.type === `date`), ve(e, t));
              case `enum`:
                return (m(t.type === `enum`), xe(e, t));
              case `file`:
                return (m(t.type === `file`), we(e, t));
              case `link`:
                return (m(t.type === `link`), De(e, t));
              case `number`:
                return (m(t.type === `number`), Ae(e, t));
              case `object`:
                return (m(t.type === `object`), Ne(e, t, n));
              case `responsiveimage`:
                return (m(t.type === `responsiveimage`), Ie(e, t));
              case `richtext`:
                return (m(t.type === `richtext`), ze(e, t));
              case `vectorsetitem`:
                return (m(t.type === `vectorsetitem`), Ge(e, t));
              case `string`:
                return (m(t.type === `string`), He(e, t, n));
              default:
                h(e);
            }
          }));
      })((C ||= {})),
      (B = 3),
      (V = 250),
      (H = [408, 429, 500, 502, 503, 504]),
      (U = async (e, t) => {
        let n = 0;
        for (;;) {
          try {
            let r = await fetch(e, t);
            if (!H.includes(r.status) || ++n > B) return r;
          } catch (e) {
            if (t?.signal?.aborted || ++n > B) throw e;
          }
          await Ke(n);
        }
      }),
      (W = class {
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
            if ((m(e, `Missing chunk`), !(n > e.end))) {
              if (n > e.start) {
                let r = n - e.start;
                ((t = b(e.data.subarray(0, r), t)), (n = e.start));
              }
              break;
            }
          }
          for (; a > i; a--) {
            let e = this.chunks[a - 1];
            if ((m(e, `Missing chunk`), !(r < e.start))) {
              if (r < e.end) {
                let n = r - e.start,
                  i = e.data.subarray(n);
                ((t = b(t, i)), (r = e.end));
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
      (G = class {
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
                      let e = p(this.scanPrioritySources),
                        t = e ? s({ batch: !0, priority: e }) : void 0;
                      t && (await t);
                      let i = n.getOffset(),
                        a = x(n),
                        o = n.getOffset() - i,
                        c = new z(this.id, i, o).toString(),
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
              new M.default(
                async (e) => {
                  let t = e.map(({ pointer: e }) => {
                      let t = z.fromString(e);
                      return { from: t.offset, to: t.offset + t.length };
                    }),
                    n = await qe(this.url, t),
                    r = [];
                  for (let t = 0; t < n.length; t++) {
                    let i = p(Ye(e)),
                      a = i ? s({ batch: !0, priority: i }) : void 0;
                    a && (await a);
                    let o = n[t];
                    m(o, `Missing range bytes`);
                    let c = x(new F(o)),
                      l = e[t]?.pointer;
                    (m(l, `Missing pointer`), r.push({ pointer: l, data: c }));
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
      (K = class {
        async scanItems(e) {
          return (await Promise.all(this.chunks.map(async (t) => t.scanItems(e)))).flat();
        }
        resolveItems(e, t) {
          return Promise.all(
            e.map((e) => {
              let n = z.fromString(e),
                r = this.chunks[n.chunkId];
              return (m(r, `Missing chunk`), r.resolveItem(e, t));
            })
          );
        }
        compareItems(e, t) {
          let n = z.fromString(e.pointer),
            r = z.fromString(t.pointer);
          return n.compare(r);
        }
        compareValues(e, t, n) {
          return C.compare(e, t, n);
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
            (this.chunks = this.options.chunks.map((e, t) => new G(t, e))),
            (this.schema = e.schema),
            (this.indexes = e.indexes),
            (this.resolveRichText = e.resolveRichText),
            (this.resolveVectorSetItem = e.resolveVectorSetItem),
            (this.id = e.id));
        }
      }));
  }))();
}
function J(e) {
  return typeof e == `object` && !!e && !(/*#__PURE__*/ r(e)) && et in e;
}
function Ze(e, ...t) {
  if (!e) throw Error(`Assertion Error` + (t.length > 0 ? `: ` + t.join(` `) : ``));
}
function Qe(e, t, n) {
  for (let [r, i] of Object.entries(t)) {
    let t = e[r];
    typeof i == `number` ? (e[r] = n(i, t)) : Y(t, i, n);
  }
}
function Y(e, t, n) {
  if (typeof t != `number`) {
    if (Array.isArray(t)) {
      if (!Array.isArray(e)) return;
      let [r] = t;
      for (let t = 0; t < e.length; t++) {
        let i = e[t];
        typeof r == `number` ? (e[t] = n(r, i)) : Y(i, r, n);
      }
      return;
    }
    typeof e != `object` || !e || Array.isArray(e) || Qe(e, t, n);
  }
}
function $e(e) {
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
          Qe(n, o, (t, n) => {
            if (t === 1) return n && r(n);
            if (typeof n != `string`) return n;
            let i = e[n];
            return i ? (J(i) && i.preload(), i) : n;
          });
          let s = e[t];
          return (
            Ze(s, `Module not found`),
            J(s) && s.preload(),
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
var X, Z, et, tt, nt;
function rt() {
  return (rt = e(() => {
    (a(),
      l(),
      o(),
      (et = `preload`),
      (tt =
        (((X = tt || {})[(X.Fragment = 1)] = `Fragment`),
        (X[(X.Link = 2)] = `Link`),
        (X[(X.Module = 3)] = `Module`),
        (X[(X.Tag = 4)] = `Tag`),
        (X[(X.Text = 5)] = `Text`),
        X)),
      (nt =
        (((Z = nt || {})[(Z.RichText = 1)] = `RichText`),
        (Z[(Z.VectorSetItem = 2)] = `VectorSetItem`),
        Z)));
  }))();
}
var it, at, ot, st, Q;
function $() {
  return ($ = e(() => {
    (l(),
      q(),
      rt(),
      (it = {
        createdAt: { isNullable: !0, type: u.Date },
        Ee4ZEX1LJ: { isNullable: !0, type: u.String },
        id: { isNullable: !1, type: u.String },
        nextItemId: { isNullable: !0, type: u.String },
        OGYTB2qd1: { isNullable: !0, type: u.String },
        previousItemId: { isNullable: !0, type: u.String },
        updatedAt: { isNullable: !0, type: u.Date },
        yMP5A1RiP: { isNullable: !0, type: u.String },
        Zky2mp6Nt: { isNullable: !0, type: u.Number },
      }),
      (at = []),
      (ot = (e) => {
        let t = at[e];
        if (t) return t().then((e) => e.default);
      }),
      (st = $e({})),
      new ne(),
      (Q = {
        collectionByLocaleId: {
          default: new K({
            chunks: [
              new URL(
                `./jjP4XEMtQ-chunk-default-0.framercms`,
                `https://framerusercontent.com/modules/MjLvHbgexz0jRART6HSy/Rtb1JxT6IGHp23vPg3MK/jjP4XEMtQ.js`
              ).href.replace(`/modules/`, `/cms/`),
            ],
            id: `b99e4845-ea03-4565-bdff-ce5b71da7c49default`,
            indexes: [],
            resolveRichText: st,
            resolveVectorSetItem: ot,
            schema: it,
          }),
        },
        displayName: `FAQ`,
        id: `b99e4845-ea03-4565-bdff-ce5b71da7c49`,
      }),
      c(Q, {
        OGYTB2qd1: { defaultValue: ``, title: `Question`, type: u.String },
        Ee4ZEX1LJ: { preventLocalization: !1, title: `Slug`, type: u.String },
        yMP5A1RiP: { defaultValue: ``, displayTextArea: !0, title: `Answer`, type: u.String },
        Zky2mp6Nt: { defaultValue: 0, title: `Order`, type: u.Number },
        createdAt: { title: `Created`, type: u.Date },
        updatedAt: { title: `Updated`, type: u.Date },
        previousItemId: {
          dataIdentifier: `local-module:collection/jjP4XEMtQ:default`,
          title: `Previous`,
          type: u.CollectionReference,
        },
        nextItemId: {
          dataIdentifier: `local-module:collection/jjP4XEMtQ:default`,
          title: `Next`,
          type: u.CollectionReference,
        },
      }));
  }))();
}
export { Q as n, $ as t };
//# sourceMappingURL=jjP4XEMtQ.Bvd50HEN.mjs.map
