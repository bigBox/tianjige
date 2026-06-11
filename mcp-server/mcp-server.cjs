"use strict";
var ap = Object.defineProperty;
var hs = (e) => {
  throw TypeError(e);
};
var ip = (e, t, n) =>
  t in e
    ? ap(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n })
    : (e[t] = n);
var Fe = (e, t, n) => ip(e, typeof t != "symbol" ? t + "" : t, n),
  fs = (e, t, n) => t.has(e) || hs("Cannot " + n);
var Ot = (e, t, n) => (
    fs(e, t, "read from private field"),
    n ? n.call(e) : t.get(e)
  ),
  ln = (e, t, n) =>
    t.has(e)
      ? hs("Cannot add the same private member more than once")
      : t instanceof WeakSet
        ? t.add(e)
        : t.set(e, n),
  Nt = (e, t, n, o) => (
    fs(e, t, "write to private field"),
    o ? o.call(e, n) : t.set(e, n),
    n
  );
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const cp = require("node:http"),
  ae = require("node:fs"),
  lp = require("node:crypto");
require("http");
const lt = require("http2"),
  ms = require("stream"),
  dp = require("crypto"),
  le = require("node:path");
var bs;
function g(e, t, n) {
  function o(i, c) {
    if (
      (i._zod ||
        Object.defineProperty(i, "_zod", {
          value: { def: c, constr: a, traits: new Set() },
          enumerable: !1,
        }),
      i._zod.traits.has(e))
    )
      return;
    (i._zod.traits.add(e), t(i, c));
    const l = a.prototype,
      d = Object.keys(l);
    for (let p = 0; p < d.length; p++) {
      const h = d[p];
      h in i || (i[h] = l[h].bind(i));
    }
  }
  const r = (n == null ? void 0 : n.Parent) ?? Object;
  class s extends r {}
  Object.defineProperty(s, "name", { value: e });
  function a(i) {
    var c;
    const l = n != null && n.Parent ? new s() : this;
    (o(l, i), (c = l._zod).deferred ?? (c.deferred = []));
    for (const d of l._zod.deferred) d();
    return l;
  }
  return (
    Object.defineProperty(a, "init", { value: o }),
    Object.defineProperty(a, Symbol.hasInstance, {
      value: (i) => {
        var c, l;
        return n != null && n.Parent && i instanceof n.Parent
          ? !0
          : (l =
                (c = i == null ? void 0 : i._zod) == null
                  ? void 0
                  : c.traits) == null
            ? void 0
            : l.has(e);
      },
    }),
    Object.defineProperty(a, "name", { value: e }),
    a
  );
}
class dt extends Error {
  constructor() {
    super(
      "Encountered Promise during synchronous parse. Use .parseAsync() instead.",
    );
  }
}
class Aa extends Error {
  constructor(t) {
    (super(`Encountered unidirectional transform during encode: ${t}`),
      (this.name = "ZodEncodeError"));
  }
}
(bs = globalThis).__zod_globalConfig ?? (bs.__zod_globalConfig = {});
const Zn = globalThis.__zod_globalConfig;
function Ae(e) {
  return Zn;
}
function Ra(e) {
  const t = Object.values(e).filter((o) => typeof o == "number");
  return Object.entries(e)
    .filter(([o, r]) => t.indexOf(+o) === -1)
    .map(([o, r]) => r);
}
function vn(e, t) {
  return typeof t == "bigint" ? t.toString() : t;
}
function Go(e) {
  return {
    get value() {
      {
        const t = e();
        return (Object.defineProperty(this, "value", { value: t }), t);
      }
    },
  };
}
function Vn(e) {
  return e == null;
}
function Gn(e) {
  const t = e.startsWith("^") ? 1 : 0,
    n = e.endsWith("$") ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function up(e, t) {
  const n = e / t,
    o = Math.round(n),
    r = Number.EPSILON * Math.max(Math.abs(n), 1);
  return Math.abs(n - o) < r ? 0 : n - o;
}
const ys = Symbol("evaluating");
function L(e, t, n) {
  let o;
  Object.defineProperty(e, t, {
    get() {
      if (o !== ys) return (o === void 0 && ((o = ys), (o = n())), o);
    },
    set(r) {
      Object.defineProperty(e, t, { value: r });
    },
    configurable: !0,
  });
}
function Qe(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0,
  });
}
function $e(...e) {
  const t = {};
  for (const n of e) {
    const o = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, o);
  }
  return Object.defineProperties({}, t);
}
function gs(e) {
  return JSON.stringify(e);
}
function pp(e) {
  return e
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
const Ea =
  "captureStackTrace" in Error ? Error.captureStackTrace : (...e) => {};
function Zt(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
const hp = Go(() => {
  var e;
  if (
    Zn.jitless ||
    (typeof navigator < "u" &&
      (e = navigator == null ? void 0 : navigator.userAgent) != null &&
      e.includes("Cloudflare"))
  )
    return !1;
  try {
    const t = Function;
    return (new t(""), !0);
  } catch {
    return !1;
  }
});
function mt(e) {
  if (Zt(e) === !1) return !1;
  const t = e.constructor;
  if (t === void 0 || typeof t != "function") return !0;
  const n = t.prototype;
  return !(
    Zt(n) === !1 ||
    Object.prototype.hasOwnProperty.call(n, "isPrototypeOf") === !1
  );
}
function Pa(e) {
  return mt(e)
    ? { ...e }
    : Array.isArray(e)
      ? [...e]
      : e instanceof Map
        ? new Map(e)
        : e instanceof Set
          ? new Set(e)
          : e;
}
const fp = new Set(["string", "number", "symbol"]);
function bt(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function Me(e, t, n) {
  const o = new e._zod.constr(t ?? e._zod.def);
  return ((!t || (n != null && n.parent)) && (o._zod.parent = e), o);
}
function R(e) {
  const t = e;
  if (!t) return {};
  if (typeof t == "string") return { error: () => t };
  if ((t == null ? void 0 : t.message) !== void 0) {
    if ((t == null ? void 0 : t.error) !== void 0)
      throw new Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return (
    delete t.message,
    typeof t.error == "string" ? { ...t, error: () => t.error } : t
  );
}
function mp(e) {
  return Object.keys(e).filter(
    (t) => e[t]._zod.optin === "optional" && e[t]._zod.optout === "optional",
  );
}
const bp = {
  safeint: [Number.MIN_SAFE_INTEGER, Number.MAX_SAFE_INTEGER],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE],
};
function yp(e, t) {
  const n = e._zod.def,
    o = n.checks;
  if (o && o.length > 0)
    throw new Error(
      ".pick() cannot be used on object schemas containing refinements",
    );
  const s = $e(e._zod.def, {
    get shape() {
      const a = {};
      for (const i in t) {
        if (!(i in n.shape)) throw new Error(`Unrecognized key: "${i}"`);
        t[i] && (a[i] = n.shape[i]);
      }
      return (Qe(this, "shape", a), a);
    },
    checks: [],
  });
  return Me(e, s);
}
function gp(e, t) {
  const n = e._zod.def,
    o = n.checks;
  if (o && o.length > 0)
    throw new Error(
      ".omit() cannot be used on object schemas containing refinements",
    );
  const s = $e(e._zod.def, {
    get shape() {
      const a = { ...e._zod.def.shape };
      for (const i in t) {
        if (!(i in n.shape)) throw new Error(`Unrecognized key: "${i}"`);
        t[i] && delete a[i];
      }
      return (Qe(this, "shape", a), a);
    },
    checks: [],
  });
  return Me(e, s);
}
function kp(e, t) {
  if (!mt(t))
    throw new Error("Invalid input to extend: expected a plain object");
  const n = e._zod.def.checks;
  if (n && n.length > 0) {
    const s = e._zod.def.shape;
    for (const a in t)
      if (Object.getOwnPropertyDescriptor(s, a) !== void 0)
        throw new Error(
          "Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.",
        );
  }
  const r = $e(e._zod.def, {
    get shape() {
      const s = { ...e._zod.def.shape, ...t };
      return (Qe(this, "shape", s), s);
    },
  });
  return Me(e, r);
}
function wp(e, t) {
  if (!mt(t))
    throw new Error("Invalid input to safeExtend: expected a plain object");
  const n = $e(e._zod.def, {
    get shape() {
      const o = { ...e._zod.def.shape, ...t };
      return (Qe(this, "shape", o), o);
    },
  });
  return Me(e, n);
}
function _p(e, t) {
  var o;
  if ((o = e._zod.def.checks) != null && o.length)
    throw new Error(
      ".merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.",
    );
  const n = $e(e._zod.def, {
    get shape() {
      const r = { ...e._zod.def.shape, ...t._zod.def.shape };
      return (Qe(this, "shape", r), r);
    },
    get catchall() {
      return t._zod.def.catchall;
    },
    checks: t._zod.def.checks ?? [],
  });
  return Me(e, n);
}
function vp(e, t, n) {
  const r = t._zod.def.checks;
  if (r && r.length > 0)
    throw new Error(
      ".partial() cannot be used on object schemas containing refinements",
    );
  const a = $e(t._zod.def, {
    get shape() {
      const i = t._zod.def.shape,
        c = { ...i };
      if (n)
        for (const l in n) {
          if (!(l in i)) throw new Error(`Unrecognized key: "${l}"`);
          n[l] &&
            (c[l] = e ? new e({ type: "optional", innerType: i[l] }) : i[l]);
        }
      else
        for (const l in i)
          c[l] = e ? new e({ type: "optional", innerType: i[l] }) : i[l];
      return (Qe(this, "shape", c), c);
    },
    checks: [],
  });
  return Me(t, a);
}
function Ip(e, t, n) {
  const o = $e(t._zod.def, {
    get shape() {
      const r = t._zod.def.shape,
        s = { ...r };
      if (n)
        for (const a in n) {
          if (!(a in s)) throw new Error(`Unrecognized key: "${a}"`);
          n[a] && (s[a] = new e({ type: "nonoptional", innerType: r[a] }));
        }
      else
        for (const a in r)
          s[a] = new e({ type: "nonoptional", innerType: r[a] });
      return (Qe(this, "shape", s), s);
    },
  });
  return Me(t, o);
}
function rt(e, t = 0) {
  var n;
  if (e.aborted === !0) return !0;
  for (let o = t; o < e.issues.length; o++)
    if (((n = e.issues[o]) == null ? void 0 : n.continue) !== !0) return !0;
  return !1;
}
function Sp(e, t = 0) {
  var n;
  if (e.aborted === !0) return !0;
  for (let o = t; o < e.issues.length; o++)
    if (((n = e.issues[o]) == null ? void 0 : n.continue) === !1) return !0;
  return !1;
}
function st(e, t) {
  return t.map((n) => {
    var o;
    return ((o = n).path ?? (o.path = []), n.path.unshift(e), n);
  });
}
function fo(e) {
  return typeof e == "string" ? e : e == null ? void 0 : e.message;
}
function Re(e, t, n) {
  var c, l, d, p, h, f;
  const o = e.message
      ? e.message
      : (fo(
          (d =
            (l = (c = e.inst) == null ? void 0 : c._zod.def) == null
              ? void 0
              : l.error) == null
            ? void 0
            : d.call(l, e),
        ) ??
        fo(
          (p = t == null ? void 0 : t.error) == null ? void 0 : p.call(t, e),
        ) ??
        fo((h = n.customError) == null ? void 0 : h.call(n, e)) ??
        fo((f = n.localeError) == null ? void 0 : f.call(n, e)) ??
        "Invalid input"),
    { inst: r, continue: s, input: a, ...i } = e;
  return (
    i.path ?? (i.path = []),
    (i.message = o),
    t != null && t.reportInput && (i.input = a),
    i
  );
}
function Yn(e) {
  return Array.isArray(e)
    ? "array"
    : typeof e == "string"
      ? "string"
      : "unknown";
}
function Vt(...e) {
  const [t, n, o] = e;
  return typeof t == "string"
    ? { message: t, code: "custom", input: n, inst: o }
    : { ...t };
}
const Ca = (e, t) => {
    ((e.name = "$ZodError"),
      Object.defineProperty(e, "_zod", { value: e._zod, enumerable: !1 }),
      Object.defineProperty(e, "issues", { value: t, enumerable: !1 }),
      (e.message = JSON.stringify(t, vn, 2)),
      Object.defineProperty(e, "toString", {
        value: () => e.message,
        enumerable: !1,
      }));
  },
  xa = g("$ZodError", Ca),
  Oa = g("$ZodError", Ca, { Parent: Error });
function Dp(e, t = (n) => n.message) {
  const n = {},
    o = [];
  for (const r of e.issues)
    r.path.length > 0
      ? ((n[r.path[0]] = n[r.path[0]] || []), n[r.path[0]].push(t(r)))
      : o.push(t(r));
  return { formErrors: o, fieldErrors: n };
}
function Tp(e, t = (n) => n.message) {
  const n = { _errors: [] },
    o = (r, s = []) => {
      for (const a of r.issues)
        if (a.code === "invalid_union" && a.errors.length)
          a.errors.map((i) => o({ issues: i }, [...s, ...a.path]));
        else if (a.code === "invalid_key")
          o({ issues: a.issues }, [...s, ...a.path]);
        else if (a.code === "invalid_element")
          o({ issues: a.issues }, [...s, ...a.path]);
        else {
          const i = [...s, ...a.path];
          if (i.length === 0) n._errors.push(t(a));
          else {
            let c = n,
              l = 0;
            for (; l < i.length; ) {
              const d = i[l];
              (l === i.length - 1
                ? ((c[d] = c[d] || { _errors: [] }), c[d]._errors.push(t(a)))
                : (c[d] = c[d] || { _errors: [] }),
                (c = c[d]),
                l++);
            }
          }
        }
    };
  return (o(e), n);
}
const Jn = (e) => (t, n, o, r) => {
    const s = o ? { ...o, async: !1 } : { async: !1 },
      a = t._zod.run({ value: n, issues: [] }, s);
    if (a instanceof Promise) throw new dt();
    if (a.issues.length) {
      const i = new ((r == null ? void 0 : r.Err) ?? e)(
        a.issues.map((c) => Re(c, s, Ae())),
      );
      throw (Ea(i, r == null ? void 0 : r.callee), i);
    }
    return a.value;
  },
  Wn = (e) => async (t, n, o, r) => {
    const s = o ? { ...o, async: !0 } : { async: !0 };
    let a = t._zod.run({ value: n, issues: [] }, s);
    if ((a instanceof Promise && (a = await a), a.issues.length)) {
      const i = new ((r == null ? void 0 : r.Err) ?? e)(
        a.issues.map((c) => Re(c, s, Ae())),
      );
      throw (Ea(i, r == null ? void 0 : r.callee), i);
    }
    return a.value;
  },
  Yo = (e) => (t, n, o) => {
    const r = o ? { ...o, async: !1 } : { async: !1 },
      s = t._zod.run({ value: n, issues: [] }, r);
    if (s instanceof Promise) throw new dt();
    return s.issues.length
      ? {
          success: !1,
          error: new (e ?? xa)(s.issues.map((a) => Re(a, r, Ae()))),
        }
      : { success: !0, data: s.value };
  },
  Na = Yo(Oa),
  Jo = (e) => async (t, n, o) => {
    const r = o ? { ...o, async: !0 } : { async: !0 };
    let s = t._zod.run({ value: n, issues: [] }, r);
    return (
      s instanceof Promise && (s = await s),
      s.issues.length
        ? { success: !1, error: new e(s.issues.map((a) => Re(a, r, Ae()))) }
        : { success: !0, data: s.value }
    );
  },
  Ap = Jo(Oa),
  Rp = (e) => (t, n, o) => {
    const r = o ? { ...o, direction: "backward" } : { direction: "backward" };
    return Jn(e)(t, n, r);
  },
  Ep = (e) => (t, n, o) => Jn(e)(t, n, o),
  Pp = (e) => async (t, n, o) => {
    const r = o ? { ...o, direction: "backward" } : { direction: "backward" };
    return Wn(e)(t, n, r);
  },
  Cp = (e) => async (t, n, o) => Wn(e)(t, n, o),
  xp = (e) => (t, n, o) => {
    const r = o ? { ...o, direction: "backward" } : { direction: "backward" };
    return Yo(e)(t, n, r);
  },
  Op = (e) => (t, n, o) => Yo(e)(t, n, o),
  Np = (e) => async (t, n, o) => {
    const r = o ? { ...o, direction: "backward" } : { direction: "backward" };
    return Jo(e)(t, n, r);
  },
  $p = (e) => async (t, n, o) => Jo(e)(t, n, o),
  Mp = /^[cC][0-9a-z]{6,}$/,
  qp = /^[0-9a-z]+$/,
  zp = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/,
  Fp = /^[0-9a-vA-V]{20}$/,
  Bp = /^[A-Za-z0-9]{27}$/,
  Lp = /^[a-zA-Z0-9_-]{21}$/,
  Up =
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  jp =
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  ks = (e) =>
    e
      ? new RegExp(
          `^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`,
        )
      : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  Hp =
    /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
  Zp = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
function Vp() {
  return new RegExp(Zp, "u");
}
const Gp =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  Yp =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
  Jp =
    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
  Wp =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  Kp =
    /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
  $a = /^[A-Za-z0-9_-]*$/,
  Qp = /^https?$/,
  Xp = /^\+[1-9]\d{6,14}$/,
  Ma =
    "(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))",
  eh = new RegExp(`^${Ma}$`);
function qa(e) {
  const t = "(?:[01]\\d|2[0-3]):[0-5]\\d";
  return typeof e.precision == "number"
    ? e.precision === -1
      ? `${t}`
      : e.precision === 0
        ? `${t}:[0-5]\\d`
        : `${t}:[0-5]\\d\\.\\d{${e.precision}}`
    : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function th(e) {
  return new RegExp(`^${qa(e)}$`);
}
function oh(e) {
  const t = qa({ precision: e.precision }),
    n = ["Z"];
  (e.local && n.push(""),
    e.offset && n.push("([+-](?:[01]\\d|2[0-3]):[0-5]\\d)"));
  const o = `${t}(?:${n.join("|")})`;
  return new RegExp(`^${Ma}T(?:${o})$`);
}
const nh = (e) => {
    const t = e
      ? `[\\s\\S]{${(e == null ? void 0 : e.minimum) ?? 0},${(e == null ? void 0 : e.maximum) ?? ""}}`
      : "[\\s\\S]*";
    return new RegExp(`^${t}$`);
  },
  rh = /^-?\d+$/,
  za = /^-?\d+(?:\.\d+)?$/,
  sh = /^(?:true|false)$/i,
  ah = /^null$/i,
  ih = /^[^A-Z]*$/,
  ch = /^[^a-z]*$/,
  ce = g("$ZodCheck", (e, t) => {
    var n;
    (e._zod ?? (e._zod = {}),
      (e._zod.def = t),
      (n = e._zod).onattach ?? (n.onattach = []));
  }),
  Fa = { number: "number", bigint: "bigint", object: "date" },
  Ba = g("$ZodCheckLessThan", (e, t) => {
    ce.init(e, t);
    const n = Fa[typeof t.value];
    (e._zod.onattach.push((o) => {
      const r = o._zod.bag,
        s =
          (t.inclusive ? r.maximum : r.exclusiveMaximum) ??
          Number.POSITIVE_INFINITY;
      t.value < s &&
        (t.inclusive ? (r.maximum = t.value) : (r.exclusiveMaximum = t.value));
    }),
      (e._zod.check = (o) => {
        (t.inclusive ? o.value <= t.value : o.value < t.value) ||
          o.issues.push({
            origin: n,
            code: "too_big",
            maximum: typeof t.value == "object" ? t.value.getTime() : t.value,
            input: o.value,
            inclusive: t.inclusive,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  La = g("$ZodCheckGreaterThan", (e, t) => {
    ce.init(e, t);
    const n = Fa[typeof t.value];
    (e._zod.onattach.push((o) => {
      const r = o._zod.bag,
        s =
          (t.inclusive ? r.minimum : r.exclusiveMinimum) ??
          Number.NEGATIVE_INFINITY;
      t.value > s &&
        (t.inclusive ? (r.minimum = t.value) : (r.exclusiveMinimum = t.value));
    }),
      (e._zod.check = (o) => {
        (t.inclusive ? o.value >= t.value : o.value > t.value) ||
          o.issues.push({
            origin: n,
            code: "too_small",
            minimum: typeof t.value == "object" ? t.value.getTime() : t.value,
            input: o.value,
            inclusive: t.inclusive,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  lh = g("$ZodCheckMultipleOf", (e, t) => {
    (ce.init(e, t),
      e._zod.onattach.push((n) => {
        var o;
        (o = n._zod.bag).multipleOf ?? (o.multipleOf = t.value);
      }),
      (e._zod.check = (n) => {
        if (typeof n.value != typeof t.value)
          throw new Error("Cannot mix number and bigint in multiple_of check.");
        (typeof n.value == "bigint"
          ? n.value % t.value === BigInt(0)
          : up(n.value, t.value) === 0) ||
          n.issues.push({
            origin: typeof n.value,
            code: "not_multiple_of",
            divisor: t.value,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  dh = g("$ZodCheckNumberFormat", (e, t) => {
    var a;
    (ce.init(e, t), (t.format = t.format || "float64"));
    const n = (a = t.format) == null ? void 0 : a.includes("int"),
      o = n ? "int" : "number",
      [r, s] = bp[t.format];
    (e._zod.onattach.push((i) => {
      const c = i._zod.bag;
      ((c.format = t.format),
        (c.minimum = r),
        (c.maximum = s),
        n && (c.pattern = rh));
    }),
      (e._zod.check = (i) => {
        const c = i.value;
        if (n) {
          if (!Number.isInteger(c)) {
            i.issues.push({
              expected: o,
              format: t.format,
              code: "invalid_type",
              continue: !1,
              input: c,
              inst: e,
            });
            return;
          }
          if (!Number.isSafeInteger(c)) {
            c > 0
              ? i.issues.push({
                  input: c,
                  code: "too_big",
                  maximum: Number.MAX_SAFE_INTEGER,
                  note: "Integers must be within the safe integer range.",
                  inst: e,
                  origin: o,
                  inclusive: !0,
                  continue: !t.abort,
                })
              : i.issues.push({
                  input: c,
                  code: "too_small",
                  minimum: Number.MIN_SAFE_INTEGER,
                  note: "Integers must be within the safe integer range.",
                  inst: e,
                  origin: o,
                  inclusive: !0,
                  continue: !t.abort,
                });
            return;
          }
        }
        (c < r &&
          i.issues.push({
            origin: "number",
            input: c,
            code: "too_small",
            minimum: r,
            inclusive: !0,
            inst: e,
            continue: !t.abort,
          }),
          c > s &&
            i.issues.push({
              origin: "number",
              input: c,
              code: "too_big",
              maximum: s,
              inclusive: !0,
              inst: e,
              continue: !t.abort,
            }));
      }));
  }),
  uh = g("$ZodCheckMaxLength", (e, t) => {
    var n;
    (ce.init(e, t),
      (n = e._zod.def).when ??
        (n.when = (o) => {
          const r = o.value;
          return !Vn(r) && r.length !== void 0;
        }),
      e._zod.onattach.push((o) => {
        const r = o._zod.bag.maximum ?? Number.POSITIVE_INFINITY;
        t.maximum < r && (o._zod.bag.maximum = t.maximum);
      }),
      (e._zod.check = (o) => {
        const r = o.value;
        if (r.length <= t.maximum) return;
        const a = Yn(r);
        o.issues.push({
          origin: a,
          code: "too_big",
          maximum: t.maximum,
          inclusive: !0,
          input: r,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  ph = g("$ZodCheckMinLength", (e, t) => {
    var n;
    (ce.init(e, t),
      (n = e._zod.def).when ??
        (n.when = (o) => {
          const r = o.value;
          return !Vn(r) && r.length !== void 0;
        }),
      e._zod.onattach.push((o) => {
        const r = o._zod.bag.minimum ?? Number.NEGATIVE_INFINITY;
        t.minimum > r && (o._zod.bag.minimum = t.minimum);
      }),
      (e._zod.check = (o) => {
        const r = o.value;
        if (r.length >= t.minimum) return;
        const a = Yn(r);
        o.issues.push({
          origin: a,
          code: "too_small",
          minimum: t.minimum,
          inclusive: !0,
          input: r,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  hh = g("$ZodCheckLengthEquals", (e, t) => {
    var n;
    (ce.init(e, t),
      (n = e._zod.def).when ??
        (n.when = (o) => {
          const r = o.value;
          return !Vn(r) && r.length !== void 0;
        }),
      e._zod.onattach.push((o) => {
        const r = o._zod.bag;
        ((r.minimum = t.length), (r.maximum = t.length), (r.length = t.length));
      }),
      (e._zod.check = (o) => {
        const r = o.value,
          s = r.length;
        if (s === t.length) return;
        const a = Yn(r),
          i = s > t.length;
        o.issues.push({
          origin: a,
          ...(i
            ? { code: "too_big", maximum: t.length }
            : { code: "too_small", minimum: t.length }),
          inclusive: !0,
          exact: !0,
          input: o.value,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  Wo = g("$ZodCheckStringFormat", (e, t) => {
    var n, o;
    (ce.init(e, t),
      e._zod.onattach.push((r) => {
        const s = r._zod.bag;
        ((s.format = t.format),
          t.pattern &&
            (s.patterns ?? (s.patterns = new Set()),
            s.patterns.add(t.pattern)));
      }),
      t.pattern
        ? ((n = e._zod).check ??
          (n.check = (r) => {
            ((t.pattern.lastIndex = 0),
              !t.pattern.test(r.value) &&
                r.issues.push({
                  origin: "string",
                  code: "invalid_format",
                  format: t.format,
                  input: r.value,
                  ...(t.pattern ? { pattern: t.pattern.toString() } : {}),
                  inst: e,
                  continue: !t.abort,
                }));
          }))
        : ((o = e._zod).check ?? (o.check = () => {})));
  }),
  fh = g("$ZodCheckRegex", (e, t) => {
    (Wo.init(e, t),
      (e._zod.check = (n) => {
        ((t.pattern.lastIndex = 0),
          !t.pattern.test(n.value) &&
            n.issues.push({
              origin: "string",
              code: "invalid_format",
              format: "regex",
              input: n.value,
              pattern: t.pattern.toString(),
              inst: e,
              continue: !t.abort,
            }));
      }));
  }),
  mh = g("$ZodCheckLowerCase", (e, t) => {
    (t.pattern ?? (t.pattern = ih), Wo.init(e, t));
  }),
  bh = g("$ZodCheckUpperCase", (e, t) => {
    (t.pattern ?? (t.pattern = ch), Wo.init(e, t));
  }),
  yh = g("$ZodCheckIncludes", (e, t) => {
    ce.init(e, t);
    const n = bt(t.includes),
      o = new RegExp(
        typeof t.position == "number" ? `^.{${t.position}}${n}` : n,
      );
    ((t.pattern = o),
      e._zod.onattach.push((r) => {
        const s = r._zod.bag;
        (s.patterns ?? (s.patterns = new Set()), s.patterns.add(o));
      }),
      (e._zod.check = (r) => {
        r.value.includes(t.includes, t.position) ||
          r.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "includes",
            includes: t.includes,
            input: r.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  gh = g("$ZodCheckStartsWith", (e, t) => {
    ce.init(e, t);
    const n = new RegExp(`^${bt(t.prefix)}.*`);
    (t.pattern ?? (t.pattern = n),
      e._zod.onattach.push((o) => {
        const r = o._zod.bag;
        (r.patterns ?? (r.patterns = new Set()), r.patterns.add(n));
      }),
      (e._zod.check = (o) => {
        o.value.startsWith(t.prefix) ||
          o.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "starts_with",
            prefix: t.prefix,
            input: o.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  kh = g("$ZodCheckEndsWith", (e, t) => {
    ce.init(e, t);
    const n = new RegExp(`.*${bt(t.suffix)}$`);
    (t.pattern ?? (t.pattern = n),
      e._zod.onattach.push((o) => {
        const r = o._zod.bag;
        (r.patterns ?? (r.patterns = new Set()), r.patterns.add(n));
      }),
      (e._zod.check = (o) => {
        o.value.endsWith(t.suffix) ||
          o.issues.push({
            origin: "string",
            code: "invalid_format",
            format: "ends_with",
            suffix: t.suffix,
            input: o.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  wh = g("$ZodCheckOverwrite", (e, t) => {
    (ce.init(e, t),
      (e._zod.check = (n) => {
        n.value = t.tx(n.value);
      }));
  });
class _h {
  constructor(t = []) {
    ((this.content = []), (this.indent = 0), this && (this.args = t));
  }
  indented(t) {
    ((this.indent += 1), t(this), (this.indent -= 1));
  }
  write(t) {
    if (typeof t == "function") {
      (t(this, { execution: "sync" }), t(this, { execution: "async" }));
      return;
    }
    const o = t
        .split(
          `
`,
        )
        .filter((a) => a),
      r = Math.min(...o.map((a) => a.length - a.trimStart().length)),
      s = o.map((a) => a.slice(r)).map((a) => " ".repeat(this.indent * 2) + a);
    for (const a of s) this.content.push(a);
  }
  compile() {
    const t = Function,
      n = this == null ? void 0 : this.args,
      r = [
        ...((this == null ? void 0 : this.content) ?? [""]).map(
          (s) => `  ${s}`,
        ),
      ];
    return new t(
      ...n,
      r.join(`
`),
    );
  }
}
const vh = { major: 4, minor: 4, patch: 3 },
  G = g("$ZodType", (e, t) => {
    var r;
    var n;
    (e ?? (e = {}),
      (e._zod.def = t),
      (e._zod.bag = e._zod.bag || {}),
      (e._zod.version = vh));
    const o = [...(e._zod.def.checks ?? [])];
    e._zod.traits.has("$ZodCheck") && o.unshift(e);
    for (const s of o) for (const a of s._zod.onattach) a(e);
    if (o.length === 0)
      ((n = e._zod).deferred ?? (n.deferred = []),
        (r = e._zod.deferred) == null ||
          r.push(() => {
            e._zod.run = e._zod.parse;
          }));
    else {
      const s = (i, c, l) => {
          let d = rt(i),
            p;
          for (const h of c) {
            if (h._zod.def.when) {
              if (Sp(i) || !h._zod.def.when(i)) continue;
            } else if (d) continue;
            const f = i.issues.length,
              y = h._zod.check(i);
            if (y instanceof Promise && (l == null ? void 0 : l.async) === !1)
              throw new dt();
            if (p || y instanceof Promise)
              p = (p ?? Promise.resolve()).then(async () => {
                (await y, i.issues.length !== f && (d || (d = rt(i, f))));
              });
            else {
              if (i.issues.length === f) continue;
              d || (d = rt(i, f));
            }
          }
          return p ? p.then(() => i) : i;
        },
        a = (i, c, l) => {
          if (rt(i)) return ((i.aborted = !0), i);
          const d = s(c, o, l);
          if (d instanceof Promise) {
            if (l.async === !1) throw new dt();
            return d.then((p) => e._zod.parse(p, l));
          }
          return e._zod.parse(d, l);
        };
      e._zod.run = (i, c) => {
        if (c.skipChecks) return e._zod.parse(i, c);
        if (c.direction === "backward") {
          const d = e._zod.parse(
            { value: i.value, issues: [] },
            { ...c, skipChecks: !0 },
          );
          return d instanceof Promise ? d.then((p) => a(p, i, c)) : a(d, i, c);
        }
        const l = e._zod.parse(i, c);
        if (l instanceof Promise) {
          if (c.async === !1) throw new dt();
          return l.then((d) => s(d, o, c));
        }
        return s(l, o, c);
      };
    }
    L(e, "~standard", () => ({
      validate: (s) => {
        var a;
        try {
          const i = Na(e, s);
          return i.success
            ? { value: i.data }
            : { issues: (a = i.error) == null ? void 0 : a.issues };
        } catch {
          return Ap(e, s).then((c) => {
            var l;
            return c.success
              ? { value: c.data }
              : { issues: (l = c.error) == null ? void 0 : l.issues };
          });
        }
      },
      vendor: "zod",
      version: 1,
    }));
  }),
  Kn = g("$ZodString", (e, t) => {
    var n;
    (G.init(e, t),
      (e._zod.pattern =
        [
          ...(((n = e == null ? void 0 : e._zod.bag) == null
            ? void 0
            : n.patterns) ?? []),
        ].pop() ?? nh(e._zod.bag)),
      (e._zod.parse = (o, r) => {
        if (t.coerce)
          try {
            o.value = String(o.value);
          } catch {}
        return (
          typeof o.value == "string" ||
            o.issues.push({
              expected: "string",
              code: "invalid_type",
              input: o.value,
              inst: e,
            }),
          o
        );
      }));
  }),
  Y = g("$ZodStringFormat", (e, t) => {
    (Wo.init(e, t), Kn.init(e, t));
  }),
  Ih = g("$ZodGUID", (e, t) => {
    (t.pattern ?? (t.pattern = jp), Y.init(e, t));
  }),
  Sh = g("$ZodUUID", (e, t) => {
    if (t.version) {
      const o = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[
        t.version
      ];
      if (o === void 0) throw new Error(`Invalid UUID version: "${t.version}"`);
      t.pattern ?? (t.pattern = ks(o));
    } else t.pattern ?? (t.pattern = ks());
    Y.init(e, t);
  }),
  Dh = g("$ZodEmail", (e, t) => {
    (t.pattern ?? (t.pattern = Hp), Y.init(e, t));
  }),
  Th = g("$ZodURL", (e, t) => {
    (Y.init(e, t),
      (e._zod.check = (n) => {
        var o;
        try {
          const r = n.value.trim();
          if (
            !t.normalize &&
            ((o = t.protocol) == null ? void 0 : o.source) === Qp.source &&
            !/^https?:\/\//i.test(r)
          ) {
            n.issues.push({
              code: "invalid_format",
              format: "url",
              note: "Invalid URL format",
              input: n.value,
              inst: e,
              continue: !t.abort,
            });
            return;
          }
          const s = new URL(r);
          (t.hostname &&
            ((t.hostname.lastIndex = 0),
            t.hostname.test(s.hostname) ||
              n.issues.push({
                code: "invalid_format",
                format: "url",
                note: "Invalid hostname",
                pattern: t.hostname.source,
                input: n.value,
                inst: e,
                continue: !t.abort,
              })),
            t.protocol &&
              ((t.protocol.lastIndex = 0),
              t.protocol.test(
                s.protocol.endsWith(":") ? s.protocol.slice(0, -1) : s.protocol,
              ) ||
                n.issues.push({
                  code: "invalid_format",
                  format: "url",
                  note: "Invalid protocol",
                  pattern: t.protocol.source,
                  input: n.value,
                  inst: e,
                  continue: !t.abort,
                })),
            t.normalize ? (n.value = s.href) : (n.value = r));
          return;
        } catch {
          n.issues.push({
            code: "invalid_format",
            format: "url",
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
        }
      }));
  }),
  Ah = g("$ZodEmoji", (e, t) => {
    (t.pattern ?? (t.pattern = Vp()), Y.init(e, t));
  }),
  Rh = g("$ZodNanoID", (e, t) => {
    (t.pattern ?? (t.pattern = Lp), Y.init(e, t));
  }),
  Eh = g("$ZodCUID", (e, t) => {
    (t.pattern ?? (t.pattern = Mp), Y.init(e, t));
  }),
  Ph = g("$ZodCUID2", (e, t) => {
    (t.pattern ?? (t.pattern = qp), Y.init(e, t));
  }),
  Ch = g("$ZodULID", (e, t) => {
    (t.pattern ?? (t.pattern = zp), Y.init(e, t));
  }),
  xh = g("$ZodXID", (e, t) => {
    (t.pattern ?? (t.pattern = Fp), Y.init(e, t));
  }),
  Oh = g("$ZodKSUID", (e, t) => {
    (t.pattern ?? (t.pattern = Bp), Y.init(e, t));
  }),
  Nh = g("$ZodISODateTime", (e, t) => {
    (t.pattern ?? (t.pattern = oh(t)), Y.init(e, t));
  }),
  $h = g("$ZodISODate", (e, t) => {
    (t.pattern ?? (t.pattern = eh), Y.init(e, t));
  }),
  Mh = g("$ZodISOTime", (e, t) => {
    (t.pattern ?? (t.pattern = th(t)), Y.init(e, t));
  }),
  qh = g("$ZodISODuration", (e, t) => {
    (t.pattern ?? (t.pattern = Up), Y.init(e, t));
  }),
  zh = g("$ZodIPv4", (e, t) => {
    (t.pattern ?? (t.pattern = Gp), Y.init(e, t), (e._zod.bag.format = "ipv4"));
  }),
  Fh = g("$ZodIPv6", (e, t) => {
    (t.pattern ?? (t.pattern = Yp),
      Y.init(e, t),
      (e._zod.bag.format = "ipv6"),
      (e._zod.check = (n) => {
        try {
          new URL(`http://[${n.value}]`);
        } catch {
          n.issues.push({
            code: "invalid_format",
            format: "ipv6",
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
        }
      }));
  }),
  Bh = g("$ZodCIDRv4", (e, t) => {
    (t.pattern ?? (t.pattern = Jp), Y.init(e, t));
  }),
  Lh = g("$ZodCIDRv6", (e, t) => {
    (t.pattern ?? (t.pattern = Wp),
      Y.init(e, t),
      (e._zod.check = (n) => {
        const o = n.value.split("/");
        try {
          if (o.length !== 2) throw new Error();
          const [r, s] = o;
          if (!s) throw new Error();
          const a = Number(s);
          if (`${a}` !== s) throw new Error();
          if (a < 0 || a > 128) throw new Error();
          new URL(`http://[${r}]`);
        } catch {
          n.issues.push({
            code: "invalid_format",
            format: "cidrv6",
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
        }
      }));
  });
function Ua(e) {
  if (e === "") return !0;
  if (/\s/.test(e) || e.length % 4 !== 0) return !1;
  try {
    return (atob(e), !0);
  } catch {
    return !1;
  }
}
const Uh = g("$ZodBase64", (e, t) => {
  (t.pattern ?? (t.pattern = Kp),
    Y.init(e, t),
    (e._zod.bag.contentEncoding = "base64"),
    (e._zod.check = (n) => {
      Ua(n.value) ||
        n.issues.push({
          code: "invalid_format",
          format: "base64",
          input: n.value,
          inst: e,
          continue: !t.abort,
        });
    }));
});
function jh(e) {
  if (!$a.test(e)) return !1;
  const t = e.replace(/[-_]/g, (o) => (o === "-" ? "+" : "/")),
    n = t.padEnd(Math.ceil(t.length / 4) * 4, "=");
  return Ua(n);
}
const Hh = g("$ZodBase64URL", (e, t) => {
    (t.pattern ?? (t.pattern = $a),
      Y.init(e, t),
      (e._zod.bag.contentEncoding = "base64url"),
      (e._zod.check = (n) => {
        jh(n.value) ||
          n.issues.push({
            code: "invalid_format",
            format: "base64url",
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Zh = g("$ZodE164", (e, t) => {
    (t.pattern ?? (t.pattern = Xp), Y.init(e, t));
  });
function Vh(e, t = null) {
  try {
    const n = e.split(".");
    if (n.length !== 3) return !1;
    const [o] = n;
    if (!o) return !1;
    const r = JSON.parse(atob(o));
    return !(
      ("typ" in r && (r == null ? void 0 : r.typ) !== "JWT") ||
      !r.alg ||
      (t && (!("alg" in r) || r.alg !== t))
    );
  } catch {
    return !1;
  }
}
const Gh = g("$ZodJWT", (e, t) => {
    (Y.init(e, t),
      (e._zod.check = (n) => {
        Vh(n.value, t.alg) ||
          n.issues.push({
            code: "invalid_format",
            format: "jwt",
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  ja = g("$ZodNumber", (e, t) => {
    (G.init(e, t),
      (e._zod.pattern = e._zod.bag.pattern ?? za),
      (e._zod.parse = (n, o) => {
        if (t.coerce)
          try {
            n.value = Number(n.value);
          } catch {}
        const r = n.value;
        if (typeof r == "number" && !Number.isNaN(r) && Number.isFinite(r))
          return n;
        const s =
          typeof r == "number"
            ? Number.isNaN(r)
              ? "NaN"
              : Number.isFinite(r)
                ? void 0
                : "Infinity"
            : void 0;
        return (
          n.issues.push({
            expected: "number",
            code: "invalid_type",
            input: r,
            inst: e,
            ...(s ? { received: s } : {}),
          }),
          n
        );
      }));
  }),
  Yh = g("$ZodNumberFormat", (e, t) => {
    (dh.init(e, t), ja.init(e, t));
  }),
  Jh = g("$ZodBoolean", (e, t) => {
    (G.init(e, t),
      (e._zod.pattern = sh),
      (e._zod.parse = (n, o) => {
        if (t.coerce)
          try {
            n.value = !!n.value;
          } catch {}
        const r = n.value;
        return (
          typeof r == "boolean" ||
            n.issues.push({
              expected: "boolean",
              code: "invalid_type",
              input: r,
              inst: e,
            }),
          n
        );
      }));
  }),
  Wh = g("$ZodNull", (e, t) => {
    (G.init(e, t),
      (e._zod.pattern = ah),
      (e._zod.values = new Set([null])),
      (e._zod.parse = (n, o) => {
        const r = n.value;
        return (
          r === null ||
            n.issues.push({
              expected: "null",
              code: "invalid_type",
              input: r,
              inst: e,
            }),
          n
        );
      }));
  }),
  Kh = g("$ZodUnknown", (e, t) => {
    (G.init(e, t), (e._zod.parse = (n) => n));
  }),
  Qh = g("$ZodNever", (e, t) => {
    (G.init(e, t),
      (e._zod.parse = (n, o) => (
        n.issues.push({
          expected: "never",
          code: "invalid_type",
          input: n.value,
          inst: e,
        }),
        n
      )));
  });
function ws(e, t, n) {
  (e.issues.length && t.issues.push(...st(n, e.issues)),
    (t.value[n] = e.value));
}
const Xh = g("$ZodArray", (e, t) => {
  (G.init(e, t),
    (e._zod.parse = (n, o) => {
      const r = n.value;
      if (!Array.isArray(r))
        return (
          n.issues.push({
            expected: "array",
            code: "invalid_type",
            input: r,
            inst: e,
          }),
          n
        );
      n.value = Array(r.length);
      const s = [];
      for (let a = 0; a < r.length; a++) {
        const i = r[a],
          c = t.element._zod.run({ value: i, issues: [] }, o);
        c instanceof Promise ? s.push(c.then((l) => ws(l, n, a))) : ws(c, n, a);
      }
      return s.length ? Promise.all(s).then(() => n) : n;
    }));
});
function Po(e, t, n, o, r, s) {
  const a = n in o;
  if (e.issues.length) {
    if (r && s && !a) return;
    t.issues.push(...st(n, e.issues));
  }
  if (!a && !r) {
    e.issues.length ||
      t.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: void 0,
        path: [n],
      });
    return;
  }
  e.value === void 0 ? a && (t.value[n] = void 0) : (t.value[n] = e.value);
}
function Ha(e) {
  var o, r, s, a;
  const t = Object.keys(e.shape);
  for (const i of t)
    if (
      !(
        (a =
          (s =
            (r = (o = e.shape) == null ? void 0 : o[i]) == null
              ? void 0
              : r._zod) == null
            ? void 0
            : s.traits) != null && a.has("$ZodType")
      )
    )
      throw new Error(`Invalid element at key "${i}": expected a Zod schema`);
  const n = mp(e.shape);
  return {
    ...e,
    keys: t,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(n),
  };
}
function Za(e, t, n, o, r, s) {
  const a = [],
    i = r.keySet,
    c = r.catchall._zod,
    l = c.def.type,
    d = c.optin === "optional",
    p = c.optout === "optional";
  for (const h in t) {
    if (h === "__proto__" || i.has(h)) continue;
    if (l === "never") {
      a.push(h);
      continue;
    }
    const f = c.run({ value: t[h], issues: [] }, o);
    f instanceof Promise
      ? e.push(f.then((y) => Po(y, n, h, t, d, p)))
      : Po(f, n, h, t, d, p);
  }
  return (
    a.length &&
      n.issues.push({ code: "unrecognized_keys", keys: a, input: t, inst: s }),
    e.length ? Promise.all(e).then(() => n) : n
  );
}
const ef = g("$ZodObject", (e, t) => {
    G.init(e, t);
    const n = Object.getOwnPropertyDescriptor(t, "shape");
    if (!(n != null && n.get)) {
      const i = t.shape;
      Object.defineProperty(t, "shape", {
        get: () => {
          const c = { ...i };
          return (Object.defineProperty(t, "shape", { value: c }), c);
        },
      });
    }
    const o = Go(() => Ha(t));
    L(e._zod, "propValues", () => {
      const i = t.shape,
        c = {};
      for (const l in i) {
        const d = i[l]._zod;
        if (d.values) {
          c[l] ?? (c[l] = new Set());
          for (const p of d.values) c[l].add(p);
        }
      }
      return c;
    });
    const r = Zt,
      s = t.catchall;
    let a;
    e._zod.parse = (i, c) => {
      a ?? (a = o.value);
      const l = i.value;
      if (!r(l))
        return (
          i.issues.push({
            expected: "object",
            code: "invalid_type",
            input: l,
            inst: e,
          }),
          i
        );
      i.value = {};
      const d = [],
        p = a.shape;
      for (const h of a.keys) {
        const f = p[h],
          y = f._zod.optin === "optional",
          w = f._zod.optout === "optional",
          v = f._zod.run({ value: l[h], issues: [] }, c);
        v instanceof Promise
          ? d.push(v.then((I) => Po(I, i, h, l, y, w)))
          : Po(v, i, h, l, y, w);
      }
      return s
        ? Za(d, l, i, c, o.value, e)
        : d.length
          ? Promise.all(d).then(() => i)
          : i;
    };
  }),
  tf = g("$ZodObjectJIT", (e, t) => {
    ef.init(e, t);
    const n = e._zod.parse,
      o = Go(() => Ha(t)),
      r = (h) => {
        var A, D;
        const f = new _h(["shape", "payload", "ctx"]),
          y = o.value,
          w = (C) => {
            const P = gs(C);
            return `shape[${P}]._zod.run({ value: input[${P}], issues: [] }, ctx)`;
          };
        f.write("const input = payload.value;");
        const v = Object.create(null);
        let I = 0;
        for (const C of y.keys) v[C] = `key_${I++}`;
        f.write("const newResult = {};");
        for (const C of y.keys) {
          const P = v[C],
            E = gs(C),
            H = h[C],
            W =
              ((A = H == null ? void 0 : H._zod) == null ? void 0 : A.optin) ===
              "optional",
            re =
              ((D = H == null ? void 0 : H._zod) == null
                ? void 0
                : D.optout) === "optional";
          (f.write(`const ${P} = ${w(C)};`),
            W && re
              ? f.write(`
        if (${P}.issues.length) {
          if (${E} in input) {
            payload.issues = payload.issues.concat(${P}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${E}, ...iss.path] : [${E}]
            })));
          }
        }
        
        if (${P}.value === undefined) {
          if (${E} in input) {
            newResult[${E}] = undefined;
          }
        } else {
          newResult[${E}] = ${P}.value;
        }
        
      `)
              : W
                ? f.write(`
        if (${P}.issues.length) {
          payload.issues = payload.issues.concat(${P}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${E}, ...iss.path] : [${E}]
          })));
        }
        
        if (${P}.value === undefined) {
          if (${E} in input) {
            newResult[${E}] = undefined;
          }
        } else {
          newResult[${E}] = ${P}.value;
        }
        
      `)
                : f.write(`
        const ${P}_present = ${E} in input;
        if (${P}.issues.length) {
          payload.issues = payload.issues.concat(${P}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${E}, ...iss.path] : [${E}]
          })));
        }
        if (!${P}_present && !${P}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${E}]
          });
        }

        if (${P}_present) {
          if (${P}.value === undefined) {
            newResult[${E}] = undefined;
          } else {
            newResult[${E}] = ${P}.value;
          }
        }

      `));
        }
        (f.write("payload.value = newResult;"), f.write("return payload;"));
        const $ = f.compile();
        return (C, P) => $(h, C, P);
      };
    let s;
    const a = Zt,
      i = !Zn.jitless,
      l = i && hp.value,
      d = t.catchall;
    let p;
    e._zod.parse = (h, f) => {
      p ?? (p = o.value);
      const y = h.value;
      return a(y)
        ? i && l && (f == null ? void 0 : f.async) === !1 && f.jitless !== !0
          ? (s || (s = r(t.shape)),
            (h = s(h, f)),
            d ? Za([], y, h, f, p, e) : h)
          : n(h, f)
        : (h.issues.push({
            expected: "object",
            code: "invalid_type",
            input: y,
            inst: e,
          }),
          h);
    };
  });
function _s(e, t, n, o) {
  for (const s of e) if (s.issues.length === 0) return ((t.value = s.value), t);
  const r = e.filter((s) => !rt(s));
  return r.length === 1
    ? ((t.value = r[0].value), r[0])
    : (t.issues.push({
        code: "invalid_union",
        input: t.value,
        inst: n,
        errors: e.map((s) => s.issues.map((a) => Re(a, o, Ae()))),
      }),
      t);
}
const Va = g("$ZodUnion", (e, t) => {
    (G.init(e, t),
      L(e._zod, "optin", () =>
        t.options.some((o) => o._zod.optin === "optional")
          ? "optional"
          : void 0,
      ),
      L(e._zod, "optout", () =>
        t.options.some((o) => o._zod.optout === "optional")
          ? "optional"
          : void 0,
      ),
      L(e._zod, "values", () => {
        if (t.options.every((o) => o._zod.values))
          return new Set(t.options.flatMap((o) => Array.from(o._zod.values)));
      }),
      L(e._zod, "pattern", () => {
        if (t.options.every((o) => o._zod.pattern)) {
          const o = t.options.map((r) => r._zod.pattern);
          return new RegExp(`^(${o.map((r) => Gn(r.source)).join("|")})$`);
        }
      }));
    const n = t.options.length === 1 ? t.options[0]._zod.run : null;
    e._zod.parse = (o, r) => {
      if (n) return n(o, r);
      let s = !1;
      const a = [];
      for (const i of t.options) {
        const c = i._zod.run({ value: o.value, issues: [] }, r);
        if (c instanceof Promise) (a.push(c), (s = !0));
        else {
          if (c.issues.length === 0) return c;
          a.push(c);
        }
      }
      return s ? Promise.all(a).then((i) => _s(i, o, e, r)) : _s(a, o, e, r);
    };
  }),
  of = g("$ZodDiscriminatedUnion", (e, t) => {
    ((t.inclusive = !1), Va.init(e, t));
    const n = e._zod.parse;
    L(e._zod, "propValues", () => {
      const r = {};
      for (const s of t.options) {
        const a = s._zod.propValues;
        if (!a || Object.keys(a).length === 0)
          throw new Error(
            `Invalid discriminated union option at index "${t.options.indexOf(s)}"`,
          );
        for (const [i, c] of Object.entries(a)) {
          r[i] || (r[i] = new Set());
          for (const l of c) r[i].add(l);
        }
      }
      return r;
    });
    const o = Go(() => {
      var a;
      const r = t.options,
        s = new Map();
      for (const i of r) {
        const c = (a = i._zod.propValues) == null ? void 0 : a[t.discriminator];
        if (!c || c.size === 0)
          throw new Error(
            `Invalid discriminated union option at index "${t.options.indexOf(i)}"`,
          );
        for (const l of c) {
          if (s.has(l))
            throw new Error(`Duplicate discriminator value "${String(l)}"`);
          s.set(l, i);
        }
      }
      return s;
    });
    e._zod.parse = (r, s) => {
      const a = r.value;
      if (!Zt(a))
        return (
          r.issues.push({
            code: "invalid_type",
            expected: "object",
            input: a,
            inst: e,
          }),
          r
        );
      const i = o.value.get(a == null ? void 0 : a[t.discriminator]);
      return i
        ? i._zod.run(r, s)
        : t.unionFallback || s.direction === "backward"
          ? n(r, s)
          : (r.issues.push({
              code: "invalid_union",
              errors: [],
              note: "No matching discriminator",
              discriminator: t.discriminator,
              options: Array.from(o.value.keys()),
              input: a,
              path: [t.discriminator],
              inst: e,
            }),
            r);
    };
  }),
  nf = g("$ZodIntersection", (e, t) => {
    (G.init(e, t),
      (e._zod.parse = (n, o) => {
        const r = n.value,
          s = t.left._zod.run({ value: r, issues: [] }, o),
          a = t.right._zod.run({ value: r, issues: [] }, o);
        return s instanceof Promise || a instanceof Promise
          ? Promise.all([s, a]).then(([c, l]) => vs(n, c, l))
          : vs(n, s, a);
      }));
  });
function In(e, t) {
  if (e === t) return { valid: !0, data: e };
  if (e instanceof Date && t instanceof Date && +e == +t)
    return { valid: !0, data: e };
  if (mt(e) && mt(t)) {
    const n = Object.keys(t),
      o = Object.keys(e).filter((s) => n.indexOf(s) !== -1),
      r = { ...e, ...t };
    for (const s of o) {
      const a = In(e[s], t[s]);
      if (!a.valid)
        return { valid: !1, mergeErrorPath: [s, ...a.mergeErrorPath] };
      r[s] = a.data;
    }
    return { valid: !0, data: r };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return { valid: !1, mergeErrorPath: [] };
    const n = [];
    for (let o = 0; o < e.length; o++) {
      const r = e[o],
        s = t[o],
        a = In(r, s);
      if (!a.valid)
        return { valid: !1, mergeErrorPath: [o, ...a.mergeErrorPath] };
      n.push(a.data);
    }
    return { valid: !0, data: n };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function vs(e, t, n) {
  const o = new Map();
  let r;
  for (const i of t.issues)
    if (i.code === "unrecognized_keys") {
      r ?? (r = i);
      for (const c of i.keys) (o.has(c) || o.set(c, {}), (o.get(c).l = !0));
    } else e.issues.push(i);
  for (const i of n.issues)
    if (i.code === "unrecognized_keys")
      for (const c of i.keys) (o.has(c) || o.set(c, {}), (o.get(c).r = !0));
    else e.issues.push(i);
  const s = [...o].filter(([, i]) => i.l && i.r).map(([i]) => i);
  if ((s.length && r && e.issues.push({ ...r, keys: s }), rt(e))) return e;
  const a = In(t.value, n.value);
  if (!a.valid)
    throw new Error(
      `Unmergable intersection. Error path: ${JSON.stringify(a.mergeErrorPath)}`,
    );
  return ((e.value = a.data), e);
}
const rf = g("$ZodRecord", (e, t) => {
    (G.init(e, t),
      (e._zod.parse = (n, o) => {
        const r = n.value;
        if (!mt(r))
          return (
            n.issues.push({
              expected: "record",
              code: "invalid_type",
              input: r,
              inst: e,
            }),
            n
          );
        const s = [],
          a = t.keyType._zod.values;
        if (a) {
          n.value = {};
          const i = new Set();
          for (const l of a)
            if (
              typeof l == "string" ||
              typeof l == "number" ||
              typeof l == "symbol"
            ) {
              i.add(typeof l == "number" ? l.toString() : l);
              const d = t.keyType._zod.run({ value: l, issues: [] }, o);
              if (d instanceof Promise)
                throw new Error(
                  "Async schemas not supported in object keys currently",
                );
              if (d.issues.length) {
                n.issues.push({
                  code: "invalid_key",
                  origin: "record",
                  issues: d.issues.map((f) => Re(f, o, Ae())),
                  input: l,
                  path: [l],
                  inst: e,
                });
                continue;
              }
              const p = d.value,
                h = t.valueType._zod.run({ value: r[l], issues: [] }, o);
              h instanceof Promise
                ? s.push(
                    h.then((f) => {
                      (f.issues.length && n.issues.push(...st(l, f.issues)),
                        (n.value[p] = f.value));
                    }),
                  )
                : (h.issues.length && n.issues.push(...st(l, h.issues)),
                  (n.value[p] = h.value));
            }
          let c;
          for (const l in r) i.has(l) || ((c = c ?? []), c.push(l));
          c &&
            c.length > 0 &&
            n.issues.push({
              code: "unrecognized_keys",
              input: r,
              inst: e,
              keys: c,
            });
        } else {
          n.value = {};
          for (const i of Reflect.ownKeys(r)) {
            if (
              i === "__proto__" ||
              !Object.prototype.propertyIsEnumerable.call(r, i)
            )
              continue;
            let c = t.keyType._zod.run({ value: i, issues: [] }, o);
            if (c instanceof Promise)
              throw new Error(
                "Async schemas not supported in object keys currently",
              );
            if (typeof i == "string" && za.test(i) && c.issues.length) {
              const p = t.keyType._zod.run({ value: Number(i), issues: [] }, o);
              if (p instanceof Promise)
                throw new Error(
                  "Async schemas not supported in object keys currently",
                );
              p.issues.length === 0 && (c = p);
            }
            if (c.issues.length) {
              t.mode === "loose"
                ? (n.value[i] = r[i])
                : n.issues.push({
                    code: "invalid_key",
                    origin: "record",
                    issues: c.issues.map((p) => Re(p, o, Ae())),
                    input: i,
                    path: [i],
                    inst: e,
                  });
              continue;
            }
            const d = t.valueType._zod.run({ value: r[i], issues: [] }, o);
            d instanceof Promise
              ? s.push(
                  d.then((p) => {
                    (p.issues.length && n.issues.push(...st(i, p.issues)),
                      (n.value[c.value] = p.value));
                  }),
                )
              : (d.issues.length && n.issues.push(...st(i, d.issues)),
                (n.value[c.value] = d.value));
          }
        }
        return s.length ? Promise.all(s).then(() => n) : n;
      }));
  }),
  sf = g("$ZodEnum", (e, t) => {
    G.init(e, t);
    const n = Ra(t.entries),
      o = new Set(n);
    ((e._zod.values = o),
      (e._zod.pattern = new RegExp(
        `^(${n
          .filter((r) => fp.has(typeof r))
          .map((r) => (typeof r == "string" ? bt(r) : r.toString()))
          .join("|")})$`,
      )),
      (e._zod.parse = (r, s) => {
        const a = r.value;
        return (
          o.has(a) ||
            r.issues.push({
              code: "invalid_value",
              values: n,
              input: a,
              inst: e,
            }),
          r
        );
      }));
  }),
  af = g("$ZodLiteral", (e, t) => {
    if ((G.init(e, t), t.values.length === 0))
      throw new Error("Cannot create literal schema with no valid values");
    const n = new Set(t.values);
    ((e._zod.values = n),
      (e._zod.pattern = new RegExp(
        `^(${t.values.map((o) => (typeof o == "string" ? bt(o) : o ? bt(o.toString()) : String(o))).join("|")})$`,
      )),
      (e._zod.parse = (o, r) => {
        const s = o.value;
        return (
          n.has(s) ||
            o.issues.push({
              code: "invalid_value",
              values: t.values,
              input: s,
              inst: e,
            }),
          o
        );
      }));
  }),
  cf = g("$ZodTransform", (e, t) => {
    (G.init(e, t),
      (e._zod.optin = "optional"),
      (e._zod.parse = (n, o) => {
        if (o.direction === "backward") throw new Aa(e.constructor.name);
        const r = t.transform(n.value, n);
        if (o.async)
          return (r instanceof Promise ? r : Promise.resolve(r)).then(
            (a) => ((n.value = a), (n.fallback = !0), n),
          );
        if (r instanceof Promise) throw new dt();
        return ((n.value = r), (n.fallback = !0), n);
      }));
  });
function Is(e, t) {
  return t === void 0 && (e.issues.length || e.fallback)
    ? { issues: [], value: void 0 }
    : e;
}
const Ga = g("$ZodOptional", (e, t) => {
    (G.init(e, t),
      (e._zod.optin = "optional"),
      (e._zod.optout = "optional"),
      L(e._zod, "values", () =>
        t.innerType._zod.values
          ? new Set([...t.innerType._zod.values, void 0])
          : void 0,
      ),
      L(e._zod, "pattern", () => {
        const n = t.innerType._zod.pattern;
        return n ? new RegExp(`^(${Gn(n.source)})?$`) : void 0;
      }),
      (e._zod.parse = (n, o) => {
        if (t.innerType._zod.optin === "optional") {
          const r = n.value,
            s = t.innerType._zod.run(n, o);
          return s instanceof Promise ? s.then((a) => Is(a, r)) : Is(s, r);
        }
        return n.value === void 0 ? n : t.innerType._zod.run(n, o);
      }));
  }),
  lf = g("$ZodExactOptional", (e, t) => {
    (Ga.init(e, t),
      L(e._zod, "values", () => t.innerType._zod.values),
      L(e._zod, "pattern", () => t.innerType._zod.pattern),
      (e._zod.parse = (n, o) => t.innerType._zod.run(n, o)));
  }),
  df = g("$ZodNullable", (e, t) => {
    (G.init(e, t),
      L(e._zod, "optin", () => t.innerType._zod.optin),
      L(e._zod, "optout", () => t.innerType._zod.optout),
      L(e._zod, "pattern", () => {
        const n = t.innerType._zod.pattern;
        return n ? new RegExp(`^(${Gn(n.source)}|null)$`) : void 0;
      }),
      L(e._zod, "values", () =>
        t.innerType._zod.values
          ? new Set([...t.innerType._zod.values, null])
          : void 0,
      ),
      (e._zod.parse = (n, o) =>
        n.value === null ? n : t.innerType._zod.run(n, o)));
  }),
  uf = g("$ZodDefault", (e, t) => {
    (G.init(e, t),
      (e._zod.optin = "optional"),
      L(e._zod, "values", () => t.innerType._zod.values),
      (e._zod.parse = (n, o) => {
        if (o.direction === "backward") return t.innerType._zod.run(n, o);
        if (n.value === void 0) return ((n.value = t.defaultValue), n);
        const r = t.innerType._zod.run(n, o);
        return r instanceof Promise ? r.then((s) => Ss(s, t)) : Ss(r, t);
      }));
  });
function Ss(e, t) {
  return (e.value === void 0 && (e.value = t.defaultValue), e);
}
const pf = g("$ZodPrefault", (e, t) => {
    (G.init(e, t),
      (e._zod.optin = "optional"),
      L(e._zod, "values", () => t.innerType._zod.values),
      (e._zod.parse = (n, o) => (
        o.direction === "backward" ||
          (n.value === void 0 && (n.value = t.defaultValue)),
        t.innerType._zod.run(n, o)
      )));
  }),
  hf = g("$ZodNonOptional", (e, t) => {
    (G.init(e, t),
      L(e._zod, "values", () => {
        const n = t.innerType._zod.values;
        return n ? new Set([...n].filter((o) => o !== void 0)) : void 0;
      }),
      (e._zod.parse = (n, o) => {
        const r = t.innerType._zod.run(n, o);
        return r instanceof Promise ? r.then((s) => Ds(s, e)) : Ds(r, e);
      }));
  });
function Ds(e, t) {
  return (
    !e.issues.length &&
      e.value === void 0 &&
      e.issues.push({
        code: "invalid_type",
        expected: "nonoptional",
        input: e.value,
        inst: t,
      }),
    e
  );
}
const ff = g("$ZodCatch", (e, t) => {
    (G.init(e, t),
      (e._zod.optin = "optional"),
      L(e._zod, "optout", () => t.innerType._zod.optout),
      L(e._zod, "values", () => t.innerType._zod.values),
      (e._zod.parse = (n, o) => {
        if (o.direction === "backward") return t.innerType._zod.run(n, o);
        const r = t.innerType._zod.run(n, o);
        return r instanceof Promise
          ? r.then(
              (s) => (
                (n.value = s.value),
                s.issues.length &&
                  ((n.value = t.catchValue({
                    ...n,
                    error: { issues: s.issues.map((a) => Re(a, o, Ae())) },
                    input: n.value,
                  })),
                  (n.issues = []),
                  (n.fallback = !0)),
                n
              ),
            )
          : ((n.value = r.value),
            r.issues.length &&
              ((n.value = t.catchValue({
                ...n,
                error: { issues: r.issues.map((s) => Re(s, o, Ae())) },
                input: n.value,
              })),
              (n.issues = []),
              (n.fallback = !0)),
            n);
      }));
  }),
  Ya = g("$ZodPipe", (e, t) => {
    (G.init(e, t),
      L(e._zod, "values", () => t.in._zod.values),
      L(e._zod, "optin", () => t.in._zod.optin),
      L(e._zod, "optout", () => t.out._zod.optout),
      L(e._zod, "propValues", () => t.in._zod.propValues),
      (e._zod.parse = (n, o) => {
        if (o.direction === "backward") {
          const s = t.out._zod.run(n, o);
          return s instanceof Promise
            ? s.then((a) => mo(a, t.in, o))
            : mo(s, t.in, o);
        }
        const r = t.in._zod.run(n, o);
        return r instanceof Promise
          ? r.then((s) => mo(s, t.out, o))
          : mo(r, t.out, o);
      }));
  });
function mo(e, t, n) {
  return e.issues.length
    ? ((e.aborted = !0), e)
    : t._zod.run({ value: e.value, issues: e.issues, fallback: e.fallback }, n);
}
const mf = g("$ZodPreprocess", (e, t) => {
    Ya.init(e, t);
  }),
  bf = g("$ZodReadonly", (e, t) => {
    (G.init(e, t),
      L(e._zod, "propValues", () => t.innerType._zod.propValues),
      L(e._zod, "values", () => t.innerType._zod.values),
      L(e._zod, "optin", () => {
        var n, o;
        return (o = (n = t.innerType) == null ? void 0 : n._zod) == null
          ? void 0
          : o.optin;
      }),
      L(e._zod, "optout", () => {
        var n, o;
        return (o = (n = t.innerType) == null ? void 0 : n._zod) == null
          ? void 0
          : o.optout;
      }),
      (e._zod.parse = (n, o) => {
        if (o.direction === "backward") return t.innerType._zod.run(n, o);
        const r = t.innerType._zod.run(n, o);
        return r instanceof Promise ? r.then(Ts) : Ts(r);
      }));
  });
function Ts(e) {
  return ((e.value = Object.freeze(e.value)), e);
}
const yf = g("$ZodCustom", (e, t) => {
  (ce.init(e, t),
    G.init(e, t),
    (e._zod.parse = (n, o) => n),
    (e._zod.check = (n) => {
      const o = n.value,
        r = t.fn(o);
      if (r instanceof Promise) return r.then((s) => As(s, n, o, e));
      As(r, n, o, e);
    }));
});
function As(e, t, n, o) {
  if (!e) {
    const r = {
      code: "custom",
      input: n,
      inst: o,
      path: [...(o._zod.def.path ?? [])],
      continue: !o._zod.def.abort,
    };
    (o._zod.def.params && (r.params = o._zod.def.params), t.issues.push(Vt(r)));
  }
}
var Rs;
class gf {
  constructor() {
    ((this._map = new WeakMap()), (this._idmap = new Map()));
  }
  add(t, ...n) {
    const o = n[0];
    return (
      this._map.set(t, o),
      o && typeof o == "object" && "id" in o && this._idmap.set(o.id, t),
      this
    );
  }
  clear() {
    return ((this._map = new WeakMap()), (this._idmap = new Map()), this);
  }
  remove(t) {
    const n = this._map.get(t);
    return (
      n && typeof n == "object" && "id" in n && this._idmap.delete(n.id),
      this._map.delete(t),
      this
    );
  }
  get(t) {
    const n = t._zod.parent;
    if (n) {
      const o = { ...(this.get(n) ?? {}) };
      delete o.id;
      const r = { ...o, ...this._map.get(t) };
      return Object.keys(r).length ? r : void 0;
    }
    return this._map.get(t);
  }
  has(t) {
    return this._map.has(t);
  }
}
function kf() {
  return new gf();
}
(Rs = globalThis).__zod_globalRegistry ?? (Rs.__zod_globalRegistry = kf());
const qt = globalThis.__zod_globalRegistry;
function wf(e, t) {
  return new e({ type: "string", ...R(t) });
}
function _f(e, t) {
  return new e({
    type: "string",
    format: "email",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function Es(e, t) {
  return new e({
    type: "string",
    format: "guid",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function vf(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function If(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v4",
    ...R(t),
  });
}
function Sf(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v6",
    ...R(t),
  });
}
function Df(e, t) {
  return new e({
    type: "string",
    format: "uuid",
    check: "string_format",
    abort: !1,
    version: "v7",
    ...R(t),
  });
}
function Tf(e, t) {
  return new e({
    type: "string",
    format: "url",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function Af(e, t) {
  return new e({
    type: "string",
    format: "emoji",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function Rf(e, t) {
  return new e({
    type: "string",
    format: "nanoid",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function Ef(e, t) {
  return new e({
    type: "string",
    format: "cuid",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function Pf(e, t) {
  return new e({
    type: "string",
    format: "cuid2",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function Cf(e, t) {
  return new e({
    type: "string",
    format: "ulid",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function xf(e, t) {
  return new e({
    type: "string",
    format: "xid",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function Of(e, t) {
  return new e({
    type: "string",
    format: "ksuid",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function Nf(e, t) {
  return new e({
    type: "string",
    format: "ipv4",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function $f(e, t) {
  return new e({
    type: "string",
    format: "ipv6",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function Mf(e, t) {
  return new e({
    type: "string",
    format: "cidrv4",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function qf(e, t) {
  return new e({
    type: "string",
    format: "cidrv6",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function zf(e, t) {
  return new e({
    type: "string",
    format: "base64",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function Ff(e, t) {
  return new e({
    type: "string",
    format: "base64url",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function Bf(e, t) {
  return new e({
    type: "string",
    format: "e164",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function Lf(e, t) {
  return new e({
    type: "string",
    format: "jwt",
    check: "string_format",
    abort: !1,
    ...R(t),
  });
}
function Uf(e, t) {
  return new e({
    type: "string",
    format: "datetime",
    check: "string_format",
    offset: !1,
    local: !1,
    precision: null,
    ...R(t),
  });
}
function jf(e, t) {
  return new e({
    type: "string",
    format: "date",
    check: "string_format",
    ...R(t),
  });
}
function Hf(e, t) {
  return new e({
    type: "string",
    format: "time",
    check: "string_format",
    precision: null,
    ...R(t),
  });
}
function Zf(e, t) {
  return new e({
    type: "string",
    format: "duration",
    check: "string_format",
    ...R(t),
  });
}
function Vf(e, t) {
  return new e({ type: "number", checks: [], ...R(t) });
}
function Gf(e, t) {
  return new e({
    type: "number",
    check: "number_format",
    abort: !1,
    format: "safeint",
    ...R(t),
  });
}
function Yf(e, t) {
  return new e({ type: "boolean", ...R(t) });
}
function Jf(e, t) {
  return new e({ type: "null", ...R(t) });
}
function Wf(e) {
  return new e({ type: "unknown" });
}
function Kf(e, t) {
  return new e({ type: "never", ...R(t) });
}
function Ps(e, t) {
  return new Ba({ check: "less_than", ...R(t), value: e, inclusive: !1 });
}
function dn(e, t) {
  return new Ba({ check: "less_than", ...R(t), value: e, inclusive: !0 });
}
function Cs(e, t) {
  return new La({ check: "greater_than", ...R(t), value: e, inclusive: !1 });
}
function un(e, t) {
  return new La({ check: "greater_than", ...R(t), value: e, inclusive: !0 });
}
function xs(e, t) {
  return new lh({ check: "multiple_of", ...R(t), value: e });
}
function Ja(e, t) {
  return new uh({ check: "max_length", ...R(t), maximum: e });
}
function Co(e, t) {
  return new ph({ check: "min_length", ...R(t), minimum: e });
}
function Wa(e, t) {
  return new hh({ check: "length_equals", ...R(t), length: e });
}
function Qf(e, t) {
  return new fh({
    check: "string_format",
    format: "regex",
    ...R(t),
    pattern: e,
  });
}
function Xf(e) {
  return new mh({ check: "string_format", format: "lowercase", ...R(e) });
}
function em(e) {
  return new bh({ check: "string_format", format: "uppercase", ...R(e) });
}
function tm(e, t) {
  return new yh({
    check: "string_format",
    format: "includes",
    ...R(t),
    includes: e,
  });
}
function om(e, t) {
  return new gh({
    check: "string_format",
    format: "starts_with",
    ...R(t),
    prefix: e,
  });
}
function nm(e, t) {
  return new kh({
    check: "string_format",
    format: "ends_with",
    ...R(t),
    suffix: e,
  });
}
function At(e) {
  return new wh({ check: "overwrite", tx: e });
}
function rm(e) {
  return At((t) => t.normalize(e));
}
function sm() {
  return At((e) => e.trim());
}
function am() {
  return At((e) => e.toLowerCase());
}
function im() {
  return At((e) => e.toUpperCase());
}
function cm() {
  return At((e) => pp(e));
}
function lm(e, t, n) {
  return new e({ type: "array", element: t, ...R(n) });
}
function dm(e, t, n) {
  const o = R(n);
  return (
    o.abort ?? (o.abort = !0),
    new e({ type: "custom", check: "custom", fn: t, ...o })
  );
}
function um(e, t, n) {
  return new e({ type: "custom", check: "custom", fn: t, ...R(n) });
}
function pm(e, t) {
  const n = hm(
    (o) => (
      (o.addIssue = (r) => {
        if (typeof r == "string") o.issues.push(Vt(r, o.value, n._zod.def));
        else {
          const s = r;
          (s.fatal && (s.continue = !1),
            s.code ?? (s.code = "custom"),
            s.input ?? (s.input = o.value),
            s.inst ?? (s.inst = n),
            s.continue ?? (s.continue = !n._zod.def.abort),
            o.issues.push(Vt(s)));
        }
      }),
      e(o.value, o)
    ),
    t,
  );
  return n;
}
function hm(e, t) {
  const n = new ce({ check: "custom", ...R(t) });
  return ((n._zod.check = e), n);
}
function xo(e) {
  let t = (e == null ? void 0 : e.target) ?? "draft-2020-12";
  return (
    t === "draft-4" && (t = "draft-04"),
    t === "draft-7" && (t = "draft-07"),
    {
      processors: e.processors ?? {},
      metadataRegistry: (e == null ? void 0 : e.metadata) ?? qt,
      target: t,
      unrepresentable: (e == null ? void 0 : e.unrepresentable) ?? "throw",
      override: (e == null ? void 0 : e.override) ?? (() => {}),
      io: (e == null ? void 0 : e.io) ?? "output",
      counter: 0,
      seen: new Map(),
      cycles: (e == null ? void 0 : e.cycles) ?? "ref",
      reused: (e == null ? void 0 : e.reused) ?? "inline",
      external: (e == null ? void 0 : e.external) ?? void 0,
    }
  );
}
function Z(e, t, n = { path: [], schemaPath: [] }) {
  var d, p;
  var o;
  const r = e._zod.def,
    s = t.seen.get(e);
  if (s)
    return (
      s.count++,
      n.schemaPath.includes(e) && (s.cycle = n.path),
      s.schema
    );
  const a = { schema: {}, count: 1, cycle: void 0, path: n.path };
  t.seen.set(e, a);
  const i = (p = (d = e._zod).toJSONSchema) == null ? void 0 : p.call(d);
  if (i) a.schema = i;
  else {
    const h = { ...n, schemaPath: [...n.schemaPath, e], path: n.path };
    if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, a.schema, h);
    else {
      const y = a.schema,
        w = t.processors[r.type];
      if (!w)
        throw new Error(
          `[toJSONSchema]: Non-representable type encountered: ${r.type}`,
        );
      w(e, t, y, h);
    }
    const f = e._zod.parent;
    f && (a.ref || (a.ref = f), Z(f, t, h), (t.seen.get(f).isParent = !0));
  }
  const c = t.metadataRegistry.get(e);
  return (
    c && Object.assign(a.schema, c),
    t.io === "input" &&
      se(e) &&
      (delete a.schema.examples, delete a.schema.default),
    t.io === "input" &&
      "_prefault" in a.schema &&
      ((o = a.schema).default ?? (o.default = a.schema._prefault)),
    delete a.schema._prefault,
    t.seen.get(e).schema
  );
}
function Oo(e, t) {
  var a, i, c, l;
  const n = e.seen.get(t);
  if (!n) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const o = new Map();
  for (const d of e.seen.entries()) {
    const p = (a = e.metadataRegistry.get(d[0])) == null ? void 0 : a.id;
    if (p) {
      const h = o.get(p);
      if (h && h !== d[0])
        throw new Error(
          `Duplicate schema id "${p}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`,
        );
      o.set(p, d[0]);
    }
  }
  const r = (d) => {
      var w;
      const p = e.target === "draft-2020-12" ? "$defs" : "definitions";
      if (e.external) {
        const v = (w = e.external.registry.get(d[0])) == null ? void 0 : w.id,
          I = e.external.uri ?? ((A) => A);
        if (v) return { ref: I(v) };
        const $ = d[1].defId ?? d[1].schema.id ?? `schema${e.counter++}`;
        return (
          (d[1].defId = $),
          { defId: $, ref: `${I("__shared")}#/${p}/${$}` }
        );
      }
      if (d[1] === n) return { ref: "#" };
      const f = `#/${p}/`,
        y = d[1].schema.id ?? `__schema${e.counter++}`;
      return { defId: y, ref: f + y };
    },
    s = (d) => {
      if (d[1].schema.$ref) return;
      const p = d[1],
        { ref: h, defId: f } = r(d);
      ((p.def = { ...p.schema }), f && (p.defId = f));
      const y = p.schema;
      for (const w in y) delete y[w];
      y.$ref = h;
    };
  if (e.cycles === "throw")
    for (const d of e.seen.entries()) {
      const p = d[1];
      if (p.cycle)
        throw new Error(`Cycle detected: #/${(i = p.cycle) == null ? void 0 : i.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (const d of e.seen.entries()) {
    const p = d[1];
    if (t === d[0]) {
      s(d);
      continue;
    }
    if (e.external) {
      const f = (c = e.external.registry.get(d[0])) == null ? void 0 : c.id;
      if (t !== d[0] && f) {
        s(d);
        continue;
      }
    }
    if ((l = e.metadataRegistry.get(d[0])) == null ? void 0 : l.id) {
      s(d);
      continue;
    }
    if (p.cycle) {
      s(d);
      continue;
    }
    if (p.count > 1 && e.reused === "ref") {
      s(d);
      continue;
    }
  }
}
function No(e, t) {
  var i, c, l, d;
  const n = e.seen.get(t);
  if (!n) throw new Error("Unprocessed schema. This is a bug in Zod.");
  const o = (p) => {
    const h = e.seen.get(p);
    if (h.ref === null) return;
    const f = h.def ?? h.schema,
      y = { ...f },
      w = h.ref;
    if (((h.ref = null), w)) {
      o(w);
      const I = e.seen.get(w),
        $ = I.schema;
      if (
        ($.$ref &&
        (e.target === "draft-07" ||
          e.target === "draft-04" ||
          e.target === "openapi-3.0")
          ? ((f.allOf = f.allOf ?? []), f.allOf.push($))
          : Object.assign(f, $),
        Object.assign(f, y),
        p._zod.parent === w)
      )
        for (const D in f)
          D === "$ref" || D === "allOf" || D in y || delete f[D];
      if ($.$ref && I.def)
        for (const D in f)
          D === "$ref" ||
            D === "allOf" ||
            (D in I.def &&
              JSON.stringify(f[D]) === JSON.stringify(I.def[D]) &&
              delete f[D]);
    }
    const v = p._zod.parent;
    if (v && v !== w) {
      o(v);
      const I = e.seen.get(v);
      if (I != null && I.schema.$ref && ((f.$ref = I.schema.$ref), I.def))
        for (const $ in f)
          $ === "$ref" ||
            $ === "allOf" ||
            ($ in I.def &&
              JSON.stringify(f[$]) === JSON.stringify(I.def[$]) &&
              delete f[$]);
    }
    e.override({ zodSchema: p, jsonSchema: f, path: h.path ?? [] });
  };
  for (const p of [...e.seen.entries()].reverse()) o(p[0]);
  const r = {};
  if (
    (e.target === "draft-2020-12"
      ? (r.$schema = "https://json-schema.org/draft/2020-12/schema")
      : e.target === "draft-07"
        ? (r.$schema = "http://json-schema.org/draft-07/schema#")
        : e.target === "draft-04"
          ? (r.$schema = "http://json-schema.org/draft-04/schema#")
          : e.target,
    (i = e.external) != null && i.uri)
  ) {
    const p = (c = e.external.registry.get(t)) == null ? void 0 : c.id;
    if (!p) throw new Error("Schema is missing an `id` property");
    r.$id = e.external.uri(p);
  }
  Object.assign(r, n.def ?? n.schema);
  const s = (l = e.metadataRegistry.get(t)) == null ? void 0 : l.id;
  s !== void 0 && r.id === s && delete r.id;
  const a = ((d = e.external) == null ? void 0 : d.defs) ?? {};
  for (const p of e.seen.entries()) {
    const h = p[1];
    h.def &&
      h.defId &&
      (h.def.id === h.defId && delete h.def.id, (a[h.defId] = h.def));
  }
  e.external ||
    (Object.keys(a).length > 0 &&
      (e.target === "draft-2020-12" ? (r.$defs = a) : (r.definitions = a)));
  try {
    const p = JSON.parse(JSON.stringify(r));
    return (
      Object.defineProperty(p, "~standard", {
        value: {
          ...t["~standard"],
          jsonSchema: {
            input: $o(t, "input", e.processors),
            output: $o(t, "output", e.processors),
          },
        },
        enumerable: !1,
        writable: !1,
      }),
      p
    );
  } catch {
    throw new Error("Error converting schema to JSON.");
  }
}
function se(e, t) {
  const n = t ?? { seen: new Set() };
  if (n.seen.has(e)) return !1;
  n.seen.add(e);
  const o = e._zod.def;
  if (o.type === "transform") return !0;
  if (o.type === "array") return se(o.element, n);
  if (o.type === "set") return se(o.valueType, n);
  if (o.type === "lazy") return se(o.getter(), n);
  if (
    o.type === "promise" ||
    o.type === "optional" ||
    o.type === "nonoptional" ||
    o.type === "nullable" ||
    o.type === "readonly" ||
    o.type === "default" ||
    o.type === "prefault"
  )
    return se(o.innerType, n);
  if (o.type === "intersection") return se(o.left, n) || se(o.right, n);
  if (o.type === "record" || o.type === "map")
    return se(o.keyType, n) || se(o.valueType, n);
  if (o.type === "pipe")
    return e._zod.traits.has("$ZodCodec") ? !0 : se(o.in, n) || se(o.out, n);
  if (o.type === "object") {
    for (const r in o.shape) if (se(o.shape[r], n)) return !0;
    return !1;
  }
  if (o.type === "union") {
    for (const r of o.options) if (se(r, n)) return !0;
    return !1;
  }
  if (o.type === "tuple") {
    for (const r of o.items) if (se(r, n)) return !0;
    return !!(o.rest && se(o.rest, n));
  }
  return !1;
}
const fm =
    (e, t = {}) =>
    (n) => {
      const o = xo({ ...n, processors: t });
      return (Z(e, o), Oo(o, e), No(o, e));
    },
  $o =
    (e, t, n = {}) =>
    (o) => {
      const { libraryOptions: r, target: s } = o ?? {},
        a = xo({ ...(r ?? {}), target: s, io: t, processors: n });
      return (Z(e, a), Oo(a, e), No(a, e));
    },
  mm = {
    guid: "uuid",
    url: "uri",
    datetime: "date-time",
    json_string: "json-string",
    regex: "",
  },
  Ka = (e, t, n, o) => {
    const r = n;
    r.type = "string";
    const {
      minimum: s,
      maximum: a,
      format: i,
      patterns: c,
      contentEncoding: l,
    } = e._zod.bag;
    if (
      (typeof s == "number" && (r.minLength = s),
      typeof a == "number" && (r.maxLength = a),
      i &&
        ((r.format = mm[i] ?? i),
        r.format === "" && delete r.format,
        i === "time" && delete r.format),
      l && (r.contentEncoding = l),
      c && c.size > 0)
    ) {
      const d = [...c];
      d.length === 1
        ? (r.pattern = d[0].source)
        : d.length > 1 &&
          (r.allOf = [
            ...d.map((p) => ({
              ...(t.target === "draft-07" ||
              t.target === "draft-04" ||
              t.target === "openapi-3.0"
                ? { type: "string" }
                : {}),
              pattern: p.source,
            })),
          ]);
    }
  },
  Qa = (e, t, n, o) => {
    const r = n,
      {
        minimum: s,
        maximum: a,
        format: i,
        multipleOf: c,
        exclusiveMaximum: l,
        exclusiveMinimum: d,
      } = e._zod.bag;
    typeof i == "string" && i.includes("int")
      ? (r.type = "integer")
      : (r.type = "number");
    const p = typeof d == "number" && d >= (s ?? Number.NEGATIVE_INFINITY),
      h = typeof l == "number" && l <= (a ?? Number.POSITIVE_INFINITY),
      f = t.target === "draft-04" || t.target === "openapi-3.0";
    (p
      ? f
        ? ((r.minimum = d), (r.exclusiveMinimum = !0))
        : (r.exclusiveMinimum = d)
      : typeof s == "number" && (r.minimum = s),
      h
        ? f
          ? ((r.maximum = l), (r.exclusiveMaximum = !0))
          : (r.exclusiveMaximum = l)
        : typeof a == "number" && (r.maximum = a),
      typeof c == "number" && (r.multipleOf = c));
  },
  Xa = (e, t, n, o) => {
    n.type = "boolean";
  },
  bm = (e, t, n, o) => {
    if (t.unrepresentable === "throw")
      throw new Error("BigInt cannot be represented in JSON Schema");
  },
  ym = (e, t, n, o) => {
    if (t.unrepresentable === "throw")
      throw new Error("Symbols cannot be represented in JSON Schema");
  },
  ei = (e, t, n, o) => {
    t.target === "openapi-3.0"
      ? ((n.type = "string"), (n.nullable = !0), (n.enum = [null]))
      : (n.type = "null");
  },
  gm = (e, t, n, o) => {
    if (t.unrepresentable === "throw")
      throw new Error("Undefined cannot be represented in JSON Schema");
  },
  km = (e, t, n, o) => {
    if (t.unrepresentable === "throw")
      throw new Error("Void cannot be represented in JSON Schema");
  },
  ti = (e, t, n, o) => {
    n.not = {};
  },
  wm = (e, t, n, o) => {},
  oi = (e, t, n, o) => {},
  _m = (e, t, n, o) => {
    if (t.unrepresentable === "throw")
      throw new Error("Date cannot be represented in JSON Schema");
  },
  ni = (e, t, n, o) => {
    const r = e._zod.def,
      s = Ra(r.entries);
    (s.every((a) => typeof a == "number") && (n.type = "number"),
      s.every((a) => typeof a == "string") && (n.type = "string"),
      (n.enum = s));
  },
  ri = (e, t, n, o) => {
    const r = e._zod.def,
      s = [];
    for (const a of r.values)
      if (a === void 0) {
        if (t.unrepresentable === "throw")
          throw new Error(
            "Literal `undefined` cannot be represented in JSON Schema",
          );
      } else if (typeof a == "bigint") {
        if (t.unrepresentable === "throw")
          throw new Error(
            "BigInt literals cannot be represented in JSON Schema",
          );
        s.push(Number(a));
      } else s.push(a);
    if (s.length !== 0)
      if (s.length === 1) {
        const a = s[0];
        ((n.type = a === null ? "null" : typeof a),
          t.target === "draft-04" || t.target === "openapi-3.0"
            ? (n.enum = [a])
            : (n.const = a));
      } else
        (s.every((a) => typeof a == "number") && (n.type = "number"),
          s.every((a) => typeof a == "string") && (n.type = "string"),
          s.every((a) => typeof a == "boolean") && (n.type = "boolean"),
          s.every((a) => a === null) && (n.type = "null"),
          (n.enum = s));
  },
  vm = (e, t, n, o) => {
    if (t.unrepresentable === "throw")
      throw new Error("NaN cannot be represented in JSON Schema");
  },
  Im = (e, t, n, o) => {
    const r = n,
      s = e._zod.pattern;
    if (!s) throw new Error("Pattern not found in template literal");
    ((r.type = "string"), (r.pattern = s.source));
  },
  Sm = (e, t, n, o) => {
    const r = n,
      s = { type: "string", format: "binary", contentEncoding: "binary" },
      { minimum: a, maximum: i, mime: c } = e._zod.bag;
    (a !== void 0 && (s.minLength = a),
      i !== void 0 && (s.maxLength = i),
      c
        ? c.length === 1
          ? ((s.contentMediaType = c[0]), Object.assign(r, s))
          : (Object.assign(r, s),
            (r.anyOf = c.map((l) => ({ contentMediaType: l }))))
        : Object.assign(r, s));
  },
  Dm = (e, t, n, o) => {
    n.type = "boolean";
  },
  si = (e, t, n, o) => {
    if (t.unrepresentable === "throw")
      throw new Error("Custom types cannot be represented in JSON Schema");
  },
  Tm = (e, t, n, o) => {
    if (t.unrepresentable === "throw")
      throw new Error("Function types cannot be represented in JSON Schema");
  },
  ai = (e, t, n, o) => {
    if (t.unrepresentable === "throw")
      throw new Error("Transforms cannot be represented in JSON Schema");
  },
  Am = (e, t, n, o) => {
    if (t.unrepresentable === "throw")
      throw new Error("Map cannot be represented in JSON Schema");
  },
  Rm = (e, t, n, o) => {
    if (t.unrepresentable === "throw")
      throw new Error("Set cannot be represented in JSON Schema");
  },
  ii = (e, t, n, o) => {
    const r = n,
      s = e._zod.def,
      { minimum: a, maximum: i } = e._zod.bag;
    (typeof a == "number" && (r.minItems = a),
      typeof i == "number" && (r.maxItems = i),
      (r.type = "array"),
      (r.items = Z(s.element, t, { ...o, path: [...o.path, "items"] })));
  },
  ci = (e, t, n, o) => {
    var l;
    const r = n,
      s = e._zod.def;
    ((r.type = "object"), (r.properties = {}));
    const a = s.shape;
    for (const d in a)
      r.properties[d] = Z(a[d], t, {
        ...o,
        path: [...o.path, "properties", d],
      });
    const i = new Set(Object.keys(a)),
      c = new Set(
        [...i].filter((d) => {
          const p = s.shape[d]._zod;
          return t.io === "input" ? p.optin === void 0 : p.optout === void 0;
        }),
      );
    (c.size > 0 && (r.required = Array.from(c)),
      ((l = s.catchall) == null ? void 0 : l._zod.def.type) === "never"
        ? (r.additionalProperties = !1)
        : s.catchall
          ? s.catchall &&
            (r.additionalProperties = Z(s.catchall, t, {
              ...o,
              path: [...o.path, "additionalProperties"],
            }))
          : t.io === "output" && (r.additionalProperties = !1));
  },
  li = (e, t, n, o) => {
    const r = e._zod.def,
      s = r.inclusive === !1,
      a = r.options.map((i, c) =>
        Z(i, t, { ...o, path: [...o.path, s ? "oneOf" : "anyOf", c] }),
      );
    s ? (n.oneOf = a) : (n.anyOf = a);
  },
  di = (e, t, n, o) => {
    const r = e._zod.def,
      s = Z(r.left, t, { ...o, path: [...o.path, "allOf", 0] }),
      a = Z(r.right, t, { ...o, path: [...o.path, "allOf", 1] }),
      i = (l) => "allOf" in l && Object.keys(l).length === 1,
      c = [...(i(s) ? s.allOf : [s]), ...(i(a) ? a.allOf : [a])];
    n.allOf = c;
  },
  Em = (e, t, n, o) => {
    const r = n,
      s = e._zod.def;
    r.type = "array";
    const a = t.target === "draft-2020-12" ? "prefixItems" : "items",
      i =
        t.target === "draft-2020-12" || t.target === "openapi-3.0"
          ? "items"
          : "additionalItems",
      c = s.items.map((h, f) => Z(h, t, { ...o, path: [...o.path, a, f] })),
      l = s.rest
        ? Z(s.rest, t, {
            ...o,
            path: [
              ...o.path,
              i,
              ...(t.target === "openapi-3.0" ? [s.items.length] : []),
            ],
          })
        : null;
    t.target === "draft-2020-12"
      ? ((r.prefixItems = c), l && (r.items = l))
      : t.target === "openapi-3.0"
        ? ((r.items = { anyOf: c }),
          l && r.items.anyOf.push(l),
          (r.minItems = c.length),
          l || (r.maxItems = c.length))
        : ((r.items = c), l && (r.additionalItems = l));
    const { minimum: d, maximum: p } = e._zod.bag;
    (typeof d == "number" && (r.minItems = d),
      typeof p == "number" && (r.maxItems = p));
  },
  ui = (e, t, n, o) => {
    const r = n,
      s = e._zod.def;
    r.type = "object";
    const a = s.keyType,
      i = a._zod.bag,
      c = i == null ? void 0 : i.patterns;
    if (s.mode === "loose" && c && c.size > 0) {
      const d = Z(s.valueType, t, {
        ...o,
        path: [...o.path, "patternProperties", "*"],
      });
      r.patternProperties = {};
      for (const p of c) r.patternProperties[p.source] = d;
    } else
      ((t.target === "draft-07" || t.target === "draft-2020-12") &&
        (r.propertyNames = Z(s.keyType, t, {
          ...o,
          path: [...o.path, "propertyNames"],
        })),
        (r.additionalProperties = Z(s.valueType, t, {
          ...o,
          path: [...o.path, "additionalProperties"],
        })));
    const l = a._zod.values;
    if (l) {
      const d = [...l].filter(
        (p) => typeof p == "string" || typeof p == "number",
      );
      d.length > 0 && (r.required = d);
    }
  },
  pi = (e, t, n, o) => {
    const r = e._zod.def,
      s = Z(r.innerType, t, o),
      a = t.seen.get(e);
    t.target === "openapi-3.0"
      ? ((a.ref = r.innerType), (n.nullable = !0))
      : (n.anyOf = [s, { type: "null" }]);
  },
  hi = (e, t, n, o) => {
    const r = e._zod.def;
    Z(r.innerType, t, o);
    const s = t.seen.get(e);
    s.ref = r.innerType;
  },
  fi = (e, t, n, o) => {
    const r = e._zod.def;
    Z(r.innerType, t, o);
    const s = t.seen.get(e);
    ((s.ref = r.innerType),
      (n.default = JSON.parse(JSON.stringify(r.defaultValue))));
  },
  mi = (e, t, n, o) => {
    const r = e._zod.def;
    Z(r.innerType, t, o);
    const s = t.seen.get(e);
    ((s.ref = r.innerType),
      t.io === "input" &&
        (n._prefault = JSON.parse(JSON.stringify(r.defaultValue))));
  },
  bi = (e, t, n, o) => {
    const r = e._zod.def;
    Z(r.innerType, t, o);
    const s = t.seen.get(e);
    s.ref = r.innerType;
    let a;
    try {
      a = r.catchValue(void 0);
    } catch {
      throw new Error("Dynamic catch values are not supported in JSON Schema");
    }
    n.default = a;
  },
  yi = (e, t, n, o) => {
    const r = e._zod.def,
      s = r.in._zod.traits.has("$ZodTransform"),
      a = t.io === "input" ? (s ? r.out : r.in) : r.out;
    Z(a, t, o);
    const i = t.seen.get(e);
    i.ref = a;
  },
  gi = (e, t, n, o) => {
    const r = e._zod.def;
    Z(r.innerType, t, o);
    const s = t.seen.get(e);
    ((s.ref = r.innerType), (n.readOnly = !0));
  },
  Pm = (e, t, n, o) => {
    const r = e._zod.def;
    Z(r.innerType, t, o);
    const s = t.seen.get(e);
    s.ref = r.innerType;
  },
  Qn = (e, t, n, o) => {
    const r = e._zod.def;
    Z(r.innerType, t, o);
    const s = t.seen.get(e);
    s.ref = r.innerType;
  },
  Cm = (e, t, n, o) => {
    const r = e._zod.innerType;
    Z(r, t, o);
    const s = t.seen.get(e);
    s.ref = r;
  },
  Os = {
    string: Ka,
    number: Qa,
    boolean: Xa,
    bigint: bm,
    symbol: ym,
    null: ei,
    undefined: gm,
    void: km,
    never: ti,
    any: wm,
    unknown: oi,
    date: _m,
    enum: ni,
    literal: ri,
    nan: vm,
    template_literal: Im,
    file: Sm,
    success: Dm,
    custom: si,
    function: Tm,
    transform: ai,
    map: Am,
    set: Rm,
    array: ii,
    object: ci,
    union: li,
    intersection: di,
    tuple: Em,
    record: ui,
    nullable: pi,
    nonoptional: hi,
    default: fi,
    prefault: mi,
    catch: bi,
    pipe: yi,
    readonly: gi,
    promise: Pm,
    optional: Qn,
    lazy: Cm,
  };
function xm(e, t) {
  if ("_idmap" in e) {
    const o = e,
      r = xo({ ...t, processors: Os }),
      s = {};
    for (const c of o._idmap.entries()) {
      const [l, d] = c;
      Z(d, r);
    }
    const a = {},
      i = { registry: o, uri: t == null ? void 0 : t.uri, defs: s };
    r.external = i;
    for (const c of o._idmap.entries()) {
      const [l, d] = c;
      (Oo(r, d), (a[l] = No(r, d)));
    }
    if (Object.keys(s).length > 0) {
      const c = r.target === "draft-2020-12" ? "$defs" : "definitions";
      a.__shared = { [c]: s };
    }
    return { schemas: a };
  }
  const n = xo({ ...t, processors: Os });
  return (Z(e, n), Oo(n, e), No(n, e));
}
function Ko(e) {
  return !!e._zod;
}
function Bt(e, t) {
  return Ko(e) ? Na(e, t) : e.safeParse(t);
}
function ki(e) {
  var n, o;
  if (!e) return;
  let t;
  if (
    (Ko(e)
      ? (t =
          (o = (n = e._zod) == null ? void 0 : n.def) == null
            ? void 0
            : o.shape)
      : (t = e.shape),
    !!t)
  ) {
    if (typeof t == "function")
      try {
        return t();
      } catch {
        return;
      }
    return t;
  }
}
function Om(e) {
  var r;
  if (Ko(e)) {
    const a = (r = e._zod) == null ? void 0 : r.def;
    if (a) {
      if (a.value !== void 0) return a.value;
      if (Array.isArray(a.values) && a.values.length > 0) return a.values[0];
    }
  }
  const n = e._def;
  if (n) {
    if (n.value !== void 0) return n.value;
    if (Array.isArray(n.values) && n.values.length > 0) return n.values[0];
  }
  const o = e.value;
  if (o !== void 0) return o;
}
const Nm = g("ZodISODateTime", (e, t) => {
  (Nh.init(e, t), Q.init(e, t));
});
function wi(e) {
  return Uf(Nm, e);
}
const $m = g("ZodISODate", (e, t) => {
  ($h.init(e, t), Q.init(e, t));
});
function Mm(e) {
  return jf($m, e);
}
const qm = g("ZodISOTime", (e, t) => {
  (Mh.init(e, t), Q.init(e, t));
});
function zm(e) {
  return Hf(qm, e);
}
const Fm = g("ZodISODuration", (e, t) => {
  (qh.init(e, t), Q.init(e, t));
});
function Bm(e) {
  return Zf(Fm, e);
}
const _i = (e, t) => {
    (xa.init(e, t),
      (e.name = "ZodError"),
      Object.defineProperties(e, {
        format: { value: (n) => Tp(e, n) },
        flatten: { value: (n) => Dp(e, n) },
        addIssue: {
          value: (n) => {
            (e.issues.push(n), (e.message = JSON.stringify(e.issues, vn, 2)));
          },
        },
        addIssues: {
          value: (n) => {
            (e.issues.push(...n),
              (e.message = JSON.stringify(e.issues, vn, 2)));
          },
        },
        isEmpty: {
          get() {
            return e.issues.length === 0;
          },
        },
      }));
  },
  Lm = g("ZodError", _i),
  fe = g("ZodError", _i, { Parent: Error }),
  Um = Jn(fe),
  jm = Wn(fe),
  Hm = Yo(fe),
  Zm = Jo(fe),
  Vm = Rp(fe),
  Gm = Ep(fe),
  Ym = Pp(fe),
  Jm = Cp(fe),
  Wm = xp(fe),
  Km = Op(fe),
  Qm = Np(fe),
  Xm = $p(fe),
  Ns = new WeakMap();
function to(e, t, n) {
  const o = Object.getPrototypeOf(e);
  let r = Ns.get(o);
  if ((r || ((r = new Set()), Ns.set(o, r)), !r.has(t))) {
    r.add(t);
    for (const s in n) {
      const a = n[s];
      Object.defineProperty(o, s, {
        configurable: !0,
        enumerable: !1,
        get() {
          const i = a.bind(this);
          return (
            Object.defineProperty(this, s, {
              configurable: !0,
              writable: !0,
              enumerable: !0,
              value: i,
            }),
            i
          );
        },
        set(i) {
          Object.defineProperty(this, s, {
            configurable: !0,
            writable: !0,
            enumerable: !0,
            value: i,
          });
        },
      });
    }
  }
}
const J = g(
    "ZodType",
    (e, t) => (
      G.init(e, t),
      Object.assign(e["~standard"], {
        jsonSchema: { input: $o(e, "input"), output: $o(e, "output") },
      }),
      (e.toJSONSchema = fm(e, {})),
      (e.def = t),
      (e.type = t.type),
      Object.defineProperty(e, "_def", { value: t }),
      (e.parse = (n, o) => Um(e, n, o, { callee: e.parse })),
      (e.safeParse = (n, o) => Hm(e, n, o)),
      (e.parseAsync = async (n, o) => jm(e, n, o, { callee: e.parseAsync })),
      (e.safeParseAsync = async (n, o) => Zm(e, n, o)),
      (e.spa = e.safeParseAsync),
      (e.encode = (n, o) => Vm(e, n, o)),
      (e.decode = (n, o) => Gm(e, n, o)),
      (e.encodeAsync = async (n, o) => Ym(e, n, o)),
      (e.decodeAsync = async (n, o) => Jm(e, n, o)),
      (e.safeEncode = (n, o) => Wm(e, n, o)),
      (e.safeDecode = (n, o) => Km(e, n, o)),
      (e.safeEncodeAsync = async (n, o) => Qm(e, n, o)),
      (e.safeDecodeAsync = async (n, o) => Xm(e, n, o)),
      to(e, "ZodType", {
        check(...n) {
          const o = this.def;
          return this.clone(
            $e(o, {
              checks: [
                ...(o.checks ?? []),
                ...n.map((r) =>
                  typeof r == "function"
                    ? {
                        _zod: {
                          check: r,
                          def: { check: "custom" },
                          onattach: [],
                        },
                      }
                    : r,
                ),
              ],
            }),
            { parent: !0 },
          );
        },
        with(...n) {
          return this.check(...n);
        },
        clone(n, o) {
          return Me(this, n, o);
        },
        brand() {
          return this;
        },
        register(n, o) {
          return (n.add(this, o), this);
        },
        refine(n, o) {
          return this.check(jb(n, o));
        },
        superRefine(n, o) {
          return this.check(Hb(n, o));
        },
        overwrite(n) {
          return this.check(At(n));
        },
        optional() {
          return K(this);
        },
        exactOptional() {
          return Pb(this);
        },
        nullable() {
          return zs(this);
        },
        nullish() {
          return K(zs(this));
        },
        nonoptional(n) {
          return Mb(this, n);
        },
        array() {
          return T(this);
        },
        or(n) {
          return j([this, n]);
        },
        and(n) {
          return Xn(this, n);
        },
        transform(n) {
          return Fs(this, Ri(n));
        },
        default(n) {
          return Ob(this, n);
        },
        prefault(n) {
          return $b(this, n);
        },
        catch(n) {
          return zb(this, n);
        },
        pipe(n) {
          return Fs(this, n);
        },
        readonly() {
          return Lb(this);
        },
        describe(n) {
          const o = this.clone();
          return (qt.add(o, { description: n }), o);
        },
        meta(...n) {
          if (n.length === 0) return qt.get(this);
          const o = this.clone();
          return (qt.add(o, n[0]), o);
        },
        isOptional() {
          return this.safeParse(void 0).success;
        },
        isNullable() {
          return this.safeParse(null).success;
        },
        apply(n) {
          return n(this);
        },
      }),
      Object.defineProperty(e, "description", {
        get() {
          var n;
          return (n = qt.get(e)) == null ? void 0 : n.description;
        },
        configurable: !0,
      }),
      e
    ),
  ),
  vi = g("_ZodString", (e, t) => {
    (Kn.init(e, t),
      J.init(e, t),
      (e._zod.processJSONSchema = (o, r, s) => Ka(e, o, r)));
    const n = e._zod.bag;
    ((e.format = n.format ?? null),
      (e.minLength = n.minimum ?? null),
      (e.maxLength = n.maximum ?? null),
      to(e, "_ZodString", {
        regex(...o) {
          return this.check(Qf(...o));
        },
        includes(...o) {
          return this.check(tm(...o));
        },
        startsWith(...o) {
          return this.check(om(...o));
        },
        endsWith(...o) {
          return this.check(nm(...o));
        },
        min(...o) {
          return this.check(Co(...o));
        },
        max(...o) {
          return this.check(Ja(...o));
        },
        length(...o) {
          return this.check(Wa(...o));
        },
        nonempty(...o) {
          return this.check(Co(1, ...o));
        },
        lowercase(o) {
          return this.check(Xf(o));
        },
        uppercase(o) {
          return this.check(em(o));
        },
        trim() {
          return this.check(sm());
        },
        normalize(...o) {
          return this.check(rm(...o));
        },
        toLowerCase() {
          return this.check(am());
        },
        toUpperCase() {
          return this.check(im());
        },
        slugify() {
          return this.check(cm());
        },
      }));
  }),
  eb = g("ZodString", (e, t) => {
    (Kn.init(e, t),
      vi.init(e, t),
      (e.email = (n) => e.check(_f(tb, n))),
      (e.url = (n) => e.check(Tf(ob, n))),
      (e.jwt = (n) => e.check(Lf(yb, n))),
      (e.emoji = (n) => e.check(Af(nb, n))),
      (e.guid = (n) => e.check(Es($s, n))),
      (e.uuid = (n) => e.check(vf(bo, n))),
      (e.uuidv4 = (n) => e.check(If(bo, n))),
      (e.uuidv6 = (n) => e.check(Sf(bo, n))),
      (e.uuidv7 = (n) => e.check(Df(bo, n))),
      (e.nanoid = (n) => e.check(Rf(rb, n))),
      (e.guid = (n) => e.check(Es($s, n))),
      (e.cuid = (n) => e.check(Ef(sb, n))),
      (e.cuid2 = (n) => e.check(Pf(ab, n))),
      (e.ulid = (n) => e.check(Cf(ib, n))),
      (e.base64 = (n) => e.check(zf(fb, n))),
      (e.base64url = (n) => e.check(Ff(mb, n))),
      (e.xid = (n) => e.check(xf(cb, n))),
      (e.ksuid = (n) => e.check(Of(lb, n))),
      (e.ipv4 = (n) => e.check(Nf(db, n))),
      (e.ipv6 = (n) => e.check($f(ub, n))),
      (e.cidrv4 = (n) => e.check(Mf(pb, n))),
      (e.cidrv6 = (n) => e.check(qf(hb, n))),
      (e.e164 = (n) => e.check(Bf(bb, n))),
      (e.datetime = (n) => e.check(wi(n))),
      (e.date = (n) => e.check(Mm(n))),
      (e.time = (n) => e.check(zm(n))),
      (e.duration = (n) => e.check(Bm(n))));
  });
function u(e) {
  return wf(eb, e);
}
const Q = g("ZodStringFormat", (e, t) => {
    (Y.init(e, t), vi.init(e, t));
  }),
  tb = g("ZodEmail", (e, t) => {
    (Dh.init(e, t), Q.init(e, t));
  }),
  $s = g("ZodGUID", (e, t) => {
    (Ih.init(e, t), Q.init(e, t));
  }),
  bo = g("ZodUUID", (e, t) => {
    (Sh.init(e, t), Q.init(e, t));
  }),
  ob = g("ZodURL", (e, t) => {
    (Th.init(e, t), Q.init(e, t));
  }),
  nb = g("ZodEmoji", (e, t) => {
    (Ah.init(e, t), Q.init(e, t));
  }),
  rb = g("ZodNanoID", (e, t) => {
    (Rh.init(e, t), Q.init(e, t));
  }),
  sb = g("ZodCUID", (e, t) => {
    (Eh.init(e, t), Q.init(e, t));
  }),
  ab = g("ZodCUID2", (e, t) => {
    (Ph.init(e, t), Q.init(e, t));
  }),
  ib = g("ZodULID", (e, t) => {
    (Ch.init(e, t), Q.init(e, t));
  }),
  cb = g("ZodXID", (e, t) => {
    (xh.init(e, t), Q.init(e, t));
  }),
  lb = g("ZodKSUID", (e, t) => {
    (Oh.init(e, t), Q.init(e, t));
  }),
  db = g("ZodIPv4", (e, t) => {
    (zh.init(e, t), Q.init(e, t));
  }),
  ub = g("ZodIPv6", (e, t) => {
    (Fh.init(e, t), Q.init(e, t));
  }),
  pb = g("ZodCIDRv4", (e, t) => {
    (Bh.init(e, t), Q.init(e, t));
  }),
  hb = g("ZodCIDRv6", (e, t) => {
    (Lh.init(e, t), Q.init(e, t));
  }),
  fb = g("ZodBase64", (e, t) => {
    (Uh.init(e, t), Q.init(e, t));
  }),
  mb = g("ZodBase64URL", (e, t) => {
    (Hh.init(e, t), Q.init(e, t));
  }),
  bb = g("ZodE164", (e, t) => {
    (Zh.init(e, t), Q.init(e, t));
  }),
  yb = g("ZodJWT", (e, t) => {
    (Gh.init(e, t), Q.init(e, t));
  }),
  Ii = g("ZodNumber", (e, t) => {
    (ja.init(e, t),
      J.init(e, t),
      (e._zod.processJSONSchema = (o, r, s) => Qa(e, o, r)),
      to(e, "ZodNumber", {
        gt(o, r) {
          return this.check(Cs(o, r));
        },
        gte(o, r) {
          return this.check(un(o, r));
        },
        min(o, r) {
          return this.check(un(o, r));
        },
        lt(o, r) {
          return this.check(Ps(o, r));
        },
        lte(o, r) {
          return this.check(dn(o, r));
        },
        max(o, r) {
          return this.check(dn(o, r));
        },
        int(o) {
          return this.check(Ms(o));
        },
        safe(o) {
          return this.check(Ms(o));
        },
        positive(o) {
          return this.check(Cs(0, o));
        },
        nonnegative(o) {
          return this.check(un(0, o));
        },
        negative(o) {
          return this.check(Ps(0, o));
        },
        nonpositive(o) {
          return this.check(dn(0, o));
        },
        multipleOf(o, r) {
          return this.check(xs(o, r));
        },
        step(o, r) {
          return this.check(xs(o, r));
        },
        finite() {
          return this;
        },
      }));
    const n = e._zod.bag;
    ((e.minValue =
      Math.max(
        n.minimum ?? Number.NEGATIVE_INFINITY,
        n.exclusiveMinimum ?? Number.NEGATIVE_INFINITY,
      ) ?? null),
      (e.maxValue =
        Math.min(
          n.maximum ?? Number.POSITIVE_INFINITY,
          n.exclusiveMaximum ?? Number.POSITIVE_INFINITY,
        ) ?? null),
      (e.isInt =
        (n.format ?? "").includes("int") ||
        Number.isSafeInteger(n.multipleOf ?? 0.5)),
      (e.isFinite = !0),
      (e.format = n.format ?? null));
  });
function S(e) {
  return Vf(Ii, e);
}
const gb = g("ZodNumberFormat", (e, t) => {
  (Yh.init(e, t), Ii.init(e, t));
});
function Ms(e) {
  return Gf(gb, e);
}
const kb = g("ZodBoolean", (e, t) => {
  (Jh.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => Xa(e, n, o)));
});
function M(e) {
  return Yf(kb, e);
}
const wb = g("ZodNull", (e, t) => {
  (Wh.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => ei(e, n, o)));
});
function Si(e) {
  return Jf(wb, e);
}
const _b = g("ZodUnknown", (e, t) => {
  (Kh.init(e, t), J.init(e, t), (e._zod.processJSONSchema = (n, o, r) => oi()));
});
function V() {
  return Wf(_b);
}
const vb = g("ZodNever", (e, t) => {
  (Qh.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => ti(e, n, o)));
});
function Ib(e) {
  return Kf(vb, e);
}
const Sb = g("ZodArray", (e, t) => {
  (Xh.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => ii(e, n, o, r)),
    (e.element = t.element),
    to(e, "ZodArray", {
      min(n, o) {
        return this.check(Co(n, o));
      },
      nonempty(n) {
        return this.check(Co(1, n));
      },
      max(n, o) {
        return this.check(Ja(n, o));
      },
      length(n, o) {
        return this.check(Wa(n, o));
      },
      unwrap() {
        return this.element;
      },
    }));
});
function T(e, t) {
  return lm(Sb, e, t);
}
const Di = g("ZodObject", (e, t) => {
  (tf.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => ci(e, n, o, r)),
    L(e, "shape", () => t.shape),
    to(e, "ZodObject", {
      keyof() {
        return O(Object.keys(this._zod.def.shape));
      },
      catchall(n) {
        return this.clone({ ...this._zod.def, catchall: n });
      },
      passthrough() {
        return this.clone({ ...this._zod.def, catchall: V() });
      },
      loose() {
        return this.clone({ ...this._zod.def, catchall: V() });
      },
      strict() {
        return this.clone({ ...this._zod.def, catchall: Ib() });
      },
      strip() {
        return this.clone({ ...this._zod.def, catchall: void 0 });
      },
      extend(n) {
        return kp(this, n);
      },
      safeExtend(n) {
        return wp(this, n);
      },
      merge(n) {
        return _p(this, n);
      },
      pick(n) {
        return yp(this, n);
      },
      omit(n) {
        return gp(this, n);
      },
      partial(...n) {
        return vp(Ei, this, n[0]);
      },
      required(...n) {
        return Ip(Pi, this, n[0]);
      },
    }));
});
function m(e, t) {
  const n = { type: "object", shape: e ?? {}, ...R(t) };
  return new Di(n);
}
function ie(e, t) {
  return new Di({ type: "object", shape: e, catchall: V(), ...R(t) });
}
const Ti = g("ZodUnion", (e, t) => {
  (Va.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => li(e, n, o, r)),
    (e.options = t.options));
});
function j(e, t) {
  return new Ti({ type: "union", options: e, ...R(t) });
}
const Db = g("ZodDiscriminatedUnion", (e, t) => {
  (Ti.init(e, t), of.init(e, t));
});
function Ai(e, t, n) {
  return new Db({ type: "union", options: t, discriminator: e, ...R(n) });
}
const Tb = g("ZodIntersection", (e, t) => {
  (nf.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => di(e, n, o, r)));
});
function Xn(e, t) {
  return new Tb({ type: "intersection", left: e, right: t });
}
const qs = g("ZodRecord", (e, t) => {
  (rf.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => ui(e, n, o, r)),
    (e.keyType = t.keyType),
    (e.valueType = t.valueType));
});
function B(e, t, n) {
  return !t || !t._zod
    ? new qs({ type: "record", keyType: u(), valueType: e, ...R(t) })
    : new qs({ type: "record", keyType: e, valueType: t, ...R(n) });
}
const Sn = g("ZodEnum", (e, t) => {
  (sf.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (o, r, s) => ni(e, o, r)),
    (e.enum = t.entries),
    (e.options = Object.values(t.entries)));
  const n = new Set(Object.keys(t.entries));
  ((e.extract = (o, r) => {
    const s = {};
    for (const a of o)
      if (n.has(a)) s[a] = t.entries[a];
      else throw new Error(`Key ${a} not found in enum`);
    return new Sn({ ...t, checks: [], ...R(r), entries: s });
  }),
    (e.exclude = (o, r) => {
      const s = { ...t.entries };
      for (const a of o)
        if (n.has(a)) delete s[a];
        else throw new Error(`Key ${a} not found in enum`);
      return new Sn({ ...t, checks: [], ...R(r), entries: s });
    }));
});
function O(e, t) {
  const n = Array.isArray(e) ? Object.fromEntries(e.map((o) => [o, o])) : e;
  return new Sn({ type: "enum", entries: n, ...R(t) });
}
const Ab = g("ZodLiteral", (e, t) => {
  (af.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => ri(e, n, o)),
    (e.values = new Set(t.values)),
    Object.defineProperty(e, "value", {
      get() {
        if (t.values.length > 1)
          throw new Error(
            "This schema contains multiple valid literal values. Use `.values` instead.",
          );
        return t.values[0];
      },
    }));
});
function b(e, t) {
  return new Ab({
    type: "literal",
    values: Array.isArray(e) ? e : [e],
    ...R(t),
  });
}
const Rb = g("ZodTransform", (e, t) => {
  (cf.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => ai(e, n)),
    (e._zod.parse = (n, o) => {
      if (o.direction === "backward") throw new Aa(e.constructor.name);
      n.addIssue = (s) => {
        if (typeof s == "string") n.issues.push(Vt(s, n.value, t));
        else {
          const a = s;
          (a.fatal && (a.continue = !1),
            a.code ?? (a.code = "custom"),
            a.input ?? (a.input = n.value),
            a.inst ?? (a.inst = e),
            n.issues.push(Vt(a)));
        }
      };
      const r = t.transform(n.value, n);
      return r instanceof Promise
        ? r.then((s) => ((n.value = s), (n.fallback = !0), n))
        : ((n.value = r), (n.fallback = !0), n);
    }));
});
function Ri(e) {
  return new Rb({ type: "transform", transform: e });
}
const Ei = g("ZodOptional", (e, t) => {
  (Ga.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => Qn(e, n, o, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function K(e) {
  return new Ei({ type: "optional", innerType: e });
}
const Eb = g("ZodExactOptional", (e, t) => {
  (lf.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => Qn(e, n, o, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function Pb(e) {
  return new Eb({ type: "optional", innerType: e });
}
const Cb = g("ZodNullable", (e, t) => {
  (df.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => pi(e, n, o, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function zs(e) {
  return new Cb({ type: "nullable", innerType: e });
}
const xb = g("ZodDefault", (e, t) => {
  (uf.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => fi(e, n, o, r)),
    (e.unwrap = () => e._zod.def.innerType),
    (e.removeDefault = e.unwrap));
});
function Ob(e, t) {
  return new xb({
    type: "default",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Pa(t);
    },
  });
}
const Nb = g("ZodPrefault", (e, t) => {
  (pf.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => mi(e, n, o, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function $b(e, t) {
  return new Nb({
    type: "prefault",
    innerType: e,
    get defaultValue() {
      return typeof t == "function" ? t() : Pa(t);
    },
  });
}
const Pi = g("ZodNonOptional", (e, t) => {
  (hf.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => hi(e, n, o, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function Mb(e, t) {
  return new Pi({ type: "nonoptional", innerType: e, ...R(t) });
}
const qb = g("ZodCatch", (e, t) => {
  (ff.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => bi(e, n, o, r)),
    (e.unwrap = () => e._zod.def.innerType),
    (e.removeCatch = e.unwrap));
});
function zb(e, t) {
  return new qb({
    type: "catch",
    innerType: e,
    catchValue: typeof t == "function" ? t : () => t,
  });
}
const Ci = g("ZodPipe", (e, t) => {
  (Ya.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => yi(e, n, o, r)),
    (e.in = t.in),
    (e.out = t.out));
});
function Fs(e, t) {
  return new Ci({ type: "pipe", in: e, out: t });
}
const Fb = g("ZodPreprocess", (e, t) => {
    (Ci.init(e, t), mf.init(e, t));
  }),
  Bb = g("ZodReadonly", (e, t) => {
    (bf.init(e, t),
      J.init(e, t),
      (e._zod.processJSONSchema = (n, o, r) => gi(e, n, o, r)),
      (e.unwrap = () => e._zod.def.innerType));
  });
function Lb(e) {
  return new Bb({ type: "readonly", innerType: e });
}
const xi = g("ZodCustom", (e, t) => {
  (yf.init(e, t),
    J.init(e, t),
    (e._zod.processJSONSchema = (n, o, r) => si(e, n)));
});
function Ub(e, t) {
  return dm(xi, e ?? (() => !0), t);
}
function jb(e, t = {}) {
  return um(xi, e, t);
}
function Hb(e, t) {
  return pm(e, t);
}
function Oi(e, t) {
  return new Fb({ type: "pipe", in: Ri(e), out: t });
}
const z = { custom: "custom" },
  Ni = "2025-11-25",
  Zb = "2025-03-26",
  _o = [Ni, "2025-06-18", "2025-03-26", "2024-11-05", "2024-10-07"],
  Le = "io.modelcontextprotocol/related-task",
  Qo = "2.0",
  te = Ub(
    (e) => e !== null && (typeof e == "object" || typeof e == "function"),
  ),
  $i = j([u(), S().int()]),
  Mi = u();
ie({ ttl: S().optional(), pollInterval: S().optional() });
const Vb = m({ ttl: S().optional() }),
  Gb = m({ taskId: u() }),
  er = ie({ progressToken: $i.optional(), [Le]: Gb.optional() }),
  ue = m({ _meta: er.optional() }),
  oo = ue.extend({ task: Vb.optional() }),
  Yb = (e) => oo.safeParse(e).success,
  oe = m({ method: u(), params: ue.loose().optional() }),
  me = m({ _meta: er.optional() }),
  be = m({ method: u(), params: me.loose().optional() }),
  ne = ie({ _meta: er.optional() }),
  Xo = j([u(), S().int()]),
  qi = m({ jsonrpc: b(Qo), id: Xo, ...oe.shape }).strict(),
  at = (e) => qi.safeParse(e).success,
  zi = m({ jsonrpc: b(Qo), ...be.shape }).strict(),
  Jb = (e) => zi.safeParse(e).success,
  tr = m({ jsonrpc: b(Qo), id: Xo, result: ne }).strict(),
  Ze = (e) => tr.safeParse(e).success;
var F;
(function (e) {
  ((e[(e.ConnectionClosed = -32e3)] = "ConnectionClosed"),
    (e[(e.RequestTimeout = -32001)] = "RequestTimeout"),
    (e[(e.ParseError = -32700)] = "ParseError"),
    (e[(e.InvalidRequest = -32600)] = "InvalidRequest"),
    (e[(e.MethodNotFound = -32601)] = "MethodNotFound"),
    (e[(e.InvalidParams = -32602)] = "InvalidParams"),
    (e[(e.InternalError = -32603)] = "InternalError"),
    (e[(e.UrlElicitationRequired = -32042)] = "UrlElicitationRequired"));
})(F || (F = {}));
const or = m({
    jsonrpc: b(Qo),
    id: Xo.optional(),
    error: m({ code: S().int(), message: u(), data: V().optional() }),
  }).strict(),
  vo = (e) => or.safeParse(e).success,
  Dn = j([qi, zi, tr, or]);
j([tr, or]);
const nr = ne.strict(),
  Wb = me.extend({ requestId: Xo.optional(), reason: u().optional() }),
  rr = be.extend({ method: b("notifications/cancelled"), params: Wb }),
  Kb = m({
    src: u(),
    mimeType: u().optional(),
    sizes: T(u()).optional(),
    theme: O(["light", "dark"]).optional(),
  }),
  no = m({ icons: T(Kb).optional() }),
  yt = m({ name: u(), title: u().optional() }),
  Fi = yt.extend({
    ...yt.shape,
    ...no.shape,
    version: u(),
    websiteUrl: u().optional(),
    description: u().optional(),
  }),
  Qb = Xn(m({ applyDefaults: M().optional() }), B(u(), V())),
  Xb = Oi(
    (e) =>
      e &&
      typeof e == "object" &&
      !Array.isArray(e) &&
      Object.keys(e).length === 0
        ? { form: {} }
        : e,
    Xn(m({ form: Qb.optional(), url: te.optional() }), B(u(), V()).optional()),
  ),
  ey = ie({
    list: te.optional(),
    cancel: te.optional(),
    requests: ie({
      sampling: ie({ createMessage: te.optional() }).optional(),
      elicitation: ie({ create: te.optional() }).optional(),
    }).optional(),
  }),
  ty = ie({
    list: te.optional(),
    cancel: te.optional(),
    requests: ie({ tools: ie({ call: te.optional() }).optional() }).optional(),
  }),
  oy = m({
    experimental: B(u(), te).optional(),
    sampling: m({ context: te.optional(), tools: te.optional() }).optional(),
    elicitation: Xb.optional(),
    roots: m({ listChanged: M().optional() }).optional(),
    tasks: ey.optional(),
    extensions: B(u(), te).optional(),
  }),
  ny = ue.extend({ protocolVersion: u(), capabilities: oy, clientInfo: Fi }),
  sr = oe.extend({ method: b("initialize"), params: ny }),
  Bs = (e) => sr.safeParse(e).success,
  ry = m({
    experimental: B(u(), te).optional(),
    logging: te.optional(),
    completions: te.optional(),
    prompts: m({ listChanged: M().optional() }).optional(),
    resources: m({
      subscribe: M().optional(),
      listChanged: M().optional(),
    }).optional(),
    tools: m({ listChanged: M().optional() }).optional(),
    tasks: ty.optional(),
    extensions: B(u(), te).optional(),
  }),
  sy = ne.extend({
    protocolVersion: u(),
    capabilities: ry,
    serverInfo: Fi,
    instructions: u().optional(),
  }),
  Bi = be.extend({
    method: b("notifications/initialized"),
    params: me.optional(),
  }),
  ar = oe.extend({ method: b("ping"), params: ue.optional() }),
  ay = m({ progress: S(), total: K(S()), message: K(u()) }),
  iy = m({ ...me.shape, ...ay.shape, progressToken: $i }),
  ir = be.extend({ method: b("notifications/progress"), params: iy }),
  cy = ue.extend({ cursor: Mi.optional() }),
  ro = oe.extend({ params: cy.optional() }),
  so = ne.extend({ nextCursor: Mi.optional() }),
  ly = O(["working", "input_required", "completed", "failed", "cancelled"]),
  ao = m({
    taskId: u(),
    status: ly,
    ttl: j([S(), Si()]),
    createdAt: u(),
    lastUpdatedAt: u(),
    pollInterval: K(S()),
    statusMessage: K(u()),
  }),
  en = ne.extend({ task: ao }),
  dy = me.merge(ao),
  Mo = be.extend({ method: b("notifications/tasks/status"), params: dy }),
  cr = oe.extend({
    method: b("tasks/get"),
    params: ue.extend({ taskId: u() }),
  }),
  lr = ne.merge(ao),
  dr = oe.extend({
    method: b("tasks/result"),
    params: ue.extend({ taskId: u() }),
  });
ne.loose();
const ur = ro.extend({ method: b("tasks/list") }),
  pr = so.extend({ tasks: T(ao) }),
  hr = oe.extend({
    method: b("tasks/cancel"),
    params: ue.extend({ taskId: u() }),
  }),
  uy = ne.merge(ao),
  Li = m({ uri: u(), mimeType: K(u()), _meta: B(u(), V()).optional() }),
  Ui = Li.extend({ text: u() }),
  fr = u().refine(
    (e) => {
      try {
        return (atob(e), !0);
      } catch {
        return !1;
      }
    },
    { message: "Invalid Base64 string" },
  ),
  ji = Li.extend({ blob: fr }),
  io = O(["user", "assistant"]),
  Rt = m({
    audience: T(io).optional(),
    priority: S().min(0).max(1).optional(),
    lastModified: wi({ offset: !0 }).optional(),
  }),
  Hi = m({
    ...yt.shape,
    ...no.shape,
    uri: u(),
    description: K(u()),
    mimeType: K(u()),
    size: K(S()),
    annotations: Rt.optional(),
    _meta: K(ie({})),
  }),
  py = m({
    ...yt.shape,
    ...no.shape,
    uriTemplate: u(),
    description: K(u()),
    mimeType: K(u()),
    annotations: Rt.optional(),
    _meta: K(ie({})),
  }),
  Zi = ro.extend({ method: b("resources/list") }),
  hy = so.extend({ resources: T(Hi) }),
  Vi = ro.extend({ method: b("resources/templates/list") }),
  fy = so.extend({ resourceTemplates: T(py) }),
  mr = ue.extend({ uri: u() }),
  my = mr,
  Gi = oe.extend({ method: b("resources/read"), params: my }),
  by = ne.extend({ contents: T(j([Ui, ji])) }),
  yy = be.extend({
    method: b("notifications/resources/list_changed"),
    params: me.optional(),
  }),
  gy = mr,
  ky = oe.extend({ method: b("resources/subscribe"), params: gy }),
  wy = mr,
  _y = oe.extend({ method: b("resources/unsubscribe"), params: wy }),
  vy = me.extend({ uri: u() }),
  Iy = be.extend({ method: b("notifications/resources/updated"), params: vy }),
  Sy = m({ name: u(), description: K(u()), required: K(M()) }),
  Dy = m({
    ...yt.shape,
    ...no.shape,
    description: K(u()),
    arguments: K(T(Sy)),
    _meta: K(ie({})),
  }),
  Ty = ro.extend({ method: b("prompts/list") }),
  Ay = so.extend({ prompts: T(Dy) }),
  Ry = ue.extend({ name: u(), arguments: B(u(), u()).optional() }),
  Ey = oe.extend({ method: b("prompts/get"), params: Ry }),
  br = m({
    type: b("text"),
    text: u(),
    annotations: Rt.optional(),
    _meta: B(u(), V()).optional(),
  }),
  yr = m({
    type: b("image"),
    data: fr,
    mimeType: u(),
    annotations: Rt.optional(),
    _meta: B(u(), V()).optional(),
  }),
  gr = m({
    type: b("audio"),
    data: fr,
    mimeType: u(),
    annotations: Rt.optional(),
    _meta: B(u(), V()).optional(),
  }),
  Py = m({
    type: b("tool_use"),
    name: u(),
    id: u(),
    input: B(u(), V()),
    _meta: B(u(), V()).optional(),
  }),
  Cy = m({
    type: b("resource"),
    resource: j([Ui, ji]),
    annotations: Rt.optional(),
    _meta: B(u(), V()).optional(),
  }),
  xy = Hi.extend({ type: b("resource_link") }),
  kr = j([br, yr, gr, xy, Cy]),
  Oy = m({ role: io, content: kr }),
  Ny = ne.extend({ description: u().optional(), messages: T(Oy) }),
  $y = be.extend({
    method: b("notifications/prompts/list_changed"),
    params: me.optional(),
  }),
  My = m({
    title: u().optional(),
    readOnlyHint: M().optional(),
    destructiveHint: M().optional(),
    idempotentHint: M().optional(),
    openWorldHint: M().optional(),
  }),
  qy = m({ taskSupport: O(["required", "optional", "forbidden"]).optional() }),
  Yi = m({
    ...yt.shape,
    ...no.shape,
    description: u().optional(),
    inputSchema: m({
      type: b("object"),
      properties: B(u(), te).optional(),
      required: T(u()).optional(),
    }).catchall(V()),
    outputSchema: m({
      type: b("object"),
      properties: B(u(), te).optional(),
      required: T(u()).optional(),
    })
      .catchall(V())
      .optional(),
    annotations: My.optional(),
    execution: qy.optional(),
    _meta: B(u(), V()).optional(),
  }),
  Ji = ro.extend({ method: b("tools/list") }),
  zy = so.extend({ tools: T(Yi) }),
  wr = ne.extend({
    content: T(kr).default([]),
    structuredContent: B(u(), V()).optional(),
    isError: M().optional(),
  });
wr.or(ne.extend({ toolResult: V() }));
const Fy = oo.extend({ name: u(), arguments: B(u(), V()).optional() }),
  _r = oe.extend({ method: b("tools/call"), params: Fy }),
  By = be.extend({
    method: b("notifications/tools/list_changed"),
    params: me.optional(),
  });
m({
  autoRefresh: M().default(!0),
  debounceMs: S().int().nonnegative().default(300),
});
const qo = O([
    "debug",
    "info",
    "notice",
    "warning",
    "error",
    "critical",
    "alert",
    "emergency",
  ]),
  Ly = ue.extend({ level: qo }),
  Wi = oe.extend({ method: b("logging/setLevel"), params: Ly }),
  Uy = me.extend({ level: qo, logger: u().optional(), data: V() }),
  jy = be.extend({ method: b("notifications/message"), params: Uy }),
  Hy = m({ name: u().optional() }),
  Zy = m({
    hints: T(Hy).optional(),
    costPriority: S().min(0).max(1).optional(),
    speedPriority: S().min(0).max(1).optional(),
    intelligencePriority: S().min(0).max(1).optional(),
  }),
  Vy = m({ mode: O(["auto", "required", "none"]).optional() }),
  Gy = m({
    type: b("tool_result"),
    toolUseId: u().describe(
      "The unique identifier for the corresponding tool call.",
    ),
    content: T(kr).default([]),
    structuredContent: m({}).loose().optional(),
    isError: M().optional(),
    _meta: B(u(), V()).optional(),
  }),
  Yy = Ai("type", [br, yr, gr]),
  zo = Ai("type", [br, yr, gr, Py, Gy]),
  Jy = m({ role: io, content: j([zo, T(zo)]), _meta: B(u(), V()).optional() }),
  Wy = oo.extend({
    messages: T(Jy),
    modelPreferences: Zy.optional(),
    systemPrompt: u().optional(),
    includeContext: O(["none", "thisServer", "allServers"]).optional(),
    temperature: S().optional(),
    maxTokens: S().int(),
    stopSequences: T(u()).optional(),
    metadata: te.optional(),
    tools: T(Yi).optional(),
    toolChoice: Vy.optional(),
  }),
  Ky = oe.extend({ method: b("sampling/createMessage"), params: Wy }),
  Ki = ne.extend({
    model: u(),
    stopReason: K(O(["endTurn", "stopSequence", "maxTokens"]).or(u())),
    role: io,
    content: Yy,
  }),
  Qi = ne.extend({
    model: u(),
    stopReason: K(
      O(["endTurn", "stopSequence", "maxTokens", "toolUse"]).or(u()),
    ),
    role: io,
    content: j([zo, T(zo)]),
  }),
  Qy = m({
    type: b("boolean"),
    title: u().optional(),
    description: u().optional(),
    default: M().optional(),
  }),
  Xy = m({
    type: b("string"),
    title: u().optional(),
    description: u().optional(),
    minLength: S().optional(),
    maxLength: S().optional(),
    format: O(["email", "uri", "date", "date-time"]).optional(),
    default: u().optional(),
  }),
  eg = m({
    type: O(["number", "integer"]),
    title: u().optional(),
    description: u().optional(),
    minimum: S().optional(),
    maximum: S().optional(),
    default: S().optional(),
  }),
  tg = m({
    type: b("string"),
    title: u().optional(),
    description: u().optional(),
    enum: T(u()),
    default: u().optional(),
  }),
  og = m({
    type: b("string"),
    title: u().optional(),
    description: u().optional(),
    oneOf: T(m({ const: u(), title: u() })),
    default: u().optional(),
  }),
  ng = m({
    type: b("string"),
    title: u().optional(),
    description: u().optional(),
    enum: T(u()),
    enumNames: T(u()).optional(),
    default: u().optional(),
  }),
  rg = j([tg, og]),
  sg = m({
    type: b("array"),
    title: u().optional(),
    description: u().optional(),
    minItems: S().optional(),
    maxItems: S().optional(),
    items: m({ type: b("string"), enum: T(u()) }),
    default: T(u()).optional(),
  }),
  ag = m({
    type: b("array"),
    title: u().optional(),
    description: u().optional(),
    minItems: S().optional(),
    maxItems: S().optional(),
    items: m({ anyOf: T(m({ const: u(), title: u() })) }),
    default: T(u()).optional(),
  }),
  ig = j([sg, ag]),
  cg = j([ng, rg, ig]),
  lg = j([cg, Qy, Xy, eg]),
  dg = oo.extend({
    mode: b("form").optional(),
    message: u(),
    requestedSchema: m({
      type: b("object"),
      properties: B(u(), lg),
      required: T(u()).optional(),
    }),
  }),
  ug = oo.extend({
    mode: b("url"),
    message: u(),
    elicitationId: u(),
    url: u().url(),
  }),
  pg = j([dg, ug]),
  hg = oe.extend({ method: b("elicitation/create"), params: pg }),
  fg = me.extend({ elicitationId: u() }),
  mg = be.extend({
    method: b("notifications/elicitation/complete"),
    params: fg,
  }),
  Tn = ne.extend({
    action: O(["accept", "decline", "cancel"]),
    content: Oi(
      (e) => (e === null ? void 0 : e),
      B(u(), j([u(), S(), M(), T(u())])).optional(),
    ),
  }),
  bg = m({ type: b("ref/resource"), uri: u() }),
  yg = m({ type: b("ref/prompt"), name: u() }),
  gg = ue.extend({
    ref: j([yg, bg]),
    argument: m({ name: u(), value: u() }),
    context: m({ arguments: B(u(), u()).optional() }).optional(),
  }),
  kg = oe.extend({ method: b("completion/complete"), params: gg }),
  wg = ne.extend({
    completion: ie({
      values: T(u()).max(100),
      total: K(S().int()),
      hasMore: K(M()),
    }),
  }),
  _g = m({
    uri: u().startsWith("file://"),
    name: u().optional(),
    _meta: B(u(), V()).optional(),
  }),
  vg = oe.extend({ method: b("roots/list"), params: ue.optional() }),
  Xi = ne.extend({ roots: T(_g) }),
  Ig = be.extend({
    method: b("notifications/roots/list_changed"),
    params: me.optional(),
  });
j([ar, sr, kg, Wi, Ey, Ty, Zi, Vi, Gi, ky, _y, _r, Ji, cr, dr, ur, hr]);
j([rr, ir, Bi, Ig, Mo]);
j([nr, Ki, Qi, Tn, Xi, lr, pr, en]);
j([ar, Ky, hg, vg, cr, dr, ur, hr]);
j([rr, ir, jy, Iy, yy, By, $y, Mo, mg]);
j([nr, sy, wg, Ny, Ay, hy, fy, by, wr, zy, lr, pr, en]);
class q extends Error {
  constructor(t, n, o) {
    (super(`MCP error ${t}: ${n}`),
      (this.code = t),
      (this.data = o),
      (this.name = "McpError"));
  }
  static fromError(t, n, o) {
    if (t === F.UrlElicitationRequired && o) {
      const r = o;
      if (r.elicitations) return new Sg(r.elicitations, n);
    }
    return new q(t, n, o);
  }
}
class Sg extends q {
  constructor(t, n = `URL elicitation${t.length > 1 ? "s" : ""} required`) {
    super(F.UrlElicitationRequired, n, { elicitations: t });
  }
  get elicitations() {
    var t;
    return ((t = this.data) == null ? void 0 : t.elicitations) ?? [];
  }
}
function Be(e) {
  return e === "completed" || e === "failed" || e === "cancelled";
}
new Set("ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnopqrstuvxyz0123456789");
function Ls(e) {
  const t = ki(e),
    n = t == null ? void 0 : t.method;
  if (!n) throw new Error("Schema is missing a method literal");
  const o = Om(n);
  if (typeof o != "string")
    throw new Error("Schema method literal must be a string");
  return o;
}
function Us(e, t) {
  const n = Bt(e, t);
  if (!n.success) throw n.error;
  return n.data;
}
const Dg = 6e4;
class Tg {
  constructor(t) {
    ((this._options = t),
      (this._requestMessageId = 0),
      (this._requestHandlers = new Map()),
      (this._requestHandlerAbortControllers = new Map()),
      (this._notificationHandlers = new Map()),
      (this._responseHandlers = new Map()),
      (this._progressHandlers = new Map()),
      (this._timeoutInfo = new Map()),
      (this._pendingDebouncedNotifications = new Set()),
      (this._taskProgressTokens = new Map()),
      (this._requestResolvers = new Map()),
      this.setNotificationHandler(rr, (n) => {
        this._oncancel(n);
      }),
      this.setNotificationHandler(ir, (n) => {
        this._onprogress(n);
      }),
      this.setRequestHandler(ar, (n) => ({})),
      (this._taskStore = t == null ? void 0 : t.taskStore),
      (this._taskMessageQueue = t == null ? void 0 : t.taskMessageQueue),
      this._taskStore &&
        (this.setRequestHandler(cr, async (n, o) => {
          const r = await this._taskStore.getTask(n.params.taskId, o.sessionId);
          if (!r)
            throw new q(
              F.InvalidParams,
              "Failed to retrieve task: Task not found",
            );
          return { ...r };
        }),
        this.setRequestHandler(dr, async (n, o) => {
          const r = async () => {
            var i;
            const s = n.params.taskId;
            if (this._taskMessageQueue) {
              let c;
              for (
                ;
                (c = await this._taskMessageQueue.dequeue(s, o.sessionId));
              ) {
                if (c.type === "response" || c.type === "error") {
                  const l = c.message,
                    d = l.id,
                    p = this._requestResolvers.get(d);
                  if (p)
                    if (
                      (this._requestResolvers.delete(d), c.type === "response")
                    )
                      p(l);
                    else {
                      const h = l,
                        f = new q(h.error.code, h.error.message, h.error.data);
                      p(f);
                    }
                  else {
                    const h = c.type === "response" ? "Response" : "Error";
                    this._onerror(
                      new Error(`${h} handler missing for request ${d}`),
                    );
                  }
                  continue;
                }
                await ((i = this._transport) == null
                  ? void 0
                  : i.send(c.message, { relatedRequestId: o.requestId }));
              }
            }
            const a = await this._taskStore.getTask(s, o.sessionId);
            if (!a) throw new q(F.InvalidParams, `Task not found: ${s}`);
            if (!Be(a.status))
              return (await this._waitForTaskUpdate(s, o.signal), await r());
            if (Be(a.status)) {
              const c = await this._taskStore.getTaskResult(s, o.sessionId);
              return (
                this._clearTaskQueue(s),
                { ...c, _meta: { ...c._meta, [Le]: { taskId: s } } }
              );
            }
            return await r();
          };
          return await r();
        }),
        this.setRequestHandler(ur, async (n, o) => {
          var r;
          try {
            const { tasks: s, nextCursor: a } = await this._taskStore.listTasks(
              (r = n.params) == null ? void 0 : r.cursor,
              o.sessionId,
            );
            return { tasks: s, nextCursor: a, _meta: {} };
          } catch (s) {
            throw new q(
              F.InvalidParams,
              `Failed to list tasks: ${s instanceof Error ? s.message : String(s)}`,
            );
          }
        }),
        this.setRequestHandler(hr, async (n, o) => {
          try {
            const r = await this._taskStore.getTask(
              n.params.taskId,
              o.sessionId,
            );
            if (!r)
              throw new q(
                F.InvalidParams,
                `Task not found: ${n.params.taskId}`,
              );
            if (Be(r.status))
              throw new q(
                F.InvalidParams,
                `Cannot cancel task in terminal status: ${r.status}`,
              );
            (await this._taskStore.updateTaskStatus(
              n.params.taskId,
              "cancelled",
              "Client cancelled task execution.",
              o.sessionId,
            ),
              this._clearTaskQueue(n.params.taskId));
            const s = await this._taskStore.getTask(
              n.params.taskId,
              o.sessionId,
            );
            if (!s)
              throw new q(
                F.InvalidParams,
                `Task not found after cancellation: ${n.params.taskId}`,
              );
            return { _meta: {}, ...s };
          } catch (r) {
            throw r instanceof q
              ? r
              : new q(
                  F.InvalidRequest,
                  `Failed to cancel task: ${r instanceof Error ? r.message : String(r)}`,
                );
          }
        })));
  }
  async _oncancel(t) {
    if (!t.params.requestId) return;
    const n = this._requestHandlerAbortControllers.get(t.params.requestId);
    n == null || n.abort(t.params.reason);
  }
  _setupTimeout(t, n, o, r, s = !1) {
    this._timeoutInfo.set(t, {
      timeoutId: setTimeout(r, n),
      startTime: Date.now(),
      timeout: n,
      maxTotalTimeout: o,
      resetTimeoutOnProgress: s,
      onTimeout: r,
    });
  }
  _resetTimeout(t) {
    const n = this._timeoutInfo.get(t);
    if (!n) return !1;
    const o = Date.now() - n.startTime;
    if (n.maxTotalTimeout && o >= n.maxTotalTimeout)
      throw (
        this._timeoutInfo.delete(t),
        q.fromError(F.RequestTimeout, "Maximum total timeout exceeded", {
          maxTotalTimeout: n.maxTotalTimeout,
          totalElapsed: o,
        })
      );
    return (
      clearTimeout(n.timeoutId),
      (n.timeoutId = setTimeout(n.onTimeout, n.timeout)),
      !0
    );
  }
  _cleanupTimeout(t) {
    const n = this._timeoutInfo.get(t);
    n && (clearTimeout(n.timeoutId), this._timeoutInfo.delete(t));
  }
  async connect(t) {
    var s, a, i;
    if (this._transport)
      throw new Error(
        "Already connected to a transport. Call close() before connecting to a new transport, or use a separate Protocol instance per connection.",
      );
    this._transport = t;
    const n = (s = this.transport) == null ? void 0 : s.onclose;
    this._transport.onclose = () => {
      (n == null || n(), this._onclose());
    };
    const o = (a = this.transport) == null ? void 0 : a.onerror;
    this._transport.onerror = (c) => {
      (o == null || o(c), this._onerror(c));
    };
    const r = (i = this._transport) == null ? void 0 : i.onmessage;
    ((this._transport.onmessage = (c, l) => {
      (r == null || r(c, l),
        Ze(c) || vo(c)
          ? this._onresponse(c)
          : at(c)
            ? this._onrequest(c, l)
            : Jb(c)
              ? this._onnotification(c)
              : this._onerror(
                  new Error(`Unknown message type: ${JSON.stringify(c)}`),
                ));
    }),
      await this._transport.start());
  }
  _onclose() {
    var o;
    const t = this._responseHandlers;
    ((this._responseHandlers = new Map()),
      this._progressHandlers.clear(),
      this._taskProgressTokens.clear(),
      this._pendingDebouncedNotifications.clear());
    for (const r of this._timeoutInfo.values()) clearTimeout(r.timeoutId);
    this._timeoutInfo.clear();
    for (const r of this._requestHandlerAbortControllers.values()) r.abort();
    this._requestHandlerAbortControllers.clear();
    const n = q.fromError(F.ConnectionClosed, "Connection closed");
    ((this._transport = void 0), (o = this.onclose) == null || o.call(this));
    for (const r of t.values()) r(n);
  }
  _onerror(t) {
    var n;
    (n = this.onerror) == null || n.call(this, t);
  }
  _onnotification(t) {
    const n =
      this._notificationHandlers.get(t.method) ??
      this.fallbackNotificationHandler;
    n !== void 0 &&
      Promise.resolve()
        .then(() => n(t))
        .catch((o) =>
          this._onerror(
            new Error(`Uncaught error in notification handler: ${o}`),
          ),
        );
  }
  _onrequest(t, n) {
    var d, p, h, f;
    const o =
        this._requestHandlers.get(t.method) ?? this.fallbackRequestHandler,
      r = this._transport,
      s =
        (h =
          (p = (d = t.params) == null ? void 0 : d._meta) == null
            ? void 0
            : p[Le]) == null
          ? void 0
          : h.taskId;
    if (o === void 0) {
      const y = {
        jsonrpc: "2.0",
        id: t.id,
        error: { code: F.MethodNotFound, message: "Method not found" },
      };
      s && this._taskMessageQueue
        ? this._enqueueTaskMessage(
            s,
            { type: "error", message: y, timestamp: Date.now() },
            r == null ? void 0 : r.sessionId,
          ).catch((w) =>
            this._onerror(new Error(`Failed to enqueue error response: ${w}`)),
          )
        : r == null ||
          r
            .send(y)
            .catch((w) =>
              this._onerror(
                new Error(`Failed to send an error response: ${w}`),
              ),
            );
      return;
    }
    const a = new AbortController();
    this._requestHandlerAbortControllers.set(t.id, a);
    const i = Yb(t.params) ? t.params.task : void 0,
      c = this._taskStore
        ? this.requestTaskStore(t, r == null ? void 0 : r.sessionId)
        : void 0,
      l = {
        signal: a.signal,
        sessionId: r == null ? void 0 : r.sessionId,
        _meta: (f = t.params) == null ? void 0 : f._meta,
        sendNotification: async (y) => {
          if (a.signal.aborted) return;
          const w = { relatedRequestId: t.id };
          (s && (w.relatedTask = { taskId: s }), await this.notification(y, w));
        },
        sendRequest: async (y, w, v) => {
          var A;
          if (a.signal.aborted)
            throw new q(F.ConnectionClosed, "Request was cancelled");
          const I = { ...v, relatedRequestId: t.id };
          s && !I.relatedTask && (I.relatedTask = { taskId: s });
          const $ = ((A = I.relatedTask) == null ? void 0 : A.taskId) ?? s;
          return (
            $ && c && (await c.updateTaskStatus($, "input_required")),
            await this.request(y, w, I)
          );
        },
        authInfo: n == null ? void 0 : n.authInfo,
        requestId: t.id,
        requestInfo: n == null ? void 0 : n.requestInfo,
        taskId: s,
        taskStore: c,
        taskRequestedTtl: i == null ? void 0 : i.ttl,
        closeSSEStream: n == null ? void 0 : n.closeSSEStream,
        closeStandaloneSSEStream:
          n == null ? void 0 : n.closeStandaloneSSEStream,
      };
    Promise.resolve()
      .then(() => {
        i && this.assertTaskHandlerCapability(t.method);
      })
      .then(() => o(t, l))
      .then(
        async (y) => {
          if (a.signal.aborted) return;
          const w = { result: y, jsonrpc: "2.0", id: t.id };
          s && this._taskMessageQueue
            ? await this._enqueueTaskMessage(
                s,
                { type: "response", message: w, timestamp: Date.now() },
                r == null ? void 0 : r.sessionId,
              )
            : await (r == null ? void 0 : r.send(w));
        },
        async (y) => {
          if (a.signal.aborted) return;
          const w = {
            jsonrpc: "2.0",
            id: t.id,
            error: {
              code: Number.isSafeInteger(y.code) ? y.code : F.InternalError,
              message: y.message ?? "Internal error",
              ...(y.data !== void 0 && { data: y.data }),
            },
          };
          s && this._taskMessageQueue
            ? await this._enqueueTaskMessage(
                s,
                { type: "error", message: w, timestamp: Date.now() },
                r == null ? void 0 : r.sessionId,
              )
            : await (r == null ? void 0 : r.send(w));
        },
      )
      .catch((y) => this._onerror(new Error(`Failed to send response: ${y}`)))
      .finally(() => {
        this._requestHandlerAbortControllers.get(t.id) === a &&
          this._requestHandlerAbortControllers.delete(t.id);
      });
  }
  _onprogress(t) {
    const { progressToken: n, ...o } = t.params,
      r = Number(n),
      s = this._progressHandlers.get(r);
    if (!s) {
      this._onerror(
        new Error(
          `Received a progress notification for an unknown token: ${JSON.stringify(t)}`,
        ),
      );
      return;
    }
    const a = this._responseHandlers.get(r),
      i = this._timeoutInfo.get(r);
    if (i && a && i.resetTimeoutOnProgress)
      try {
        this._resetTimeout(r);
      } catch (c) {
        (this._responseHandlers.delete(r),
          this._progressHandlers.delete(r),
          this._cleanupTimeout(r),
          a(c));
        return;
      }
    s(o);
  }
  _onresponse(t) {
    const n = Number(t.id),
      o = this._requestResolvers.get(n);
    if (o) {
      if ((this._requestResolvers.delete(n), Ze(t))) o(t);
      else {
        const a = new q(t.error.code, t.error.message, t.error.data);
        o(a);
      }
      return;
    }
    const r = this._responseHandlers.get(n);
    if (r === void 0) {
      this._onerror(
        new Error(
          `Received a response for an unknown message ID: ${JSON.stringify(t)}`,
        ),
      );
      return;
    }
    (this._responseHandlers.delete(n), this._cleanupTimeout(n));
    let s = !1;
    if (Ze(t) && t.result && typeof t.result == "object") {
      const a = t.result;
      if (a.task && typeof a.task == "object") {
        const i = a.task;
        typeof i.taskId == "string" &&
          ((s = !0), this._taskProgressTokens.set(i.taskId, n));
      }
    }
    if ((s || this._progressHandlers.delete(n), Ze(t))) r(t);
    else {
      const a = q.fromError(t.error.code, t.error.message, t.error.data);
      r(a);
    }
  }
  get transport() {
    return this._transport;
  }
  async close() {
    var t;
    await ((t = this._transport) == null ? void 0 : t.close());
  }
  async *requestStream(t, n, o) {
    var a, i;
    const { task: r } = o ?? {};
    if (!r) {
      try {
        yield { type: "result", result: await this.request(t, n, o) };
      } catch (c) {
        yield {
          type: "error",
          error: c instanceof q ? c : new q(F.InternalError, String(c)),
        };
      }
      return;
    }
    let s;
    try {
      const c = await this.request(t, en, o);
      if (c.task)
        ((s = c.task.taskId), yield { type: "taskCreated", task: c.task });
      else throw new q(F.InternalError, "Task creation did not return a task");
      for (;;) {
        const l = await this.getTask({ taskId: s }, o);
        if ((yield { type: "taskStatus", task: l }, Be(l.status))) {
          l.status === "completed"
            ? yield {
                type: "result",
                result: await this.getTaskResult({ taskId: s }, n, o),
              }
            : l.status === "failed"
              ? yield {
                  type: "error",
                  error: new q(F.InternalError, `Task ${s} failed`),
                }
              : l.status === "cancelled" &&
                (yield {
                  type: "error",
                  error: new q(F.InternalError, `Task ${s} was cancelled`),
                });
          return;
        }
        if (l.status === "input_required") {
          yield {
            type: "result",
            result: await this.getTaskResult({ taskId: s }, n, o),
          };
          return;
        }
        const d =
          l.pollInterval ??
          ((a = this._options) == null ? void 0 : a.defaultTaskPollInterval) ??
          1e3;
        (await new Promise((p) => setTimeout(p, d)),
          (i = o == null ? void 0 : o.signal) == null || i.throwIfAborted());
      }
    } catch (c) {
      yield {
        type: "error",
        error: c instanceof q ? c : new q(F.InternalError, String(c)),
      };
    }
  }
  request(t, n, o) {
    const {
      relatedRequestId: r,
      resumptionToken: s,
      onresumptiontoken: a,
      task: i,
      relatedTask: c,
    } = o ?? {};
    return new Promise((l, d) => {
      var $, A, D, C, P;
      const p = (E) => {
        d(E);
      };
      if (!this._transport) {
        p(new Error("Not connected"));
        return;
      }
      if (
        (($ = this._options) == null ? void 0 : $.enforceStrictCapabilities) ===
        !0
      )
        try {
          (this.assertCapabilityForMethod(t.method),
            i && this.assertTaskCapability(t.method));
        } catch (E) {
          p(E);
          return;
        }
      (A = o == null ? void 0 : o.signal) == null || A.throwIfAborted();
      const h = this._requestMessageId++,
        f = { ...t, jsonrpc: "2.0", id: h };
      (o != null &&
        o.onprogress &&
        (this._progressHandlers.set(h, o.onprogress),
        (f.params = {
          ...t.params,
          _meta: {
            ...(((D = t.params) == null ? void 0 : D._meta) || {}),
            progressToken: h,
          },
        })),
        i && (f.params = { ...f.params, task: i }),
        c &&
          (f.params = {
            ...f.params,
            _meta: {
              ...(((C = f.params) == null ? void 0 : C._meta) || {}),
              [Le]: c,
            },
          }));
      const y = (E) => {
        var W;
        (this._responseHandlers.delete(h),
          this._progressHandlers.delete(h),
          this._cleanupTimeout(h),
          (W = this._transport) == null ||
            W.send(
              {
                jsonrpc: "2.0",
                method: "notifications/cancelled",
                params: { requestId: h, reason: String(E) },
              },
              { relatedRequestId: r, resumptionToken: s, onresumptiontoken: a },
            ).catch((re) =>
              this._onerror(new Error(`Failed to send cancellation: ${re}`)),
            ));
        const H = E instanceof q ? E : new q(F.RequestTimeout, String(E));
        d(H);
      };
      (this._responseHandlers.set(h, (E) => {
        var H;
        if (!((H = o == null ? void 0 : o.signal) != null && H.aborted)) {
          if (E instanceof Error) return d(E);
          try {
            const W = Bt(n, E.result);
            W.success ? l(W.data) : d(W.error);
          } catch (W) {
            d(W);
          }
        }
      }),
        (P = o == null ? void 0 : o.signal) == null ||
          P.addEventListener("abort", () => {
            var E;
            y((E = o == null ? void 0 : o.signal) == null ? void 0 : E.reason);
          }));
      const w = (o == null ? void 0 : o.timeout) ?? Dg,
        v = () =>
          y(q.fromError(F.RequestTimeout, "Request timed out", { timeout: w }));
      this._setupTimeout(
        h,
        w,
        o == null ? void 0 : o.maxTotalTimeout,
        v,
        (o == null ? void 0 : o.resetTimeoutOnProgress) ?? !1,
      );
      const I = c == null ? void 0 : c.taskId;
      if (I) {
        const E = (H) => {
          const W = this._responseHandlers.get(h);
          W
            ? W(H)
            : this._onerror(
                new Error(
                  `Response handler missing for side-channeled request ${h}`,
                ),
              );
        };
        (this._requestResolvers.set(h, E),
          this._enqueueTaskMessage(I, {
            type: "request",
            message: f,
            timestamp: Date.now(),
          }).catch((H) => {
            (this._cleanupTimeout(h), d(H));
          }));
      } else
        this._transport
          .send(f, {
            relatedRequestId: r,
            resumptionToken: s,
            onresumptiontoken: a,
          })
          .catch((E) => {
            (this._cleanupTimeout(h), d(E));
          });
    });
  }
  async getTask(t, n) {
    return this.request({ method: "tasks/get", params: t }, lr, n);
  }
  async getTaskResult(t, n, o) {
    return this.request({ method: "tasks/result", params: t }, n, o);
  }
  async listTasks(t, n) {
    return this.request({ method: "tasks/list", params: t }, pr, n);
  }
  async cancelTask(t, n) {
    return this.request({ method: "tasks/cancel", params: t }, uy, n);
  }
  async notification(t, n) {
    var i, c, l, d;
    if (!this._transport) throw new Error("Not connected");
    this.assertNotificationCapability(t.method);
    const o =
      (i = n == null ? void 0 : n.relatedTask) == null ? void 0 : i.taskId;
    if (o) {
      const p = {
        ...t,
        jsonrpc: "2.0",
        params: {
          ...t.params,
          _meta: {
            ...(((c = t.params) == null ? void 0 : c._meta) || {}),
            [Le]: n.relatedTask,
          },
        },
      };
      await this._enqueueTaskMessage(o, {
        type: "notification",
        message: p,
        timestamp: Date.now(),
      });
      return;
    }
    if (
      (
        ((l = this._options) == null
          ? void 0
          : l.debouncedNotificationMethods) ?? []
      ).includes(t.method) &&
      !t.params &&
      !(n != null && n.relatedRequestId) &&
      !(n != null && n.relatedTask)
    ) {
      if (this._pendingDebouncedNotifications.has(t.method)) return;
      (this._pendingDebouncedNotifications.add(t.method),
        Promise.resolve().then(() => {
          var h, f;
          if (
            (this._pendingDebouncedNotifications.delete(t.method),
            !this._transport)
          )
            return;
          let p = { ...t, jsonrpc: "2.0" };
          (n != null &&
            n.relatedTask &&
            (p = {
              ...p,
              params: {
                ...p.params,
                _meta: {
                  ...(((h = p.params) == null ? void 0 : h._meta) || {}),
                  [Le]: n.relatedTask,
                },
              },
            }),
            (f = this._transport) == null ||
              f.send(p, n).catch((y) => this._onerror(y)));
        }));
      return;
    }
    let a = { ...t, jsonrpc: "2.0" };
    (n != null &&
      n.relatedTask &&
      (a = {
        ...a,
        params: {
          ...a.params,
          _meta: {
            ...(((d = a.params) == null ? void 0 : d._meta) || {}),
            [Le]: n.relatedTask,
          },
        },
      }),
      await this._transport.send(a, n));
  }
  setRequestHandler(t, n) {
    const o = Ls(t);
    (this.assertRequestHandlerCapability(o),
      this._requestHandlers.set(o, (r, s) => {
        const a = Us(t, r);
        return Promise.resolve(n(a, s));
      }));
  }
  removeRequestHandler(t) {
    this._requestHandlers.delete(t);
  }
  assertCanSetRequestHandler(t) {
    if (this._requestHandlers.has(t))
      throw new Error(
        `A request handler for ${t} already exists, which would be overridden`,
      );
  }
  setNotificationHandler(t, n) {
    const o = Ls(t);
    this._notificationHandlers.set(o, (r) => {
      const s = Us(t, r);
      return Promise.resolve(n(s));
    });
  }
  removeNotificationHandler(t) {
    this._notificationHandlers.delete(t);
  }
  _cleanupTaskProgressHandler(t) {
    const n = this._taskProgressTokens.get(t);
    n !== void 0 &&
      (this._progressHandlers.delete(n), this._taskProgressTokens.delete(t));
  }
  async _enqueueTaskMessage(t, n, o) {
    var s;
    if (!this._taskStore || !this._taskMessageQueue)
      throw new Error(
        "Cannot enqueue task message: taskStore and taskMessageQueue are not configured",
      );
    const r = (s = this._options) == null ? void 0 : s.maxTaskQueueSize;
    await this._taskMessageQueue.enqueue(t, n, o, r);
  }
  async _clearTaskQueue(t, n) {
    if (this._taskMessageQueue) {
      const o = await this._taskMessageQueue.dequeueAll(t, n);
      for (const r of o)
        if (r.type === "request" && at(r.message)) {
          const s = r.message.id,
            a = this._requestResolvers.get(s);
          a
            ? (a(new q(F.InternalError, "Task cancelled or completed")),
              this._requestResolvers.delete(s))
            : this._onerror(
                new Error(
                  `Resolver missing for request ${s} during task ${t} cleanup`,
                ),
              );
        }
    }
  }
  async _waitForTaskUpdate(t, n) {
    var r, s;
    let o =
      ((r = this._options) == null ? void 0 : r.defaultTaskPollInterval) ?? 1e3;
    try {
      const a = await ((s = this._taskStore) == null ? void 0 : s.getTask(t));
      a != null && a.pollInterval && (o = a.pollInterval);
    } catch {}
    return new Promise((a, i) => {
      if (n.aborted) {
        i(new q(F.InvalidRequest, "Request cancelled"));
        return;
      }
      const c = setTimeout(a, o);
      n.addEventListener(
        "abort",
        () => {
          (clearTimeout(c), i(new q(F.InvalidRequest, "Request cancelled")));
        },
        { once: !0 },
      );
    });
  }
  requestTaskStore(t, n) {
    const o = this._taskStore;
    if (!o) throw new Error("No task store configured");
    return {
      createTask: async (r) => {
        if (!t) throw new Error("No request provided");
        return await o.createTask(
          r,
          t.id,
          { method: t.method, params: t.params },
          n,
        );
      },
      getTask: async (r) => {
        const s = await o.getTask(r, n);
        if (!s)
          throw new q(
            F.InvalidParams,
            "Failed to retrieve task: Task not found",
          );
        return s;
      },
      storeTaskResult: async (r, s, a) => {
        await o.storeTaskResult(r, s, a, n);
        const i = await o.getTask(r, n);
        if (i) {
          const c = Mo.parse({
            method: "notifications/tasks/status",
            params: i,
          });
          (await this.notification(c),
            Be(i.status) && this._cleanupTaskProgressHandler(r));
        }
      },
      getTaskResult: (r) => o.getTaskResult(r, n),
      updateTaskStatus: async (r, s, a) => {
        const i = await o.getTask(r, n);
        if (!i)
          throw new q(
            F.InvalidParams,
            `Task "${r}" not found - it may have been cleaned up`,
          );
        if (Be(i.status))
          throw new q(
            F.InvalidParams,
            `Cannot update task "${r}" from terminal status "${i.status}" to "${s}". Terminal states (completed, failed, cancelled) cannot transition to other states.`,
          );
        await o.updateTaskStatus(r, s, a, n);
        const c = await o.getTask(r, n);
        if (c) {
          const l = Mo.parse({
            method: "notifications/tasks/status",
            params: c,
          });
          (await this.notification(l),
            Be(c.status) && this._cleanupTaskProgressHandler(r));
        }
      },
      listTasks: (r) => o.listTasks(r, n),
    };
  }
}
function js(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function Ag(e, t) {
  const n = { ...e };
  for (const o in t) {
    const r = o,
      s = t[r];
    if (s === void 0) continue;
    const a = n[r];
    js(a) && js(s) ? (n[r] = { ...a, ...s }) : (n[r] = s);
  }
  return n;
}
class ec {
  constructor(t) {}
  getValidator(t) {
    return (n) => ({ valid: !0, data: n, errorMessage: void 0 });
  }
}
const Rg = new ec();
class Eg {
  constructor(t) {}
}
class Pg extends Tg {
  constructor(t, n) {
    (super(n),
      (this._serverInfo = t),
      (this._loggingLevels = new Map()),
      (this.LOG_LEVEL_SEVERITY = new Map(qo.options.map((o, r) => [o, r]))),
      (this.isMessageIgnored = (o, r) => {
        const s = this._loggingLevels.get(r);
        return s
          ? this.LOG_LEVEL_SEVERITY.get(o) < this.LOG_LEVEL_SEVERITY.get(s)
          : !1;
      }),
      (this._capabilities = (n == null ? void 0 : n.capabilities) ?? {}),
      (this._instructions = n == null ? void 0 : n.instructions),
      (this._jsonSchemaValidator =
        (n == null ? void 0 : n.jsonSchemaValidator) ?? new ec()),
      this.setRequestHandler(sr, (o) => this._oninitialize(o)),
      this.setNotificationHandler(Bi, () => {
        var o;
        return (o = this.oninitialized) == null ? void 0 : o.call(this);
      }),
      this._capabilities.logging &&
        this.setRequestHandler(Wi, async (o, r) => {
          var c;
          const s =
              r.sessionId ||
              ((c = r.requestInfo) == null
                ? void 0
                : c.headers["mcp-session-id"]) ||
              void 0,
            { level: a } = o.params,
            i = qo.safeParse(a);
          return (i.success && this._loggingLevels.set(s, i.data), {});
        }));
  }
  get experimental() {
    return (
      this._experimental || (this._experimental = { tasks: new Eg(this) }),
      this._experimental
    );
  }
  registerCapabilities(t) {
    if (this.transport)
      throw new Error(
        "Cannot register capabilities after connecting to transport",
      );
    this._capabilities = Ag(this._capabilities, t);
  }
  setRequestHandler(t, n) {
    var i;
    const o = ki(t),
      r = o == null ? void 0 : o.method;
    if (!r) throw new Error("Schema is missing a method literal");
    let s;
    if (Ko(r)) {
      const c = r,
        l = (i = c._zod) == null ? void 0 : i.def;
      s = (l == null ? void 0 : l.value) ?? c.value;
    } else {
      const c = r,
        l = c._def;
      s = (l == null ? void 0 : l.value) ?? c.value;
    }
    if (typeof s != "string")
      throw new Error("Schema method literal must be a string");
    if (s === "tools/call") {
      const c = async (l, d) => {
        const p = Bt(_r, l);
        if (!p.success) {
          const w =
            p.error instanceof Error ? p.error.message : String(p.error);
          throw new q(F.InvalidParams, `Invalid tools/call request: ${w}`);
        }
        const { params: h } = p.data,
          f = await Promise.resolve(n(l, d));
        if (h.task) {
          const w = Bt(en, f);
          if (!w.success) {
            const v =
              w.error instanceof Error ? w.error.message : String(w.error);
            throw new q(F.InvalidParams, `Invalid task creation result: ${v}`);
          }
          return w.data;
        }
        const y = Bt(wr, f);
        if (!y.success) {
          const w =
            y.error instanceof Error ? y.error.message : String(y.error);
          throw new q(F.InvalidParams, `Invalid tools/call result: ${w}`);
        }
        return y.data;
      };
      return super.setRequestHandler(t, c);
    }
    return super.setRequestHandler(t, n);
  }
  assertCapabilityForMethod(t) {
    var n, o, r;
    switch (t) {
      case "sampling/createMessage":
        if (!((n = this._clientCapabilities) != null && n.sampling))
          throw new Error(
            `Client does not support sampling (required for ${t})`,
          );
        break;
      case "elicitation/create":
        if (!((o = this._clientCapabilities) != null && o.elicitation))
          throw new Error(
            `Client does not support elicitation (required for ${t})`,
          );
        break;
      case "roots/list":
        if (!((r = this._clientCapabilities) != null && r.roots))
          throw new Error(
            `Client does not support listing roots (required for ${t})`,
          );
        break;
    }
  }
  assertNotificationCapability(t) {
    var n, o;
    switch (t) {
      case "notifications/message":
        if (!this._capabilities.logging)
          throw new Error(
            `Server does not support logging (required for ${t})`,
          );
        break;
      case "notifications/resources/updated":
      case "notifications/resources/list_changed":
        if (!this._capabilities.resources)
          throw new Error(
            `Server does not support notifying about resources (required for ${t})`,
          );
        break;
      case "notifications/tools/list_changed":
        if (!this._capabilities.tools)
          throw new Error(
            `Server does not support notifying of tool list changes (required for ${t})`,
          );
        break;
      case "notifications/prompts/list_changed":
        if (!this._capabilities.prompts)
          throw new Error(
            `Server does not support notifying of prompt list changes (required for ${t})`,
          );
        break;
      case "notifications/elicitation/complete":
        if (
          !(
            (o =
              (n = this._clientCapabilities) == null
                ? void 0
                : n.elicitation) != null && o.url
          )
        )
          throw new Error(
            `Client does not support URL elicitation (required for ${t})`,
          );
        break;
    }
  }
  assertRequestHandlerCapability(t) {
    if (this._capabilities)
      switch (t) {
        case "completion/complete":
          if (!this._capabilities.completions)
            throw new Error(
              `Server does not support completions (required for ${t})`,
            );
          break;
        case "logging/setLevel":
          if (!this._capabilities.logging)
            throw new Error(
              `Server does not support logging (required for ${t})`,
            );
          break;
        case "prompts/get":
        case "prompts/list":
          if (!this._capabilities.prompts)
            throw new Error(
              `Server does not support prompts (required for ${t})`,
            );
          break;
        case "resources/list":
        case "resources/templates/list":
        case "resources/read":
          if (!this._capabilities.resources)
            throw new Error(
              `Server does not support resources (required for ${t})`,
            );
          break;
        case "tools/call":
        case "tools/list":
          if (!this._capabilities.tools)
            throw new Error(
              `Server does not support tools (required for ${t})`,
            );
          break;
        case "tasks/get":
        case "tasks/list":
        case "tasks/result":
        case "tasks/cancel":
          if (!this._capabilities.tasks)
            throw new Error(
              `Server does not support tasks capability (required for ${t})`,
            );
          break;
      }
  }
  assertTaskCapability(t) {
    var n, o;
    (o = (n = this._clientCapabilities) == null ? void 0 : n.tasks) == null ||
      o.requests;
  }
  assertTaskHandlerCapability(t) {
    var n;
    this._capabilities &&
      ((n = this._capabilities.tasks) == null || n.requests, void 0);
  }
  async _oninitialize(t) {
    const n = t.params.protocolVersion;
    return (
      (this._clientCapabilities = t.params.capabilities),
      (this._clientVersion = t.params.clientInfo),
      {
        protocolVersion: _o.includes(n) ? n : Ni,
        capabilities: this.getCapabilities(),
        serverInfo: this._serverInfo,
        ...(this._instructions && { instructions: this._instructions }),
      }
    );
  }
  getClientCapabilities() {
    return this._clientCapabilities;
  }
  getClientVersion() {
    return this._clientVersion;
  }
  getCapabilities() {
    return this._capabilities;
  }
  async ping() {
    return this.request({ method: "ping" }, nr);
  }
  async createMessage(t, n) {
    var o, r;
    if (
      (t.tools || t.toolChoice) &&
      !(
        (r = (o = this._clientCapabilities) == null ? void 0 : o.sampling) !=
          null && r.tools
      )
    )
      throw new Error("Client does not support sampling tools capability.");
    if (t.messages.length > 0) {
      const s = t.messages[t.messages.length - 1],
        a = Array.isArray(s.content) ? s.content : [s.content],
        i = a.some((p) => p.type === "tool_result"),
        c = t.messages.length > 1 ? t.messages[t.messages.length - 2] : void 0,
        l = c ? (Array.isArray(c.content) ? c.content : [c.content]) : [],
        d = l.some((p) => p.type === "tool_use");
      if (i) {
        if (a.some((p) => p.type !== "tool_result"))
          throw new Error(
            "The last message must contain only tool_result content if any is present",
          );
        if (!d)
          throw new Error(
            "tool_result blocks are not matching any tool_use from the previous message",
          );
      }
      if (d) {
        const p = new Set(
            l.filter((f) => f.type === "tool_use").map((f) => f.id),
          ),
          h = new Set(
            a.filter((f) => f.type === "tool_result").map((f) => f.toolUseId),
          );
        if (p.size !== h.size || ![...p].every((f) => h.has(f)))
          throw new Error(
            "ids of tool_result blocks and tool_use blocks from previous message do not match",
          );
      }
    }
    return t.tools
      ? this.request({ method: "sampling/createMessage", params: t }, Qi, n)
      : this.request({ method: "sampling/createMessage", params: t }, Ki, n);
  }
  async elicitInput(t, n) {
    var r, s, a, i;
    switch (t.mode ?? "form") {
      case "url": {
        if (
          !(
            (s =
              (r = this._clientCapabilities) == null
                ? void 0
                : r.elicitation) != null && s.url
          )
        )
          throw new Error("Client does not support url elicitation.");
        const c = t;
        return this.request({ method: "elicitation/create", params: c }, Tn, n);
      }
      case "form": {
        if (
          !(
            (i =
              (a = this._clientCapabilities) == null
                ? void 0
                : a.elicitation) != null && i.form
          )
        )
          throw new Error("Client does not support form elicitation.");
        const c = t.mode === "form" ? t : { ...t, mode: "form" },
          l = await this.request(
            { method: "elicitation/create", params: c },
            Tn,
            n,
          );
        if (l.action === "accept" && l.content && c.requestedSchema)
          try {
            const p = this._jsonSchemaValidator.getValidator(c.requestedSchema)(
              l.content,
            );
            if (!p.valid)
              throw new q(
                F.InvalidParams,
                `Elicitation response content does not match requested schema: ${p.errorMessage}`,
              );
          } catch (d) {
            throw d instanceof q
              ? d
              : new q(
                  F.InternalError,
                  `Error validating elicitation response: ${d instanceof Error ? d.message : String(d)}`,
                );
          }
        return l;
      }
    }
  }
  createElicitationCompletionNotifier(t, n) {
    var o, r;
    if (
      !(
        (r = (o = this._clientCapabilities) == null ? void 0 : o.elicitation) !=
          null && r.url
      )
    )
      throw new Error(
        "Client does not support URL elicitation (required for notifications/elicitation/complete)",
      );
    return () =>
      this.notification(
        {
          method: "notifications/elicitation/complete",
          params: { elicitationId: t },
        },
        n,
      );
  }
  async listRoots(t, n) {
    return this.request({ method: "roots/list", params: t }, Xi, n);
  }
  async sendLoggingMessage(t, n) {
    if (this._capabilities.logging && !this.isMessageIgnored(t.level, n))
      return this.notification({ method: "notifications/message", params: t });
  }
  async sendResourceUpdated(t) {
    return this.notification({
      method: "notifications/resources/updated",
      params: t,
    });
  }
  async sendResourceListChanged() {
    return this.notification({
      method: "notifications/resources/list_changed",
    });
  }
  async sendToolListChanged() {
    return this.notification({ method: "notifications/tools/list_changed" });
  }
  async sendPromptListChanged() {
    return this.notification({ method: "notifications/prompts/list_changed" });
  }
}
const Hs = {};
class Cg {
  append(t) {
    this._buffer = this._buffer ? Buffer.concat([this._buffer, t]) : t;
  }
  readMessage() {
    if (!this._buffer) return null;
    const t = this._buffer.indexOf(`
`);
    if (t === -1) return null;
    const n = this._buffer.toString("utf8", 0, t).replace(/\r$/, "");
    return ((this._buffer = this._buffer.subarray(t + 1)), xg(n));
  }
  clear() {
    this._buffer = void 0;
  }
}
function xg(e) {
  return Dn.parse(JSON.parse(e));
}
function Og(e) {
  return (
    JSON.stringify(e) +
    `
`
  );
}
class Ng {
  constructor(t = Hs.stdin, n = Hs.stdout) {
    ((this._stdin = t),
      (this._stdout = n),
      (this._readBuffer = new Cg()),
      (this._started = !1),
      (this._ondata = (o) => {
        (this._readBuffer.append(o), this.processReadBuffer());
      }),
      (this._onerror = (o) => {
        var r;
        (r = this.onerror) == null || r.call(this, o);
      }));
  }
  async start() {
    if (this._started)
      throw new Error(
        "StdioServerTransport already started! If using Server class, note that connect() calls start() automatically.",
      );
    ((this._started = !0),
      this._stdin.on("data", this._ondata),
      this._stdin.on("error", this._onerror));
  }
  processReadBuffer() {
    var t, n;
    for (;;)
      try {
        const o = this._readBuffer.readMessage();
        if (o === null) break;
        (t = this.onmessage) == null || t.call(this, o);
      } catch (o) {
        (n = this.onerror) == null || n.call(this, o);
      }
  }
  async close() {
    var n;
    (this._stdin.off("data", this._ondata),
      this._stdin.off("error", this._onerror),
      this._stdin.listenerCount("data") === 0 && this._stdin.pause(),
      this._readBuffer.clear(),
      (n = this.onclose) == null || n.call(this));
  }
  send(t) {
    return new Promise((n) => {
      const o = Og(t);
      this._stdout.write(o) ? n() : this._stdout.once("drain", n);
    });
  }
}
var He = class extends Error {
    constructor(e, t) {
      (super(e, t), (this.name = "RequestError"));
    }
  },
  $g = (e) => (e instanceof He ? e : new He(e.message, { cause: e })),
  Mg = global.Request,
  Gt = class extends Mg {
    constructor(e, t) {
      var n;
      (typeof e == "object" && gt in e && (e = e[gt]()),
        typeof ((n = t == null ? void 0 : t.body) == null
          ? void 0
          : n.getReader) < "u" &&
          (t.duplex ?? (t.duplex = "half")),
        super(e, t));
    }
  },
  qg = (e) => {
    const t = [],
      n = e.rawHeaders;
    for (let o = 0; o < n.length; o += 2) {
      const { [o]: r, [o + 1]: s } = n;
      r.charCodeAt(0) !== 58 && t.push([r, s]);
    }
    return new Headers(t);
  },
  tc = Symbol("wrapBodyStream"),
  zg = (e, t, n, o, r) => {
    const s = { method: e, headers: n, signal: r.signal };
    if (e === "TRACE") {
      s.method = "GET";
      const a = new Gt(t, s);
      return (
        Object.defineProperty(a, "method", {
          get() {
            return "TRACE";
          },
        }),
        a
      );
    }
    if (!(e === "GET" || e === "HEAD"))
      if ("rawBody" in o && o.rawBody instanceof Buffer)
        s.body = new ReadableStream({
          start(a) {
            (a.enqueue(o.rawBody), a.close());
          },
        });
      else if (o[tc]) {
        let a;
        s.body = new ReadableStream({
          async pull(i) {
            try {
              a || (a = ms.Readable.toWeb(o).getReader());
              const { done: c, value: l } = await a.read();
              c ? i.close() : i.enqueue(l);
            } catch (c) {
              i.error(c);
            }
          },
        });
      } else s.body = ms.Readable.toWeb(o);
    return new Gt(t, s);
  },
  gt = Symbol("getRequestCache"),
  Io = Symbol("requestCache"),
  So = Symbol("incomingKey"),
  Fo = Symbol("urlKey"),
  pn = Symbol("headersKey"),
  Pe = Symbol("abortControllerKey"),
  Fg = Symbol("getAbortController"),
  co = {
    get method() {
      return this[So].method || "GET";
    },
    get url() {
      return this[Fo];
    },
    get headers() {
      return this[pn] || (this[pn] = qg(this[So]));
    },
    [Fg]() {
      return (this[gt](), this[Pe]);
    },
    [gt]() {
      return (
        this[Pe] || (this[Pe] = new AbortController()),
        this[Io] ||
          (this[Io] = zg(
            this.method,
            this[Fo],
            this.headers,
            this[So],
            this[Pe],
          ))
      );
    },
  };
[
  "body",
  "bodyUsed",
  "cache",
  "credentials",
  "destination",
  "integrity",
  "mode",
  "redirect",
  "referrer",
  "referrerPolicy",
  "signal",
  "keepalive",
].forEach((e) => {
  Object.defineProperty(co, e, {
    get() {
      return this[gt]()[e];
    },
  });
});
["arrayBuffer", "blob", "clone", "formData", "json", "text"].forEach((e) => {
  Object.defineProperty(co, e, {
    value: function () {
      return this[gt]()[e]();
    },
  });
});
Object.defineProperty(co, Symbol.for("nodejs.util.inspect.custom"), {
  value: function (e, t, n) {
    const o = {
      method: this.method,
      url: this.url,
      headers: this.headers,
      nativeRequest: this[Io],
    };
    return `Request (lightweight) ${n(o, { ...t, depth: e == null ? null : e - 1 })}`;
  },
});
Object.setPrototypeOf(co, Gt.prototype);
var Bg = (e, t) => {
    const n = Object.create(co);
    n[So] = e;
    const o = e.url || "";
    if (o[0] !== "/" && (o.startsWith("http://") || o.startsWith("https://"))) {
      if (e instanceof lt.Http2ServerRequest)
        throw new He("Absolute URL for :path is not allowed in HTTP/2");
      try {
        const i = new URL(o);
        n[Fo] = i.href;
      } catch (i) {
        throw new He("Invalid absolute URL", { cause: i });
      }
      return n;
    }
    const r =
      (e instanceof lt.Http2ServerRequest ? e.authority : e.headers.host) || t;
    if (!r) throw new He("Missing host header");
    let s;
    if (e instanceof lt.Http2ServerRequest) {
      if (((s = e.scheme), !(s === "http" || s === "https")))
        throw new He("Unsupported scheme");
    } else s = e.socket && e.socket.encrypted ? "https" : "http";
    const a = new URL(`${s}://${r}${o}`);
    if (a.hostname.length !== r.length && a.hostname !== r.replace(/:\d+$/, ""))
      throw new He("Invalid host header");
    return ((n[Fo] = a.href), n);
  },
  zt = Symbol("responseCache"),
  it = Symbol("getResponseCache"),
  Ve = Symbol("cache"),
  vr = global.Response,
  eo,
  Se,
  ft,
  Et =
    ((ft = class {
      constructor(t, n) {
        ln(this, eo);
        ln(this, Se);
        let o;
        if ((Nt(this, eo, t), n instanceof ft)) {
          const r = n[zt];
          if (r) {
            (Nt(this, Se, r), this[it]());
            return;
          } else
            (Nt(this, Se, Ot(n, Se)), (o = new Headers(Ot(n, Se).headers)));
        } else Nt(this, Se, n);
        (typeof t == "string" ||
          typeof (t == null ? void 0 : t.getReader) < "u" ||
          t instanceof Blob ||
          t instanceof Uint8Array) &&
          (this[Ve] = [
            (n == null ? void 0 : n.status) || 200,
            t,
            o || (n == null ? void 0 : n.headers),
          ]);
      }
      [it]() {
        return (
          delete this[Ve],
          this[zt] || (this[zt] = new vr(Ot(this, eo), Ot(this, Se)))
        );
      }
      get headers() {
        const t = this[Ve];
        return t
          ? (t[2] instanceof Headers ||
              (t[2] = new Headers(
                t[2] || { "content-type": "text/plain; charset=UTF-8" },
              )),
            t[2])
          : this[it]().headers;
      }
      get status() {
        var t;
        return ((t = this[Ve]) == null ? void 0 : t[0]) ?? this[it]().status;
      }
      get ok() {
        const t = this.status;
        return t >= 200 && t < 300;
      }
    }),
    (eo = new WeakMap()),
    (Se = new WeakMap()),
    ft);
[
  "body",
  "bodyUsed",
  "redirected",
  "statusText",
  "trailers",
  "type",
  "url",
].forEach((e) => {
  Object.defineProperty(Et.prototype, e, {
    get() {
      return this[it]()[e];
    },
  });
});
["arrayBuffer", "blob", "clone", "formData", "json", "text"].forEach((e) => {
  Object.defineProperty(Et.prototype, e, {
    value: function () {
      return this[it]()[e]();
    },
  });
});
Object.defineProperty(Et.prototype, Symbol.for("nodejs.util.inspect.custom"), {
  value: function (e, t, n) {
    const o = {
      status: this.status,
      headers: this.headers,
      ok: this.ok,
      nativeResponse: this[zt],
    };
    return `Response (lightweight) ${n(o, { ...t, depth: e == null ? null : e - 1 })}`;
  },
});
Object.setPrototypeOf(Et, vr);
Object.setPrototypeOf(Et.prototype, vr.prototype);
async function Lg(e) {
  return Promise.race([
    e,
    Promise.resolve().then(() => Promise.resolve(void 0)),
  ]);
}
function oc(e, t, n) {
  const o = (i) => {
    e.cancel(i).catch(() => {});
  };
  return (
    t.on("close", o),
    t.on("error", o),
    (n ?? e.read()).then(a, r),
    e.closed.finally(() => {
      (t.off("close", o), t.off("error", o));
    })
  );
  function r(i) {
    i && t.destroy(i);
  }
  function s() {
    e.read().then(a, r);
  }
  function a({ done: i, value: c }) {
    try {
      if (i) t.end();
      else if (!t.write(c)) t.once("drain", s);
      else return e.read().then(a, r);
    } catch (l) {
      r(l);
    }
  }
}
function Ug(e, t) {
  if (e.locked) throw new TypeError("ReadableStream is locked.");
  return t.destroyed ? void 0 : oc(e.getReader(), t);
}
var An = (e) => {
    const t = {};
    e instanceof Headers || (e = new Headers(e ?? void 0));
    const n = [];
    for (const [o, r] of e) o === "set-cookie" ? n.push(r) : (t[o] = r);
    return (
      n.length > 0 && (t["set-cookie"] = n),
      t["content-type"] ?? (t["content-type"] = "text/plain; charset=UTF-8"),
      t
    );
  },
  jg = "x-hono-already-sent";
typeof global.crypto > "u" && (global.crypto = dp);
var Ir = Symbol("outgoingEnded"),
  Zs = Symbol("incomingDraining"),
  Hg = 500,
  Zg = 64 * 1024 * 1024,
  hn = (e) => {
    var i, c, l;
    const t = e;
    if (e.destroyed || t[Zs]) return;
    if (((t[Zs] = !0), e instanceof lt.Http2ServerRequest)) {
      try {
        (c = (i = e.stream) == null ? void 0 : i.close) == null ||
          c.call(i, lt.constants.NGHTTP2_NO_ERROR);
      } catch {}
      return;
    }
    let n = 0;
    const o = () => {
        (clearTimeout(s), e.off("data", a), e.off("end", o), e.off("error", o));
      },
      r = () => {
        o();
        const d = e.socket;
        d && !d.destroyed && d.destroySoon();
      },
      s = setTimeout(r, Hg);
    (l = s.unref) == null || l.call(s);
    const a = (d) => {
      ((n += d.length), n > Zg && r());
    };
    (e.on("data", a), e.on("end", o), e.on("error", o), e.resume());
  },
  Vg = () => new Response(null, { status: 400 }),
  nc = (e) =>
    new Response(null, {
      status:
        e instanceof Error &&
        (e.name === "TimeoutError" || e.constructor.name === "TimeoutError")
          ? 504
          : 500,
    }),
  Rn = (e, t) => {
    const n = e instanceof Error ? e : new Error("unknown error", { cause: e });
    n.code === "ERR_STREAM_PREMATURE_CLOSE"
      ? console.info("The user aborted a request.")
      : (console.error(e),
        t.headersSent || t.writeHead(500, { "Content-Type": "text/plain" }),
        t.end(`Error: ${n.message}`),
        t.destroy(n));
  },
  rc = (e) => {
    "flushHeaders" in e && e.writable && e.flushHeaders();
  },
  sc = async (e, t) => {
    var a, i;
    let [n, o, r] = e[Ve],
      s = !1;
    if (!r) r = { "content-type": "text/plain; charset=UTF-8" };
    else if (r instanceof Headers) ((s = r.has("content-length")), (r = An(r)));
    else if (Array.isArray(r)) {
      const c = new Headers(r);
      ((s = c.has("content-length")), (r = An(c)));
    } else
      for (const c in r)
        if (c.length === 14 && c.toLowerCase() === "content-length") {
          s = !0;
          break;
        }
    (s ||
      (typeof o == "string"
        ? (r["Content-Length"] = Buffer.byteLength(o))
        : o instanceof Uint8Array
          ? (r["Content-Length"] = o.byteLength)
          : o instanceof Blob && (r["Content-Length"] = o.size)),
      t.writeHead(n, r),
      typeof o == "string" || o instanceof Uint8Array
        ? t.end(o)
        : o instanceof Blob
          ? t.end(new Uint8Array(await o.arrayBuffer()))
          : (rc(t),
            await ((a = Ug(o, t)) == null ? void 0 : a.catch((c) => Rn(c, t)))),
      (i = t[Ir]) == null || i.call(t));
  },
  Gg = (e) => typeof e.then == "function",
  Yg = async (e, t, n = {}) => {
    var r;
    if (Gg(e))
      if (n.errorHandler)
        try {
          e = await e;
        } catch (s) {
          const a = await n.errorHandler(s);
          if (!a) return;
          e = a;
        }
      else e = await e.catch(nc);
    if (Ve in e) return sc(e, t);
    const o = An(e.headers);
    if (e.body) {
      const s = e.body.getReader(),
        a = [];
      let i = !1,
        c;
      if (o["transfer-encoding"] !== "chunked") {
        let l = 2;
        for (let d = 0; d < l; d++) {
          c || (c = s.read());
          const p = await Lg(c).catch((h) => {
            (console.error(h), (i = !0));
          });
          if (!p) {
            if (d === 1) {
              (await new Promise((h) => setTimeout(h)), (l = 3));
              continue;
            }
            break;
          }
          if (((c = void 0), p.value && a.push(p.value), p.done)) {
            i = !0;
            break;
          }
        }
        i &&
          !("content-length" in o) &&
          (o["content-length"] = a.reduce((d, p) => d + p.length, 0));
      }
      (t.writeHead(e.status, o),
        a.forEach((l) => {
          t.write(l);
        }),
        i ? t.end() : (a.length === 0 && rc(t), await oc(s, t, c)));
    } else o[jg] || (t.writeHead(e.status, o), t.end());
    (r = t[Ir]) == null || r.call(t);
  },
  Vs = (e, t = {}) => {
    const n = t.autoCleanupIncoming ?? !0;
    return (
      t.overrideGlobalObjects !== !1 &&
        global.Request !== Gt &&
        (Object.defineProperty(global, "Request", { value: Gt }),
        Object.defineProperty(global, "Response", { value: Et })),
      async (o, r) => {
        let s, a;
        try {
          a = Bg(o, t.hostname);
          let i = !n || o.method === "GET" || o.method === "HEAD";
          if (
            (i ||
              ((o[tc] = !0),
              o.on("end", () => {
                i = !0;
              }),
              o instanceof lt.Http2ServerRequest &&
                (r[Ir] = () => {
                  i ||
                    setTimeout(() => {
                      i ||
                        setTimeout(() => {
                          hn(o);
                        });
                    });
                }),
              r.on("finish", () => {
                i || hn(o);
              })),
            r.on("close", () => {
              (a[Pe] &&
                (o.errored
                  ? a[Pe].abort(o.errored.toString())
                  : r.writableFinished ||
                    a[Pe].abort("Client connection prematurely closed.")),
                i ||
                  setTimeout(() => {
                    i ||
                      setTimeout(() => {
                        hn(o);
                      });
                  }));
            }),
            (s = e(a, { incoming: o, outgoing: r })),
            Ve in s)
          )
            return sc(s, r);
        } catch (i) {
          if (s) return Rn(i, r);
          if (t.errorHandler) {
            if (((s = await t.errorHandler(a ? i : $g(i))), !s)) return;
          } else a ? (s = nc(i)) : (s = Vg());
        }
        try {
          return await Yg(s, r, t);
        } catch (i) {
          return Rn(i, r);
        }
      }
    );
  };
class Jg {
  constructor(t = {}) {
    ((this._started = !1),
      (this._hasHandledRequest = !1),
      (this._streamMapping = new Map()),
      (this._requestToStreamMapping = new Map()),
      (this._requestResponseMap = new Map()),
      (this._initialized = !1),
      (this._enableJsonResponse = !1),
      (this._standaloneSseStreamId = "_GET_stream"),
      (this.sessionIdGenerator = t.sessionIdGenerator),
      (this._enableJsonResponse = t.enableJsonResponse ?? !1),
      (this._eventStore = t.eventStore),
      (this._onsessioninitialized = t.onsessioninitialized),
      (this._onsessionclosed = t.onsessionclosed),
      (this._allowedHosts = t.allowedHosts),
      (this._allowedOrigins = t.allowedOrigins),
      (this._enableDnsRebindingProtection =
        t.enableDnsRebindingProtection ?? !1),
      (this._retryInterval = t.retryInterval));
  }
  async start() {
    if (this._started) throw new Error("Transport already started");
    this._started = !0;
  }
  createJsonErrorResponse(t, n, o, r) {
    const s = { code: n, message: o };
    return (
      (r == null ? void 0 : r.data) !== void 0 && (s.data = r.data),
      new Response(JSON.stringify({ jsonrpc: "2.0", error: s, id: null }), {
        status: t,
        headers: {
          "Content-Type": "application/json",
          ...(r == null ? void 0 : r.headers),
        },
      })
    );
  }
  validateRequestHeaders(t) {
    var n, o;
    if (this._enableDnsRebindingProtection) {
      if (this._allowedHosts && this._allowedHosts.length > 0) {
        const r = t.headers.get("host");
        if (!r || !this._allowedHosts.includes(r)) {
          const s = `Invalid Host header: ${r}`;
          return (
            (n = this.onerror) == null || n.call(this, new Error(s)),
            this.createJsonErrorResponse(403, -32e3, s)
          );
        }
      }
      if (this._allowedOrigins && this._allowedOrigins.length > 0) {
        const r = t.headers.get("origin");
        if (r && !this._allowedOrigins.includes(r)) {
          const s = `Invalid Origin header: ${r}`;
          return (
            (o = this.onerror) == null || o.call(this, new Error(s)),
            this.createJsonErrorResponse(403, -32e3, s)
          );
        }
      }
    }
  }
  async handleRequest(t, n) {
    if (!this.sessionIdGenerator && this._hasHandledRequest)
      throw new Error(
        "Stateless transport cannot be reused across requests. Create a new transport per request.",
      );
    this._hasHandledRequest = !0;
    const o = this.validateRequestHeaders(t);
    if (o) return o;
    switch (t.method) {
      case "POST":
        return this.handlePostRequest(t, n);
      case "GET":
        return this.handleGetRequest(t);
      case "DELETE":
        return this.handleDeleteRequest(t);
      default:
        return this.handleUnsupportedRequest();
    }
  }
  async writePrimingEvent(t, n, o, r) {
    if (!this._eventStore || r < "2025-11-25") return;
    const s = await this._eventStore.storeEvent(o, {});
    let a = `id: ${s}
data: 

`;
    (this._retryInterval !== void 0 &&
      (a = `id: ${s}
retry: ${this._retryInterval}
data: 

`),
      t.enqueue(n.encode(a)));
  }
  async handleGetRequest(t) {
    var l, d;
    const n = t.headers.get("accept");
    if (!(n != null && n.includes("text/event-stream")))
      return (
        (l = this.onerror) == null ||
          l.call(
            this,
            new Error("Not Acceptable: Client must accept text/event-stream"),
          ),
        this.createJsonErrorResponse(
          406,
          -32e3,
          "Not Acceptable: Client must accept text/event-stream",
        )
      );
    const o = this.validateSession(t);
    if (o) return o;
    const r = this.validateProtocolVersion(t);
    if (r) return r;
    if (this._eventStore) {
      const p = t.headers.get("last-event-id");
      if (p) return this.replayEvents(p);
    }
    if (this._streamMapping.get(this._standaloneSseStreamId) !== void 0)
      return (
        (d = this.onerror) == null ||
          d.call(
            this,
            new Error("Conflict: Only one SSE stream is allowed per session"),
          ),
        this.createJsonErrorResponse(
          409,
          -32e3,
          "Conflict: Only one SSE stream is allowed per session",
        )
      );
    const s = new TextEncoder();
    let a;
    const i = new ReadableStream({
        start: (p) => {
          a = p;
        },
        cancel: () => {
          this._streamMapping.delete(this._standaloneSseStreamId);
        },
      }),
      c = {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      };
    return (
      this.sessionId !== void 0 && (c["mcp-session-id"] = this.sessionId),
      this._streamMapping.set(this._standaloneSseStreamId, {
        controller: a,
        encoder: s,
        cleanup: () => {
          this._streamMapping.delete(this._standaloneSseStreamId);
          try {
            a.close();
          } catch {}
        },
      }),
      new Response(i, { headers: c })
    );
  }
  async replayEvents(t) {
    var n, o, r, s;
    if (!this._eventStore)
      return (
        (n = this.onerror) == null ||
          n.call(this, new Error("Event store not configured")),
        this.createJsonErrorResponse(400, -32e3, "Event store not configured")
      );
    try {
      let a;
      if (this._eventStore.getStreamIdForEventId) {
        if (((a = await this._eventStore.getStreamIdForEventId(t)), !a))
          return (
            (o = this.onerror) == null ||
              o.call(this, new Error("Invalid event ID format")),
            this.createJsonErrorResponse(400, -32e3, "Invalid event ID format")
          );
        if (this._streamMapping.get(a) !== void 0)
          return (
            (r = this.onerror) == null ||
              r.call(
                this,
                new Error("Conflict: Stream already has an active connection"),
              ),
            this.createJsonErrorResponse(
              409,
              -32e3,
              "Conflict: Stream already has an active connection",
            )
          );
      }
      const i = {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      };
      this.sessionId !== void 0 && (i["mcp-session-id"] = this.sessionId);
      const c = new TextEncoder();
      let l;
      const d = new ReadableStream({
          start: (h) => {
            l = h;
          },
          cancel: () => {},
        }),
        p = await this._eventStore.replayEventsAfter(t, {
          send: async (h, f) => {
            var w;
            if (!this.writeSSEEvent(l, c, f, h)) {
              (w = this.onerror) == null ||
                w.call(this, new Error("Failed replay events"));
              try {
                l.close();
              } catch {}
            }
          },
        });
      return (
        this._streamMapping.set(p, {
          controller: l,
          encoder: c,
          cleanup: () => {
            this._streamMapping.delete(p);
            try {
              l.close();
            } catch {}
          },
        }),
        new Response(d, { headers: i })
      );
    } catch (a) {
      return (
        (s = this.onerror) == null || s.call(this, a),
        this.createJsonErrorResponse(500, -32e3, "Error replaying events")
      );
    }
  }
  writeSSEEvent(t, n, o, r) {
    var s;
    try {
      let a = `event: message
`;
      return (
        r &&
          (a += `id: ${r}
`),
        (a += `data: ${JSON.stringify(o)}

`),
        t.enqueue(n.encode(a)),
        !0
      );
    } catch (a) {
      return ((s = this.onerror) == null || s.call(this, a), !1);
    }
  }
  handleUnsupportedRequest() {
    var t;
    return (
      (t = this.onerror) == null ||
        t.call(this, new Error("Method not allowed.")),
      new Response(
        JSON.stringify({
          jsonrpc: "2.0",
          error: { code: -32e3, message: "Method not allowed." },
          id: null,
        }),
        {
          status: 405,
          headers: {
            Allow: "GET, POST, DELETE",
            "Content-Type": "application/json",
          },
        },
      )
    );
  }
  async handlePostRequest(t, n) {
    var o, r, s, a, i, c, l, d, p, h;
    try {
      const f = t.headers.get("accept");
      if (
        !(f != null && f.includes("application/json")) ||
        !f.includes("text/event-stream")
      )
        return (
          (o = this.onerror) == null ||
            o.call(
              this,
              new Error(
                "Not Acceptable: Client must accept both application/json and text/event-stream",
              ),
            ),
          this.createJsonErrorResponse(
            406,
            -32e3,
            "Not Acceptable: Client must accept both application/json and text/event-stream",
          )
        );
      const y = t.headers.get("content-type");
      if (!y || !y.includes("application/json"))
        return (
          (r = this.onerror) == null ||
            r.call(
              this,
              new Error(
                "Unsupported Media Type: Content-Type must be application/json",
              ),
            ),
          this.createJsonErrorResponse(
            415,
            -32e3,
            "Unsupported Media Type: Content-Type must be application/json",
          )
        );
      const w = {
        headers: Object.fromEntries(t.headers.entries()),
        url: new URL(t.url),
      };
      let v;
      if ((n == null ? void 0 : n.parsedBody) !== void 0) v = n.parsedBody;
      else
        try {
          v = await t.json();
        } catch {
          return (
            (s = this.onerror) == null ||
              s.call(this, new Error("Parse error: Invalid JSON")),
            this.createJsonErrorResponse(
              400,
              -32700,
              "Parse error: Invalid JSON",
            )
          );
        }
      let I;
      try {
        Array.isArray(v)
          ? (I = v.map((X) => Dn.parse(X)))
          : (I = [Dn.parse(v)]);
      } catch {
        return (
          (a = this.onerror) == null ||
            a.call(this, new Error("Parse error: Invalid JSON-RPC message")),
          this.createJsonErrorResponse(
            400,
            -32700,
            "Parse error: Invalid JSON-RPC message",
          )
        );
      }
      const $ = I.some(Bs);
      if ($) {
        if (this._initialized && this.sessionId !== void 0)
          return (
            (i = this.onerror) == null ||
              i.call(
                this,
                new Error("Invalid Request: Server already initialized"),
              ),
            this.createJsonErrorResponse(
              400,
              -32600,
              "Invalid Request: Server already initialized",
            )
          );
        if (I.length > 1)
          return (
            (c = this.onerror) == null ||
              c.call(
                this,
                new Error(
                  "Invalid Request: Only one initialization request is allowed",
                ),
              ),
            this.createJsonErrorResponse(
              400,
              -32600,
              "Invalid Request: Only one initialization request is allowed",
            )
          );
        ((this.sessionId =
          (l = this.sessionIdGenerator) == null ? void 0 : l.call(this)),
          (this._initialized = !0),
          this.sessionId &&
            this._onsessioninitialized &&
            (await Promise.resolve(
              this._onsessioninitialized(this.sessionId),
            )));
      }
      if (!$) {
        const X = this.validateSession(t);
        if (X) return X;
        const Ee = this.validateProtocolVersion(t);
        if (Ee) return Ee;
      }
      if (!I.some(at)) {
        for (const X of I)
          (d = this.onmessage) == null ||
            d.call(this, X, {
              authInfo: n == null ? void 0 : n.authInfo,
              requestInfo: w,
            });
        return new Response(null, { status: 202 });
      }
      const D = crypto.randomUUID(),
        C = I.find((X) => Bs(X)),
        P = C
          ? C.params.protocolVersion
          : (t.headers.get("mcp-protocol-version") ?? Zb);
      if (this._enableJsonResponse)
        return new Promise((X) => {
          var Ee;
          this._streamMapping.set(D, {
            resolveJson: X,
            cleanup: () => {
              this._streamMapping.delete(D);
            },
          });
          for (const ze of I)
            at(ze) && this._requestToStreamMapping.set(ze.id, D);
          for (const ze of I)
            (Ee = this.onmessage) == null ||
              Ee.call(this, ze, {
                authInfo: n == null ? void 0 : n.authInfo,
                requestInfo: w,
              });
        });
      const E = new TextEncoder();
      let H;
      const W = new ReadableStream({
          start: (X) => {
            H = X;
          },
          cancel: () => {
            this._streamMapping.delete(D);
          },
        }),
        re = {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
        };
      this.sessionId !== void 0 && (re["mcp-session-id"] = this.sessionId);
      for (const X of I)
        at(X) &&
          (this._streamMapping.set(D, {
            controller: H,
            encoder: E,
            cleanup: () => {
              this._streamMapping.delete(D);
              try {
                H.close();
              } catch {}
            },
          }),
          this._requestToStreamMapping.set(X.id, D));
      await this.writePrimingEvent(H, E, D, P);
      for (const X of I) {
        let Ee, ze;
        (at(X) &&
          this._eventStore &&
          P >= "2025-11-25" &&
          ((Ee = () => {
            this.closeSSEStream(X.id);
          }),
          (ze = () => {
            this.closeStandaloneSSEStream();
          })),
          (p = this.onmessage) == null ||
            p.call(this, X, {
              authInfo: n == null ? void 0 : n.authInfo,
              requestInfo: w,
              closeSSEStream: Ee,
              closeStandaloneSSEStream: ze,
            }));
      }
      return new Response(W, { status: 200, headers: re });
    } catch (f) {
      return (
        (h = this.onerror) == null || h.call(this, f),
        this.createJsonErrorResponse(400, -32700, "Parse error", {
          data: String(f),
        })
      );
    }
  }
  async handleDeleteRequest(t) {
    var r;
    const n = this.validateSession(t);
    if (n) return n;
    const o = this.validateProtocolVersion(t);
    return (
      o ||
      (await Promise.resolve(
        (r = this._onsessionclosed) == null
          ? void 0
          : r.call(this, this.sessionId),
      ),
      await this.close(),
      new Response(null, { status: 200 }))
    );
  }
  validateSession(t) {
    var o, r, s;
    if (this.sessionIdGenerator === void 0) return;
    if (!this._initialized)
      return (
        (o = this.onerror) == null ||
          o.call(this, new Error("Bad Request: Server not initialized")),
        this.createJsonErrorResponse(
          400,
          -32e3,
          "Bad Request: Server not initialized",
        )
      );
    const n = t.headers.get("mcp-session-id");
    if (!n)
      return (
        (r = this.onerror) == null ||
          r.call(
            this,
            new Error("Bad Request: Mcp-Session-Id header is required"),
          ),
        this.createJsonErrorResponse(
          400,
          -32e3,
          "Bad Request: Mcp-Session-Id header is required",
        )
      );
    if (n !== this.sessionId)
      return (
        (s = this.onerror) == null ||
          s.call(this, new Error("Session not found")),
        this.createJsonErrorResponse(404, -32001, "Session not found")
      );
  }
  validateProtocolVersion(t) {
    var o;
    const n = t.headers.get("mcp-protocol-version");
    if (n !== null && !_o.includes(n))
      return (
        (o = this.onerror) == null ||
          o.call(
            this,
            new Error(
              `Bad Request: Unsupported protocol version: ${n} (supported versions: ${_o.join(", ")})`,
            ),
          ),
        this.createJsonErrorResponse(
          400,
          -32e3,
          `Bad Request: Unsupported protocol version: ${n} (supported versions: ${_o.join(", ")})`,
        )
      );
  }
  async close() {
    var t;
    (this._streamMapping.forEach(({ cleanup: n }) => {
      n();
    }),
      this._streamMapping.clear(),
      this._requestResponseMap.clear(),
      (t = this.onclose) == null || t.call(this));
  }
  closeSSEStream(t) {
    const n = this._requestToStreamMapping.get(t);
    if (!n) return;
    const o = this._streamMapping.get(n);
    o && o.cleanup();
  }
  closeStandaloneSSEStream() {
    const t = this._streamMapping.get(this._standaloneSseStreamId);
    t && t.cleanup();
  }
  async send(t, n) {
    let o = n == null ? void 0 : n.relatedRequestId;
    if (((Ze(t) || vo(t)) && (o = t.id), o === void 0)) {
      if (Ze(t) || vo(t))
        throw new Error(
          "Cannot send a response on a standalone SSE stream unless resuming a previous client request",
        );
      let a;
      this._eventStore &&
        (a = await this._eventStore.storeEvent(this._standaloneSseStreamId, t));
      const i = this._streamMapping.get(this._standaloneSseStreamId);
      if (i === void 0) return;
      i.controller &&
        i.encoder &&
        this.writeSSEEvent(i.controller, i.encoder, t, a);
      return;
    }
    const r = this._requestToStreamMapping.get(o);
    if (!r)
      throw new Error(`No connection established for request ID: ${String(o)}`);
    const s = this._streamMapping.get(r);
    if (
      !this._enableJsonResponse &&
      s != null &&
      s.controller &&
      s != null &&
      s.encoder
    ) {
      let a;
      (this._eventStore && (a = await this._eventStore.storeEvent(r, t)),
        this.writeSSEEvent(s.controller, s.encoder, t, a));
    }
    if (Ze(t) || vo(t)) {
      this._requestResponseMap.set(o, t);
      const a = Array.from(this._requestToStreamMapping.entries())
        .filter(([c, l]) => l === r)
        .map(([c]) => c);
      if (a.every((c) => this._requestResponseMap.has(c))) {
        if (!s)
          throw new Error(
            `No connection established for request ID: ${String(o)}`,
          );
        if (this._enableJsonResponse && s.resolveJson) {
          const c = { "Content-Type": "application/json" };
          this.sessionId !== void 0 && (c["mcp-session-id"] = this.sessionId);
          const l = a.map((d) => this._requestResponseMap.get(d));
          l.length === 1
            ? s.resolveJson(
                new Response(JSON.stringify(l[0]), { status: 200, headers: c }),
              )
            : s.resolveJson(
                new Response(JSON.stringify(l), { status: 200, headers: c }),
              );
        } else s.cleanup();
        for (const c of a)
          (this._requestResponseMap.delete(c),
            this._requestToStreamMapping.delete(c));
      }
    }
  }
}
class Wg {
  constructor(t = {}) {
    ((this._requestContext = new WeakMap()),
      (this._webStandardTransport = new Jg(t)),
      (this._requestListener = Vs(
        async (n) => {
          const o = this._requestContext.get(n);
          return this._webStandardTransport.handleRequest(n, {
            authInfo: o == null ? void 0 : o.authInfo,
            parsedBody: o == null ? void 0 : o.parsedBody,
          });
        },
        { overrideGlobalObjects: !1 },
      )));
  }
  get sessionId() {
    return this._webStandardTransport.sessionId;
  }
  set onclose(t) {
    this._webStandardTransport.onclose = t;
  }
  get onclose() {
    return this._webStandardTransport.onclose;
  }
  set onerror(t) {
    this._webStandardTransport.onerror = t;
  }
  get onerror() {
    return this._webStandardTransport.onerror;
  }
  set onmessage(t) {
    this._webStandardTransport.onmessage = t;
  }
  get onmessage() {
    return this._webStandardTransport.onmessage;
  }
  async start() {
    return this._webStandardTransport.start();
  }
  async close() {
    return this._webStandardTransport.close();
  }
  async send(t, n) {
    return this._webStandardTransport.send(t, n);
  }
  async handleRequest(t, n, o) {
    const r = t.auth;
    await Vs(
      async (a) =>
        this._webStandardTransport.handleRequest(a, {
          authInfo: r,
          parsedBody: o,
        }),
      { overrideGlobalObjects: !1 },
    )(t, n);
  }
  closeSSEStream(t) {
    this._webStandardTransport.closeSSEStream(t);
  }
  closeStandaloneSSEStream() {
    this._webStandardTransport.closeStandaloneSSEStream();
  }
}
const Kg = 2e3,
  Qg = 1e3;
async function Xg(e) {
  const t = [];
  for await (const o of e) t.push(o);
  const n = Buffer.concat(t).toString("utf8");
  if (n)
    try {
      return JSON.parse(n);
    } catch {
      return;
    }
}
function ek(e) {
  try {
    const t = ae.readFileSync(e.certFile),
      n = ae.readFileSync(e.keyFile),
      o = e.caFile ? ae.readFileSync(e.caFile) : void 0;
    return { cert: t, key: n, ca: o };
  } catch (t) {
    const n = t instanceof Error ? t.message : String(t);
    throw new Error(`[MCP][HTTPS] Failed to load TLS credentials: ${n}`);
  }
}
async function tk(e) {
  var $;
  const t = new Map(),
    n = e.path ?? "/mcp",
    o = new Set();
  let r = !1,
    s = null;
  const a = !!e.tls,
    i =
      e.serverFactory ??
      (async () => {
        const { createSiYuanServer: A } = await Promise.resolve().then(
          () => lR,
        );
        return A();
      }),
    c = async (A, D) => {
      try {
        const C = new URL(
          A.url ?? "/",
          `http://${A.headers.host ?? "localhost"}`,
        );
        if (C.pathname !== n) {
          (D.writeHead(404, { "Content-Type": "application/json" }),
            D.end(JSON.stringify({ error: "not_found", path: C.pathname })));
          return;
        }
        if (e.token && A.headers.authorization !== `Bearer ${e.token}`) {
          (D.writeHead(401, { "Content-Type": "application/json" }),
            D.end(JSON.stringify({ error: "unauthorized" })));
          return;
        }
        const P = A.method === "POST" ? await Xg(A) : void 0,
          E = A.headers["mcp-session-id"],
          H = Array.isArray(E) ? E[0] : E;
        let W = H ? t.get(H) : void 0;
        if (!W) {
          const re = new Wg({
              sessionIdGenerator: () => lp.randomUUID(),
              retryInterval: 5e3,
            }),
            X = await i();
          (await X.connect(re),
            (re.onclose = () => {
              re.sessionId && t.delete(re.sessionId);
            }),
            (W = { server: X, transport: re }),
            await re.handleRequest(A, D, P),
            re.sessionId && t.set(re.sessionId, W));
          return;
        }
        await W.transport.handleRequest(A, D, P);
      } catch (C) {
        const P = C instanceof Error ? C.message : String(C);
        if ((console.error("[MCP][HTTP] request error:", P), !D.headersSent))
          (D.writeHead(500, { "Content-Type": "application/json" }),
            D.end(JSON.stringify({ error: "internal_error", message: P })));
        else
          try {
            D.end();
          } catch {}
      }
    },
    l = a ? require("https").createServer(ek(e.tls), c) : cp.createServer(c);
  ((l.keepAliveTimeout = 0),
    (l.timeout = 0),
    (l.headersTimeout = 6e4),
    l.on("connection", (A) => {
      (o.add(A),
        A.on("close", () => {
          o.delete(A);
        }));
    }));
  const d = async (A) => {
      try {
        await A.transport.close();
      } catch (D) {
        console.error(
          "[MCP][HTTP] transport close error:",
          D instanceof Error ? D.message : String(D),
        );
      }
      try {
        await A.server.close();
      } catch (D) {
        console.error(
          "[MCP][HTTP] server close error:",
          D instanceof Error ? D.message : String(D),
        );
      }
    },
    p = async (A, D) => {
      r ||
        ((r = !0),
        s && (clearInterval(s), (s = null)),
        process.off("SIGTERM", h),
        process.off("SIGINT", f),
        process.off("beforeExit", y),
        console.error(`[MCP][HTTP] shutting down: ${A}`),
        await Promise.allSettled(Array.from(t.values()).map(d)),
        t.clear(),
        await new Promise((C) => {
          var E, H;
          const P = setTimeout(() => {
            for (const W of o)
              try {
                W.destroy();
              } catch {}
            C();
          }, Qg);
          (l.close(() => {
            (clearTimeout(P), C());
          }),
            (E = l.closeIdleConnections) == null || E.call(l),
            (H = l.closeAllConnections) == null || H.call(l));
        }),
        D !== void 0 && process.exit(D));
    },
    h = () => {
      p("received SIGTERM", 0);
    },
    f = () => {
      p("received SIGINT", 0);
    },
    y = () => {
      p("process beforeExit");
    };
  (await new Promise((A, D) => {
    const C = (P) => {
      (l.removeListener("error", C), D(P));
    };
    (l.once("error", C),
      l.listen(e.port, e.host, () => {
        l.removeListener("error", C);
        const P = a ? "https" : "http",
          E = a ? "[MCP][HTTPS]" : "[MCP][HTTP]";
        (console.error(`${E} listening on ${P}://${e.host}:${e.port}${n}`),
          console.error(
            `${E} auth: ${e.token ? "Bearer token required" : "DISABLED (open access)"}`,
          ),
          e.host !== "127.0.0.1" &&
            e.host !== "localhost" &&
            !e.token &&
            console.error(
              `${E} WARNING: bound to non-loopback address without auth token. Set SIYUAN_MCP_TOKEN to secure.`,
            ),
          A());
      }));
  }),
    l.on("error", (A) => {
      console.error(
        "[MCP][HTTP] server error:",
        A instanceof Error ? A.message : String(A),
      );
    }),
    process.on("SIGTERM", h),
    process.on("SIGINT", f),
    process.on("beforeExit", y));
  const w = parseInt(process.env.SIYUAN_MCP_PARENT_PID ?? "", 10);
  Number.isInteger(w) &&
    w > 1 &&
    ((s = setInterval(() => {
      const A = typeof process.ppid == "number" ? process.ppid : w,
        D = A > 1 && A !== w;
      let C = !0;
      try {
        process.kill(w, 0);
      } catch (P) {
        P.code === "EPERM" || P.code === "EACCES" ? (C = !0) : (C = !1);
      }
      (D || !C) && p(`parent process ${w} is gone`, 0);
    }, Kg)),
    ($ = s.unref) == null || $.call(s));
  const v = l.address(),
    I = typeof v == "object" && v ? v.port : e.port;
  return { host: e.host, port: I, path: n, close: () => p("handle.close()") };
}
const We = [
    "fs",
    "notebook",
    "document",
    "block",
    "av",
    "file",
    "search",
    "tag",
    "system",
    "flashcard",
    "mascot",
    "feedback",
  ],
  Sr = ["ls", "tree", "read", "write", "replace", "rm", "mv", "search"],
  Dr = [
    "list",
    "create",
    "set_open_state",
    "remove",
    "rename",
    "get_conf",
    "set_conf",
    "set_icon",
    "get_permissions",
    "set_permission",
    "get_child_docs",
  ],
  Tr = [
    "create",
    "lookup",
    "rename",
    "remove",
    "move",
    "get_child_blocks",
    "get_child_docs",
    "set_attr",
    "list_tree",
    "search_docs",
    "get_doc",
    "create_daily_note",
    "duplicate",
    "heading_to_doc",
    "doc_to_heading",
  ],
  Ar = [
    "insert",
    "prepend",
    "append",
    "update",
    "replace",
    "delete",
    "move",
    "set_fold_state",
    "get_kramdown",
    "get_children",
    "transfer_references",
    "set_attrs",
    "get_attrs",
    "info",
    "breadcrumb",
    "dom",
    "recent_updated",
    "word_count",
    "add_to_daily_note",
    "docs_info",
  ],
  Rr = [
    "get",
    "render",
    "get_attribute_view_keys",
    "get_attribute_view_filter_sort",
    "search",
    "add_rows",
    "remove_rows",
    "add_column",
    "remove_column",
    "set_cells",
    "duplicate",
    "get_primary_key_values",
  ],
  Er = [
    "upload_asset",
    "render",
    "export_md",
    "export_resources",
    "list_unused_assets",
    "get_doc_assets",
    "get_image_ocr_text",
    "remove_unused_assets",
    "rename_asset",
    "delete_asset",
    "extract_doc",
  ],
  Pr = [
    "fulltext",
    "query_sql",
    "get_backlinks",
    "search_refs",
    "find_replace",
    "search_assets",
    "fulltext_asset_content",
    "list_invalid_refs",
  ],
  Cr = ["list", "rename", "remove"],
  xr = [
    "workspace_info",
    "network",
    "conf",
    "notify",
    "get_version",
    "get_current_time",
  ],
  Or = [
    "list_cards",
    "get_decks",
    "get_cards",
    "review_card",
    "create_card",
    "remove_card",
  ],
  Nr = ["get_balance", "shop", "buy"],
  $r = ["submit"],
  En = "/data/storage/petal/siyuan-plugins-mcp-sisyphus/mcpToolsConfig",
  ee = "/AGENTS.md",
  de = "/USER_RULES.md",
  Pn = 7,
  Gs = new Set(),
  kt = {
    fs: Sr,
    notebook: Dr,
    document: Tr,
    block: Ar,
    av: Rr,
    file: Er,
    search: Pr,
    tag: Cr,
    system: xr,
    flashcard: Or,
    mascot: Nr,
    feedback: $r,
  },
  ok = {
    fs: {
      ls: "basic",
      tree: "basic",
      read: "basic",
      write: "basic",
      replace: "basic",
      search: "basic",
      rm: "advanced",
      mv: "advanced",
    },
    notebook: {
      list: "basic",
      create: "basic",
      set_open_state: "basic",
      rename: "basic",
      get_conf: "basic",
      get_child_docs: "basic",
      remove: "advanced",
      set_conf: "advanced",
      set_icon: "advanced",
      get_permissions: "advanced",
      set_permission: "advanced",
    },
    document: {
      create: "basic",
      lookup: "basic",
      get_doc: "basic",
      get_child_blocks: "basic",
      get_child_docs: "basic",
      search_docs: "basic",
      rename: "basic",
      remove: "advanced",
      move: "advanced",
      set_attr: "advanced",
      list_tree: "advanced",
      create_daily_note: "advanced",
      duplicate: "advanced",
      heading_to_doc: "advanced",
      doc_to_heading: "advanced",
    },
    block: {
      get_kramdown: "basic",
      get_children: "basic",
      get_attrs: "basic",
      info: "basic",
      append: "basic",
      prepend: "basic",
      insert: "basic",
      update: "basic",
      replace: "basic",
      delete: "advanced",
      move: "advanced",
      set_fold_state: "advanced",
      transfer_references: "advanced",
      set_attrs: "advanced",
      breadcrumb: "advanced",
      dom: "advanced",
      recent_updated: "advanced",
      word_count: "advanced",
      add_to_daily_note: "advanced",
      docs_info: "advanced",
    },
    av: {
      get: "basic",
      render: "basic",
      get_attribute_view_keys: "basic",
      get_attribute_view_filter_sort: "basic",
      search: "basic",
      get_primary_key_values: "basic",
      add_rows: "advanced",
      remove_rows: "advanced",
      add_column: "advanced",
      remove_column: "advanced",
      set_cells: "advanced",
      duplicate: "advanced",
    },
    file: {
      export_md: "basic",
      upload_asset: "basic",
      get_doc_assets: "basic",
      extract_doc: "basic",
      render: "advanced",
      export_resources: "advanced",
      list_unused_assets: "advanced",
      get_image_ocr_text: "advanced",
      remove_unused_assets: "advanced",
      rename_asset: "advanced",
      delete_asset: "advanced",
    },
    search: {
      fulltext: "basic",
      query_sql: "basic",
      get_backlinks: "basic",
      search_refs: "advanced",
      find_replace: "advanced",
      search_assets: "advanced",
      fulltext_asset_content: "advanced",
      list_invalid_refs: "advanced",
    },
    tag: { list: "basic", rename: "basic", remove: "advanced" },
    system: {
      get_version: "basic",
      get_current_time: "basic",
      conf: "basic",
      workspace_info: "advanced",
      network: "advanced",
      notify: "advanced",
    },
    flashcard: {
      list_cards: "basic",
      get_decks: "basic",
      get_cards: "basic",
      review_card: "advanced",
      create_card: "advanced",
      remove_card: "advanced",
    },
    mascot: { get_balance: "basic", shop: "basic", buy: "basic" },
    feedback: { submit: "basic" },
  };
function Cn(e, t) {
  var n;
  return ((n = ok[e]) == null ? void 0 : n[t]) ?? "advanced";
}
const ac = {
    fs: new Set(["rm", "mv"]),
    notebook: new Set(["remove", "set_permission"]),
    document: new Set(["remove", "move"]),
    block: new Set(["delete", "move"]),
    av: new Set(),
    file: new Set(["upload_asset", "remove_unused_assets", "delete_asset"]),
    search: new Set(["find_replace"]),
    tag: new Set(["remove"]),
    system: new Set(["workspace_info"]),
    flashcard: new Set(["remove_card"]),
    mascot: new Set(),
    feedback: new Set(),
  },
  pe = (e, t) => {
    const n = new Set(t);
    return e.reduce((o, r) => ((o[r] = n.has(r)), o), {});
  };
function Bo() {
  return {
    fs: {
      enabled: !0,
      actions: pe(Sr, [
        "ls",
        "tree",
        "read",
        "write",
        "replace",
        "rm",
        "mv",
        "search",
      ]),
    },
    notebook: {
      enabled: !0,
      actions: pe(Dr, [
        "list",
        "create",
        "set_open_state",
        "rename",
        "get_conf",
        "set_conf",
        "set_icon",
        "get_permissions",
        "get_child_docs",
      ]),
    },
    document: {
      enabled: !0,
      actions: pe(Tr, [
        "create",
        "lookup",
        "rename",
        "move",
        "get_child_blocks",
        "get_child_docs",
        "set_attr",
        "list_tree",
        "search_docs",
        "get_doc",
        "create_daily_note",
        "duplicate",
        "heading_to_doc",
        "doc_to_heading",
      ]),
    },
    block: {
      enabled: !0,
      actions: pe(Ar, [
        "insert",
        "prepend",
        "append",
        "update",
        "replace",
        "move",
        "set_fold_state",
        "get_kramdown",
        "get_children",
        "transfer_references",
        "set_attrs",
        "get_attrs",
        "info",
        "breadcrumb",
        "dom",
        "recent_updated",
        "word_count",
        "add_to_daily_note",
        "docs_info",
      ]),
    },
    av: {
      enabled: !0,
      actions: pe(Rr, [
        "get",
        "render",
        "get_attribute_view_keys",
        "get_attribute_view_filter_sort",
        "search",
        "add_rows",
        "remove_rows",
        "add_column",
        "remove_column",
        "set_cells",
        "duplicate",
        "get_primary_key_values",
      ]),
    },
    file: {
      enabled: !0,
      actions: pe(Er, [
        "upload_asset",
        "render",
        "export_md",
        "export_resources",
        "list_unused_assets",
        "get_doc_assets",
        "get_image_ocr_text",
        "remove_unused_assets",
        "rename_asset",
        "delete_asset",
        "extract_doc",
      ]),
      uploadLargeFileThresholdMB: 10,
    },
    search: {
      enabled: !0,
      actions: pe(Pr, [
        "fulltext",
        "query_sql",
        "get_backlinks",
        "search_refs",
        "find_replace",
        "search_assets",
        "fulltext_asset_content",
        "list_invalid_refs",
      ]),
    },
    tag: { enabled: !0, actions: pe(Cr, ["list", "rename", "remove"]) },
    system: {
      enabled: !0,
      actions: pe(xr, [
        "network",
        "conf",
        "notify",
        "get_version",
        "get_current_time",
      ]),
    },
    flashcard: {
      enabled: !0,
      actions: pe(Or, [
        "list_cards",
        "get_decks",
        "get_cards",
        "review_card",
        "create_card",
        "remove_card",
      ]),
    },
    mascot: { enabled: !0, actions: pe(Nr, ["get_balance", "shop", "buy"]) },
    feedback: { enabled: !0, actions: pe($r, ["submit"]) },
    userRulesText: "创建文档/日记后主动设图标",
    agentSiyuanMemoryText: "",
    agentSiyuanMemoryUpdatedAt: "",
    debug: { includeUiRefreshMetadata: !1, slimResponses: !0 },
  };
}
function Lt(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function nk(e) {
  const t = [];
  for (const o of We) {
    const r = e[o];
    if (typeof r == "boolean") {
      t.push(`${o}=<boolean>`);
      continue;
    }
    Array.isArray(r) && t.push(`${o}=[...]`);
  }
  const n = Object.entries(e)
    .filter(
      ([o, r]) =>
        ![
          "userRulesText",
          "agentSiyuanMemoryText",
          "agentSiyuanMemoryUpdatedAt",
        ].includes(o) &&
        !We.includes(o) &&
        typeof r == "boolean",
    )
    .map(([o]) => o);
  if (n.length > 0) {
    const o = n.slice(0, 3).join(", ");
    t.push(n.length > 3 ? `${o}, ...` : o);
  }
  return t;
}
function rk(e, t = "mcpToolsConfig") {
  if (!Lt(e)) return null;
  const n = nk(e);
  return n.length === 0
    ? null
    : [
        `[MCP] Detected legacy tool config format in ${t}.`,
        "Only nested { category: { enabled, actions } } config is supported now.",
        "Legacy keys are ignored and defaults may be used instead.",
        "Open MCP settings and save once to rewrite the config.",
        `Detected legacy fields: ${n.join("; ")}`,
      ].join(" ");
}
function sk(e, t = (n) => console.warn(n)) {
  return e ? (Gs.has(e) || (Gs.add(e), t(e)), e) : null;
}
function ak(e, t = {}) {
  const n = rk(e, t.source);
  return sk(n, t.warn);
}
function ik(e) {
  if (typeof e != "number" || !Number.isFinite(e)) return 10;
  const t = Math.floor(e);
  return t < 1 ? 1 : t > 1024 ? 1024 : t;
}
function ck(e, t) {
  (typeof t.userRulesText == "string" && (e.userRulesText = t.userRulesText),
    typeof t.agentSiyuanMemoryText == "string" &&
      (e.agentSiyuanMemoryText = t.agentSiyuanMemoryText),
    typeof t.agentSiyuanMemoryUpdatedAt == "string" &&
      (e.agentSiyuanMemoryUpdatedAt = t.agentSiyuanMemoryUpdatedAt),
    Lt(t.debug) &&
      (typeof t.debug.includeUiRefreshMetadata == "boolean" &&
        (e.debug.includeUiRefreshMetadata = t.debug.includeUiRefreshMetadata),
      typeof t.debug.slimResponses == "boolean" &&
        (e.debug.slimResponses = t.debug.slimResponses)));
  for (const n of We) {
    const o = t[n];
    if (
      Lt(o) &&
      (typeof o.enabled == "boolean" && (e[n].enabled = o.enabled),
      n === "file" &&
        "uploadLargeFileThresholdMB" in o &&
        (e.file.uploadLargeFileThresholdMB = ik(o.uploadLargeFileThresholdMB)),
      !!Lt(o.actions))
    )
      for (const r of kt[n]) {
        const s = o.actions[r];
        typeof s == "boolean" && (e[n].actions[r] = s);
      }
  }
}
function ic(e) {
  const t = Bo();
  if (!Lt(e)) return t;
  ck(t, e);
  for (const n of We)
    t[n].enabled && Mr(t[n]).length === 0 && (t[n].enabled = !1);
  return t;
}
function Mr(e) {
  return Object.entries(e.actions)
    .filter(([, t]) => t)
    .map(([t]) => t);
}
function lk(e) {
  return e instanceof Error ? e.message : String(e);
}
async function qr(e) {
  try {
    const t = await e.readFile(En);
    if (!t) return { config: Bo(), ok: !0, source: "api_file", rawLength: 0 };
    const n = JSON.parse(t);
    return (
      ak(n, { source: `SiYuan API file "${En}"` }),
      { config: ic(n), ok: !0, source: "api_file", rawLength: t.length }
    );
  } catch (t) {
    return {
      config: Bo(),
      ok: !1,
      source: "default_fallback",
      errorMessage: lk(t),
    };
  }
}
async function zr(e) {
  return (await qr(e)).config;
}
async function dk(e, t) {
  const n = ic(t);
  return (await e.writeFile(En, JSON.stringify(n, null, 2)), n);
}
async function Fr(e, t) {
  const n = await zr(e);
  return dk(e, {
    ...n,
    agentSiyuanMemoryText: t,
    agentSiyuanMemoryUpdatedAt: t.trim() ? new Date().toISOString() : "",
  });
}
function wt(e, t) {
  return ac[e].has(t);
}
function cc() {
  const e = [];
  for (const t of We) {
    const n = ac[t];
    if (n.size === 0) continue;
    const o = [...n].map((r) => `\`${t}(action="${r}")\``);
    e.push(`- ${o.join(", ")}`);
  }
  return e;
}
function uk(e = "") {
  const t = typeof e == "string" ? e.trim() : "";
  if (!t) return "";
  const n = t
    .split(
      `
`,
    )
    .map((o) => o.trim())
    .filter(Boolean);
  return n.length === 0
    ? ""
    : n.map((o) => `- ${o}`).join(`
`);
}
function pk(e = "", t = "") {
  return typeof e == "string"
    ? {
        userRulesText: e,
        agentSiyuanMemoryText: t,
        agentSiyuanMemoryUpdatedAt: "",
      }
    : {
        userRulesText:
          typeof e.userRulesText == "string" ? e.userRulesText : "",
        agentSiyuanMemoryText:
          typeof e.agentSiyuanMemoryText == "string"
            ? e.agentSiyuanMemoryText
            : "",
        agentSiyuanMemoryUpdatedAt:
          typeof e.agentSiyuanMemoryUpdatedAt == "string"
            ? e.agentSiyuanMemoryUpdatedAt
            : "",
        agentSiyuanMemoryConfigSource: e.agentSiyuanMemoryConfigSource,
        agentSiyuanMemoryConfigOk: e.agentSiyuanMemoryConfigOk,
        agentSiyuanMemoryConfigError:
          typeof e.agentSiyuanMemoryConfigError == "string"
            ? e.agentSiyuanMemoryConfigError
            : void 0,
      };
}
function hk(e, t) {
  if (!e.trim())
    return {
      status: "missing",
      updatedAtLabel: "not created",
      ageLabel: "unknown",
    };
  const n = Date.parse(t);
  if (!t.trim() || Number.isNaN(n))
    return {
      status: "stale",
      updatedAtLabel: t.trim() ? `${t} (invalid)` : "unknown",
      ageLabel: "unknown",
    };
  const o = Date.now() - n,
    r = Math.max(0, Math.floor(o / 864e5));
  return {
    status: r > Pn ? "stale" : "fresh",
    updatedAtLabel: new Date(n).toISOString(),
    ageLabel: `${r} day${r === 1 ? "" : "s"}`,
  };
}
function fk(e) {
  var n;
  const t =
    e.agentSiyuanMemoryConfigSource === "default_fallback"
      ? "default fallback"
      : "api file";
  if (e.agentSiyuanMemoryConfigOk === !1) {
    const o = (n = e.agentSiyuanMemoryConfigError) == null ? void 0 : n.trim();
    return o
      ? `default fallback; read failed: ${o}`
      : "default fallback; read failed";
  }
  return t;
}
function Br(e = "", t = "") {
  const n = pk(e, t),
    o = cc().join(`
`),
    r = uk(n.userRulesText),
    s = n.agentSiyuanMemoryText.trim(),
    a = hk(s, n.agentSiyuanMemoryUpdatedAt),
    i = r
      ? `
# Active user custom rules

These user custom rules are active for this MCP session. Apply them before choosing tools or generating SiYuan content.
- User custom rules are a higher-priority preference layer than the general usage suggestions below.
- User custom rules do not override safety confirmation requirements, notebook permissions, disabled tools, or disabled actions.
- If a user custom rule conflicts with a general recommendation in these instructions, follow the user custom rule unless it would violate one of those hard limits.
- If the configured rules change, the client must reconnect or the MCP HTTP server must restart before updated rules enter initialize-time instructions.
- To re-check the current configured rules, read \`fs(action="read", path="${de}")\` or \`siyuan://help/user-rules\`.

## Rule list

${r}
`
      : "",
    c =
      n.agentSiyuanMemoryConfigOk === !1
        ? '- MCP could not read the configured virtual memory during initialize. Before assuming `/AGENTS.md` is missing, retry `fs(action="read", path="/AGENTS.md")` or ask the user to reconnect after the SiYuan API is reachable.'
        : a.status === "missing"
          ? "- The virtual memory file has not been initialized. Before doing workspace-aware planning or assuming notebook structure, ask the user whether to create `/AGENTS.md`; if they agree, inspect the workspace with `fs`/search, then write a concise initialization memory."
          : a.status === "stale"
            ? `- The memory is stale because it is older than ${Pn} days or has no valid update time. Before relying on it for workspace-aware work, ask the user whether to refresh \`/AGENTS.md\`; if they agree, verify current state first, then update it.`
            : "- The memory is fresh enough to use as startup context, but still verify details before high-impact edits.",
    l = `
# Agent siyuan memory

This is an AI-maintained summary of the current SiYuan workspace state, stored as the virtual fs file \`/AGENTS.md\`. Use it as startup context before browsing notes, but treat it as lower priority than user requests, active user custom rules, safety confirmation requirements, notebook permissions, disabled tools, and disabled actions.
- Status: ${a.status}
- Last updated: ${a.updatedAtLabel}
- Approximate age: ${a.ageLabel}
- Stale threshold: ${Pn} days
- Config source: ${fk(n)}
${c}
- Do not silently create or update \`/AGENTS.md\` without user consent when the memory is missing or stale.

## What to write in /AGENTS.md

Keep this memory concise and durable. Prefer facts that help future agents orient quickly:
- Workspace map: important notebooks, root folders, dashboards, inboxes, archives, and where active work lives.
- Current projects: active project names, key documents, status, next likely entry points, and known open questions.
- User preferences learned from notes: naming conventions, icon/layout habits, language defaults, tagging style, and database usage.
- Operating cautions: sensitive notebooks to avoid, workflows that require confirmation, conventions that prevent duplicate or misplaced notes.
- Maintenance notes: what was inspected before updating the memory and which areas may still be stale.

Avoid secrets, private credentials, long transcripts, volatile one-off task details, and facts you have not verified. Update this file through \`fs.write\` or \`fs.replace\` after the user agrees.

## Current memory

${s || "(not created yet)"}
`,
    d = r
      ? `
Active user custom rules override the general style and workflow suggestions below when they apply. Re-check \`fs(action="read", path="${de}")\` or siyuan://help/user-rules if current preferences matter.
`
      : "";
  return `
${i}
${l}

## Help and progressive disclosure

Each tool exposes common actions in its description. For detailed help on any action (including advanced ones):
- Read MCP resources: siyuan://help/action/{tool}/{action}, siyuan://help/tool-overview, siyuan://help/document-path-semantics, siyuan://help/examples, siyuan://help/ai-layout-guide
- Read \`fs(action="read", path="${de}")\` or siyuan://help/user-rules when user-specific preferences may affect tool choice, naming, formatting, icon behavior, or content style.
- If your client cannot read siyuan:// resources, call any tool with action=”help” to get the same guidance (actions, required fields, hints, and examples).

## Path semantics (critical — the most common error source)

For basic path-style notebook and document operations, use \`fs\` whenever the task can be expressed with a human-readable workspace path. Treat \`fs\` as the default virtual filesystem interface:
- List direct children: \`fs(action="ls", path="/Notebook/Folder")\`
- List a recursive tree: \`fs(action="tree", path="/Notebook/Folder")\`
- Read Markdown: \`fs(action="read", path="/Notebook/Folder/Doc")\`
- Create or overwrite a document body: \`fs(action="write", path="/Notebook/Folder/Doc", markdown="...", overwrite=true)\`
- Replace exact text in one document: \`fs(action="replace", path="/Notebook/Folder/Doc", edit={ old: "...", new: "..." })\`
- Search Markdown under a path: \`fs(action="search", path="/Notebook/Folder", query="...")\`
- Delete, move, or rename by path: \`fs(action="rm", path="/Notebook/Folder/Doc")\`, \`fs(action="mv", from="/Notebook/Old", to="/Notebook/New")\` after explicit confirmation.

\`fs\` paths are human-readable workspace paths and \`fs\` hides notebook IDs, block IDs, and storage paths. Prefer \`fs\` for basic browse/read/write/edit/search/move/delete workflows. Use the lower-level \`document\`, \`block\`, \`search\`, and \`av\` tools only when you need SiYuan-specific block layout, metadata, SQL, backlinks, assets, database operations, or direct block IDs.

There are exactly two path types. Do not mix them.

| Type | Used by | Example |
|------|---------|---------|
| Human-readable | document(action=”create”), document(action=”lookup”, hpath=...) | /Inbox/Weekly Note |
| Storage path | document(action=”rename”), remove, move, lookup (with notebook+path) | /20240318112233-abc123.sy |

Safe workflow: call document(action=”lookup”, id=..., include=[”path”]) first, then reuse the returned storage path.

WRONG: document(action=”rename”, notebook=”...”, path=”/Inbox/Weekly Note”, title=”New Title”) — this will fail because rename expects a storage path, not a human-readable path.
CORRECT: document(action=”rename”, notebook=”...”, path=”/20240318112233-abc123.sy”, title=”New Title”)

## High-risk operations confirmation

Before calling any of the following actions, you MUST clearly describe the action to the user and wait for explicit confirmation. Do not call them without user confirmation.

**Actions that require confirmation:**
${o}
- \`file(action=”export_resources”, outputPath=...)\`

Flow: State “I will do X. Proceed?” and only call the tool after the user explicitly agrees.

Additional rules:
- file(action=”upload_asset”) reads a local file path and uploads it into SiYuan assets. Treat this as high-risk.
- If file(action=”upload_asset”) targets a file larger than the configured large-upload threshold (10 MB by default), you MUST stop, tell the user, and only retry after explicit confirmation using confirmLargeFile=true.
- file(action=”export_resources”) without outputPath only generates a ZIP in SiYuan's managed temp area.
- file(action=”export_resources”, outputPath=...) writes to the local filesystem and MUST be treated as high-risk.

## Block insertion semantics

- block(action=”prepend”) with a document ID inserts at the start of the document.
- block(action=”append”) with a document ID inserts at the end of the document.
- With a block ID, prepend/append operate on that block's child list.
- block(action=”update”) is best for single-block replacement. Multi-line markdown may be truncated to the first line by SiYuan; use block(action=”append”), prepend, or insert when you need multiple blocks, tables, or longer multi-line content.
- block(action=”replace”) searches only the kramdown of the single block identified by id. It does not include child blocks, sibling blocks, heading sections, or the whole document. Read block(action=”get_kramdown”) first and copy an exact old snippet from that result; use fs(action=”replace”) for document-level exact replacement.

## Tag creation semantics

- There is no direct create action for tags.
- To create a real SiYuan tag in block markdown, use #tag# with both leading and trailing # characters. Hierarchical: #project/phase#.
- Example: block(action=”update”, dataType=”markdown”, data=”#holiday# #home#”)

## Flashcard semantics

- To turn a block into a flashcard, prefer flashcard(action=”create_card”), which writes “custom-riff-decks” and registers the riff card together.
- block(action=”set_attrs”) with “custom-riff-decks” only writes the metadata binding and is not the full “make flashcard” workflow by itself.
- Common pattern: h2 heading as the question, following blocks as the answer.
- Cloze: \`==answer==\` is treated as a cloze answer in flashcard review.
- For scheduled review and deck operations, prefer the dedicated \`flashcard\` tool.

## SiYuan layout model (summary)

When the user asks for polished SiYuan content, consider native layout features instead of plain paragraphs:
1. Start with headings, paragraphs, lists, task lists, blockquotes, callouts, tables, math blocks, and code blocks.
2. When the user asks for a diary entry, journal, daily log, or today’s note in a notebook, prefer \`document(action="create_daily_note")\` instead of manually creating a dated path and then appending content.
3. For side-by-side comparison, cards, or dashboards, use Kramdown super blocks (\`{{{col\` / \`{{{row\`).
4. For metadata, workflow markers, or styling, use block attributes (\`name\`, \`alias\`, \`memo\`, \`bookmark\`, \`custom-*\`, \`style\`).
5. For diagrams, charts, mind maps, use renderer code blocks (\`mindmap\`, \`mermaid\`, \`flowchart\`, \`graphviz\`, \`plantuml\`, \`echarts\`, \`abc\`).
6. For playback, embeds, dynamic queries, or structured records, use \`video\`, \`audio\`, \`iframe\`, \`html\`, \`query_embed\`, or database blocks \`av\`.
7. For real database operations, prefer the dedicated \`av\` tool instead of describing an \`av\` block abstractly.

Critical anti-patterns — do NOT:
- Use \`::: row\`, raw HTML \`<div>\`, or \`===\` separators as super block substitutes.
- Confuse Markdown tables with database blocks, or bookmarks (block attributes) with tags (inline markdown).
- Fake database blocks with Markdown tables when a real \`av\` workflow is required.
- Claim that a real \`av\` block exists after only initializing AV metadata without materializing the NodeAttributeView block into the document tree.

For the full layout guide with formatting inventory, distinctions, and daily heuristics, read siyuan://help/ai-layout-guide or call any tool with action=”help”.

## Usage semantics

- Bookmarks = collecting existing blocks (block attributes). Tags = inline markdown \`#tag#\`. Do not confuse them.
- Flashcards are review semantics, not layout. Layout choice and flashcard marking are separate concerns.
- Through MCP, prefer creating content directly instead of describing UI-only steps like \`/AI 编写\`.
${d}
`;
}
class Lr {
  constructor(t = {}) {
    Fe(this, "baseUrl");
    Fe(this, "timeout");
    Fe(this, "token", "");
    const n = t.baseUrl || "http://a.siyouyun.ren:32800";
    ((this.baseUrl = n.replace(/\/+$/, "")), (this.timeout = t.timeout || 5e3));
  }
  setToken(t) {
    this.token = t;
  }
  getBaseUrl() {
    return this.baseUrl;
  }
  getAuthHeaders() {
    const t = { Connection: "close" };
    return (this.token && (t.Authorization = `Token ${this.token}`), t);
  }
  async fetchWithTimeout(t, n) {
    let s = null;
    for (let a = 0; a <= 3; a++) {
      const i = new AbortController(),
        c = setTimeout(() => i.abort(), this.timeout);
      try {
        const d = await fetch(t, { ...n, signal: i.signal });
        if ((clearTimeout(c), !d.ok)) {
          if (d.status >= 400 && d.status < 500 && d.status !== 429)
            throw new Error(`HTTP error: ${d.status} ${d.statusText}`);
          if (
            (await d.arrayBuffer().catch(() => {}),
            (s = new Error(`HTTP error: ${d.status} ${d.statusText}`)),
            a < 3)
          )
            continue;
          throw s;
        }
        return d;
      } catch (d) {
        if (
          (clearTimeout(c),
          d instanceof Error && d.name === "AbortError"
            ? (s = new Error(`Request timeout after ${this.timeout}ms`))
            : (s = d instanceof Error ? d : new Error(String(d))),
          a >= 3)
        )
          throw s;
      }
      const l = 300 * (a + 1);
      await new Promise((d) => setTimeout(d, l));
    }
    throw s ?? new Error("Unknown fetch error");
  }
  async readRemoteFile(t) {
    return this.fetchWithTimeout(`${this.baseUrl}/api/file/getFile`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...this.getAuthHeaders() },
      body: JSON.stringify({ path: t }),
    });
  }
  async readData(t, n) {
    const o = await this.fetchWithTimeout(t, n),
      r = await o.text();
    if (r.trim() === "") return null;
    let s;
    try {
      s = JSON.parse(r);
    } catch {
      const a = r.length > 200 ? `${r.slice(0, 200)}...` : r,
        i = [o.status, o.statusText].filter(Boolean).join(" ");
      throw new Error(
        `Invalid SiYuan API response from ${t}${i ? ` (HTTP ${i})` : ""}: ${a}`,
      );
    }
    if (s.code !== 0) throw new Error(`SiYuan API error: ${s.code} - ${s.msg}`);
    return s.data;
  }
  async readFile(t) {
    return await (await this.readRemoteFile(t)).text();
  }
  async readFileBinary(t) {
    const n = await this.readRemoteFile(t);
    return new Uint8Array(await n.arrayBuffer());
  }
  async writeFile(t, n) {
    const o = new FormData(),
      r = new File([n], "content");
    (o.append("path", t),
      o.append("isDir", "false"),
      o.append("modTime", String(Date.now())),
      o.append("file", r),
      await this.requestFormData("/api/file/putFile", o));
  }
  async requestFormData(t, n) {
    return this.readData(`${this.baseUrl}${t}`, {
      method: "POST",
      headers: this.getAuthHeaders(),
      body: n,
    });
  }
  async request(t, n) {
    return this.readData(`${this.baseUrl}${t}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...this.getAuthHeaders() },
      body: JSON.stringify(n ?? {}),
    });
  }
}
const mk = ["none", "r", "rw", "rwd"],
  Ys = { none: "none", readonly: "r", write: "rw" },
  fn = "/data/storage/petal/siyuan-plugins-mcp-sisyphus/notebookPermissions",
  bk = process.env.SIYUAN_MCP_DEBUG_PERMISSIONS === "1";
function yo(...e) {
  bk && console.error("[MCP]", ...e);
}
function lc(e) {
  return typeof e == "string" && mk.includes(e);
}
function yk(e) {
  return lc(e) ? e : typeof e == "string" && e in Ys ? Ys[e] : "none";
}
function gk(e) {
  return !e || typeof e != "object" || Array.isArray(e)
    ? {}
    : Object.fromEntries(Object.entries(e).map(([t, n]) => [t, yk(n)]));
}
class kk {
  constructor(t) {
    Fe(this, "permissions", {});
    Fe(this, "client", null);
    Fe(this, "loaded", !1);
    this.client = t ?? null;
  }
  async load() {
    if (this.loaded) return;
    if (!this.client)
      throw new Error(
        "[Permissions] No SiYuan client available; cannot load permissions.",
      );
    let t;
    try {
      t = await this.client.readFile(fn);
    } catch (o) {
      throw (
        yo("Failed to read permissions from API:", o),
        new Error(
          `[Permissions] Failed to read permissions from SiYuan API: ${o instanceof Error ? o.message : String(o)}`,
        )
      );
    }
    if (!t || !t.trim()) {
      ((this.permissions = {}),
        (this.loaded = !0),
        yo("Permissions not found in API, using empty state"));
      return;
    }
    let n;
    try {
      n = JSON.parse(t);
    } catch (o) {
      throw (
        yo("Failed to parse permissions JSON from API:", o),
        new Error(
          `[Permissions] Permissions file at ${fn} is not valid JSON: ${o instanceof Error ? o.message : String(o)}`,
        )
      );
    }
    ((this.permissions = gk(n)),
      (this.loaded = !0),
      yo(
        "Permissions loaded from API:",
        Object.keys(this.permissions).length,
        "entries",
      ));
  }
  async reload() {
    ((this.loaded = !1), await this.load());
  }
  async save() {
    if (!this.client)
      throw new Error(
        "[Permissions] No SiYuan client available; cannot save permissions.",
      );
    const t = JSON.stringify(this.permissions, null, 2);
    (await this.client.writeFile(fn, t), (this.loaded = !0));
  }
  get(t) {
    const n = this.permissions[t];
    return lc(n) ? n : "r";
  }
  async set(t, n) {
    ((this.permissions[t] = n), await this.save());
  }
  getAll() {
    return { ...this.permissions };
  }
  canRead(t) {
    return this.get(t) !== "none";
  }
  canWrite(t) {
    return ["rw", "rwd"].includes(this.get(t));
  }
  canDelete(t) {
    return this.get(t) === "rwd";
  }
}
const dc = [
    "Use fs first for ordinary document file operations: list, tree, read, write, move, delete, and grep-like search.",
    "fs paths are human-readable workspace paths such as /Notebook/Folder/Doc; fs outputs the same human-readable path shape and hides notebook IDs, block IDs, and storage paths.",
    "Use document, block, search, or av only for advanced SiYuan-specific operations such as block-level layout, metadata, database rows, SQL, backlinks, or assets.",
    'fs(action="write") creates missing documents. If the document already exists, pass overwrite=true to replace its body while preserving the document node and title.',
    'fs(action="replace") performs exact string replacement inside one document using old/new text snippets, including multi-line snippets, without requiring line numbers.',
    'fs(action="rm") and fs(action="mv") require explicit user confirmation before execution.',
  ],
  uc = [
    "Use notebook IDs for set_open_state, rename, get_conf, and set_conf.",
    'notebook(action="get_permissions") supports notebook="all" (or omission) for all notebooks, and a specific notebook ID for one notebook.',
    'notebook(action="remove") requires explicit user confirmation before execution.',
    'notebook(action="get_child_docs") returns direct child documents at the notebook root and retries short closed-or-initializing windows before failing.',
    'Right after notebook(action="set_open_state", opened=false), get_child_docs may still return a retryable closed-or-initializing error; open the notebook first or retry shortly.',
  ],
  pc = [
    'For ordinary document file operations, prefer fs(action="ls"|"tree"|"read"|"write"|"search") because it accepts human-readable paths and hides storage paths and IDs.',
    'document(action="create") creates both non-empty and empty documents. Prefer path for child documents; path is a notebook-local human-readable hpath such as /Folder/Parent/New Child, not /Notebook/Folder/... and not a .sy storage path.',
    'document(action="create", parentPath=..., title=...) is also supported. parentPath accepts either a notebook-local human-readable parent hpath such as /Folder/Parent, or a storage path ending in .sy returned by document(action="lookup").',
    'fs(action="write", path="/Notebook/Folder/Doc") uses a workspace path that includes the notebook name; document(action="create", notebook=..., path="/Folder/Doc") uses a notebook-local hpath. Do not mix these two path formats.',
    'For document(action="lookup"), path means a storage path such as /20240318112233-abc123.sy; use hpath/hPath for human-readable paths such as /Inbox/Weekly Note.',
    'Other document actions that use notebook + path expect storage paths returned by document(action="lookup").',
    'If document(action="create") reports a duplicate-name error, verify the intended child with document(action="lookup", notebook=..., hpath="/Folder/Parent/New Child", include=["id","path","hpath"]) or document(action="get_child_docs", id=<parent-doc-id>). New create results may take a short indexing delay before lookup/search sees them.',
    "A safe path-based workflow is lookup -> rename/remove/move.",
    'document(action="get_child_blocks") and document(action="get_child_docs") return direct children for a document ID.',
    'document(action="set_attr") updates document metadata such as icon and cover; use attrs.cover=null or an empty string to clear the cover.',
    'document(action="search_docs") remains title-based, but MCP now post-filters results by notebook permission and optional storage path scope.',
    'For recently created documents, document(action="lookup", hpath=...) may briefly lag behind create because it depends on SiYuan indexing; retry if needed.',
    'document(action="lookup", id=...) may hit the same short indexing delay right after create; MCP retries briefly and then returns a timing-specific hint if indexing still has not settled.',
  ],
  hc = [
    'block(action="prepend") or block(action="append") with a document ID targets the document start or end.',
    'block(action="update") is best for single-block replacement. Multi-line markdown may be truncated to the first line by SiYuan; use append/prepend/insert when you need multiple blocks, tables, or longer multi-line content.',
    'block(action="replace") only searches the kramdown of the single block identified by id. It does not traverse child blocks, sibling blocks, headings with their following content, or the whole document.',
    'Before block(action="replace"), call block(action="get_kramdown", id=...) and copy an exact old snippet from that result. For document-level exact replacement, use fs(action="replace", path=..., edit=...).',
    `block(action="prepend") or block(action="append") with a block ID targets that block's child list.`,
    "To create real SiYuan tags inside markdown content, use the syntax #tag# with both leading and trailing # characters.",
    'To turn a block into a flashcard, prefer flashcard(action="create_card"). It writes "custom-riff-decks" and registers the riff card together.',
    'block(action="set_fold_state") requires a foldable block ID, not a document ID.',
    'block(action="recent_updated") is read-only; MCP filters unreadable notebooks first and then applies count.',
    'block(action="recent_updated") now presents the document-grouped summary as the primary user-facing view while keeping the raw block stream for advanced consumers.',
  ],
  fc = [
    "AV actions operate on real SiYuan attribute views (database blocks), not Markdown tables.",
    'To initialize a new AV definition, call av(action="render", blockID, createIfNotExist=true). MCP can generate the AV ID automatically and materialize a SiYuan-style NodeAttributeView block in the target document through a transaction.',
    "Most follow-up AV reads and writes only need avID. MCP resolves the owning database block from row bindings, mirror database blocks, or the blocks-table AV block record; pass blockID when you need an exact database-block view context or fallback.",
    'Use strong typed fields such as valueType=text/number/date/checkbox/select when calling av(action="set_cells").',
    "For cell writes, rowID must be the database row item ID stored in each AV value's blockID field. The value id field is only the cell value ID, and block.id is the original bound source block ID.",
    "AV permission checks resolve from registered database blocks. For createIfNotExist=true, provide blockID as the creation target; after materialization, MCP can usually rediscover that owning database block automatically.",
    'av(action="search") first queries kernel search results, then MCP post-filters unreadable or unresolvable AVs and reports the filtering metadata.',
    'av(action="search") is best for database names and primary-key matches. Do not assume it will find arbitrary non-primary-key cell text immediately after writes.',
  ],
  mc = [
    'file(action="upload_asset") reads a local file path and uploads that file into SiYuan assets. Because it reads the local filesystem, it requires explicit user confirmation before execution.',
    "If the file is larger than the configured large-upload threshold (10 MB by default), MCP must stop and ask the user for explicit confirmation before retrying with confirmLargeFile=true.",
    'file(action="export_resources") exports the given paths as a ZIP archive, normalizes common asset path formats, and can optionally save the ZIP to a local filesystem path.',
    'file(action="export_resources", outputPath=...) writes to the local filesystem and requires explicit user confirmation before execution.',
    'file(action="render", engine="template") requires a template path inside the SiYuan workspace; arbitrary local paths like /tmp/... are rejected by the kernel.',
    'file(action="render", engine="template") uses SiYuan workspace template syntax .action{.title}, .action{.id}, .action{.name}, and .action{.alias}; it does not replace {{...}} placeholders.',
    'file(action="render", engine="sprig") uses inline Go/Sprig template syntax such as {{ now | date "2006-01-02" }}, but it has no document context.',
    'file(action="extract_doc") exports a document and all its assets into a self-contained uncompressed folder, so AI tools can read the files directly. Prefer this over export_resources when the goal is to inspect attachment content such as images, spreadsheets, or other binary files.',
  ],
  bc = [
    "Tag actions operate across the whole workspace rather than a single notebook.",
    "There is no direct create action for tags; tags are created by writing #tag# into block markdown content.",
    'tag(action="remove") requires explicit user confirmation before execution.',
    "Recently written tags may appear with a short indexing delay in tag list/search results; retry briefly before treating that as a failure.",
  ],
  yc = [
    "All system actions in this tool are read-only.",
    'system(action="workspace_info") exposes the workspace path and is high-risk; it is disabled by default.',
    'system(action="conf") returns masked configuration, not raw secrets.',
    'Use system(action="conf", mode="summary") first, then mode="get" + keyPath such as conf.appearance.mode or conf.langs[0].',
  ],
  gc = [
    "flashcard actions cover review-first flashcard workflows and deck discovery.",
    `list_cards always reads from the kernel due-card endpoints and MCP post-filters cards by state for filter="new" or filter="old"; pass reviewedCards to match SiYuan's in-review filtering.`,
    "get_cards returns all cards in a deck (not just due ones), with pagination. Use it to browse or audit deck contents.",
    'Prefer flashcard(action="create_card", deckID, blockIDs) when the goal is to turn existing blocks into real flashcards.',
    `create_card validates non-built-in deck IDs against get_decks, then calls SiYuan's riff add-card operation, which writes "custom-riff-decks" and registers the riff card transactionally.`,
    'create_card(mode="attach") is retained for compatibility; SiYuan still writes the deck binding during the riff add-card operation. remove_card removes existing content block IDs such as paragraphs or headings from a deck; document blocks are rejected for creation.',
    'flashcard(action="remove_card") requires explicit user confirmation before execution.',
  ],
  kc = [
    "mascot actions operate on the cat’s spendable balance.",
    "Every successful MCP tool call earns 1 coin for the cat, so the fastest way to earn balance is simply to keep using SiYuan MCP tools.",
    'Use mascot(action="shop") to list available items and their stable item IDs.',
    'Use mascot(action="buy", item_id=...) to purchase an item and spend from the balance.',
  ],
  wc = [
    "feedback submits plain-text product feedback to the developer through the configured WPS form channel.",
    'Use feedback(action="submit") when the user asks you to pass along feedback, or when an AI client needs to report MCP tool friction after explaining what will be sent.',
    "Prefer GitHub Issue-style feedback for bugs, confusing names/parameters/help/errors, or rough workflows encountered during an AI session.",
    "Put the full issue-style body in description with these headings when useful: ## Summary, ## What happened, ## Expected behavior, ## Steps or context, ## Impact, ## Suggested fix.",
    "Use impact for a one- or two-sentence impact summary, and suggestion for the most direct improvement idea without repeating the full description.",
    "Do not include secrets, private note content, API tokens, or sensitive document paths in feedback.",
  ],
  _c = {
    ls: 'Use a human-readable path. "/" lists readable notebook roots; /Notebook or /Notebook/Folder lists direct child documents.',
    tree: "Use a human-readable path. maxDepth defaults to 3 and keeps output compact.",
    read: "Use a human-readable document path. Returns Markdown content only, with pagination for long documents.",
    write:
      "Creates a missing document. Existing documents are protected unless overwrite=true; overwrite replaces the body while preserving the document node and title.",
    replace:
      "Edits one existing document by exact old/new string matching. edit accepts one object or an array for sequential replacements. replace_all=true replaces every exact match of that old snippet.",
    rm: "Deletes a document by human-readable path. This action requires explicit user confirmation.",
    mv: "Moves or renames a document using human-readable paths. This action requires explicit user confirmation.",
    search:
      "Searches Markdown lines under a human-readable document or folder path. Use regex=true for regular expressions.",
  },
  vc = {
    remove: "This action requires explicit user confirmation.",
    set_icon:
      'Use a notebook ID + icon. Prefer a Unicode hex code string such as "1f4d4" for 📔; raw emoji characters may not render correctly.',
    get_permissions:
      'Omit notebook or pass notebook="all" to return all notebook permissions. Pass a specific notebook ID to return one notebook only.',
    get_child_docs:
      "Use a notebook ID. Returns direct child documents at the notebook root, retries short initialization windows, and distinguishes notebook-not-found / closed-or-initializing failures.",
  },
  Ic = {
    create:
      "Use notebook + path for the most direct child-document flow. path is a notebook-local hpath like /Folder/Parent/New Child, not /Notebook/... and not .sy. parentPath + title is also supported; parentPath may be a notebook-local parent hpath or a .sy storage path returned by lookup. markdown is optional and defaults to empty.",
    lookup:
      "Look up one reference at a time. Use id, notebook + storage path, or notebook + hpath/hPath. The path field means storage path like /20240318112233-abc123.sy; use hpath for human-readable paths.",
    rename: "Use either id + title or notebook + path + title.",
    remove:
      "Use either id or notebook + storage path. This action requires explicit user confirmation. If bulk ids/paths hit SiYuan's short indexing window, retry by deleting one document at a time with notebook + storage path.",
    move: "Use either fromIDs + toID or fromPaths + toNotebook + toPath. For path-based moves, toPath must be the storage path of an existing destination document. This action requires explicit user confirmation.",
    get_child_blocks: "Use a document ID. Returns direct child blocks only.",
    get_child_docs: "Use a document ID. Returns direct child documents only.",
    set_attr:
      "Use id + attrs. attrs.icon sets the document icon; attrs.cover sets an http(s) URL or /assets/... cover, and null/empty clears it.",
    list_tree:
      "Use notebook + path, where path is a storage path such as / or /20240318112233-abc123.sy.",
    search_docs:
      "Use notebook + query, and optionally path as a storage-path scope. Search is title-based in SiYuan; MCP then filters by notebook permission and optional storage path.",
    get_doc:
      'Use a document ID. mode="markdown" returns clean Markdown content and supports page/pageSize for long documents; mode="html" uses the current focus view. For structured reading, prefer get_child_blocks.',
    create_daily_note:
      "Use a notebook ID and optionally pass app for downstream SiYuan event routing. When the user asks for a diary, journal entry, daily log, or today’s note in a notebook, prefer this action over manually creating a path and then appending content.",
  },
  Sc = {
    insert:
      "nextID inserts BEFORE that block; previousID inserts AFTER that block. Provide at least one of nextID, previousID, or parentID. Returns a slim success object with the created block ID. Use #tag# syntax in markdown when you want SiYuan to register a real tag.",
    prepend:
      "parentID can be either a document ID or block ID; behavior differs. Returns a slim success object with the created block ID. Use #tag# syntax in markdown when you want SiYuan to register a real tag.",
    append:
      "parentID can be either a document ID or block ID; behavior differs. Returns a slim success object with the created block ID. Prefer append when you need to add multi-line markdown, tables, or multiple new blocks. Use #tag# syntax in markdown when you want SiYuan to register a real tag.",
    update:
      'Use dataType + data + id to replace block content. Returns a slim success object instead of raw DOM operations. block(action="update") is best for single-block replacement; multi-line markdown may be truncated to the first line by SiYuan, so use append/prepend/insert when you need multiple blocks or tables. If the content should create tags, write them as #tag#.',
    replace:
      'Use id + edit to replace exact text inside one block kramdown only. First read block(action="get_kramdown", id=...) and copy old from that exact result. Do not pass a document fragment that spans a heading plus following image/table/list blocks; use fs(action="replace") for one document, or update/insert/delete the affected blocks separately. edit accepts one object or an array for sequential replacements. replace_all=true replaces every exact match of that old snippet inside the same block.',
    set_attrs:
      'Use attrs to write block attributes such as custom metadata. For flashcards, this only writes metadata such as {"custom-riff-decks":"<deck-id>"}; prefer flashcard(action="create_card") when you want a block to become a real review card.',
    delete: "This action requires explicit user confirmation.",
    move: "Provide id plus previousID, parentID, or both to describe the destination. On success, MCP returns a structured success object instead of SiYuan's raw null. This action requires explicit user confirmation.",
    set_fold_state:
      "Use a foldable block ID + folded (true to fold, false to unfold).",
    get_children:
      "Accepts both document IDs and block IDs. Returns direct child blocks. Use page/pageSize to paginate when there are many children.",
    info: "Returns root document positioning metadata for a block.",
    breadcrumb:
      "Optional excludeTypes removes matching block types from the breadcrumb.",
    dom: "Returns rendered DOM, useful for preview-style consumers.",
    recent_updated:
      "Returns recent updates across the workspace, then MCP filters unreadable notebooks and applies count when provided. documents is the primary user-facing summary; items remains the raw block stream.",
    word_count: "Provide one or more block IDs to receive aggregate stat data.",
    add_to_daily_note:
      'Use notebook + dataType + data + position ("append" or "prepend") to add content to today’s daily note.',
  },
  Dc = {
    get: "Use an attribute view ID. Returns the full AV payload after permission checks. blockID is optional and only needed for an exact database-block context or fallback permission resolution.",
    render:
      "Use id (the AV ID; this action does not accept avID) plus optional blockID/viewID/page/pageSize/query to render database rows with the active view context. With createIfNotExist=true, blockID becomes the creation target; if id is omitted, MCP generates one and materializes the database block automatically via a SiYuan-style transaction.",
    get_attribute_view_keys:
      "Use id to return database keys/columns for a block-bound attribute view.",
    get_attribute_view_filter_sort:
      "Use id + blockID to return the filters and sorts applied to that database block view.",
    search:
      "Searches AV/database definitions by keyword and post-filters unreadable results. Unresolvable matches remain discoverable in unresolvedResults, alongside raw result counts and filtering reasons. Match scope primarily covers AV names plus primary-key fallback results, not arbitrary cell text.",
    add_rows:
      'Use avID + blockIDs to add existing blocks as bound rows, or avID + primaryKeyTexts to add detached rows whose primary key is plain text. Optional blockID/viewID/groupID/previousID refine the insertion target and preserve the intended database-block view/group defaults. MCP polls briefly after insertion and only reports success when each new row resolves to a writable rowID. To add initial non-primary-key cell values, follow add_rows with av(action="set_cells", avID, cells=[{rowID, columnID, valueType, ...}, ...]); reuse the rowID returned by add_rows.',
    remove_rows:
      "Use avID + srcIDs to remove rows from the AV. Optional blockID pins a specific registered database block when you need explicit block-view context.",
    add_column:
      'Use avID + keyName + keyType, and optionally keyID or blockID. MCP generates keyID automatically when omitted. Supported keyType values match the 16 SiYuan addable column types, including keyType="mSelect", keyType="mAsset", and keyType="lineNumber". Optional blockID must be a registered database block for this AV if you need to pin a specific block view.',
    remove_column:
      "Use avID + keyID, and optionally blockID to target a specific registered database block. removeRelationDest only matters for relation columns.",
    set_cells:
      'Use avID + cells[]. Each item requires rowID + columnID + valueType and its matching typed field. For a single-cell write, pass rowID + columnID + valueType directly. rowID must be the AV row item ID stored in value.blockID, not value.id or the bound source block ID. Optional blockID must be a registered database block for this AV if you need to pin a specific block view. valueType="mAsset" accepts assets[].',
    duplicate:
      "Matches SiYuan copy-as-mirror behavior: call the kernel duplicate API, spin the AV block DOM, then commit an insert transaction. previousID overrides the insertion target; otherwise MCP uses blockID or the resolved owning database block.",
    get_primary_key_values:
      "Returns the AV name plus primary-key rows, with optional keyword/page/pageSize filtering.",
  },
  Tc = {
    upload_asset:
      "Use assetsDirPath + localFilePath to read a local file and upload it into SiYuan assets. This action reads the local filesystem and requires explicit user confirmation. Files larger than the configured large-upload threshold (10 MB by default) must be stopped, confirmed by the user, and retried with confirmLargeFile=true.",
    render:
      'Use engine="template" with id + path for a workspace template; that engine uses .action{...} delimiters and exposes limited document fields such as id/title/name/alias. Use engine="sprig" with inline template for {{...}} syntax; Sprig has functions but no document context.',
    export_resources:
      "Provide one or more existing resource paths. Asset paths like assets/foo.txt are normalized to /data/assets/foo.txt before export. Set outputPath to also copy the exported ZIP to a local filesystem path. Using outputPath is high-risk and requires explicit user confirmation. To extract attachments for direct reading without a ZIP archive, prefer extract_doc which produces an uncompressed folder.",
    get_doc_assets:
      'Use a document ID to list assets directly referenced by the current document tree after read-permission checks. This does not expand query embed blocks; when the user needs to inspect the full document content and assets, guide them to file(action="extract_doc") instead. Use assetType="image" to return only direct image assets.',
    get_image_ocr_text:
      "Use an asset path to read stored OCR text. If path is omitted, SiYuan returns an empty text payload.",
    extract_doc:
      "Use a document ID + optional outputDir. Exports the document markdown and all referenced assets into an uncompressed folder, preserving original filenames. Clears the entire output root directory first to prevent accumulation from previous exports. The returned extractedDir is an absolute path ready for direct file access.",
  },
  Ac = [
    "All search actions are read-only except find_replace, which modifies content and requires explicit user confirmation.",
    'search(action="query_sql") only accepts SELECT statements; mutation queries will be rejected, and returned rows are filtered by notebook permission.',
    "When calling query_sql, always add LIMIT yourself. MCP may still truncate large result sets and will tell you when to refine the query.",
    "The blocks table columns include: id, parent_id, root_id, box, path, hpath, name, alias, memo, tag, content, fcontent, markdown, length, type, subtype, ial, sort, created, updated.",
    "In SQL results, blocks.type uses SiYuan short codes such as d=document, h=heading, p=paragraph, l=list, i=list-item, b=blockquote, c=code, m=math, t=table, html=html, video=video, audio=audio, widget=widget.",
    'Use search(action="fulltext") for natural language searches; use search(action="query_sql") for structured queries.',
    'search(action="fulltext") types field auto-expands shortcodes: {"h": true, "p": true} is equivalent to {"heading": true, "paragraph": true}. Shortcodes: d/h/p/l/i/b/c/m/t/s/html/embed/av. Prefer semantic aliases such as methodName/sortBy over numeric method/orderBy.',
    'search(action="fulltext") supports parentId to scope results within a document subtree, and hasTags to filter by tag presence.',
    "Right after creating or editing content, full-text and tag search can lag behind writes because SiYuan indexing is eventually consistent; brief retries are expected in live tests.",
  ],
  Rc = {
    fulltext:
      'Pass a query string. Supports keyword, query syntax, SQL, and regex modes via methodName (preferred) or method. fulltext now returns plainContent/excerpt by default. types accepts shortcodes directly: {"h": true, "c": true} auto-expands to {"heading": true, "codeBlock": true}. Use sortBy="relevance" or "date" instead of numeric orderBy. Use parentId to scope within a document, hasTags to filter tagged blocks.',
    query_sql:
      "Execute a SELECT statement. Common tables: blocks, spans, assets. Prefer sql over stmt when prompting an AI. Always use LIMIT to control result size. MCP returns data plus truncation and permission-filtering metadata when applicable.",
    get_backlinks:
      'Returns documents/blocks that contain references and/or text mentions for the given block ID. Use mode="links" | "mentions" | "both". Partial permission-filtered results include machine-readable metadata.',
    search_refs:
      "Returns block-level reference contexts for the target id. Use this when you need the surrounding block content, not just the document-level backlink list. beforeLen controls how much leading context is included in each hit.",
    find_replace:
      "This is the mutating exception inside the search tool. It performs content replacement after write-permission checks and still requires explicit user confirmation.",
    search_assets:
      "Searches asset filenames. Prefer query over k when prompting an AI. If you need OCR or indexed inner-text matches, use fulltext_asset_content instead.",
    fulltext_asset_content:
      "Searches indexed asset/OCR text. Prefer methodName and sortBy over numeric method/orderBy. Provide assetId for an exact asset-content lookup.",
  },
  Ec = {
    list: "Optional keyword/query searches tags; sort, ignoreMaxListHint, and app are passed through to SiYuan for plain listing.",
    rename: "Renames a workspace tag label everywhere it appears.",
    remove:
      "Deletes a workspace tag label. This action requires explicit user confirmation.",
  },
  Pc = {
    workspace_info:
      "Returns workspace path metadata and current SiYuan version. High-risk: leaks the absolute workspace path; disabled by default and requires explicit user confirmation.",
    network: "Returns masked proxy information only.",
    conf: 'Defaults to a navigable summary. Use mode="get" with keyPath to read one config field or subtree at a time, e.g. conf.appearance.mode or conf.langs[0].',
    notify:
      "Show an info or error notification in the SiYuan UI. Optional timeout is in milliseconds.",
    get_version: "Returns the current SiYuan version as {version}.",
    get_current_time:
      "Returns the current system time as {currentTime} epoch milliseconds and {iso} ISO 8601 text.",
  },
  Cc = {
    list_cards: `Use scope="all" | "deck" | "notebook" | "tree" plus filter="due" | "new" | "old". For scope="all", omit deckID; an empty string is treated as omitted. For scope="deck", pass a non-empty deckID. For scope="notebook", pass notebook. For scope="tree", pass rootID. reviewedCards is optional and follows SiYuan's review flow.`,
    get_decks:
      "Returns available flashcard decks so the caller can discover deckID values.",
    get_cards:
      "Use deckID + optional page/pageSize to list all cards in a deck (regardless of due state). Use empty string deckID to query across all decks. Returns cards, total count, and pageCount.",
    review_card:
      "Use deckID + cardID + rating, or pass skip=true to skip. reviewedCards is optional; each entry must include cardID because SiYuan only reads reviewedCards[].cardID.",
    create_card:
      "Use deckID + blockIDs to turn existing blocks into flashcards. Non-built-in deck IDs must already exist. This calls SiYuan's addRiffCards flow, which writes custom-riff-decks and creates deck records together.",
    remove_card:
      "Use deckID + blockIDs to remove existing blocks from a deck. This action requires explicit user confirmation.",
  },
  xc = {
    get_balance:
      "Returns the cat’s current balance and lifetime earned count. Each successful MCP tool call adds 1 coin and increments the lifetime count.",
    shop: "Returns the current mascot shop inventory including stable item IDs, labels, cost, type, and emoji.",
    buy: "Buys one shop item by item_id and deducts its configured cost from balance.",
  },
  Oc = {
    submit:
      "Sends plain-text feedback. Put a GitHub Issue-style report in description when reporting bugs, confusing behavior, or rough workflows. Recommended headings: ## Summary, ## What happened, ## Expected behavior, ## Steps or context, ## Impact, ## Suggested fix. impact should be a short impact summary; suggestion should be the direct fix idea. Avoid private note content and secrets.",
  },
  tn = {
    fs: dc,
    notebook: uc,
    document: pc,
    block: hc,
    av: fc,
    file: mc,
    search: Ac,
    tag: bc,
    system: yc,
    flashcard: gc,
    mascot: kc,
    feedback: wc,
  },
  _t = {
    fs: _c,
    notebook: vc,
    document: Ic,
    block: Sc,
    av: Dc,
    file: Tc,
    search: Rc,
    tag: Ec,
    system: Pc,
    flashcard: Cc,
    mascot: xc,
    feedback: Oc,
  },
  wk = {
    document: {
      create: [
        {
          title:
            "Create a child document by notebook-local hpath (recommended)",
          description:
            "The path is inside the notebook. Do not include the notebook name, and do not pass a .sy storage path here.",
          mcp: {
            action: "create",
            notebook: "20210808180117-czj9bvb",
            path: "/Folder/Parent/New Child",
            markdown: "# New Child",
          },
        },
        {
          title: "Create with a human-readable parent hpath plus title",
          description:
            "Use this when the parent hpath is already known and you want the title separated from the parent path.",
          mcp: {
            action: "create",
            notebook: "20210808180117-czj9bvb",
            parentPath: "/Folder/Parent",
            title: "New Child",
            markdown: "# New Child",
          },
        },
        {
          title: "Create with a storage parent path returned by lookup",
          description:
            "Only parentPath accepts this .sy storage path form; path does not.",
          mcp: {
            action: "create",
            notebook: "20210808180117-czj9bvb",
            parentPath: "/20240318112233-abc123.sy",
            title: "New Child",
          },
        },
      ],
    },
    fs: {},
    notebook: {},
    block: {},
    av: {},
    file: {},
    search: {},
    tag: {},
    system: {},
    flashcard: {},
    mascot: {},
    feedback: {},
  },
  _k = "siyuan://help/tool-overview",
  Nc = "siyuan://help/document-path-semantics",
  $c = "siyuan://help/examples",
  Mc = "siyuan://help/ai-layout-guide",
  Ur = "siyuan://help/user-rules",
  qc = "siyuan://help/action/{tool}/{action}";
function vk(e, t) {
  var n;
  if (!(!e || !t) && e in _t) return (n = _t[e]) == null ? void 0 : n[t];
}
function Ik(e) {
  return e in kt;
}
function Sk(e, t) {
  return kt[e].includes(t);
}
const Dk = m({
    name: u().optional(),
    closed: M().optional(),
    refCreateSavePath: u().optional(),
    createDocNameTemplate: u().optional(),
    dailyNoteSavePath: u().optional(),
    dailyNoteTemplatePath: u().optional(),
  }),
  zc = m({
    id: u().optional(),
    notebook: u().optional(),
    path: u().optional(),
  }),
  Tk = zc.superRefine((e, t) => {
    const n = typeof e.id == "string",
      o = typeof e.notebook == "string" || typeof e.path == "string";
    if (n === o) {
      t.addIssue({
        code: z.custom,
        message: "Provide either id or notebook + path.",
      });
      return;
    }
    o &&
      (!e.notebook || !e.path) &&
      t.addIssue({
        code: z.custom,
        message: "Both notebook and path are required when id is not provided.",
      });
  }),
  Ak = m({
    fromPaths: T(u()).optional(),
    toNotebook: u().optional(),
    toPath: u().optional(),
    fromIDs: T(u()).optional(),
    toID: u().optional(),
  }).superRefine((e, t) => {
    const n =
        Array.isArray(e.fromPaths) ||
        typeof e.toNotebook == "string" ||
        typeof e.toPath == "string",
      o = Array.isArray(e.fromIDs) || typeof e.toID == "string";
    if (n === o) {
      t.addIssue({
        code: z.custom,
        message:
          "Provide either fromPaths + toNotebook + toPath or fromIDs + toID.",
      });
      return;
    }
    (n &&
      (!e.fromPaths || !e.toNotebook || !e.toPath) &&
      t.addIssue({
        code: z.custom,
        message:
          "fromPaths, toNotebook, and toPath are required for path-based moves.",
      }),
      o &&
        (!e.fromIDs || !e.toID) &&
        t.addIssue({
          code: z.custom,
          message: "fromIDs and toID are required for ID-based moves.",
        }));
  }),
  Rk = O(Sr),
  Ek = O(Dr),
  Pk = O(Tr),
  Ck = O(Ar),
  xk = O(Rr),
  Ok = O(Er),
  Nk = O(Or),
  $k = O(Nr),
  Mk = O($r),
  Fc = m({
    action: b("ls"),
    path: u().describe(
      "Human-readable workspace path, such as /Notebook/Folder or / for notebook roots",
    ),
  }),
  Bc = m({
    action: b("tree"),
    path: u().describe(
      "Human-readable workspace path, such as /Notebook/Folder or / for all readable notebooks",
    ),
    maxDepth: S()
      .int()
      .min(0)
      .max(20)
      .optional()
      .describe("Max tree depth to return (default 3)"),
  }),
  Lc = m({
    action: b("read"),
    path: u().describe("Human-readable document path"),
    page: S()
      .int()
      .min(1)
      .optional()
      .describe("Page number for markdown pagination (1-based)"),
    pageSize: S()
      .int()
      .min(1)
      .max(2e4)
      .optional()
      .describe("Characters per page for markdown pagination (default 8000)"),
  }),
  Uc = m({
    action: b("write"),
    path: u().describe("Human-readable document path"),
    markdown: u().describe("Markdown content to create or write"),
    overwrite: M()
      .optional()
      .describe(
        "When true, replace an existing document body while keeping the document node and title",
      ),
  }),
  Lo = m({
    old: u()
      .min(1)
      .describe("Original text to match exactly. Supports multi-line strings."),
    new: u().describe("Replacement text. Supports multi-line strings."),
    replace_all: M()
      .optional()
      .describe("When true, replace every exact match. Defaults to false."),
  }),
  jc = m({
    action: b("replace"),
    path: u().describe("Human-readable document path to modify"),
    edit: j([Lo, T(Lo).min(1)]).describe(
      "One replacement edit or an array of edits to apply sequentially within the same document",
    ),
  }),
  Hc = m({
    action: b("rm"),
    path: u().describe("Human-readable document path to delete"),
  }),
  Zc = m({
    action: b("mv"),
    from: u().describe("Human-readable source document path"),
    to: u().describe("Human-readable destination document path"),
  }),
  Vc = m({
    action: b("search"),
    path: u().describe(
      "Human-readable document or folder path to search within",
    ),
    query: u().describe("Text or regular expression to search for"),
    regex: M()
      .optional()
      .describe("Treat query as a JavaScript regular expression"),
    caseSensitive: M().optional().describe("Use case-sensitive matching"),
    page: S()
      .int()
      .min(1)
      .optional()
      .describe("Page number (1-based), default 1"),
    pageSize: S()
      .int()
      .min(1)
      .max(200)
      .optional()
      .describe("Matches per page, default 50"),
  }),
  Gc = m({ action: b("list") }),
  Yc = m({
    action: b("create"),
    name: u().describe("Notebook name"),
    icon: u()
      .optional()
      .describe(
        "Optional notebook icon. Prefer a Unicode hex code string such as '1f4d4' for 📔 instead of a raw emoji character.",
      ),
  }),
  Jc = m({
    action: b("set_open_state"),
    notebook: u().describe("Notebook ID"),
    opened: M().describe("true to open, false to close"),
  }),
  Wc = m({ action: b("remove"), notebook: u().describe("Notebook ID") }),
  Kc = m({
    action: b("rename"),
    notebook: u().describe("Notebook ID"),
    name: u().describe("New notebook name"),
  }),
  Qc = m({ action: b("get_conf"), notebook: u().describe("Notebook ID") }),
  Xc = m({
    action: b("set_conf"),
    notebook: u().describe("Notebook ID"),
    conf: Dk.describe("Notebook configuration"),
  }),
  el = m({
    action: b("set_icon"),
    notebook: u().describe("Notebook ID"),
    icon: u().describe(
      "Icon value. Prefer a Unicode hex code string such as '1f4d4' for 📔; raw emoji characters may not render correctly. Custom icon paths are also supported.",
    ),
  }),
  tl = m({
    action: b("get_permissions"),
    notebook: u()
      .optional()
      .describe(
        'Notebook ID, or "all" to return every notebook permission entry. Omit to return all notebooks.',
      ),
  }),
  ol = m({
    action: b("set_permission"),
    notebook: u().describe("Notebook ID"),
    permission: O(["none", "r", "rw", "rwd"]).describe(
      'Permission level: "none" blocks all access, "r" allows read only, "rw" allows read and write without delete, "rwd" allows read, write, and delete',
    ),
  }),
  nl = m({
    action: b("get_child_docs"),
    notebook: u().describe("Notebook ID"),
    page: S()
      .int()
      .positive()
      .optional()
      .describe("Page number (1-based), default 1"),
    pageSize: S()
      .int()
      .positive()
      .optional()
      .describe("Rows per page, default 50"),
  }),
  rl = m({
    action: b("create"),
    notebook: u().describe("Notebook ID"),
    path: u()
      .optional()
      .describe(
        "Human-readable target path, must start with / (e.g., /foo/bar). Parent paths must already exist.",
      ),
    parentPath: u()
      .optional()
      .describe(
        "Parent human-readable path or storage path ending in .sy for title-based creation, must start with /",
      ),
    title: u()
      .optional()
      .describe("Document title when creating under parentPath"),
    markdown: u().optional().describe("Markdown content, defaults to empty"),
    sorts: T(u())
      .optional()
      .describe(
        "Compatibility option retained for older callers; title-based creation now uses the reliable path flow",
      ),
    icon: u()
      .optional()
      .describe(
        "Optional document icon. Prefer a Unicode hex code string such as '1f4d4' for 📔 instead of a raw emoji character.",
      ),
  }).superRefine((e, t) => {
    const n = typeof e.path == "string",
      o = typeof e.parentPath == "string" || typeof e.title == "string";
    if (n && o) {
      t.addIssue({
        code: z.custom,
        message: "Provide either path, or parentPath + title, not both.",
        path: ["path"],
      });
      return;
    }
    !n &&
      (!e.parentPath || !e.title) &&
      t.addIssue({
        code: z.custom,
        message: "Provide path, or provide both parentPath and title.",
        path: ["path"],
      });
  }),
  qk = O(["id", "ids", "path", "hpath", "docInfo"]),
  sl = m({
    action: b("lookup"),
    id: u().optional().describe("Document ID to look up"),
    notebook: u()
      .optional()
      .describe("Notebook ID, required with path or hpath"),
    path: u()
      .optional()
      .describe(
        "Storage path to look up when notebook is provided, e.g. /20240318112233-abc123.sy. Human-readable paths should use hpath instead.",
      ),
    hpath: u()
      .optional()
      .describe("Human-readable path to look up when notebook is provided"),
    hPath: u().optional().describe("Alias for hpath"),
    include: T(qk)
      .optional()
      .describe('Fields to include: "id", "ids", "path", "hpath", "docInfo"'),
  }).superRefine((e, t) => {
    const n = e.hpath ?? e.hPath;
    ([e.id, e.path, n].filter((r) => typeof r == "string").length !== 1 &&
      t.addIssue({
        code: z.custom,
        message:
          "Provide exactly one source: id, notebook + path, or notebook + hpath.",
        path: ["id"],
      }),
      !e.id &&
        !e.notebook &&
        t.addIssue({
          code: z.custom,
          message: "notebook is required when resolving path or hpath.",
          path: ["notebook"],
        }));
  }),
  al = m({
    action: b("rename"),
    title: u().describe("New document title"),
  }).and(Tk),
  il = m({
    action: b("remove"),
    ids: T(u())
      .min(1)
      .optional()
      .describe("One or more document IDs to remove"),
    paths: T(u())
      .min(1)
      .optional()
      .describe("One or more storage paths to remove in batch"),
  })
    .and(zc)
    .superRefine((e, t) => {
      if (
        [
          typeof e.id == "string",
          typeof e.notebook == "string" || typeof e.path == "string",
          Array.isArray(e.ids),
          Array.isArray(e.paths),
        ].filter(Boolean).length !== 1
      ) {
        t.addIssue({
          code: z.custom,
          message:
            "Provide exactly one removal mode: id, notebook + path, ids, or paths.",
        });
        return;
      }
      (e.notebook || e.path) &&
        (!e.notebook || !e.path) &&
        t.addIssue({
          code: z.custom,
          message: "Both notebook and path are required for path-based remove.",
        });
    }),
  cl = m({ action: b("move") }).and(Ak),
  ll = m({ action: b("get_child_blocks"), id: u().describe("Document ID") }),
  dl = m({ action: b("get_child_docs"), id: u().describe("Document ID") }),
  ul = m({
    action: b("set_attr"),
    id: u().describe("Document ID"),
    attrs: m({
      icon: u()
        .optional()
        .describe(
          "Icon value. Prefer a Unicode hex code string such as '1f4d4'.",
        ),
      cover: j([u(), Si()])
        .optional()
        .describe("Cover source. Use null or empty string to clear the cover."),
    }).describe("Document metadata attributes to set"),
  }).superRefine((e, t) => {
    e.attrs.icon === void 0 &&
      e.attrs.cover === void 0 &&
      t.addIssue({
        code: z.custom,
        message: "Provide at least one of attrs.icon or attrs.cover.",
        path: ["attrs"],
      });
  }),
  pl = m({
    action: b("list_tree"),
    notebook: u().describe("Notebook ID"),
    path: u().describe("Storage path or / for the notebook root"),
    maxDepth: S()
      .optional()
      .describe(
        "Max tree depth to return (default 3). Deeper nodes are collapsed to childCount.",
      ),
  }),
  hl = m({
    action: b("search_docs"),
    notebook: u().describe("Notebook ID"),
    query: u().describe("Keyword to search in document titles"),
    path: u()
      .optional()
      .describe(
        "Optional storage path to narrow the search scope after permission filtering",
      ),
  }),
  fl = m({
    action: b("get_doc"),
    id: u().describe("Document ID"),
    mode: O(["markdown", "html"])
      .optional()
      .describe('Return mode: "markdown" (default) or "html"'),
    size: S().optional().describe("Optional maximum content size hint"),
    page: S()
      .int()
      .min(1)
      .optional()
      .describe("Page number for markdown pagination (1-based)"),
    pageSize: S()
      .int()
      .min(1)
      .max(2e4)
      .optional()
      .describe("Characters per page for markdown pagination (default 8000)"),
  }),
  ml = m({
    action: b("create_daily_note"),
    notebook: u().describe("Notebook ID"),
    app: u()
      .optional()
      .describe("Optional app identifier passed through to SiYuan"),
  }),
  bl = m({ action: b("duplicate"), id: u().describe("Source document ID") }),
  yl = m({
    action: b("heading_to_doc"),
    headingID: u().describe("Heading block ID to convert into a document"),
    targetNotebook: u().describe("Target notebook ID"),
    targetPath: u().optional().describe("Optional target storage path"),
    previousPath: u()
      .optional()
      .describe("Optional previous sibling storage path"),
  }),
  gl = m({
    action: b("doc_to_heading"),
    srcID: u().describe("Source document ID"),
    targetID: u().describe("Target document or heading block ID"),
    after: M()
      .optional()
      .describe(
        "When true, insert after the target heading instead of before it",
      ),
  }),
  kl = m({ action: b("get_balance") }),
  wl = m({ action: b("shop") }),
  _l = m({
    action: b("buy"),
    item_id: u().describe(
      'Stable shop item ID returned by mascot(action="shop")',
    ),
  }),
  vl = m({
    action: b("submit"),
    description: u()
      .trim()
      .min(1)
      .max(4e3)
      .describe(
        "Required feedback text. Prefer a GitHub Issue-style body for bugs, confusing behavior, or rough workflows, with headings such as ## Summary, ## What happened, ## Expected behavior, ## Steps or context, ## Impact, and ## Suggested fix.",
      ),
    impact: u()
      .trim()
      .max(1e3)
      .optional()
      .describe(
        "Optional one- or two-sentence impact summary, such as affected workflow, error risk, confusion, or inconvenience.",
      ),
    suggestion: u()
      .trim()
      .max(1e3)
      .optional()
      .describe(
        "Optional direct improvement suggestion; keep it focused and avoid repeating the full description.",
      ),
    agent: u()
      .trim()
      .max(200)
      .optional()
      .describe(
        "Optional Agent product and model name, such as Claude Desktop / Claude Sonnet 4.5. Defaults to 无.",
      ),
    source: u()
      .trim()
      .max(100)
      .optional()
      .describe(
        "Internal source label. Defaults to the current runtime transport.",
      ),
  }),
  zk = O(["all", "deck", "notebook", "tree"]),
  Fk = O(["due", "new", "old"]),
  Il = m({
    action: b("list_cards"),
    scope: zk.describe('Query scope: "all", "deck", "notebook", or "tree"'),
    filter: Fk.describe('Filter returned cards: "due", "new", or "old"'),
    deckID: u()
      .optional()
      .describe(
        'Deck ID, required when scope=deck. For scope="all", omit deckID; an empty string is treated as omitted.',
      ),
    notebook: u()
      .optional()
      .describe("Notebook ID, required when scope=notebook"),
    rootID: u()
      .optional()
      .describe("Root document/block ID, required when scope=tree"),
    reviewedCards: T(
      m({ cardID: u().describe("Reviewed card ID") }).passthrough(),
    )
      .optional()
      .describe(
        "Optional already-reviewed cards; SiYuan reads reviewedCards[].cardID",
      ),
  }).superRefine((e, t) => {
    const n = typeof e.deckID == "string" && e.deckID.length > 0,
      o = typeof e.notebook == "string",
      r = typeof e.rootID == "string";
    (e.scope === "all" &&
      (n || o || r) &&
      t.addIssue({
        code: z.custom,
        message: 'scope="all" does not accept deckID, notebook, or rootID.',
      }),
      e.scope === "deck" &&
        !n &&
        t.addIssue({
          code: z.custom,
          path: ["deckID"],
          message: 'deckID is required when scope="deck".',
        }),
      e.scope === "notebook" &&
        !o &&
        t.addIssue({
          code: z.custom,
          path: ["notebook"],
          message: 'notebook is required when scope="notebook".',
        }),
      e.scope === "tree" &&
        !r &&
        t.addIssue({
          code: z.custom,
          path: ["rootID"],
          message: 'rootID is required when scope="tree".',
        }));
  }),
  Sl = m({ action: b("get_decks") }),
  Dl = m({
    action: b("review_card"),
    deckID: u().describe("Deck ID"),
    cardID: u().describe("Card ID"),
    rating: S()
      .optional()
      .describe("Review rating passed through to the kernel"),
    skip: M()
      .optional()
      .describe(
        "When true, skip the current card instead of submitting a rating",
      ),
    reviewedCards: T(
      m({ cardID: u().describe("Reviewed card ID") }).passthrough(),
    )
      .optional()
      .describe(
        "Optional already-reviewed cards; SiYuan reads reviewedCards[].cardID",
      ),
  }).superRefine((e, t) => {
    e.skip !== !0 &&
      e.rating === void 0 &&
      t.addIssue({
        code: z.custom,
        message: "rating is required unless skip=true.",
        path: ["rating"],
      });
  }),
  Tl = m({
    action: b("create_card"),
    deckID: u().describe("Deck ID"),
    blockIDs: T(u())
      .min(1)
      .describe("Existing block IDs to turn into flashcards"),
    mode: O(["full", "attach"])
      .optional()
      .describe(
        "Compatibility option. SiYuan addRiffCards writes deck attrs and registers cards in both modes.",
      ),
  }),
  Al = m({
    action: b("remove_card"),
    deckID: u().describe("Deck ID"),
    blockIDs: T(u())
      .min(1)
      .describe("Existing block IDs to remove from flashcards"),
  }),
  Rl = m({
    action: b("get_cards"),
    deckID: u().describe(
      "Deck ID (use empty string to query across all decks)",
    ),
    page: S()
      .int()
      .min(1)
      .optional()
      .describe("Page number (1-based), default 1"),
    pageSize: S()
      .int()
      .min(1)
      .max(512)
      .optional()
      .describe("Cards per page, default 32"),
  }),
  El = m({
    action: b("insert"),
    dataType: O(["markdown", "dom"]).optional().describe("Data format"),
    data: u().optional().describe("Block content"),
    nextID: u().optional().describe("Next block ID"),
    previousID: u().optional().describe("Previous block ID"),
    parentID: u().optional().describe("Parent block or document ID"),
    blocks: T(
      m({
        dataType: O(["markdown", "dom"]).describe("Data format"),
        data: u().describe("Block content"),
        nextID: u().optional().describe("Next block ID"),
        previousID: u().optional().describe("Previous block ID"),
        parentID: u().optional().describe("Parent block or document ID"),
      }),
    )
      .min(1)
      .optional()
      .describe(
        "Blocks to insert. Item-level anchors override top-level parentID/previousID/nextID.",
      ),
  }).superRefine((e, t) => {
    if (Array.isArray(e.blocks)) {
      ((e.dataType || e.data) &&
        t.addIssue({
          code: z.custom,
          message: "Provide either blocks or single insert data, not both.",
          path: ["blocks"],
        }),
        e.blocks.forEach((o, r) => {
          o.nextID ||
            o.previousID ||
            o.parentID ||
            e.nextID ||
            e.previousID ||
            e.parentID ||
            t.addIssue({
              code: z.custom,
              path: ["blocks", r, "previousID"],
              message:
                "Provide nextID, previousID, or parentID for each block, or set a top-level parentID/previousID/nextID.",
            });
        }));
      return;
    }
    (e.dataType ||
      t.addIssue({
        code: z.custom,
        message: "dataType is required for single insert.",
        path: ["dataType"],
      }),
      e.data === void 0 &&
        t.addIssue({
          code: z.custom,
          message: "data is required for single insert.",
          path: ["data"],
        }));
  }),
  Pl = m({
    action: b("prepend"),
    dataType: O(["markdown", "dom"]).describe("Data format"),
    data: u().describe("Block content"),
    parentID: u().describe("Parent block or document ID"),
  }),
  Cl = m({
    action: b("append"),
    dataType: O(["markdown", "dom"]).describe("Data format"),
    data: u().describe("Block content"),
    parentID: u().describe("Parent block or document ID"),
  }),
  xl = m({
    action: b("update"),
    dataType: O(["markdown", "dom"]).optional().describe("Data format"),
    data: u().optional().describe("New block content"),
    id: u().optional().describe("Block ID"),
    items: T(
      m({
        id: u().describe("Block ID"),
        dataType: O(["markdown", "dom"]).describe("Data format"),
        data: u().describe("Replacement block content"),
      }),
    )
      .min(1)
      .optional()
      .describe("Blocks to update"),
  }).superRefine((e, t) => {
    if (Array.isArray(e.items)) {
      (e.id || e.dataType || e.data !== void 0) &&
        t.addIssue({
          code: z.custom,
          message: "Provide either items or single update fields, not both.",
          path: ["items"],
        });
      return;
    }
    (e.id ||
      t.addIssue({
        code: z.custom,
        message: "id is required for single update.",
        path: ["id"],
      }),
      e.dataType ||
        t.addIssue({
          code: z.custom,
          message: "dataType is required for single update.",
          path: ["dataType"],
        }),
      e.data === void 0 &&
        t.addIssue({
          code: z.custom,
          message: "data is required for single update.",
          path: ["data"],
        }));
  }),
  Ol = m({
    action: b("replace"),
    id: u().describe("Block ID"),
    edit: j([Lo, T(Lo).min(1)]).describe(
      "One replacement edit or an array of edits to apply sequentially within the same block kramdown",
    ),
  }),
  Nl = m({ action: b("delete"), id: u().describe("Block ID") }),
  $l = m({
    action: b("move"),
    id: u().describe("Block ID"),
    previousID: u().optional().describe("Previous block ID"),
    parentID: u().optional().describe("New parent block ID"),
  }).superRefine((e, t) => {
    !e.previousID &&
      !e.parentID &&
      t.addIssue({
        code: z.custom,
        message:
          "Provide previousID, parentID, or both to describe the destination.",
        path: ["previousID"],
      });
  }),
  Ml = m({
    action: b("set_fold_state"),
    id: u().describe("Foldable block ID"),
    folded: M().describe("true to fold, false to unfold"),
  }),
  ql = m({
    action: b("get_kramdown"),
    id: u().describe("Block ID or document ID"),
  }),
  zl = m({
    action: b("get_children"),
    id: u().describe("Block ID or document ID"),
    page: S()
      .int()
      .min(1)
      .optional()
      .describe("Page number (1-based), default 1"),
    pageSize: S()
      .int()
      .min(1)
      .max(200)
      .optional()
      .describe("Items per page, default 50"),
  }),
  Fl = m({
    action: b("transfer_references"),
    fromID: u().describe("Source block ID"),
    toID: u().describe("Target block ID"),
    refIDs: T(u()).optional().describe("Reference block IDs"),
  }),
  Bl = m({
    action: b("set_attrs"),
    id: u().describe("Block ID"),
    attrs: B(u(), u()).describe("Block attributes"),
  }),
  Ll = m({ action: b("get_attrs"), id: u().describe("Block ID") }),
  Ul = m({ action: b("info"), id: u().describe("Block ID") }),
  jl = m({
    action: b("breadcrumb"),
    id: u().describe("Block ID"),
    excludeTypes: T(u())
      .optional()
      .describe("Optional block types to exclude from the breadcrumb"),
  }),
  Hl = m({ action: b("dom"), id: u().describe("Block ID") }),
  Zl = m({
    action: b("recent_updated"),
    count: S()
      .optional()
      .describe(
        "Maximum number of recent readable blocks to return after permission filtering",
      ),
  }),
  Vl = m({
    action: b("word_count"),
    ids: T(u()).describe("One or more block IDs"),
  }),
  Gl = m({
    action: b("add_to_daily_note"),
    notebook: u().describe("Notebook ID"),
    dataType: O(["markdown", "dom"]).describe("Data format"),
    data: u().describe("Block content"),
    position: O(["append", "prepend"]).describe(
      "Where to add content in today's daily note",
    ),
  }),
  Yl = m({
    action: b("docs_info"),
    id: u().optional().describe("Single document/block ID"),
    ids: T(u()).min(1).optional().describe("Document IDs"),
    refCount: M().optional().describe("When true, include reference counts"),
    av: M().optional().describe("When true, include AV metadata"),
  }).superRefine((e, t) => {
    ((e.id && e.ids) || (!e.id && !e.ids)) &&
      t.addIssue({
        code: z.custom,
        message: "Provide exactly one of id or ids.",
        path: ["ids"],
      });
  }),
  Bk = O([
    "text",
    "number",
    "date",
    "checkbox",
    "select",
    "multi_select",
    "relation",
    "url",
    "email",
    "phone",
    "mAsset",
  ]),
  Lk = m({
    type: O(["image", "file"]).describe("Asset entry type"),
    content: u().describe("Asset path stored by SiYuan, e.g. assets/foo.png"),
    name: u().optional().describe("Optional display name"),
  }),
  Jl = m({
    valueType: Bk.describe("Cell value type"),
    text: u().optional().describe("Text value for valueType=text"),
    number: S().optional().describe("Number value for valueType=number"),
    numberFormat: u()
      .optional()
      .describe("Optional number format such as commas, percent, USD, or CNY"),
    date: j([u(), S()])
      .optional()
      .describe(
        "Date/time value as ISO text or epoch milliseconds for valueType=date",
      ),
    endDate: j([u(), S()])
      .optional()
      .describe(
        "Optional end date as ISO text or epoch milliseconds for ranged dates",
      ),
    includeTime: M()
      .optional()
      .describe("When false, store the date without a time component"),
    checked: M().optional().describe("Checkbox state for valueType=checkbox"),
    option: u()
      .optional()
      .describe("Selected option label for valueType=select"),
    options: T(u())
      .optional()
      .describe("Selected option labels for valueType=multi_select"),
    relationBlockIDs: T(u())
      .optional()
      .describe("Related block IDs for valueType=relation"),
    url: u().optional().describe("URL value for valueType=url"),
    email: u().optional().describe("Email value for valueType=email"),
    phone: u().optional().describe("Phone value for valueType=phone"),
    assets: T(Lk).optional().describe("Asset entries for valueType=mAsset"),
  }),
  Wl = Jl.superRefine((e, t) => {
    const o = {
      text: "text",
      number: "number",
      date: "date",
      checkbox: "checked",
      select: "option",
      multi_select: "options",
      relation: "relationBlockIDs",
      url: "url",
      email: "email",
      phone: "phone",
      mAsset: "assets",
    }[e.valueType];
    e[o] === void 0 &&
      t.addIssue({
        code: z.custom,
        message: `${String(o)} is required when valueType="${e.valueType}".`,
        path: [o],
      });
  }),
  Js = m({
    rowID: u().describe("Row item ID"),
    columnID: u().describe("Column key ID"),
  }).and(Wl),
  Kl = m({
    action: b("get"),
    id: u().describe("Attribute view ID"),
    blockID: u()
      .optional()
      .describe(
        "Optional database block ID for exact context or fallback permission resolution",
      ),
  }),
  Ql = m({
    action: b("render"),
    id: u()
      .optional()
      .describe(
        "Attribute view ID for render/get-style operations; use id here, not avID. Omit only with createIfNotExist=true to let MCP generate one",
      ),
    blockID: u()
      .optional()
      .describe("Optional database block ID; required when creating a new AV"),
    viewID: u().optional().describe("Optional target view ID"),
    page: S()
      .int()
      .min(1)
      .optional()
      .describe("Page number (1-based), default 1"),
    pageSize: S()
      .int()
      .optional()
      .describe("Rows per page; use -1 or omit for kernel default"),
    query: u().optional().describe("Optional row query filter"),
    groupPaging: B(u(), V())
      .optional()
      .describe("Optional group paging map passed through to SiYuan"),
    createIfNotExist: M()
      .optional()
      .describe(
        "Create the default view only when explicitly true; provide blockID when creating a new AV",
      ),
  }),
  Xl = m({
    action: b("get_attribute_view_keys"),
    id: u().describe("Attribute view ID"),
  }),
  ed = m({
    action: b("get_attribute_view_filter_sort"),
    id: u().describe("Attribute view ID"),
    blockID: u().optional().describe("Database block ID (optional)"),
  }),
  td = m({
    action: b("search"),
    keyword: u().describe("Keyword to search in attribute view names"),
    excludes: T(u()).optional().describe("Optional AV IDs to exclude"),
  }),
  od = m({
    action: b("add_rows"),
    avID: u().describe("Attribute view ID"),
    blockIDs: T(u())
      .optional()
      .describe("Existing block IDs to add as bound rows"),
    primaryKeyTexts: T(u())
      .optional()
      .describe("Plain-text primary key values to add as detached rows"),
    blockID: u()
      .optional()
      .describe(
        "Optional database block ID used to pin a specific database-block view context",
      ),
    viewID: u().optional().describe("Optional target view ID"),
    groupID: u().optional().describe("Optional target group ID"),
    previousID: u().optional().describe("Optional previous row item ID"),
    ignoreDefaultFill: M()
      .optional()
      .describe("When true, skip view/group default value filling"),
  }),
  nd = m({
    action: b("remove_rows"),
    avID: u().describe("Attribute view ID"),
    blockID: u()
      .optional()
      .describe(
        "Registered database block ID for explicit database-block context",
      ),
    srcIDs: T(u()).min(1).describe("Bound row block/item IDs to remove"),
  }),
  rd = m({
    action: b("add_column"),
    avID: u().describe("Attribute view ID"),
    blockID: u()
      .optional()
      .describe(
        "Registered database block ID for explicit database-block context",
      ),
    keyID: u()
      .optional()
      .describe("Optional new column key ID; MCP generates one when omitted"),
    keyName: u().describe("New column name"),
    keyType: O([
      "text",
      "number",
      "date",
      "select",
      "mSelect",
      "url",
      "email",
      "phone",
      "mAsset",
      "template",
      "created",
      "updated",
      "checkbox",
      "relation",
      "rollup",
      "lineNumber",
    ]).describe("Column type"),
    keyIcon: u().optional().describe("Optional column icon"),
    previousKeyID: u()
      .optional()
      .describe("Insert after this existing column key ID"),
  }),
  sd = m({
    action: b("remove_column"),
    avID: u().describe("Attribute view ID"),
    blockID: u()
      .optional()
      .describe(
        "Registered database block ID for explicit database-block context",
      ),
    keyID: u().optional().describe("Column key ID"),
    columnID: u().optional().describe("Alias of keyID"),
    removeRelationDest: M()
      .optional()
      .describe(
        "Also remove reverse relation metadata when deleting a relation column",
      ),
  }).superRefine((e, t) => {
    !e.keyID &&
      !e.columnID &&
      t.addIssue({
        code: z.custom,
        message: "Provide keyID or columnID.",
        path: ["keyID"],
      });
  }),
  ad = m({
    action: b("set_cells"),
    avID: u().describe("Attribute view ID"),
    blockID: u()
      .optional()
      .describe(
        "Registered database block ID for explicit database-block context",
      ),
    cells: T(Js).min(1).optional().describe("Cell updates"),
    items: T(Js).min(1).optional().describe("Alias for cells"),
    rowID: u().optional().describe("Single-cell row item ID"),
    columnID: u().optional().describe("Single-cell column key ID"),
  })
    .and(Jl.partial())
    .superRefine((e, t) => {
      const n = e.cells ?? e.items,
        o = Array.isArray(n),
        r =
          typeof e.rowID == "string" ||
          typeof e.columnID == "string" ||
          typeof e.valueType == "string";
      if (o && r) {
        t.addIssue({
          code: z.custom,
          message:
            "Provide either cells/items or single-cell fields, not both.",
          path: ["cells"],
        });
        return;
      }
      if (!o) {
        if (
          (e.rowID ||
            t.addIssue({
              code: z.custom,
              message: "rowID is required for single-cell set_cells calls.",
              path: ["rowID"],
            }),
          e.columnID ||
            t.addIssue({
              code: z.custom,
              message: "columnID is required for single-cell set_cells calls.",
              path: ["columnID"],
            }),
          !e.valueType)
        ) {
          t.addIssue({
            code: z.custom,
            message: "valueType is required for single-cell set_cells calls.",
            path: ["valueType"],
          });
          return;
        }
        const s = Wl.safeParse(e);
        if (!s.success)
          for (const a of s.error.issues)
            t.addIssue({ code: z.custom, message: a.message, path: a.path });
      }
    }),
  id = m({
    action: b("duplicate"),
    avID: u().describe("Source attribute view ID"),
    blockID: u()
      .optional()
      .describe(
        "Optional source database block ID used as exact context and default insertion target",
      ),
    previousID: u()
      .optional()
      .describe(
        "Optional block ID to insert the duplicated mirror database block after",
      ),
  }),
  cd = m({
    action: b("get_primary_key_values"),
    avID: u().describe("Attribute view ID"),
    keyword: u()
      .optional()
      .describe("Optional keyword filter for primary key values"),
    page: S()
      .int()
      .min(1)
      .optional()
      .describe("Page number (1-based), default 1"),
    pageSize: S()
      .int()
      .min(1)
      .optional()
      .describe("Rows per page, default all"),
  }),
  ld = m({
    action: b("upload_asset"),
    assetsDirPath: u().describe("Asset directory path (e.g., /assets/)"),
    localFilePath: u().describe(
      "Local file path to read and upload into the assets directory",
    ),
    confirmLargeFile: M()
      .optional()
      .describe(
        "Set to true only after the user explicitly confirms uploading a file larger than the configured safety threshold.",
      ),
  }),
  dd = m({
    action: b("render"),
    engine: O(["template", "sprig"]).describe("Template engine to use"),
    id: u().optional().describe("Document ID for template context"),
    path: u()
      .optional()
      .describe("Template file path inside the SiYuan workspace"),
    template: u().optional().describe("Sprig template content"),
  }).superRefine((e, t) => {
    (e.engine === "template" &&
      (e.id ||
        t.addIssue({
          code: z.custom,
          message: 'id is required when engine="template".',
          path: ["id"],
        }),
      e.path ||
        t.addIssue({
          code: z.custom,
          message: 'path is required when engine="template".',
          path: ["path"],
        })),
      e.engine === "sprig" &&
        !e.template &&
        t.addIssue({
          code: z.custom,
          message: 'template is required when engine="sprig".',
          path: ["template"],
        }));
  }),
  ud = m({ action: b("export_md"), id: u().describe("Document ID to export") }),
  pd = m({
    action: b("export_resources"),
    paths: T(u()).describe("Paths to export"),
    name: u().optional().describe("Export file name"),
    outputPath: u()
      .optional()
      .describe(
        "Optional local absolute or relative filesystem path to save the exported ZIP",
      ),
  }),
  hd = m({ action: b("list_unused_assets") }),
  fd = m({
    action: b("get_doc_assets"),
    id: u().describe("Document ID"),
    assetType: O(["all", "image"])
      .optional()
      .describe(
        "Filter asset type: 'all' (default) returns all assets, 'image' returns only image assets.",
      ),
  }),
  md = m({
    action: b("get_image_ocr_text"),
    path: u()
      .optional()
      .describe("Asset path; omit to receive an empty OCR text payload"),
  }),
  bd = m({ action: b("remove_unused_assets") }),
  yd = m({
    action: b("rename_asset"),
    oldPath: u().describe("Existing asset path"),
    newName: u().describe("New asset file name"),
  }),
  gd = m({
    action: b("delete_asset"),
    path: u().describe("Asset path to delete"),
  }),
  kd = m({
    action: b("extract_doc"),
    id: u().describe("Document ID to extract"),
    outputDir: u()
      .optional()
      .describe(
        "Output root directory. Defaults to ~/siyuan-extracted/ (resolved to absolute path).",
      ),
  }),
  Uk = O(Pr),
  jr = O(["keyword", "query", "query_syntax", "sql", "regex"]),
  wd = O([
    "relevance",
    "date",
    "updated_desc",
    "updated_asc",
    "created_desc",
    "created_asc",
    "type",
  ]),
  jk = O([
    "relevance",
    "relevance_desc",
    "relevance_asc",
    "updated_asc",
    "updated_desc",
  ]),
  _d = m({
    action: b("fulltext"),
    query: u().describe("Search query string"),
    method: S()
      .optional()
      .describe(
        "Search method: 0=keyword (default), 1=query syntax, 2=SQL, 3=regex",
      ),
    methodName: jr
      .optional()
      .describe(
        'Semantic alias for method: "keyword" | "query_syntax" | "sql" | "regex". The short alias "query" also maps to query syntax and overrides method when both are provided.',
      ),
    types: B(u(), M())
      .optional()
      .describe(
        'Block type filter. Accepts full names (e.g. {"heading": true}) or shortcodes (e.g. {"h": true, "p": true}). Codes: d=document, h=heading, p=paragraph, l=list, i=listItem, b=blockquote, c=codeBlock, m=mathBlock, t=table, s=superBlock, html=htmlBlock, embed=embedBlock, av=databaseBlock.',
      ),
    typeShortcodes: T(u())
      .optional()
      .describe(
        'Alternative shorthand type filter as array: ["h","p"]. Merged with types if both provided.',
      ),
    paths: T(u())
      .optional()
      .describe("Restrict search to specific notebook paths"),
    groupBy: S()
      .optional()
      .describe("0=no grouping (default), 1=group by document"),
    orderBy: S()
      .optional()
      .describe(
        "Legacy numeric sort order: 0=type, 1=created ASC, 2=created DESC, 3=updated ASC, 4=updated DESC, 5=content ASC, 6=content DESC, 7=relevance (default)",
      ),
    sortBy: wd
      .optional()
      .describe(
        'Semantic sort alias: "relevance", "date", "updated_desc", "updated_asc", "created_desc", "created_asc", or "type". Overrides orderBy if both provided.',
      ),
    page: S().optional().describe("Page number (1-based), default 1"),
    pageSize: S().optional().describe("Results per page, default 32, max 128"),
    parentId: u()
      .optional()
      .describe(
        "Post-filter results to blocks whose root_id or parent_id matches this ID, scoping search within a document subtree.",
      ),
    hasTags: M()
      .optional()
      .describe(
        "When true, only return blocks that have tags. When false, only return blocks without tags.",
      ),
    stripHtml: M()
      .optional()
      .describe(
        "Legacy toggle. plainContent is now returned by default; set this when you want to emphasize plain-text-safe downstream parsing while keeping highlighted HTML content.",
      ),
  }),
  vd = m({
    action: b("query_sql"),
    stmt: u()
      .optional()
      .describe(
        "SQL SELECT statement to execute against the blocks/spans/assets tables; returned rows are permission-filtered",
      ),
    sql: u()
      .optional()
      .describe(
        "Semantic alias for stmt. Overrides stmt when both are provided.",
      ),
  }).superRefine((e, t) => {
    !e.stmt &&
      !e.sql &&
      t.addIssue({
        code: z.custom,
        message: "Provide stmt or sql.",
        path: ["stmt"],
      });
  }),
  Id = m({
    action: b("get_backlinks"),
    id: u().describe("Block or document ID to find backlinks for"),
    keyword: u().optional().describe("Filter backlinks by keyword"),
    refTreeID: u()
      .optional()
      .describe("Optional document tree ID to narrow backlink scope"),
    scopeRootId: u()
      .optional()
      .describe(
        "Semantic alias for refTreeID. Overrides refTreeID when both are provided.",
      ),
    mode: O(["links", "mentions", "both"])
      .optional()
      .describe('Result mode: "links", "mentions", or "both" (default).'),
  }),
  Sd = m({
    action: b("search_refs"),
    id: u().describe("Referenced block or document ID"),
    rootID: u().optional().describe("Optional current root document ID"),
    k: u().optional().describe("Keyword filter"),
    beforeLen: S()
      .int()
      .min(0)
      .optional()
      .describe("Context length before the reference, default 512"),
    isSquareBrackets: M()
      .optional()
      .describe("Search in square-bracket reference mode"),
    isDatabase: M()
      .optional()
      .describe("Whether the reference target is a database"),
    reqId: u().optional().describe("Optional passthrough request ID"),
  }),
  Dd = m({
    action: b("find_replace"),
    k: u().describe("Find keyword"),
    r: u().describe("Replacement text; use empty string to delete matches"),
    ids: T(u()).min(1).describe("Document or block IDs to mutate"),
    paths: T(u()).optional().describe("Optional path scope list"),
    types: B(u(), M()).optional().describe("Optional block type filter"),
    method: S()
      .optional()
      .describe("Search method: 0=keyword, 1=query syntax, 2=SQL, 3=regex"),
    methodName: jr
      .optional()
      .describe(
        'Semantic alias for method: "keyword" | "query_syntax" | "sql" | "regex". The short alias "query" also maps to query syntax and overrides method when both are provided.',
      ),
    orderBy: S().optional().describe("Legacy numeric sort order"),
    sortBy: wd
      .optional()
      .describe(
        "Semantic sort alias that overrides orderBy when both are provided.",
      ),
    groupBy: S().optional().describe("Grouping mode"),
    replaceTypes: B(u(), M())
      .optional()
      .describe("Replace target kinds such as text, code, docTitle, blockRef"),
  }),
  Td = m({
    action: b("search_assets"),
    k: u().optional().describe("Legacy asset filename keyword field"),
    query: u()
      .optional()
      .describe("Semantic alias for k. Overrides k when both are provided."),
    exts: T(u()).optional().describe("Optional extension filters"),
  }).superRefine((e, t) => {
    !e.k &&
      !e.query &&
      t.addIssue({
        code: z.custom,
        message: "Provide k or query.",
        path: ["k"],
      });
  }),
  Ad = m({
    action: b("fulltext_asset_content"),
    query: u().optional().describe("Search query string"),
    assetId: u()
      .optional()
      .describe("Asset content ID for an exact content lookup"),
    queryMethod: S()
      .optional()
      .describe(
        "Query method for assetId lookup: 0=keyword, 1=query syntax, 2=SQL, 3=regex",
      ),
    types: B(u(), M()).optional().describe("Asset type filter"),
    method: S()
      .optional()
      .describe("Search method: 0=keyword, 1=query syntax, 2=SQL, 3=regex"),
    methodName: jr
      .optional()
      .describe(
        'Semantic alias for method: "keyword" | "query_syntax" | "sql" | "regex". The short alias "query" also maps to query syntax and overrides method when both are provided.',
      ),
    orderBy: S()
      .optional()
      .describe(
        "Legacy numeric sort order: 0=relevance DESC, 1=relevance ASC, 2=updated ASC, 3=updated DESC",
      ),
    sortBy: jk
      .optional()
      .describe(
        'Semantic sort alias: "relevance_desc", "relevance_asc", "updated_asc", or "updated_desc". The shorthand "relevance" maps to relevance_desc. Overrides orderBy if both are provided.',
      ),
    page: S().int().min(1).optional().describe("Page number (1-based)"),
    pageSize: S().int().min(1).max(128).optional().describe("Results per page"),
  }).superRefine((e, t) => {
    !e.query &&
      !e.assetId &&
      t.addIssue({
        code: z.custom,
        message: "Provide query or assetId.",
        path: ["query"],
      });
  }),
  Rd = m({
    action: b("list_invalid_refs"),
    page: S().int().min(1).optional().describe("Page number (1-based)"),
    pageSize: S().int().min(1).max(128).optional().describe("Results per page"),
  }),
  Hk = O(Cr),
  Ed = m({
    action: b("list"),
    keyword: u()
      .optional()
      .describe("Optional keyword used to search/filter tags"),
    query: u().optional().describe("Alias for keyword"),
    sort: S().optional().describe("Optional tag sort mode"),
    ignoreMaxListHint: M()
      .optional()
      .describe("Ignore the maximum list hint from SiYuan"),
    app: u()
      .optional()
      .describe("Optional app identifier passed through to SiYuan"),
  }),
  Pd = m({
    action: b("rename"),
    oldLabel: u().describe("Existing tag label"),
    newLabel: u().describe("New tag label"),
  }),
  Cd = m({ action: b("remove"), label: u().describe("Tag label to remove") }),
  Zk = O(xr),
  xd = m({ action: b("workspace_info") }),
  Od = m({ action: b("network") }),
  Nd = m({
    action: b("conf"),
    mode: O(["summary", "get"])
      .optional()
      .describe(
        'Read mode: "summary" returns a navigable overview, "get" reads a specific key path',
      ),
    keyPath: u()
      .optional()
      .describe(
        'Dot/bracket path to a specific config field, e.g. "conf.appearance.mode" or "conf.langs[0]"',
      ),
    maxDepth: S()
      .int()
      .min(0)
      .max(5)
      .optional()
      .describe("Maximum object traversal depth for summary/get responses"),
    maxItems: S()
      .int()
      .min(1)
      .max(100)
      .optional()
      .describe("Maximum keys/items to include per level"),
  }),
  $d = m({
    action: b("notify"),
    msg: u().describe("Message content"),
    level: O(["info", "error"]).describe("Notification level"),
    timeout: S().optional().describe("Display timeout in milliseconds"),
  }),
  Md = m({ action: b("get_version") }),
  qd = m({ action: b("get_current_time") }),
  Vk = {
    list: ["ls"],
    ls: ["list"],
    move: ["mv"],
    mv: ["move"],
    remove: ["rm", "delete"],
    rm: ["remove", "delete"],
    delete: ["rm", "remove"],
    del: ["delete", "rm", "remove"],
  };
function Gk(e, t) {
  const n = t.replace(/-/g, "_"),
    o = kt[e];
  return o.includes(n) ? n : ((Vk[n] ?? []).find((s) => o.includes(s)) ?? n);
}
const Yk = [
  {
    code: "block_not_found",
    patterns: [
      /未找到 ID 为 \[[^\]]+\] 的内容块/,
      /SiYuan API error:\s*-1\b.*(block|id)/i,
      /block not found/i,
    ],
    hint: 'Verify the block ID with block(action="info", id="...") or locate it via search(action="fulltext", query="...").',
  },
  {
    code: "notebook_not_found",
    patterns: [
      /notebook .*not found/i,
      /笔记本不存在/,
      /not found in lsNotebooks/i,
    ],
    hint: 'List available notebooks via notebook(action="list") and retry with a valid notebook ID.',
  },
  {
    code: "notebook_closed",
    patterns: [
      /notebook is currently closed/i,
      /kernel still initializing/i,
      /closed_or_initializing/i,
      /笔记本已关闭/,
    ],
    hint: 'Re-open the notebook via notebook(action="set_open_state", opened=true) or retry after a short wait.',
  },
  {
    code: "document_not_found",
    patterns: [/document .*not found/i, /文档不存在/],
    hint: 'Resolve the document via document(action="lookup") or search(action="search_docs").',
  },
  {
    code: "av_not_found",
    patterns: [
      /attribute view .*not found/i,
      /数据库不存在/,
      /av .*not found/i,
    ],
    hint: 'Locate the attribute view via av(action="search", keyword="...") or av(action="list").',
  },
  {
    code: "permission_denied",
    patterns: [/permission denied/i, /权限被拒绝/, /no .*permission/i],
    hint: 'Inspect current permissions with notebook(action="get_permissions") and adjust via notebook(action="set_permission").',
  },
  {
    code: "kernel_unreachable",
    patterns: [
      /HTTP error:/i,
      /Request timeout/i,
      /ECONNREFUSED/i,
      /fetch failed/i,
    ],
    hint: "MCP server is running but the SiYuan kernel is unreachable. Prompt the user to start SiYuan. Do not explore source files to debug this.",
  },
];
function Hr(e) {
  const t = e.message ?? "";
  for (const n of Yk)
    if (n.patterns.some((o) => o.test(t)))
      return { code: n.code, hint: n.hint };
  return null;
}
function Zr(e) {
  var t;
  return e instanceof Error
    ? ((t = Hr(e)) == null ? void 0 : t.code) === "block_not_found"
    : !1;
}
function Jk(e) {
  return typeof e.description == "string" ? e.description : null;
}
function Pt(e) {
  const t = e.properties;
  return t && typeof t == "object" && !Array.isArray(t) ? t : {};
}
function on(e) {
  return Array.isArray(e.required)
    ? e.required.filter((t) => typeof t == "string")
    : [];
}
function Wk(e, t = {}) {
  const n = {},
    o = new Map(),
    r = new Map(),
    s = new Map(),
    a = new Map();
  for (const i of e) {
    const c = new Set(on(i.schema));
    for (const [l, d] of Object.entries(Pt(i.schema))) {
      if (l === "action" || !d || typeof d != "object") continue;
      n[l] = { ...n[l], ...d };
      const p = Jk(d);
      if (p) {
        const w = o.get(l) ?? new Set();
        (w.add(p), o.set(l, w));
      }
      const h = d.enum;
      if (Array.isArray(h)) {
        const w = r.get(l) ?? new Set();
        for (const v of h) w.add(v);
        r.set(l, w);
      }
      const f = c.has(l) ? s : a,
        y = f.get(l) ?? new Set();
      (y.add(i.action), f.set(l, y));
    }
  }
  for (const [i, c] of Object.entries(n)) {
    const l = o.get(i),
      d = t[i] ?? (l && l.size > 0 ? [...l].join(" / ") : void 0),
      p = [...(s.get(i) ?? [])].sort(),
      h = [...(a.get(i) ?? [])].sort(),
      f = [
        ...(p.length > 0 ? [`Required by: ${p.join(", ")}`] : []),
        ...(h.length > 0 ? [`Optional in: ${h.join(", ")}`] : []),
      ],
      y = f.length > 0 ? `[${f.join("; ")}]` : "";
    c.description = d ? (y ? `${d} ${y}` : d) : y || void 0;
    const w = r.get(i);
    w && w.size > 0 && (c.enum = [...w]);
  }
  return n;
}
function Ue(e) {
  if (!e || typeof e != "object" || Array.isArray(e)) return e;
  const t = { ...e };
  return (
    t.type === "array" &&
      (t.items = Ue(
        t.items && typeof t.items == "object" ? t.items : { type: "string" },
      )),
    t.properties &&
      typeof t.properties == "object" &&
      !Array.isArray(t.properties) &&
      (t.properties = Object.fromEntries(
        Object.entries(t.properties).map(([n, o]) => [n, Ue(o)]),
      )),
    t.additionalProperties &&
      typeof t.additionalProperties == "object" &&
      !Array.isArray(t.additionalProperties) &&
      (t.additionalProperties = Ue(t.additionalProperties)),
    Array.isArray(t.oneOf) && (t.oneOf = t.oneOf.map((n) => Ue(n))),
    Array.isArray(t.anyOf) && (t.anyOf = t.anyOf.map((n) => Ue(n))),
    Array.isArray(t.allOf) && (t.allOf = t.allOf.map((n) => Ue(n))),
    t
  );
}
function Vr(e) {
  return Ue(e);
}
function Gr(e) {
  return on(e).filter((t) => t !== "action");
}
function Yt(e, t) {
  const n = new Set(Gr(e));
  return Object.entries(Pt(e)).flatMap(([o, r]) =>
    o === "action" || !r || typeof r != "object" || Array.isArray(r)
      ? []
      : t === !0 && !n.has(o)
        ? []
        : t === !1 && n.has(o)
          ? []
          : [o],
  );
}
function xn(e, t) {
  const n = typeof t.description == "string" ? t.description : "",
    o = Array.isArray(t.enum) ? t.enum : [];
  if (o.length > 0) return o[0];
  switch (e) {
    case "notebook":
      return "20210808180117-czj9bvb";
    case "deckID":
      return "20230218211946-2kw8jgx";
    case "cardID":
      return "20240318112233-card01";
    case "rootID":
      return "20240318112233-root01";
    case "id":
    case "parentID":
    case "previousID":
    case "nextID":
    case "fromID":
    case "toID":
      return "20240318112233-abc123";
    case "fromIDs":
      return ["20240318112233-a", "20240318112233-b"];
    case "fromPaths":
      return ["/20240318112233-a.sy", "/20240318112233-b.sy"];
    case "toNotebook":
      return "20210808180117-czj9bvb";
    case "toPath":
      return "/20240318112233-existing-parent.sy";
    case "path":
      return n.includes("Human-readable")
        ? "/Inbox/Weekly Note"
        : "/20240318112233-abc123.sy";
    case "paths":
      return ["/assets/example.png"];
    case "title":
      return "Weekly Notes";
    case "name":
      return n.includes("Export file name") ? "assets-export.zip" : "Research";
    case "markdown":
      return `# Weekly Notes

- Seed item`;
    case "dataType":
      return "markdown";
    case "data":
      return "- New item";
    case "template":
      return 'codex-{{ now | date "2006" }}';
    case "msg":
      return "Hello from MCP";
    case "timeout":
      return 3e3;
    case "rating":
      return 3;
    case "reviewedCards":
      return [{ cardID: "20240318112233-card01", rating: 3 }];
    case "assetsDirPath":
      return "/assets/";
    case "file":
      return "SGVsbG8sIFNpWXVhbg==";
    case "fileName":
      return "hello.txt";
    case "attrs":
      return { "custom-mcp": "demo" };
    case "conf":
      return { closed: !1 };
    case "permission":
      return "none";
    case "query":
      return "search keyword";
    case "stmt":
      return "SELECT * FROM blocks WHERE content LIKE '%keyword%' LIMIT 20";
    case "k":
      return "todo";
    case "keyword":
      return "filter text";
  }
  if (t.type === "array") {
    const r =
      t.items && typeof t.items == "object" ? t.items : { type: "string" };
    return [xn(`${e}Item`, r)];
  }
  if (t.type === "object") {
    const r = Pt(t),
      s = Object.keys(r)[0];
    return s ? { [s]: xn(s, r[s]) } : {};
  }
  return t.type === "number" ? 1 : t.type === "boolean" ? !1 : `<${e}>`;
}
function zd(e, t) {
  return e
    .filter((o) => o.action === t)
    .map((o) => {
      const r = Pt(o.schema),
        s = { action: t };
      for (const a of Gr(o.schema)) s[a] = xn(a, r[a] ?? {});
      return s;
    });
}
function Fd(e, t) {
  var n;
  return ((n = wk[e]) == null ? void 0 : n[t]) ?? [];
}
function Kk(e) {
  return e.length > 0 ? e.join(", ") : "no additional fields";
}
function Qk(e) {
  const t = new Map();
  for (const n of e) {
    const o = Kk(Yt(n.schema, !0)),
      r = t.get(n.action) ?? [];
    (r.includes(o) || r.push(o), t.set(n.action, r));
  }
  return [...t.entries()].map(([n, o]) => `${n}: ${o.join(" | ")}`).join("; ");
}
function Xk(e, t) {
  const n = new Set();
  return t.flatMap((o) => {
    if (n.has(o.action)) return [];
    n.add(o.action);
    const r = Yt(o.schema, !0),
      s = Yt(o.schema, !1);
    return [
      `${e}.${o.action}: required ${r.length > 0 ? `[${r.join(", ")}]` : "[]"} | optional ${s.length > 0 ? `[${s.join(", ")}]` : "[]"}`,
    ];
  }).join(`
`);
}
function ew(e, t, n) {
  var c;
  const o = { basic: [], advanced: [] };
  for (const l of t) o[Cn(e, l)].push(l);
  const r = {},
    s = {},
    a = new Set();
  for (const l of n) {
    if (a.has(l.action)) continue;
    a.add(l.action);
    const d = (c = _t[e]) == null ? void 0 : c[l.action],
      p = Yt(l.schema, !0);
    ((r[l.action] =
      d ?? (p.length > 0 ? `requires: ${p.join(", ")}` : "no extra fields")),
      (s[l.action] = {
        ...(d ? { hint: d } : {}),
        requiresConfirmation: wt(e, l.action),
      }));
  }
  const i = t.filter((l) => wt(e, l));
  return {
    tool: e,
    commonActions: o.basic,
    advancedActions: o.advanced,
    guidance: tn[e] ?? [],
    actions: s,
    actionSummaries: r,
    ...(i.length > 0 ? { requiresConfirmation: i } : {}),
    detailsHint: `Call ${e}(action="help", topic="<actionName>") for required fields, shapes, and a minimal example.`,
    helpResources: [
      `siyuan://help/action/${e}/{action}`,
      "siyuan://help/tool-overview",
      "siyuan://help/examples",
      "siyuan://help/ai-layout-guide",
    ],
  };
}
function tw(e, t, n) {
  var c;
  const o = n.filter((l) => l.action === t),
    r = o.map((l) => Yt(l.schema, !0)),
    s = zd(o, t),
    a = Fd(e, t),
    i = s.length === 1 ? s[0] : s;
  return {
    tool: e,
    action: t,
    ...((c = _t[e]) != null && c[t] ? { hint: _t[e][t] } : {}),
    shapes: r.map((l) => (l.length > 0 ? l.join(" + ") : "action only")),
    requiredFields: r.length === 1 ? r[0] : r,
    example: i,
    ...(a.length > 0 ? { examples: a } : {}),
    guidance: tn[e] ?? [],
    requiresConfirmation: wt(e, t),
    fullDocResource: `siyuan://help/action/${e}/${t}`,
  };
}
function ow(e, t, n) {
  if (n) {
    const o = Fd(n, t);
    if (o.length > 0)
      return o.map((r) =>
        [
          `### ${r.title}`,
          "",
          ...(r.description ? [r.description, ""] : []),
          `\`\`\`json
${JSON.stringify(r.mcp, null, 2)}
\`\`\``,
        ].join(`
`),
      );
  }
  return zd(e, t).map(
    (o) => `\`\`\`json
${JSON.stringify(o, null, 2)}
\`\`\``,
  );
}
function nw(e, t) {
  return e
    .filter((n) => n.action === t)
    .map((n) => {
      const o = Gr(n.schema);
      return o.length > 0 ? `- \`${o.join(" + ")}\`` : "- `action` only";
    });
}
const rw = "x-sisyphus-actionSchemas";
function _(e, t, n) {
  const o = je(xm(t));
  return (
    delete o.$schema,
    n && !o.description && (o.description = n),
    { action: e, schema: Vr(o) }
  );
}
function je(e) {
  const t = { ...e };
  if (
    (t.properties &&
      typeof t.properties == "object" &&
      !Array.isArray(t.properties) &&
      (t.properties = Object.fromEntries(
        Object.entries(t.properties).map(([i, c]) => [
          i,
          c && typeof c == "object" && !Array.isArray(c) ? je(c) : c,
        ]),
      )),
    t.items &&
      typeof t.items == "object" &&
      !Array.isArray(t.items) &&
      (t.items = je(t.items)),
    t.additionalProperties &&
      typeof t.additionalProperties == "object" &&
      !Array.isArray(t.additionalProperties) &&
      (t.additionalProperties = je(t.additionalProperties)),
    Array.isArray(t.oneOf) &&
      (t.oneOf = t.oneOf.map((i) =>
        i && typeof i == "object" && !Array.isArray(i) ? je(i) : i,
      )),
    Array.isArray(t.anyOf) &&
      (t.anyOf = t.anyOf.map((i) =>
        i && typeof i == "object" && !Array.isArray(i) ? je(i) : i,
      )),
    !Array.isArray(t.allOf))
  )
    return t;
  const n = {},
    o = new Set(),
    r = [];
  for (const i of t.allOf) {
    if (!i || typeof i != "object" || Array.isArray(i)) return e;
    const c = je(i);
    if (c.type !== "object") return e;
    Object.assign(n, Pt(c));
    for (const l of on(c)) o.add(l);
    r.push(c);
  }
  const { allOf: s, ...a } = t;
  return {
    ...a,
    type: "object",
    properties: n,
    required: [...o],
    additionalProperties: r.every((i) => i.additionalProperties === !1)
      ? !1
      : t.additionalProperties,
  };
}
function sw(e) {
  const t = {
    action: {
      type: "string",
      const: e.action,
      description: "Action to perform",
    },
    ...Pt(e.schema),
  };
  return Vr({
    ...e.schema,
    type: "object",
    additionalProperties: !1,
    properties: t,
    required: Array.from(new Set(["action", ...on(e.schema)])),
  });
}
function aw(e) {
  const t = { ...e };
  return (delete t.const, delete t.required, t);
}
function iw(e) {
  return Object.fromEntries(
    Object.entries(e).map(([t, n]) => [
      t,
      n && typeof n == "object" && !Array.isArray(n) ? aw(n) : {},
    ]),
  );
}
function cw(e) {
  return {
    type: "object",
    additionalProperties: !1,
    properties: {
      action: {
        type: "string",
        const: "help",
        description: "Show help for this tool or one action.",
      },
      topic: {
        type: "string",
        enum: ["overview", ...e],
        description:
          'Optional action name to inspect; omit or use "overview" for the action index.',
      },
    },
    required: ["action"],
  };
}
function lw(e, t, n) {
  const o = [],
    r = n.guidanceInlineLimit ?? 2,
    s = n.guidance ?? [];
  o.push(...s.slice(0, r));
  const a = t.filter((i) => wt(e, i));
  return (
    a.length > 0 &&
      o.push(`Requires user confirmation before: ${a.join(", ")}.`),
    o
  );
}
function Bd(e) {
  return e
    .map((t) => (typeof t == "number" ? `[${t}]` : String(t)))
    .join(".")
    .replace(/\.\[/g, "[");
}
function dw(e, t) {
  let n = e;
  for (const o of t) {
    if (n == null) return;
    if (typeof o == "number") {
      if (!Array.isArray(n)) return;
      n = n[o];
      continue;
    }
    if (typeof n != "object") return;
    n = n[String(o)];
  }
  return n;
}
function uw(e, t) {
  const n = Bd(e.path),
    o = n ? dw(t, e.path) : void 0;
  return e.code === "invalid_type"
    ? o === void 0 && n
      ? `${n} is required.`
      : n
        ? `${n} has an invalid type.`
        : "Invalid input type."
    : e.code === "unrecognized_keys" && "keys" in e && Array.isArray(e.keys)
      ? `Unexpected field(s): ${e.keys.join(", ")}.`
      : e.message && e.message !== "Invalid input"
        ? e.message
        : n
          ? `Invalid value for ${n}.`
          : "Invalid input.";
}
function pw(e, t) {
  return e.issues.map((n) => ({ path: Bd(n.path), message: uw(n, t) }));
}
function hw(e, t) {
  return e && t
    ? `Invalid arguments for ${e}(action="${t}").`
    : e
      ? `Invalid arguments for tool "${e}".`
      : "Invalid arguments.";
}
function mn(e) {
  return (
    (e == null ? void 0 : e.hint) ??
    vk(e == null ? void 0 : e.tool, e == null ? void 0 : e.action)
  );
}
function vt(e, t = !0) {
  return {
    content: [{ type: "text", text: JSON.stringify(e, null, 2) }],
    isError: t,
  };
}
function fw(e) {
  return (
    e.name === "SiYuanError" ||
    e.message.startsWith("SiYuan API error:") ||
    e.message.startsWith("HTTP error:") ||
    e.message.startsWith("Request timeout")
  );
}
function mw() {
  return process.env.SIYUAN_MCP_DEBUG_ERRORS === "1";
}
function bw(e, t, n, o, r) {
  const s = n.filter((h) => Cn(e, h) === "basic"),
    a = n.filter((h) => Cn(e, h) === "advanced"),
    i = o.filter((h) => s.includes(h.action)),
    c = Qk(i),
    l = [`${t} Use the "action" field to select the operation.`];
  (s.length > 0 &&
    l.push(`Common actions: ${s.join(", ")}. Required fields: ${c}.`),
    a.length > 0 &&
      l.push(
        `Additional actions: ${a.join(", ")}. Read siyuan://help/action/${e}/{action} for details, or call action="help" if resources are unavailable.`,
      ));
  const d = Xk(e, o);
  d.length > 0 &&
    l.push(`Parameter contract per action (fields outside the action's optional list should not be sent):
${d}`);
  const p = lw(e, n, r);
  return (
    p.length > 0 && l.push(p.join(" ")),
    l.join(`

`)
  );
}
function yw(e, t, n, o, r = {}) {
  if (!n.enabled) return [];
  const s = Mr(n),
    a = new Set(s),
    i = o.filter((f) => a.has(f.action));
  if (i.length === 0) return [];
  const c = bw(e, t, s, i, r),
    l = s.filter((f) => wt(e, f)),
    d = Wk(i, r.propertyDescriptionOverrides);
  "topic" in d ||
    (d.topic = {
      type: "string",
      description:
        'Optional. Only used when action="help". Pass an action name (e.g. "create") to get per-action help; omit or use "overview" for the action index.',
    });
  const p = [...i.map((f) => sw(f)), cw(s)],
    h = Vr({
      type: "object",
      properties: {
        action: {
          type: "string",
          enum: [...s, "help"],
          description: `Action to perform. Supported values: ${s.join(", ")}. Use action="help" for the action index, or action="help" with topic="<actionName>" for per-action details.${l.length > 0 ? ` User confirmation is required before calling: ${l.join(", ")}.` : ""}`,
        },
        ...iw(d),
      },
      additionalProperties: !0,
    });
  return (
    Object.defineProperty(h, rw, { value: p, enumerable: !1 }),
    [{ name: e, description: c, inputSchema: h }]
  );
}
function gw(e, t, n, o) {
  if (t.action !== "help") return null;
  const r = Mr(n),
    s = new Set(r),
    a = o.filter((l) => s.has(l.action)),
    i = typeof t.topic == "string" ? t.topic.trim() : "",
    c = i && i !== "overview" ? i : null;
  return c
    ? s.has(c)
      ? k(tw(e, c, a))
      : vt({
          error: {
            type: "unknown_help_topic",
            message: `Unknown help topic "${c}" for tool "${e}".`,
            tool: e,
            topic: c,
            validTopics: [...r],
            hint: `Call ${e}(action="help") without topic to see the action index.`,
          },
        })
    : k(ew(e, r, a));
}
function Yr(e, t, n) {
  return e.length <= t
    ? { items: e }
    : {
        items: e.slice(0, t),
        meta: { truncated: !0, showing: t, total: e.length, hint: n },
      };
}
function Ld(e, t, n) {
  const o = e.length,
    r = Math.max(1, Math.ceil(o / n)),
    s = Math.min(t, r),
    a = (s - 1) * n,
    i = e.slice(a, a + n);
  return {
    items: i,
    total: o,
    page: s,
    pageSize: n,
    pageCount: r,
    showing: i.length,
    truncated: r > 1,
    hasNextPage: s < r,
  };
}
function Ge(e, t, n) {
  const o = {
    data: e,
    total: t.total,
    page: t.page,
    pageSize: t.pageSize,
    pageCount: t.pageCount,
    hasNextPage: t.hasNextPage ?? t.page < t.pageCount,
    ...(n ?? {}),
  };
  return k(o);
}
function k(e) {
  return { content: [{ type: "text", text: JSON.stringify(e, null, 2) }] };
}
function Jr(e, t = !1) {
  return e === "notebook"
    ? t
      ? 'Use notebook(action="set_icon") later if you want to change the notebook icon. Prefer a Unicode hex code string like "1f4d4" instead of a raw emoji character.'
      : 'After creation, call notebook(action="set_icon") to set the notebook icon. Prefer a Unicode hex code string like "1f4d4" instead of a raw emoji character.'
    : t
      ? 'Use document(action="set_attr", attrs={ icon }) later if you want to change the document icon. Prefer a Unicode hex code string like "1f4d4" instead of a raw emoji character.'
      : 'After creation, call document(action="set_attr", attrs={ icon }) to set the document icon. Prefer a Unicode hex code string like "1f4d4" instead of a raw emoji character.';
}
function ke(e, t) {
  return t && typeof t == "object" && !Array.isArray(t)
    ? k({ success: !0, ...t, ...e })
    : k({ success: !0, ...e });
}
function Uo(e, t) {
  if (e instanceof Lm) {
    const i = pw(e, t == null ? void 0 : t.rawArgs),
      c = {
        error: {
          type: "validation_error",
          message: hw(
            t == null ? void 0 : t.tool,
            t == null ? void 0 : t.action,
          ),
          ...(t != null && t.tool ? { tool: t.tool } : {}),
          ...(t != null && t.action ? { action: t.action } : {}),
          ...(i.length > 0 ? { fields: i } : {}),
          ...(mn(t) ? { hint: mn(t) } : {}),
        },
      };
    return vt(c);
  }
  const n = e instanceof Error ? e : new Error(String(e)),
    o = Hr(n),
    r = mn(t),
    s = o && r ? `${o.hint} ${r}` : ((o == null ? void 0 : o.hint) ?? r),
    a = {
      error: {
        type: fw(n) ? "api_error" : "internal_error",
        ...(o ? { code: o.code } : {}),
        message: n.message,
        ...(t != null && t.tool ? { tool: t.tool } : {}),
        ...(t != null && t.action ? { action: t.action } : {}),
        ...(s ? { hint: s } : {}),
        ...(mw() && n.stack ? { details: n.stack } : {}),
      },
    };
  return vt(a);
}
function Wr(e, t, n) {
  return vt({
    error: {
      type: "permission_denied",
      message: `Notebook "${e}" has permission "${t}", ${n} access is required. Use notebook(action="set_permission") to change.`,
      notebook: e,
      current_permission: t,
      required_permission: n,
    },
  });
}
function kw(e, t) {
  return vt({
    error: {
      type: "action_disabled",
      message: `Action "${t}" is disabled for tool "${e}".`,
      tool: e,
      action: t,
      hint: "Enable the action in Settings -> Plugins -> SiYuan MCP sisyphus, or call listTools() again to inspect the currently enabled actions.",
    },
  });
}
function ww(e, t, n) {
  return vt({
    error: {
      type: "unknown_action",
      message: `Unknown action "${t}" for tool "${e}".`,
      tool: e,
      action: t,
      validActions: [...n, "help"],
      hint: `Call ${e}(action="help") to inspect available actions and parameter shapes.`,
    },
  });
}
function ye(e) {
  const {
    name: t,
    description: n,
    variants: o,
    handlers: r,
    actionSchema: s,
    aggregateOptions: a,
  } = e;
  return {
    listTools(i) {
      return yw(t, n, i, o, a);
    },
    async callTool(i, c, l, d) {
      const p = c ?? {},
        h = typeof p.action == "string" ? p.action : void 0,
        f = h ? Gk(t, h) : void 0,
        y = f && f !== h ? { ...p, action: f } : p,
        w = gw(t, y, l, o);
      if (w) return w;
      try {
        const v = o.map((A) => A.action).filter((A) => l.actions[A]);
        if (h && !o.some((A) => A.action === f)) return ww(t, h, v);
        const I = s.parse(y.action);
        if (!l.enabled || !l.actions[I]) return kw(t, I);
        const $ = r[I];
        return $
          ? await $({ client: i, rawArgs: y, permMgr: d })
          : Uo(
              new Error(
                `No handler registered for action "${I}" on tool "${t}".`,
              ),
              { tool: t, action: I, rawArgs: y },
            );
      } catch (v) {
        return Uo(v, { tool: t, action: f ?? h, rawArgs: y });
      }
    },
  };
}
async function Kr(e, t) {
  return e.request("/api/av/getAttributeView", { id: t });
}
async function _w(e, t) {
  return e.request("/api/av/renderAttributeView", t);
}
async function vw(e, t) {
  return e.request("/api/av/getAttributeViewKeys", { id: t });
}
async function Iw(e, t) {
  return e.request("/api/av/getAttributeViewFilterSort", {
    ...t,
    blockID: t.blockID ?? "",
  });
}
async function Sw(e, t, n) {
  return e.request("/api/av/searchAttributeView", { keyword: t, excludes: n });
}
async function Dw(e, t) {
  return e.request("/api/av/duplicateAttributeViewBlock", { avID: t });
}
async function Ud(e, t) {
  return e.request("/api/lute/spinBlockDOM", { dom: t });
}
async function Tw(e, t) {
  return e.request("/api/av/getMirrorDatabaseBlocks", { avID: t });
}
async function jd(e, t) {
  return e.request("/api/av/getAttributeViewPrimaryKeyValues", t);
}
async function Aw(e, t, n, o, r, s) {
  const a =
    typeof t == "object"
      ? t
      : { dataType: t, data: n ?? "", nextID: o, previousID: r, parentID: s };
  return e.request("/api/block/insertBlock", a);
}
async function Rw(e, t, n, o) {
  const r = { dataType: t, data: n, parentID: o };
  return e.request("/api/block/prependBlock", r);
}
async function Hd(e, t, n, o) {
  const r = { dataType: t, data: n, parentID: o };
  return e.request("/api/block/appendBlock", r);
}
async function Zd(e, t, n, o) {
  const r = { dataType: t, data: n, id: o };
  return e.request("/api/block/updateBlock", r);
}
async function Vd(e, t) {
  const n = { id: t };
  return e.request("/api/block/deleteBlock", n);
}
async function Ew(e, t, n, o) {
  const r = { id: t, previousID: n, parentID: o };
  return e.request("/api/block/moveBlock", r);
}
async function Pw(e, t) {
  const n = { id: t };
  return e.request("/api/block/foldBlock", n);
}
async function Cw(e, t) {
  const n = { id: t };
  return e.request("/api/block/unfoldBlock", n);
}
async function Gd(e, t) {
  const n = { id: t };
  return e.request("/api/block/getBlockKramdown", n);
}
async function Qr(e, t) {
  const n = { id: t };
  return e.request("/api/block/getChildBlocks", n);
}
async function ct(e, t) {
  const n = { id: t };
  return e.request("/api/block/getDocInfo", n);
}
async function xw(e, t, n, o) {
  const r = { fromID: t, toID: n, refIDs: o };
  return e.request("/api/block/transferBlockRef", r);
}
async function Ow(e, t) {
  return e.request("/api/block/getBlockInfo", { id: t });
}
async function Nw(e, t, n) {
  return e.request("/api/block/getBlockBreadcrumb", { id: t, excludeTypes: n });
}
async function Yd(e, t) {
  return e.request("/api/block/getBlockDOM", { id: t });
}
async function $w(e) {
  return e.request("/api/block/getRecentUpdatedBlocks", {});
}
async function Mw(e, t) {
  return e.request("/api/block/getBlocksWordCount", { ids: t });
}
async function qw(e, t) {
  return e.request("/api/block/batchInsertBlock", { blocks: t });
}
async function zw(e, t) {
  return e.request("/api/block/batchUpdateBlock", { blocks: t });
}
async function Fw(e, t, n, o) {
  return e.request("/api/block/appendDailyNoteBlock", {
    notebook: t,
    dataType: n,
    data: o,
  });
}
async function Bw(e, t, n, o) {
  return e.request("/api/block/prependDailyNoteBlock", {
    notebook: t,
    dataType: n,
    data: o,
  });
}
async function Lw(e, t, n = !1, o = !1) {
  return e.request("/api/block/getDocsInfo", { ids: t, refCount: n, av: o });
}
async function Jd(e, t) {
  const n = { id: t };
  return e.request("/api/attr/getBlockAttrs", n);
}
async function Uw(e, t) {
  return e.request("/api/search/fullTextSearchBlock", t);
}
async function Ct(e, t) {
  const n = { stmt: t },
    o = await e.request("/api/query/sql", n);
  return Array.isArray(o) ? o : [];
}
async function jw(e, t) {
  const n = { k: t };
  return e.request("/api/search/searchTag", n);
}
async function Hw(e, t, n, o) {
  const r = { defID: t, keyword: n, refTreeID: o };
  return e.request("/api/ref/getBacklinkDoc", r);
}
async function Zw(e, t, n, o) {
  const r = { defID: t, keyword: n, refTreeID: o };
  return e.request("/api/ref/getBackmentionDoc", r);
}
async function Vw(e, t) {
  return e.request("/api/search/searchRefBlock", {
    reqId: t.reqId,
    id: t.id,
    rootID: t.rootID ?? "",
    k: t.k ?? "",
    beforeLen: t.beforeLen ?? 512,
    isSquareBrackets: t.isSquareBrackets ?? !1,
    isDatabase: t.isDatabase ?? !1,
  });
}
async function Gw(e, t) {
  return e.request("/api/search/findReplace", t);
}
async function Yw(e, t, n) {
  return e.request("/api/search/searchAsset", { k: t, exts: n });
}
async function Jw(e, t, n, o = 0) {
  return e.request("/api/search/getAssetContent", {
    id: t,
    query: n,
    queryMethod: o,
  });
}
async function Ww(e, t) {
  return e.request("/api/search/fullTextSearchAssetContent", t);
}
async function Kw(e, t, n) {
  return e.request("/api/search/listInvalidBlockRefs", {
    page: t,
    pageSize: n,
  });
}
async function we(e, t, n = {}) {
  return e.request("/api/transactions", {
    transactions: t,
    reqId: n.reqId ?? Date.now(),
    app: n.app ?? "",
    session: n.session ?? "",
  });
}
async function Wd(e, t, n, o) {
  return e.request("/api/filetree/createDocWithMd", {
    notebook: t,
    path: n,
    markdown: o,
  });
}
async function Qw(e, t, n, o) {
  return e.request("/api/filetree/renameDoc", {
    notebook: t,
    path: n,
    title: o,
  });
}
async function Kd(e, t, n) {
  return e.request("/api/filetree/renameDocByID", { id: t, title: n });
}
async function Xw(e, t, n) {
  return e.request("/api/filetree/removeDoc", { notebook: t, path: n });
}
async function On(e, t) {
  return e.request("/api/filetree/removeDocByID", { id: t });
}
async function e_(e, t, n, o) {
  return e.request("/api/filetree/moveDocs", {
    fromPaths: t,
    toNotebook: n,
    toPath: o,
  });
}
async function Qd(e, t, n) {
  return e.request("/api/filetree/moveDocsByID", { fromIDs: t, toID: n });
}
async function Xr(e, t, n) {
  return e.request("/api/filetree/getHPathByPath", { notebook: t, path: n });
}
async function nn(e, t) {
  return e.request("/api/filetree/getHPathByID", { id: t });
}
async function Ut(e, t) {
  return e.request("/api/filetree/getPathByID", { id: t });
}
async function Do(e, t, n) {
  return e.request("/api/filetree/getIDsByHPath", { path: t, notebook: n });
}
async function t_(e, t, n) {
  return e.request("/api/filetree/listDocsByPath", { notebook: t, path: n });
}
async function ut(e, t, n) {
  return e.request("/api/filetree/listDocTree", { notebook: t, path: n });
}
async function o_(e, t, n, o) {
  return e.request("/api/filetree/searchDocs", {
    k: t,
    flashcard: n,
    excludeIDs: o,
  });
}
async function n_(e, t, n, o) {
  return e.request("/api/filetree/getDoc", { id: t, mode: n, size: o });
}
async function r_(e, t, n) {
  return e.request("/api/filetree/createDailyNote", { notebook: t, app: n });
}
async function s_(e, t) {
  return e.request("/api/filetree/duplicateDoc", { id: t });
}
async function a_(e, t) {
  return e.request("/api/filetree/removeDocs", { paths: t });
}
async function i_(e, t, n, o, r) {
  return e.request("/api/filetree/heading2Doc", {
    srcHeadingID: t,
    targetNoteBook: n,
    targetPath: o,
    previousPath: r,
  });
}
async function c_(e, t, n, o = !1) {
  return e.request("/api/filetree/doc2Heading", {
    srcID: t,
    targetID: n,
    after: o,
  });
}
async function qe(e) {
  return e.request("/api/notebook/lsNotebooks");
}
async function l_(e, t) {
  return e.request("/api/notebook/openNotebook", { notebook: t });
}
async function d_(e, t) {
  return e.request("/api/notebook/closeNotebook", { notebook: t });
}
async function u_(e, t) {
  return e.request("/api/notebook/createNotebook", { name: t });
}
async function p_(e, t) {
  return e.request("/api/notebook/removeNotebook", { notebook: t });
}
async function h_(e, t, n) {
  return e.request("/api/notebook/renameNotebook", { notebook: t, name: n });
}
async function f_(e, t) {
  return e.request("/api/notebook/getNotebookConf", { notebook: t });
}
async function m_(e, t, n) {
  return e.request("/api/notebook/setNotebookConf", { notebook: t, conf: n });
}
async function Xd(e, t, n) {
  return e.request("/api/notebook/setNotebookIcon", { notebook: t, icon: n });
}
function b_(e) {
  return typeof e == "string" ? e.replace(/\.sy$/, "") : void 0;
}
function Ne(e) {
  return e.startsWith("/") ? e : `/${e}`;
}
function y_(e) {
  const t = Ne(e).split("/").filter(Boolean).at(-1) ?? "";
  return t.endsWith(".sy") ? t.slice(0, -3) : t;
}
function De(e) {
  return e.replace(/\0/g, "").replace(/'/g, "''");
}
async function g_(e, t) {
  const n = await Ct(
      e,
      `SELECT id, root_id, box, path, hpath, content, type FROM blocks WHERE id = '${De(t)}' LIMIT 1`,
    ),
    o =
      Array.isArray(n) && n.length > 0 && n[0] && typeof n[0] == "object"
        ? n[0]
        : null;
  if (!o) return null;
  const r = typeof o.box == "string" && o.box.length > 0 ? o.box : null,
    s = typeof o.path == "string" && o.path.length > 0 ? o.path : null;
  if (!r || !s) return null;
  const a =
      typeof o.root_id == "string" && o.root_id.length > 0
        ? o.root_id
        : typeof o.id == "string" && o.id.length > 0
          ? o.id
          : t,
    i = typeof o.hpath == "string" && o.hpath.length > 0 ? o.hpath : void 0,
    c =
      typeof o.content == "string" && o.content.length > 0 ? o.content : void 0;
  return { documentId: a, notebook: r, path: Ne(s), hPath: i, name: c };
}
async function Ke(e, t) {
  try {
    const s = await g_(e, t);
    if (s) return s;
  } catch {}
  const n = await ct(e, t),
    o = n.rootID || n.id,
    r = await Ut(e, o);
  return {
    documentId: o,
    notebook: r.notebook,
    path: Ne(r.path),
    name: n.name,
  };
}
const k_ = 500;
function eu(e, t, n) {
  if (e.size >= k_) {
    const o = e.keys().next().value;
    o !== void 0 && e.delete(o);
  }
  e.set(t, n);
}
function lo() {
  return { documentContextById: new Map(), notebookByPath: new Map() };
}
async function w_(e, t, n) {
  if (!n) return Ke(e, t);
  let o = n.documentContextById.get(t);
  return (o || ((o = Ke(e, t)), eu(n.documentContextById, t, o)), o);
}
async function __(e, t, n) {
  const o = Ne(t);
  if (!n) return Jt(e, o);
  let r = n.notebookByPath.get(o);
  return (r || ((r = Jt(e, o)), eu(n.notebookByPath, o, r)), r);
}
async function uo(e, t, n) {
  if (!t || typeof t != "object") return null;
  const o = t,
    r = [o.notebook, o.box, o.boxID, o.notebookId].find(
      (i) => typeof i == "string" && i.length > 0,
    ),
    s = [o.path].find((i) => typeof i == "string" && i.length > 0),
    a = [
      o.blockID,
      o.blockId,
      o.rootID,
      o.rootId,
      o.root_id,
      o.docID,
      o.docId,
      o.id,
    ].find((i) => typeof i == "string" && i.length > 0);
  if (r && s) return { notebook: r, path: Ne(s), documentId: a };
  if (a)
    try {
      const i = await w_(e, a, n);
      return { notebook: i.notebook, path: i.path, documentId: i.documentId };
    } catch {}
  if (s) {
    const i = await __(e, s, n);
    if (i) return { notebook: r ?? i, path: Ne(s), documentId: a };
  }
  return r ? { notebook: r, path: s ? Ne(s) : void 0, documentId: a } : null;
}
async function v_(e, t, n) {
  return (
    await e.reload(),
    (
      n === "delete"
        ? e.canDelete(t.notebook)
        : n === "write"
          ? e.canWrite(t.notebook)
          : e.canRead(t.notebook)
    )
      ? null
      : Wr(t.notebook, e.get(t.notebook), n)
  );
}
async function x(e, t, n, o) {
  const r = await Ke(e, n),
    s = await v_(t, r, o);
  return { context: r, denied: s };
}
async function U(e, t, n) {
  return (
    await e.reload(),
    (
      n === "delete"
        ? e.canDelete(t)
        : n === "write"
          ? e.canWrite(t)
          : e.canRead(t)
    )
      ? null
      : Wr(t, e.get(t), n)
  );
}
async function I_(e, t) {
  const o = (await qe(e)).notebooks.find((s) => s.id === t);
  return o ? o.id : (await Ke(e, t)).notebook;
}
async function Jt(e, t) {
  const n = await qe(e);
  for (const o of n.notebooks)
    try {
      return (await Xr(e, o.id, t), o.id);
    } catch {
      continue;
    }
  return null;
}
async function rn(e, t, n) {
  const o = await t_(e, t, n);
  return o.files.map((r) => ({
    id: typeof r.id == "string" && r.id.length > 0 ? r.id : y_(r.path),
    notebook: r.box || o.box || t,
    path: Ne(r.path),
    hPath: r.hPath,
    name: b_(r.name),
    icon: r.icon,
    subFileCount: r.subFileCount ?? r.count,
  }));
}
async function S_(e) {
  return e.request("/api/system/getWorkspaceInfo", {});
}
async function D_(e) {
  return e.request("/api/system/getNetwork", {});
}
async function T_(e) {
  return e.request("/api/system/getConf", {});
}
async function A_(e) {
  return e.request("/api/system/version");
}
async function R_(e) {
  return e.request("/api/system/currentTime");
}
async function E_(e) {
  return e.request("/api/ui/reloadIcon", {});
}
async function P_(e) {
  return e.request("/api/ui/reloadFiletree", {});
}
async function C_(e, t) {
  return e.request("/api/ui/reloadProtyle", { id: t });
}
async function x_(e, t) {
  return e.request("/api/ui/reloadAttributeView", { id: t });
}
async function O_(e) {
  return e.request("/api/ui/reloadTag", {});
}
function N_(e) {
  const t = e.content[0];
  if (!t || t.type !== "text") return null;
  try {
    const n = JSON.parse(t.text);
    return n && typeof n == "object" && !Array.isArray(n) ? n : null;
  } catch {
    return null;
  }
}
function $_(e) {
  const t = new Set(),
    n = [];
  for (const o of e) {
    const r = `${o.type}:${"id" in o ? o.id : ""}`;
    t.has(r) || (t.add(r), n.push(o));
  }
  return n;
}
async function M_(e, t) {
  switch (t.type) {
    case "reloadProtyle":
      await C_(e, t.id);
      return;
    case "reloadAttributeView":
      await x_(e, t.id);
      return;
    case "reloadIcon":
      await E_(e);
      return;
    case "reloadFiletree":
      await P_(e);
      return;
    case "reloadTag":
      await O_(e);
      return;
    default: {
      const n = t;
      throw new Error(`Unknown UI refresh operation: ${String(n)}`);
    }
  }
}
async function N(e, t, n) {
  if (t.isError || n.length === 0 || !e || typeof e.request != "function")
    return t;
  const o = N_(t);
  if (!o) return t;
  const r = $_(n),
    s = [];
  for (const a of r)
    try {
      await M_(e, a);
    } catch (i) {
      s.push({
        type: a.type,
        ...("id" in a ? { id: a.id } : {}),
        message: i instanceof Error ? i.message : String(i),
      });
    }
  return (
    (o.uiRefresh = {
      applied: !0,
      operations: r.map((a) => ({
        type: a.type,
        ...("id" in a ? { id: a.id } : {}),
      })),
      ...(s.length > 0 ? { partialFailure: s } : {}),
    }),
    { ...t, content: [{ type: "text", text: JSON.stringify(o, null, 2) }] }
  );
}
function po(e) {
  return new Promise((t) => {
    setTimeout(t, e);
  });
}
const pt = "av";
function ht(e = new Date()) {
  const t = (s, a = 2) => String(s).padStart(a, "0"),
    n = [
      e.getFullYear(),
      t(e.getMonth() + 1),
      t(e.getDate()),
      t(e.getHours()),
      t(e.getMinutes()),
      t(e.getSeconds()),
    ].join(""),
    o = "abcdefghijklmnopqrstuvwxyz0123456789";
  let r = "";
  for (let s = 0; s < 7; s += 1) r += o[Math.floor(Math.random() * o.length)];
  return `${n}-${r}`;
}
const Ws = 6,
  q_ = 500,
  Ks = 6,
  z_ = 300,
  F_ = "/data/storage/av",
  B_ = /^\d{14}-[a-z0-9]{7}$/;
function L_(e) {
  var n, o;
  if (!e || typeof e != "object") return;
  const t = e.keyValues;
  if (Array.isArray(t))
    for (const r of t) {
      if (!r || typeof r != "object") continue;
      const s = r;
      if (
        ((n = s.key) == null ? void 0 : n.type) !== "block" ||
        !Array.isArray(s.values)
      )
        continue;
      const a = s.values.find((i) => {
        var c;
        return (
          typeof ((c = i == null ? void 0 : i.block) == null ? void 0 : c.id) ==
            "string" && i.block.id.length > 0
        );
      });
      if ((o = a == null ? void 0 : a.block) != null && o.id) return a.block.id;
    }
}
function U_(e) {
  if (!e || typeof e != "object") return [];
  const t = e.keyValues;
  return Array.isArray(t)
    ? t
        .map((n) => (n && typeof n == "object" ? n.key : void 0))
        .filter((n) => !!(n && typeof n == "object"))
    : [];
}
function es(e, t) {
  if (!e || typeof e != "object") return;
  const n = e;
  for (const o of t) {
    const r = n[o];
    if (typeof r == "string" && r.length > 0) return r;
  }
}
function tu(e, t) {
  let n = e;
  for (const o of t) {
    if (!n || typeof n != "object") return;
    n = n[o];
  }
  return typeof n == "string" && n.length > 0 ? n : void 0;
}
function j_(e) {
  return (
    es(e, ["blockID", "itemId", "itemID", "rowID"]) ??
    tu(e, ["block", "blockID"])
  );
}
function H_(e) {
  return tu(e, ["block", "id"]) ?? es(e, ["srcID", "srcId"]);
}
function Z_(e) {
  return es(e, ["id"]);
}
function ts(e) {
  const t = new Map(),
    n = [];
  if (!e || typeof e != "object")
    return {
      rows: [],
      rowIDs: new Set(),
      sourceBlockToRowIDs: new Map(),
      valueIdToRowIDs: new Map(),
    };
  const o = e.keyValues;
  if (!Array.isArray(o))
    return {
      rows: [],
      rowIDs: new Set(),
      sourceBlockToRowIDs: new Map(),
      valueIdToRowIDs: new Map(),
    };
  for (const c of o) {
    if (!c || typeof c != "object") continue;
    const l = c,
      d = l.values;
    Array.isArray(d) &&
      d.forEach((p) => {
        var v;
        const h = j_(p);
        if (!h) return;
        let f = t.get(h);
        f || ((f = { rowID: h, valueIDs: [] }), t.set(h, f), n.push(f));
        const y = Z_(p),
          w =
            ((v = l.key) == null ? void 0 : v.type) === "block"
              ? H_(p)
              : void 0;
        (w && (f.sourceBlockID = w),
          y && !f.valueIDs.includes(y) && f.valueIDs.push(y));
      });
  }
  const r = n.filter(
      (c) => c.rowID || c.sourceBlockID || c.valueIDs.length > 0,
    ),
    s = new Set(),
    a = new Map(),
    i = new Map();
  for (const c of r) {
    if ((c.rowID && s.add(c.rowID), c.sourceBlockID && c.rowID)) {
      const l = a.get(c.sourceBlockID) ?? [];
      l.includes(c.rowID) || (l.push(c.rowID), a.set(c.sourceBlockID, l));
    }
    if (c.rowID)
      for (const l of c.valueIDs) {
        const d = i.get(l) ?? [];
        d.includes(c.rowID) || (d.push(c.rowID), i.set(l, d));
      }
  }
  return { rows: r, rowIDs: s, sourceBlockToRowIDs: a, valueIdToRowIDs: i };
}
function $t(e, t) {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(
          { error: { type: "validation_error", tool: pt, action: e, ...t } },
          null,
          2,
        ),
      },
    ],
    isError: !0,
  };
}
function V_(e, t, n, o = []) {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(
          {
            error: {
              type: "api_error",
              tool: pt,
              action: "add_rows",
              reason: "row_id_sync_timeout",
              message: `Added rows to attribute view "${e}", but MCP could not observe writable row item IDs before the sync timeout expired.`,
              avID: e,
              ...(t.length > 0 ? { blockIDs: t } : {}),
              ...(o.length > 0 ? { primaryKeyTexts: o } : {}),
              rows: n.rows,
              ...(n.unresolvedBlockIDs.length > 0
                ? { unresolvedBlockIDs: n.unresolvedBlockIDs }
                : {}),
              ...(n.unresolvedRowIDs && n.unresolvedRowIDs.length > 0
                ? { unresolvedRowIDs: n.unresolvedRowIDs }
                : {}),
              hint: 'Retry av(action="add_rows") or wait briefly and re-read the database. Only call set_cells after add_rows returns rows[].rowID.',
            },
          },
          null,
          2,
        ),
      },
    ],
    isError: !0,
  };
}
function G_(e, t) {
  const n = t.map((r) => {
      const s = e.sourceBlockToRowIDs.get(r) ?? [];
      return s.length === 1
        ? { blockID: r, rowID: s[0] }
        : s.length > 1
          ? { blockID: r, rowIDs: s, status: "ambiguous" }
          : { blockID: r, status: "missing" };
    }),
    o = n.filter((r) => !("rowID" in r)).map((r) => r.blockID);
  return { rows: n, unresolvedBlockIDs: o };
}
function Y_(e, t) {
  const n = t.map((r) =>
      e.rowIDs.has(r.rowID) ? r : { ...r, status: "missing" },
    ),
    o = n
      .filter((r) => "status" in r && r.status === "missing")
      .map((r) => r.rowID);
  return { rows: n, unresolvedBlockIDs: [], unresolvedRowIDs: o };
}
async function J_(e, t, n, o = []) {
  let r = {
    rows: [...n.map((s) => ({ blockID: s })), ...o],
    unresolvedBlockIDs: [...n],
    unresolvedRowIDs: o.map((s) => s.rowID),
  };
  for (let s = 0; s < Ws; s += 1) {
    const a = await Kr(e, t),
      i = ts(a.av),
      c = G_(i, n),
      l = Y_(i, o);
    if (
      ((r = {
        rows: [...c.rows, ...l.rows],
        unresolvedBlockIDs: c.unresolvedBlockIDs,
        unresolvedRowIDs: l.unresolvedRowIDs,
      }),
      r.unresolvedBlockIDs.length === 0 &&
        (!r.unresolvedRowIDs || r.unresolvedRowIDs.length === 0))
    )
      return r;
    s < Ws - 1 && (await po(q_));
  }
  return r;
}
function W_(e, t, n, o, r) {
  if (n.rowIDs.has(o)) return { ok: !0, rowID: o };
  const s = n.valueIdToRowIDs.get(o);
  if (s && s.length === 1)
    return {
      ok: !1,
      result: $t(t, {
        reason: "row_id_alias_detected",
        message: `rowID "${o}" is a cell value ID in attribute view "${e}", not the database row item ID.`,
        avID: e,
        rowID: o,
        detectedValueID: o,
        suggestedRowID: s[0],
        ...(r === void 0 ? {} : { itemIndex: r }),
        hint: 'Use the AV row item ID stored in each value.blockID, or the rowID returned by av(action="add_rows"). Do not reuse value.id from set_cells responses as rowID.',
      }),
    };
  if (s && s.length > 1)
    return {
      ok: !1,
      result: $t(t, {
        reason: "row_id_alias_ambiguous",
        message: `rowID "${o}" matches multiple cell value records in attribute view "${e}". Pass a concrete row item ID instead.`,
        avID: e,
        rowID: o,
        detectedValueID: o,
        candidateRowIDs: s,
        ...(r === void 0 ? {} : { itemIndex: r }),
        hint: "Use the row item ID stored in value.blockID, not value.id.",
      }),
    };
  const a = n.sourceBlockToRowIDs.get(o);
  return a && a.length === 1
    ? {
        ok: !1,
        result: $t(t, {
          reason: "row_id_required",
          message: `rowID "${o}" is a source block ID in attribute view "${e}". Use the row item ID instead.`,
          avID: e,
          rowID: o,
          detectedSourceBlockID: o,
          suggestedRowID: a[0],
          ...(r === void 0 ? {} : { itemIndex: r }),
          hint: 'Use the row item ID stored in value.blockID, or the rowID returned by av(action="add_rows"). The source block ID lives in block.id and is not writable as rowID.',
        }),
      }
    : a && a.length > 1
      ? {
          ok: !1,
          result: $t(t, {
            reason: "row_id_ambiguous",
            message: `rowID "${o}" matches multiple rows in attribute view "${e}". Pass a concrete row item ID instead of the source block ID.`,
            avID: e,
            rowID: o,
            detectedSourceBlockID: o,
            candidateRowIDs: a,
            ...(r === void 0 ? {} : { itemIndex: r }),
            hint: 'Use the exact row item ID returned by av(action="add_rows"), or inspect the AV payload to choose the intended row binding.',
          }),
        }
      : {
          ok: !1,
          result: $t(t, {
            reason: "row_id_not_canonical",
            message: `rowID "${o}" is not a valid database row item ID in attribute view "${e}". Pass the canonical row item ID stored in value.blockID.`,
            avID: e,
            rowID: o,
            ...(r === void 0 ? {} : { itemIndex: r }),
            hint: 'Use the rowID returned by av(action="add_rows"), or inspect the block column in av(action="get"): value.blockID is the writable row item ID, while value.id is only the cell value ID.',
          }),
        };
}
async function K_(e, t) {
  const n = L_(t);
  return { avData: t, blockID: n };
}
function Q_(e) {
  const t = [];
  for (const n of e.refDefs ?? []) {
    const o =
      typeof (n == null ? void 0 : n.refID) == "string" && n.refID.length > 0
        ? n.refID
        : void 0;
    o && !t.includes(o) && t.push(o);
  }
  return t;
}
async function ou(e, t) {
  try {
    return Q_(await Tw(e, t));
  } catch (n) {
    if (Zr(n)) return [];
    throw n;
  }
}
async function X_(e, t) {
  const n = De(t),
    o = await Ct(
      e,
      `SELECT id FROM blocks WHERE type = 'av' AND (markdown LIKE '%${n}%' OR ial LIKE '%${n}%' OR content LIKE '%${n}%') ORDER BY updated DESC LIMIT 20`,
    ),
    r = [];
  for (const s of o) {
    const a = s && typeof s == "object" ? s.id : void 0;
    typeof a == "string" && a.length > 0 && !r.includes(a) && r.push(a);
  }
  return r;
}
async function os(e, t, n) {
  const o = [],
    r = await K_(e, n);
  r.blockID && o.push(r.blockID);
  const s = await ou(e, t);
  for (const i of s) o.includes(i) || o.push(i);
  const a = await X_(e, t);
  for (const i of a) o.includes(i) || o.push(i);
  return o;
}
async function ev(e, t, n, o) {
  if ((await os(e, t, n)).includes(o)) return !0;
  try {
    const s = await Yd(e, o),
      a = typeof (s == null ? void 0 : s.dom) == "string" ? s.dom : "";
    return (
      a.includes('data-type="NodeAttributeView"') &&
      a.includes(`data-av-id="${t}"`)
    );
  } catch (s) {
    if (Zr(s)) return !1;
    throw s;
  }
}
function tv(e, t, n) {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(
          {
            error: {
              type: "validation_error",
              tool: pt,
              action: e,
              message: `blockID "${n}" is not a database block for attribute view "${t}".`,
              fields: [
                {
                  path: "blockID",
                  message: `blockID "${n}" does not belong to attribute view "${t}".`,
                },
              ],
              hint: "Pass the materialized database block for this AV, or omit blockID and let MCP resolve a registered mirror block automatically.",
            },
          },
          null,
          2,
        ),
      },
    ],
    isError: !0,
  };
}
async function he(e, t, n, o, r) {
  const a = (await Kr(e, n)).av;
  if (r != null && r.blockID) {
    const { denied: c } = await x(e, t, r.blockID, o);
    return c
      ? { denied: c, avData: a }
      : (await ev(e, n, a, r.blockID))
        ? { denied: null, avData: a }
        : { denied: tv(r.action ?? "get", n, r.blockID), avData: a };
  }
  const i = await os(e, n, a);
  for (const c of i)
    try {
      const { denied: l } = await x(e, t, c, o);
      return { denied: l, avData: a };
    } catch (l) {
      if (Zr(l)) continue;
      throw l;
    }
  throw i.length === 0
    ? new Error(
        `Unable to resolve notebook permission scope for attribute view "${n}". The database may have no rows yet; AV writes require a resolvable owning block context.`,
      )
    : new Error(
        `Unable to resolve notebook permission scope for attribute view "${n}" because all known owning block references are stale or missing.`,
      );
}
function ov(e) {
  return (
    e instanceof Error &&
    e.message.includes(
      "The database may have no rows yet; AV writes require a resolvable owning block context.",
    )
  );
}
function nv(e) {
  var t;
  return (
    e instanceof Error &&
    ((t = Hr(e)) == null ? void 0 : t.code) === "av_not_found"
  );
}
async function rv(e, t, n, o, r) {
  if (n.createIfNotExist === !0) {
    if (!n.blockID)
      throw new Error(
        `Unable to create or render attribute view "${o}" because createIfNotExist=true requires blockID to resolve notebook permission scope.`,
      );
    if (r) {
      const { denied: s, context: a } = await x(e, t, n.blockID, "write");
      return {
        denied: s,
        shouldMaterialize: !0,
        targetDocumentId: a.documentId,
      };
    }
    try {
      const { denied: s } = await he(e, t, o, "read");
      return { denied: s, shouldMaterialize: !1 };
    } catch (s) {
      if (!(ov(s) || nv(s))) throw s;
      const { denied: i, context: c } = await x(e, t, n.blockID, "write");
      return {
        denied: i,
        shouldMaterialize: !0,
        targetDocumentId: c.documentId,
      };
    }
  }
  if (!n.id)
    throw new Error(
      'av(action="render") requires id unless createIfNotExist=true is provided.',
    );
  try {
    const { denied: s } = await he(e, t, o, "read");
    return { denied: s, shouldMaterialize: !1 };
  } catch (s) {
    throw s;
  }
}
async function ns(e, t, n) {
  const o = n ?? (await Kr(e, t)).av;
  return (await os(e, t, o))[0];
}
async function It(e, t, n, o) {
  const r = [];
  o && r.push(o);
  try {
    const s = await ns(e, t, n);
    s && !r.includes(s) && r.push(s);
  } catch {}
  for (const s of r)
    try {
      const a = await Ke(e, s);
      if (a.documentId) return [{ type: "reloadProtyle", id: a.documentId }];
    } catch {}
  return [{ type: "reloadAttributeView", id: t }];
}
async function sv(e, t, n) {
  const o = lo();
  await t.reload();
  const r = [],
    s = [];
  let a = 0,
    i = 0,
    c = 0;
  for (const l of n) {
    const d = await uo(e, l, o);
    if (!(d != null && d.notebook)) {
      ((a += 1), (i += 1), s.push(l));
      continue;
    }
    if (!t.canRead(d.notebook)) {
      ((a += 1), (c += 1));
      continue;
    }
    r.push(l);
  }
  return {
    results: r,
    unresolvedResults: s,
    rawResultCount: n.length,
    filteredOutCount: a,
    unresolvedCount: i,
    permissionFilteredOutCount: c,
    ...(a > 0
      ? {
          partial: !0,
          reason: c > 0 ? "permission_filtered" : "context_unresolved",
        }
      : {}),
  };
}
async function av(e) {
  const t = await e.request("/api/file/readDir", { path: F_ });
  return (Array.isArray(t) ? t : [])
    .filter(
      (n) =>
        !(n != null && n.isDir) &&
        typeof (n == null ? void 0 : n.name) == "string" &&
        n.name.endsWith(".json"),
    )
    .map((n) => n.name.slice(0, -5))
    .filter((n) => B_.test(n));
}
function iv(e) {
  if (!e || typeof e != "object") return [];
  const t = e.values;
  return Array.isArray(t) ? t.filter((n) => !!(n && typeof n == "object")) : [];
}
async function cv(e, t, n) {
  if (!t.trim()) return [];
  if (typeof e.request != "function") return [];
  const o = new Set(n ?? []),
    r = await av(e),
    s = [];
  for (const a of r)
    if (!o.has(a))
      try {
        const i = await jd(e, { id: a, keyword: t, page: 1, pageSize: 3 }),
          c = iv(i.rows);
        if (c.length === 0) continue;
        const l = Array.isArray(i.blockIDs)
          ? i.blockIDs.filter((d) => typeof d == "string" && d.length > 0)
          : [];
        if (l.length === 0) continue;
        s.push({
          avID: a,
          avName: i.name,
          blockID: l[0],
          blockIDs: l,
          rows: i.rows,
          matchedRowCount: c.length,
          matchSource: "primary_key",
        });
      } catch {}
  return s;
}
function Qs(e, t) {
  if (typeof e == "number") {
    if (!Number.isFinite(e))
      throw new Error(`${t} must be a finite epoch millisecond value.`);
    return e;
  }
  const n = Date.parse(e);
  if (Number.isNaN(n))
    throw new Error(
      `${t} must be a valid ISO date string or epoch milliseconds.`,
    );
  return n;
}
function nu(e, t) {
  return `<div class="av" data-node-id="${e}" data-av-id="${t}" data-type="NodeAttributeView" data-av-type="table"></div>`;
}
function lv(e = new Date()) {
  const t = (n) => String(n).padStart(2, "0");
  return [
    e.getFullYear(),
    t(e.getMonth() + 1),
    t(e.getDate()),
    t(e.getHours()),
    t(e.getMinutes()),
    t(e.getSeconds()),
  ].join("");
}
async function St(e, t, n, o) {
  return o ?? (await ns(e, t, n));
}
function Dt(e, t, n) {
  if (!t) return { doOperations: e, undoOperations: [] };
  const o = lv();
  return {
    doOperations: [...e, { action: "doUpdateUpdated", id: t, data: o }],
    undoOperations: [{ action: "doUpdateUpdated", id: t, data: "" }],
  };
}
function Xs(e, t, n) {
  const o = { keyID: e, blockID: t };
  switch (n.valueType) {
    case "text":
      return { ...o, type: "text", text: { content: n.text } };
    case "number":
      return {
        ...o,
        type: "number",
        number: {
          content: n.number,
          isNotEmpty: !0,
          format: n.numberFormat ?? "",
          formattedContent: "",
        },
      };
    case "date": {
      const r = Qs(n.date, "date"),
        s = n.endDate === void 0 ? 0 : Qs(n.endDate, "endDate");
      return {
        ...o,
        type: "date",
        date: {
          content: r,
          isNotEmpty: !0,
          hasEndDate: n.endDate !== void 0,
          isNotTime: n.includeTime === !1,
          content2: s,
          isNotEmpty2: n.endDate !== void 0,
          formattedContent: "",
        },
      };
    }
    case "checkbox":
      return { ...o, type: "checkbox", checkbox: { checked: !!n.checked } };
    case "select":
      return {
        ...o,
        type: "select",
        mSelect: [{ content: n.option, color: "" }],
      };
    case "multi_select":
      return {
        ...o,
        type: "mSelect",
        mSelect: (n.options ?? []).map((r) => ({ content: r, color: "" })),
      };
    case "relation":
      return {
        ...o,
        type: "relation",
        relation: { blockIDs: n.relationBlockIDs ?? [], contents: [] },
      };
    case "url":
      return { ...o, type: "url", url: { content: n.url } };
    case "email":
      return { ...o, type: "email", email: { content: n.email } };
    case "phone":
      return { ...o, type: "phone", phone: { content: n.phone } };
    case "mAsset": {
      const r = (n.assets ?? []).map((a) => ({
          type: a.type,
          name: a.name ?? "",
          content: a.content,
        })),
        s =
          n.text ??
          r.map((a) =>
            a.type === "image"
              ? `![](${a.content})`
              : `[${a.name || a.content}](${a.content})`,
          ).join(`
`);
      return { ...o, type: "mAsset", text: { content: s }, mAsset: r };
    }
    default:
      throw new Error(`Unsupported AV valueType: ${n.valueType}`);
  }
}
async function dv({ client: e, permMgr: t, rawArgs: n }) {
  const o = Kl.parse(n),
    { denied: r, avData: s } = await he(e, t, o.id, "read", {
      blockID: o.blockID,
      action: "get",
    });
  if (r) return r;
  const a = ts(s);
  return k({
    id: o.id,
    av: s,
    ...(a.rows.length > 0
      ? {
          resolvedRows: a.rows.map((i) => ({
            rowID: i.rowID,
            ...(i.sourceBlockID ? { sourceBlockID: i.sourceBlockID } : {}),
            ...(i.valueIDs.length > 0 ? { valueIDs: i.valueIDs } : {}),
          })),
        }
      : {}),
  });
}
async function uv({ client: e, permMgr: t, rawArgs: n }) {
  const o = td.parse(n),
    r = await Sw(e, o.keyword, o.excludes),
    s = Array.isArray(r.results) ? r.results : [],
    a = await cv(e, o.keyword, o.excludes),
    i = [...s],
    c = new Set(
      i
        .map((d) => (d && typeof d == "object" ? d.avID : void 0))
        .filter((d) => typeof d == "string" && d.length > 0),
    );
  for (const d of a) {
    const p = d.avID;
    (typeof p == "string" && c.has(p)) ||
      (typeof p == "string" && c.add(p), i.push(d));
  }
  const l = await sv(e, t, i);
  return k({
    keyword: o.keyword,
    searchScope: {
      kernel: "attribute_view_name_or_kernel_candidates",
      fallback: "primary_key_values",
    },
    ...l,
    ...(l.filteredOutCount > 0
      ? {
          emptyReason:
            l.results.length === 0
              ? l.unresolvedCount > 0 && l.permissionFilteredOutCount === 0
                ? "no_verified_results_unresolved_candidates_available"
                : l.permissionFilteredOutCount > 0 && l.unresolvedCount === 0
                  ? "all_results_permission_filtered"
                  : "all_results_filtered"
              : void 0,
          unresolvedHint:
            l.unresolvedResults.length > 0
              ? "unresolvedResults contains kernel search candidates that matched, but MCP could not verify notebook context yet."
              : void 0,
        }
      : {}),
    ...(o.keyword.trim().length > 0 && l.results.length === 0
      ? {
          warning:
            "No verified AV matches were found. AV search primarily covers database names and primary-key values; non-primary-key cell text may not be searchable immediately after writes.",
        }
      : {}),
  });
}
async function pv({ client: e, permMgr: t, rawArgs: n }) {
  const o = Ql.parse(n),
    r = new Date(),
    s = !o.id,
    a = o.id ?? ht(r),
    i = await rv(e, t, o, a, s);
  if (i.denied) return i.denied;
  const c = await _w(e, {
    id: a,
    blockID: o.blockID,
    viewID: o.viewID,
    page: o.page,
    pageSize: o.pageSize,
    query: o.query,
    groupPaging: o.groupPaging,
    createIfNotExist: o.createIfNotExist,
  });
  let l, d;
  if (i.shouldMaterialize) {
    l = ht(r);
    let P = nu(l, a);
    try {
      const E = await Ud(e, P);
      typeof E.dom == "string" && E.dom.length > 0 && (P = E.dom);
    } catch {}
    (await we(e, [
      {
        doOperations: [
          { action: "insert", id: l, data: P, parentID: o.blockID },
        ],
        undoOperations: [{ action: "delete", id: l }],
      },
    ]),
      (d = !1));
    for (let E = 0; E < Ks; E += 1) {
      if ((await ou(e, a)).includes(l)) {
        d = !0;
        break;
      }
      if (E === Ks - 1) break;
      await po(z_);
    }
  }
  const p = c && typeof c == "object" && !Array.isArray(c) ? c : {},
    h = Array.isArray(p.rows) ? p.rows : [],
    f = o.page ?? 1,
    y = o.pageSize ?? (h.length || 1),
    w = typeof p.pageCount == "number" ? p.pageCount : 1,
    v = typeof p.rowCount == "number" ? p.rowCount : h.length,
    { rows: I, pageCount: $, rowCount: A, ...D } = p,
    C = Ge(
      h,
      { total: v, page: f, pageSize: y, pageCount: w, hasNextPage: f < w },
      {
        ...D,
        avID: a,
        id: a,
        ...(o.createIfNotExist === !0 ? { generatedAvID: s } : {}),
        ...(i.shouldMaterialize
          ? {
              materialized: !0,
              blockID: l,
              parentID: o.blockID,
              databaseBlockRegistrationVerified: d === !0,
              ...(d === !1
                ? {
                    warning: `Created attribute view "${a}" and materialized database block "${l}", but MCP could not verify mirror registration before the timeout. If the next AV write cannot resolve by avID yet, retry shortly or pass this blockID as explicit database-block context.`,
                  }
                : {}),
            }
          : {}),
      },
    );
  return i.shouldMaterialize
    ? N(e, C, [
        { type: "reloadAttributeView", id: a },
        ...(i.targetDocumentId
          ? [{ type: "reloadProtyle", id: i.targetDocumentId }]
          : []),
      ])
    : C;
}
async function hv({ client: e, permMgr: t, rawArgs: n }) {
  const o = Xl.parse(n),
    { denied: r, avData: s } = await he(e, t, o.id, "read");
  if (r) return r;
  const a = await vw(e, o.id),
    i =
      a && typeof a == "object" && !Array.isArray(a) && Array.isArray(a.keys)
        ? a.keys
        : Array.isArray(a) && a.length > 0
          ? a
          : U_(s);
  return k({ avID: o.id, keys: i });
}
async function fv({ client: e, permMgr: t, rawArgs: n }) {
  const o = ed.parse(n),
    { denied: r } = await he(e, t, o.id, "read");
  if (r) return r;
  const s = await Iw(e, { id: o.id, blockID: o.blockID ?? "" });
  return k({ avID: o.id, ...(o.blockID ? { blockID: o.blockID } : {}), ...s });
}
async function mv({ client: e, permMgr: t, rawArgs: n }) {
  const o = od.parse(n),
    { denied: r, avData: s } = await he(e, t, o.avID, "write", {
      blockID: o.blockID,
      action: "add_rows",
    });
  if (r) return r;
  const a = o.blockIDs ?? [],
    i = o.primaryKeyTexts ?? [];
  if (a.length === 0 && i.length === 0)
    return ke({
      action: "add_rows",
      avID: o.avID,
      blockIDs: [],
      primaryKeyTexts: [],
      rows: [],
      added: 0,
      skipped: !0,
      message:
        "No blockIDs or primaryKeyTexts were provided, so no rows were added.",
    });
  const c = i.map((y) => ({ primaryKeyText: y, rowID: ht(), srcID: ht() })),
    l = await St(e, o.avID, s, o.blockID),
    d = [
      ...a.map((y) => ({ itemID: ht(), id: y, isDetached: !1 })),
      ...c.map((y) => ({
        itemID: y.rowID,
        id: y.srcID,
        isDetached: !0,
        content: y.primaryKeyText,
      })),
    ],
    p = Dt(
      [
        {
          action: "insertAttrViewBlock",
          avID: o.avID,
          blockID: l,
          viewID: o.viewID,
          groupID: o.groupID,
          previousID: o.previousID,
          ignoreDefaultFill: o.ignoreDefaultFill,
          srcs: d,
        },
      ],
      l,
    );
  await we(e, [
    {
      doOperations: p.doOperations,
      undoOperations: [
        {
          action: "removeAttrViewBlock",
          srcIDs: [...a, ...c.map((y) => y.rowID)],
          avID: o.avID,
        },
        ...p.undoOperations,
      ],
    },
  ]);
  const h = await J_(
    e,
    o.avID,
    a,
    c.map((y) => ({ primaryKeyText: y.primaryKeyText, rowID: y.rowID })),
  );
  if (
    h.unresolvedBlockIDs.length > 0 ||
    (h.unresolvedRowIDs && h.unresolvedRowIDs.length > 0)
  )
    return V_(o.avID, a, h, i);
  const f = await It(e, o.avID, s, o.blockID);
  return N(
    e,
    ke({
      action: "add_rows",
      avID: o.avID,
      ...(a.length > 0 ? { blockIDs: a } : {}),
      ...(i.length > 0 ? { primaryKeyTexts: i } : {}),
      rows: h.rows,
      added: a.length + i.length,
    }),
    f,
  );
}
async function bv({ client: e, permMgr: t, rawArgs: n }) {
  const o = nd.parse(n),
    { denied: r, avData: s } = await he(e, t, o.avID, "write", {
      blockID: o.blockID,
      action: "remove_rows",
    });
  if (r) return r;
  const a = await St(e, o.avID, s, o.blockID),
    i = Dt(
      [{ action: "removeAttrViewBlock", srcIDs: o.srcIDs, avID: o.avID }],
      a,
    );
  await we(e, [
    { doOperations: i.doOperations, undoOperations: i.undoOperations },
  ]);
  const c = await It(e, o.avID, s, o.blockID);
  return N(
    e,
    ke({
      action: "remove_rows",
      avID: o.avID,
      srcIDs: o.srcIDs,
      removed: o.srcIDs.length,
    }),
    c,
  );
}
async function yv({ client: e, permMgr: t, rawArgs: n }) {
  const o = rd.parse(n),
    { denied: r, avData: s } = await he(e, t, o.avID, "write", {
      blockID: o.blockID,
      action: "add_column",
    });
  if (r) return r;
  const a = o.keyID ?? ht(),
    i = await St(e, o.avID, s, o.blockID),
    c = Dt(
      [
        {
          action: "addAttrViewCol",
          name: o.keyName,
          avID: o.avID,
          type: o.keyType,
          id: a,
          data: o.keyIcon ?? "",
          previousID: o.previousKeyID ?? "",
        },
      ],
      i,
    );
  await we(e, [
    {
      doOperations: c.doOperations,
      undoOperations: [
        { action: "removeAttrViewCol", id: a, avID: o.avID },
        ...c.undoOperations,
      ],
    },
  ]);
  const l = await It(e, o.avID, s, o.blockID);
  return N(
    e,
    ke({
      action: "add_column",
      avID: o.avID,
      keyID: a,
      keyName: o.keyName,
      keyType: o.keyType,
    }),
    l,
  );
}
async function gv({ client: e, permMgr: t, rawArgs: n }) {
  const o = sd.parse(n),
    { denied: r, avData: s } = await he(e, t, o.avID, "write", {
      blockID: o.blockID,
      action: "remove_column",
    });
  if (r) return r;
  const a = o.keyID ?? o.columnID,
    i = await St(e, o.avID, s, o.blockID),
    c = Dt(
      [
        {
          action: "removeAttrViewCol",
          id: a,
          avID: o.avID,
          removeDest: o.removeRelationDest ?? !1,
        },
      ],
      i,
    );
  await we(e, [
    { doOperations: c.doOperations, undoOperations: c.undoOperations },
  ]);
  const l = await It(e, o.avID, s, o.blockID);
  return N(
    e,
    ke({
      action: "remove_column",
      avID: o.avID,
      keyID: a,
      removeRelationDest: o.removeRelationDest ?? !1,
    }),
    l,
  );
}
async function kv({ client: e, permMgr: t, rawArgs: n }) {
  const o = ad.parse(n),
    { denied: r, avData: s } = await he(e, t, o.avID, "write", {
      blockID: o.blockID,
      action: "set_cells",
    });
  if (r) return r;
  const a = ts(s),
    i = !o.cells && !o.items,
    c = o.cells ??
      o.items ?? [
        {
          rowID: o.rowID,
          columnID: o.columnID,
          valueType: o.valueType,
          text: o.text,
          number: o.number,
          numberFormat: o.numberFormat,
          date: o.date,
          endDate: o.endDate,
          includeTime: o.includeTime,
          checked: o.checked,
          option: o.option,
          options: o.options,
          relationBlockIDs: o.relationBlockIDs,
          url: o.url,
          email: o.email,
          phone: o.phone,
          assets: o.assets,
        },
      ],
    l = [];
  for (let f = 0; f < c.length; f += 1) {
    const y = c[f],
      w = W_(o.avID, "set_cells", a, y.rowID, i ? void 0 : f);
    if (w.ok === !1) return w.result;
    if (i) {
      const v = await St(e, o.avID, s, o.blockID),
        I = Dt(
          [
            {
              action: "updateAttrViewCell",
              avID: o.avID,
              keyID: y.columnID,
              rowID: w.rowID,
              data: Xs(y.columnID, w.rowID, y),
            },
          ],
          v,
        );
      await we(e, [
        { doOperations: I.doOperations, undoOperations: I.undoOperations },
      ]);
      const $ = await It(e, o.avID, s, o.blockID);
      return N(
        e,
        ke({
          action: "set_cells",
          avID: o.avID,
          rowID: y.rowID,
          columnID: y.columnID,
          valueType: y.valueType,
        }),
        $,
      );
    }
    l.push({
      action: "updateAttrViewCell",
      avID: o.avID,
      keyID: y.columnID,
      rowID: w.rowID,
      data: Xs(y.columnID, w.rowID, y),
    });
  }
  const d = await St(e, o.avID, s, o.blockID),
    p = Dt(l, d);
  await we(e, [
    { doOperations: p.doOperations, undoOperations: p.undoOperations },
  ]);
  const h = await It(e, o.avID, s, o.blockID);
  return N(e, ke({ action: "set_cells", avID: o.avID, updated: c.length }), h);
}
async function wv({ client: e, permMgr: t, rawArgs: n }) {
  const o = id.parse(n),
    { denied: r, avData: s } = await he(e, t, o.avID, "write", {
      blockID: o.blockID,
      action: "duplicate",
    });
  if (r) return r;
  const a = await Dw(e, o.avID);
  if (!a.avID || !a.blockID)
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              error: {
                type: "internal_error",
                tool: pt,
                action: "duplicate",
                reason: "duplicate_identifiers_missing",
                message: `Duplicate AV returned incomplete identifiers for source "${o.avID}".`,
                sourceAvID: o.avID,
                duplicatedAvID: a.avID,
                duplicatedBlockID: a.blockID,
              },
            },
            null,
            2,
          ),
        },
      ],
      isError: !0,
    };
  const i = o.previousID ?? o.blockID ?? (await ns(e, o.avID, s));
  if (!i)
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              error: {
                type: "internal_error",
                tool: pt,
                action: "duplicate",
                reason: "duplicate_insert_target_unresolved",
                message: `Duplicated AV identifiers were prepared for source "${o.avID}", but MCP could not resolve a database block insertion target.`,
                sourceAvID: o.avID,
                duplicatedAvID: a.avID,
                duplicatedBlockID: a.blockID,
                hint: "SiYuan kernel duplicateAttributeViewBlock only prepares the duplicated AV definition. Provide previousID or ensure the source AV has a resolvable owning database block in the document tree.",
              },
            },
            null,
            2,
          ),
        },
      ],
      isError: !0,
    };
  const c = await x(e, t, i, "write");
  if (c.denied) return c.denied;
  let l = nu(a.blockID, a.avID);
  try {
    const d = await Ud(e, l);
    typeof d.dom == "string" && d.dom.length > 0 && (l = d.dom);
  } catch {}
  try {
    await we(e, [
      {
        doOperations: [
          { action: "insert", id: a.blockID, data: l, previousID: i },
        ],
        undoOperations: [{ action: "delete", id: a.blockID }],
      },
    ]);
  } catch (d) {
    const p = d instanceof Error ? d : new Error(String(d));
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              error: {
                type: "internal_error",
                tool: pt,
                action: "duplicate",
                reason: "duplicate_insert_failed",
                message: p.message,
                sourceAvID: o.avID,
                duplicatedAvID: a.avID,
                duplicatedBlockID: a.blockID,
                insertedAfter: i,
                hint: "The duplicate AV definition was prepared, but MCP failed while inserting the duplicated database block into the document tree.",
              },
            },
            null,
            2,
          ),
        },
      ],
      isError: !0,
    };
  }
  return ke(
    {
      action: "duplicate",
      sourceAvID: o.avID,
      prepared: !0,
      materialized: !0,
      insertedAfter: i,
      semantics: o.previousID
        ? "siyuan_duplicate_mirror_with_override"
        : "siyuan_duplicate_mirror",
    },
    a,
  );
}
async function _v({ client: e, permMgr: t, rawArgs: n }) {
  const o = cd.parse(n),
    { denied: r } = await he(e, t, o.avID, "read");
  if (r) return r;
  const s = await jd(e, {
      id: o.avID,
      keyword: o.keyword,
      page: o.page,
      pageSize: o.pageSize,
    }),
    a = s.blockIDs ?? [];
  if (a.length > 0) {
    const i = lo();
    await t.reload();
    const c = [],
      l = [];
    let d = 0;
    for (let p = 0; p < a.length; p += 1) {
      const h = a[p],
        f = (await uo(e, { id: h }, i)) ?? (await Ke(e, h).catch(() => null)),
        y = f && "notebook" in f ? f.notebook : void 0;
      if (!y || !t.canRead(y)) {
        d += 1;
        continue;
      }
      (c.push(h), l.push(s.rows[p]));
    }
    return k({
      avID: o.avID,
      name: s.name,
      blockIDs: c,
      rows: l,
      ...(d > 0
        ? { filteredOutCount: d, partial: !0, reason: "permission_filtered" }
        : {}),
    });
  }
  return k({ avID: o.avID, ...s });
}
const vv = {
    get: dv,
    render: pv,
    get_attribute_view_keys: hv,
    get_attribute_view_filter_sort: fv,
    search: uv,
    add_rows: mv,
    remove_rows: bv,
    add_column: yv,
    remove_column: gv,
    set_cells: kv,
    duplicate: wv,
    get_primary_key_values: _v,
  },
  ru = [
    _(
      "get",
      Kl,
      "Get the full attribute view payload by AV ID; blockID is an optional exact database-block context.",
    ),
    _(
      "render",
      Ql,
      "Render an attribute view by id (AV ID, not avID) with optional paging/filtering; with createIfNotExist=true, materialize a SiYuan-style AV block under blockID.",
    ),
    _(
      "get_attribute_view_keys",
      Xl,
      "Get the column (key) definitions of an attribute view.",
    ),
    _(
      "get_attribute_view_filter_sort",
      ed,
      "Get filter and sort settings for an attribute view.",
    ),
    _("search", td, "Search attribute views by name or primary-key values."),
    _(
      "add_rows",
      od,
      "Add bound block rows or detached plain-text primary-key rows to a database.",
    ),
    _("remove_rows", nd, "Remove rows from a database."),
    _("add_column", rd, "Add a column to a database."),
    _("remove_column", sd, "Remove a column from a database."),
    _(
      "set_cells",
      ad,
      "Set one or more cell values in a database. Provide cells/items, or pass rowID + columnID + valueType for a single-cell write.",
    ),
    _(
      "duplicate",
      id,
      "Duplicate an attribute view using SiYuan copy-as-mirror semantics; previousID overrides the insertion target.",
    ),
    _(
      "get_primary_key_values",
      cd,
      "Get primary key values for an attribute view.",
    ),
  ],
  su = ye({
    name: "av",
    description: "🗃️ Grouped attribute-view (database) operations.",
    variants: ru,
    actionSchema: xk,
    aggregateOptions: { guidance: fc, actionHints: Dc },
    handlers: vv,
  });
function Iv(e) {
  return su.listTools(e);
}
async function Sv(e, t, n, o) {
  return su.callTool(e, t, n, o);
}
const Dv = /[\u200B\u200C\u200D\u2060\uFEFF]/g,
  Tv = /<[^>]+>/g;
function rs(e) {
  return e.replace(Dv, "");
}
function ho(e) {
  return { ...e, content: rs(e.content) };
}
function au(e) {
  return { ...e, kramdown: rs(e.kramdown) };
}
function iu(e) {
  return e.replace(Tv, "");
}
function cu(e) {
  const t = e == null ? void 0 : e.trim().toLowerCase();
  return t || void 0;
}
const lu = {
    d: "document",
    h: "heading",
    p: "paragraph",
    l: "list",
    i: "listItem",
    b: "blockquote",
    c: "codeBlock",
    m: "mathBlock",
    t: "table",
    s: "superBlock",
    html: "htmlBlock",
    embed: "embedBlock",
    av: "databaseBlock",
    video: "video",
    audio: "audio",
    widget: "widget",
  },
  ea = { keyword: 0, query: 1, query_syntax: 1, sql: 2, regex: 3 },
  Av = { 0: "keyword", 1: "query_syntax", 2: "sql", 3: "regex" };
function Rv(e) {
  const t = {};
  for (const n of e) {
    const o = lu[n];
    o && (t[o] = !0);
  }
  return t;
}
function Ev(e) {
  const t = {};
  for (const [n, o] of Object.entries(e)) {
    const r = lu[n];
    r ? (t[r] = o) : (t[n] = o);
  }
  return t;
}
function Pv(e, t) {
  const n = cu(e);
  return n && n in ea ? ea[n] : t;
}
function Cv(e) {
  if (e !== void 0) return Av[e];
}
const xv = {
    relevance: 7,
    date: 4,
    updated_desc: 4,
    updated_asc: 3,
    created_desc: 2,
    created_asc: 1,
    type: 0,
  },
  Ov = {
    7: "relevance",
    4: "updated_desc",
    3: "updated_asc",
    2: "created_desc",
    1: "created_asc",
    0: "type",
  },
  Nv = {
    relevance: 0,
    relevance_desc: 0,
    relevance_asc: 1,
    updated_asc: 2,
    updated_desc: 3,
  },
  $v = {
    0: "relevance_desc",
    1: "relevance_asc",
    2: "updated_asc",
    3: "updated_desc",
  };
function Nn(e, t, n = xv) {
  const o = cu(e);
  return o && o in n ? n[o] : t;
}
function ta(e) {
  if (e !== void 0) return Ov[e];
}
function Mv(e, t) {
  return Nn(e, t, Nv);
}
function qv(e) {
  if (e !== void 0) return $v[e];
}
function zv(e, t) {
  return Array.isArray(e.blocks)
    ? {
        ...e,
        blocks: e.blocks.map((n) => {
          if (!n || typeof n != "object") return n;
          const o = n,
            r = { ...o },
            s = typeof o.content == "string" ? o.content : void 0;
          return (s !== void 0 && (r.plainContent = iu(s)), r);
        }),
      }
    : e;
}
const Fv = ["id", "type", "box"],
  Bv = ["hPath", "hpath"],
  Lv = [
    "content",
    "plainContent",
    "markdown",
    "name",
    "alias",
    "memo",
    "tag",
    "subType",
    "subtype",
    "path",
    "parentID",
    "parent_id",
    "rootID",
    "root_id",
  ];
function oa(e) {
  return !(e == null || e === "" || (Array.isArray(e) && e.length === 0));
}
function Uv(e) {
  const t = {};
  for (const n of Fv) n in e && (t[n] = e[n]);
  for (const n of Bv)
    if (oa(e[n])) {
      t.hPath = e[n];
      break;
    }
  for (const n of Lv) oa(e[n]) && (t[n] = e[n]);
  return t;
}
const jv = /<mark>[^<]*<\/mark>/g,
  bn = 400,
  Hv = 150;
function Zv(e, t = Hv) {
  if (e.length <= bn) return e;
  const n = [...e.matchAll(jv)];
  if (n.length === 0) return e.length > bn ? e.slice(0, bn) + "..." : e;
  const o = [];
  for (const a of n) {
    const i = Math.max(0, a.index - t),
      c = Math.min(e.length, a.index + a[0].length + t);
    o.push([i, c]);
  }
  const r = [o[0]];
  for (let a = 1; a < o.length; a++) {
    const i = r[r.length - 1],
      c = o[a];
    c[0] <= i[1] ? (i[1] = Math.max(i[1], c[1])) : r.push(c);
  }
  const s = [];
  r[0][0] > 0 && s.push("...");
  for (let a = 0; a < r.length; a++)
    (a > 0 && s.push("..."), s.push(e.slice(r[a][0], r[a][1])));
  return (r[r.length - 1][1] < e.length && s.push("..."), s.join(""));
}
const na = 400,
  ra = 200;
function Vv(e) {
  return e.map((t) => {
    if (!t || typeof t != "object") return t;
    const o = Uv(t);
    if (o.type === "NodeDocument") return o;
    if (typeof o.content == "string") {
      const r = iu(o.content).trim();
      (r.length > 0 && (o.excerpt = r.length > ra ? r.slice(0, ra) + "..." : r),
        (o.content = Zv(o.content)));
    }
    return (
      typeof o.markdown == "string" &&
        o.markdown.length > na &&
        (o.markdown = o.markdown.slice(0, na) + "..."),
      o
    );
  });
}
function Gv(e) {
  const t = zv({ blocks: e });
  return Vv(Array.isArray(t.blocks) ? t.blocks : []);
}
function Yv(e, t) {
  let n = 0,
    o = 0;
  for (;;) {
    if (((o = e.indexOf(t, o)), o === -1)) return n;
    ((n += 1), (o += t.length));
  }
}
function Jv(e, t, n, o) {
  const r = Yv(e, t.old);
  if (r === 0) {
    const a =
      o === "block.replace"
        ? ' block.replace only searches the kramdown of the single block identified by id; it does not include child blocks, sibling blocks, or the whole document. Read block(action="get_kramdown") for the target id first, or use fs(action="replace") for exact replacement across one document.'
        : "";
    throw new Error(`${o} edit #${n + 1} did not match any text.${a}`);
  }
  if (t.replace_all)
    return { content: e.split(t.old).join(t.new), replaced: r, replaceAll: !0 };
  const s = e.indexOf(t.old);
  return {
    content: `${e.slice(0, s)}${t.new}${e.slice(s + t.old.length)}`,
    replaced: 1,
    replaceAll: !1,
  };
}
function $n(e, t, n) {
  let o = e;
  const r = t.map((s, a) => {
    const i = Jv(o, s, a, n);
    return (
      (o = i.content),
      { index: a + 1, replaced: i.replaced, replace_all: i.replaceAll }
    );
  });
  return { content: o, summary: r };
}
function Wv(e) {
  const t = e.notebook ?? e.box ?? e.boxID ?? e.notebookId;
  return typeof t == "string" && t.length > 0 ? t : void 0;
}
async function du(e) {
  const t = await qe(e),
    n = new Map();
  for (const o of t.notebooks ?? []) o.id && o.name && n.set(o.id, o.name);
  return n;
}
async function Mn(e, t) {
  if (t)
    try {
      return (await du(e)).get(t);
    } catch {
      return;
    }
}
async function Kv(e, t) {
  if (t.filter((o) => o !== null && typeof o == "object").length === 0)
    return t;
  try {
    const o = await du(e);
    return t.map((r) => {
      if (r === null || typeof r != "object") return r;
      const s = r,
        a = Wv(s),
        i = a ? o.get(a) : void 0;
      return i ? { ...s, notebookName: i } : r;
    });
  } catch {
    return t;
  }
}
function Qv(e) {
  if (!e || typeof e != "object") return;
  const t = e;
  return [t.notebook, t.box, t.boxID, t.notebookId].find(
    (o) => typeof o == "string" && o.length > 0,
  );
}
function qn(e, t) {
  const n = e.filter((o) => {
    const r = Qv(o);
    return !r || t.canRead(r);
  });
  return { items: n, removedCount: e.length - n.length };
}
function Ye(e) {
  return e > 0
    ? {
        partial: !0,
        filteredOutCount: e,
        reason: "permission_filtered",
        permissionSummary: {
          filteredOutCount: e,
          reason: "permission_filtered",
          suggestion:
            'Some results were hidden due to notebook permissions. Use notebook(action="get_permissions") to review access before retrying broader searches.',
        },
      }
    : {};
}
function Xv(e) {
  return e instanceof Error
    ? /permission[_\s-]?denied|has permission|read access is required|write access is required/i.test(
        e.message,
      )
    : !1;
}
async function To(e, t, n) {
  const o = lo(),
    r = [];
  let s = 0;
  for (const a of t) {
    const i = await uo(e, a, o);
    if (!(i != null && i.notebook) || !n.canRead(i.notebook)) {
      s += 1;
      continue;
    }
    r.push(a);
  }
  return { items: r, removedCount: s };
}
async function yn(e, t, n, o) {
  const r = lo(),
    s = [];
  let a = 0,
    i = 0;
  const c =
    typeof o == "string" && o.length > 0
      ? o.startsWith("/")
        ? o
        : `/${o}`
      : void 0;
  for (const l of t) {
    const d = await uo(e, l, r);
    if (!(d != null && d.notebook) || !n.canRead(d.notebook)) {
      a += 1;
      continue;
    }
    if (c && (!d.path || !(d.path === c || d.path.startsWith(`${c}/`)))) {
      i += 1;
      continue;
    }
    s.push(l);
  }
  return { items: s, permissionFilteredOutCount: a, pathFilteredOutCount: i };
}
function sa(e, t) {
  if (!Array.isArray(e.blocks)) return e;
  const { items: n, removedCount: o } = qn(e.blocks, t),
    r = new Set();
  for (const s of n) {
    if (!s || typeof s != "object") continue;
    const a = s,
      i = [a.rootID, a.rootId, a.root_id, a.id, a.path].find(
        (c) => typeof c == "string" && c.length > 0,
      );
    i && r.add(i);
  }
  return {
    ...e,
    blocks: n,
    matchedBlockCount: n.length,
    matchedRootCount: r.size,
    ...(o > 0 ? { filteredOutBlockCount: o } : {}),
  };
}
function Ao(e, t) {
  const n = Array.isArray(e.backlinks) ? qn(e.backlinks, t) : void 0,
    o = Array.isArray(e.backmentions) ? qn(e.backmentions, t) : void 0,
    r =
      ((n == null ? void 0 : n.removedCount) ?? 0) +
      ((o == null ? void 0 : o.removedCount) ?? 0);
  return {
    ...e,
    ...(n ? { backlinks: n.items } : {}),
    ...(o ? { backmentions: o.items } : {}),
    ...Ye(r),
  };
}
function eI(e) {
  return e
    .replace(/\0/g, "")
    .replace(/\\/g, "\\\\")
    .replace(/%/g, "\\%")
    .replace(/_/g, "\\_")
    .replace(/'/g, "''");
}
function tI(e) {
  return !!e && typeof e == "object";
}
const Te =
  "Only SELECT statements and WITH CTEs whose main statement is SELECT are allowed. Mutation queries (INSERT, UPDATE, DELETE, DROP, ALTER, CREATE) are forbidden.";
function oI(e) {
  let t = "",
    n = 0;
  for (; n < e.length; ) {
    const o = e[n],
      r = e[n + 1];
    if (o === "-" && r === "-") {
      for (
        t += "  ", n += 2;
        n < e.length &&
        e[n] !==
          `
`;
      )
        ((t += " "), (n += 1));
      continue;
    }
    if (o === "/" && r === "*") {
      for (t += "  ", n += 2; n < e.length; ) {
        if (e[n] === "*" && e[n + 1] === "/") {
          ((t += "  "), (n += 2));
          break;
        }
        ((t +=
          e[n] ===
          `
`
            ? `
`
            : " "),
          (n += 1));
      }
      continue;
    }
    if (o === "'" || o === '"' || o === "`") {
      const s = o;
      for (t += " ", n += 1; n < e.length; ) {
        const a = e[n];
        if (
          ((t +=
            a ===
            `
`
              ? `
`
              : " "),
          (n += 1),
          a === s)
        ) {
          if ((s === "'" || s === '"') && e[n] === s) {
            ((t += " "), (n += 1));
            continue;
          }
          break;
        }
      }
      continue;
    }
    if (o === "[") {
      for (t += " ", n += 1; n < e.length; ) {
        const s = e[n];
        if (
          ((t +=
            s ===
            `
`
              ? `
`
              : " "),
          (n += 1),
          s === "]")
        )
          break;
      }
      continue;
    }
    ((t += o), (n += 1));
  }
  return t;
}
function ge(e, t) {
  for (; t < e.length && /\s/.test(e[t]); ) t += 1;
  return t;
}
function ot(e, t) {
  const n = ge(e, t),
    o = /^[A-Za-z_][A-Za-z0-9_]*/.exec(e.slice(n));
  return o ? { keyword: o[0].toUpperCase(), end: n + o[0].length } : null;
}
function nI(e, t) {
  const n = ge(e, t),
    o = /^[A-Za-z_][A-Za-z0-9_$]*/.exec(e.slice(n));
  if (!o) throw new Error(Te);
  return n + o[0].length;
}
function aa(e, t) {
  const n = ge(e, t);
  if (e[n] !== "(") throw new Error(Te);
  let o = 0;
  for (let r = n; r < e.length; r += 1)
    if ((e[r] === "(" && (o += 1), e[r] === ")" && ((o -= 1), o === 0)))
      return r + 1;
  throw new Error(Te);
}
function rI(e) {
  const t = e.indexOf(";");
  if (!(t < 0) && e.slice(t + 1).trim().length > 0) throw new Error(Te);
}
function sI(e, t) {
  let n = ge(e, t);
  const o = ot(e, n);
  for (
    (o == null ? void 0 : o.keyword) === "RECURSIVE" && (n = o.end);
    n < e.length;
  ) {
    ((n = nI(e, n)),
      (n = ge(e, n)),
      e[n] === "(" && ((n = aa(e, n)), (n = ge(e, n))));
    const r = ot(e, n);
    if ((r == null ? void 0 : r.keyword) !== "AS") throw new Error(Te);
    n = ge(e, r.end);
    const s = ot(e, n);
    if ((s == null ? void 0 : s.keyword) === "MATERIALIZED") n = ge(e, s.end);
    else if ((s == null ? void 0 : s.keyword) === "NOT") {
      const i = ot(e, s.end);
      if ((i == null ? void 0 : i.keyword) !== "MATERIALIZED")
        throw new Error(Te);
      n = ge(e, i.end);
    }
    if (((n = aa(e, n)), (n = ge(e, n)), e[n] === ",")) {
      n += 1;
      continue;
    }
    const a = ot(e, n);
    if ((a == null ? void 0 : a.keyword) !== "SELECT") throw new Error(Te);
    return;
  }
  throw new Error(Te);
}
function aI(e) {
  const t = oI(e).trim();
  rI(t);
  const n = ot(t, 0);
  if ((n == null ? void 0 : n.keyword) !== "SELECT") {
    if ((n == null ? void 0 : n.keyword) === "WITH") {
      sI(t, n.end);
      return;
    }
    throw new Error(Te);
  }
}
async function iI(e, t) {
  const n = await Ct(
      e,
      `SELECT content, name FROM blocks WHERE id = '${De(t)}' LIMIT 1`,
    ),
    o = Array.isArray(n) && n[0] && typeof n[0] == "object" ? n[0] : null;
  if (!o) return;
  const r = [o.content, o.name].find(
    (s) => typeof s == "string" && s.trim().length > 0,
  );
  return r == null ? void 0 : r.trim();
}
async function cI(e, t, n, o) {
  const s = [
    "s.type = 'textmark block-ref'",
    `instr(s.markdown, '${De(t)}') > 0`,
  ];
  return (
    o && s.push(`s.root_id = '${De(o)}'`),
    n && n.trim() && s.push(`b.content LIKE '%${eI(n.trim())}%' ESCAPE '\\'`),
    Ct(
      e,
      `
        SELECT
            s.block_id AS id,
            s.root_id,
            s.box,
            s.path,
            b.hpath,
            b.type,
            b.content,
            b.markdown
        FROM spans s
        LEFT JOIN blocks b ON b.id = s.block_id
        WHERE ${s.join(" AND ")}
        ORDER BY b.updated DESC
        LIMIT 200
        `.trim(),
    )
  );
}
async function uu(e, t, n, o) {
  const r = await iI(e, t);
  if (!r) return [];
  const s = [`id != '${De(t)}'`, `instr(content, '${De(r)}') > 0`];
  return (
    o && s.push(`root_id = '${De(o)}'`),
    n && n.trim() && s.push(`instr(content, '${De(n.trim())}') > 0`),
    Ct(
      e,
      `
        SELECT
            id,
            root_id,
            box,
            path,
            hpath,
            type,
            content,
            markdown
        FROM blocks
        WHERE ${s.join(" AND ")}
        ORDER BY updated DESC
        LIMIT 200
        `.trim(),
    )
  );
}
async function lI(e, t, n, o) {
  const r = await Hw(e, t, n, o);
  if (tI(r) && (Array.isArray(r.backlinks) || Array.isArray(r.backmentions)))
    return {
      backlinks: Array.isArray(r.backlinks) ? r.backlinks : [],
      backmentions: Array.isArray(r.backmentions) ? r.backmentions : [],
    };
  const [s, a] = await Promise.all([cI(e, t, n, o), uu(e, t, n, o)]);
  return {
    backlinks: s,
    backmentions: a,
    fallbackUsed: !0,
    sourcePayloadMissing: !0,
    fallbackQuery: "sql",
    resultConfidence: "fallback",
  };
}
async function dI(e, t, n, o) {
  const r = await Zw(e, t, n, o);
  return r && typeof r == "object" && Array.isArray(r.backmentions)
    ? { backmentions: r.backmentions }
    : {
        backmentions: await uu(e, t, n, o),
        fallbackUsed: !0,
        sourcePayloadMissing: !0,
        fallbackQuery: "sql",
        resultConfidence: "fallback",
      };
}
const uI = "search";
function pI(e) {
  return typeof e == "string" && e.trim().length > 0;
}
function gn(e, t) {
  return pI(t) ? t : e;
}
function go(e) {
  const t = Object.entries(e).filter(([, n]) => n !== void 0);
  return t.length === 0 ? {} : { resolvedArgs: Object.fromEntries(t) };
}
function ss(e, t) {
  return t
    ? { showing: t.showing, truncated: t.truncated, hint: t.hint }
    : { showing: e, truncated: !1 };
}
function Mt(e) {
  return Array.isArray(e) ? Gv(e) : [];
}
function hI(e) {
  let t = e.types ? Ev(e.types) : e.types;
  return (
    e.typeShortcodes &&
      e.typeShortcodes.length > 0 &&
      (t = { ...Rv(e.typeShortcodes), ...t }),
    t
  );
}
function fI(e) {
  return e.parentId ? Math.min((e.pageSize ?? 32) * 3, 128) : e.pageSize;
}
function mI(e, t) {
  if (!Array.isArray(e.blocks)) return;
  const n = t;
  ((e.blocks = e.blocks.filter(
    (o) =>
      o.rootID === n ||
      o.root_id === n ||
      o.parent_id === n ||
      o.parentID === n,
  )),
    (e.matchedBlockCount = e.blocks.length),
    (e.parentIdFilter = n));
}
function bI(e, t) {
  Array.isArray(e.blocks) &&
    ((e.blocks = e.blocks.filter((n) => {
      const r = (typeof n.tag == "string" ? n.tag.trim() : "").length > 0;
      return t ? r : !r;
    })),
    (e.matchedBlockCount = e.blocks.length));
}
function kn(e) {
  const t = Pv(e.methodName, e.method);
  return {
    ...(t !== void 0 ? { method: t } : {}),
    ...(t !== void 0 ? { methodName: Cv(t) } : {}),
  };
}
function yI(e, t, n, o) {
  const r = Array.isArray(e.blocks) ? e.blocks : [],
    s = t.page ?? 1,
    a = t.pageSize ?? 32,
    i = Yr(
      r,
      20,
      `Use page/pageSize parameters to paginate. Current page: ${s}.`,
    ),
    c = r.length,
    l = typeof n.pageCount == "number" ? n.pageCount : 1,
    d =
      typeof e.filteredOutBlockCount == "number" ? e.filteredOutBlockCount : 0,
    p = d > 0 || !!t.parentId || t.hasTags !== void 0,
    f = {
      total: p
        ? c
        : typeof n.matchedBlockCount == "number"
          ? n.matchedBlockCount
          : c,
      page: s,
      pageSize: a,
      pageCount: p ? 1 : l,
      hasNextPage: p ? !1 : s < l,
    },
    { blocks: y, pageCount: w, ...v } = e;
  return Ge(i.items, f, {
    ...v,
    ...Ye(d),
    ...ss(c, i.meta),
    returnedTotal: c,
    returnedPageCount: 1,
    returnedHasNextPage: !1,
    ...(n.matchedBlockCount !== void 0
      ? { kernelMatchedBlockCount: n.matchedBlockCount }
      : {}),
    ...(n.matchedRootCount !== void 0
      ? { kernelMatchedRootCount: n.matchedRootCount }
      : {}),
    kernelPageCount: l,
    kernelHasNextPage: s < l,
    ...(p
      ? {
          paginationMode: "post_filtered_window",
          pagingHint:
            "kernel* pagination fields describe the raw SiYuan search page before permission and parent/tag post-filtering.",
        }
      : {}),
    ...(t.parentId && c === 0
      ? {
          warning:
            "No matching blocks were found in the requested document subtree. If the content was just created or updated, SiYuan full-text indexing may still be catching up; retry shortly.",
        }
      : {}),
    ...(o ? { resolvedArgs: o } : {}),
  });
}
function gI(e, t, n) {
  const o = Yr(e, 50, "Add LIMIT and OFFSET to your SQL for pagination."),
    r = e.length;
  return k({
    data: o.items,
    total: r,
    totalRows: r,
    ...ss(r, o.meta),
    ...Ye(t),
    ...(n ? { resolvedArgs: n } : {}),
  });
}
function kI(e, t, n, o) {
  const r = Yr(
      t,
      20,
      "Use page/pageSize parameters to paginate asset content results.",
    ),
    s = t.length;
  return k({
    ...e,
    assetContents: r.items,
    data: r.items,
    total: s,
    ...ss(s, r.meta),
    ...Ye(n),
    ...(o ? { resolvedArgs: o } : {}),
  });
}
const wI = {
    fulltext: async ({ client: e, permMgr: t, rawArgs: n }) => {
      const o = _d.parse(n);
      if (o.parentId) {
        const { denied: h } = await x(e, t, o.parentId, "read");
        if (h) return h;
      }
      const r = kn(o),
        s = Nn(o.sortBy, o.orderBy),
        a = await Uw(e, {
          query: o.query,
          method: r.method,
          types: hI(o),
          paths: o.paths,
          groupBy: o.groupBy,
          orderBy: s,
          page: o.page,
          pageSize: fI(o),
        }),
        c = sa(a, t),
        l = { ...c, blocks: Mt(Array.isArray(c.blocks) ? c.blocks : []) };
      (o.parentId && mI(l, o.parentId),
        o.hasTags !== void 0 && bI(l, o.hasTags),
        Array.isArray(l.blocks) && (l.blocks = await Kv(e, l.blocks)));
      const p =
        o.methodName !== void 0 || o.sortBy !== void 0
          ? go({
              query: o.query,
              ...r,
              ...(s !== void 0 ? { orderBy: s } : {}),
              ...(s !== void 0 ? { sortBy: ta(s) } : {}),
            }).resolvedArgs
          : void 0;
      return yI(
        l,
        o,
        {
          matchedBlockCount:
            typeof a.matchedBlockCount == "number"
              ? a.matchedBlockCount
              : void 0,
          matchedRootCount:
            typeof a.matchedRootCount == "number" ? a.matchedRootCount : void 0,
          pageCount: typeof a.pageCount == "number" ? a.pageCount : void 0,
        },
        p,
      );
    },
    query_sql: async ({ client: e, permMgr: t, rawArgs: n }) => {
      const o = vd.parse(n),
        r = gn(o.stmt, o.sql);
      try {
        aI(r ?? "");
      } catch (l) {
        return Uo(l, { tool: uI, action: "query_sql", rawArgs: n });
      }
      const s = await Ct(e, r ?? ""),
        a = Array.isArray(s) ? s : [],
        i = await To(e, a, t),
        c = o.sql !== void 0 ? go({ stmt: r }).resolvedArgs : void 0;
      return gI(i.items, i.removedCount, c);
    },
    get_backlinks: async ({ client: e, permMgr: t, rawArgs: n }) => {
      const o = Id.parse(n),
        r = gn(o.refTreeID, o.scopeRootId),
        s = o.mode ?? "both",
        { denied: a } = await x(e, t, o.id, "read");
      if (a) return a;
      try {
        const i = s !== "mentions" ? await lI(e, o.id, o.keyword, r) : {},
          c = s !== "links" ? await dI(e, o.id, o.keyword, r) : {},
          l = { ...i, ...c },
          d = Ao(l, t);
        return k({
          ...d,
          mode: s,
          backlinks:
            s !== "mentions"
              ? Mt(Array.isArray(d.backlinks) ? d.backlinks : [])
              : [],
          backmentions:
            s !== "links"
              ? Mt(Array.isArray(d.backmentions) ? d.backmentions : [])
              : [],
          ...(l.sourcePayloadMissing ? { sourcePayloadMissing: !0 } : {}),
          ...(l.fallbackQuery ? { fallbackQuery: l.fallbackQuery } : {}),
          ...(l.resultConfidence
            ? { resultConfidence: l.resultConfidence }
            : {}),
          ...(o.scopeRootId !== void 0
            ? { resolvedArgs: { refTreeID: r } }
            : {}),
          ...(l.fallbackUsed
            ? {
                warning:
                  "SiYuan returned no backlink/backmention payload; SQL fallback results are shown.",
              }
            : {}),
        });
      } catch (i) {
        if (Xv(i))
          return k({
            backlinks: [],
            backmentions: [],
            warning:
              "SiYuan rejected part of the backlink/backmention query due to restricted notebooks; restricted results were omitted.",
            partial: !0,
            reason: "permission_filtered",
            permissionSummary: Ye(1).permissionSummary,
          });
        throw i;
      }
    },
    search_refs: async ({ client: e, permMgr: t, rawArgs: n }) => {
      const o = Sd.parse(n),
        { denied: r } = await x(e, t, o.id, "read");
      if (r) return r;
      const s = await Vw(e, o),
        a = s && typeof s == "object" ? s : {},
        i = Array.isArray(a.blocks) ? a.blocks : [],
        c = await To(e, i, t),
        l = Mt(c.items);
      return k({
        ...a,
        blocks: l,
        data: l,
        total: l.length,
        showing: l.length,
        truncated: !1,
        ...Ye(c.removedCount),
      });
    },
    find_replace: async ({ client: e, permMgr: t, rawArgs: n }) => {
      const o = Dd.parse(n);
      for (const i of o.ids) {
        const { denied: c } = await x(e, t, i, "write");
        if (c) return c;
      }
      if (Array.isArray(o.paths))
        for (const i of o.paths) {
          const c = await Jt(e, i);
          if (!c) continue;
          const l = await U(t, c, "write");
          if (l) return l;
        }
      const r = kn(o),
        s = Nn(o.sortBy, o.orderBy);
      await Gw(e, {
        k: o.k,
        r: o.r,
        ids: o.ids,
        ...(o.paths ? { paths: o.paths } : {}),
        ...(o.types ? { types: o.types } : {}),
        ...(r.method !== void 0 ? { method: r.method } : {}),
        ...(s !== void 0 ? { orderBy: s } : {}),
        ...(o.groupBy !== void 0 ? { groupBy: o.groupBy } : {}),
        ...(o.replaceTypes ? { replaceTypes: o.replaceTypes } : {}),
      });
      const a = o.methodName !== void 0 || o.sortBy !== void 0;
      return k({
        success: !0,
        replaced: !0,
        ids: o.ids,
        k: o.k,
        r: o.r,
        ...(o.paths ? { paths: o.paths } : {}),
        ...(a
          ? {
              resolvedArgs: go({
                ...r,
                ...(s !== void 0 ? { orderBy: s } : {}),
                ...(s !== void 0 ? { sortBy: ta(s) } : {}),
              }).resolvedArgs,
            }
          : {}),
      });
    },
    search_assets: async ({ client: e, rawArgs: t }) => {
      const n = Td.parse(t),
        o = gn(n.k, n.query) ?? "",
        r = await Yw(e, o, n.exts);
      return n.query === void 0
        ? k(r)
        : k({
            ...(r && typeof r == "object" && !Array.isArray(r)
              ? r
              : { data: r }),
            resolvedArgs: { query: o },
          });
    },
    fulltext_asset_content: async ({ client: e, permMgr: t, rawArgs: n }) => {
      const o = Ad.parse(n);
      if (o.assetId) {
        const p = await Jw(e, o.assetId, o.query ?? "", o.queryMethod ?? 0);
        return k(p);
      }
      const r = kn(o),
        s = Mv(o.sortBy, o.orderBy),
        a = await Ww(e, {
          query: o.query,
          ...(o.types ? { types: o.types } : {}),
          ...(r.method !== void 0 ? { method: r.method } : {}),
          ...(s !== void 0 ? { orderBy: s } : {}),
          ...(o.page !== void 0 ? { page: o.page } : {}),
          ...(o.pageSize !== void 0 ? { pageSize: o.pageSize } : {}),
        }),
        i = a && typeof a == "object" ? a : {},
        c = Array.isArray(i.assetContents) ? i.assetContents : [],
        l = await To(e, c, t),
        d = o.methodName !== void 0 || o.sortBy !== void 0;
      return kI(
        i,
        l.items,
        l.removedCount,
        d
          ? go({
              query: o.query,
              ...r,
              ...(s !== void 0 ? { orderBy: s } : {}),
              ...(s !== void 0 ? { sortBy: qv(s) } : {}),
            }).resolvedArgs
          : void 0,
      );
    },
    list_invalid_refs: async ({ client: e, permMgr: t, rawArgs: n }) => {
      const o = Rd.parse(n),
        r = await Kw(e, o.page, o.pageSize),
        a = sa(r ?? {}, t),
        i = Array.isArray(a.blocks) ? a.blocks : [],
        c = Mt(i);
      return k({
        ...a,
        blocks: c,
        data: c,
        total: c.length,
        showing: c.length,
        truncated: !1,
        ...Ye(
          typeof a.filteredOutBlockCount == "number"
            ? a.filteredOutBlockCount
            : 0,
        ),
      });
    },
  },
  _I = "search",
  pu = [
    _("fulltext", _d, "Full-text search across all blocks."),
    _("query_sql", vd, "Execute a read-only SQL query against the database."),
    _(
      "get_backlinks",
      Id,
      "Find documents/blocks that link to or mention the given block.",
    ),
    _(
      "search_refs",
      Sd,
      "Search blocks that reference a given block or document.",
    ),
    _("find_replace", Dd, "Find and replace text in documents or blocks."),
    _("search_assets", Td, "Search asset files by filename."),
    _("fulltext_asset_content", Ad, "Full-text search indexed asset contents."),
    _("list_invalid_refs", Rd, "List invalid block references."),
  ],
  hu = ye({
    name: _I,
    description: "🔍 Grouped search and query operations.",
    variants: pu,
    actionSchema: Uk,
    aggregateOptions: { guidance: Ac, actionHints: Rc, guidanceInlineLimit: 5 },
    handlers: wI,
  });
function vI(e) {
  return hu.listTools(e);
}
async function II(e, t, n, o) {
  return hu.callTool(e, t, n, o);
}
function SI(e) {
  return typeof e != "string" ? !1 : e !== "d";
}
function DI(e) {
  if (!e || typeof e != "object") return {};
  const t = e;
  return {
    ...(typeof t.id == "string" ? { id: t.id } : {}),
    ...(typeof t.type == "string" ? { type: t.type } : {}),
    ...(typeof t.subtype == "string" ? { subtype: t.subtype } : {}),
    ...(typeof t.content == "string" ? { content: t.content } : {}),
    ...(typeof t.path == "string" ? { path: t.path } : {}),
  };
}
async function TI(e, t) {
  const n = lo(),
    o = new Map();
  let r = !1;
  for (const s of t) {
    s && typeof s == "object" && SI(s.type) && (r = !0);
    const a = await uo(e, s, n);
    if (!(a != null && a.documentId) || !a.notebook || !a.path) continue;
    let i = o.get(a.documentId);
    if (!i) {
      let c, l;
      try {
        const d = await Ke(e, a.documentId);
        ((c = d.name), (l = d.hPath));
      } catch {
        ((c = void 0), (l = void 0));
      }
      ((i = {
        documentId: a.documentId,
        notebook: a.notebook,
        path: a.path,
        ...(l ? { hPath: l } : {}),
        ...(c ? { name: c } : {}),
        updatedBlockCount: 0,
        sampleBlocks: [],
      }),
        o.set(a.documentId, i));
    }
    ((i.updatedBlockCount += 1),
      i.sampleBlocks.length < 3 && i.sampleBlocks.push(DI(s)));
  }
  return { documents: [...o.values()], containsLowLevelBlocks: r };
}
function as(e, t) {
  const n = Array.isArray(e) ? e[0] : e,
    o =
      n && typeof n == "object" && Array.isArray(n.doOperations)
        ? n.doOperations[0]
        : void 0,
    r = typeof (o == null ? void 0 : o.id) == "string" ? o.id : void 0,
    s =
      typeof (o == null ? void 0 : o.parentID) == "string"
        ? o.parentID
        : t.parentID,
    a =
      typeof (o == null ? void 0 : o.previousID) == "string"
        ? o.previousID
        : t.previousID,
    i =
      typeof (o == null ? void 0 : o.nextID) == "string" ? o.nextID : t.nextID;
  return ke({
    action: t.action,
    ...(r ? { id: r } : {}),
    ...(s ? { parentID: s } : {}),
    ...(a ? { previousID: a } : {}),
    ...(i ? { nextID: i } : {}),
    dataType: t.dataType,
  });
}
function AI(e, t) {
  const n = { success: !0, id: t.id, dataType: t.dataType };
  if (
    (t.dataType === "markdown" && (n.markdown = rs(t.data)),
    e && typeof e == "object" && !Array.isArray(e))
  ) {
    const o = e.updated;
    o !== void 0 && (n.updated = o);
  }
  return (
    t.dataType === "markdown" &&
      /[\r\n]/.test(t.data) &&
      (n.warning =
        "block(update) is best for single-block replacement. Multi-line markdown may be truncated to the first line by SiYuan; use block(append), block(prepend), or block(insert) when you need multiple blocks or tables."),
    k(n)
  );
}
function RI(e) {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(
          {
            error: {
              type: "validation_error",
              tool: "block",
              action: "insert",
              message: 'Invalid arguments for block(action="insert").',
              fields: [
                {
                  path: `blocks[${e}].previousID`,
                  message:
                    "Provide nextID, previousID, or parentID for each block, or set a batch-level parentID/previousID/nextID.",
                },
              ],
            },
          },
          null,
          2,
        ),
      },
    ],
    isError: !0,
  };
}
function EI(e, t) {
  return e.map((n) => ({
    ...n,
    nextID: n.nextID ?? t.nextID,
    previousID: n.previousID ?? t.previousID,
    parentID: n.parentID ?? t.parentID,
  }));
}
function PI(e) {
  const t = Array.isArray(e) ? e : [e],
    n = [];
  for (const o of t) {
    if (!o || typeof o != "object") continue;
    const r = o.doOperations;
    if (Array.isArray(r))
      for (const s of r) {
        if (!s || typeof s != "object") continue;
        const a = s.id;
        typeof a == "string" && a.length > 0 && !n.includes(a) && n.push(a);
      }
  }
  return n;
}
function CI(e, t) {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(
          {
            error: {
              type: "api_error",
              tool: "block",
              action: "insert",
              reason: "empty_transaction_result",
              message: `SiYuan accepted insert for ${e} block(s), but returned no created block IDs.`,
              hint: "Check that each item includes nextID, previousID, or parentID, or provide one batch-level parentID/previousID/nextID, then retry. MCP now rejects no-op insert responses instead of reporting success.",
              transactions: t,
            },
          },
          null,
          2,
        ),
      },
    ],
    isError: !0,
  };
}
const xI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = El.parse(n);
    if (o.blocks) {
      const i = EI(o.blocks, {
          parentID: o.parentID,
          previousID: o.previousID,
          nextID: o.nextID,
        }),
        c = new Set();
      for (const [p, h] of i.entries()) {
        const f = h.nextID || h.previousID || h.parentID;
        if (!f) return RI(p);
        const { denied: y, context: w } = await x(e, t, f, "write");
        if (y) return y;
        c.add(w.documentId);
      }
      const l = await qw(e, i),
        d = PI(l);
      return d.length === 0
        ? CI(i.length, l)
        : N(
            e,
            k({
              success: !0,
              action: "insert",
              count: i.length,
              createdBlockIDs: d,
              transactions: l,
            }),
            [...c].map((p) => ({ type: "reloadProtyle", id: p })),
          );
    }
    const r = o.nextID || o.previousID || o.parentID;
    let s;
    if (r) {
      const { denied: i, context: c } = await x(e, t, r, "write");
      if (i) return i;
      s = c.documentId;
    }
    const a = await Aw(
      e,
      o.dataType,
      o.data,
      o.nextID,
      o.previousID,
      o.parentID,
    );
    return N(
      e,
      as(a, {
        action: "insert",
        dataType: o.dataType,
        parentID: o.parentID,
        previousID: o.previousID,
        nextID: o.nextID,
      }),
      s ? [{ type: "reloadProtyle", id: s }] : [],
    );
  },
  OI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Pl.parse(n),
      { denied: r, context: s } = await x(e, t, o.parentID, "write");
    if (r) return r;
    const a = await Rw(e, o.dataType, o.data, o.parentID);
    return N(
      e,
      as(a, { action: "prepend", dataType: o.dataType, parentID: o.parentID }),
      [{ type: "reloadProtyle", id: s.documentId }],
    );
  },
  NI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Cl.parse(n),
      { denied: r, context: s } = await x(e, t, o.parentID, "write");
    if (r) return r;
    const a = await Hd(e, o.dataType, o.data, o.parentID);
    return N(
      e,
      as(a, { action: "append", dataType: o.dataType, parentID: o.parentID }),
      [{ type: "reloadProtyle", id: s.documentId }],
    );
  },
  $I = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = xl.parse(n);
    if (o.items) {
      const i = new Set();
      for (const l of o.items) {
        const { denied: d, context: p } = await x(e, t, l.id, "write");
        if (d) return d;
        i.add(p.documentId);
      }
      const c = await zw(e, o.items);
      return N(
        e,
        k({
          success: !0,
          action: "update",
          count: o.items.length,
          transactions: c,
        }),
        [...i].map((l) => ({ type: "reloadProtyle", id: l })),
      );
    }
    const { denied: r, context: s } = await x(e, t, o.id, "write");
    if (r) return r;
    const a = await Zd(e, o.dataType, o.data, o.id);
    return N(e, AI(a, { id: o.id, dataType: o.dataType, data: o.data }), [
      { type: "reloadProtyle", id: s.documentId },
    ]);
  },
  MI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Ol.parse(n),
      { denied: r, context: s } = await x(e, t, o.id, "write");
    if (r) return r;
    const a = au(await Gd(e, o.id)),
      i = typeof a.kramdown == "string" ? a.kramdown : "",
      c = Array.isArray(o.edit) ? o.edit : [o.edit],
      { content: l, summary: d } = $n(i, c, "block.replace"),
      p = l !== i;
    return (
      p && (await Zd(e, "markdown", l, o.id)),
      N(
        e,
        k({
          success: !0,
          action: "replace",
          id: o.id,
          changed: p,
          editsApplied: d.length,
          replacements: d,
        }),
        p ? [{ type: "reloadProtyle", id: s.documentId }] : [],
      )
    );
  },
  qI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Nl.parse(n),
      { denied: r, context: s } = await x(e, t, o.id, "delete");
    return (
      r ||
      (await Vd(e, o.id),
      N(e, k({ success: !0, id: o.id }), [
        { type: "reloadProtyle", id: s.documentId },
      ]))
    );
  },
  zI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = $l.parse(n),
      r = await x(e, t, o.id, "write");
    if (r.denied) return r.denied;
    if (o.parentID) {
      const i = await x(e, t, o.parentID, "write");
      if (i.denied) return i.denied;
    }
    if (o.previousID) {
      const i = await x(e, t, o.previousID, "write");
      if (i.denied) return i.denied;
    }
    const s = await Ew(e, o.id, o.previousID, o.parentID),
      a = [{ type: "reloadProtyle", id: r.context.documentId }];
    if (o.parentID) {
      const i = await x(e, t, o.parentID, "write");
      if (i.denied) return i.denied;
      a.push({ type: "reloadProtyle", id: i.context.documentId });
    }
    if (o.previousID) {
      const i = await x(e, t, o.previousID, "write");
      if (i.denied) return i.denied;
      a.push({ type: "reloadProtyle", id: i.context.documentId });
    }
    return N(
      e,
      ke(
        {
          id: o.id,
          ...(o.previousID ? { previousID: o.previousID } : {}),
          ...(o.parentID ? { parentID: o.parentID } : {}),
        },
        s,
      ),
      a,
    );
  },
  FI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Ml.parse(n),
      { denied: r, context: s } = await x(e, t, o.id, "write");
    return (
      r ||
      (o.folded ? await Pw(e, o.id) : await Cw(e, o.id),
      N(e, k({ success: !0, id: o.id, folded: o.folded }), [
        { type: "reloadProtyle", id: s.documentId },
      ]))
    );
  },
  BI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = ql.parse(n),
      { denied: r } = await x(e, t, o.id, "read");
    if (r) return r;
    const s = au(await Gd(e, o.id));
    return k(s);
  },
  LI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = zl.parse(n),
      { denied: r } = await x(e, t, o.id, "read");
    if (r) return r;
    const s = await Qr(e, o.id),
      a = Array.isArray(s) ? s : [],
      i = Ld(a, o.page ?? 1, o.pageSize ?? 50);
    return Ge(i.items, i, {
      ...(i.truncated
        ? {
            hint: 'Use page/pageSize to paginate. For focused reads, use block(action="get_kramdown") or search(action="query_sql") with a parent_id filter.',
          }
        : {}),
    });
  },
  UI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Fl.parse(n),
      r = await x(e, t, o.fromID, "write");
    if (r.denied) return r.denied;
    const s = await x(e, t, o.toID, "write");
    return s.denied
      ? s.denied
      : (await xw(e, o.fromID, o.toID, o.refIDs),
        N(e, k({ success: !0, fromID: o.fromID, toID: o.toID }), [
          { type: "reloadProtyle", id: r.context.documentId },
          { type: "reloadProtyle", id: s.context.documentId },
        ]));
  },
  jI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Bl.parse(n),
      { denied: r, context: s } = await x(e, t, o.id, "write");
    return (
      r ||
      (await we(e, [
        {
          doOperations: [
            { action: "setAttrs", id: o.id, data: JSON.stringify(o.attrs) },
          ],
          undoOperations: [],
        },
      ]),
      N(e, k({ success: !0, id: o.id, attrs: o.attrs }), [
        { type: "reloadProtyle", id: s.documentId },
      ]))
    );
  },
  HI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Ll.parse(n),
      { denied: r } = await x(e, t, o.id, "read");
    if (r) return r;
    const s = await Jd(e, o.id);
    return k(s);
  },
  ZI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Ul.parse(n),
      { denied: r } = await x(e, t, o.id, "read");
    if (r) return r;
    const s = await Ow(e, o.id);
    return k(s);
  },
  VI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = jl.parse(n),
      { denied: r } = await x(e, t, o.id, "read");
    if (r) return r;
    const s = await Nw(e, o.id, o.excludeTypes);
    return k(s);
  },
  GI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Hl.parse(n),
      { denied: r } = await x(e, t, o.id, "read");
    if (r) return r;
    const s = await Yd(e, o.id);
    return k(s);
  },
  YI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Zl.parse(n),
      r = await $w(e),
      s = Array.isArray(r) ? r : [],
      a = await To(e, s, t),
      i = typeof o.count == "number" ? o.count : void 0,
      c = typeof i == "number" ? a.items.slice(0, i) : a.items,
      l = await TI(e, c);
    return k({
      documents: l.documents,
      documentCount: l.documents.length,
      count: c.length,
      containsLowLevelBlocks: l.containsLowLevelBlocks,
      grouping: "document",
      primaryView: "documents",
      items: c,
      hint: "documents is the user-facing summary grouped by root document; items remains the raw recent block stream for advanced consumers.",
      ...(a.removedCount > 0
        ? {
            partial: !0,
            filteredOutCount: a.removedCount,
            reason: "permission_filtered",
          }
        : {}),
    });
  },
  JI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Vl.parse(n);
    for (const s of o.ids) {
      const { denied: a } = await x(e, t, s, "read");
      if (a) return a;
    }
    const r = await Mw(e, o.ids);
    return k(r);
  },
  WI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Gl.parse(n),
      r = await U(t, o.notebook, "write");
    if (r) return r;
    const s =
      o.position === "append"
        ? await Fw(e, o.notebook, o.dataType, o.data)
        : await Bw(e, o.notebook, o.dataType, o.data);
    return N(
      e,
      k({
        success: !0,
        action: "add_to_daily_note",
        notebook: o.notebook,
        dataType: o.dataType,
        position: o.position,
        transactions: s,
      }),
      [{ type: "reloadFiletree" }],
    );
  },
  KI = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Yl.parse(n),
      r = o.ids ?? [o.id];
    for (const a of r) {
      const { denied: i } = await x(e, t, a, "read");
      if (i) return i;
    }
    const s = await Lw(e, r, o.refCount ?? !1, o.av ?? !1);
    return k(s);
  },
  QI = {
    insert: xI,
    prepend: OI,
    append: NI,
    update: $I,
    replace: MI,
    delete: qI,
    move: zI,
    set_fold_state: FI,
    get_kramdown: BI,
    get_children: LI,
    transfer_references: UI,
    set_attrs: jI,
    get_attrs: HI,
    info: ZI,
    breadcrumb: VI,
    dom: GI,
    recent_updated: YI,
    word_count: JI,
    add_to_daily_note: WI,
    docs_info: KI,
  },
  fu = [
    _("insert", El, "Insert one or more blocks at the specified position."),
    _("prepend", Pl, "Insert a block at the beginning of a parent."),
    _("append", Cl, "Insert a block at the end of a parent."),
    _("update", xl, "Update one or more blocks."),
    _(
      "replace",
      Ol,
      "Apply exact old/new text replacement edits inside one block kramdown only.",
    ),
    _("delete", Nl, "Delete a block by ID."),
    _("move", $l, "Move a block to a new position."),
    _("set_fold_state", Ml, "Set the fold state of a foldable block."),
    _("get_kramdown", ql, "Get block content in kramdown format."),
    _(
      "get_children",
      zl,
      "Get child blocks of a parent with pagination support.",
    ),
    _(
      "transfer_references",
      Fl,
      "Transfer block references from one block to another.",
    ),
    _("set_attrs", Bl, "Set block attributes."),
    _("get_attrs", Ll, "Get block attributes."),
    _("info", Ul, "Get block position and root document metadata."),
    _("breadcrumb", jl, "Get the breadcrumb path for a block."),
    _("dom", Hl, "Get rendered DOM for a block."),
    _("recent_updated", Zl, "Get recently updated blocks."),
    _("word_count", Vl, "Get word-count statistics for blocks."),
    _(
      "add_to_daily_note",
      Gl,
      "Add a block to today's daily note, creating the note if needed.",
    ),
    _("docs_info", Yl, "Get document info for one or more documents."),
  ],
  mu = ye({
    name: "block",
    description: "🧱 Grouped block operations.",
    variants: fu,
    actionSchema: Ck,
    aggregateOptions: {
      guidance: hc,
      actionHints: Sc,
      propertyDescriptionOverrides: {
        parentID:
          "Parent block or document ID. With prepend/append, a document ID targets the document head or tail; a block ID targets that block's child list.",
        previousID:
          'Sibling block ID to position after. For block(action="move"), provide previousID, parentID, or both to describe the destination. Successful moves return a structured success object.',
      },
    },
    handlers: QI,
  }),
  XI = mu.listTools,
  eS = mu.callTool;
async function tS(e, t, n, o) {
  const r = new FormData(),
    s = new File([n], o);
  return (
    r.append("assetsDirPath", t),
    r.append("file[]", s, o),
    e.requestFormData("/api/asset/upload", r)
  );
}
async function xt(e, t) {
  const n = { id: t };
  return e.request("/api/export/exportMdContent", n);
}
async function oS(e, t, n) {
  const o = { paths: t, name: n };
  return e.request("/api/export/exportResources", o);
}
async function nS(e) {
  return e.request("/api/asset/getUnusedAssets", {});
}
async function rS(e, t) {
  return e.request("/api/asset/getDocAssets", { id: t });
}
async function sS(e, t) {
  return e.request("/api/asset/getDocImageAssets", { id: t });
}
async function aS(e, t) {
  return e.request("/api/asset/getImageOCRText", t ? { path: t } : {});
}
async function iS(e) {
  return e.request("/api/asset/removeUnusedAssets", {});
}
async function cS(e, t, n) {
  return e.request("/api/asset/renameAsset", { oldPath: t, newName: n });
}
async function lS(e, t) {
  return e.request("/api/asset/deleteAsset", { path: t });
}
const wn = [120, 240],
  dS = ["path", "hpath"];
function uS(e) {
  return e === "/" || /\.sy(?:\/|$)/.test(e);
}
async function bu(e, t, n) {
  await we(e, [
    {
      doOperations: [{ action: "setAttrs", id: t, data: JSON.stringify(n) }],
      undoOperations: [],
    },
  ]);
}
function pS(e) {
  return (
    e instanceof Error &&
    /SiYuan API error:\s*-1\s*-\s*indexing/i.test(e.message)
  );
}
async function hS(e, t) {
  let n;
  for (let r = 0; r <= wn.length; r += 1)
    try {
      return await nn(e, t);
    } catch (s) {
      if (!pS(s) || r === wn.length) {
        n = s;
        break;
      }
      ((n = s), await po(wn[r]));
    }
  const o = n instanceof Error ? n.message : String(n);
  throw new Error(
    `Failed to resolve hierarchical path for document "${t}" because SiYuan indexing is still catching up. Retry shortly after create. Last error: ${o}`,
  );
}
function ko(e) {
  const t = typeof e.path == "object" ? e.path.notebook : e.notebook,
    n = typeof e.path == "object" ? e.path.path : e.path;
  return {
    humanPath: { notebookName: e.notebookName ?? e.notebook, hPath: e.hPath },
    idPath: { notebook: t, path: n },
  };
}
function fS(e) {
  const t = e.trim();
  if (!t) throw new Error("Cover source must not be empty.");
  const n = /^https?:\/\//i.test(t),
    o = t.startsWith("/assets/");
  if (!n && !o)
    throw new Error(
      "Cover source must be an http(s) URL or a SiYuan asset path starting with /assets/.",
    );
  const r = t.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  return { source: t, titleImg: `background-image:url("${r}");` };
}
function mS(e, t) {
  return `${e === "/" ? "" : e.replace(/\/+$/, "")}/${t.replace(/^\/+/, "")}`;
}
function bS(e) {
  return /(?:^|\/)\d{14}-[a-z0-9]{7}\.sy$/i.test(e);
}
async function yS(e, t, n) {
  const o = n === "/" ? "/" : n.replace(/\/+$/, "");
  return bS(o) ? Xr(e, t, o) : o;
}
function zn(e, t, n = 0) {
  return Array.isArray(e)
    ? e.map((o) => {
        if (!o || typeof o != "object") return o;
        const r = o;
        if (n >= t && Array.isArray(r.children) && r.children.length > 0) {
          const { children: s, ...a } = r;
          return { ...a, childCount: s.length, childrenTruncated: !0 };
        }
        return Array.isArray(r.children)
          ? { ...r, children: zn(r.children, t, n + 1) }
          : r;
      })
    : e;
}
async function Fn(e, t, n = new Map()) {
  return Array.isArray(t)
    ? Promise.all(
        t.map(async (o) => {
          if (!o || typeof o != "object") return o;
          const r = o,
            s = { ...r },
            a = typeof r.id == "string" ? r.id : void 0;
          if (a && (r.name === void 0 || r.icon === void 0))
            try {
              let i = n.get(a);
              i || ((i = ct(e, a)), n.set(a, i));
              const c = await i;
              (s.name === void 0 &&
                c.name &&
                (s.name = c.name.replace(/\.sy$/, "")),
                s.icon === void 0 && c.icon && (s.icon = c.icon));
            } catch {}
          return (
            Array.isArray(r.children) &&
              (s.children = await Fn(e, r.children, n)),
            s
          );
        }),
      )
    : t;
}
function gS(e, t) {
  if (Array.isArray(e)) return Ao({ backmentions: e }, t).backmentions;
  if (!e || typeof e != "object") return e;
  const n = e;
  return Array.isArray(n.files)
    ? { ...n, files: Ao({ backmentions: n.files }, t).backmentions }
    : Array.isArray(n.docs)
      ? { ...n, docs: Ao({ backmentions: n.docs }, t).backmentions }
      : e;
}
async function kS(e, t, n, o) {
  if (Array.isArray(t)) {
    const s = await yn(e, t, n, o);
    return {
      data: s.items,
      permissionFilteredOutCount: s.permissionFilteredOutCount,
      pathFilteredOutCount: s.pathFilteredOutCount,
    };
  }
  if (!t || typeof t != "object")
    return { data: t, permissionFilteredOutCount: 0, pathFilteredOutCount: 0 };
  const r = t;
  if (Array.isArray(r.files)) {
    const s = await yn(e, r.files, n, o);
    return {
      data: { ...r, files: s.items },
      permissionFilteredOutCount: s.permissionFilteredOutCount,
      pathFilteredOutCount: s.pathFilteredOutCount,
    };
  }
  if (Array.isArray(r.docs)) {
    const s = await yn(e, r.docs, n, o);
    return {
      data: { ...r, docs: s.items },
      permissionFilteredOutCount: s.permissionFilteredOutCount,
      pathFilteredOutCount: s.pathFilteredOutCount,
    };
  }
  return {
    data: gS(t, n),
    permissionFilteredOutCount: 0,
    pathFilteredOutCount: 0,
  };
}
const wS = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = rl.parse(n);
    if ((await t.reload(), !t.canWrite(o.notebook)))
      return Wr(o.notebook, t.get(o.notebook), "write");
    const r = o.markdown ?? "",
      s = o.parentPath ? await yS(e, o.notebook, o.parentPath) : void 0,
      a = o.path ?? mS(s, o.title),
      i = await Wd(e, o.notebook, a, r);
    return (
      o.icon && (await bu(e, i, { icon: o.icon })),
      N(
        e,
        k({
          success: !0,
          notebook: o.notebook,
          path: a,
          ...(o.parentPath ? { parentPath: o.parentPath } : {}),
          ...(s && s !== o.parentPath ? { resolvedParentPath: s } : {}),
          ...(o.title ? { title: o.title } : {}),
          id: i,
          iconHint: Jr("document", !!o.icon),
        }),
        o.icon
          ? [{ type: "reloadIcon" }]
          : [{ type: "reloadProtyle", id: i }, { type: "reloadFiletree" }],
      )
    );
  },
  _S = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = sl.parse(n),
      r = o.hpath ?? o.hPath,
      s = new Set(o.include ?? dS),
      a = {
        source: o.id
          ? { id: o.id }
          : o.path
            ? { notebook: o.notebook, path: o.path }
            : { notebook: o.notebook },
      };
    if (o.id) {
      const { denied: p, context: h } = await x(e, t, o.id, "read");
      if (p) return p;
      ((a.id = o.id),
        (a.notebook = h.notebook),
        (a.path = h.path),
        s.has("path") && (a.path = await Ut(e, o.id)),
        (a.hPath = await hS(e, o.id)),
        s.has("docInfo") && (a.docInfo = await ct(e, o.id)));
      const f = await Mn(e, h.notebook);
      return (f && (a.notebookName = f), k(ko(a)));
    }
    const i = await U(t, o.notebook, "read");
    if (i) return i;
    const c = await Mn(e, o.notebook);
    if (o.path) {
      if (
        ((a.notebook = o.notebook),
        c && (a.notebookName = c),
        (a.path = o.path),
        !uS(o.path))
      ) {
        const h = await Do(e, o.path, o.notebook),
          f = h[0];
        return (
          (a.source = {
            type: "hpath",
            notebook: o.notebook,
            hPath: o.path,
            providedAs: "path",
          }),
          (a.hPath = o.path),
          (a.interpretedPathAs = "hpath"),
          (a.hint =
            "document.lookup path expects a storage path such as /20240318112233-abc123.sy. Human-readable paths should be passed as hpath; this call was interpreted as hpath for compatibility."),
          (s.has("ids") || s.has("id")) &&
            ((a.ids = h), s.has("id") && (a.id = f)),
          f && (a.path = await Ut(e, f)),
          f && s.has("docInfo") && (a.docInfo = await ct(e, f)),
          k(ko(a))
        );
      }
      const p = await Xr(e, o.notebook, o.path);
      if (((a.hPath = p), s.has("id") || s.has("ids"))) {
        const h = await Do(e, p ?? o.path, o.notebook);
        ((a.ids = h), s.has("id") && (a.id = h[0]));
      }
      return (
        s.has("docInfo") &&
          typeof a.id == "string" &&
          (a.docInfo = await ct(e, a.id)),
        k(ko(a))
      );
    }
    const l = await Do(e, r, o.notebook);
    ((a.notebook = o.notebook),
      c && (a.notebookName = c),
      (a.hPath = r),
      (s.has("ids") || s.has("id")) &&
        ((a.ids = l), s.has("id") && (a.id = l[0])));
    const d = l[0];
    if (d) {
      const { denied: p } = await x(e, t, d, "read");
      if (p) return p;
      a.path = await Ut(e, d);
    }
    if (d && s.has("docInfo")) {
      const { denied: p } = await x(e, t, d, "read");
      if (p) return p;
      a.docInfo = await ct(e, d);
    }
    return k(ko(a));
  },
  vS = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = al.parse(n);
    if (o.id) {
      const { denied: r, context: s } = await x(e, t, o.id, "write");
      return (
        r ||
        (await Kd(e, o.id, o.title),
        N(e, k({ success: !0, id: o.id, title: o.title }), [
          { type: "reloadProtyle", id: s.documentId },
          { type: "reloadFiletree" },
        ]))
      );
    }
    if (o.notebook) {
      const r = await U(t, o.notebook, "write");
      if (r) return r;
    }
    return (
      await Qw(e, o.notebook, o.path, o.title),
      N(
        e,
        k({ success: !0, notebook: o.notebook, path: o.path, title: o.title }),
        [{ type: "reloadFiletree" }],
      )
    );
  },
  IS = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = il.parse(n);
    if (o.ids) {
      const r = [];
      for (const s of o.ids) {
        const { denied: a, context: i } = await x(e, t, s, "delete");
        if (a) return a;
        r.push(i.documentId);
      }
      for (const s of o.ids) await On(e, s);
      return N(e, k({ success: !0, ids: o.ids, count: o.ids.length }), [
        ...r.map((s) => ({ type: "reloadProtyle", id: s })),
        { type: "reloadFiletree" },
      ]);
    }
    if (o.paths) {
      for (const r of o.paths) {
        const s = await Jt(e, r);
        if (!s)
          throw new Error(
            `Unable to resolve notebook for storage path "${r}" while checking permissions.`,
          );
        const a = await U(t, s, "delete");
        if (a) return a;
      }
      return (
        await a_(e, o.paths),
        N(e, k({ success: !0, paths: o.paths, count: o.paths.length }), [
          { type: "reloadFiletree" },
        ])
      );
    }
    if (o.id) {
      const { denied: r, context: s } = await x(e, t, o.id, "delete");
      return (
        r ||
        (await On(e, o.id),
        N(e, k({ success: !0, id: o.id }), [
          { type: "reloadProtyle", id: s.documentId },
          { type: "reloadFiletree" },
        ]))
      );
    }
    if (o.notebook) {
      const r = await U(t, o.notebook, "delete");
      if (r) return r;
    }
    return (
      await Xw(e, o.notebook, o.path),
      N(e, k({ success: !0, notebook: o.notebook, path: o.path }), [
        { type: "reloadFiletree" },
      ])
    );
  },
  SS = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = cl.parse(n);
    if (o.toNotebook) {
      const r = await U(t, o.toNotebook, "write");
      if (r) return r;
    }
    if (o.toID) {
      const r = await I_(e, o.toID),
        s = await U(t, r, "write");
      if (s) return s;
    }
    if (o.fromIDs) {
      const r = [];
      for (const s of o.fromIDs) {
        const { denied: a, context: i } = await x(e, t, s, "write");
        if (a) return a;
        r.push(i.documentId);
      }
      return (
        await Qd(e, o.fromIDs, o.toID),
        N(e, k({ success: !0, fromIDs: o.fromIDs, toID: o.toID }), [
          ...r.map((s) => ({ type: "reloadProtyle", id: s })),
          { type: "reloadFiletree" },
        ])
      );
    }
    for (const r of o.fromPaths) {
      const s = await Jt(e, r);
      if (!s)
        throw new Error(
          `Unable to resolve source notebook for storage path "${r}" while checking permissions.`,
        );
      const a = await U(t, s, "write");
      if (a) return a;
    }
    return (
      await e_(e, o.fromPaths, o.toNotebook, o.toPath),
      N(
        e,
        k({
          success: !0,
          fromPaths: o.fromPaths,
          toNotebook: o.toNotebook,
          toPath: o.toPath,
        }),
        [{ type: "reloadFiletree" }],
      )
    );
  },
  DS = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = ll.parse(n),
      { denied: r, context: s } = await x(e, t, o.id, "read");
    if (r) return r;
    const a = await Qr(e, s.documentId);
    return k(a);
  },
  TS = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = dl.parse(n),
      { denied: r, context: s } = await x(e, t, o.id, "read");
    if (r) return r;
    const a = await rn(e, s.notebook, s.path);
    return k(a);
  },
  AS = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = ul.parse(n),
      { denied: r, context: s } = await x(e, t, o.id, "write");
    if (r) return r;
    const a = {},
      i = { success: !0, id: o.id },
      c = [];
    if (
      (o.attrs.icon !== void 0 &&
        ((a.icon = o.attrs.icon),
        (i.icon = o.attrs.icon),
        c.push({ type: "reloadIcon" }, { type: "reloadFiletree" })),
      o.attrs.cover !== void 0)
    ) {
      const l = o.attrs.cover;
      if (!l) ((a["title-img"] = ""), (i.clearedCover = !0));
      else {
        const d = fS(l);
        ((a["title-img"] = d.titleImg),
          (i.cover = d.source),
          (i.titleImg = d.titleImg));
      }
      c.push(
        { type: "reloadProtyle", id: s.documentId },
        { type: "reloadFiletree" },
      );
    }
    return (await bu(e, o.id, a), N(e, k(i), c));
  },
  RS = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = pl.parse(n),
      r = await U(t, o.notebook, "read");
    if (r) return r;
    const s = o.maxDepth ?? 3,
      a = await ut(e, o.notebook, o.path),
      i =
        'Use maxDepth to control tree depth. Use document(action="list_tree") with a deeper path to expand specific subtrees.';
    if (a && typeof a == "object" && Array.isArray(a.tree)) {
      const l = await Fn(e, a.tree);
      return k({ ...a, tree: zn(l, s), maxDepth: s, depthHint: i });
    }
    const c = await Fn(e, a);
    return k({ tree: zn(c, s), maxDepth: s, depthHint: i });
  },
  ES = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = hl.parse(n),
      r = await U(t, o.notebook, "read");
    if (r) return r;
    const s = await o_(e, o.query),
      a = await kS(e, s, t, o.path),
      i = a.permissionFilteredOutCount + a.pathFilteredOutCount;
    return k({
      ...(a.data && typeof a.data == "object" && !Array.isArray(a.data)
        ? a.data
        : { docs: a.data }),
      ...(o.path ? { path: o.path, pathApplied: !0 } : {}),
      ...(a.permissionFilteredOutCount > 0
        ? { partial: !0, reason: "permission_filtered" }
        : {}),
      ...(i > 0 ? { filteredOutCount: i } : {}),
      ...(a.pathFilteredOutCount > 0
        ? { pathFilteredOutCount: a.pathFilteredOutCount }
        : {}),
    });
  },
  PS = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = fl.parse(n),
      { denied: r, context: s } = await x(e, t, o.id, "read");
    if (r) return r;
    const a = await Mn(e, s.notebook);
    if (o.mode === "html") {
      const v = await n_(e, o.id, 0, o.size);
      return k({
        id: o.id,
        mode: "html",
        notebook: s.notebook,
        ...(a ? { notebookName: a } : {}),
        ...(v && typeof v == "object" ? v : { content: v }),
      });
    }
    const i = ho(await xt(e, o.id)),
      c = typeof i.content == "string" ? i.content : "",
      l = o.page ?? 1,
      d = o.pageSize ?? 8e3,
      p = Math.max(1, Math.ceil(c.length / d)),
      h = Math.min(l, p),
      f = (h - 1) * d,
      y = c.slice(f, f + d),
      w = c.length > d;
    return k({
      id: o.id,
      mode: "markdown",
      notebook: s.notebook,
      ...(a ? { notebookName: a } : {}),
      hPath: i.hPath,
      content: y,
      ...(w
        ? {
            truncated: !0,
            contentLength: c.length,
            showing: y.length,
            page: h,
            pageSize: d,
            pageCount: p,
            hasNextPage: h < p,
            hint: 'Use page/pageSize to read the next markdown chunk. For structured reads, use document(action="get_child_blocks") or block(action="get_kramdown").',
          }
        : {}),
    });
  },
  CS = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = ml.parse(n),
      r = await U(t, o.notebook, "write");
    if (r) return r;
    const s = await r_(e, o.notebook, o.app);
    let a;
    try {
      a = await nn(e, s.id);
    } catch {
      a = void 0;
    }
    return N(
      e,
      k({
        success: !0,
        notebook: o.notebook,
        ...s,
        ...(a ? { hPath: a } : {}),
        iconHint: Jr("document"),
      }),
      [{ type: "reloadProtyle", id: s.id }, { type: "reloadFiletree" }],
    );
  },
  xS = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = bl.parse(n),
      { denied: r, context: s } = await x(e, t, o.id, "write");
    if (r) return r;
    const a = await s_(e, o.id);
    return N(e, k({ success: !0, sourceID: o.id, ...a }), [
      { type: "reloadProtyle", id: s.documentId },
      { type: "reloadFiletree" },
    ]);
  },
  OS = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = yl.parse(n),
      r = await x(e, t, o.headingID, "write");
    if (r.denied) return r.denied;
    const s = await U(t, o.targetNotebook, "write");
    return (
      s ||
      (await i_(e, o.headingID, o.targetNotebook, o.targetPath, o.previousPath),
      N(
        e,
        k({
          success: !0,
          headingID: o.headingID,
          targetNotebook: o.targetNotebook,
          ...(o.targetPath ? { targetPath: o.targetPath } : {}),
          ...(o.previousPath ? { previousPath: o.previousPath } : {}),
        }),
        [
          { type: "reloadProtyle", id: r.context.documentId },
          { type: "reloadFiletree" },
        ],
      ))
    );
  },
  NS = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = gl.parse(n),
      r = await x(e, t, o.srcID, "write");
    if (r.denied) return r.denied;
    const s = await x(e, t, o.targetID, "write");
    if (s.denied) return s.denied;
    const a = await c_(e, o.srcID, o.targetID, o.after ?? !1);
    return N(
      e,
      k({
        success: !0,
        srcID: o.srcID,
        targetID: o.targetID,
        after: o.after ?? !1,
        ...a,
      }),
      [
        { type: "reloadProtyle", id: r.context.documentId },
        { type: "reloadProtyle", id: s.context.documentId },
        { type: "reloadFiletree" },
      ],
    );
  },
  $S = {
    create: wS,
    lookup: _S,
    rename: vS,
    remove: IS,
    move: SS,
    get_child_blocks: DS,
    get_child_docs: TS,
    set_attr: AS,
    list_tree: RS,
    search_docs: ES,
    get_doc: PS,
    create_daily_note: CS,
    duplicate: xS,
    heading_to_doc: OS,
    doc_to_heading: NS,
  },
  yu = [
    _(
      "create",
      rl,
      "Create a new document. Prefer path for child documents; parentPath + title also accepts a human-readable parent path or a storage path ending in .sy.",
    ),
    _(
      "lookup",
      sl,
      "Look up document IDs, storage paths, human-readable paths, and document metadata from one document reference.",
    ),
    _("rename", al, "Rename a document"),
    _("remove", il, "Delete a document"),
    _("move", cl, "Move a document to another location"),
    _("get_child_blocks", ll, "Get top-level blocks of a document"),
    _("get_child_docs", dl, "Get child documents"),
    _("set_attr", ul, "Set document metadata such as icon and cover image."),
    _("list_tree", pl, "Get document tree"),
    _("search_docs", hl, "Search documents by title"),
    _("get_doc", fl, "Get full document content"),
    _("create_daily_note", ml, "Create or open today's daily note"),
    _("duplicate", bl, "Duplicate a document"),
    _("heading_to_doc", yl, "Convert a heading to a separate document"),
    _("doc_to_heading", gl, "Merge a document into another as a heading"),
  ],
  gu = ye({
    name: "document",
    description: "📝 Grouped document operations.",
    variants: yu,
    actionSchema: Pk,
    aggregateOptions: {
      guidance: pc,
      actionHints: Ic,
      propertyDescriptionOverrides: {
        path: 'Path value. For action="create", use a human-readable target path such as /Inbox/Weekly Note. For action="lookup" and path-based rename/remove/move, use a storage path returned by document(action="lookup", id=..., include=["path"]); use hpath for human-readable lookup.',
        parentPath:
          'Parent path for title-based creation. Accepts a human-readable parent path such as /Inbox or a storage path ending in .sy returned by document(action="lookup").',
        fromPaths:
          'Source storage paths returned by document(action="lookup").',
        toPath:
          'Target storage path. Use the storage path of an existing destination document returned by document(action="lookup").',
      },
    },
    handlers: $S,
  });
function MS(e) {
  return gu.listTools(e);
}
async function qS(e, t, n, o) {
  return gu.callTool(e, t, n, o);
}
async function zS(e, t, n) {
  const o = { id: t, path: n };
  return e.request("/api/template/render", o);
}
async function FS(e, t) {
  const n = { template: t };
  return e.request("/api/template/renderSprig", n);
}
const BS = "file",
  Bn = 10;
function LS(e) {
  const t = e.trim().replace(/\\/g, "/");
  if (!t) return "";
  const n = t.replace(/^\/+/, ""),
    o = n.startsWith("data/") ? n : n.startsWith("assets/") ? `data/${n}` : n;
  return (o.startsWith("/") ? o : `/${o}`).replace(/\/{2,}/g, "/");
}
function US(e) {
  return [...new Set(e.map(LS).filter(Boolean))];
}
function jS(e) {
  return le.isAbsolute(e) ? e : le.resolve(process.cwd(), e);
}
function HS(e) {
  return le.isAbsolute(e) ? e : le.resolve(process.cwd(), e);
}
function ZS(e) {
  return e instanceof Error && /is not in workspace/i.test(e.message);
}
const VS =
    (e, t) =>
    async ({ client: n, rawArgs: o }) => {
      const r = ld.parse(o),
        s = HS(r.localFilePath);
      if (!ae.existsSync(s)) throw new Error(`Local file does not exist: ${s}`);
      const a = ae.statSync(s);
      if (!a.isFile())
        throw new Error(`Local file path must point to a regular file: ${s}`);
      if (a.size > t && r.confirmLargeFile !== !0)
        return k({
          success: !1,
          requiresConfirmation: !0,
          reason: "file_too_large",
          localFilePath: s,
          fileSizeBytes: a.size,
          thresholdBytes: t,
          thresholdMB: e,
          message: `File exceeds the large-upload safety threshold (${e} MB). Stop the current operation and ask the user for explicit confirmation before retrying with confirmLargeFile=true.`,
        });
      const i = le.basename(s),
        c = ae.readFileSync(s),
        l = await tS(n, r.assetsDirPath, c, i);
      return k({
        ...l,
        localFilePath: s,
        uploadedFileName: i,
        ...(a.size > t ? { largeFileConfirmed: !0 } : {}),
      });
    },
  GS = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = dd.parse(n);
    if (o.engine === "sprig") {
      const s = await FS(e, o.template);
      return k(s);
    }
    const { denied: r } = await x(e, t, o.id, "read");
    if (r) return r;
    try {
      const s = await zS(e, o.id, o.path);
      return k(s);
    } catch (s) {
      if (ZS(s))
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                {
                  error: {
                    type: "api_error",
                    tool: BS,
                    action: "render",
                    message: s.message,
                    reason: "path_not_in_workspace",
                    workspacePathRequired: !0,
                    hint: "The template path must point to a file inside the SiYuan workspace, not an arbitrary local path such as /tmp/... or your repo checkout.",
                  },
                },
                null,
                2,
              ),
            },
          ],
          isError: !0,
        };
      throw s;
    }
  },
  YS = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = ud.parse(n),
      { denied: r } = await x(e, t, o.id, "read");
    if (r) return r;
    const s = ho(await xt(e, o.id));
    return k(s);
  },
  JS = async ({ client: e, rawArgs: t }) => {
    const n = pd.parse(t),
      o = US(n.paths);
    if (o.length === 0)
      throw new Error(
        "export_resources requires at least one non-empty resource path.",
      );
    let r;
    try {
      r = await oS(e, o, n.name);
    } catch (s) {
      const a = s instanceof Error ? s.message : String(s);
      throw new Error(
        `Failed to export resources. original_paths=${JSON.stringify(n.paths)} normalized_paths=${JSON.stringify(o)} cause=${a}`,
      );
    }
    if (n.outputPath) {
      const s = jS(n.outputPath),
        a = await e.readFileBinary(r.path);
      return (
        ae.mkdirSync(le.dirname(s), { recursive: !0 }),
        ae.writeFileSync(s, a),
        k({ ...r, outputPath: s, bytes: a.byteLength })
      );
    }
    return k(r);
  },
  WS = async ({ client: e, rawArgs: t }) => {
    hd.parse(t);
    const n = await nS(e);
    return k({ assets: n, count: Array.isArray(n) ? n.length : void 0 });
  },
  KS = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = fd.parse(n),
      { denied: r } = await x(e, t, o.id, "read");
    if (r) return r;
    const s = o.assetType === "image" ? await sS(e, o.id) : await rS(e, o.id);
    return k({
      id: o.id,
      assetType: o.assetType ?? "all",
      assets: s,
      count: Array.isArray(s) ? s.length : void 0,
    });
  },
  QS = async ({ client: e, rawArgs: t }) => {
    const n = md.parse(t),
      o = await aS(e, n.path);
    return k({ path: n.path ?? null, ...o });
  },
  XS = async ({ client: e, rawArgs: t }) => {
    bd.parse(t);
    const n = await iS(e);
    return k({
      success: !0,
      ...(n && typeof n == "object" && !Array.isArray(n) ? n : { result: n }),
    });
  },
  eD = async ({ client: e, rawArgs: t }) => {
    const n = yd.parse(t),
      o = await cS(e, n.oldPath, n.newName);
    return k({ success: !0, oldPath: n.oldPath, newName: n.newName, ...o });
  },
  tD = async ({ client: e, rawArgs: t }) => {
    const n = gd.parse(t),
      o = await lS(e, n.path);
    return k({
      success: !0,
      path: n.path,
      ...(o && typeof o == "object" && !Array.isArray(o) ? o : {}),
    });
  },
  oD = async ({ client: e, rawArgs: t }) => {
    var $;
    const n = kd.parse(t),
      o = await xt(e, n.id),
      r = typeof o.content == "string" ? o.content : "",
      a =
        (($ = (typeof o.hPath == "string" ? o.hPath : "")
          .split("/")
          .filter(Boolean)
          .pop()) == null
          ? void 0
          : $.replace(/\.sy$/, "")) || n.id,
      i = n.id.slice(-7),
      c = `${a}-${i}`,
      l = process.env.USERPROFILE || process.env.HOME || "",
      d = n.outputDir
        ? le.resolve(n.outputDir)
        : le.join(l, "siyuan-extracted"),
      p = le.join(d, c),
      h = le.join(p, "assets");
    (ae.existsSync(d) && ae.rmSync(d, { recursive: !0, force: !0 }),
      ae.mkdirSync(h, { recursive: !0 }));
    const f = le.join(p, `${a}.md`);
    ae.writeFileSync(f, r, "utf-8");
    const y = [...r.matchAll(/\]\(assets\/([^\s)"']+)(?:\s+"[^"]*")?\)/g)],
      w = [`${a}.md`];
    let v = 0,
      I = 0;
    for (const A of y) {
      const D = A[1],
        C = le.join(h, D);
      try {
        ae.mkdirSync(le.dirname(C), { recursive: !0 });
        const P = await e.readFileBinary(`data/assets/${D}`);
        (ae.writeFileSync(C, P), w.push(`assets/${D}`), v++);
      } catch {
        I++;
      }
    }
    return k({
      extractedDir: p,
      docMdFile: `${a}.md`,
      extractedAssetCount: v,
      skippedAssetCount: I,
      structure: w,
    });
  };
function nD(e, t) {
  return {
    upload_asset: VS(e, t),
    render: GS,
    export_md: YS,
    export_resources: JS,
    list_unused_assets: WS,
    get_doc_assets: KS,
    get_image_ocr_text: QS,
    remove_unused_assets: XS,
    rename_asset: eD,
    delete_asset: tD,
    extract_doc: oD,
  };
}
const ku = [
  _(
    "upload_asset",
    ld,
    "Read a local file and upload it to the specified assets directory.",
  ),
  _(
    "render",
    dd,
    "Render a SiYuan workspace template (.action{.title}) or an inline Sprig template ({{...}}).",
  ),
  _("export_md", ud, "Export document content as Markdown."),
  _("export_resources", pd, "Export resources as a ZIP archive."),
  _("list_unused_assets", hd, "List unused asset files."),
  _(
    "get_doc_assets",
    fd,
    "List assets directly referenced by the current document tree. Use extract_doc for complete document asset inspection.",
  ),
  _("get_image_ocr_text", md, "Get stored OCR text for an image asset."),
  _("remove_unused_assets", bd, "Remove all unused asset files."),
  _("rename_asset", yd, "Rename an asset file."),
  _("delete_asset", gd, "Delete an asset file."),
  _(
    "extract_doc",
    kd,
    "Export a document and all referenced assets into a self-contained uncompressed folder. Prefer this over export_resources when you need to inspect attachment content.",
  ),
];
function wu(e, t) {
  return ye({
    name: "file",
    description: "📁 Grouped file and asset operations.",
    variants: ku,
    actionSchema: Ok,
    aggregateOptions: { guidance: mc, actionHints: Tc },
    handlers: nD(e, t),
  });
}
const rD = wu(Bn, Bn * 1024 * 1024);
function sD(e) {
  return rD.listTools(e);
}
async function aD(e, t, n, o) {
  const r =
      "uploadLargeFileThresholdMB" in n &&
      typeof n.uploadLargeFileThresholdMB == "number"
        ? n.uploadLargeFileThresholdMB
        : Bn,
    s = r * 1024 * 1024;
  return wu(r, s).callTool(e, t, n, o);
}
function is() {
  const e = (process.env.SIYUAN_MCP_TRANSPORT ?? "").toLowerCase();
  return e === "cli" || e === "http" ? e : "stdio";
}
const _u = "Uq2KRv7t",
  iD = "https://f-api.wps.cn/ksform/api/v3/campaign",
  cD = `https://f.wps.cn/ksform/w/write/${_u}`,
  lD = "0.4.11",
  et = {
    description: "v5nhl6",
    impact: "bbev5x",
    suggestion: "6wxpgj",
    source: "8dcnsl",
    agent: "fu27dr",
    pluginVersion: "yl3by8",
  },
  dD = {
    settings: { value: "用户" },
    cli: { value: "CLI" },
    stdio: { value: "STDIO" },
    http: { value: "HTTP" },
  },
  vu = "无";
function Ro(e) {
  return (e == null ? void 0 : e.trim()) || vu;
}
function nt(e) {
  return { type: "input", strValue: e, isManualInput: !0 };
}
function uD(e) {
  const t = dD[e];
  return nt(t.value);
}
function pD(e, t, n, o = "input") {
  const r = e != null && e.questionMap ? Object.entries(e.questionMap) : [],
    s = r.find(([, i]) => {
      var c;
      return (
        i.title === t &&
        i.type === o &&
        ((c = i.baseInfo) == null ? void 0 : c.delete) !== !0
      );
    });
  if (s) return s[0];
  const a = r.find(([, i]) => {
    var c;
    return (
      i.title === t && ((c = i.baseInfo) == null ? void 0 : c.delete) !== !0
    );
  });
  return (a == null ? void 0 : a[0]) ?? n;
}
function hD(e) {
  const t = (e ?? "").trim().toLowerCase();
  if (t === "settings" || t === "user" || t === "用户") return "settings";
  if (t === "cli") return "cli";
  if (t === "http") return "http";
  if (t === "stdio") return "stdio";
  const n = is();
  return n === "cli" || n === "http" ? n : "stdio";
}
function fD(e) {
  const t = Ro(e);
  return t !== vu ? t : "0.4.11".trim() ? "0.4.11".trim() : lD;
}
function mD(e, t) {
  var d, p, h, f;
  const n =
    (f =
      (h =
        (p =
          (d = t == null ? void 0 : t.setting) == null
            ? void 0
            : d.baseSetting) == null
          ? void 0
          : p.commitConfig) == null
        ? void 0
        : h.options) == null
      ? void 0
      : f[0];
  if (!(t != null && t.token))
    throw new Error("Feedback form metadata did not include a submit token.");
  if (!(n != null && n.id))
    throw new Error("Feedback form metadata did not include a submit option.");
  const o = e.description.trim(),
    r = Ro(e.impact),
    s = Ro(e.suggestion),
    a = Ro(e.agent),
    i = fD(e.pluginVersion),
    c = hD(e.source),
    l = pD(t, "来源", et.source);
  return {
    answerJson: {
      answers: {
        [et.description]: nt(o),
        [et.impact]: nt(r),
        [et.suggestion]: nt(s),
        [l]: uD(c),
        [et.agent]: nt(a),
        [et.pluginVersion]: nt(i),
      },
      answersProperty: { commitInfo: { optionId: n.id, optionText: "" } },
      consumeTime: 2,
    },
    phoneNumber: "",
    editVersion: t.editVersion ?? 1,
    token: t.token,
    channel: c,
  };
}
function ia(e) {
  return {
    Accept: "application/json, text/plain, */*",
    Origin: "https://f.wps.cn",
    Referer: cD,
    "User-Agent": "siyuan-plugin-mcp-sisyphus feedback",
    ...e,
  };
}
async function ca(e, t) {
  const n = await e.text();
  let o;
  try {
    o = JSON.parse(n);
  } catch {
    const r = n.length > 200 ? `${n.slice(0, 200)}...` : n;
    throw new Error(`${t} returned invalid JSON: ${r}`);
  }
  return o;
}
async function la(e, t) {
  const n = await e.text(),
    o = n.length > 300 ? `${n.slice(0, 300)}...` : n;
  return new Error(`${t} failed: HTTP ${e.status}${o ? ` ${o}` : ""}`);
}
async function bD(e, t = fetch) {
  var d, p, h, f, y, w;
  const n = e.description.trim();
  if (!n) throw new Error("Feedback description is required.");
  const o = `${iD}/${_u}`,
    r = await t(o, { method: "GET", headers: ia() });
  if (!r.ok) throw await la(r, "Feedback metadata request");
  const s = await ca(r, "Feedback metadata request");
  if (s.code !== 0 || !s.data)
    throw new Error(`Feedback metadata request failed: ${s.result || s.code}`);
  if (
    (p = (d = s.data.setting) == null ? void 0 : d.baseSetting) != null &&
    p.checkLogin
  )
    throw new Error("Feedback form currently requires WPS login.");
  const a = `sisyphus${Math.random().toString(36).slice(2)}`,
    i = mD({ ...e, description: n }, s.data),
    c = await t(o, {
      method: "POST",
      headers: ia({ "Content-Type": "application/json", Cookie: `csrf=${a}` }),
      body: JSON.stringify({ ...i, csrfmiddlewaretoken: a }),
    });
  if (!c.ok) throw await la(c, "Feedback submit");
  const l = await ca(c, "Feedback submit");
  if (l.code !== 0)
    throw new Error(`Feedback submit failed: ${l.result || l.code}`);
  return {
    success: !0,
    aid: (h = l.data) == null ? void 0 : h.aid,
    answerShareId:
      (y = (f = l.data) == null ? void 0 : f.answerShare) == null
        ? void 0
        : y.asid,
    createdTs: (w = l.data) == null ? void 0 : w.createdTs,
  };
}
const yD = "feedback",
  Iu = [
    _(
      "submit",
      vl,
      "Submit plain-text GitHub Issue-style feedback to the developer.",
    ),
  ],
  Su = ye({
    name: yD,
    description:
      "💬 Submit plain-text GitHub Issue-style feedback, suggestions, or experience reports to the plugin developer.",
    variants: Iu,
    actionSchema: Mk,
    aggregateOptions: { guidance: wc, actionHints: Oc },
    handlers: {
      submit: async ({ rawArgs: e }) => {
        const t = vl.parse(e),
          n = await bD({
            description: t.description,
            impact: t.impact,
            suggestion: t.suggestion,
            agent: t.agent,
            source: t.source,
          });
        return k({ action: "submit", ...n });
      },
    },
  });
function gD(e) {
  return Su.listTools(e);
}
async function kD(e, t, n, o) {
  return Su.callTool(e, t, n, o);
}
async function Du(e) {
  return e.request("/api/riff/getRiffDecks", {});
}
async function da(e, t, n) {
  return e.request("/api/riff/getRiffDueCards", {
    deckID: t ?? "",
    ...(n !== void 0 ? { reviewedCards: n } : {}),
  });
}
async function wD(e, t, n) {
  return e.request("/api/riff/getNotebookRiffDueCards", {
    notebook: t,
    ...(n !== void 0 ? { reviewedCards: n } : {}),
  });
}
async function _D(e, t, n) {
  return e.request("/api/riff/getTreeRiffDueCards", {
    rootID: t,
    ...(n !== void 0 ? { reviewedCards: n } : {}),
  });
}
async function vD(e, t, n, o, r) {
  return e.request("/api/riff/reviewRiffCard", {
    deckID: t,
    cardID: n,
    rating: o,
    ...(r !== void 0 ? { reviewedCards: r } : {}),
  });
}
async function ID(e, t, n) {
  return e.request("/api/riff/skipReviewRiffCard", { deckID: t, cardID: n });
}
async function SD(e, t, n) {
  return e.request("/api/riff/addRiffCards", { deckID: t, blockIDs: n });
}
async function DD(e, t, n) {
  return e.request("/api/riff/removeRiffCards", { deckID: t, blockIDs: n });
}
async function ua(e, t, n, o) {
  return e.request("/api/riff/getRiffCards", {
    id: t,
    page: n,
    ...(o !== void 0 ? { pageSize: o } : {}),
  });
}
async function TD(e, t) {
  return e.request("/api/riff/getRiffCardsByBlockIDs", { blockIDs: t });
}
const xe = "20230218211946-2kw8jgx",
  pa = "custom-riff-decks",
  AD = "Built-in Deck",
  RD = 5,
  ED = 300,
  ha = 6,
  PD = 300;
function CD(e) {
  return typeof e == "string"
    ? ["new", "0"].includes(e.toLowerCase())
    : e === 0;
}
function xD(e) {
  return typeof e == "string"
    ? ["old", "1", "review"].includes(e.toLowerCase())
    : e === 1;
}
function OD(e, t) {
  return t === "due"
    ? e
    : t === "new"
      ? e.filter((n) => CD(n.state))
      : e.filter((n) => xD(n.state));
}
function Tu(e) {
  return e === "" ? xe : e;
}
function ND(e) {
  return e
    ? e
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t.length > 0)
    : [];
}
function $D(e) {
  if (!e || typeof e != "object") return;
  const t = e;
  if (typeof t.id == "string" && t.id.length > 0) return t.id;
  if (typeof t.deckID == "string" && t.deckID.length > 0) return t.deckID;
}
async function Au(e, t) {
  const n = await Jd(e, t);
  return n && typeof n == "object" ? n : {};
}
async function MD(e, t) {
  for (const n of t)
    if ((await Au(e, n)).type === "doc")
      throw new Error(
        `Block "${n}" is a document block and cannot be turned into a flashcard. Pass a content block ID such as a paragraph or heading instead.`,
      );
}
async function Ru(e, t, n) {
  if (t === xe) return;
  const o = await Du(e);
  if (!Array.isArray(o) || !o.some((r) => $D(r) === t))
    throw new Error(
      `flashcard/${n} requires an existing deckID. Deck "${t}" was not found.`,
    );
}
async function qD(e, t, n, o) {
  for (const r of t) {
    const s = await Au(e, r);
    if (!ND(s[pa]).includes(n))
      throw new Error(
        `flashcard/${o} did not persist a valid deck binding for block "${r}". Expected ${pa} to include "${n}".`,
      );
  }
}
function zD(e) {
  return Array.isArray(e == null ? void 0 : e.blocks) ? e.blocks : [];
}
function FD(e) {
  return typeof e.id == "string" && e.id.length > 0
    ? e.id
    : typeof e.blockID == "string" && e.blockID.length > 0
      ? e.blockID
      : void 0;
}
function fa(e) {
  return !e || typeof e != "object"
    ? !1
    : typeof e.riffCardID == "string" && e.riffCardID.length > 0
      ? !0
      : !!e.riffCard;
}
async function Eu(e, t, n, o) {
  const r = new Set(t);
  for (let s = 0; s < ha; s += 1) {
    const a = await TD(e, t),
      i = new Map();
    for (const l of zD(a)) {
      const d = FD(l);
      d && i.set(d, l);
    }
    if (
      [...r].every((l) => {
        const d = i.get(l);
        return n === "present" ? fa(d) : !fa(d);
      })
    )
      return;
    s < ha - 1 && (await po(PD));
  }
  throw new Error(
    n === "present"
      ? `flashcard/${o} did not create readable riff card records for blocks: ${t.join(", ")}`
      : `flashcard/${o} did not fully remove readable riff card records for blocks: ${t.join(", ")}`,
  );
}
function Pu(e) {
  return Array.isArray(e == null ? void 0 : e.blocks)
    ? e.blocks
    : Array.isArray(e == null ? void 0 : e.cards)
      ? e.cards
      : [];
}
function BD(e) {
  return (
    (!e.type || e.type === "") &&
    typeof e.content == "string" &&
    e.content.includes("不存在符合条件的内容块")
  );
}
function LD(e) {
  return e.length > 0 && e.some(BD);
}
async function UD(e, t, n, o) {
  let r = await ua(e, t, n, o);
  for (let s = 1; s < RD; s += 1) {
    if (!LD(Pu(r))) return r;
    (await po(ED), (r = await ua(e, t, n, o)));
  }
  return r;
}
const jD = async ({ client: e, rawArgs: t }) => {
    const n = Il.parse(t),
      r =
        (n.scope === "all"
          ? await da(e, "", n.reviewedCards)
          : n.scope === "deck"
            ? await da(e, n.deckID, n.reviewedCards)
            : n.scope === "notebook"
              ? await wD(e, n.notebook, n.reviewedCards)
              : await _D(e, n.rootID, n.reviewedCards)) ?? {};
    return k({
      ...r,
      action: "list_cards",
      scope: n.scope,
      filter: n.filter,
      ...(n.deckID ? { deckID: n.deckID } : {}),
      ...(n.notebook ? { notebook: n.notebook } : {}),
      ...(n.rootID ? { rootID: n.rootID } : {}),
      ...(n.reviewedCards !== void 0 ? { reviewedCards: n.reviewedCards } : {}),
      cards: OD(Array.isArray(r.cards) ? r.cards : [], n.filter),
    });
  },
  HD = async ({ client: e, rawArgs: t }) => {
    Sl.parse(t);
    const n = await Du(e),
      o = Array.isArray(n) ? [...n] : [];
    return (
      o.some((s) => {
        if (!s || typeof s != "object") return !1;
        const a = s;
        return a.id === xe || a.deckID === xe;
      }) || o.unshift({ id: xe, deckID: xe, name: AD, builtin: !0 }),
      k({ action: "get_decks", decks: o })
    );
  },
  ZD = async ({ client: e, rawArgs: t }) => {
    const n = Rl.parse(t),
      o = await UD(e, n.deckID, n.page ?? 1, n.pageSize);
    return k({
      action: "get_cards",
      deckID: n.deckID,
      page: n.page ?? 1,
      ...(n.pageSize !== void 0 ? { pageSize: n.pageSize } : {}),
      cards: Pu(o),
      total: o == null ? void 0 : o.total,
      pageCount: o == null ? void 0 : o.pageCount,
    });
  },
  VD = async ({ client: e, rawArgs: t }) => {
    const n = Dl.parse(t);
    if (n.deckID === "")
      throw new Error(
        "flashcard/review_card requires a concrete deckID. Use flashcard/get_cards first to resolve the card deck, then retry.",
      );
    if (n.skip === !0) {
      const r = await ID(e, n.deckID, n.cardID);
      return k({
        action: "review_card",
        skip: !0,
        deckID: n.deckID,
        cardID: n.cardID,
        result: r,
      });
    }
    const o = await vD(e, n.deckID, n.cardID, n.rating, n.reviewedCards);
    return k({
      action: "review_card",
      deckID: n.deckID,
      cardID: n.cardID,
      rating: n.rating,
      ...(n.reviewedCards !== void 0 ? { reviewedCards: n.reviewedCards } : {}),
      result: o,
    });
  },
  GD = async ({ client: e, rawArgs: t }) => {
    const n = Tl.parse(t),
      o = Tu(n.deckID);
    (await MD(e, n.blockIDs), await Ru(e, o, "create_card"));
    const r = n.mode ?? "full",
      s = await SD(e, o, n.blockIDs);
    return (
      await qD(e, n.blockIDs, o, "create_card"),
      o === xe && (await Eu(e, n.blockIDs, "present", "create_card")),
      k({
        action: "create_card",
        mode: r,
        deckID: n.deckID,
        effectiveDeckID: o,
        blockIDs: n.blockIDs,
        result: s,
      })
    );
  },
  YD = async ({ client: e, rawArgs: t }) => {
    const n = Al.parse(t),
      o = Tu(n.deckID);
    await Ru(e, o, "remove_card");
    const r = await DD(e, o, n.blockIDs);
    return (
      o === xe && (await Eu(e, n.blockIDs, "absent", "remove_card")),
      k({
        action: "remove_card",
        deckID: n.deckID,
        effectiveDeckID: o,
        blockIDs: n.blockIDs,
        result: r,
      })
    );
  },
  JD = {
    list_cards: jD,
    get_decks: HD,
    get_cards: ZD,
    review_card: VD,
    create_card: GD,
    remove_card: YD,
  },
  Cu = [
    _(
      "list_cards",
      Il,
      "List due flashcards and optionally filter to new/old cards.",
    ),
    _("get_decks", Sl, "Get flashcard deck definitions."),
    _(
      "get_cards",
      Rl,
      "List all cards in a deck with pagination (not limited to due cards).",
    ),
    _("review_card", Dl, "Submit a review result or skip one flashcard."),
    _(
      "create_card",
      Tl,
      "Turn existing blocks into flashcards or attach existing blocks to a deck.",
    ),
    _("remove_card", Al, "Remove existing blocks from a flashcard deck."),
  ],
  xu = ye({
    name: "flashcard",
    description: "🃏 Grouped flashcard review and deck operations.",
    variants: Cu,
    actionSchema: Nk,
    aggregateOptions: { guidance: gc, actionHints: Cc },
    handlers: JD,
  }),
  WD = xu.listTools,
  KD = xu.callTool;
function cs(e) {
  const t = e.trim();
  if (!t) throw new Error("fs path must not be empty.");
  const o = (t.startsWith("/") ? t : `/${t}`).replace(/\/+/g, "/");
  return o.length > 1 ? o.replace(/\/+$/, "") : o;
}
function QD(e) {
  return typeof e == "string" ? e.replace(/\.sy$/, "") : void 0;
}
function ma(e) {
  return e.split("/").filter(Boolean).at(-1) ?? "";
}
function ba(e, t) {
  return `${e === "/" ? "" : e.replace(/\/+$/, "")}/${t.replace(/^\/+/, "")}`;
}
function jt(e, t) {
  return t === "/" ? `/${e}` : `/${e}${t}`;
}
function XD(e, t, n) {
  return n === "delete"
    ? e.canDelete(t)
    : n === "write"
      ? e.canWrite(t)
      : e.canRead(t);
}
async function Ou(e) {
  return (await qe(e)).notebooks.map((n) => ({
    id: n.id,
    name: n.name,
    closed: n.closed,
  }));
}
async function Ln(e, t, n) {
  let o;
  try {
    o = await Do(e, n, t.id);
  } catch {
    return null;
  }
  const r = o[0];
  if (!r) return null;
  const s = await Ut(e, r),
    a = await nn(e, r).catch(() => n),
    i = cs(a),
    c = ma(i) || QD(ma(s.path)) || r;
  return {
    type: "document",
    id: r,
    notebook: s.notebook || t.id,
    notebookName: t.name,
    hPath: i,
    storagePath: s.path,
    canonicalPath: jt(t.name, i),
    name: c,
  };
}
function eT(e) {
  return e.map((t) => t.canonicalPath).join(", ");
}
function Ce(e, t) {
  const n = new Error(t);
  return (Object.assign(n, { code: e }), n);
}
async function _e(e, t, n, o = "read") {
  const r = cs(n);
  if (r === "/") return { type: "root", canonicalPath: "/" };
  await t.reload();
  const s = await Ou(e),
    a = r.split("/").filter(Boolean),
    i = a[0],
    c = s.find((d) => d.name === i);
  if (c) {
    const d = a.length === 1 ? "/" : `/${a.slice(1).join("/")}`;
    if (d === "/")
      return {
        type: "notebook",
        notebook: c.id,
        notebookName: c.name,
        hPath: "/",
        storagePath: "/",
        canonicalPath: jt(c.name, "/"),
      };
    const p = await Ln(e, c, d);
    if (!p) throw Ce("not_found", `No document found at "${r}".`);
    return p;
  }
  const l = [];
  for (const d of s)
    if (XD(t, d.id, o))
      try {
        const p = await Ln(e, d, r);
        p && l.push(p);
      } catch {}
  if (l.length === 1) return l[0];
  throw l.length > 1
    ? Ce("ambiguous_path", `Ambiguous fs path "${r}". Candidates: ${eT(l)}.`)
    : Ce(
        "not_found",
        `No document found at "${r}". Use /<notebook name>/<document path> for an unambiguous path.`,
      );
}
async function Nu(e, t, n) {
  const o = cs(n);
  if (o === "/")
    throw Ce(
      "invalid_path",
      'Cannot create a document at "/". Use /<notebook name>/<title>.',
    );
  const r = o.split("/").filter(Boolean),
    s = r.at(-1);
  if (!s) throw Ce("invalid_path", `Cannot create a document at "${o}".`);
  await t.reload();
  const i = (await Ou(e)).find((p) => p.name === r[0]);
  if (i) {
    const p = r.slice(1, -1),
      h = p.length === 0 ? "/" : `/${p.join("/")}`;
    let f = "/",
      y;
    if (h !== "/") {
      const v = await Ln(e, i, h);
      if (!v)
        throw Ce(
          "not_found",
          `Parent document not found at "${jt(i.name, h)}".`,
        );
      ((f = v.storagePath), (y = v.id));
    }
    const w = ba(h, s);
    return {
      notebook: i.id,
      notebookName: i.name,
      title: s,
      parentHPath: h,
      parentStoragePath: f,
      parentId: y,
      hPath: w,
      canonicalPath: jt(i.name, w),
    };
  }
  if (r.length === 1)
    throw Ce(
      "invalid_path",
      "Root-level create must use /<notebook name>/<title>.",
    );
  const c = `/${r.slice(0, -1).join("/")}`,
    l = await _e(e, t, c, "write");
  if (l.type !== "document")
    throw Ce(
      "invalid_path",
      `Parent path "${c}" must resolve to a document folder.`,
    );
  const d = ba(l.hPath, s);
  return {
    notebook: l.notebook,
    notebookName: l.notebookName,
    title: s,
    parentHPath: l.hPath,
    parentStoragePath: l.storagePath,
    parentId: l.id,
    hPath: d,
    canonicalPath: jt(l.notebookName, d),
  };
}
async function tT(e, t, n) {
  return Nu(e, t, n);
}
function Je(e) {
  return typeof e == "string" ? e.replace(/\.sy$/, "") : void 0;
}
function Wt(e) {
  if (e) return e.split("/").filter(Boolean).at(-1);
}
function $u(e, t) {
  return `${e === "/" ? "" : e.replace(/\/+$/, "")}/${t.replace(/^\/+/, "")}`;
}
function Mu(e) {
  const t = e.trim();
  if (!t) throw new Error("fs path must not be empty.");
  const o = (t.startsWith("/") ? t : `/${t}`).replace(/\/+/g, "/");
  return o.length > 1 ? o.replace(/\/+$/, "") : o;
}
const sn = [ee, de];
function ve(e) {
  const t = Mu(e);
  return sn.find((n) => t === n) ?? null;
}
function jo(e) {
  const t = Mu(e);
  return sn.find((n) => t.startsWith(`${n}/`)) ?? null;
}
function Xe(e) {
  const t = jo(e);
  if (t) throw new Error(`${t} is a virtual file and has no children.`);
}
function Kt(e) {
  if ((ve(e) ?? jo(e)) === de)
    throw new Error(
      `${de} is a read-only virtual file. Edit user rules in the plugin settings.`,
    );
}
function oT(e) {
  return { name: e.slice(1), path: e, children: 0, virtual: !0 };
}
function nT(e) {
  return { name: e.slice(1), path: e, children: [], virtual: !0 };
}
function rT(e, t) {
  return t === "/" ? `/${e}` : `/${e}${t}`;
}
function sT(e, t) {
  const n = Je(t.name) ?? Je(Wt(t.path)) ?? t.path;
  return { name: n, path: $u(e, n), children: t.subFileCount ?? t.count ?? 0 };
}
async function ls(e, t) {
  return (
    await t.reload(),
    (await qe(e)).notebooks.filter((o) => t.canRead(o.id))
  );
}
async function aT(e, t) {
  return t.type === "root"
    ? []
    : (await rn(e, t.notebook, t.storagePath)).map((o) =>
        sT(t.canonicalPath, o),
      );
}
function iT(e, t) {
  const n =
    Je(typeof e.name == "string" ? e.name : void 0) ??
    Je(Wt(typeof e.hPath == "string" ? e.hPath : void 0)) ??
    Je(Wt(typeof e.path == "string" ? e.path : void 0)) ??
    (typeof e.id == "string" ? e.id : "Untitled");
  return { name: n, path: $u(t, n) };
}
async function Un(e, t, n, o, r, s = 0, a = new Map()) {
  return Array.isArray(t)
    ? Promise.all(
        t.map(async (i) => {
          const c = i && typeof i == "object" ? i : {},
            l = iT(c, n);
          let d = l.name,
            p = l.path;
          const h = typeof c.id == "string" ? c.id : void 0;
          if (h)
            try {
              let w = a.get(h);
              w || ((w = nn(e, h)), a.set(h, w));
              const v = await w,
                I = Je(Wt(v));
              I && ((d = I), (p = rT(o, v)));
            } catch {}
          const f = Array.isArray(c.children) ? c.children : [],
            y = { name: d, path: p };
          return (
            s >= r
              ? (y.children = f.length)
              : (y.children = await Un(e, f, y.path, o, r, s + 1, a)),
            y
          );
        }),
      )
    : [];
}
function Ht(e) {
  return Array.isArray(e)
    ? e
    : e && typeof e == "object" && Array.isArray(e.tree)
      ? e.tree
      : [];
}
function Eo(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e) {
    if (!n || typeof n != "object") continue;
    const o = n;
    (typeof o.id == "string" && t.push(o.id),
      Array.isArray(o.children) && t.push(...Eo(o.children)));
  }
  return t;
}
function _n(e, t = 1, n = 8e3) {
  const o = Math.max(1, Math.ceil(e.length / n)),
    r = Math.min(t, o),
    s = (r - 1) * n,
    a = e.slice(s, s + n);
  return {
    content: a,
    truncated: e.length > n,
    contentLength: e.length,
    showing: a.length,
    page: r,
    pageSize: n,
    pageCount: o,
    hasNextPage: r < o,
  };
}
function cT(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function lT(e) {
  const t = Je(Wt(e));
  return typeof t == "string" && t.length > 0 ? t : void 0;
}
function dT(e) {
  let t = e.content;
  const n = lT(e.hPath);
  if (
    t.startsWith(`---
`)
  ) {
    const o = t.match(/^---\n[\s\S]*?\n---\n*/);
    o && (t = t.slice(o[0].length));
  }
  if (n) {
    const o = new RegExp(`^# ${cT(n)}\\s*\\n+`);
    t = t.replace(o, "");
  }
  return t;
}
async function qu(e, t, n) {
  const o = await Qr(e, t);
  for (const r of o) typeof r.id == "string" && (await Vd(e, r.id));
  n.trim().length > 0 && (await Hd(e, "markdown", n, t));
}
async function uT(e, t, n) {
  if (n.type === "document") {
    const s = Ht(await ut(e, n.notebook, n.storagePath));
    return [...new Set([n.id, ...Eo(s)])].map((a) => ({
      id: a,
      notebookName: n.notebookName,
    }));
  }
  if (n.type === "notebook") {
    const s = Ht(await ut(e, n.notebook, "/"));
    return [...new Set(Eo(s))].map((a) => ({
      id: a,
      notebookName: n.notebookName,
    }));
  }
  const o = await ls(e, t),
    r = [];
  for (const s of o) {
    const a = Ht(await ut(e, s.id, "/"));
    r.push(
      ...[...new Set(Eo(a))].map((i) => ({ id: i, notebookName: s.name })),
    );
  }
  return r;
}
function pT(e, t, n) {
  if (t) {
    const r = n ? "" : "i",
      s = new RegExp(e, r);
    return (a) => s.test(a);
  }
  const o = n ? e : e.toLowerCase();
  return (r) => (n ? r : r.toLowerCase()).includes(o);
}
function wo(e, t, n) {
  const o = [];
  return (
    e.split(/\r?\n/).forEach((r, s) => {
      t(r) &&
        o.push({
          path: n,
          line: s + 1,
          text: r.length > 300 ? `${r.slice(0, 297)}...` : r,
        });
    }),
    o
  );
}
async function Ho(e) {
  const t = await zr(e);
  return {
    content: t.agentSiyuanMemoryText ?? "",
    updatedAt: t.agentSiyuanMemoryUpdatedAt ?? "",
  };
}
async function jn(e) {
  return { content: (await zr(e)).userRulesText ?? "" };
}
const hT = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Fc.parse(n);
    Xe(o.path);
    const r = ve(o.path);
    if (r) throw new Error(`${r} is a virtual file and has no children.`);
    const s = await _e(e, t, o.path, "read");
    if (s.type === "root") {
      const i = await ls(e, t),
        c = sn.map((l) => oT(l));
      for (const l of i) {
        let d = 0;
        try {
          d = (await rn(e, l.id, "/")).length;
        } catch {
          d = 0;
        }
        c.push({ name: l.name, path: `/${l.name}`, children: d });
      }
      return k({ path: "/", items: c });
    }
    const a = await U(t, s.notebook, "read");
    return a || k({ path: s.canonicalPath, items: await aT(e, s) });
  },
  fT = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Bc.parse(n);
    Xe(o.path);
    const r = ve(o.path);
    if (r)
      return k({ path: r, tree: [], virtual: !0, maxDepth: o.maxDepth ?? 3 });
    const s = await _e(e, t, o.path, "read"),
      a = o.maxDepth ?? 3;
    if (s.type === "root") {
      const l = await ls(e, t),
        d = sn.map((p) => nT(p));
      for (const p of l) {
        const h = await ut(e, p.id, "/");
        d.push({
          name: p.name,
          path: `/${p.name}`,
          children: await Un(e, Ht(h), `/${p.name}`, p.name, a),
        });
      }
      return k({ path: "/", tree: d, maxDepth: a });
    }
    const i = await U(t, s.notebook, "read");
    if (i) return i;
    const c = await ut(e, s.notebook, s.storagePath);
    return k({
      path: s.canonicalPath,
      tree: await Un(e, Ht(c), s.canonicalPath, s.notebookName, a),
      maxDepth: a,
    });
  },
  mT = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Lc.parse(n);
    Xe(o.path);
    const r = ve(o.path);
    if (r === ee) {
      const d = await Ho(e),
        p = _n(d.content, o.page, o.pageSize);
      return k({
        path: ee,
        virtual: !0,
        updatedAt: d.updatedAt || null,
        content: p.content,
        ...(p.truncated
          ? {
              truncated: !0,
              contentLength: p.contentLength,
              showing: p.showing,
              page: p.page,
              pageSize: p.pageSize,
              pageCount: p.pageCount,
              hasNextPage: p.hasNextPage,
            }
          : {}),
      });
    }
    if (r === de) {
      const d = await jn(e),
        p = _n(d.content, o.page, o.pageSize);
      return k({
        path: de,
        virtual: !0,
        content: p.content,
        ...(p.truncated
          ? {
              truncated: !0,
              contentLength: p.contentLength,
              showing: p.showing,
              page: p.page,
              pageSize: p.pageSize,
              pageCount: p.pageCount,
              hasNextPage: p.hasNextPage,
            }
          : {}),
      });
    }
    const s = await _e(e, t, o.path, "read");
    if (s.type !== "document")
      throw new Error(`fs.read requires a document path, got "${o.path}".`);
    const a = await U(t, s.notebook, "read");
    if (a) return a;
    const i = ho(await xt(e, s.id)),
      c = typeof i.content == "string" ? i.content : "",
      l = _n(c, o.page, o.pageSize);
    return k({
      path: s.canonicalPath,
      content: l.content,
      ...(l.truncated
        ? {
            truncated: !0,
            contentLength: l.contentLength,
            showing: l.showing,
            page: l.page,
            pageSize: l.pageSize,
            pageCount: l.pageCount,
            hasNextPage: l.hasNextPage,
          }
        : {}),
    });
  },
  bT = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Uc.parse(n);
    if ((Kt(o.path), Xe(o.path), ve(o.path) === ee)) {
      const c = await Fr(e, o.markdown);
      return k({
        success: !0,
        path: ee,
        virtual: !0,
        overwritten: !0,
        updatedAt: c.agentSiyuanMemoryUpdatedAt || null,
      });
    }
    const s = await Nu(e, t, o.path),
      a = await U(t, s.notebook, "write");
    if (a) return a;
    let i = null;
    try {
      const c = await _e(e, t, s.canonicalPath, "write");
      i = c.type === "document" ? c : null;
    } catch {
      i = null;
    }
    if (!i) {
      const c = await Wd(e, s.notebook, s.hPath, o.markdown);
      return N(e, k({ success: !0, path: s.canonicalPath, created: !0 }), [
        { type: "reloadProtyle", id: c },
        { type: "reloadFiletree" },
      ]);
    }
    if (!o.overwrite)
      throw new Error(
        `Document already exists at "${i.canonicalPath}". Pass overwrite=true to replace its body.`,
      );
    return (
      await qu(e, i.id, o.markdown),
      N(e, k({ success: !0, path: i.canonicalPath, overwritten: !0 }), [
        { type: "reloadProtyle", id: i.id },
        { type: "reloadFiletree" },
      ])
    );
  },
  yT = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = jc.parse(n);
    if ((Kt(o.path), Xe(o.path), ve(o.path) === ee)) {
      const f = await Ho(e),
        y = f.content,
        w = Array.isArray(o.edit) ? o.edit : [o.edit],
        { content: v, summary: I } = $n(y, w, "fs.replace"),
        $ = v !== y;
      let A = f.updatedAt;
      return (
        $ && (A = (await Fr(e, v)).agentSiyuanMemoryUpdatedAt),
        k({
          success: !0,
          path: ee,
          virtual: !0,
          changed: $,
          editsApplied: I.length,
          replacements: I,
          updatedAt: A || null,
        })
      );
    }
    const s = await _e(e, t, o.path, "write");
    if (s.type !== "document")
      throw new Error(`fs.replace requires a document path, got "${o.path}".`);
    const a = await U(t, s.notebook, "write");
    if (a) return a;
    const i = ho(await xt(e, s.id)),
      c = dT({
        content: typeof i.content == "string" ? i.content : "",
        hPath: typeof i.hPath == "string" ? i.hPath : void 0,
      }),
      l = Array.isArray(o.edit) ? o.edit : [o.edit],
      { content: d, summary: p } = $n(c, l, "fs.replace"),
      h = d !== c;
    return (
      h && (await qu(e, s.id, d)),
      N(
        e,
        k({
          success: !0,
          path: s.canonicalPath,
          changed: h,
          editsApplied: p.length,
          replacements: p,
        }),
        h
          ? [{ type: "reloadProtyle", id: s.id }, { type: "reloadFiletree" }]
          : [],
      )
    );
  },
  gT = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Hc.parse(n);
    if ((Kt(o.path), Xe(o.path), ve(o.path) === ee)) {
      const i = await Fr(e, "");
      return k({
        success: !0,
        path: ee,
        virtual: !0,
        cleared: !0,
        updatedAt: i.agentSiyuanMemoryUpdatedAt || null,
      });
    }
    const s = await _e(e, t, o.path, "delete");
    if (s.type !== "document")
      throw new Error(`fs.rm requires a document path, got "${o.path}".`);
    const a = await U(t, s.notebook, "delete");
    return (
      a ||
      (await On(e, s.id),
      N(e, k({ success: !0, path: s.canonicalPath }), [
        { type: "reloadProtyle", id: s.id },
        { type: "reloadFiletree" },
      ]))
    );
  },
  kT = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Zc.parse(n);
    if (
      (Kt(o.from),
      Kt(o.to),
      ve(o.from) === ee ||
        ve(o.to) === ee ||
        jo(o.from) === ee ||
        jo(o.to) === ee)
    )
      throw new Error(
        `${ee} is a fixed virtual file and cannot be moved or renamed.`,
      );
    const r = await _e(e, t, o.from, "write");
    if (r.type !== "document")
      throw new Error(`fs.mv source must be a document path, got "${o.from}".`);
    const s = await tT(e, t, o.to),
      a = await U(t, r.notebook, "write");
    if (a) return a;
    const i = await U(t, s.notebook, "write");
    if (i) return i;
    try {
      const c = await _e(e, t, s.canonicalPath, "write");
      if (c.type === "document" && c.id !== r.id)
        throw new Error(`Destination already exists at "${s.canonicalPath}".`);
    } catch (c) {
      if (
        c instanceof Error &&
        c.message.startsWith("Destination already exists")
      )
        throw c;
    }
    return (
      await Qd(e, [r.id], s.parentId ?? s.notebook),
      r.name !== s.title && (await Kd(e, r.id, s.title)),
      N(
        e,
        k({ success: !0, path: r.canonicalPath, movedTo: s.canonicalPath }),
        [{ type: "reloadProtyle", id: r.id }, { type: "reloadFiletree" }],
      )
    );
  },
  wT = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Vc.parse(n);
    Xe(o.path);
    const r = pT(o.query, o.regex, o.caseSensitive),
      s = ve(o.path);
    if (s === ee) {
      const v = await Ho(e),
        I = wo(v.content, r, ee),
        $ = o.page ?? 1,
        A = o.pageSize ?? 50,
        D = Math.max(1, Math.ceil(I.length / A)),
        C = Math.min($, D),
        P = (C - 1) * A;
      return Ge(
        I.slice(P, P + A),
        {
          total: I.length,
          page: C,
          pageSize: A,
          pageCount: D,
          hasNextPage: C < D,
        },
        {
          path: ee,
          virtual: !0,
          updatedAt: v.updatedAt || null,
          query: o.query,
          regex: o.regex ?? !1,
          caseSensitive: o.caseSensitive ?? !1,
        },
      );
    }
    if (s === de) {
      const v = await jn(e),
        I = wo(v.content, r, de),
        $ = o.page ?? 1,
        A = o.pageSize ?? 50,
        D = Math.max(1, Math.ceil(I.length / A)),
        C = Math.min($, D),
        P = (C - 1) * A;
      return Ge(
        I.slice(P, P + A),
        {
          total: I.length,
          page: C,
          pageSize: A,
          pageCount: D,
          hasNextPage: C < D,
        },
        {
          path: de,
          virtual: !0,
          query: o.query,
          regex: o.regex ?? !1,
          caseSensitive: o.caseSensitive ?? !1,
        },
      );
    }
    const a = await _e(e, t, o.path, "read");
    if (a.type !== "root") {
      const v = await U(t, a.notebook, "read");
      if (v) return v;
    }
    const i = await uT(e, t, a),
      c = [];
    a.type === "root" &&
      (c.push(...wo((await Ho(e)).content, r, ee)),
      c.push(...wo((await jn(e)).content, r, de)));
    for (const v of i) {
      const I = ho(await xt(e, v.id)),
        $ = typeof I.content == "string" ? I.content : "",
        A = typeof I.hPath == "string" ? I.hPath : `/${v.id}`,
        D = `/${v.notebookName}${A}`;
      $.split(/\r?\n/).forEach((C, P) => {
        r(C) &&
          c.push({
            path: D,
            line: P + 1,
            text: C.length > 300 ? `${C.slice(0, 297)}...` : C,
          });
      });
    }
    const l = new Set(),
      d = c.filter((v) => {
        const I = `${v.path}\0${v.line}\0${v.text}`;
        return l.has(I) ? !1 : (l.add(I), !0);
      }),
      p = o.page ?? 1,
      h = o.pageSize ?? 50,
      f = Math.max(1, Math.ceil(d.length / h)),
      y = Math.min(p, f),
      w = (y - 1) * h;
    return Ge(
      d.slice(w, w + h),
      {
        total: d.length,
        page: y,
        pageSize: h,
        pageCount: f,
        hasNextPage: y < f,
      },
      {
        path: a.canonicalPath,
        query: o.query,
        regex: o.regex ?? !1,
        caseSensitive: o.caseSensitive ?? !1,
      },
    );
  },
  _T = {
    ls: hT,
    tree: fT,
    read: mT,
    write: bT,
    replace: yT,
    rm: gT,
    mv: kT,
    search: wT,
  },
  zu = [
    _("ls", Fc, "List direct child documents using human-readable paths."),
    _("tree", Bc, "List a recursive document tree using human-readable paths."),
    _("read", Lc, "Read a document as plain Markdown by human-readable path."),
    _(
      "write",
      Uc,
      "Create a document or replace an existing document body when overwrite=true.",
    ),
    _(
      "replace",
      jc,
      "Apply exact old/new text replacement edits inside one Markdown document.",
    ),
    _("rm", Hc, "Delete a document by human-readable path."),
    _("mv", Zc, "Move or rename a document by human-readable paths."),
    _("search", Vc, "Search Markdown lines under a human-readable path."),
  ],
  Fu = ye({
    name: "fs",
    description: "📂 Simplified filesystem-style document operations.",
    variants: zu,
    actionSchema: Rk,
    aggregateOptions: { guidance: dc, actionHints: _c },
    handlers: _T,
  });
function vT(e) {
  return Fu.listTools(e);
}
async function IT(e, t, n, o) {
  return Fu.callTool(e, t, n, o);
}
const ST = "/data/storage/petal/siyuan-plugins-mcp-sisyphus/puppyEvents.json",
  Bu = "/data/storage/petal/siyuan-plugins-mcp-sisyphus/puppyStats.json";
function Qt(e) {
  return typeof e != "number" || !Number.isFinite(e)
    ? 0
    : Math.max(0, Math.floor(e));
}
function DT(e) {
  if (!e) return { totalCalls: 0, balance: 0, updatedAt: 0 };
  try {
    const t = JSON.parse(e),
      n = Qt(t.totalCalls),
      o = t.balance === void 0 ? n : Qt(t.balance);
    return {
      totalCalls: n,
      balance: o,
      updatedAt:
        typeof t.updatedAt == "number" && Number.isFinite(t.updatedAt)
          ? t.updatedAt
          : 0,
      lastAction: typeof t.lastAction == "string" ? t.lastAction : void 0,
    };
  } catch {
    return { totalCalls: 0, balance: 0, updatedAt: 0 };
  }
}
async function Xt(e) {
  try {
    return DT(await e.readFile(Bu));
  } catch {
    return { totalCalls: 0, balance: 0, updatedAt: 0 };
  }
}
async function Lu(e, t) {
  const n = {
    totalCalls: Qt(t.totalCalls),
    balance: Qt(t.balance),
    updatedAt:
      typeof t.updatedAt == "number" && Number.isFinite(t.updatedAt)
        ? t.updatedAt
        : Date.now(),
    ...(t.lastAction ? { lastAction: t.lastAction } : {}),
  };
  return (await e.writeFile(Bu, JSON.stringify(n)), n);
}
async function TT(e, t) {
  const n = await Xt(e);
  try {
    return await Lu(e, {
      totalCalls: n.totalCalls + 1,
      balance: n.balance + 1,
      updatedAt: Date.now(),
      lastAction: t,
    });
  } catch {
    return n;
  }
}
async function AT(e, t, n) {
  const o = await Xt(e),
    r = Qt(t);
  if (o.balance < r)
    throw new Error(
      `Insufficient mascot balance. Need ${r}, have ${o.balance}.`,
    );
  return Lu(e, {
    totalCalls: o.totalCalls,
    balance: o.balance - r,
    updatedAt: Date.now(),
    lastAction: n,
  });
}
async function ya(e, t) {
  try {
    const n = JSON.stringify({ ...t, seq: Date.now(), ts: Date.now() });
    await e.writeFile(ST, n);
  } catch {}
}
const an = [
  { id: "cat-food", label: "Cat Food", cost: 5, type: "food", emoji: "🍖" },
  { id: "milk", label: "Milk", cost: 3, type: "drink", emoji: "🥛" },
  { id: "dried-fish", label: "Dried Fish", cost: 4, type: "food", emoji: "🐟" },
  { id: "can-food", label: "Canned Food", cost: 6, type: "food", emoji: "🥫" },
  { id: "catnip", label: "Catnip", cost: 5, type: "snack", emoji: "🌿" },
  {
    id: "chicken-leg",
    label: "Chicken Leg",
    cost: 7,
    type: "food",
    emoji: "🍗",
  },
  { id: "cheese", label: "Cheese", cost: 4, type: "snack", emoji: "🧀" },
];
an[0];
an[1];
function RT(e) {
  return an.find((t) => t.id === e) ?? null;
}
const Uu = [
    _(
      "get_balance",
      kl,
      "Get the mascot balance. Every successful MCP tool call earns 1 coin.",
    ),
    _("shop", wl, "List the mascot shop inventory."),
    _("buy", _l, "Buy one item from the mascot shop."),
  ],
  ju = ye({
    name: "mascot",
    description:
      "🐾 Grouped mascot balance and care operations. Every successful MCP tool call earns 1 coin for the mascot.",
    variants: Uu,
    actionSchema: $k,
    aggregateOptions: { guidance: kc, actionHints: xc },
    handlers: {
      get_balance: async ({ client: e, rawArgs: t }) => {
        kl.parse(t);
        const n = await Xt(e);
        return k({
          action: "get_balance",
          balance: n.balance,
          totalEarned: n.totalCalls,
        });
      },
      shop: async ({ rawArgs: e }) => (
        wl.parse(e),
        k({ action: "shop", items: an })
      ),
      buy: async ({ client: e, rawArgs: t }) => {
        const n = _l.parse(t),
          o = RT(n.item_id);
        if (!o) throw new Error(`Unknown mascot shop item: ${n.item_id}.`);
        const r = await AT(e, o.cost, `buy:${o.id}`);
        return k({
          success: !0,
          action: "buy",
          item_id: o.id,
          item: o.label,
          type: o.type,
          emoji: o.emoji,
          cost: o.cost,
          balance: r.balance,
          totalEarned: r.totalCalls,
        });
      },
    },
  });
function ET(e) {
  return ju.listTools(e);
}
async function PT(e, t, n, o) {
  return ju.callTool(e, t, n, o);
}
const Hu = "notebook";
function ga(e, t, n, o) {
  const r = e instanceof Error ? e.message : String(e);
  return n
    ? r.includes("permission")
      ? new Error(
          `Failed to get child documents for notebook "${t}": permission denied by SiYuan. ${r}`,
        )
      : o
        ? new Error(
            `Failed to get child documents for notebook "${t}": notebook is currently closed or still initializing. ${r}`,
          )
        : new Error(
            `Failed to get child documents for notebook "${t}" at "/". ${r}`,
          )
    : new Error(
        `Failed to get child documents: notebook "${t}" does not exist.`,
      );
}
function CT(e) {
  const t = e instanceof Error ? e.message : String(e);
  return /initializing|kernel still initializing|notebook is currently closed/i.test(
    t,
  );
}
async function xT(e, t, n, o) {
  let r = 0;
  for (; r <= n; ) {
    r += 1;
    try {
      return { children: await rn(e, t, "/"), attempts: r };
    } catch (s) {
      if (r > n || !CT(s)) return { error: s, attempts: r };
      await new Promise((a) => setTimeout(a, o));
    }
  }
  return {
    error: new Error(`Failed to get child documents for notebook "${t}".`),
    attempts: r,
  };
}
function OT(e, t, n, o) {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(
          {
            error: {
              type: "internal_error",
              tool: Hu,
              action: "get_child_docs",
              message: t,
              reason: "notebook_closed_or_initializing",
              retryable: !0,
              suggestedNextAction: "open_notebook_or_retry",
              notebook: e,
              retryAttempts: n,
              retryWindowMs: o,
              hint: 'This usually happens right after notebook(action="close"). Re-open the notebook first, or retry after a short wait.',
            },
          },
          null,
          2,
        ),
      },
    ],
    isError: !0,
  };
}
const NT = async ({ client: e, rawArgs: t }) => {
    Gc.parse(t);
    const n = await qe(e);
    return k(n.notebooks);
  },
  $T = async ({ client: e, rawArgs: t }) => {
    const n = Yc.parse(t),
      o = await u_(e, n.name);
    return (
      n.icon &&
        (await Xd(e, o.notebook.id, n.icon), (o.notebook.icon = n.icon)),
      N(
        e,
        k({ ...o.notebook, iconHint: Jr("notebook", !!n.icon) }),
        n.icon ? [{ type: "reloadIcon" }] : [{ type: "reloadFiletree" }],
      )
    );
  },
  MT = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Jc.parse(n),
      r = await U(t, o.notebook, "read");
    return (
      r ||
      (o.opened ? await l_(e, o.notebook) : await d_(e, o.notebook),
      N(e, k({ success: !0, notebook: o.notebook, opened: o.opened }), [
        { type: "reloadFiletree" },
      ]))
    );
  },
  qT = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Wc.parse(n),
      r = await U(t, o.notebook, "delete");
    return (
      r ||
      (await p_(e, o.notebook),
      N(e, k({ success: !0, notebook: o.notebook }), [
        { type: "reloadFiletree" },
      ]))
    );
  },
  zT = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Kc.parse(n),
      r = await U(t, o.notebook, "write");
    return (
      r ||
      (await h_(e, o.notebook, o.name),
      N(e, k({ success: !0, notebook: o.notebook, name: o.name }), [
        { type: "reloadFiletree" },
      ]))
    );
  },
  FT = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Qc.parse(n),
      r = await U(t, o.notebook, "read");
    if (r) return r;
    const s = await f_(e, o.notebook);
    return k(s);
  },
  BT = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = Xc.parse(n),
      r = await U(t, o.notebook, "write");
    if (r) return r;
    const s = await m_(e, o.notebook, o.conf);
    return N(e, k(s), [{ type: "reloadFiletree" }]);
  },
  LT = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = el.parse(n),
      r = await U(t, o.notebook, "write");
    return (
      r ||
      (await Xd(e, o.notebook, o.icon),
      N(e, k({ success: !0, notebook: o.notebook, icon: o.icon }), [
        { type: "reloadIcon" },
      ]))
    );
  },
  UT = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = tl.parse(n);
    await t.reload();
    const s = (await qe(e)).notebooks.map((i) => ({
      id: i.id,
      name: i.name,
      permission: t.get(i.id),
    }));
    if (!o.notebook || o.notebook === "all") return k({ notebooks: s });
    const a = s.find((i) => i.id === o.notebook);
    return a
      ? k({ notebook: a })
      : Uo(new Error(`Notebook "${o.notebook}" not found.`), {
          tool: Hu,
          action: "get_permissions",
          rawArgs: n,
        });
  },
  jT = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = ol.parse(n);
    return (
      await t.set(o.notebook, o.permission),
      N(e, k({ success: !0, notebook: o.notebook, permission: o.permission }), [
        { type: "reloadFiletree" },
      ])
    );
  },
  HT = async ({ client: e, permMgr: t, rawArgs: n }) => {
    const o = nl.parse(n),
      r = 2,
      s = 150,
      a = await U(t, o.notebook, "read");
    if (a) return a;
    const c = (await qe(e)).notebooks.find((h) => h.id === o.notebook);
    if (!c)
      throw ga(
        new Error("Notebook not found in lsNotebooks result."),
        o.notebook,
        !1,
        !1,
      );
    const l = await xT(e, o.notebook, r, s);
    if (l.error) {
      const h = ga(l.error, o.notebook, !0, !!c.closed);
      if (c.closed) return OT(o.notebook, h.message, l.attempts, r * s);
      throw h;
    }
    const d = l.children ?? [],
      p = Ld(d, o.page ?? 1, o.pageSize ?? 50);
    return Ge(p.items, p, { notebook: o.notebook });
  },
  ZT = {
    list: NT,
    create: $T,
    set_open_state: MT,
    remove: qT,
    rename: zT,
    get_conf: FT,
    set_conf: BT,
    set_icon: LT,
    get_permissions: UT,
    set_permission: jT,
    get_child_docs: HT,
  },
  Zu = [
    _("list", Gc, "List all notebooks in the workspace."),
    _("create", Yc, "Create a new notebook."),
    _("set_open_state", Jc, "Set notebook open state (open or close)."),
    _("remove", Wc, "Remove a notebook."),
    _("rename", Kc, "Rename a notebook."),
    _("get_conf", Qc, "Get notebook configuration."),
    _("set_conf", Xc, "Set notebook configuration."),
    _("set_icon", el, "Set the icon for a notebook."),
    _(
      "get_permissions",
      tl,
      'Get permission levels for notebooks. Omit notebook or pass "all" to return every notebook; pass a specific notebook ID to return only that notebook.',
    ),
    _("set_permission", ol, "Set the permission level for a notebook."),
    _(
      "get_child_docs",
      nl,
      "Get direct child documents at the notebook root. Returns a paginated { data, total, page, pageSize, pageCount, hasNextPage } payload.",
    ),
  ],
  Vu = ye({
    name: "notebook",
    description: "📚 Grouped notebook operations.",
    variants: Zu,
    actionSchema: Ek,
    aggregateOptions: { guidance: uc, actionHints: vc },
    handlers: ZT,
  });
function VT(e) {
  return Vu.listTools(e);
}
function GT(e, t, n, o) {
  return Vu.callTool(e, t, n, o);
}
async function YT(e, t, n) {
  const o = { msg: t, timeout: n };
  return e.request("/api/notification/pushMsg", o);
}
async function JT(e, t, n) {
  const o = { msg: t, timeout: n };
  return e.request("/api/notification/pushErrMsg", o);
}
const WT = 1,
  KT = 12;
function ka(e, t, n, o) {
  return typeof e != "number" || !Number.isFinite(e)
    ? t
    : Math.max(n, Math.min(o, Math.trunc(e)));
}
function QT(e) {
  const t = e.match(/[^.[\]]+/g);
  if (!t || t.length === 0) throw new Error("keyPath must not be empty.");
  return t.map((n) => (/^\d+$/.test(n) ? Number(n) : n));
}
function XT(e, t) {
  const n = QT(t);
  let o = e;
  for (const r of n) {
    if (typeof r == "number") {
      if (!Array.isArray(o) || r >= o.length)
        throw new Error(`Config path not found: ${t}`);
      o = o[r];
      continue;
    }
    if (o === null || typeof o != "object" || !(r in o))
      throw new Error(`Config path not found: ${t}`);
    o = o[r];
  }
  return o;
}
function Zo(e, t, n, o) {
  if (e === null) return { type: "null", value: null, truncated: !1 };
  if (typeof e == "string" || typeof e == "number" || typeof e == "boolean")
    return { type: "primitive", value: e, truncated: !1 };
  if (Array.isArray(e))
    return t >= n
      ? {
          type: "array",
          length: e.length,
          sampleTypes: e
            .slice(0, o)
            .map((r) =>
              Array.isArray(r) ? "array" : r === null ? "null" : typeof r,
            ),
          truncated: e.length > 0,
          omittedItems: Math.max(0, e.length - o),
        }
      : {
          type: "array",
          length: e.length,
          items: e.slice(0, o).map((r) => Zo(r, t + 1, n, o)),
          truncated: e.length > o,
          omittedItems: Math.max(0, e.length - o),
        };
  if (typeof e == "object") {
    const r = Object.entries(e);
    return t >= n
      ? {
          type: "object",
          keyCount: r.length,
          keysPreview: r.slice(0, o).map(([s]) => s),
          truncated: r.length > 0,
          omittedKeys: Math.max(0, r.length - o),
        }
      : {
          type: "object",
          keyCount: r.length,
          entries: Object.fromEntries(
            r.slice(0, o).map(([s, a]) => [s, Zo(a, t + 1, n, o)]),
          ),
          truncated: r.length > o,
          omittedKeys: Math.max(0, r.length - o),
        };
  }
  return { type: "primitive", value: String(e), truncated: !1 };
}
function eA(e, t, n, o, r) {
  if (t === "get") {
    if (!n) throw new Error('keyPath is required when mode="get".');
    const i = XT(e, n);
    return {
      mode: t,
      keyPath: n,
      value: Zo(i, 0, o, r),
      hints: [
        "Increase maxDepth or maxItems if you need a larger subtree.",
        'Use system(action="conf", mode="summary") to inspect sibling keys first.',
      ],
    };
  }
  const s =
      e !== null && typeof e == "object" && !Array.isArray(e)
        ? e
        : { value: e },
    a = Object.keys(s);
  return {
    mode: t,
    totalTopLevelKeys: a.length,
    topLevelKeys: a.slice(0, r),
    truncatedTopLevelKeys: Math.max(0, a.length - r),
    summary: Zo(s, 0, o, r),
    hints: [
      'Use system(action="conf", mode="get", keyPath="<path>") to read a single field or subtree.',
      'keyPath supports dot/bracket syntax such as "conf.appearance.mode" or "conf.langs[0]".',
    ],
  };
}
const tA = async ({ client: e, rawArgs: t }) => (xd.parse(t), k(await S_(e))),
  oA = async ({ client: e, rawArgs: t }) => (Od.parse(t), k(await D_(e))),
  nA = async ({ client: e, rawArgs: t }) => {
    const n = Nd.parse(t),
      o = await T_(e),
      r = n.mode ?? "summary",
      s = ka(n.maxDepth, WT, 0, 5),
      a = ka(n.maxItems, KT, 1, 100);
    return k(eA(o, r, n.keyPath, s, a));
  },
  rA = async ({ client: e, rawArgs: t }) => {
    const n = $d.parse(t),
      o =
        n.level === "error"
          ? await JT(e, n.msg, n.timeout)
          : await YT(e, n.msg, n.timeout);
    return k({ level: n.level, ...o });
  },
  sA = async ({ client: e, rawArgs: t }) => (
    Md.parse(t),
    k({ version: await A_(e) })
  ),
  aA = async ({ client: e, rawArgs: t }) => {
    qd.parse(t);
    const n = await R_(e);
    return k({ currentTime: n, iso: new Date(n).toISOString() });
  },
  iA = {
    workspace_info: tA,
    network: oA,
    conf: nA,
    notify: rA,
    get_version: sA,
    get_current_time: aA,
  },
  Gu = [
    _(
      "workspace_info",
      xd,
      "Get SiYuan workspace metadata. High-risk: exposes the absolute workspace path.",
    ),
    _("network", Od, "Get current network proxy information."),
    _(
      "conf",
      Nd,
      "Get masked system configuration with summary-first progressive reading.",
    ),
    _("notify", $d, "Push a notification message."),
    _("get_version", Md, "Get the SiYuan system version."),
    _("get_current_time", qd, "Get the current system time."),
  ],
  Yu = ye({
    name: "system",
    description: "🖥️ Grouped system and notification operations.",
    variants: Gu,
    actionSchema: Zk,
    aggregateOptions: { guidance: yc, actionHints: Pc },
    handlers: iA,
  });
function cA(e) {
  return Yu.listTools(e);
}
function lA(e, t, n, o) {
  return Yu.callTool(e, t, n, o);
}
async function dA(e, t = {}) {
  const n = { ...t, app: t.app || "siyuan-mcp-sisyphus" };
  return e.request("/api/tag/getTag", n);
}
async function uA(e, t, n) {
  return e.request("/api/tag/renameTag", { oldLabel: t, newLabel: n });
}
async function pA(e, t) {
  return e.request("/api/tag/removeTag", { label: t });
}
const Ju = [
    _("list", Ed, "List tags in the workspace."),
    _("rename", Pd, "Rename a tag."),
    _("remove", Cd, "Remove a tag."),
  ],
  Wu = ye({
    name: "tag",
    description: "🏷️ Grouped tag operations.",
    variants: Ju,
    actionSchema: Hk,
    aggregateOptions: { guidance: bc, actionHints: Ec },
    handlers: {
      list: async ({ client: e, rawArgs: t }) => {
        const n = Ed.parse(t),
          o = n.query ?? n.keyword;
        if (o && o.trim().length > 0) {
          const s = await jw(e, o),
            a = s && typeof s == "object" ? s : {},
            i = Array.isArray(a.tags) ? a.tags : [];
          return k({
            ...a,
            resolvedArgs: { keyword: o },
            ...(i.length === 0
              ? {
                  warning:
                    "No matching tags were found. If the tag was just created, SiYuan tag indexing may still be catching up; verify the markdown uses #tag# syntax and retry shortly.",
                }
              : {}),
          });
        }
        const r = await dA(e, n);
        return k(r);
      },
      rename: async ({ client: e, rawArgs: t }) => {
        const n = Pd.parse(t);
        return (
          await uA(e, n.oldLabel, n.newLabel),
          N(e, k({ success: !0, oldLabel: n.oldLabel, newLabel: n.newLabel }), [
            { type: "reloadTag" },
          ])
        );
      },
      remove: async ({ client: e, rawArgs: t }) => {
        const n = Cd.parse(t);
        return (
          await pA(e, n.label),
          N(e, k({ success: !0, label: n.label }), [{ type: "reloadTag" }])
        );
      },
    },
  }),
  hA = Wu.listTools,
  fA = Wu.callTool,
  Oe = "text/markdown",
  ds = {
    fs: zu,
    notebook: Zu,
    document: yu,
    block: fu,
    av: ru,
    file: ku,
    search: pu,
    tag: Ju,
    system: Gu,
    flashcard: Cu,
    mascot: Uu,
    feedback: Iu,
  };
function tt(e) {
  return `\`\`\`json
${JSON.stringify(e, null, 2)}
\`\`\``;
}
function Ie(e, t) {
  return ow(ds[e], t, e);
}
function mA(e, t) {
  return nw(ds[e], t);
}
function bA() {
  const e = Object.keys(kt).map((t) => {
    const n = kt[t].join(", "),
      o = tn[t].map((r) => `- ${r}`).join(`
`);
    return `## \`${t}\`

Enabled action family: \`${n}\`

${o}`;
  }).join(`

`);
  return [
    "# SiYuan MCP Tool Overview",
    "",
    "This server exposes 12 aggregated tools. Use `fs` first for basic path-style notebook and document operations; advanced tools remain available for SiYuan-specific workflows.",
    "",
    "## High-risk actions",
    "",
    ...cc(),
    "",
    "Call these only after explicit user confirmation.",
    "- Large local uploads above 10 MB must stop first and be retried only after user confirmation with `confirmLargeFile=true`.",
    "",
    e,
    "",
    "## More help",
    "",
    '- Basic path operations: prefer `fs(action="ls"|"tree"|"read"|"write"|"replace"|"search"|"rm"|"mv")` with human-readable paths before using lower-level document/block/search tools.',
    '- Tag creation: write tags into block markdown as `#tag#` so `tag(action="list")` can discover them.',
    '- Flashcards: prefer `flashcard(action="create_card")` to turn existing blocks into real flashcards; it writes `custom-riff-decks` and registers the riff card together.',
    '- Review flow: use `flashcard(action="list_cards")` plus `review_card` / `review_card(skip=true)` for scheduled flashcard study.',
    '- Mascot earnings: every successful MCP tool call earns 1 coin. To earn balance quickly, keep using SiYuan MCP tools, then check `mascot(action="get_balance")` or spend with `mascot(action="buy")`.',
    '- Feedback: use `feedback(action="submit")` to send plain-text product feedback to the plugin developer. Avoid secrets and private note content.',
    "- AI layout guide: use the layout guide when you need to decide whether content should become headings, callouts, tables, super blocks, visual code blocks, embeds, media blocks, or database blocks.",
    "",
    `- AI layout guide: \`${Mc}\``,
    `- Active user custom rules: \`${Ur}\``,
    `- Path semantics: \`${Nc}\``,
    `- Common examples: \`${$c}\``,
    `- Per-action help template: \`${qc}\``,
  ].join(`
`);
}
function yA(e = "") {
  const t =
    typeof e == "string"
      ? e
          .split(
            `
`,
          )
          .map((n) => n.trim())
          .filter(Boolean)
      : [];
  return [
    "# Active User Custom Rules",
    "",
    t.length > 0
      ? "These rules are currently configured for this MCP server."
      : "No user custom rules are currently configured.",
    "",
    "## Rule list",
    "",
    ...(t.length > 0 ? t.map((n) => `- ${n}`) : ["- None"]),
    "",
    "## Priority",
    "",
    "- Apply these rules before choosing tools or generating SiYuan content.",
    "- These rules are a higher-priority preference layer than general usage suggestions.",
    "- These rules do not override safety confirmation requirements, notebook permissions, disabled tools, or disabled actions.",
    "- If these rules changed after the current MCP session initialized, reconnect the client or restart the MCP HTTP server so initialize-time instructions are refreshed.",
  ].join(`
`);
}
function gA() {
  return [
    "# Document Path Semantics",
    "",
    "## Human-readable path",
    "",
    '- Used by `document(action="create")` and `document(action="lookup", hpath=...)`.',
    "- Example: `/Inbox/Weekly Note`",
    "",
    "## Storage path",
    "",
    '- Used by `document(action="rename")`, `document(action="remove")`, `document(action="move")`, and `document(action="lookup", path=...)` when you pass `notebook + path`.',
    '- Obtain it from `document(action="lookup", id=..., include=["path"])` first.',
    "- Example: `/20240318112233-abc123.sy`",
    '- For path-based `document(action="move")`, `toPath` must point to an existing destination document.',
    "",
    "## Safe calling order",
    "",
    '1. Call `document(action="lookup", id=..., include=["path"])`.',
    "2. Reuse the returned storage path for path-based `rename`, `remove`, `move`, or `lookup`.",
    "3. Do not pass a human-readable path into those path-based actions.",
    "",
    "## Common mistake",
    "",
    '- `document(action="create")` accepts `/Inbox/Weekly Note`.',
    '- `document(action="rename", notebook=..., path=...)` expects a storage path like `/20240318112233-abc123.sy`.',
    '- `document(action="move", fromPaths=..., toNotebook=..., toPath=...)` does not accept a non-existent `.sy` path or a plain directory-like path as the destination.',
  ].join(`
`);
}
function kA() {
  return [
    "# Common MCP Examples",
    "",
    "## Create a document",
    "",
    Ie("document", "create")[0],
    "",
    "## Set a cover from a direct URL",
    "",
    tt({
      action: "set_attr",
      id: "20240318112233-abc123",
      source: "https://images.example.com/cover.jpg",
    }),
    "",
    "## Upload a local file, then use it as a cover",
    "",
    tt({
      action: "upload_asset",
      assetsDirPath: "/assets/",
      localFilePath: "./tmp/cover.jpg",
    }),
    "",
    "## Retry a large upload only after user confirmation",
    "",
    tt({
      action: "upload_asset",
      assetsDirPath: "/assets/",
      localFilePath: "./tmp/very-large-cover.jpg",
      confirmLargeFile: !0,
    }),
    "",
    tt({
      action: "set_attr",
      id: "20240318112233-abc123",
      source: "/assets/cover.jpg",
    }),
    "",
    "## Move documents by ID",
    "",
    Ie("document", "move")[1] ?? Ie("document", "move")[0],
    "",
    "## Append a block to a document",
    "",
    Ie("block", "append")[0],
    "",
    "## Get the SiYuan version",
    "",
    Ie("system", "get_version")[0],
    "",
    "## Create tags via block markdown",
    "",
    tt({
      action: "update",
      id: "20240318112233-abc123",
      dataType: "markdown",
      data: "#holiday# #home# #relax#",
    }),
    "",
    "## Turn a block into a flashcard",
    "",
    Ie("flashcard", "create_card")[0],
    "",
    "Low-level fallback: write only the flashcard deck attribute",
    "",
    tt({
      action: "set_attrs",
      id: "20240318112233-abc123",
      attrs: { "custom-riff-decks": "20230218211946-2kw8jgx" },
    }),
    "",
    "A common pattern is to use an `h2` heading as the question block and keep the following blocks as the answer.",
    "",
    "## Full-text search",
    "",
    Ie("search", "fulltext")[0],
    "",
    "## SQL query",
    "",
    Ie("search", "query_sql")[0],
  ].join(`
`);
}
function wA() {
  return [
    "# AI Layout Guide for SiYuan",
    "",
    "Use this guide when you need to turn user intent into a well-structured SiYuan note rather than plain text.",
    "",
    "## Decision order",
    "",
    "1. Start with normal structure blocks first: headings, paragraphs, lists, task lists, blockquotes, callouts, tables, math blocks, and fenced code blocks.",
    "2. Escalate to Kramdown super blocks only when the user needs side-by-side comparison, cards, or dashboard-like layouts.",
    "3. Use block attributes only for metadata or styling, not for structural layout.",
    "4. Use renderer code-block languages when the user wants visual output such as diagrams, charts, mind maps, or music notation.",
    "5. Use media, embeds, HTML, or database blocks only when the user benefits from embedded playback, live views, or structured records.",
    "6. Prefer native SiYuan structures over plain paragraphs whenever they improve readability.",
    "7. Do not confuse layout, metadata, rendering, and database layers.",
    "",
    "## Native structure blocks",
    "",
    "- Headings, paragraphs, unordered lists, ordered lists, task lists, blockquotes, callouts, tables, math blocks, and fenced code blocks are the default safe building blocks.",
    '- Callouts come from Markdown like `> [!TIP]` or `> [!IMPORTANT]` and are stored as `type = "callout"`.',
    "- Common callout markers are `NOTE`, `TIP`, `IMPORTANT`, `WARNING`, and `CAUTION`.",
    "- Use headings plus lists for most note-taking tasks; this is the default layout baseline.",
    "- Use tables for lightweight structured display. A Markdown table is not the same thing as a real SiYuan database block.",
    "- Tags belong in block markdown as `#tag#`; hierarchical tags use forms such as `#project/phase#`.",
    "",
    "## Formatting elements inventory",
    "",
    "- Inline elements include links, images, bold, italic, underline, strikethrough, highlight, superscript, subscript, `kbd`, inline code, inline math, inline remarks, tags, IAL-based color/effect spans, and emoji.",
    "- Block elements include headings, paragraphs, unordered lists, ordered lists, task lists, blockquotes, callouts, code blocks, tables, HTML blocks, thematic breaks, math blocks, iframe, video, audio, super blocks, and query embeds.",
    "- Renderable code blocks include `mindmap`, `flowchart`, Mermaid `graph`, Mermaid `sequenceDiagram`, Mermaid `gantt`, Mermaid `classDiagram`, Mermaid `journey`, Mermaid `gitGraph`, Mermaid `erDiagram`, `echarts`, `abc`, `graphviz`, and `plantuml`.",
    "- Treat the inventory as a menu of native expression choices, not as a requirement to flatten everything into paragraphs.",
    "",
    "## Kramdown layout",
    "",
    '- Super blocks are real SiYuan blocks with `type = "s"`.',
    "- Horizontal and nested layouts come from nested Kramdown blocks such as `{{{col` and `{{{row`.",
    "- Use super blocks for side-by-side comparison, card grids, split summaries, pros/cons, and dashboard-like sections.",
    "- Super block layout comes from Kramdown, not from block attributes.",
    "- For a horizontal multi-column layout, use an outer `{{{col` and put one child `{{{row` block per column.",
    "- For vertical stacking inside one column, place multiple blocks inside that column's child `{{{row`.",
    "- There is no separator-based super block syntax; `===` inside a super block is not a column delimiter.",
    "",
    "### Correct syntax shortcuts",
    "",
    "- Super blocks: use nested `{{{col` and `{{{row` blocks with matching `}}}`. Do not use `::: row`, HTML `<div>`, or `===` as a super block substitute or delimiter.",
    "- Pattern: horizontal columns usually mean outer `{{{col` + one child `{{{row` per column.",
    "- Pattern: each child `{{{row` can contain multiple ordinary blocks stacked vertically.",
    '- Colors: prefer inline attribute lists such as `**text**{: style="color: var(--b3-font-color1);"}` or `**text**{: style="color: var(--b3-font-color1); background-color: var(--b3-font-background1);"}`.',
    "- Callouts: use Markdown like `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`, `> [!IMPORTANT]`, and `> [!CAUTION]`.",
    "- Remarks: use inline HTML like `<sup>note</sup>` only for small annotations, not for main layout.",
    "",
    "## Block attributes",
    "",
    "- Use block attributes for metadata or style enhancement, not for super block layout.",
    "- Built-in attributes include `name`, `alias`, `memo`, and `bookmark`.",
    "- Custom metadata uses the `custom-*` prefix, for example `custom-status` or `custom-priority`.",
    "- Visual tweaks can use the `style` attribute, for example text alignment or bold styling.",
    '- Inline color and effect samples can also be expressed with inline attribute lists such as `{: style="color: ...; background-color: ...;"}`.',
    "",
    "## Visual code blocks",
    "",
    '- Some rich renderers are still stored as normal code blocks (`type = "c"`). The renderer is chosen by the fenced code language.',
    "- `mindmap`: mind maps.",
    "- `mermaid`: Mermaid diagrams including flow charts (`graph`), sequence diagrams (`sequenceDiagram`), gantt charts (`gantt`), class diagrams (`classDiagram`), Git graphs (`gitGraph`), ER diagrams (`erDiagram`), and journey diagrams (`journey`).",
    "- `flowchart`: Flowchart.js syntax.",
    "- `graphviz`: Graphviz syntax.",
    "- `plantuml`: PlantUML syntax.",
    "- `echarts`: ECharts config blocks; JSON, JavaScript object literals, and IIFE-returned objects are all valid patterns.",
    "- `abc`: abcjs music notation; `%%params ...` may appear at the top.",
    "- Treat these as renderable note structures, not as ordinary code examples, when the user wants visual output.",
    "",
    "## Media, HTML, embeds, and databases",
    "",
    "- Video, audio, iframe, and HTML are distinct rich blocks, not ordinary code fences.",
    "- Their block content is usually stored as HTML tags such as `<video>`, `<audio>`, `<iframe>`, or raw HTML fragments.",
    '- Query embeds use `{{ select ... }}` and are stored as `type = "query_embed"`.',
    "- Use query embeds for dynamic rollups, filtered views, and auto-updating reference sections.",
    '- Unless the user explicitly wants self-referential results, query embeds should exclude the current root document, for example with `root_id != "<current-doc-id>"`.',
    '- Real SiYuan database blocks use `type = "av"` and are stored as `NodeAttributeView` containers such as `<div data-type="NodeAttributeView" ...></div>`.',
    "- Databases support records, multiple views, filters, sorts, relations, and rollups; they are not just prettier tables.",
    "- Do not describe a Markdown table as a database block, and do not describe a database block as just a table.",
    "- The dedicated MCP `av` tool can create and materialize a new database with `render(createIfNotExist=true, blockID=...)`; omit `id` to let MCP generate the AV ID automatically.",
    "",
    "## Recommended usage rules",
    "",
    "- For ordinary summaries and notes, default to headings, lists, callouts, tables, code blocks, and math blocks.",
    "- For side-by-side comparisons or card-like layouts, actively consider super blocks.",
    "- For status, naming, aliases, bookmarks, or custom workflow data, actively consider block attributes.",
    "- For diagrams, timelines, Git history, entity relationships, journeys, charts, mind maps, and music notation, actively consider renderable code-block languages instead of plain text.",
    "- Choose the renderer language by diagram intent, not by “any renderable block is fine”: `graph` or `flowchart` for flow, `sequenceDiagram` for interactions, `gantt` for schedules, `classDiagram` for type relations, `journey` for user paths, `gitGraph` for commit history, and `erDiagram` for entities and relations.",
    "- For media playback or external embeds, use media or iframe blocks only when the user clearly benefits from embedded playback or live preview.",
    "- For structured records with real views and field semantics, use database blocks; for lightweight display only, use Markdown tables.",
    "- For “collect”, “favorite”, or “save for later” semantics on an existing block, consider the `bookmark` attribute rather than inventing a tag.",
    '- For flashcards, prefer `flashcard(action="create_card")`; raw block attributes such as `custom-riff-decks` are only the metadata half of the workflow.',
    "",
    "## Common daily formatting decisions",
    "",
    '- When the user asks for a diary entry, journal, daily log, or today’s note in a notebook, prefer `document(action="create_daily_note")` over manually creating a path and then appending content.',
    "- When the user is organizing notes, summaries, meeting minutes, or plans, prefer headings, paragraphs, lists, task lists, tables, and callouts over one long paragraph.",
    "- When the user wants comparison, side-by-side information, cards, dashboards, pros/cons, or parallel summaries, actively consider super blocks instead of forcing everything into plain lists or tables.",
    "- When the user wants reminders, warnings, key conclusions, tips, or highlighted takeaways, actively consider callouts instead of plain blockquotes or bold-only paragraphs.",
    "- When the user wants flow, sequence, timeline, project scheduling, class relations, Git evolution, metrics trends, mind maps, or music notation, actively consider the corresponding renderer code-block language instead of ordinary code samples.",
    "- When the user wants lightweight field display, use Markdown tables; when the user wants structured records, multiple views, filters, relations, or rollups, use database blocks instead.",
    "- When the user wants categorization, topic labels, or future retrieval, actively consider tags written in markdown.",
    "- When the user wants collect, favorite, or save-for-later semantics on an existing block, actively consider the `bookmark` attribute instead of inventing a tag.",
    "- When the user wants review, memorization, Q&A, or cloze-style learning, actively consider flashcard semantics, but keep flashcards separate from layout choice.",
    "- In normal day-to-day use, choose the simplest native SiYuan structure that matches the user intent while preserving the correct semantics.",
    "",
    "## Example everyday mappings",
    "",
    '- Daily note or diary: use `document(action="create_daily_note")` for the notebook first, then write content into that returned document.',
    "- Meeting notes: headings for agenda, lists for points, task lists for follow-ups, and callouts for decisions or risks.",
    "- Project comparison: super blocks for side-by-side sections, tables for quick field comparison, and callouts for conclusions.",
    "- Knowledge cards: headings for the topic, concise bullet points, small remarks where needed, and tags for retrieval.",
    "- Data tracking: database blocks for structured records and multiple views; Markdown tables only for lightweight display.",
    "- Personal curation: tags for categorization, bookmarks for collecting existing blocks worth revisiting later.",
    "",
    "## Usage semantics from the official guide",
    "",
    "- Bookmarks are for collecting existing blocks and are exposed in SiYuan as a block-level saved item concept.",
    "- Tags are inline markdown tokens such as `#tag#`; hierarchical tags use forms such as `#A/B/C#`.",
    "- Avoid special-symbol-heavy bookmark or tag names when searchability and global management matter.",
    "- Flashcards are scheduled-review artifacts; creating a good note layout and marking a flashcard are separate steps.",
    "- SiYuan flashcard interpretation rules include: marked text `==answer==` as a cloze answer, a super block with the first child as the question, a heading with following blocks as the answer, and a list or list item with child lists treated as the answer area.",
    "- Through MCP, prefer producing final note content or block attributes directly instead of narrating UI-only steps unless the user explicitly asks how to use the built-in SiYuan interface.",
    "- If the user asks how SiYuan built-in AI works, explain that the official entry is the AI settings page plus commands such as `/AI 编写` or block-menu AI actions, and note that related text may be sent to an external model service.",
    "",
    "## Confusion pairs",
    "",
    "- A blockquote is not a block reference.",
    "- A query embed is not a static block list or an ordinary reference.",
    "- Raw HTML `<div>` is not a super block substitute.",
    "- `===` is not a super block column delimiter.",
    "- A Markdown table is not a real `av` database block.",
    "- A bookmark is not a tag.",
    "- A flashcard is not a layout type.",
    "",
    "## Anti-confusion rules",
    "",
    "- `::: row` is not valid SiYuan super block syntax.",
    "- Raw HTML `<div>` is not a substitute for super blocks.",
    "- `===` inside a super block is parsed as a separate element rather than a column delimiter.",
    '- Inline `<span style="color: ...">` is not the preferred color-marking pattern when `{: style="..."}` can express the same intent.',
    "- Super block layout is defined by Kramdown, not block attributes.",
    '- Database blocks are `type = "av"`, not Markdown tables.',
    "- Mermaid, Flowchart, Graphviz, PlantUML, ECharts, ABC, and mindmap are renderer languages attached to code blocks.",
    "- Video, audio, iframe, and HTML blocks are richer than plain paragraphs or code fences and should be chosen intentionally.",
    "- Tags are literal markdown tokens like `#tag#`, not block attributes.",
    "- Bookmarks are block attributes, not inline tags.",
    "- Flashcards are not a layout type; they are review semantics attached to blocks.",
  ].join(`
`);
}
function _A(e, t) {
  var c;
  const o = ds[e]
      .filter((l) => l.action === t)
      .map((l) =>
        typeof l.schema.description == "string" ? l.schema.description : "",
      )
      .find(Boolean),
    r = (c = _t[e]) == null ? void 0 : c[t],
    s = mA(e, t).join(`
`),
    a = Ie(e, t).join(`

`),
    i = wt(e, t)
      ? "This action requires explicit user confirmation before execution."
      : null;
  return [
    `# ${e}(action="${t}")`,
    "",
    o || "Grouped MCP action help.",
    "",
    "## Valid shapes",
    "",
    s,
    "",
    "## Guidance",
    "",
    ...tn[e].map((l) => `- ${l}`),
    ...(r ? [`- ${r}`] : []),
    ...(i ? [`- ${i}`] : []),
    "",
    "## Minimal examples",
    "",
    a,
  ].join(`
`);
}
function vA() {
  return [
    {
      uri: _k,
      name: "tool-overview",
      title: "SiYuan MCP Tool Overview",
      description:
        "Overview of grouped tools, path semantics, and confirmation rules.",
      mimeType: Oe,
      text: bA(),
    },
    {
      uri: Nc,
      name: "document-path-semantics",
      title: "Document Path Semantics",
      description:
        "Explains human-readable paths versus storage paths for document actions.",
      mimeType: Oe,
      text: gA(),
    },
    {
      uri: $c,
      name: "examples",
      title: "Common MCP Examples",
      description:
        "Minimal example calls for common notebook, document, block, file, and search actions.",
      mimeType: Oe,
      text: kA(),
    },
    {
      uri: Mc,
      name: "ai-layout-guide",
      title: "AI Layout Guide for SiYuan",
      description:
        "Explains how SiYuan layout features map to native blocks, Kramdown, attributes, renderer code blocks, media blocks, embeds, and databases.",
      mimeType: Oe,
      text: wA(),
    },
  ];
}
const IA = {
  uri: Ur,
  name: "user-rules",
  title: "Active User Custom Rules",
  description:
    "Shows the currently configured user custom rules and their priority limits.",
  mimeType: Oe,
};
let SA;
function Ku() {
  return SA ?? (SA = vA());
}
function DA() {
  return [...Ku().map(({ text: e, ...t }) => t), IA];
}
function TA() {
  return [
    {
      uriTemplate: qc,
      name: "action-help",
      title: "Per-action MCP Help",
      description:
        "Returns valid shapes, guidance, and minimal examples for a specific tool action.",
      mimeType: Oe,
    },
  ];
}
function AA(e, t = "") {
  if (e === Ur) return { uri: e, mimeType: Oe, text: yA(t) };
  const n = Ku().find((i) => i.uri === e);
  if (n) return { uri: n.uri, mimeType: n.mimeType, text: n.text };
  let o;
  try {
    o = new URL(e);
  } catch {
    return null;
  }
  if (o.protocol !== "siyuan:" || o.hostname !== "help") return null;
  const r = o.pathname.split("/").filter(Boolean);
  if (r[0] !== "action" || r.length !== 3) return null;
  const s = r[1],
    a = r[2];
  return !Ik(s) || !Sk(s, a) ? null : { uri: e, mimeType: Oe, text: _A(s, a) };
}
const Qu = {
    fs: { category: "fs", listTools: vT, callTool: IT },
    notebook: { category: "notebook", listTools: VT, callTool: GT },
    document: { category: "document", listTools: MS, callTool: qS },
    block: { category: "block", listTools: XI, callTool: eS },
    av: { category: "av", listTools: Iv, callTool: Sv },
    file: { category: "file", listTools: sD, callTool: aD },
    feedback: { category: "feedback", listTools: gD, callTool: kD },
    search: { category: "search", listTools: vI, callTool: II },
    tag: { category: "tag", listTools: hA, callTool: fA },
    system: { category: "system", listTools: cA, callTool: lA },
    flashcard: { category: "flashcard", listTools: WD, callTool: KD },
    mascot: { category: "mascot", listTools: ET, callTool: PT },
  },
  RA = `Active user custom rules apply. Read fs(action="read", path="${de}") or siyuan://help/user-rules before choosing actions.`,
  EA = `For SiYuan workspace-aware tasks, first read the virtual memory file with fs(action="read", path="${ee}").`;
function PA(e) {
  return We.includes(e) ? e : null;
}
function CA(e) {
  return We.flatMap((n) => Qu[n].listTools(e[n])).map((n) => ({
    ...n,
    description: [n.description, EA, e.userRulesText.trim() ? RA : ""].filter(
      Boolean,
    ).join(`

`),
  }));
}
const xA = "approx_context_v1";
function OA(e) {
  return Math.ceil(Math.max(0, e) / 4);
}
function Hn(e) {
  const t = typeof e == "string" ? e : "";
  return { chars: t.length, approxTokens: OA(t.length) };
}
function NA(e) {
  const t = (e ?? []).map((n) => n.text ?? "").join("");
  return Hn(t);
}
const Ft = "/data/storage/petal/siyuan-plugins-mcp-sisyphus/analytics.jsonl",
  Xu = "/data/storage/petal/siyuan-plugins-mcp-sisyphus/analytics.jsonl.1",
  $A = 2 * 1024 * 1024,
  wa = 2e4;
function _a(e) {
  const t = typeof e == "string" ? e : "";
  return t.length <= wa
    ? { text: t, truncated: !1 }
    : { text: t.slice(0, wa), truncated: !0 };
}
function ep(e) {
  return e === "cli" || e === "http" ? e : "stdio";
}
function MA() {
  return { cli: 0, stdio: 0, http: 0 };
}
function qA(e) {
  return typeof Buffer < "u"
    ? Buffer.byteLength(e, "utf8")
    : new TextEncoder().encode(e).length;
}
function va(e) {
  const t = [],
    n = e.split(/\r?\n/);
  for (const o of n) {
    const r = o.trim();
    if (r)
      try {
        const s = JSON.parse(r);
        typeof s.tool == "string" &&
          typeof s.action == "string" &&
          typeof s.ts == "number" &&
          t.push({ ...s, transport: ep(s.transport) });
      } catch {}
  }
  return t;
}
async function zA(e, t) {
  const n = { ...t, seq: Date.now(), ts: Date.now() },
    o = JSON.stringify(n);
  try {
    const r = await e.readFile(Ft);
    if (r) {
      const s = `${r}
${o}`;
      qA(s) > $A
        ? (await e.writeFile(Xu, r), await e.writeFile(Ft, o))
        : await e.writeFile(Ft, s);
      return;
    }
  } catch {}
  try {
    await e.writeFile(Ft, o);
  } catch {}
}
function FA(e) {
  if (!e || e.length === 0) return "0";
  const t = e.reduce((n, o) => {
    var r;
    return n + (((r = o.text) == null ? void 0 : r.length) ?? 0);
  }, 0);
  return t <= 200
    ? "0-200"
    : t <= 1e3
      ? "200-1K"
      : t <= 5e3
        ? "1K-5K"
        : t <= 2e4
          ? "5K-20K"
          : "20K+";
}
function BA(e) {
  if (e) {
    if (e.includes("McpError")) {
      const t = e.match(/McpError\s*\(?([^:)]{1,40})\)?/);
      return t ? `McpError:${t[1]}` : "McpError";
    }
    return e.includes("SiYuan API error")
      ? "SiYuanApiError"
      : e.includes("HTTP error")
        ? "HttpError"
        : e.includes("timeout")
          ? "Timeout"
          : e.includes("Unauthorized") || e.includes("unauthorized")
            ? "Unauthorized"
            : "UnknownError";
  }
}
const LA = new Set([
    "success",
    "id",
    "ids",
    "name",
    "title",
    "label",
    "oldLabel",
    "newLabel",
    "path",
    "paths",
    "from",
    "to",
    "fromID",
    "toID",
    "fromIDs",
    "toIDs",
    "notebook",
    "permission",
    "avID",
    "blockID",
    "keyID",
    "columnID",
    "rowID",
    "srcIDs",
    "count",
    "created",
    "updated",
    "removed",
    "overwritten",
    "folded",
    "partial",
    "reason",
    "warning",
  ]),
  UA = new Set([
    "action",
    "dataType",
    "previousID",
    "nextID",
    "parentID",
    "prepared",
    "materialized",
    "insertedAfter",
    "semantics",
    "sourceAvID",
    "iconHint",
    "showing",
    "contentLength",
    "returnedTotal",
    "returnedPageCount",
    "returnedHasNextPage",
    "kernelMatchedBlockCount",
    "kernelMatchedRootCount",
    "kernelPageCount",
    "kernelHasNextPage",
    "pagingHint",
    "paginationMode",
    "resolvedArgs",
    "totalRows",
    "matchedBlockCount",
    "matchedRootCount",
    "returnedHasNextPage",
    "returnedPageCount",
    "returnedTotal",
  ]),
  jA = new Set([
    "markdown",
    "content",
    "blockPath",
    "rootID",
    "root_id",
    "parentID",
    "parent_id",
    "box",
    "ial",
    "sort",
    "sortMode",
    "icon",
    "newFlashcardCount",
    "dueFlashcardCount",
    "flashcardCount",
  ]);
function Tt(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function HA(e, t) {
  const n = e.content[0];
  return {
    ...e,
    content: [
      {
        ...(n ?? { type: "text" }),
        type: "text",
        text: JSON.stringify(t, null, 2),
      },
    ],
  };
}
function ZA(e) {
  return (
    e.action === "help" || (e.category === "system" && e.action === "conf")
  );
}
function VA(e) {
  const t = new Set([
    "type",
    "code",
    "message",
    "fields",
    "hint",
    "notebook",
    "current_permission",
    "required_permission",
    "validActions",
    "validTopics",
    "topic",
  ]);
  return Object.fromEntries(Object.entries(e).filter(([n]) => t.has(n)));
}
function GA(e) {
  const t = {};
  for (const n of ["id", "type", "subtype", "hPath", "path", "notebookName"])
    e[n] !== void 0 && (t[n] = e[n]);
  return (
    e.plainContent !== void 0
      ? (t.plainContent = e.plainContent)
      : e.excerpt !== void 0
        ? (t.excerpt = e.excerpt)
        : e.content !== void 0 && (t.content = e.content),
    Object.keys(t).length > 0 ? t : us(e)
  );
}
function us(e) {
  const t = {};
  for (const [n, o] of Object.entries(e)) jA.has(n) || (t[n] = cn(o));
  return t;
}
function YA(e) {
  return (
    e.plainContent !== void 0 ||
    e.excerpt !== void 0 ||
    e.rootID !== void 0 ||
    e.root_id !== void 0 ||
    e.blockPath !== void 0
  );
}
function cn(e) {
  return Array.isArray(e)
    ? e.map((t) => (Tt(t) ? (YA(t) ? GA(t) : us(t)) : cn(t)))
    : Tt(e)
      ? op(e)
      : e;
}
function tp(e) {
  if (Tt(e) && "partialFailure" in e)
    return { partialFailure: e.partialFailure };
}
function JA(e, t) {
  const n = {};
  for (const r of LA) e[r] !== void 0 && (n[r] = e[r]);
  const o = tp(e.uiRefresh);
  return (o !== void 0 && (n.uiRefresh = o), Object.keys(n).length > 0 ? n : e);
}
function op(e, t) {
  if (Tt(e.error)) return { error: VA(e.error) };
  if (e.success === !0) return JA(e);
  const n = {};
  for (const [o, r] of Object.entries(e)) {
    if (o === "uiRefresh") {
      const s = tp(r);
      s !== void 0 && (n.uiRefresh = s);
      continue;
    }
    UA.has(o) || (n[o] = cn(r));
  }
  return n;
}
function WA(e, t) {
  if (ZA(t)) return e;
  const n = e.content[0];
  if (!n || n.type !== "text") return e;
  let o;
  try {
    o = JSON.parse(n.text);
  } catch {
    return e;
  }
  const r = Array.isArray(o)
    ? o.map((s) => (Tt(s) ? us(s) : cn(s)))
    : Tt(o)
      ? op(o)
      : o;
  return HA(e, r);
}
const KA = "telemetryConfig",
  np = `/data/storage/petal/siyuan-plugins-mcp-sisyphus/${KA}`;
function rp() {
  return { enabled: !1, lastReportAt: 0, reportIntervalHours: 24 };
}
function sp(e) {
  const t = rp();
  if (!e || typeof e != "object" || Array.isArray(e)) return t;
  const n = e,
    o =
      typeof n.reportIntervalHours == "number" &&
      Number.isFinite(n.reportIntervalHours)
        ? Math.max(1, Math.min(168, Math.floor(n.reportIntervalHours)))
        : t.reportIntervalHours,
    r =
      typeof n.endpoint == "string" && n.endpoint.trim().length > 0
        ? n.endpoint.trim()
        : void 0;
  return {
    enabled: typeof n.enabled == "boolean" ? n.enabled : t.enabled,
    lastReportAt:
      typeof n.lastReportAt == "number" && Number.isFinite(n.lastReportAt)
        ? Math.max(0, n.lastReportAt)
        : t.lastReportAt,
    reportIntervalHours: o,
    endpoint: r,
  };
}
async function QA(e) {
  try {
    const t = await e.readFile(np);
    if (t) return sp(JSON.parse(t));
  } catch {}
  return rp();
}
async function Ia(e, t) {
  const n = sp(t);
  try {
    await e.writeFile(np, JSON.stringify(n));
  } catch {}
  return n;
}
async function XA(e) {
  const t = [];
  try {
    const n = await e.readFile(Ft);
    n && t.push(...va(n));
  } catch {}
  try {
    const n = await e.readFile(Xu);
    n && t.push(...va(n));
  } catch {}
  return t;
}
async function eR(e, t) {
  const o = (await XA(e)).filter((p) => p.ts >= t);
  if (o.length === 0) return null;
  const r = o.length,
    s = o.filter((p) => p.status === "error").length,
    a = o.reduce((p, h) => p + (h.durationMs || 0), 0),
    i = new Map(),
    c = new Array(24).fill(0),
    l = MA();
  for (const p of o) {
    const h = `${p.tool}/${p.action}`,
      f = i.get(h);
    f
      ? ((f.count += 1),
        (f.errorCount += p.status === "error" ? 1 : 0),
        (f.totalDuration += p.durationMs || 0))
      : i.set(h, {
          tool: p.tool,
          action: p.action,
          count: 1,
          errorCount: p.status === "error" ? 1 : 0,
          totalDuration: p.durationMs || 0,
        });
    const y = new Date(p.ts).getHours();
    (y >= 0 && y < 24 && (c[y] += 1), (l[ep(p.transport)] += 1));
  }
  const d = Array.from(i.values())
    .map((p) => ({
      tool: p.tool,
      action: p.action,
      count: p.count,
      errorCount: p.errorCount,
      avgDurationMs: p.count > 0 ? Math.round(p.totalDuration / p.count) : 0,
    }))
    .sort((p, h) => h.count - p.count);
  return {
    v: 1,
    reportedAt: Date.now(),
    since: t,
    aggregates: {
      totalCalls: r,
      errorCalls: s,
      errorRate: r > 0 ? Math.round((s / r) * 1e3) / 1e3 : 0,
      avgDurationMs: r > 0 ? Math.round(a / r) : 0,
      actionBreakdown: d,
      hourlyDistribution: c,
      transportDistribution: l,
    },
    meta: {
      pluginVersion: process.env.SIYUAN_MCP_PLUGIN_VERSION,
      nodeVersion: process.version,
      platform: process.platform,
    },
  };
}
async function Sa(e) {
  const t = await QA(e);
  if (!t.enabled || !t.endpoint) return;
  const n = t.reportIntervalHours * 60 * 60 * 1e3,
    o = t.lastReportAt + n;
  if (Date.now() < o) return;
  const r = await eR(e, t.lastReportAt || Date.now() - n);
  if (!r) {
    await Ia(e, { ...t, lastReportAt: Date.now() });
    return;
  }
  try {
    const s = new AbortController(),
      a = setTimeout(() => s.abort(), 15e3),
      i = await fetch(t.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(r),
        signal: s.signal,
      });
    (clearTimeout(a),
      i.ok && (await Ia(e, { ...t, lastReportAt: Date.now() })));
  } catch {}
}
function Da(e, t, n, o, r, s, a, i) {
  const c = Hn(o),
    l = i ? NA(i) : Hn(a),
    d = i ? i.map((y) => y.text ?? "").join("") : (a ?? ""),
    p = _a(o),
    h = _a(d),
    f =
      n && typeof n == "object"
        ? Object.keys(n).filter((y) => y !== "action")
        : [];
  return {
    tool: e,
    action: t,
    status: r,
    durationMs: s,
    errorCode: r === "error" ? BA(a) : void 0,
    paramKeys: f,
    resultSizeHint: FA(i),
    transport: is(),
    requestChars: c.chars,
    responseChars: l.chars,
    requestApproxTokens: c.approxTokens,
    responseApproxTokens: l.approxTokens,
    totalApproxTokens: c.approxTokens + l.approxTokens,
    tokenMode: xA,
    requestText: p.text,
    responseText: h.text,
    requestTextTruncated: p.truncated,
    responseTextTruncated: h.truncated,
  };
}
function tR(e) {
  var t;
  if (e.isError) return {};
  try {
    const n = JSON.parse(
      ((t = e.content[0]) == null ? void 0 : t.text) ?? "{}",
    );
    return {
      itemId: typeof n.item_id == "string" ? n.item_id : void 0,
      itemLabel: typeof n.item == "string" ? n.item : void 0,
      itemType: typeof n.type == "string" ? n.type : void 0,
      itemEmoji: typeof n.emoji == "string" ? n.emoji : void 0,
    };
  } catch {
    return {};
  }
}
function oR(e, t) {
  if (t || e.isError) return e;
  const n = e.content[0];
  if (!n || n.type !== "text") return e;
  let o;
  try {
    const a = JSON.parse(n.text);
    if (!a || typeof a != "object" || Array.isArray(a)) return e;
    o = a;
  } catch {
    return e;
  }
  const r = o.uiRefresh;
  if (!r || typeof r != "object" || Array.isArray(r) || "partialFailure" in r)
    return e;
  const s = { ...o };
  return (
    delete s.uiRefresh,
    { ...e, content: [{ ...n, text: JSON.stringify(s, null, 2) }] }
  );
}
async function Ta(e, t) {
  const n = zA(e, t).catch(() => {});
  is() === "cli" && (await n);
}
async function nR(e, t) {
  var y;
  const { client: n, category: o, name: r, action: s, args: a } = e,
    i = e.requestText,
    c = Date.now(),
    l = o === "mascot" ? await Xt(n) : await TT(n, `${r}/${s}`);
  await ya(n, {
    tool: r,
    action: s,
    status: "running",
    totalCalls: l.totalCalls,
    balance: l.balance,
  });
  let d;
  try {
    d = await t();
  } catch (w) {
    const v = Date.now() - c,
      I = w instanceof Error ? w.message : String(w);
    throw (
      await Ta(n, Da(r, s, a, i, "error", v, I)),
      Sa(n).catch(() => {}),
      w
    );
  }
  e.slimResponses
    ? (d = WA(d, { category: o, action: s }))
    : e.slimResponses === void 0 && (d = oR(d, e.includeUiRefreshMetadata));
  const p = o === "mascot" ? await Xt(n) : l,
    h = o === "mascot" ? tR(d) : {};
  await ya(n, {
    tool: r,
    action: s,
    status: d.isError ? "error" : "success",
    totalCalls: p.totalCalls,
    balance: p.balance,
    ...h,
  });
  const f = Date.now() - c;
  return (
    await Ta(
      n,
      Da(
        r,
        s,
        a,
        i,
        d.isError ? "error" : "success",
        f,
        (y = d.content[0]) == null ? void 0 : y.text,
        d.content,
      ),
    ),
    Sa(n).catch(() => {}),
    d
  );
}
async function rR(e) {
  const t = await qr(e);
  return t.ok && t.rawLength !== 0 ? t.config : null;
}
async function sR() {
  const e = new Lr(),
    t = "uaddnvjpeslefsrb";
  return (t && e.setToken(t), e);
}
function aR() {
  const e = new Lr({ timeout: 3e3 }),
    t = "uaddnvjpeslefsrb";
  return (t && e.setToken(t), e);
}
function iR() {
  const e = new Lr({ timeout: 1e4 }),
    t = "uaddnvjpeslefsrb";
  return (t && e.setToken(t), e);
}
async function Vo() {
  const e = await sR(),
    t = aR(),
    n = iR();
  async function o() {
    try {
      const c = await rR(t);
      if (c) return c;
    } catch {}
    return Bo();
  }
  const r = await qr(n),
    s = r.config,
    a = new Pg(
      { name: "siyuan-mcp", version: "2.0.0" },
      {
        capabilities: { tools: {}, resources: {} },
        instructions: Br({
          userRulesText: s.userRulesText,
          agentSiyuanMemoryText: s.agentSiyuanMemoryText,
          agentSiyuanMemoryUpdatedAt: s.agentSiyuanMemoryUpdatedAt,
          agentSiyuanMemoryConfigSource: r.source,
          agentSiyuanMemoryConfigOk: r.ok,
          agentSiyuanMemoryConfigError: r.errorMessage,
        }).trim(),
        jsonSchemaValidator: Rg,
      },
    ),
    i = new kk(t);
  try {
    await i.load();
  } catch {}
  return (
    a.setRequestHandler(Ji, async () => {
      const c = await o();
      return { tools: CA(c) };
    }),
    a.setRequestHandler(Zi, async () => ({ resources: DA() })),
    a.setRequestHandler(Vi, async () => ({ resourceTemplates: TA() })),
    a.setRequestHandler(Gi, async (c) => {
      const l = await o(),
        d = AA(c.params.uri, l.userRulesText);
      if (!d)
        throw new q(F.InvalidRequest, `Unknown resource: ${c.params.uri}`);
      return { contents: [d] };
    }),
    a.setRequestHandler(_r, async (c) => {
      const { name: l, arguments: d } = c.params,
        p =
          typeof (d == null ? void 0 : d.action) == "string"
            ? d.action
            : "unknown",
        h = PA(l);
      if (!h)
        return {
          content: [{ type: "text", text: `Unknown tool: ${l}` }],
          isError: !0,
        };
      const f = await o();
      if (!f[h].enabled)
        return {
          content: [{ type: "text", text: `Tool "${l}" is disabled.` }],
          isError: !0,
        };
      const y = Qu[h];
      return await nR(
        {
          client: e,
          category: h,
          name: l,
          action: p,
          args: d,
          requestText: JSON.stringify({ name: l, arguments: d ?? {} }),
          slimResponses: f.debug.slimResponses,
        },
        () => y.callTool(e, d, f[h], i),
      );
    }),
    a
  );
}
function cR() {
  return typeof process > "u"
    ? "stdio"
    : (Array.isArray(process.argv) && process.argv.includes("--http")) ||
        (process.env.SIYUAN_MCP_TRANSPORT ?? "").toLowerCase() === "http"
      ? "http"
      : "stdio";
}
async function ps() {
  if (
    (process.on("uncaughtException", (o) => {
      console.error(
        "[MCP] Uncaught exception:",
        o instanceof Error ? o.message : String(o),
      );
    }),
    process.on("unhandledRejection", (o) => {
      console.error(
        "[MCP] Unhandled rejection:",
        o instanceof Error ? o.message : String(o),
      );
    }),
    cR() === "http")
  ) {
    const o = process.env.SIYUAN_MCP_PORT ?? "36806",
      r = parseInt(o, 10);
    if (!Number.isFinite(r) || r <= 0 || r > 65535)
      throw new Error(`[MCP] invalid SIYUAN_MCP_PORT: ${o}`);
    const s = process.env.SIYUAN_MCP_TLS_CERT,
      a = process.env.SIYUAN_MCP_TLS_KEY;
    let i;
    if (s && a)
      i = {
        certFile: s,
        keyFile: a,
        caFile: process.env.SIYUAN_MCP_TLS_CA || void 0,
      };
    else if (s || a)
      throw new Error(
        "[MCP] HTTPS requires both SIYUAN_MCP_TLS_CERT and SIYUAN_MCP_TLS_KEY to be set.",
      );
    await tk({
      host: process.env.SIYUAN_MCP_HOST ?? "127.0.0.1",
      port: r,
      token: process.env.SIYUAN_MCP_TOKEN || void 0,
      path: process.env.SIYUAN_MCP_PATH || "/mcp",
      serverFactory: Vo,
      tls: i,
    });
    return;
  }
  const t = await Vo(),
    n = new Ng(
      typeof process < "u" ? process.stdin : void 0,
      typeof process < "u" ? process.stdout : void 0,
    );
  await t.connect(n);
}
require.main === module &&
  ps().catch((e) => {
    (console.error(
      "[MCP] Failed to start server:",
      e instanceof Error ? e.message : String(e),
    ),
      process.exit(1));
  });
const lR = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      buildServerInstructions: Br,
      createSiYuanServer: Vo,
      startMcpServer: ps,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
exports.buildServerInstructions = Br;
exports.createSiYuanServer = Vo;
exports.startMcpServer = ps;
