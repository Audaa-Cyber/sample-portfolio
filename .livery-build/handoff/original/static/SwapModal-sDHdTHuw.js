import { A as e, B as t, C as n, D as r, E as i, F as a, G as o, H as s, I as c, J as l, K as u, L as d, M as f, N as p, O as m, P as h, R as g, S as _, T as v, U as y, V as b, W as x, Y as S, _ as C, a as w, b as T, c as E, d as D, f as ee, g as te, h as ne, i as re, j as O, k as ie, l as ae, m as oe, n as se, o as ce, p as k, q as le, r as ue, s as de, u as fe, v as pe, w as A, x as j, y as M, z as N } from "./boot-3etUfk5i.js";
var P = new WeakMap();
var F = new WeakMap();
var I = new WeakMap();
var L = new WeakMap();
var me = new WeakMap();
var R = new WeakMap();
var z = new WeakMap();
var he = new WeakMap();
var B = new WeakMap();
var ge = new WeakMap();
var _e = new WeakMap();
var ve = new WeakMap();
var V = new WeakMap();
var ye = new WeakMap();
var H = new WeakSet();
var be = class extends O {
  constructor(e, t) {
    super();
    m(this, H);
    x(this, P, undefined);
    x(this, F, undefined);
    x(this, I, undefined);
    x(this, L, undefined);
    x(this, me, undefined);
    x(this, R, undefined);
    x(this, z, undefined);
    x(this, he, undefined);
    x(this, B, undefined);
    x(this, ge, undefined);
    x(this, _e, undefined);
    x(this, ve, undefined);
    x(this, V, undefined);
    x(this, ye, new Set());
    this.options = t;
    b(P, this, e);
    b(z, this, null);
    this.bindMethods();
    this.setOptions(t);
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    if (this.listeners.size === 1) {
      s(F, this).addObserver(this);
      if (je(s(F, this), this.options)) {
        y(H, this, xe).call(this);
      } else {
        this.updateResult();
      }
      y(H, this, Ee).call(this);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.destroy();
    }
  }
  shouldFetchOnReconnect() {
    return Me(s(F, this), this.options, this.options.refetchOnReconnect);
  }
  shouldFetchOnWindowFocus() {
    return Me(s(F, this), this.options, this.options.refetchOnWindowFocus);
  }
  destroy() {
    this.listeners = new Set();
    y(H, this, De).call(this);
    y(H, this, Oe).call(this);
    s(F, this).removeObserver(this);
  }
  setOptions(e) {
    let t = this.options;
    let n = s(F, this);
    this.options = s(P, this).defaultQueryOptions(e);
    if (this.options.enabled !== undefined && typeof this.options.enabled != `boolean` && typeof this.options.enabled != `function` && typeof c(this.options.enabled, s(F, this)) != `boolean`) {
      throw Error(`Expected enabled to be a boolean or a callback that returns a boolean`);
    }
    y(H, this, ke).call(this);
    s(F, this).setOptions(this.options);
    if (t._defaulted && !d(this.options, t)) {
      s(P, this).getQueryCache().notify({
        type: `observerOptionsUpdated`,
        query: s(F, this),
        observer: this
      });
    }
    let r = this.hasListeners();
    if (r && Ne(s(F, this), n, this.options, t)) {
      y(H, this, xe).call(this);
    }
    this.updateResult();
    if (r && (s(F, this) !== n || c(this.options.enabled, s(F, this)) !== c(t.enabled, s(F, this)) || c(this.options.staleTime, s(F, this)) !== c(t.staleTime, s(F, this)))) {
      y(H, this, Ce).call(this);
    }
    let i = y(H, this, we).call(this);
    if (r && (s(F, this) !== n || c(this.options.enabled, s(F, this)) !== c(t.enabled, s(F, this)) || i !== s(V, this))) {
      y(H, this, Te).call(this, i);
    }
  }
  getOptimisticResult(e) {
    let t = s(P, this).getQueryCache().build(s(P, this), e);
    let n = this.createResult(t, e);
    if (!d(this.getCurrentResult(), n)) {
      b(L, this, n);
      b(R, this, this.options);
      b(me, this, s(F, this).state);
    }
    return n;
  }
  getCurrentResult() {
    return s(L, this);
  }
  trackResult(e, t) {
    return new Proxy(e, {
      get: (e, n) => {
        this.trackProp(n);
        if (t != null) {
          t(n);
        }
        return Reflect.get(e, n);
      }
    });
  }
  trackProp(e) {
    s(ye, this).add(e);
  }
  getCurrentQuery() {
    return s(F, this);
  }
  refetch({
    ...e
  } = {}) {
    return this.fetch({
      ...e
    });
  }
  fetchOptimistic(e) {
    let t = s(P, this).defaultQueryOptions(e);
    let n = s(P, this).getQueryCache().build(s(P, this), t);
    let r = () => {};
    let i;
    let a = new Promise(e => {
      i = e;
      r = s(P, this).getQueryCache().subscribe(i => {
        if (i.type === `updated` && i.query.queryHash === n.queryHash && n.state.data !== undefined) {
          r();
          e(this.createResult(n, t));
        }
      });
    });
    return Promise.race([n.fetch().then(() => {
      let e = this.createResult(n, t);
      if (i != null) {
        i(e);
      }
      return e;
    }).finally(() => {
      r();
    }), a]);
  }
  fetch(e) {
    return y(H, this, xe).call(this, {
      ...e,
      cancelRefetch: e.cancelRefetch ?? true
    }).then(() => {
      this.updateResult();
      return s(L, this);
    });
  }
  createResult(e, t) {
    let n = s(F, this);
    let i = this.options;
    let o = s(L, this);
    let l = s(me, this);
    let u = s(R, this);
    let d = e === n ? s(I, this) : e.state;
    let {
      state: f
    } = e;
    let p = {
      ...f
    };
    let m = false;
    let h;
    if (t._optimisticResults) {
      let a = this.hasListeners();
      let o = !a && je(e, t);
      let s = a && Ne(e, n, t, i);
      if (o || s) {
        p = {
          ...p,
          ...r(f.data, e.options)
        };
      }
      if (t._optimisticResults === `isRestoring`) {
        p.fetchStatus = `idle`;
      }
    }
    let {
      error: g,
      errorUpdatedAt: _,
      status: v
    } = p;
    h = p.data;
    let y = false;
    if (t.placeholderData !== undefined && h === undefined && v === `pending`) {
      var x;
      let e;
      if (o != null && o.isPlaceholderData && t.placeholderData === (u == null ? undefined : u.placeholderData)) {
        e = o.data;
        y = true;
      } else {
        e = typeof t.placeholderData == `function` ? t.placeholderData((x = s(ge, this)) == null ? undefined : x.state.data, s(ge, this)) : t.placeholderData;
      }
      if (e !== undefined) {
        v = `success`;
        h = a(o == null ? undefined : o.data, e, t);
        m = true;
      }
    }
    if (t.select && h !== undefined && !y) {
      if (o && h === (l == null ? undefined : l.data) && t.select === s(he, this)) {
        h = s(B, this);
      } else {
        try {
          b(he, this, t.select);
          h = t.select(h);
          h = a(o == null ? undefined : o.data, h, t);
          b(B, this, h);
          b(z, this, null);
        } catch (e) {
          b(z, this, e);
        }
      }
    } else if (h === undefined) {
      b(z, this, null);
    }
    if (s(z, this)) {
      g = s(z, this);
      h = s(B, this);
      _ = Date.now();
      v = `error`;
      m = false;
    }
    let S = p.fetchStatus === `fetching`;
    let C = v === `pending`;
    let w = v === `error`;
    let T = C && S;
    let E = h !== undefined;
    return {
      status: v,
      fetchStatus: p.fetchStatus,
      isPending: C,
      isSuccess: v === `success`,
      isError: w,
      isInitialLoading: T,
      isLoading: T,
      data: h,
      dataUpdatedAt: p.dataUpdatedAt,
      error: g,
      errorUpdatedAt: _,
      failureCount: p.fetchFailureCount,
      failureReason: p.fetchFailureReason,
      errorUpdateCount: p.errorUpdateCount,
      isFetched: e.isFetched(),
      isFetchedAfterMount: p.dataUpdateCount > d.dataUpdateCount || p.errorUpdateCount > d.errorUpdateCount,
      isFetching: S,
      isRefetching: S && !C,
      isLoadingError: w && !E,
      isPaused: p.fetchStatus === `paused`,
      isPlaceholderData: m,
      isRefetchError: w && E,
      isStale: Pe(e, t),
      refetch: this.refetch,
      isEnabled: c(t.enabled, e) !== false
    };
  }
  updateResult() {
    let e = s(L, this);
    let t = this.createResult(s(F, this), this.options);
    b(me, this, s(F, this).state);
    b(R, this, this.options);
    if (s(me, this).data !== undefined) {
      b(ge, this, s(F, this));
    }
    if (d(t, e)) {
      return;
    }
    b(L, this, t);
    let n = (() => {
      if (!e) {
        return true;
      }
      let {
        notifyOnChangeProps: t
      } = this.options;
      let n = typeof t == `function` ? t() : t;
      if (n === `all` || !n && !s(ye, this).size) {
        return true;
      }
      let r = new Set(n ?? s(ye, this));
      if (this.options.throwOnError) {
        r.add(`error`);
      }
      return Object.keys(s(L, this)).some(t => {
        let n = t;
        return s(L, this)[n] !== e[n] && r.has(n);
      });
    })();
    ie.batch(() => {
      if (n) {
        this.listeners.forEach(e => {
          e(s(L, this));
        });
      }
      s(P, this).getQueryCache().notify({
        query: s(F, this),
        type: `observerResultsUpdated`
      });
    });
  }
  onQueryUpdate() {
    this.updateResult();
    if (this.hasListeners()) {
      y(H, this, Ee).call(this);
    }
  }
};
function xe(e) {
  y(H, this, ke).call(this);
  let t = s(F, this).fetch(this.options, e);
  if (e == null || !e.throwOnError) {
    t = t.catch(h);
  }
  return t;
}
function Se(e) {
  return !f() && c(this.options.enabled, s(F, this)) !== false && p(e);
}
function Ce() {
  y(H, this, De).call(this);
  let e = c(this.options.staleTime, s(F, this));
  if (s(L, this).isStale || !y(H, this, Se).call(this, e)) {
    return;
  }
  let n = N(s(L, this).dataUpdatedAt, e) + 1;
  b(_e, this, t.setTimeout(() => {
    if (!s(L, this).isStale) {
      this.updateResult();
    }
  }, n));
}
function we() {
  return c(this.options.refetchInterval, s(F, this)) ?? false;
}
function Te(n) {
  y(H, this, Oe).call(this);
  b(V, this, n);
  if (s(V, this) !== 0 && y(H, this, Se).call(this, s(V, this))) {
    b(ve, this, t.setInterval(() => {
      if (this.options.refetchIntervalInBackground || e.isFocused()) {
        y(H, this, xe).call(this);
      }
    }, s(V, this)));
  }
}
function Ee() {
  y(H, this, Ce).call(this);
  y(H, this, Te).call(this, y(H, this, we).call(this));
}
function De() {
  if (s(_e, this) !== undefined) {
    t.clearTimeout(s(_e, this));
    b(_e, this, undefined);
  }
}
function Oe() {
  if (s(ve, this) !== undefined) {
    t.clearInterval(s(ve, this));
    b(ve, this, undefined);
  }
}
function ke() {
  let e = s(P, this).getQueryCache().build(s(P, this), this.options);
  if (e === s(F, this)) {
    return;
  }
  let t = s(F, this);
  b(F, this, e);
  b(I, this, e.state);
  if (this.hasListeners()) {
    if (t != null) {
      t.removeObserver(this);
    }
    e.addObserver(this);
  }
}
function Ae(e, t) {
  return c(t.enabled, e) !== false && e.state.data === undefined && (e.state.status !== `error` || c(t.retryOnMount, e) !== false);
}
function je(e, t) {
  return Ae(e, t) || e.state.data !== undefined && Me(e, t, t.refetchOnMount);
}
function Me(e, t, n) {
  if (c(t.enabled, e) !== false && c(t.staleTime, e) !== `static`) {
    let r = c(n, e);
    return r === `always` || r !== false && Pe(e, t);
  }
  return false;
}
function Ne(e, t, n, r) {
  return (e !== t || c(r.enabled, e) === false) && (!n.suspense || e.state.status !== `error`) && Pe(e, n);
}
function Pe(e, t) {
  return c(t.enabled, e) !== false && e.isStaleByTime(c(t.staleTime, e));
}
var U = S(le(), 1);
var Fe = U.createContext(false);
var Ie = () => U.useContext(Fe);
Fe.Provider;
var W = u();
function Le() {
  let e = false;
  return {
    clearReset: () => {
      e = false;
    },
    reset: () => {
      e = true;
    },
    isReset: () => e
  };
}
var Re = U.createContext(Le());
var ze = () => U.useContext(Re);
var Be = (e, t, n) => {
  let r = n != null && n.state.error && typeof e.throwOnError == `function` ? g(e.throwOnError, [n.state.error, n]) : e.throwOnError;
  if (e.suspense || r) {
    if (!t.isReset()) {
      e.retryOnMount = false;
    }
  }
};
var Ve = e => {
  U.useEffect(() => {
    e.clearReset();
  }, [e]);
};
var He = ({
  result: e,
  errorResetBoundary: t,
  throwOnError: n,
  query: r,
  suspense: i
}) => e.isError && !t.isReset() && !e.isFetching && r && (i && e.data === undefined || g(n, [e.error, r]));
var Ue = e => {
  if (e.suspense) {
    let t = 1000;
    let n = e => e === `static` ? e : Math.max(e ?? t, t);
    let r = e.staleTime;
    e.staleTime = typeof r == `function` ? (...e) => n(r(...e)) : n(r);
    if (typeof e.gcTime == `number`) {
      e.gcTime = Math.max(e.gcTime, t);
    }
  }
};
var We = (e, t) => (e == null ? undefined : e.suspense) && t.isPending;
var Ge = (e, t, n) => t.fetchOptimistic(e).catch(() => {
  n.clearReset();
});
function Ke(e, t, n) {
  let r = Ie();
  let i = ze();
  let a = o(n);
  let s = a.defaultQueryOptions(e);
  let c = a.getQueryCache().get(s.queryHash);
  let l = e.subscribed !== false;
  s._optimisticResults = r ? `isRestoring` : l ? `optimistic` : undefined;
  Ue(s);
  Be(s, i, c);
  Ve(i);
  let [u] = U.useState(() => new t(a, s));
  let d = u.getOptimisticResult(s);
  let f = !r && l;
  U.useSyncExternalStore(U.useCallback(e => {
    let t = f ? u.subscribe(ie.batchCalls(e)) : h;
    u.updateResult();
    return t;
  }, [u, f]), () => u.getCurrentResult(), () => u.getCurrentResult());
  U.useEffect(() => {
    u.setOptions(s);
  }, [s, u]);
  if (We(s, d)) {
    throw Ge(s, u, i);
  }
  if (He({
    result: d,
    errorResetBoundary: i,
    throwOnError: s.throwOnError,
    query: c,
    suspense: s.suspense
  })) {
    throw d.error;
  }
  if (s.notifyOnChangeProps) {
    return d;
  } else {
    return u.trackResult(d);
  }
}
function qe(e, t) {
  return Ke(e, be, t);
}
var Je = /^-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)$/;
function Ye(e, t) {
  if (t < 0 || !Number.isInteger(t)) {
    throw Error(`Invalid decimals: ${t}`);
  }
  if (!Je.test(e)) {
    throw Error(`Invalid amount: "${e}"`);
  }
  let n = e.startsWith(`-`);
  let [r, i = ``] = (n ? e.slice(1) : e).split(`.`);
  if (i.length > t) {
    throw Error(`Too many decimal places: "${e}" has ${i.length} but max is ${t}`);
  }
  let a = i.padEnd(t, `0`) || `0`;
  let o = BigInt(r || `0`) * 10n ** BigInt(t) + BigInt(a);
  if (n) {
    return -o;
  } else {
    return o;
  }
}
var Xe = `0x2::sui::SUI`;
var Ze = `0xf22da9a24ad027cccb5f2d496cbe91de953d363513db08a3a734d361c7c17503::LOFI::LOFI`;
var Qe = `0xd6147f5f50e2f9f593557e497c9ee0f2387652e2a4ad73ee28bd0bdef5e3f51d`;
var $e = `0xa5a0c25c79e428eba04fb98b3fb2a34db45ab26d4c8faf0d7e39d66a63891e64`;
var et = `0xf1cf0e81048df168ebeb1b8030fad24b3e0b53ae827c25053fff0779c1445b6f`;
var tt = 20000000n;
var nt = {
  SUI: Xe,
  LOFI: Ze
};
function rt(e, t = 9) {
  let n = e.trim();
  if (/[^\d.,\s]/.test(n)) {
    return {
      units: null,
      error: `Use only digits and one decimal point, like 0.5`
    };
  }
  if (/\s|[.,].*[.,]/.test(n)) {
    return {
      units: null,
      error: `Use one decimal point and no spaces or thousands separators, like 1000.5`
    };
  }
  let [r, i = ``] = n.split(/[.,]/);
  if (i.length > t) {
    return {
      units: null,
      error: `Use at most ${t} decimal places`
    };
  } else if (!r && !i) {
    return {
      units: null,
      error: null
    };
  } else {
    return {
      units: Ye(`${r || `0`}.${i || `0`}`, t),
      error: null
    };
  }
}
function it(e, {
  decimals: t = 9,
  maxFraction: n = 4
} = {}) {
  let r = BigInt(e);
  let i = r < 0n;
  let a = i ? -r : r;
  let o = 10n ** BigInt(t);
  let s = a / o;
  let c = (a % o).toString().padStart(t, `0`).slice(0, n).replace(/0+$/, ``);
  return `${i ? `-` : ``}${s}${c ? `.${c}` : ``}`;
}
var at = l((e, t) => {
  t.exports = {};
});
var G = S(l((e, t) => {
  (function (e, t) {
    function n(e, t) {
      if (!e) {
        throw Error(t || `Assertion failed`);
      }
    }
    function r(e, t) {
      e.super_ = t;
      function n() {}
      n.prototype = t.prototype;
      e.prototype = new n();
      e.prototype.constructor = e;
    }
    function i(e, t, n) {
      if (i.isBN(e)) {
        return e;
      }
      this.negative = 0;
      this.words = null;
      this.length = 0;
      this.red = null;
      if (e !== null) {
        if (t === `le` || t === `be`) {
          n = t;
          t = 10;
        }
        this._init(e || 0, t || 10, n || `be`);
      }
    }
    if (typeof e == `object`) {
      e.exports = i;
    } else {
      t.BN = i;
    }
    i.BN = i;
    i.wordSize = 26;
    var a;
    try {
      a = typeof window < `u` && window.Buffer !== undefined ? window.Buffer : at().Buffer;
    } catch {}
    i.isBN = function (e) {
      return e instanceof i || typeof e == `object` && !!e && e.constructor.wordSize === i.wordSize && Array.isArray(e.words);
    };
    i.max = function (e, t) {
      if (e.cmp(t) > 0) {
        return e;
      } else {
        return t;
      }
    };
    i.min = function (e, t) {
      if (e.cmp(t) < 0) {
        return e;
      } else {
        return t;
      }
    };
    i.prototype._init = function (e, t, r) {
      if (typeof e == `number`) {
        return this._initNumber(e, t, r);
      }
      if (typeof e == `object`) {
        return this._initArray(e, t, r);
      }
      if (t === `hex`) {
        t = 16;
      }
      n(t === (t | 0) && t >= 2 && t <= 36);
      e = e.toString().replace(/\s+/g, ``);
      var i = 0;
      if (e[0] === `-`) {
        i++;
        this.negative = 1;
      }
      if (i < e.length) {
        if (t === 16) {
          this._parseHex(e, i, r);
        } else {
          this._parseBase(e, t, i);
          if (r === `le`) {
            this._initArray(this.toArray(), t, r);
          }
        }
      }
    };
    i.prototype._initNumber = function (e, t, r) {
      if (e < 0) {
        this.negative = 1;
        e = -e;
      }
      if (e < 67108864) {
        this.words = [e & 67108863];
        this.length = 1;
      } else if (e < 4503599627370496) {
        this.words = [e & 67108863, e / 67108864 & 67108863];
        this.length = 2;
      } else {
        n(e < 9007199254740992);
        this.words = [e & 67108863, e / 67108864 & 67108863, 1];
        this.length = 3;
      }
      if (r === `le`) {
        this._initArray(this.toArray(), t, r);
      }
    };
    i.prototype._initArray = function (e, t, r) {
      n(typeof e.length == `number`);
      if (e.length <= 0) {
        this.words = [0];
        this.length = 1;
        return this;
      }
      this.length = Math.ceil(e.length / 3);
      this.words = Array(this.length);
      for (var i = 0; i < this.length; i++) {
        this.words[i] = 0;
      }
      var a;
      var o;
      var s = 0;
      if (r === `be`) {
        i = e.length - 1;
        a = 0;
        for (; i >= 0; i -= 3) {
          o = e[i] | e[i - 1] << 8 | e[i - 2] << 16;
          this.words[a] |= o << s & 67108863;
          this.words[a + 1] = o >>> 26 - s & 67108863;
          s += 24;
          if (s >= 26) {
            s -= 26;
            a++;
          }
        }
      } else if (r === `le`) {
        i = 0;
        a = 0;
        for (; i < e.length; i += 3) {
          o = e[i] | e[i + 1] << 8 | e[i + 2] << 16;
          this.words[a] |= o << s & 67108863;
          this.words[a + 1] = o >>> 26 - s & 67108863;
          s += 24;
          if (s >= 26) {
            s -= 26;
            a++;
          }
        }
      }
      return this._strip();
    };
    function o(e, t) {
      var r = e.charCodeAt(t);
      if (r >= 48 && r <= 57) {
        return r - 48;
      }
      if (r >= 65 && r <= 70) {
        return r - 55;
      }
      if (r >= 97 && r <= 102) {
        return r - 87;
      }
      n(false, `Invalid character in ${e}`);
    }
    function s(e, t, n) {
      var r = o(e, n);
      if (n - 1 >= t) {
        r |= o(e, n - 1) << 4;
      }
      return r;
    }
    i.prototype._parseHex = function (e, t, n) {
      this.length = Math.ceil((e.length - t) / 6);
      this.words = Array(this.length);
      for (var r = 0; r < this.length; r++) {
        this.words[r] = 0;
      }
      var i = 0;
      var a = 0;
      var o;
      if (n === `be`) {
        for (r = e.length - 1; r >= t; r -= 2) {
          o = s(e, t, r) << i;
          this.words[a] |= o & 67108863;
          if (i >= 18) {
            i -= 18;
            a += 1;
            this.words[a] |= o >>> 26;
          } else {
            i += 8;
          }
        }
      } else {
        for (r = (e.length - t) % 2 == 0 ? t + 1 : t; r < e.length; r += 2) {
          o = s(e, t, r) << i;
          this.words[a] |= o & 67108863;
          if (i >= 18) {
            i -= 18;
            a += 1;
            this.words[a] |= o >>> 26;
          } else {
            i += 8;
          }
        }
      }
      this._strip();
    };
    function c(e, t, r, i) {
      var a = 0;
      var o = 0;
      for (var s = Math.min(e.length, r), c = t; c < s; c++) {
        var l = e.charCodeAt(c) - 48;
        a *= i;
        o = l >= 49 ? l - 49 + 10 : l >= 17 ? l - 17 + 10 : l;
        n(l >= 0 && o < i, `Invalid character`);
        a += o;
      }
      return a;
    }
    i.prototype._parseBase = function (e, t, n) {
      this.words = [0];
      this.length = 1;
      var r = 0;
      for (var i = 1; i <= 67108863; i *= t) {
        r++;
      }
      r--;
      i = i / t | 0;
      var a = e.length - n;
      var o = a % r;
      for (var s = Math.min(a, a - o) + n, l = 0, u = n; u < s; u += r) {
        l = c(e, u, u + r, t);
        this.imuln(i);
        if (this.words[0] + l < 67108864) {
          this.words[0] += l;
        } else {
          this._iaddn(l);
        }
      }
      if (o !== 0) {
        var d = 1;
        l = c(e, u, e.length, t);
        u = 0;
        for (; u < o; u++) {
          d *= t;
        }
        this.imuln(d);
        if (this.words[0] + l < 67108864) {
          this.words[0] += l;
        } else {
          this._iaddn(l);
        }
      }
      this._strip();
    };
    i.prototype.copy = function (e) {
      e.words = Array(this.length);
      for (var t = 0; t < this.length; t++) {
        e.words[t] = this.words[t];
      }
      e.length = this.length;
      e.negative = this.negative;
      e.red = this.red;
    };
    function l(e, t) {
      e.words = t.words;
      e.length = t.length;
      e.negative = t.negative;
      e.red = t.red;
    }
    i.prototype._move = function (e) {
      l(e, this);
    };
    i.prototype.clone = function () {
      var e = new i(null);
      this.copy(e);
      return e;
    };
    i.prototype._expand = function (e) {
      while (this.length < e) {
        this.words[this.length++] = 0;
      }
      return this;
    };
    i.prototype._strip = function () {
      while (this.length > 1 && this.words[this.length - 1] === 0) {
        this.length--;
      }
      return this._normSign();
    };
    i.prototype._normSign = function () {
      if (this.length === 1 && this.words[0] === 0) {
        this.negative = 0;
      }
      return this;
    };
    if (typeof Symbol < `u` && typeof Symbol.for == `function`) {
      try {
        i.prototype[Symbol.for(`nodejs.util.inspect.custom`)] = u;
      } catch {
        i.prototype.inspect = u;
      }
    } else {
      i.prototype.inspect = u;
    }
    function u() {
      return `${(this.red ? `<BN-R: ` : `<BN: `) + this.toString(16)}>`;
    }
    var d = `.0.00.000.0000.00000.000000.0000000.00000000.000000000.0000000000.00000000000.000000000000.0000000000000.00000000000000.000000000000000.0000000000000000.00000000000000000.000000000000000000.0000000000000000000.00000000000000000000.000000000000000000000.0000000000000000000000.00000000000000000000000.000000000000000000000000.0000000000000000000000000`.split(`.`);
    var f = [0, 0, 25, 16, 12, 11, 10, 9, 8, 8, 7, 7, 7, 7, 6, 6, 6, 6, 6, 6, 6, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5];
    var p = [0, 0, 33554432, 43046721, 16777216, 48828125, 60466176, 40353607, 16777216, 43046721, 10000000, 19487171, 35831808, 62748517, 7529536, 11390625, 16777216, 24137569, 34012224, 47045881, 64000000, 4084101, 5153632, 6436343, 7962624, 9765625, 11881376, 14348907, 17210368, 20511149, 24300000, 28629151, 33554432, 39135393, 45435424, 52521875, 60466176];
    i.prototype.toString = function (e, t) {
      e = e || 10;
      t = t | 0 || 1;
      var r;
      if (e === 16 || e === `hex`) {
        r = ``;
        var i = 0;
        var a = 0;
        for (var o = 0; o < this.length; o++) {
          var s = this.words[o];
          var c = ((s << i | a) & 16777215).toString(16);
          a = s >>> 24 - i & 16777215;
          i += 2;
          if (i >= 26) {
            i -= 26;
            o--;
          }
          r = a !== 0 || o !== this.length - 1 ? d[6 - c.length] + c + r : c + r;
        }
        for (a !== 0 && (r = a.toString(16) + r); r.length % t !== 0;) {
          r = `0${r}`;
        }
        if (this.negative !== 0) {
          r = `-${r}`;
        }
        return r;
      }
      if (e === (e | 0) && e >= 2 && e <= 36) {
        var l = f[e];
        var u = p[e];
        r = ``;
        var m = this.clone();
        for (m.negative = 0; !m.isZero();) {
          var h = m.modrn(u).toString(e);
          m = m.idivn(u);
          r = m.isZero() ? h + r : d[l - h.length] + h + r;
        }
        for (this.isZero() && (r = `0${r}`); r.length % t !== 0;) {
          r = `0${r}`;
        }
        if (this.negative !== 0) {
          r = `-${r}`;
        }
        return r;
      }
      n(false, `Base should be between 2 and 36`);
    };
    i.prototype.toNumber = function () {
      var e = this.words[0];
      if (this.length === 2) {
        e += this.words[1] * 67108864;
      } else if (this.length === 3 && this.words[2] === 1) {
        e += 4503599627370496 + this.words[1] * 67108864;
      } else if (this.length > 2) {
        n(false, `Number can only safely store up to 53 bits`);
      }
      if (this.negative === 0) {
        return e;
      } else {
        return -e;
      }
    };
    i.prototype.toJSON = function () {
      return this.toString(16, 2);
    };
    if (a) {
      i.prototype.toBuffer = function (e, t) {
        return this.toArrayLike(a, e, t);
      };
    }
    i.prototype.toArray = function (e, t) {
      return this.toArrayLike(Array, e, t);
    };
    function m(e, t) {
      if (e.allocUnsafe) {
        return e.allocUnsafe(t);
      } else {
        return new e(t);
      }
    }
    i.prototype.toArrayLike = function (e, t, r) {
      this._strip();
      var i = this.byteLength();
      var a = r || Math.max(1, i);
      n(i <= a, `byte array longer than desired length`);
      n(a > 0, `Requested array length <= 0`);
      var o = m(e, a);
      var s = t === `le` ? `LE` : `BE`;
      this[`_toArrayLike${s}`](o, i);
      return o;
    };
    i.prototype._toArrayLikeLE = function (e, t) {
      var n = 0;
      var r = 0;
      for (var i = 0, a = 0; i < this.length; i++) {
        var o = this.words[i] << a | r;
        e[n++] = o & 255;
        if (n < e.length) {
          e[n++] = o >> 8 & 255;
        }
        if (n < e.length) {
          e[n++] = o >> 16 & 255;
        }
        if (a === 6) {
          if (n < e.length) {
            e[n++] = o >> 24 & 255;
          }
          r = 0;
          a = 0;
        } else {
          r = o >>> 24;
          a += 2;
        }
      }
      if (n < e.length) {
        for (e[n++] = r; n < e.length;) {
          e[n++] = 0;
        }
      }
    };
    i.prototype._toArrayLikeBE = function (e, t) {
      var n = e.length - 1;
      var r = 0;
      for (var i = 0, a = 0; i < this.length; i++) {
        var o = this.words[i] << a | r;
        e[n--] = o & 255;
        if (n >= 0) {
          e[n--] = o >> 8 & 255;
        }
        if (n >= 0) {
          e[n--] = o >> 16 & 255;
        }
        if (a === 6) {
          if (n >= 0) {
            e[n--] = o >> 24 & 255;
          }
          r = 0;
          a = 0;
        } else {
          r = o >>> 24;
          a += 2;
        }
      }
      if (n >= 0) {
        for (e[n--] = r; n >= 0;) {
          e[n--] = 0;
        }
      }
    };
    if (Math.clz32) {
      i.prototype._countBits = function (e) {
        return 32 - Math.clz32(e);
      };
    } else {
      i.prototype._countBits = function (e) {
        var t = e;
        var n = 0;
        if (t >= 4096) {
          n += 13;
          t >>>= 13;
        }
        if (t >= 64) {
          n += 7;
          t >>>= 7;
        }
        if (t >= 8) {
          n += 4;
          t >>>= 4;
        }
        if (t >= 2) {
          n += 2;
          t >>>= 2;
        }
        return n + t;
      };
    }
    i.prototype._zeroBits = function (e) {
      if (e === 0) {
        return 26;
      }
      var t = e;
      var n = 0;
      if (!(t & 8191)) {
        n += 13;
        t >>>= 13;
      }
      if (!(t & 127)) {
        n += 7;
        t >>>= 7;
      }
      if (!(t & 15)) {
        n += 4;
        t >>>= 4;
      }
      if (!(t & 3)) {
        n += 2;
        t >>>= 2;
      }
      if (!(t & 1)) {
        n++;
      }
      return n;
    };
    i.prototype.bitLength = function () {
      var e = this.words[this.length - 1];
      var t = this._countBits(e);
      return (this.length - 1) * 26 + t;
    };
    function h(e) {
      for (var t = Array(e.bitLength()), n = 0; n < t.length; n++) {
        var r = n / 26 | 0;
        var i = n % 26;
        t[n] = e.words[r] >>> i & 1;
      }
      return t;
    }
    i.prototype.zeroBits = function () {
      if (this.isZero()) {
        return 0;
      }
      var e = 0;
      for (var t = 0; t < this.length; t++) {
        var n = this._zeroBits(this.words[t]);
        e += n;
        if (n !== 26) {
          break;
        }
      }
      return e;
    };
    i.prototype.byteLength = function () {
      return Math.ceil(this.bitLength() / 8);
    };
    i.prototype.toTwos = function (e) {
      if (this.negative === 0) {
        return this.clone();
      } else {
        return this.abs().inotn(e).iaddn(1);
      }
    };
    i.prototype.fromTwos = function (e) {
      if (this.testn(e - 1)) {
        return this.notn(e).iaddn(1).ineg();
      } else {
        return this.clone();
      }
    };
    i.prototype.isNeg = function () {
      return this.negative !== 0;
    };
    i.prototype.neg = function () {
      return this.clone().ineg();
    };
    i.prototype.ineg = function () {
      if (!this.isZero()) {
        this.negative ^= 1;
      }
      return this;
    };
    i.prototype.iuor = function (e) {
      while (this.length < e.length) {
        this.words[this.length++] = 0;
      }
      for (var t = 0; t < e.length; t++) {
        this.words[t] = this.words[t] | e.words[t];
      }
      return this._strip();
    };
    i.prototype.ior = function (e) {
      n((this.negative | e.negative) === 0);
      return this.iuor(e);
    };
    i.prototype.or = function (e) {
      if (this.length > e.length) {
        return this.clone().ior(e);
      } else {
        return e.clone().ior(this);
      }
    };
    i.prototype.uor = function (e) {
      if (this.length > e.length) {
        return this.clone().iuor(e);
      } else {
        return e.clone().iuor(this);
      }
    };
    i.prototype.iuand = function (e) {
      for (var t = this.length > e.length ? e : this, n = 0; n < t.length; n++) {
        this.words[n] = this.words[n] & e.words[n];
      }
      this.length = t.length;
      return this._strip();
    };
    i.prototype.iand = function (e) {
      n((this.negative | e.negative) === 0);
      return this.iuand(e);
    };
    i.prototype.and = function (e) {
      if (this.length > e.length) {
        return this.clone().iand(e);
      } else {
        return e.clone().iand(this);
      }
    };
    i.prototype.uand = function (e) {
      if (this.length > e.length) {
        return this.clone().iuand(e);
      } else {
        return e.clone().iuand(this);
      }
    };
    i.prototype.iuxor = function (e) {
      var t;
      var n;
      if (this.length > e.length) {
        t = this;
        n = e;
      } else {
        t = e;
        n = this;
      }
      for (var r = 0; r < n.length; r++) {
        this.words[r] = t.words[r] ^ n.words[r];
      }
      if (this !== t) {
        for (; r < t.length; r++) {
          this.words[r] = t.words[r];
        }
      }
      this.length = t.length;
      return this._strip();
    };
    i.prototype.ixor = function (e) {
      n((this.negative | e.negative) === 0);
      return this.iuxor(e);
    };
    i.prototype.xor = function (e) {
      if (this.length > e.length) {
        return this.clone().ixor(e);
      } else {
        return e.clone().ixor(this);
      }
    };
    i.prototype.uxor = function (e) {
      if (this.length > e.length) {
        return this.clone().iuxor(e);
      } else {
        return e.clone().iuxor(this);
      }
    };
    i.prototype.inotn = function (e) {
      n(typeof e == `number` && e >= 0);
      var t = Math.ceil(e / 26) | 0;
      var r = e % 26;
      this._expand(t);
      if (r > 0) {
        t--;
      }
      for (var i = 0; i < t; i++) {
        this.words[i] = ~this.words[i] & 67108863;
      }
      if (r > 0) {
        this.words[i] = ~this.words[i] & 67108863 >> 26 - r;
      }
      return this._strip();
    };
    i.prototype.notn = function (e) {
      return this.clone().inotn(e);
    };
    i.prototype.setn = function (e, t) {
      n(typeof e == `number` && e >= 0);
      var r = e / 26 | 0;
      var i = e % 26;
      this._expand(r + 1);
      if (t) {
        this.words[r] = this.words[r] | 1 << i;
      } else {
        this.words[r] = this.words[r] & ~(1 << i);
      }
      return this._strip();
    };
    i.prototype.iadd = function (e) {
      var t;
      if (this.negative !== 0 && e.negative === 0) {
        this.negative = 0;
        t = this.isub(e);
        this.negative ^= 1;
        return this._normSign();
      }
      if (this.negative === 0 && e.negative !== 0) {
        e.negative = 0;
        t = this.isub(e);
        e.negative = 1;
        return t._normSign();
      }
      var n;
      var r;
      if (this.length > e.length) {
        n = this;
        r = e;
      } else {
        n = e;
        r = this;
      }
      var i = 0;
      for (var a = 0; a < r.length; a++) {
        t = (n.words[a] | 0) + (r.words[a] | 0) + i;
        this.words[a] = t & 67108863;
        i = t >>> 26;
      }
      for (; i !== 0 && a < n.length; a++) {
        t = (n.words[a] | 0) + i;
        this.words[a] = t & 67108863;
        i = t >>> 26;
      }
      this.length = n.length;
      if (i !== 0) {
        this.words[this.length] = i;
        this.length++;
      } else if (n !== this) {
        for (; a < n.length; a++) {
          this.words[a] = n.words[a];
        }
      }
      return this;
    };
    i.prototype.add = function (e) {
      var t;
      if (e.negative !== 0 && this.negative === 0) {
        e.negative = 0;
        t = this.sub(e);
        e.negative ^= 1;
        return t;
      } else if (e.negative === 0 && this.negative !== 0) {
        this.negative = 0;
        t = e.sub(this);
        this.negative = 1;
        return t;
      } else if (this.length > e.length) {
        return this.clone().iadd(e);
      } else {
        return e.clone().iadd(this);
      }
    };
    i.prototype.isub = function (e) {
      if (e.negative !== 0) {
        e.negative = 0;
        var t = this.iadd(e);
        e.negative = 1;
        return t._normSign();
      }
      if (this.negative !== 0) {
        this.negative = 0;
        this.iadd(e);
        this.negative = 1;
        return this._normSign();
      }
      var n = this.cmp(e);
      if (n === 0) {
        this.negative = 0;
        this.length = 1;
        this.words[0] = 0;
        return this;
      }
      var r;
      var i;
      if (n > 0) {
        r = this;
        i = e;
      } else {
        r = e;
        i = this;
      }
      var a = 0;
      for (var o = 0; o < i.length; o++) {
        t = (r.words[o] | 0) - (i.words[o] | 0) + a;
        a = t >> 26;
        this.words[o] = t & 67108863;
      }
      for (; a !== 0 && o < r.length; o++) {
        t = (r.words[o] | 0) + a;
        a = t >> 26;
        this.words[o] = t & 67108863;
      }
      if (a === 0 && o < r.length && r !== this) {
        for (; o < r.length; o++) {
          this.words[o] = r.words[o];
        }
      }
      this.length = Math.max(this.length, o);
      if (r !== this) {
        this.negative = 1;
      }
      return this._strip();
    };
    i.prototype.sub = function (e) {
      return this.clone().isub(e);
    };
    function g(e, t, n) {
      n.negative = t.negative ^ e.negative;
      var r = e.length + t.length | 0;
      n.length = r;
      r = r - 1 | 0;
      var i = e.words[0] | 0;
      var a = t.words[0] | 0;
      var o = i * a;
      var s = o & 67108863;
      var c = o / 67108864 | 0;
      n.words[0] = s;
      for (var l = 1; l < r; l++) {
        var u = c >>> 26;
        var d = c & 67108863;
        for (var f = Math.min(l, t.length - 1), p = Math.max(0, l - e.length + 1); p <= f; p++) {
          var m = l - p | 0;
          i = e.words[m] | 0;
          a = t.words[p] | 0;
          o = i * a + d;
          u += o / 67108864 | 0;
          d = o & 67108863;
        }
        n.words[l] = d | 0;
        c = u | 0;
      }
      if (c === 0) {
        n.length--;
      } else {
        n.words[l] = c | 0;
      }
      return n._strip();
    }
    function _(e, t, n) {
      var r = e.words;
      var i = t.words;
      var a = n.words;
      var o = 0;
      var s;
      var c;
      var l;
      var u = r[0] | 0;
      var d = u & 8191;
      var f = u >>> 13;
      var p = r[1] | 0;
      var m = p & 8191;
      var h = p >>> 13;
      var g = r[2] | 0;
      var _ = g & 8191;
      var v = g >>> 13;
      var y = r[3] | 0;
      var b = y & 8191;
      var x = y >>> 13;
      var S = r[4] | 0;
      var C = S & 8191;
      var w = S >>> 13;
      var T = r[5] | 0;
      var E = T & 8191;
      var D = T >>> 13;
      var ee = r[6] | 0;
      var te = ee & 8191;
      var ne = ee >>> 13;
      var re = r[7] | 0;
      var O = re & 8191;
      var ie = re >>> 13;
      var ae = r[8] | 0;
      var oe = ae & 8191;
      var se = ae >>> 13;
      var ce = r[9] | 0;
      var k = ce & 8191;
      var le = ce >>> 13;
      var ue = i[0] | 0;
      var de = ue & 8191;
      var fe = ue >>> 13;
      var pe = i[1] | 0;
      var A = pe & 8191;
      var j = pe >>> 13;
      var M = i[2] | 0;
      var N = M & 8191;
      var P = M >>> 13;
      var F = i[3] | 0;
      var I = F & 8191;
      var L = F >>> 13;
      var me = i[4] | 0;
      var R = me & 8191;
      var z = me >>> 13;
      var he = i[5] | 0;
      var B = he & 8191;
      var ge = he >>> 13;
      var _e = i[6] | 0;
      var ve = _e & 8191;
      var V = _e >>> 13;
      var ye = i[7] | 0;
      var H = ye & 8191;
      var be = ye >>> 13;
      var xe = i[8] | 0;
      var Se = xe & 8191;
      var Ce = xe >>> 13;
      var we = i[9] | 0;
      var Te = we & 8191;
      var Ee = we >>> 13;
      n.negative = e.negative ^ t.negative;
      n.length = 19;
      s = Math.imul(d, de);
      c = Math.imul(d, fe);
      c = c + Math.imul(f, de) | 0;
      l = Math.imul(f, fe);
      var De = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (De >>> 26) | 0;
      De &= 67108863;
      s = Math.imul(m, de);
      c = Math.imul(m, fe);
      c = c + Math.imul(h, de) | 0;
      l = Math.imul(h, fe);
      s = s + Math.imul(d, A) | 0;
      c = c + Math.imul(d, j) | 0;
      c = c + Math.imul(f, A) | 0;
      l = l + Math.imul(f, j) | 0;
      var Oe = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (Oe >>> 26) | 0;
      Oe &= 67108863;
      s = Math.imul(_, de);
      c = Math.imul(_, fe);
      c = c + Math.imul(v, de) | 0;
      l = Math.imul(v, fe);
      s = s + Math.imul(m, A) | 0;
      c = c + Math.imul(m, j) | 0;
      c = c + Math.imul(h, A) | 0;
      l = l + Math.imul(h, j) | 0;
      s = s + Math.imul(d, N) | 0;
      c = c + Math.imul(d, P) | 0;
      c = c + Math.imul(f, N) | 0;
      l = l + Math.imul(f, P) | 0;
      var ke = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (ke >>> 26) | 0;
      ke &= 67108863;
      s = Math.imul(b, de);
      c = Math.imul(b, fe);
      c = c + Math.imul(x, de) | 0;
      l = Math.imul(x, fe);
      s = s + Math.imul(_, A) | 0;
      c = c + Math.imul(_, j) | 0;
      c = c + Math.imul(v, A) | 0;
      l = l + Math.imul(v, j) | 0;
      s = s + Math.imul(m, N) | 0;
      c = c + Math.imul(m, P) | 0;
      c = c + Math.imul(h, N) | 0;
      l = l + Math.imul(h, P) | 0;
      s = s + Math.imul(d, I) | 0;
      c = c + Math.imul(d, L) | 0;
      c = c + Math.imul(f, I) | 0;
      l = l + Math.imul(f, L) | 0;
      var Ae = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (Ae >>> 26) | 0;
      Ae &= 67108863;
      s = Math.imul(C, de);
      c = Math.imul(C, fe);
      c = c + Math.imul(w, de) | 0;
      l = Math.imul(w, fe);
      s = s + Math.imul(b, A) | 0;
      c = c + Math.imul(b, j) | 0;
      c = c + Math.imul(x, A) | 0;
      l = l + Math.imul(x, j) | 0;
      s = s + Math.imul(_, N) | 0;
      c = c + Math.imul(_, P) | 0;
      c = c + Math.imul(v, N) | 0;
      l = l + Math.imul(v, P) | 0;
      s = s + Math.imul(m, I) | 0;
      c = c + Math.imul(m, L) | 0;
      c = c + Math.imul(h, I) | 0;
      l = l + Math.imul(h, L) | 0;
      s = s + Math.imul(d, R) | 0;
      c = c + Math.imul(d, z) | 0;
      c = c + Math.imul(f, R) | 0;
      l = l + Math.imul(f, z) | 0;
      var je = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (je >>> 26) | 0;
      je &= 67108863;
      s = Math.imul(E, de);
      c = Math.imul(E, fe);
      c = c + Math.imul(D, de) | 0;
      l = Math.imul(D, fe);
      s = s + Math.imul(C, A) | 0;
      c = c + Math.imul(C, j) | 0;
      c = c + Math.imul(w, A) | 0;
      l = l + Math.imul(w, j) | 0;
      s = s + Math.imul(b, N) | 0;
      c = c + Math.imul(b, P) | 0;
      c = c + Math.imul(x, N) | 0;
      l = l + Math.imul(x, P) | 0;
      s = s + Math.imul(_, I) | 0;
      c = c + Math.imul(_, L) | 0;
      c = c + Math.imul(v, I) | 0;
      l = l + Math.imul(v, L) | 0;
      s = s + Math.imul(m, R) | 0;
      c = c + Math.imul(m, z) | 0;
      c = c + Math.imul(h, R) | 0;
      l = l + Math.imul(h, z) | 0;
      s = s + Math.imul(d, B) | 0;
      c = c + Math.imul(d, ge) | 0;
      c = c + Math.imul(f, B) | 0;
      l = l + Math.imul(f, ge) | 0;
      var Me = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (Me >>> 26) | 0;
      Me &= 67108863;
      s = Math.imul(te, de);
      c = Math.imul(te, fe);
      c = c + Math.imul(ne, de) | 0;
      l = Math.imul(ne, fe);
      s = s + Math.imul(E, A) | 0;
      c = c + Math.imul(E, j) | 0;
      c = c + Math.imul(D, A) | 0;
      l = l + Math.imul(D, j) | 0;
      s = s + Math.imul(C, N) | 0;
      c = c + Math.imul(C, P) | 0;
      c = c + Math.imul(w, N) | 0;
      l = l + Math.imul(w, P) | 0;
      s = s + Math.imul(b, I) | 0;
      c = c + Math.imul(b, L) | 0;
      c = c + Math.imul(x, I) | 0;
      l = l + Math.imul(x, L) | 0;
      s = s + Math.imul(_, R) | 0;
      c = c + Math.imul(_, z) | 0;
      c = c + Math.imul(v, R) | 0;
      l = l + Math.imul(v, z) | 0;
      s = s + Math.imul(m, B) | 0;
      c = c + Math.imul(m, ge) | 0;
      c = c + Math.imul(h, B) | 0;
      l = l + Math.imul(h, ge) | 0;
      s = s + Math.imul(d, ve) | 0;
      c = c + Math.imul(d, V) | 0;
      c = c + Math.imul(f, ve) | 0;
      l = l + Math.imul(f, V) | 0;
      var Ne = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (Ne >>> 26) | 0;
      Ne &= 67108863;
      s = Math.imul(O, de);
      c = Math.imul(O, fe);
      c = c + Math.imul(ie, de) | 0;
      l = Math.imul(ie, fe);
      s = s + Math.imul(te, A) | 0;
      c = c + Math.imul(te, j) | 0;
      c = c + Math.imul(ne, A) | 0;
      l = l + Math.imul(ne, j) | 0;
      s = s + Math.imul(E, N) | 0;
      c = c + Math.imul(E, P) | 0;
      c = c + Math.imul(D, N) | 0;
      l = l + Math.imul(D, P) | 0;
      s = s + Math.imul(C, I) | 0;
      c = c + Math.imul(C, L) | 0;
      c = c + Math.imul(w, I) | 0;
      l = l + Math.imul(w, L) | 0;
      s = s + Math.imul(b, R) | 0;
      c = c + Math.imul(b, z) | 0;
      c = c + Math.imul(x, R) | 0;
      l = l + Math.imul(x, z) | 0;
      s = s + Math.imul(_, B) | 0;
      c = c + Math.imul(_, ge) | 0;
      c = c + Math.imul(v, B) | 0;
      l = l + Math.imul(v, ge) | 0;
      s = s + Math.imul(m, ve) | 0;
      c = c + Math.imul(m, V) | 0;
      c = c + Math.imul(h, ve) | 0;
      l = l + Math.imul(h, V) | 0;
      s = s + Math.imul(d, H) | 0;
      c = c + Math.imul(d, be) | 0;
      c = c + Math.imul(f, H) | 0;
      l = l + Math.imul(f, be) | 0;
      var Pe = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (Pe >>> 26) | 0;
      Pe &= 67108863;
      s = Math.imul(oe, de);
      c = Math.imul(oe, fe);
      c = c + Math.imul(se, de) | 0;
      l = Math.imul(se, fe);
      s = s + Math.imul(O, A) | 0;
      c = c + Math.imul(O, j) | 0;
      c = c + Math.imul(ie, A) | 0;
      l = l + Math.imul(ie, j) | 0;
      s = s + Math.imul(te, N) | 0;
      c = c + Math.imul(te, P) | 0;
      c = c + Math.imul(ne, N) | 0;
      l = l + Math.imul(ne, P) | 0;
      s = s + Math.imul(E, I) | 0;
      c = c + Math.imul(E, L) | 0;
      c = c + Math.imul(D, I) | 0;
      l = l + Math.imul(D, L) | 0;
      s = s + Math.imul(C, R) | 0;
      c = c + Math.imul(C, z) | 0;
      c = c + Math.imul(w, R) | 0;
      l = l + Math.imul(w, z) | 0;
      s = s + Math.imul(b, B) | 0;
      c = c + Math.imul(b, ge) | 0;
      c = c + Math.imul(x, B) | 0;
      l = l + Math.imul(x, ge) | 0;
      s = s + Math.imul(_, ve) | 0;
      c = c + Math.imul(_, V) | 0;
      c = c + Math.imul(v, ve) | 0;
      l = l + Math.imul(v, V) | 0;
      s = s + Math.imul(m, H) | 0;
      c = c + Math.imul(m, be) | 0;
      c = c + Math.imul(h, H) | 0;
      l = l + Math.imul(h, be) | 0;
      s = s + Math.imul(d, Se) | 0;
      c = c + Math.imul(d, Ce) | 0;
      c = c + Math.imul(f, Se) | 0;
      l = l + Math.imul(f, Ce) | 0;
      var U = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (U >>> 26) | 0;
      U &= 67108863;
      s = Math.imul(k, de);
      c = Math.imul(k, fe);
      c = c + Math.imul(le, de) | 0;
      l = Math.imul(le, fe);
      s = s + Math.imul(oe, A) | 0;
      c = c + Math.imul(oe, j) | 0;
      c = c + Math.imul(se, A) | 0;
      l = l + Math.imul(se, j) | 0;
      s = s + Math.imul(O, N) | 0;
      c = c + Math.imul(O, P) | 0;
      c = c + Math.imul(ie, N) | 0;
      l = l + Math.imul(ie, P) | 0;
      s = s + Math.imul(te, I) | 0;
      c = c + Math.imul(te, L) | 0;
      c = c + Math.imul(ne, I) | 0;
      l = l + Math.imul(ne, L) | 0;
      s = s + Math.imul(E, R) | 0;
      c = c + Math.imul(E, z) | 0;
      c = c + Math.imul(D, R) | 0;
      l = l + Math.imul(D, z) | 0;
      s = s + Math.imul(C, B) | 0;
      c = c + Math.imul(C, ge) | 0;
      c = c + Math.imul(w, B) | 0;
      l = l + Math.imul(w, ge) | 0;
      s = s + Math.imul(b, ve) | 0;
      c = c + Math.imul(b, V) | 0;
      c = c + Math.imul(x, ve) | 0;
      l = l + Math.imul(x, V) | 0;
      s = s + Math.imul(_, H) | 0;
      c = c + Math.imul(_, be) | 0;
      c = c + Math.imul(v, H) | 0;
      l = l + Math.imul(v, be) | 0;
      s = s + Math.imul(m, Se) | 0;
      c = c + Math.imul(m, Ce) | 0;
      c = c + Math.imul(h, Se) | 0;
      l = l + Math.imul(h, Ce) | 0;
      s = s + Math.imul(d, Te) | 0;
      c = c + Math.imul(d, Ee) | 0;
      c = c + Math.imul(f, Te) | 0;
      l = l + Math.imul(f, Ee) | 0;
      var Fe = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (Fe >>> 26) | 0;
      Fe &= 67108863;
      s = Math.imul(k, A);
      c = Math.imul(k, j);
      c = c + Math.imul(le, A) | 0;
      l = Math.imul(le, j);
      s = s + Math.imul(oe, N) | 0;
      c = c + Math.imul(oe, P) | 0;
      c = c + Math.imul(se, N) | 0;
      l = l + Math.imul(se, P) | 0;
      s = s + Math.imul(O, I) | 0;
      c = c + Math.imul(O, L) | 0;
      c = c + Math.imul(ie, I) | 0;
      l = l + Math.imul(ie, L) | 0;
      s = s + Math.imul(te, R) | 0;
      c = c + Math.imul(te, z) | 0;
      c = c + Math.imul(ne, R) | 0;
      l = l + Math.imul(ne, z) | 0;
      s = s + Math.imul(E, B) | 0;
      c = c + Math.imul(E, ge) | 0;
      c = c + Math.imul(D, B) | 0;
      l = l + Math.imul(D, ge) | 0;
      s = s + Math.imul(C, ve) | 0;
      c = c + Math.imul(C, V) | 0;
      c = c + Math.imul(w, ve) | 0;
      l = l + Math.imul(w, V) | 0;
      s = s + Math.imul(b, H) | 0;
      c = c + Math.imul(b, be) | 0;
      c = c + Math.imul(x, H) | 0;
      l = l + Math.imul(x, be) | 0;
      s = s + Math.imul(_, Se) | 0;
      c = c + Math.imul(_, Ce) | 0;
      c = c + Math.imul(v, Se) | 0;
      l = l + Math.imul(v, Ce) | 0;
      s = s + Math.imul(m, Te) | 0;
      c = c + Math.imul(m, Ee) | 0;
      c = c + Math.imul(h, Te) | 0;
      l = l + Math.imul(h, Ee) | 0;
      var Ie = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (Ie >>> 26) | 0;
      Ie &= 67108863;
      s = Math.imul(k, N);
      c = Math.imul(k, P);
      c = c + Math.imul(le, N) | 0;
      l = Math.imul(le, P);
      s = s + Math.imul(oe, I) | 0;
      c = c + Math.imul(oe, L) | 0;
      c = c + Math.imul(se, I) | 0;
      l = l + Math.imul(se, L) | 0;
      s = s + Math.imul(O, R) | 0;
      c = c + Math.imul(O, z) | 0;
      c = c + Math.imul(ie, R) | 0;
      l = l + Math.imul(ie, z) | 0;
      s = s + Math.imul(te, B) | 0;
      c = c + Math.imul(te, ge) | 0;
      c = c + Math.imul(ne, B) | 0;
      l = l + Math.imul(ne, ge) | 0;
      s = s + Math.imul(E, ve) | 0;
      c = c + Math.imul(E, V) | 0;
      c = c + Math.imul(D, ve) | 0;
      l = l + Math.imul(D, V) | 0;
      s = s + Math.imul(C, H) | 0;
      c = c + Math.imul(C, be) | 0;
      c = c + Math.imul(w, H) | 0;
      l = l + Math.imul(w, be) | 0;
      s = s + Math.imul(b, Se) | 0;
      c = c + Math.imul(b, Ce) | 0;
      c = c + Math.imul(x, Se) | 0;
      l = l + Math.imul(x, Ce) | 0;
      s = s + Math.imul(_, Te) | 0;
      c = c + Math.imul(_, Ee) | 0;
      c = c + Math.imul(v, Te) | 0;
      l = l + Math.imul(v, Ee) | 0;
      var W = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (W >>> 26) | 0;
      W &= 67108863;
      s = Math.imul(k, I);
      c = Math.imul(k, L);
      c = c + Math.imul(le, I) | 0;
      l = Math.imul(le, L);
      s = s + Math.imul(oe, R) | 0;
      c = c + Math.imul(oe, z) | 0;
      c = c + Math.imul(se, R) | 0;
      l = l + Math.imul(se, z) | 0;
      s = s + Math.imul(O, B) | 0;
      c = c + Math.imul(O, ge) | 0;
      c = c + Math.imul(ie, B) | 0;
      l = l + Math.imul(ie, ge) | 0;
      s = s + Math.imul(te, ve) | 0;
      c = c + Math.imul(te, V) | 0;
      c = c + Math.imul(ne, ve) | 0;
      l = l + Math.imul(ne, V) | 0;
      s = s + Math.imul(E, H) | 0;
      c = c + Math.imul(E, be) | 0;
      c = c + Math.imul(D, H) | 0;
      l = l + Math.imul(D, be) | 0;
      s = s + Math.imul(C, Se) | 0;
      c = c + Math.imul(C, Ce) | 0;
      c = c + Math.imul(w, Se) | 0;
      l = l + Math.imul(w, Ce) | 0;
      s = s + Math.imul(b, Te) | 0;
      c = c + Math.imul(b, Ee) | 0;
      c = c + Math.imul(x, Te) | 0;
      l = l + Math.imul(x, Ee) | 0;
      var Le = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (Le >>> 26) | 0;
      Le &= 67108863;
      s = Math.imul(k, R);
      c = Math.imul(k, z);
      c = c + Math.imul(le, R) | 0;
      l = Math.imul(le, z);
      s = s + Math.imul(oe, B) | 0;
      c = c + Math.imul(oe, ge) | 0;
      c = c + Math.imul(se, B) | 0;
      l = l + Math.imul(se, ge) | 0;
      s = s + Math.imul(O, ve) | 0;
      c = c + Math.imul(O, V) | 0;
      c = c + Math.imul(ie, ve) | 0;
      l = l + Math.imul(ie, V) | 0;
      s = s + Math.imul(te, H) | 0;
      c = c + Math.imul(te, be) | 0;
      c = c + Math.imul(ne, H) | 0;
      l = l + Math.imul(ne, be) | 0;
      s = s + Math.imul(E, Se) | 0;
      c = c + Math.imul(E, Ce) | 0;
      c = c + Math.imul(D, Se) | 0;
      l = l + Math.imul(D, Ce) | 0;
      s = s + Math.imul(C, Te) | 0;
      c = c + Math.imul(C, Ee) | 0;
      c = c + Math.imul(w, Te) | 0;
      l = l + Math.imul(w, Ee) | 0;
      var Re = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (Re >>> 26) | 0;
      Re &= 67108863;
      s = Math.imul(k, B);
      c = Math.imul(k, ge);
      c = c + Math.imul(le, B) | 0;
      l = Math.imul(le, ge);
      s = s + Math.imul(oe, ve) | 0;
      c = c + Math.imul(oe, V) | 0;
      c = c + Math.imul(se, ve) | 0;
      l = l + Math.imul(se, V) | 0;
      s = s + Math.imul(O, H) | 0;
      c = c + Math.imul(O, be) | 0;
      c = c + Math.imul(ie, H) | 0;
      l = l + Math.imul(ie, be) | 0;
      s = s + Math.imul(te, Se) | 0;
      c = c + Math.imul(te, Ce) | 0;
      c = c + Math.imul(ne, Se) | 0;
      l = l + Math.imul(ne, Ce) | 0;
      s = s + Math.imul(E, Te) | 0;
      c = c + Math.imul(E, Ee) | 0;
      c = c + Math.imul(D, Te) | 0;
      l = l + Math.imul(D, Ee) | 0;
      var ze = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (ze >>> 26) | 0;
      ze &= 67108863;
      s = Math.imul(k, ve);
      c = Math.imul(k, V);
      c = c + Math.imul(le, ve) | 0;
      l = Math.imul(le, V);
      s = s + Math.imul(oe, H) | 0;
      c = c + Math.imul(oe, be) | 0;
      c = c + Math.imul(se, H) | 0;
      l = l + Math.imul(se, be) | 0;
      s = s + Math.imul(O, Se) | 0;
      c = c + Math.imul(O, Ce) | 0;
      c = c + Math.imul(ie, Se) | 0;
      l = l + Math.imul(ie, Ce) | 0;
      s = s + Math.imul(te, Te) | 0;
      c = c + Math.imul(te, Ee) | 0;
      c = c + Math.imul(ne, Te) | 0;
      l = l + Math.imul(ne, Ee) | 0;
      var Be = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (Be >>> 26) | 0;
      Be &= 67108863;
      s = Math.imul(k, H);
      c = Math.imul(k, be);
      c = c + Math.imul(le, H) | 0;
      l = Math.imul(le, be);
      s = s + Math.imul(oe, Se) | 0;
      c = c + Math.imul(oe, Ce) | 0;
      c = c + Math.imul(se, Se) | 0;
      l = l + Math.imul(se, Ce) | 0;
      s = s + Math.imul(O, Te) | 0;
      c = c + Math.imul(O, Ee) | 0;
      c = c + Math.imul(ie, Te) | 0;
      l = l + Math.imul(ie, Ee) | 0;
      var Ve = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (Ve >>> 26) | 0;
      Ve &= 67108863;
      s = Math.imul(k, Se);
      c = Math.imul(k, Ce);
      c = c + Math.imul(le, Se) | 0;
      l = Math.imul(le, Ce);
      s = s + Math.imul(oe, Te) | 0;
      c = c + Math.imul(oe, Ee) | 0;
      c = c + Math.imul(se, Te) | 0;
      l = l + Math.imul(se, Ee) | 0;
      var He = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (He >>> 26) | 0;
      He &= 67108863;
      s = Math.imul(k, Te);
      c = Math.imul(k, Ee);
      c = c + Math.imul(le, Te) | 0;
      l = Math.imul(le, Ee);
      var Ue = (o + s | 0) + ((c & 8191) << 13) | 0;
      o = (l + (c >>> 13) | 0) + (Ue >>> 26) | 0;
      Ue &= 67108863;
      a[0] = De;
      a[1] = Oe;
      a[2] = ke;
      a[3] = Ae;
      a[4] = je;
      a[5] = Me;
      a[6] = Ne;
      a[7] = Pe;
      a[8] = U;
      a[9] = Fe;
      a[10] = Ie;
      a[11] = W;
      a[12] = Le;
      a[13] = Re;
      a[14] = ze;
      a[15] = Be;
      a[16] = Ve;
      a[17] = He;
      a[18] = Ue;
      if (o !== 0) {
        a[19] = o;
        n.length++;
      }
      return n;
    }
    if (!Math.imul) {
      _ = g;
    }
    function v(e, t, n) {
      n.negative = t.negative ^ e.negative;
      n.length = e.length + t.length;
      var r = 0;
      var i = 0;
      for (var a = 0; a < n.length - 1; a++) {
        var o = i;
        i = 0;
        var s = r & 67108863;
        for (var c = Math.min(a, t.length - 1), l = Math.max(0, a - e.length + 1); l <= c; l++) {
          var u = a - l;
          var d = (e.words[u] | 0) * (t.words[l] | 0);
          var f = d & 67108863;
          o = o + (d / 67108864 | 0) | 0;
          f = f + s | 0;
          s = f & 67108863;
          o = o + (f >>> 26) | 0;
          i += o >>> 26;
          o &= 67108863;
        }
        n.words[a] = s;
        r = o;
        o = i;
      }
      if (r === 0) {
        n.length--;
      } else {
        n.words[a] = r;
      }
      return n._strip();
    }
    function y(e, t, n) {
      return v(e, t, n);
    }
    i.prototype.mulTo = function (e, t) {
      var n;
      var r = this.length + e.length;
      n = this.length === 10 && e.length === 10 ? _(this, e, t) : r < 63 ? g(this, e, t) : r < 1024 ? v(this, e, t) : y(this, e, t);
      return n;
    };
    function b(e, t) {
      this.x = e;
      this.y = t;
    }
    b.prototype.makeRBT = function (e) {
      var t = Array(e);
      var n = i.prototype._countBits(e) - 1;
      for (var r = 0; r < e; r++) {
        t[r] = this.revBin(r, n, e);
      }
      return t;
    };
    b.prototype.revBin = function (e, t, n) {
      if (e === 0 || e === n - 1) {
        return e;
      }
      var r = 0;
      for (var i = 0; i < t; i++) {
        r |= (e & 1) << t - i - 1;
        e >>= 1;
      }
      return r;
    };
    b.prototype.permute = function (e, t, n, r, i, a) {
      for (var o = 0; o < a; o++) {
        r[o] = t[e[o]];
        i[o] = n[e[o]];
      }
    };
    b.prototype.transform = function (e, t, n, r, i, a) {
      this.permute(a, e, t, n, r, i);
      for (var o = 1; o < i; o <<= 1) {
        for (var s = o << 1, c = Math.cos(Math.PI * 2 / s), l = Math.sin(Math.PI * 2 / s), u = 0; u < i; u += s) {
          var d = c;
          var f = l;
          for (var p = 0; p < o; p++) {
            var m = n[u + p];
            var h = r[u + p];
            var g = n[u + p + o];
            var _ = r[u + p + o];
            var v = d * g - f * _;
            _ = d * _ + f * g;
            g = v;
            n[u + p] = m + g;
            r[u + p] = h + _;
            n[u + p + o] = m - g;
            r[u + p + o] = h - _;
            if (p !== s) {
              v = c * d - l * f;
              f = c * f + l * d;
              d = v;
            }
          }
        }
      }
    };
    b.prototype.guessLen13b = function (e, t) {
      var n = Math.max(t, e) | 1;
      var r = n & 1;
      var i = 0;
      for (n = n / 2 | 0; n; n >>>= 1) {
        i++;
      }
      return 1 << i + 1 + r;
    };
    b.prototype.conjugate = function (e, t, n) {
      if (!(n <= 1)) {
        for (var r = 0; r < n / 2; r++) {
          var i = e[r];
          e[r] = e[n - r - 1];
          e[n - r - 1] = i;
          i = t[r];
          t[r] = -t[n - r - 1];
          t[n - r - 1] = -i;
        }
      }
    };
    b.prototype.normalize13b = function (e, t) {
      var n = 0;
      for (var r = 0; r < t / 2; r++) {
        var i = Math.round(e[r * 2 + 1] / t) * 8192 + Math.round(e[r * 2] / t) + n;
        e[r] = i & 67108863;
        n = i < 67108864 ? 0 : i / 67108864 | 0;
      }
      return e;
    };
    b.prototype.convert13b = function (e, t, r, i) {
      var a = 0;
      for (var o = 0; o < t; o++) {
        a += e[o] | 0;
        r[o * 2] = a & 8191;
        a >>>= 13;
        r[o * 2 + 1] = a & 8191;
        a >>>= 13;
      }
      for (o = t * 2; o < i; ++o) {
        r[o] = 0;
      }
      n(a === 0);
      n(!(a & -8192));
    };
    b.prototype.stub = function (e) {
      var t = Array(e);
      for (var n = 0; n < e; n++) {
        t[n] = 0;
      }
      return t;
    };
    b.prototype.mulp = function (e, t, n) {
      var r = this.guessLen13b(e.length, t.length) * 2;
      var i = this.makeRBT(r);
      var a = this.stub(r);
      var o = Array(r);
      var s = Array(r);
      var c = Array(r);
      var l = Array(r);
      var u = Array(r);
      var d = Array(r);
      var f = n.words;
      f.length = r;
      this.convert13b(e.words, e.length, o, r);
      this.convert13b(t.words, t.length, l, r);
      this.transform(o, a, s, c, r, i);
      this.transform(l, a, u, d, r, i);
      for (var p = 0; p < r; p++) {
        var m = s[p] * u[p] - c[p] * d[p];
        c[p] = s[p] * d[p] + c[p] * u[p];
        s[p] = m;
      }
      this.conjugate(s, c, r);
      this.transform(s, c, f, a, r, i);
      this.conjugate(f, a, r);
      this.normalize13b(f, r);
      n.negative = e.negative ^ t.negative;
      n.length = e.length + t.length;
      return n._strip();
    };
    i.prototype.mul = function (e) {
      var t = new i(null);
      t.words = Array(this.length + e.length);
      return this.mulTo(e, t);
    };
    i.prototype.mulf = function (e) {
      var t = new i(null);
      t.words = Array(this.length + e.length);
      return y(this, e, t);
    };
    i.prototype.imul = function (e) {
      return this.clone().mulTo(e, this);
    };
    i.prototype.imuln = function (e) {
      var t = e < 0;
      if (t) {
        e = -e;
      }
      n(typeof e == `number`);
      n(e < 67108864);
      var r = 0;
      for (var i = 0; i < this.length; i++) {
        var a = (this.words[i] | 0) * e;
        var o = (a & 67108863) + (r & 67108863);
        r >>= 26;
        r += a / 67108864 | 0;
        r += o >>> 26;
        this.words[i] = o & 67108863;
      }
      if (r !== 0) {
        this.words[i] = r;
        this.length++;
      }
      this.length = e === 0 ? 1 : this.length;
      if (t) {
        return this.ineg();
      } else {
        return this;
      }
    };
    i.prototype.muln = function (e) {
      return this.clone().imuln(e);
    };
    i.prototype.sqr = function () {
      return this.mul(this);
    };
    i.prototype.isqr = function () {
      return this.imul(this.clone());
    };
    i.prototype.pow = function (e) {
      var t = h(e);
      if (t.length === 0) {
        return new i(1);
      }
      for (var n = this, r = 0; r < t.length && t[r] === 0; n = n.sqr()) {
        r++;
      }
      if (++r < t.length) {
        for (var a = n.sqr(); r < t.length; r++, a = a.sqr()) {
          if (t[r] !== 0) {
            n = n.mul(a);
          }
        }
      }
      return n;
    };
    i.prototype.iushln = function (e) {
      n(typeof e == `number` && e >= 0);
      var t = e % 26;
      var r = (e - t) / 26;
      var i = 67108863 >>> 26 - t << 26 - t;
      var a;
      if (t !== 0) {
        var o = 0;
        for (a = 0; a < this.length; a++) {
          var s = this.words[a] & i;
          var c = (this.words[a] | 0) - s << t;
          this.words[a] = c | o;
          o = s >>> 26 - t;
        }
        if (o) {
          this.words[a] = o;
          this.length++;
        }
      }
      if (r !== 0) {
        for (a = this.length - 1; a >= 0; a--) {
          this.words[a + r] = this.words[a];
        }
        for (a = 0; a < r; a++) {
          this.words[a] = 0;
        }
        this.length += r;
      }
      return this._strip();
    };
    i.prototype.ishln = function (e) {
      n(this.negative === 0);
      return this.iushln(e);
    };
    i.prototype.iushrn = function (e, t, r) {
      n(typeof e == `number` && e >= 0);
      var i = t ? (t - t % 26) / 26 : 0;
      var a = e % 26;
      var o = Math.min((e - a) / 26, this.length);
      var s = 67108863 >>> a << a ^ 67108863;
      var c = r;
      i -= o;
      i = Math.max(0, i);
      if (c) {
        for (var l = 0; l < o; l++) {
          c.words[l] = this.words[l];
        }
        c.length = o;
      }
      if (o !== 0) {
        if (this.length > o) {
          this.length -= o;
          l = 0;
          for (; l < this.length; l++) {
            this.words[l] = this.words[l + o];
          }
        } else {
          this.words[0] = 0;
          this.length = 1;
        }
      }
      var u = 0;
      for (l = this.length - 1; l >= 0 && (u !== 0 || l >= i); l--) {
        var d = this.words[l] | 0;
        this.words[l] = u << 26 - a | d >>> a;
        u = d & s;
      }
      if (c && u !== 0) {
        c.words[c.length++] = u;
      }
      if (this.length === 0) {
        this.words[0] = 0;
        this.length = 1;
      }
      return this._strip();
    };
    i.prototype.ishrn = function (e, t, r) {
      n(this.negative === 0);
      return this.iushrn(e, t, r);
    };
    i.prototype.shln = function (e) {
      return this.clone().ishln(e);
    };
    i.prototype.ushln = function (e) {
      return this.clone().iushln(e);
    };
    i.prototype.shrn = function (e) {
      return this.clone().ishrn(e);
    };
    i.prototype.ushrn = function (e) {
      return this.clone().iushrn(e);
    };
    i.prototype.testn = function (e) {
      n(typeof e == `number` && e >= 0);
      var t = e % 26;
      var r = (e - t) / 26;
      var i = 1 << t;
      if (this.length <= r) {
        return false;
      } else {
        return !!(this.words[r] & i);
      }
    };
    i.prototype.imaskn = function (e) {
      n(typeof e == `number` && e >= 0);
      var t = e % 26;
      var r = (e - t) / 26;
      n(this.negative === 0, `imaskn works only with positive numbers`);
      if (this.length <= r) {
        return this;
      }
      if (t !== 0) {
        r++;
      }
      this.length = Math.min(r, this.length);
      if (t !== 0) {
        var i = 67108863 >>> t << t ^ 67108863;
        this.words[this.length - 1] &= i;
      }
      if (this.length === 0) {
        this.words[0] = 0;
        this.length = 1;
      }
      return this._strip();
    };
    i.prototype.maskn = function (e) {
      return this.clone().imaskn(e);
    };
    i.prototype.iaddn = function (e) {
      n(typeof e == `number`);
      n(e < 67108864);
      if (e < 0) {
        return this.isubn(-e);
      } else if (this.negative === 0) {
        return this._iaddn(e);
      } else if (this.length === 1 && (this.words[0] | 0) <= e) {
        this.words[0] = e - (this.words[0] | 0);
        this.negative = 0;
        return this;
      } else {
        this.negative = 0;
        this.isubn(e);
        this.negative = 1;
        return this;
      }
    };
    i.prototype._iaddn = function (e) {
      this.words[0] += e;
      for (var t = 0; t < this.length && this.words[t] >= 67108864; t++) {
        this.words[t] -= 67108864;
        if (t === this.length - 1) {
          this.words[t + 1] = 1;
        } else {
          this.words[t + 1]++;
        }
      }
      this.length = Math.max(this.length, t + 1);
      return this;
    };
    i.prototype.isubn = function (e) {
      n(typeof e == `number`);
      n(e < 67108864);
      if (e < 0) {
        return this.iaddn(-e);
      }
      if (this.negative !== 0) {
        this.negative = 0;
        this.iaddn(e);
        this.negative = 1;
        return this;
      }
      this.words[0] -= e;
      if (this.length === 1 && this.words[0] < 0) {
        this.words[0] = -this.words[0];
        this.negative = 1;
      } else {
        for (var t = 0; t < this.length && this.words[t] < 0; t++) {
          this.words[t] += 67108864;
          --this.words[t + 1];
        }
      }
      return this._strip();
    };
    i.prototype.addn = function (e) {
      return this.clone().iaddn(e);
    };
    i.prototype.subn = function (e) {
      return this.clone().isubn(e);
    };
    i.prototype.iabs = function () {
      this.negative = 0;
      return this;
    };
    i.prototype.abs = function () {
      return this.clone().iabs();
    };
    i.prototype._ishlnsubmul = function (e, t, r) {
      var i = e.length + r;
      var a;
      this._expand(i);
      var o;
      var s = 0;
      for (a = 0; a < e.length; a++) {
        o = (this.words[a + r] | 0) + s;
        var c = (e.words[a] | 0) * t;
        o -= c & 67108863;
        s = (o >> 26) - (c / 67108864 | 0);
        this.words[a + r] = o & 67108863;
      }
      for (; a < this.length - r; a++) {
        o = (this.words[a + r] | 0) + s;
        s = o >> 26;
        this.words[a + r] = o & 67108863;
      }
      if (s === 0) {
        return this._strip();
      }
      n(s === -1);
      s = 0;
      a = 0;
      for (; a < this.length; a++) {
        o = -(this.words[a] | 0) + s;
        s = o >> 26;
        this.words[a] = o & 67108863;
      }
      this.negative = 1;
      return this._strip();
    };
    i.prototype._wordDiv = function (e, t) {
      var n = this.length - e.length;
      var r = this.clone();
      var a = e;
      var o = a.words[a.length - 1] | 0;
      n = 26 - this._countBits(o);
      if (n !== 0) {
        a = a.ushln(n);
        r.iushln(n);
        o = a.words[a.length - 1] | 0;
      }
      var s = r.length - a.length;
      var c;
      if (t !== `mod`) {
        c = new i(null);
        c.length = s + 1;
        c.words = Array(c.length);
        for (var l = 0; l < c.length; l++) {
          c.words[l] = 0;
        }
      }
      var u = r.clone()._ishlnsubmul(a, 1, s);
      if (u.negative === 0) {
        r = u;
        if (c) {
          c.words[s] = 1;
        }
      }
      for (var d = s - 1; d >= 0; d--) {
        var f = (r.words[a.length + d] | 0) * 67108864 + (r.words[a.length + d - 1] | 0);
        f = Math.min(f / o | 0, 67108863);
        r._ishlnsubmul(a, f, d);
        while (r.negative !== 0) {
          f--;
          r.negative = 0;
          r._ishlnsubmul(a, 1, d);
          if (!r.isZero()) {
            r.negative ^= 1;
          }
        }
        if (c) {
          c.words[d] = f;
        }
      }
      if (c) {
        c._strip();
      }
      r._strip();
      if (t !== `div` && n !== 0) {
        r.iushrn(n);
      }
      return {
        div: c || null,
        mod: r
      };
    };
    i.prototype.divmod = function (e, t, r) {
      n(!e.isZero());
      if (this.isZero()) {
        return {
          div: new i(0),
          mod: new i(0)
        };
      }
      var a;
      var o;
      var s;
      if (this.negative !== 0 && e.negative === 0) {
        s = this.neg().divmod(e, t);
        if (t !== `mod`) {
          a = s.div.neg();
        }
        if (t !== `div`) {
          o = s.mod.neg();
          if (r && o.negative !== 0) {
            o.iadd(e);
          }
        }
        return {
          div: a,
          mod: o
        };
      } else if (this.negative === 0 && e.negative !== 0) {
        s = this.divmod(e.neg(), t);
        if (t !== `mod`) {
          a = s.div.neg();
        }
        return {
          div: a,
          mod: s.mod
        };
      } else if ((this.negative & e.negative) === 0) {
        if (e.length > this.length || this.cmp(e) < 0) {
          return {
            div: new i(0),
            mod: this
          };
        } else if (e.length === 1) {
          if (t === `div`) {
            return {
              div: this.divn(e.words[0]),
              mod: null
            };
          } else if (t === `mod`) {
            return {
              div: null,
              mod: new i(this.modrn(e.words[0]))
            };
          } else {
            return {
              div: this.divn(e.words[0]),
              mod: new i(this.modrn(e.words[0]))
            };
          }
        } else {
          return this._wordDiv(e, t);
        }
      } else {
        s = this.neg().divmod(e.neg(), t);
        if (t !== `div`) {
          o = s.mod.neg();
          if (r && o.negative !== 0) {
            o.isub(e);
          }
        }
        return {
          div: s.div,
          mod: o
        };
      }
    };
    i.prototype.div = function (e) {
      return this.divmod(e, `div`, false).div;
    };
    i.prototype.mod = function (e) {
      return this.divmod(e, `mod`, false).mod;
    };
    i.prototype.umod = function (e) {
      return this.divmod(e, `mod`, true).mod;
    };
    i.prototype.divRound = function (e) {
      var t = this.divmod(e);
      if (t.mod.isZero()) {
        return t.div;
      }
      var n = t.div.negative === 0 ? t.mod : t.mod.isub(e);
      var r = e.ushrn(1);
      var i = e.andln(1);
      var a = n.cmp(r);
      if (a < 0 || i === 1 && a === 0) {
        return t.div;
      } else if (t.div.negative === 0) {
        return t.div.iaddn(1);
      } else {
        return t.div.isubn(1);
      }
    };
    i.prototype.modrn = function (e) {
      var t = e < 0;
      if (t) {
        e = -e;
      }
      n(e <= 67108863);
      var r = 67108864 % e;
      var i = 0;
      for (var a = this.length - 1; a >= 0; a--) {
        i = (r * i + (this.words[a] | 0)) % e;
      }
      if (t) {
        return -i;
      } else {
        return i;
      }
    };
    i.prototype.modn = function (e) {
      return this.modrn(e);
    };
    i.prototype.idivn = function (e) {
      var t = e < 0;
      if (t) {
        e = -e;
      }
      n(e <= 67108863);
      var r = 0;
      for (var i = this.length - 1; i >= 0; i--) {
        var a = (this.words[i] | 0) + r * 67108864;
        this.words[i] = a / e | 0;
        r = a % e;
      }
      this._strip();
      if (t) {
        return this.ineg();
      } else {
        return this;
      }
    };
    i.prototype.divn = function (e) {
      return this.clone().idivn(e);
    };
    i.prototype.egcd = function (e) {
      n(e.negative === 0);
      n(!e.isZero());
      var t = this;
      var r = e.clone();
      t = t.negative === 0 ? t.clone() : t.umod(e);
      var a = new i(1);
      var o = new i(0);
      var s = new i(0);
      var c = new i(1);
      var l = 0;
      for (; t.isEven() && r.isEven();) {
        t.iushrn(1);
        r.iushrn(1);
        ++l;
      }
      for (var u = r.clone(), d = t.clone(); !t.isZero();) {
        for (var f = 0, p = 1; (t.words[0] & p) === 0 && f < 26; p <<= 1) {
          ++f;
        }
        if (f > 0) {
          for (t.iushrn(f); f-- > 0;) {
            if (a.isOdd() || o.isOdd()) {
              a.iadd(u);
              o.isub(d);
            }
            a.iushrn(1);
            o.iushrn(1);
          }
        }
        for (var m = 0, h = 1; (r.words[0] & h) === 0 && m < 26; h <<= 1) {
          ++m;
        }
        if (m > 0) {
          for (r.iushrn(m); m-- > 0;) {
            if (s.isOdd() || c.isOdd()) {
              s.iadd(u);
              c.isub(d);
            }
            s.iushrn(1);
            c.iushrn(1);
          }
        }
        if (t.cmp(r) >= 0) {
          t.isub(r);
          a.isub(s);
          o.isub(c);
        } else {
          r.isub(t);
          s.isub(a);
          c.isub(o);
        }
      }
      return {
        a: s,
        b: c,
        gcd: r.iushln(l)
      };
    };
    i.prototype._invmp = function (e) {
      n(e.negative === 0);
      n(!e.isZero());
      var t = this;
      var r = e.clone();
      t = t.negative === 0 ? t.clone() : t.umod(e);
      for (var a = new i(1), o = new i(0), s = r.clone(); t.cmpn(1) > 0 && r.cmpn(1) > 0;) {
        for (var c = 0, l = 1; (t.words[0] & l) === 0 && c < 26; l <<= 1) {
          ++c;
        }
        if (c > 0) {
          for (t.iushrn(c); c-- > 0;) {
            if (a.isOdd()) {
              a.iadd(s);
            }
            a.iushrn(1);
          }
        }
        for (var u = 0, d = 1; (r.words[0] & d) === 0 && u < 26; d <<= 1) {
          ++u;
        }
        if (u > 0) {
          for (r.iushrn(u); u-- > 0;) {
            if (o.isOdd()) {
              o.iadd(s);
            }
            o.iushrn(1);
          }
        }
        if (t.cmp(r) >= 0) {
          t.isub(r);
          a.isub(o);
        } else {
          r.isub(t);
          o.isub(a);
        }
      }
      var f = t.cmpn(1) === 0 ? a : o;
      if (f.cmpn(0) < 0) {
        f.iadd(e);
      }
      return f;
    };
    i.prototype.gcd = function (e) {
      if (this.isZero()) {
        return e.abs();
      }
      if (e.isZero()) {
        return this.abs();
      }
      var t = this.clone();
      var n = e.clone();
      t.negative = 0;
      n.negative = 0;
      for (var r = 0; t.isEven() && n.isEven(); r++) {
        t.iushrn(1);
        n.iushrn(1);
      }
      do {
        while (t.isEven()) {
          t.iushrn(1);
        }
        while (n.isEven()) {
          n.iushrn(1);
        }
        var i = t.cmp(n);
        if (i < 0) {
          var a = t;
          t = n;
          n = a;
        } else if (i === 0 || n.cmpn(1) === 0) {
          break;
        }
        t.isub(n);
      } while (1);
      return n.iushln(r);
    };
    i.prototype.invm = function (e) {
      return this.egcd(e).a.umod(e);
    };
    i.prototype.isEven = function () {
      return !(this.words[0] & 1);
    };
    i.prototype.isOdd = function () {
      return (this.words[0] & 1) == 1;
    };
    i.prototype.andln = function (e) {
      return this.words[0] & e;
    };
    i.prototype.bincn = function (e) {
      n(typeof e == `number`);
      var t = e % 26;
      var r = (e - t) / 26;
      var i = 1 << t;
      if (this.length <= r) {
        this._expand(r + 1);
        this.words[r] |= i;
        return this;
      }
      for (var a = i, o = r; a !== 0 && o < this.length; o++) {
        var s = this.words[o] | 0;
        s += a;
        a = s >>> 26;
        s &= 67108863;
        this.words[o] = s;
      }
      if (a !== 0) {
        this.words[o] = a;
        this.length++;
      }
      return this;
    };
    i.prototype.isZero = function () {
      return this.length === 1 && this.words[0] === 0;
    };
    i.prototype.cmpn = function (e) {
      var t = e < 0;
      if (this.negative !== 0 && !t) {
        return -1;
      }
      if (this.negative === 0 && t) {
        return 1;
      }
      this._strip();
      var r;
      if (this.length > 1) {
        r = 1;
      } else {
        if (t) {
          e = -e;
        }
        n(e <= 67108863, `Number is too big`);
        var i = this.words[0] | 0;
        r = i === e ? 0 : i < e ? -1 : 1;
      }
      if (this.negative === 0) {
        return r;
      } else {
        return -r | 0;
      }
    };
    i.prototype.cmp = function (e) {
      if (this.negative !== 0 && e.negative === 0) {
        return -1;
      }
      if (this.negative === 0 && e.negative !== 0) {
        return 1;
      }
      var t = this.ucmp(e);
      if (this.negative === 0) {
        return t;
      } else {
        return -t | 0;
      }
    };
    i.prototype.ucmp = function (e) {
      if (this.length > e.length) {
        return 1;
      }
      if (this.length < e.length) {
        return -1;
      }
      var t = 0;
      for (var n = this.length - 1; n >= 0; n--) {
        var r = this.words[n] | 0;
        var i = e.words[n] | 0;
        if (r !== i) {
          if (r < i) {
            t = -1;
          } else if (r > i) {
            t = 1;
          }
          break;
        }
      }
      return t;
    };
    i.prototype.gtn = function (e) {
      return this.cmpn(e) === 1;
    };
    i.prototype.gt = function (e) {
      return this.cmp(e) === 1;
    };
    i.prototype.gten = function (e) {
      return this.cmpn(e) >= 0;
    };
    i.prototype.gte = function (e) {
      return this.cmp(e) >= 0;
    };
    i.prototype.ltn = function (e) {
      return this.cmpn(e) === -1;
    };
    i.prototype.lt = function (e) {
      return this.cmp(e) === -1;
    };
    i.prototype.lten = function (e) {
      return this.cmpn(e) <= 0;
    };
    i.prototype.lte = function (e) {
      return this.cmp(e) <= 0;
    };
    i.prototype.eqn = function (e) {
      return this.cmpn(e) === 0;
    };
    i.prototype.eq = function (e) {
      return this.cmp(e) === 0;
    };
    i.red = function (e) {
      return new D(e);
    };
    i.prototype.toRed = function (e) {
      n(!this.red, `Already a number in reduction context`);
      n(this.negative === 0, `red works only with positives`);
      return e.convertTo(this)._forceRed(e);
    };
    i.prototype.fromRed = function () {
      n(this.red, `fromRed works only with numbers in reduction context`);
      return this.red.convertFrom(this);
    };
    i.prototype._forceRed = function (e) {
      this.red = e;
      return this;
    };
    i.prototype.forceRed = function (e) {
      n(!this.red, `Already a number in reduction context`);
      return this._forceRed(e);
    };
    i.prototype.redAdd = function (e) {
      n(this.red, `redAdd works only with red numbers`);
      return this.red.add(this, e);
    };
    i.prototype.redIAdd = function (e) {
      n(this.red, `redIAdd works only with red numbers`);
      return this.red.iadd(this, e);
    };
    i.prototype.redSub = function (e) {
      n(this.red, `redSub works only with red numbers`);
      return this.red.sub(this, e);
    };
    i.prototype.redISub = function (e) {
      n(this.red, `redISub works only with red numbers`);
      return this.red.isub(this, e);
    };
    i.prototype.redShl = function (e) {
      n(this.red, `redShl works only with red numbers`);
      return this.red.shl(this, e);
    };
    i.prototype.redMul = function (e) {
      n(this.red, `redMul works only with red numbers`);
      this.red._verify2(this, e);
      return this.red.mul(this, e);
    };
    i.prototype.redIMul = function (e) {
      n(this.red, `redMul works only with red numbers`);
      this.red._verify2(this, e);
      return this.red.imul(this, e);
    };
    i.prototype.redSqr = function () {
      n(this.red, `redSqr works only with red numbers`);
      this.red._verify1(this);
      return this.red.sqr(this);
    };
    i.prototype.redISqr = function () {
      n(this.red, `redISqr works only with red numbers`);
      this.red._verify1(this);
      return this.red.isqr(this);
    };
    i.prototype.redSqrt = function () {
      n(this.red, `redSqrt works only with red numbers`);
      this.red._verify1(this);
      return this.red.sqrt(this);
    };
    i.prototype.redInvm = function () {
      n(this.red, `redInvm works only with red numbers`);
      this.red._verify1(this);
      return this.red.invm(this);
    };
    i.prototype.redNeg = function () {
      n(this.red, `redNeg works only with red numbers`);
      this.red._verify1(this);
      return this.red.neg(this);
    };
    i.prototype.redPow = function (e) {
      n(this.red && !e.red, `redPow(normalNum)`);
      this.red._verify1(this);
      return this.red.pow(this, e);
    };
    var x = {
      k256: null,
      p224: null,
      p192: null,
      p25519: null
    };
    function S(e, t) {
      this.name = e;
      this.p = new i(t, 16);
      this.n = this.p.bitLength();
      this.k = new i(1).iushln(this.n).isub(this.p);
      this.tmp = this._tmp();
    }
    S.prototype._tmp = function () {
      var e = new i(null);
      e.words = Array(Math.ceil(this.n / 13));
      return e;
    };
    S.prototype.ireduce = function (e) {
      var t = e;
      var n;
      do {
        this.split(t, this.tmp);
        t = this.imulK(t);
        t = t.iadd(this.tmp);
        n = t.bitLength();
      } while (n > this.n);
      var r = n < this.n ? -1 : t.ucmp(this.p);
      if (r === 0) {
        t.words[0] = 0;
        t.length = 1;
      } else if (r > 0) {
        t.isub(this.p);
      } else if (t.strip === undefined) {
        t._strip();
      } else {
        t.strip();
      }
      return t;
    };
    S.prototype.split = function (e, t) {
      e.iushrn(this.n, 0, t);
    };
    S.prototype.imulK = function (e) {
      return e.imul(this.k);
    };
    function C() {
      S.call(this, `k256`, `ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff fffffffe fffffc2f`);
    }
    r(C, S);
    C.prototype.split = function (e, t) {
      var n = 4194303;
      for (var r = Math.min(e.length, 9), i = 0; i < r; i++) {
        t.words[i] = e.words[i];
      }
      t.length = r;
      if (e.length <= 9) {
        e.words[0] = 0;
        e.length = 1;
        return;
      }
      var a = e.words[9];
      t.words[t.length++] = a & n;
      i = 10;
      for (; i < e.length; i++) {
        var o = e.words[i] | 0;
        e.words[i - 10] = (o & n) << 4 | a >>> 22;
        a = o;
      }
      a >>>= 22;
      e.words[i - 10] = a;
      if (a === 0 && e.length > 10) {
        e.length -= 10;
      } else {
        e.length -= 9;
      }
    };
    C.prototype.imulK = function (e) {
      e.words[e.length] = 0;
      e.words[e.length + 1] = 0;
      e.length += 2;
      var t = 0;
      for (var n = 0; n < e.length; n++) {
        var r = e.words[n] | 0;
        t += r * 977;
        e.words[n] = t & 67108863;
        t = r * 64 + (t / 67108864 | 0);
      }
      if (e.words[e.length - 1] === 0) {
        e.length--;
        if (e.words[e.length - 1] === 0) {
          e.length--;
        }
      }
      return e;
    };
    function w() {
      S.call(this, `p224`, `ffffffff ffffffff ffffffff ffffffff 00000000 00000000 00000001`);
    }
    r(w, S);
    function T() {
      S.call(this, `p192`, `ffffffff ffffffff ffffffff fffffffe ffffffff ffffffff`);
    }
    r(T, S);
    function E() {
      S.call(this, `25519`, `7fffffffffffffff ffffffffffffffff ffffffffffffffff ffffffffffffffed`);
    }
    r(E, S);
    E.prototype.imulK = function (e) {
      var t = 0;
      for (var n = 0; n < e.length; n++) {
        var r = (e.words[n] | 0) * 19 + t;
        var i = r & 67108863;
        r >>>= 26;
        e.words[n] = i;
        t = r;
      }
      if (t !== 0) {
        e.words[e.length++] = t;
      }
      return e;
    };
    i._prime = function (e) {
      if (x[e]) {
        return x[e];
      }
      var t;
      if (e === `k256`) {
        t = new C();
      } else if (e === `p224`) {
        t = new w();
      } else if (e === `p192`) {
        t = new T();
      } else if (e === `p25519`) {
        t = new E();
      } else {
        throw Error(`Unknown prime ${e}`);
      }
      x[e] = t;
      return t;
    };
    function D(e) {
      if (typeof e == `string`) {
        var t = i._prime(e);
        this.m = t.p;
        this.prime = t;
      } else {
        n(e.gtn(1), `modulus must be greater than 1`);
        this.m = e;
        this.prime = null;
      }
    }
    D.prototype._verify1 = function (e) {
      n(e.negative === 0, `red works only with positives`);
      n(e.red, `red works only with red numbers`);
    };
    D.prototype._verify2 = function (e, t) {
      n((e.negative | t.negative) === 0, `red works only with positives`);
      n(e.red && e.red === t.red, `red works only with red numbers`);
    };
    D.prototype.imod = function (e) {
      if (this.prime) {
        return this.prime.ireduce(e)._forceRed(this);
      } else {
        l(e, e.umod(this.m)._forceRed(this));
        return e;
      }
    };
    D.prototype.neg = function (e) {
      if (e.isZero()) {
        return e.clone();
      } else {
        return this.m.sub(e)._forceRed(this);
      }
    };
    D.prototype.add = function (e, t) {
      this._verify2(e, t);
      var n = e.add(t);
      if (n.cmp(this.m) >= 0) {
        n.isub(this.m);
      }
      return n._forceRed(this);
    };
    D.prototype.iadd = function (e, t) {
      this._verify2(e, t);
      var n = e.iadd(t);
      if (n.cmp(this.m) >= 0) {
        n.isub(this.m);
      }
      return n;
    };
    D.prototype.sub = function (e, t) {
      this._verify2(e, t);
      var n = e.sub(t);
      if (n.cmpn(0) < 0) {
        n.iadd(this.m);
      }
      return n._forceRed(this);
    };
    D.prototype.isub = function (e, t) {
      this._verify2(e, t);
      var n = e.isub(t);
      if (n.cmpn(0) < 0) {
        n.iadd(this.m);
      }
      return n;
    };
    D.prototype.shl = function (e, t) {
      this._verify1(e);
      return this.imod(e.ushln(t));
    };
    D.prototype.imul = function (e, t) {
      this._verify2(e, t);
      return this.imod(e.imul(t));
    };
    D.prototype.mul = function (e, t) {
      this._verify2(e, t);
      return this.imod(e.mul(t));
    };
    D.prototype.isqr = function (e) {
      return this.imul(e, e.clone());
    };
    D.prototype.sqr = function (e) {
      return this.mul(e, e);
    };
    D.prototype.sqrt = function (e) {
      if (e.isZero()) {
        return e.clone();
      }
      var t = this.m.andln(3);
      n(t % 2 == 1);
      if (t === 3) {
        var r = this.m.add(new i(1)).iushrn(2);
        return this.pow(e, r);
      }
      for (var a = this.m.subn(1), o = 0; !a.isZero() && a.andln(1) === 0;) {
        o++;
        a.iushrn(1);
      }
      n(!a.isZero());
      var s = new i(1).toRed(this);
      var c = s.redNeg();
      var l = this.m.subn(1).iushrn(1);
      var u = this.m.bitLength();
      for (u = new i(u * 2 * u).toRed(this); this.pow(u, l).cmp(c) !== 0;) {
        u.redIAdd(c);
      }
      var d = this.pow(u, a);
      var f = this.pow(e, a.addn(1).iushrn(1));
      for (var p = this.pow(e, a), m = o; p.cmp(s) !== 0;) {
        for (var h = p, g = 0; h.cmp(s) !== 0; g++) {
          h = h.redSqr();
        }
        n(g < m);
        var _ = this.pow(d, new i(1).iushln(m - g - 1));
        f = f.redMul(_);
        d = _.redSqr();
        p = p.redMul(d);
        m = g;
      }
      return f;
    };
    D.prototype.invm = function (e) {
      var t = e._invmp(this.m);
      if (t.negative === 0) {
        return this.imod(t);
      } else {
        t.negative = 0;
        return this.imod(t).redNeg();
      }
    };
    D.prototype.pow = function (e, t) {
      if (t.isZero()) {
        return new i(1).toRed(this);
      }
      if (t.cmpn(1) === 0) {
        return e.clone();
      }
      var n = 4;
      var r = Array(1 << n);
      r[0] = new i(1).toRed(this);
      r[1] = e;
      for (var a = 2; a < r.length; a++) {
        r[a] = this.mul(r[a - 1], e);
      }
      var o = r[0];
      var s = 0;
      var c = 0;
      var l = t.bitLength() % 26;
      if (l === 0) {
        l = 26;
      }
      a = t.length - 1;
      for (; a >= 0; a--) {
        var u = t.words[a];
        for (var d = l - 1; d >= 0; d--) {
          var f = u >> d & 1;
          if (o !== r[0]) {
            o = this.sqr(o);
          }
          if (f === 0 && s === 0) {
            c = 0;
            continue;
          }
          s <<= 1;
          s |= f;
          c++;
          if (c === n || a === 0 && d === 0) {
            o = this.mul(o, r[s]);
            c = 0;
            s = 0;
          }
        }
        l = 26;
      }
      return o;
    };
    D.prototype.convertTo = function (e) {
      var t = e.umod(this.m);
      if (t === e) {
        return t.clone();
      } else {
        return t;
      }
    };
    D.prototype.convertFrom = function (e) {
      var t = e.clone();
      t.red = null;
      return t;
    };
    i.mont = function (e) {
      return new ee(e);
    };
    function ee(e) {
      D.call(this, e);
      this.shift = this.m.bitLength();
      if (this.shift % 26 != 0) {
        this.shift += 26 - this.shift % 26;
      }
      this.r = new i(1).iushln(this.shift);
      this.r2 = this.imod(this.r.sqr());
      this.rinv = this.r._invmp(this.m);
      this.minv = this.rinv.mul(this.r).isubn(1).div(this.m);
      this.minv = this.minv.umod(this.r);
      this.minv = this.r.sub(this.minv);
    }
    r(ee, D);
    ee.prototype.convertTo = function (e) {
      return this.imod(e.ushln(this.shift));
    };
    ee.prototype.convertFrom = function (e) {
      var t = this.imod(e.mul(this.rinv));
      t.red = null;
      return t;
    };
    ee.prototype.imul = function (e, t) {
      if (e.isZero() || t.isZero()) {
        e.words[0] = 0;
        e.length = 1;
        return e;
      }
      var n = e.imul(t);
      var r = n.maskn(this.shift).mul(this.minv).imaskn(this.shift).mul(this.m);
      var i = n.isub(r).iushrn(this.shift);
      var a = i;
      if (i.cmp(this.m) >= 0) {
        a = i.isub(this.m);
      } else if (i.cmpn(0) < 0) {
        a = i.iadd(this.m);
      }
      return a._forceRed(this);
    };
    ee.prototype.mul = function (e, t) {
      if (e.isZero() || t.isZero()) {
        return new i(0)._forceRed(this);
      }
      var n = e.mul(t);
      var r = n.maskn(this.shift).mul(this.minv).imaskn(this.shift).mul(this.m);
      var a = n.isub(r).iushrn(this.shift);
      var o = a;
      if (a.cmp(this.m) >= 0) {
        o = a.isub(this.m);
      } else if (a.cmpn(0) < 0) {
        o = a.iadd(this.m);
      }
      return o._forceRed(this);
    };
    ee.prototype.invm = function (e) {
      return this.imod(e._invmp(this.m).mul(this.r2))._forceRed(this);
    };
  })(t === undefined || t, e);
})(), 1);
var ot = 9000000000000000;
var st = 1000000000;
var ct = `0123456789abcdef`;
var lt = `2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058`;
var ut = `3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789`;
var dt = {
  precision: 20,
  rounding: 4,
  modulo: 1,
  toExpNeg: -7,
  toExpPos: 21,
  minE: -ot,
  maxE: ot,
  crypto: false
};
var ft;
var pt;
var K = true;
var mt = `[DecimalError] `;
var ht = `${mt}Invalid argument: `;
var gt = `${mt}Precision limit exceeded`;
var _t = `${mt}crypto unavailable`;
var vt = `[object Decimal]`;
var yt = Math.floor;
var bt = Math.pow;
var xt = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i;
var St = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i;
var Ct = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i;
var wt = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i;
var Tt = 10000000;
var q = 7;
var Et = 9007199254740991;
var Dt = lt.length - 1;
var Ot = ut.length - 1;
var J = {
  toStringTag: vt
};
J.absoluteValue = J.abs = function () {
  var e = new this.constructor(this);
  if (e.s < 0) {
    e.s = 1;
  }
  return X(e);
};
J.ceil = function () {
  return X(new this.constructor(this), this.e + 1, 2);
};
J.clampedTo = J.clamp = function (e, t) {
  var n;
  var r = this;
  var i = r.constructor;
  e = new i(e);
  t = new i(t);
  if (!e.s || !t.s) {
    return new i(NaN);
  }
  if (e.gt(t)) {
    throw Error(ht + t);
  }
  n = r.cmp(e);
  if (n < 0) {
    return e;
  } else if (r.cmp(t) > 0) {
    return t;
  } else {
    return new i(r);
  }
};
J.comparedTo = J.cmp = function (e) {
  var t;
  var n;
  var r;
  var i;
  var a = this;
  var o = a.d;
  var s = (e = new a.constructor(e)).d;
  var c = a.s;
  var l = e.s;
  if (!o || !s) {
    if (!c || !l) {
      return NaN;
    } else if (c === l) {
      if (o === s) {
        return 0;
      } else if (!o ^ c < 0) {
        return 1;
      } else {
        return -1;
      }
    } else {
      return c;
    }
  }
  if (!o[0] || !s[0]) {
    if (o[0]) {
      return c;
    } else if (s[0]) {
      return -l;
    } else {
      return 0;
    }
  }
  if (c !== l) {
    return c;
  }
  if (a.e !== e.e) {
    if (a.e > e.e ^ c < 0) {
      return 1;
    } else {
      return -1;
    }
  }
  r = o.length;
  i = s.length;
  t = 0;
  n = r < i ? r : i;
  for (; t < n; ++t) {
    if (o[t] !== s[t]) {
      if (o[t] > s[t] ^ c < 0) {
        return 1;
      } else {
        return -1;
      }
    }
  }
  if (r === i) {
    return 0;
  } else if (r > i ^ c < 0) {
    return 1;
  } else {
    return -1;
  }
};
J.cosine = J.cos = function () {
  var e;
  var t;
  var n = this;
  var r = n.constructor;
  if (n.d) {
    if (n.d[0]) {
      e = r.precision;
      t = r.rounding;
      r.precision = e + Math.max(n.e, n.sd()) + q;
      r.rounding = 1;
      n = Nt(r, Zt(r, n));
      r.precision = e;
      r.rounding = t;
      return X(pt == 2 || pt == 3 ? n.neg() : n, e, t, true);
    } else {
      return new r(1);
    }
  } else {
    return new r(NaN);
  }
};
J.cubeRoot = J.cbrt = function () {
  var e;
  var t;
  var n;
  var r;
  var i;
  var a;
  var o;
  var s;
  var c;
  var l;
  var u = this;
  var d = u.constructor;
  if (!u.isFinite() || u.isZero()) {
    return new d(u);
  }
  K = false;
  a = u.s * bt(u.s * u, 1 / 3);
  if (!a || Math.abs(a) == Infinity) {
    n = kt(u.d);
    e = u.e;
    if (a = (e - n.length + 1) % 3) {
      n += a == 1 || a == -2 ? `0` : `00`;
    }
    a = bt(n, 1 / 3);
    e = yt((e + 1) / 3) - (e % 3 == (e < 0 ? -1 : 2));
    if (a == Infinity) {
      n = `5e${e}`;
    } else {
      n = a.toExponential();
      n = n.slice(0, n.indexOf(`e`) + 1) + e;
    }
    r = new d(n);
    r.s = u.s;
  } else {
    r = new d(a.toString());
  }
  o = (e = d.precision) + 3;
  while (true) {
    s = r;
    c = s.times(s).times(s);
    l = c.plus(u);
    r = Y(l.plus(u).times(s), l.plus(c), o + 2, 1);
    if (kt(s.d).slice(0, o) === (n = kt(r.d)).slice(0, o)) {
      n = n.slice(o - 3, o + 1);
      if (n == `9999` || !i && n == `4999`) {
        if (!i && (X(s, e + 1, 0), s.times(s).times(s).eq(u))) {
          r = s;
          break;
        }
        o += 4;
        i = 1;
      } else {
        if (!+n || !+n.slice(1) && n.charAt(0) == `5`) {
          X(r, e + 1, 1);
          t = !r.times(r).times(r).eq(u);
        }
        break;
      }
    }
  }
  K = true;
  return X(r, e, d.rounding, t);
};
J.decimalPlaces = J.dp = function () {
  var e;
  var t = this.d;
  var n = NaN;
  if (t) {
    e = t.length - 1;
    n = (e - yt(this.e / q)) * q;
    e = t[e];
    if (e) {
      for (; e % 10 == 0; e /= 10) {
        n--;
      }
    }
    if (n < 0) {
      n = 0;
    }
  }
  return n;
};
J.dividedBy = J.div = function (e) {
  return Y(this, new this.constructor(e));
};
J.dividedToIntegerBy = J.divToInt = function (e) {
  var t = this;
  var n = t.constructor;
  return X(Y(t, new n(e), 0, 1, 1), n.precision, n.rounding);
};
J.equals = J.eq = function (e) {
  return this.cmp(e) === 0;
};
J.floor = function () {
  return X(new this.constructor(this), this.e + 1, 3);
};
J.greaterThan = J.gt = function (e) {
  return this.cmp(e) > 0;
};
J.greaterThanOrEqualTo = J.gte = function (e) {
  var t = this.cmp(e);
  return t == 1 || t === 0;
};
J.hyperbolicCosine = J.cosh = function () {
  var e;
  var t;
  var n;
  var r;
  var i;
  var a = this;
  var o = a.constructor;
  var s = new o(1);
  if (!a.isFinite()) {
    return new o(a.s ? Infinity : NaN);
  }
  if (a.isZero()) {
    return s;
  }
  n = o.precision;
  r = o.rounding;
  o.precision = n + Math.max(a.e, a.sd()) + 4;
  o.rounding = 1;
  i = a.d.length;
  if (i < 32) {
    e = Math.ceil(i / 3);
    t = (1 / Xt(4, e)).toString();
  } else {
    e = 16;
    t = `2.3283064365386962890625e-10`;
  }
  a = Yt(o, 1, a.times(t), new o(1), true);
  var c;
  for (var l = e, u = new o(8); l--;) {
    c = a.times(a);
    a = s.minus(c.times(u.minus(c.times(u))));
  }
  return X(a, o.precision = n, o.rounding = r, true);
};
J.hyperbolicSine = J.sinh = function () {
  var e;
  var t;
  var n;
  var r;
  var i = this;
  var a = i.constructor;
  if (!i.isFinite() || i.isZero()) {
    return new a(i);
  }
  t = a.precision;
  n = a.rounding;
  a.precision = t + Math.max(i.e, i.sd()) + 4;
  a.rounding = 1;
  r = i.d.length;
  if (r < 3) {
    i = Yt(a, 2, i, i, true);
  } else {
    e = Math.sqrt(r) * 1.4;
    e = e > 16 ? 16 : e | 0;
    i = i.times(1 / Xt(5, e));
    i = Yt(a, 2, i, i, true);
    var o;
    var s = new a(5);
    var c = new a(16);
    var l = new a(20);
    for (; e--;) {
      o = i.times(i);
      i = i.times(s.plus(o.times(c.times(o).plus(l))));
    }
  }
  a.precision = t;
  a.rounding = n;
  return X(i, t, n, true);
};
J.hyperbolicTangent = J.tanh = function () {
  var e;
  var t;
  var n = this;
  var r = n.constructor;
  if (n.isFinite()) {
    if (n.isZero()) {
      return new r(n);
    } else {
      e = r.precision;
      t = r.rounding;
      r.precision = e + 7;
      r.rounding = 1;
      return Y(n.sinh(), n.cosh(), r.precision = e, r.rounding = t);
    }
  } else {
    return new r(n.s);
  }
};
J.inverseCosine = J.acos = function () {
  var e = this;
  var t = e.constructor;
  var n = e.abs().cmp(1);
  var r = t.precision;
  var i = t.rounding;
  if (n === -1) {
    if (e.isZero()) {
      return Lt(t, r + 4, i).times(0.5);
    } else {
      t.precision = r + 6;
      t.rounding = 1;
      e = new t(1).minus(e).div(e.plus(1)).sqrt().atan();
      t.precision = r;
      t.rounding = i;
      return e.times(2);
    }
  } else if (n === 0) {
    if (e.isNeg()) {
      return Lt(t, r, i);
    } else {
      return new t(0);
    }
  } else {
    return new t(NaN);
  }
};
J.inverseHyperbolicCosine = J.acosh = function () {
  var e;
  var t;
  var n = this;
  var r = n.constructor;
  if (n.lte(1)) {
    return new r(n.eq(1) ? 0 : NaN);
  } else if (n.isFinite()) {
    e = r.precision;
    t = r.rounding;
    r.precision = e + Math.max(Math.abs(n.e), n.sd()) + 4;
    r.rounding = 1;
    K = false;
    n = n.times(n).minus(1).sqrt().plus(n);
    K = true;
    r.precision = e;
    r.rounding = t;
    return n.ln();
  } else {
    return new r(n);
  }
};
J.inverseHyperbolicSine = J.asinh = function () {
  var e;
  var t;
  var n = this;
  var r = n.constructor;
  if (!n.isFinite() || n.isZero()) {
    return new r(n);
  } else {
    e = r.precision;
    t = r.rounding;
    r.precision = e + Math.max(Math.abs(n.e), n.sd()) * 2 + 6;
    r.rounding = 1;
    K = false;
    n = n.times(n).plus(1).sqrt().plus(n);
    K = true;
    r.precision = e;
    r.rounding = t;
    return n.ln();
  }
};
J.inverseHyperbolicTangent = J.atanh = function () {
  var e;
  var t;
  var n;
  var r;
  var i = this;
  var a = i.constructor;
  if (i.isFinite()) {
    if (i.e >= 0) {
      return new a(i.abs().eq(1) ? i.s / 0 : i.isZero() ? i : NaN);
    } else {
      e = a.precision;
      t = a.rounding;
      r = i.sd();
      if (Math.max(r, e) < -i.e * 2 - 1) {
        return X(new a(i), e, t, true);
      } else {
        a.precision = n = r - i.e;
        i = Y(i.plus(1), new a(1).minus(i), n + e, 1);
        a.precision = e + 4;
        a.rounding = 1;
        i = i.ln();
        a.precision = e;
        a.rounding = t;
        return i.times(0.5);
      }
    }
  } else {
    return new a(NaN);
  }
};
J.inverseSine = J.asin = function () {
  var e;
  var t;
  var n;
  var r;
  var i = this;
  var a = i.constructor;
  if (i.isZero()) {
    return new a(i);
  } else {
    t = i.abs().cmp(1);
    n = a.precision;
    r = a.rounding;
    if (t === -1) {
      a.precision = n + 6;
      a.rounding = 1;
      i = i.div(new a(1).minus(i.times(i)).sqrt().plus(1)).atan();
      a.precision = n;
      a.rounding = r;
      return i.times(2);
    } else if (t === 0) {
      e = Lt(a, n + 4, r).times(0.5);
      e.s = i.s;
      return e;
    } else {
      return new a(NaN);
    }
  }
};
J.inverseTangent = J.atan = function () {
  var e;
  var t;
  var n;
  var r;
  var i;
  var a;
  var o;
  var s;
  var c;
  var l = this;
  var u = l.constructor;
  var d = u.precision;
  var f = u.rounding;
  if (!l.isFinite()) {
    if (!l.s) {
      return new u(NaN);
    }
    if (d + 4 <= Ot) {
      o = Lt(u, d + 4, f).times(0.5);
      o.s = l.s;
      return o;
    }
  } else if (l.isZero()) {
    return new u(l);
  } else if (l.abs().eq(1) && d + 4 <= Ot) {
    o = Lt(u, d + 4, f).times(0.25);
    o.s = l.s;
    return o;
  }
  u.precision = s = d + 10;
  u.rounding = 1;
  n = Math.min(28, s / q + 2 | 0);
  e = n;
  for (; e; --e) {
    l = l.div(l.times(l).plus(1).sqrt().plus(1));
  }
  K = false;
  t = Math.ceil(s / q);
  r = 1;
  c = l.times(l);
  o = new u(l);
  i = l;
  while (e !== -1) {
    i = i.times(c);
    a = o.minus(i.div(r += 2));
    i = i.times(c);
    o = a.plus(i.div(r += 2));
    if (o.d[t] !== undefined) {
      for (e = t; o.d[e] === a.d[e] && e--;);
    }
  }
  if (n) {
    o = o.times(2 << n - 1);
  }
  K = true;
  return X(o, u.precision = d, u.rounding = f, true);
};
J.isFinite = function () {
  return !!this.d;
};
J.isInteger = J.isInt = function () {
  return !!this.d && yt(this.e / q) > this.d.length - 2;
};
J.isNaN = function () {
  return !this.s;
};
J.isNegative = J.isNeg = function () {
  return this.s < 0;
};
J.isPositive = J.isPos = function () {
  return this.s > 0;
};
J.isZero = function () {
  return !!this.d && this.d[0] === 0;
};
J.lessThan = J.lt = function (e) {
  return this.cmp(e) < 0;
};
J.lessThanOrEqualTo = J.lte = function (e) {
  return this.cmp(e) < 1;
};
J.logarithm = J.log = function (e) {
  var t;
  var n;
  var r;
  var i;
  var a;
  var o;
  var s;
  var c;
  var l = this;
  var u = l.constructor;
  var d = u.precision;
  var f = u.rounding;
  var p = 5;
  if (e == null) {
    e = new u(10);
    t = true;
  } else {
    e = new u(e);
    n = e.d;
    if (e.s < 0 || !n || !n[0] || e.eq(1)) {
      return new u(NaN);
    }
    t = e.eq(10);
  }
  n = l.d;
  if (l.s < 0 || !n || !n[0] || l.eq(1)) {
    return new u(n && !n[0] ? -Infinity : l.s == 1 ? n ? 0 : Infinity : NaN);
  }
  if (t) {
    if (n.length > 1) {
      a = true;
    } else {
      for (i = n[0]; i % 10 == 0;) {
        i /= 10;
      }
      a = i !== 1;
    }
  }
  K = false;
  s = d + p;
  o = Wt(l, s);
  r = t ? It(u, s + 10) : Wt(e, s);
  c = Y(o, r, s, 1);
  if (jt(c.d, i = d, f)) {
    do {
      s += 10;
      o = Wt(l, s);
      r = t ? It(u, s + 10) : Wt(e, s);
      c = Y(o, r, s, 1);
      if (!a) {
        if (+kt(c.d).slice(i + 1, i + 15) + 1 == 100000000000000) {
          c = X(c, d + 1, 0);
        }
        break;
      }
    } while (jt(c.d, i += 10, f));
  }
  K = true;
  return X(c, d, f);
};
J.minus = J.sub = function (e) {
  var t;
  var n;
  var r;
  var i;
  var a;
  var o;
  var s;
  var c;
  var l;
  var u;
  var d;
  var f;
  var p = this;
  var m = p.constructor;
  e = new m(e);
  if (!p.d || !e.d) {
    if (!p.s || !e.s) {
      e = new m(NaN);
    } else if (p.d) {
      e.s = -e.s;
    } else {
      e = new m(e.d || p.s !== e.s ? p : NaN);
    }
    return e;
  }
  if (p.s != e.s) {
    e.s = -e.s;
    return p.plus(e);
  }
  l = p.d;
  f = e.d;
  s = m.precision;
  c = m.rounding;
  if (!l[0] || !f[0]) {
    if (f[0]) {
      e.s = -e.s;
    } else if (l[0]) {
      e = new m(p);
    } else {
      return new m(c === 3 ? -0 : 0);
    }
    if (K) {
      return X(e, s, c);
    } else {
      return e;
    }
  }
  n = yt(e.e / q);
  u = yt(p.e / q);
  l = l.slice();
  a = u - n;
  if (a) {
    d = a < 0;
    if (d) {
      t = l;
      a = -a;
      o = f.length;
    } else {
      t = f;
      n = u;
      o = l.length;
    }
    r = Math.max(Math.ceil(s / q), o) + 2;
    if (a > r) {
      a = r;
      t.length = 1;
    }
    t.reverse();
    r = a;
    while (r--) {
      t.push(0);
    }
    t.reverse();
  } else {
    r = l.length;
    o = f.length;
    d = r < o;
    if (d) {
      o = r;
    }
    r = 0;
    for (; r < o; r++) {
      if (l[r] != f[r]) {
        d = l[r] < f[r];
        break;
      }
    }
    a = 0;
  }
  if (d) {
    t = l;
    l = f;
    f = t;
    e.s = -e.s;
  }
  o = l.length;
  r = f.length - o;
  for (; r > 0; --r) {
    l[o++] = 0;
  }
  for (r = f.length; r > a;) {
    if (l[--r] < f[r]) {
      for (i = r; i && l[--i] === 0;) {
        l[i] = Tt - 1;
      }
      --l[i];
      l[r] += Tt;
    }
    l[r] -= f[r];
  }
  while (l[--o] === 0) {
    l.pop();
  }
  for (; l[0] === 0; l.shift()) {
    --n;
  }
  if (l[0]) {
    e.d = l;
    e.e = Ft(l, n);
    if (K) {
      return X(e, s, c);
    } else {
      return e;
    }
  } else {
    return new m(c === 3 ? -0 : 0);
  }
};
J.modulo = J.mod = function (e) {
  var t;
  var n = this;
  var r = n.constructor;
  e = new r(e);
  if (!n.d || !e.s || e.d && !e.d[0]) {
    return new r(NaN);
  } else if (!e.d || n.d && !n.d[0]) {
    return X(new r(n), r.precision, r.rounding);
  } else {
    K = false;
    if (r.modulo == 9) {
      t = Y(n, e.abs(), 0, 3, 1);
      t.s *= e.s;
    } else {
      t = Y(n, e, 0, r.modulo, 1);
    }
    t = t.times(e);
    K = true;
    return n.minus(t);
  }
};
J.naturalExponential = J.exp = function () {
  return Ut(this);
};
J.naturalLogarithm = J.ln = function () {
  return Wt(this);
};
J.negated = J.neg = function () {
  var e = new this.constructor(this);
  e.s = -e.s;
  return X(e);
};
J.plus = J.add = function (e) {
  var t;
  var n;
  var r;
  var i;
  var a;
  var o;
  var s;
  var c;
  var l;
  var u;
  var d = this;
  var f = d.constructor;
  e = new f(e);
  if (!d.d || !e.d) {
    if (!d.s || !e.s) {
      e = new f(NaN);
    } else if (!d.d) {
      e = new f(e.d || d.s === e.s ? d : NaN);
    }
    return e;
  }
  if (d.s != e.s) {
    e.s = -e.s;
    return d.minus(e);
  }
  l = d.d;
  u = e.d;
  s = f.precision;
  c = f.rounding;
  if (!l[0] || !u[0]) {
    if (!u[0]) {
      e = new f(d);
    }
    if (K) {
      return X(e, s, c);
    } else {
      return e;
    }
  }
  a = yt(d.e / q);
  r = yt(e.e / q);
  l = l.slice();
  i = a - r;
  if (i) {
    if (i < 0) {
      n = l;
      i = -i;
      o = u.length;
    } else {
      n = u;
      r = a;
      o = l.length;
    }
    a = Math.ceil(s / q);
    o = a > o ? a + 1 : o + 1;
    if (i > o) {
      i = o;
      n.length = 1;
    }
    n.reverse();
    while (i--) {
      n.push(0);
    }
    n.reverse();
  }
  o = l.length;
  i = u.length;
  if (o - i < 0) {
    i = o;
    n = u;
    u = l;
    l = n;
  }
  t = 0;
  while (i) {
    t = (l[--i] = l[i] + u[i] + t) / Tt | 0;
    l[i] %= Tt;
  }
  if (t) {
    l.unshift(t);
    ++r;
  }
  o = l.length;
  while (l[--o] == 0) {
    l.pop();
  }
  e.d = l;
  e.e = Ft(l, r);
  if (K) {
    return X(e, s, c);
  } else {
    return e;
  }
};
J.precision = J.sd = function (e) {
  var t;
  var n = this;
  if (e !== undefined && e !== !!e && e !== 1 && e !== 0) {
    throw Error(ht + e);
  }
  if (n.d) {
    t = Rt(n.d);
    if (e && n.e + 1 > t) {
      t = n.e + 1;
    }
  } else {
    t = NaN;
  }
  return t;
};
J.round = function () {
  var e = this;
  var t = e.constructor;
  return X(new t(e), e.e + 1, t.rounding);
};
J.sine = J.sin = function () {
  var e;
  var t;
  var n = this;
  var r = n.constructor;
  if (n.isFinite()) {
    if (n.isZero()) {
      return new r(n);
    } else {
      e = r.precision;
      t = r.rounding;
      r.precision = e + Math.max(n.e, n.sd()) + q;
      r.rounding = 1;
      n = Jt(r, Zt(r, n));
      r.precision = e;
      r.rounding = t;
      return X(pt > 2 ? n.neg() : n, e, t, true);
    }
  } else {
    return new r(NaN);
  }
};
J.squareRoot = J.sqrt = function () {
  var e;
  var t;
  var n;
  var r;
  var i;
  var a;
  var o = this;
  var s = o.d;
  var c = o.e;
  var l = o.s;
  var u = o.constructor;
  if (l !== 1 || !s || !s[0]) {
    return new u(!l || l < 0 && (!s || s[0]) ? NaN : s ? o : Infinity);
  }
  K = false;
  l = Math.sqrt(+o);
  if (l == 0 || l == Infinity) {
    t = kt(s);
    if ((t.length + c) % 2 == 0) {
      t += `0`;
    }
    l = Math.sqrt(t);
    c = yt((c + 1) / 2) - (c < 0 || c % 2);
    if (l == Infinity) {
      t = `5e${c}`;
    } else {
      t = l.toExponential();
      t = t.slice(0, t.indexOf(`e`) + 1) + c;
    }
    r = new u(t);
  } else {
    r = new u(l.toString());
  }
  n = (c = u.precision) + 3;
  while (true) {
    a = r;
    r = a.plus(Y(o, a, n + 2, 1)).times(0.5);
    if (kt(a.d).slice(0, n) === (t = kt(r.d)).slice(0, n)) {
      t = t.slice(n - 3, n + 1);
      if (t == `9999` || !i && t == `4999`) {
        if (!i && (X(a, c + 1, 0), a.times(a).eq(o))) {
          r = a;
          break;
        }
        n += 4;
        i = 1;
      } else {
        if (!+t || !+t.slice(1) && t.charAt(0) == `5`) {
          X(r, c + 1, 1);
          e = !r.times(r).eq(o);
        }
        break;
      }
    }
  }
  K = true;
  return X(r, c, u.rounding, e);
};
J.tangent = J.tan = function () {
  var e;
  var t;
  var n = this;
  var r = n.constructor;
  if (n.isFinite()) {
    if (n.isZero()) {
      return new r(n);
    } else {
      e = r.precision;
      t = r.rounding;
      r.precision = e + 10;
      r.rounding = 1;
      n = n.sin();
      n.s = 1;
      n = Y(n, new r(1).minus(n.times(n)).sqrt(), e + 10, 0);
      r.precision = e;
      r.rounding = t;
      return X(pt == 2 || pt == 4 ? n.neg() : n, e, t, true);
    }
  } else {
    return new r(NaN);
  }
};
J.times = J.mul = function (e) {
  var t;
  var n;
  var r;
  var i;
  var a;
  var o;
  var s;
  var c;
  var l;
  var u = this;
  var d = u.constructor;
  var f = u.d;
  var p = (e = new d(e)).d;
  e.s *= u.s;
  if (!f || !f[0] || !p || !p[0]) {
    return new d(!e.s || f && !f[0] && !p || p && !p[0] && !f ? NaN : !f || !p ? e.s / 0 : e.s * 0);
  }
  n = yt(u.e / q) + yt(e.e / q);
  c = f.length;
  l = p.length;
  if (c < l) {
    a = f;
    f = p;
    p = a;
    o = c;
    c = l;
    l = o;
  }
  a = [];
  o = c + l;
  r = o;
  while (r--) {
    a.push(0);
  }
  for (r = l; --r >= 0;) {
    t = 0;
    i = c + r;
    while (i > r) {
      s = a[i] + p[r] * f[i - r - 1] + t;
      a[i--] = s % Tt | 0;
      t = s / Tt | 0;
    }
    a[i] = (a[i] + t) % Tt | 0;
  }
  while (!a[--o]) {
    a.pop();
  }
  if (t) {
    ++n;
  } else {
    a.shift();
  }
  e.d = a;
  e.e = Ft(a, n);
  if (K) {
    return X(e, d.precision, d.rounding);
  } else {
    return e;
  }
};
J.toBinary = function (e, t) {
  return Qt(this, 2, e, t);
};
J.toDecimalPlaces = J.toDP = function (e, t) {
  var n = this;
  var r = n.constructor;
  n = new r(n);
  if (e === undefined) {
    return n;
  } else {
    At(e, 0, st);
    if (t === undefined) {
      t = r.rounding;
    } else {
      At(t, 0, 8);
    }
    return X(n, e + n.e + 1, t);
  }
};
J.toExponential = function (e, t) {
  var n;
  var r = this;
  var i = r.constructor;
  if (e === undefined) {
    n = Pt(r, true);
  } else {
    At(e, 0, st);
    if (t === undefined) {
      t = i.rounding;
    } else {
      At(t, 0, 8);
    }
    r = X(new i(r), e + 1, t);
    n = Pt(r, true, e + 1);
  }
  if (r.isNeg() && !r.isZero()) {
    return `-${n}`;
  } else {
    return n;
  }
};
J.toFixed = function (e, t) {
  var n;
  var r;
  var i = this;
  var a = i.constructor;
  if (e === undefined) {
    n = Pt(i);
  } else {
    At(e, 0, st);
    if (t === undefined) {
      t = a.rounding;
    } else {
      At(t, 0, 8);
    }
    r = X(new a(i), e + i.e + 1, t);
    n = Pt(r, false, e + r.e + 1);
  }
  if (i.isNeg() && !i.isZero()) {
    return `-${n}`;
  } else {
    return n;
  }
};
J.toFraction = function (e) {
  var t;
  var n;
  var r;
  var i;
  var a;
  var o;
  var s;
  var c;
  var l;
  var u;
  var d;
  var f;
  var p = this;
  var m = p.d;
  var h = p.constructor;
  if (!m) {
    return new h(p);
  }
  l = n = new h(1);
  r = c = new h(0);
  t = new h(r);
  a = t.e = Rt(m) - p.e - 1;
  o = a % q;
  t.d[0] = bt(10, o < 0 ? q + o : o);
  if (e == null) {
    e = a > 0 ? t : l;
  } else {
    s = new h(e);
    if (!s.isInt() || s.lt(l)) {
      throw Error(ht + s);
    }
    e = s.gt(t) ? a > 0 ? t : l : s;
  }
  K = false;
  s = new h(kt(m));
  u = h.precision;
  h.precision = a = m.length * q * 2;
  while (d = Y(s, t, 0, 1, 1), i = n.plus(d.times(r)), i.cmp(e) != 1) {
    n = r;
    r = i;
    i = l;
    l = c.plus(d.times(i));
    c = i;
    i = t;
    t = s.minus(d.times(i));
    s = i;
  }
  i = Y(e.minus(n), r, 0, 1, 1);
  c = c.plus(i.times(l));
  n = n.plus(i.times(r));
  c.s = l.s = p.s;
  f = Y(l, r, a, 1).minus(p).abs().cmp(Y(c, n, a, 1).minus(p).abs()) < 1 ? [l, r] : [c, n];
  h.precision = u;
  K = true;
  return f;
};
J.toHexadecimal = J.toHex = function (e, t) {
  return Qt(this, 16, e, t);
};
J.toNearest = function (e, t) {
  var n = this;
  var r = n.constructor;
  n = new r(n);
  if (e == null) {
    if (!n.d) {
      return n;
    }
    e = new r(1);
    t = r.rounding;
  } else {
    e = new r(e);
    if (t === undefined) {
      t = r.rounding;
    } else {
      At(t, 0, 8);
    }
    if (!n.d) {
      if (e.s) {
        return n;
      } else {
        return e;
      }
    }
    if (!e.d) {
      e.s &&= n.s;
      return e;
    }
  }
  if (e.d[0]) {
    K = false;
    n = Y(n, e, 0, t, 1).times(e);
    K = true;
    X(n);
  } else {
    e.s = n.s;
    n = e;
  }
  return n;
};
J.toNumber = function () {
  return +this;
};
J.toOctal = function (e, t) {
  return Qt(this, 8, e, t);
};
J.toPower = J.pow = function (e) {
  var t;
  var n;
  var r;
  var i;
  var a;
  var o;
  var s = this;
  var c = s.constructor;
  var l = +(e = new c(e));
  if (!s.d || !e.d || !s.d[0] || !e.d[0]) {
    return new c(bt(+s, l));
  }
  s = new c(s);
  if (s.eq(1)) {
    return s;
  }
  r = c.precision;
  a = c.rounding;
  if (e.eq(1)) {
    return X(s, r, a);
  }
  t = yt(e.e / q);
  if (t >= e.d.length - 1 && (n = l < 0 ? -l : l) <= Et) {
    i = Bt(c, s, n, r);
    if (e.s < 0) {
      return new c(1).div(i);
    } else {
      return X(i, r, a);
    }
  }
  o = s.s;
  if (o < 0) {
    if (t < e.d.length - 1) {
      return new c(NaN);
    }
    if (!(e.d[t] & 1)) {
      o = 1;
    }
    if (s.e == 0 && s.d[0] == 1 && s.d.length == 1) {
      s.s = o;
      return s;
    }
  }
  n = bt(+s, l);
  t = n == 0 || !isFinite(n) ? yt(l * (Math.log(`0.${kt(s.d)}`) / Math.LN10 + s.e + 1)) : new c(`${n}`).e;
  if (t > c.maxE + 1 || t < c.minE - 1) {
    return new c(t > 0 ? o / 0 : 0);
  } else {
    K = false;
    c.rounding = s.s = 1;
    n = Math.min(12, `${t}`.length);
    i = Ut(e.times(Wt(s, r + n)), r);
    if (i.d) {
      i = X(i, r + 5, 1);
      if (jt(i.d, r, a)) {
        t = r + 10;
        i = X(Ut(e.times(Wt(s, t + n)), t), t + 5, 1);
        if (+kt(i.d).slice(r + 1, r + 15) + 1 == 100000000000000) {
          i = X(i, r + 1, 0);
        }
      }
    }
    i.s = o;
    K = true;
    c.rounding = a;
    return X(i, r, a);
  }
};
J.toPrecision = function (e, t) {
  var n;
  var r = this;
  var i = r.constructor;
  if (e === undefined) {
    n = Pt(r, r.e <= i.toExpNeg || r.e >= i.toExpPos);
  } else {
    At(e, 1, st);
    if (t === undefined) {
      t = i.rounding;
    } else {
      At(t, 0, 8);
    }
    r = X(new i(r), e, t);
    n = Pt(r, e <= r.e || r.e <= i.toExpNeg, e);
  }
  if (r.isNeg() && !r.isZero()) {
    return `-${n}`;
  } else {
    return n;
  }
};
J.toSignificantDigits = J.toSD = function (e, t) {
  var n = this;
  var r = n.constructor;
  if (e === undefined) {
    e = r.precision;
    t = r.rounding;
  } else {
    At(e, 1, st);
    if (t === undefined) {
      t = r.rounding;
    } else {
      At(t, 0, 8);
    }
  }
  return X(new r(n), e, t);
};
J.toString = function () {
  var e = this;
  var t = e.constructor;
  var n = Pt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  if (e.isNeg() && !e.isZero()) {
    return `-${n}`;
  } else {
    return n;
  }
};
J.truncated = J.trunc = function () {
  return X(new this.constructor(this), this.e + 1, 1);
};
J.valueOf = J.toJSON = function () {
  var e = this;
  var t = e.constructor;
  var n = Pt(e, e.e <= t.toExpNeg || e.e >= t.toExpPos);
  if (e.isNeg()) {
    return `-${n}`;
  } else {
    return n;
  }
};
function kt(e) {
  var t;
  var n;
  var r;
  var i = e.length - 1;
  var a = ``;
  var o = e[0];
  if (i > 0) {
    a += o;
    t = 1;
    for (; t < i; t++) {
      r = `${e[t]}`;
      n = q - r.length;
      if (n) {
        a += zt(n);
      }
      a += r;
    }
    o = e[t];
    r = `${o}`;
    n = q - r.length;
    if (n) {
      a += zt(n);
    }
  } else if (o === 0) {
    return `0`;
  }
  while (o % 10 == 0) {
    o /= 10;
  }
  return a + o;
}
function At(e, t, n) {
  if (e !== ~~e || e < t || e > n) {
    throw Error(ht + e);
  }
}
function jt(e, t, n, r) {
  var i;
  for (var a = e[0], o, s; a >= 10; a /= 10) {
    --t;
  }
  if (--t < 0) {
    t += q;
    i = 0;
  } else {
    i = Math.ceil((t + 1) / q);
    t %= q;
  }
  a = bt(10, q - t);
  s = e[i] % a | 0;
  if (r == null) {
    if (t < 3) {
      if (t == 0) {
        s = s / 100 | 0;
      } else if (t == 1) {
        s = s / 10 | 0;
      }
      o = n < 4 && s == 99999 || n > 3 && s == 49999 || s == 50000 || s == 0;
    } else {
      o = (n < 4 && s + 1 == a || n > 3 && s + 1 == a / 2) && (e[i + 1] / a / 100 | 0) == bt(10, t - 2) - 1 || (s == a / 2 || s == 0) && !(e[i + 1] / a / 100 | 0);
    }
  } else if (t < 4) {
    if (t == 0) {
      s = s / 1000 | 0;
    } else if (t == 1) {
      s = s / 100 | 0;
    } else if (t == 2) {
      s = s / 10 | 0;
    }
    o = (r || n < 4) && s == 9999 || !r && n > 3 && s == 4999;
  } else {
    o = ((r || n < 4) && s + 1 == a || !r && n > 3 && s + 1 == a / 2) && (e[i + 1] / a / 1000 | 0) == bt(10, t - 3) - 1;
  }
  return o;
}
function Mt(e, t, n) {
  var r;
  var i = [0];
  var a;
  for (var o = 0, s = e.length; o < s;) {
    for (a = i.length; a--;) {
      i[a] *= t;
    }
    i[0] += ct.indexOf(e.charAt(o++));
    r = 0;
    for (; r < i.length; r++) {
      if (i[r] > n - 1) {
        if (i[r + 1] === undefined) {
          i[r + 1] = 0;
        }
        i[r + 1] += i[r] / n | 0;
        i[r] %= n;
      }
    }
  }
  return i.reverse();
}
function Nt(e, t) {
  var n;
  var r;
  var i;
  if (t.isZero()) {
    return t;
  }
  r = t.d.length;
  if (r < 32) {
    n = Math.ceil(r / 3);
    i = (1 / Xt(4, n)).toString();
  } else {
    n = 16;
    i = `2.3283064365386962890625e-10`;
  }
  e.precision += n;
  t = Yt(e, 1, t.times(i), new e(1));
  for (var a = n; a--;) {
    var o = t.times(t);
    t = o.times(o).minus(o).times(8).plus(1);
  }
  e.precision -= n;
  return t;
}
var Y = function () {
  function e(e, t, n) {
    var r;
    var i = 0;
    var a = e.length;
    for (e = e.slice(); a--;) {
      r = e[a] * t + i;
      e[a] = r % n | 0;
      i = r / n | 0;
    }
    if (i) {
      e.unshift(i);
    }
    return e;
  }
  function t(e, t, n, r) {
    var i;
    var a;
    if (n != r) {
      a = n > r ? 1 : -1;
    } else {
      for (i = a = 0; i < n; i++) {
        if (e[i] != t[i]) {
          a = e[i] > t[i] ? 1 : -1;
          break;
        }
      }
    }
    return a;
  }
  function n(e, t, n, r) {
    var i = 0;
    for (; n--;) {
      e[n] -= i;
      i = +(e[n] < t[n]);
      e[n] = i * r + e[n] - t[n];
    }
    while (!e[0] && e.length > 1) {
      e.shift();
    }
  }
  return function (r, i, a, o, s, c) {
    var l;
    var u;
    var d;
    var f;
    var p;
    var m;
    var h;
    var g;
    var _;
    var v;
    var y;
    var b;
    var x;
    var S;
    var C;
    var w;
    var T;
    var E;
    var D;
    var ee;
    var te = r.constructor;
    var ne = r.s == i.s ? 1 : -1;
    var re = r.d;
    var O = i.d;
    if (!re || !re[0] || !O || !O[0]) {
      return new te(!r.s || !i.s || (re ? O && re[0] == O[0] : !O) ? NaN : re && re[0] == 0 || !O ? ne * 0 : ne / 0);
    }
    if (c) {
      p = 1;
      u = r.e - i.e;
    } else {
      c = Tt;
      p = q;
      u = yt(r.e / p) - yt(i.e / p);
    }
    D = O.length;
    T = re.length;
    _ = new te(ne);
    v = _.d = [];
    d = 0;
    for (; O[d] == (re[d] || 0); d++);
    if (O[d] > (re[d] || 0)) {
      u--;
    }
    if (a == null) {
      S = a = te.precision;
      o = te.rounding;
    } else {
      S = s ? a + (r.e - i.e) + 1 : a;
    }
    if (S < 0) {
      v.push(1);
      m = true;
    } else {
      S = S / p + 2 | 0;
      d = 0;
      if (D == 1) {
        f = 0;
        O = O[0];
        S++;
        for (; (d < T || f) && S--; d++) {
          C = f * c + (re[d] || 0);
          v[d] = C / O | 0;
          f = C % O | 0;
        }
        m = f || d < T;
      } else {
        f = c / (O[0] + 1) | 0;
        if (f > 1) {
          O = e(O, f, c);
          re = e(re, f, c);
          D = O.length;
          T = re.length;
        }
        w = D;
        y = re.slice(0, D);
        b = y.length;
        while (b < D) {
          y[b++] = 0;
        }
        ee = O.slice();
        ee.unshift(0);
        E = O[0];
        if (O[1] >= c / 2) {
          ++E;
        }
        do {
          f = 0;
          l = t(O, y, D, b);
          if (l < 0) {
            x = y[0];
            if (D != b) {
              x = x * c + (y[1] || 0);
            }
            f = x / E | 0;
            if (f > 1) {
              if (f >= c) {
                f = c - 1;
              }
              h = e(O, f, c);
              g = h.length;
              b = y.length;
              l = t(h, y, g, b);
              if (l == 1) {
                f--;
                n(h, D < g ? ee : O, g, c);
              }
            } else {
              if (f == 0) {
                l = f = 1;
              }
              h = O.slice();
            }
            g = h.length;
            if (g < b) {
              h.unshift(0);
            }
            n(y, h, b, c);
            if (l == -1) {
              b = y.length;
              l = t(O, y, D, b);
              if (l < 1) {
                f++;
                n(y, D < b ? ee : O, b, c);
              }
            }
            b = y.length;
          } else if (l === 0) {
            f++;
            y = [0];
          }
          v[d++] = f;
          if (l && y[0]) {
            y[b++] = re[w] || 0;
          } else {
            y = [re[w]];
            b = 1;
          }
        } while ((w++ < T || y[0] !== undefined) && S--);
        m = y[0] !== undefined;
      }
      if (!v[0]) {
        v.shift();
      }
    }
    if (p == 1) {
      _.e = u;
      ft = m;
    } else {
      d = 1;
      f = v[0];
      for (; f >= 10; f /= 10) {
        d++;
      }
      _.e = d + u * p - 1;
      X(_, s ? a + _.e + 1 : a, o, m);
    }
    return _;
  };
}();
function X(e, t, n, r) {
  var i;
  var a;
  var o;
  var s;
  var c;
  var l;
  var u;
  var d;
  var f;
  var p = e.constructor;
  out: if (t != null) {
    d = e.d;
    if (!d) {
      return e;
    }
    i = 1;
    s = d[0];
    for (; s >= 10; s /= 10) {
      i++;
    }
    a = t - i;
    if (a < 0) {
      a += q;
      o = t;
      u = d[f = 0];
      c = u / bt(10, i - o - 1) % 10 | 0;
    } else {
      f = Math.ceil((a + 1) / q);
      s = d.length;
      if (f >= s) {
        if (r) {
          while (s++ <= f) {
            d.push(0);
          }
          u = c = 0;
          i = 1;
          a %= q;
          o = a - q + 1;
        } else {
          break out;
        }
      } else {
        u = s = d[f];
        i = 1;
        for (; s >= 10; s /= 10) {
          i++;
        }
        a %= q;
        o = a - q + i;
        c = o < 0 ? 0 : u / bt(10, i - o - 1) % 10 | 0;
      }
    }
    r = r || t < 0 || d[f + 1] !== undefined || (o < 0 ? u : u % bt(10, i - o - 1));
    l = n < 4 ? (c || r) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : c > 5 || c == 5 && (n == 4 || r || n == 6 && (a > 0 ? o > 0 ? u / bt(10, i - o) : 0 : d[f - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7));
    if (t < 1 || !d[0]) {
      d.length = 0;
      if (l) {
        t -= e.e + 1;
        d[0] = bt(10, (q - t % q) % q);
        e.e = -t || 0;
      } else {
        d[0] = e.e = 0;
      }
      return e;
    }
    if (a == 0) {
      d.length = f;
      s = 1;
      f--;
    } else {
      d.length = f + 1;
      s = bt(10, q - a);
      d[f] = o > 0 ? (u / bt(10, i - o) % bt(10, o) | 0) * s : 0;
    }
    if (l) {
      while (true) {
        if (f == 0) {
          a = 1;
          o = d[0];
          for (; o >= 10; o /= 10) {
            a++;
          }
          o = d[0] += s;
          s = 1;
          for (; o >= 10; o /= 10) {
            s++;
          }
          if (a != s) {
            e.e++;
            if (d[0] == Tt) {
              d[0] = 1;
            }
          }
          break;
        } else {
          d[f] += s;
          if (d[f] != Tt) {
            break;
          }
          d[f--] = 0;
          s = 1;
        }
      }
    }
    for (a = d.length; d[--a] === 0;) {
      d.pop();
    }
  }
  if (K) {
    if (e.e > p.maxE) {
      e.d = null;
      e.e = NaN;
    } else if (e.e < p.minE) {
      e.e = 0;
      e.d = [0];
    }
  }
  return e;
}
function Pt(e, t, n) {
  if (!e.isFinite()) {
    return Gt(e);
  }
  var r;
  var i = e.e;
  var a = kt(e.d);
  var o = a.length;
  if (t) {
    if (n && (r = n - o) > 0) {
      a = `${a.charAt(0)}.${a.slice(1)}${zt(r)}`;
    } else if (o > 1) {
      a = `${a.charAt(0)}.${a.slice(1)}`;
    }
    a = a + (e.e < 0 ? `e` : `e+`) + e.e;
  } else if (i < 0) {
    a = `0.${zt(-i - 1)}${a}`;
    if (n && (r = n - o) > 0) {
      a += zt(r);
    }
  } else if (i >= o) {
    a += zt(i + 1 - o);
    if (n && (r = n - i - 1) > 0) {
      a = `${a}.${zt(r)}`;
    }
  } else {
    if ((r = i + 1) < o) {
      a = `${a.slice(0, r)}.${a.slice(r)}`;
    }
    if (n && (r = n - o) > 0) {
      if (i + 1 === o) {
        a += `.`;
      }
      a += zt(r);
    }
  }
  return a;
}
function Ft(e, t) {
  var n = e[0];
  for (t *= q; n >= 10; n /= 10) {
    t++;
  }
  return t;
}
function It(e, t, n) {
  if (t > Dt) {
    K = true;
    if (n) {
      e.precision = n;
    }
    throw Error(gt);
  }
  return X(new e(lt), t, 1, true);
}
function Lt(e, t, n) {
  if (t > Ot) {
    throw Error(gt);
  }
  return X(new e(ut), t, n, true);
}
function Rt(e) {
  var t = e.length - 1;
  var n = t * q + 1;
  t = e[t];
  if (t) {
    for (; t % 10 == 0; t /= 10) {
      n--;
    }
    for (t = e[0]; t >= 10; t /= 10) {
      n++;
    }
  }
  return n;
}
function zt(e) {
  var t = ``;
  for (; e--;) {
    t += `0`;
  }
  return t;
}
function Bt(e, t, n, r) {
  var i;
  var a = new e(1);
  var o = Math.ceil(r / q + 4);
  for (K = false;;) {
    if (n % 2) {
      a = a.times(t);
      if ($t(a.d, o)) {
        i = true;
      }
    }
    n = yt(n / 2);
    if (n === 0) {
      n = a.d.length - 1;
      if (i && a.d[n] === 0) {
        ++a.d[n];
      }
      break;
    }
    t = t.times(t);
    $t(t.d, o);
  }
  K = true;
  return a;
}
function Vt(e) {
  return e.d[e.d.length - 1] & 1;
}
function Ht(e, t, n) {
  var r;
  var i;
  var a = new e(t[0]);
  for (var o = 0; ++o < t.length;) {
    i = new e(t[o]);
    if (!i.s) {
      a = i;
      break;
    }
    r = a.cmp(i);
    if (r === n || r === 0 && a.s === n) {
      a = i;
    }
  }
  return a;
}
function Ut(e, t) {
  var n;
  var r;
  var i;
  var a;
  var o;
  var s;
  var c;
  var l = 0;
  var u = 0;
  var d = 0;
  var f = e.constructor;
  var p = f.rounding;
  var m = f.precision;
  if (!e.d || !e.d[0] || e.e > 17) {
    return new f(e.d ? e.d[0] ? e.s < 0 ? 0 : Infinity : 1 : e.s ? e.s < 0 ? 0 : e : NaN);
  }
  if (t == null) {
    K = false;
    c = m;
  } else {
    c = t;
  }
  s = new f(0.03125);
  while (e.e > -2) {
    e = e.times(s);
    d += 5;
  }
  r = Math.log(bt(2, d)) / Math.LN10 * 2 + 5 | 0;
  c += r;
  n = a = o = new f(1);
  f.precision = c;
  while (true) {
    a = X(a.times(e), c, 1);
    n = n.times(++u);
    s = o.plus(Y(a, n, c, 1));
    if (kt(s.d).slice(0, c) === kt(o.d).slice(0, c)) {
      for (i = d; i--;) {
        o = X(o.times(o), c, 1);
      }
      if (t == null) {
        if (l < 3 && jt(o.d, c - r, p, l)) {
          f.precision = c += 10;
          n = a = s = new f(1);
          u = 0;
          l++;
        } else {
          return X(o, f.precision = m, p, K = true);
        }
      } else {
        f.precision = m;
        return o;
      }
    }
    o = s;
  }
}
function Wt(e, t) {
  var n;
  var r;
  var i;
  var a;
  var o;
  var s;
  var c;
  var l;
  var u;
  var d;
  var f;
  var p = 1;
  var m = 10;
  var h = e;
  var g = h.d;
  var _ = h.constructor;
  var v = _.rounding;
  var y = _.precision;
  if (h.s < 0 || !g || !g[0] || !h.e && g[0] == 1 && g.length == 1) {
    return new _(g && !g[0] ? -Infinity : h.s == 1 ? g ? 0 : h : NaN);
  }
  if (t == null) {
    K = false;
    u = y;
  } else {
    u = t;
  }
  _.precision = u += m;
  n = kt(g);
  r = n.charAt(0);
  if (Math.abs(a = h.e) < 1500000000000000) {
    while (r < 7 && r != 1 || r == 1 && n.charAt(1) > 3) {
      h = h.times(e);
      n = kt(h.d);
      r = n.charAt(0);
      p++;
    }
    a = h.e;
    if (r > 1) {
      h = new _(`0.${n}`);
      a++;
    } else {
      h = new _(`${r}.${n.slice(1)}`);
    }
  } else {
    l = It(_, u + 2, y).times(`${a}`);
    h = Wt(new _(`${r}.${n.slice(1)}`), u - m).plus(l);
    _.precision = y;
    if (t == null) {
      return X(h, y, v, K = true);
    } else {
      return h;
    }
  }
  d = h;
  c = o = h = Y(h.minus(1), h.plus(1), u, 1);
  f = X(h.times(h), u, 1);
  i = 3;
  while (true) {
    o = X(o.times(f), u, 1);
    l = c.plus(Y(o, new _(i), u, 1));
    if (kt(l.d).slice(0, u) === kt(c.d).slice(0, u)) {
      c = c.times(2);
      if (a !== 0) {
        c = c.plus(It(_, u + 2, y).times(`${a}`));
      }
      c = Y(c, new _(p), u, 1);
      if (t == null) {
        if (jt(c.d, u - m, v, s)) {
          _.precision = u += m;
          l = o = h = Y(d.minus(1), d.plus(1), u, 1);
          f = X(h.times(h), u, 1);
          i = s = 1;
        } else {
          return X(c, _.precision = y, v, K = true);
        }
      } else {
        _.precision = y;
        return c;
      }
    }
    c = l;
    i += 2;
  }
}
function Gt(e) {
  return String(e.s * e.s / 0);
}
function Kt(e, t) {
  var n;
  var r;
  var i;
  if ((n = t.indexOf(`.`)) > -1) {
    t = t.replace(`.`, ``);
  }
  if ((r = t.search(/e/i)) > 0) {
    if (n < 0) {
      n = r;
    }
    n += +t.slice(r + 1);
    t = t.substring(0, r);
  } else if (n < 0) {
    n = t.length;
  }
  r = 0;
  for (; t.charCodeAt(r) === 48; r++);
  for (i = t.length; t.charCodeAt(i - 1) === 48; --i);
  t = t.slice(r, i);
  if (t) {
    i -= r;
    e.e = n = n - r - 1;
    e.d = [];
    r = (n + 1) % q;
    if (n < 0) {
      r += q;
    }
    if (r < i) {
      if (r) {
        e.d.push(+t.slice(0, r));
      }
      i -= q;
      while (r < i) {
        e.d.push(+t.slice(r, r += q));
      }
      t = t.slice(r);
      r = q - t.length;
    } else {
      r -= i;
    }
    while (r--) {
      t += `0`;
    }
    e.d.push(+t);
    if (K) {
      if (e.e > e.constructor.maxE) {
        e.d = null;
        e.e = NaN;
      } else if (e.e < e.constructor.minE) {
        e.e = 0;
        e.d = [0];
      }
    }
  } else {
    e.e = 0;
    e.d = [0];
  }
  return e;
}
function qt(e, t) {
  var n;
  var r;
  var i;
  var a;
  var o;
  var s;
  var c;
  var l;
  var u;
  if (t.indexOf(`_`) > -1) {
    t = t.replace(/(\d)_(?=\d)/g, `$1`);
    if (wt.test(t)) {
      return Kt(e, t);
    }
  } else if (t === `Infinity` || t === `NaN`) {
    if (!+t) {
      e.s = NaN;
    }
    e.e = NaN;
    e.d = null;
    return e;
  }
  if (St.test(t)) {
    n = 16;
    t = t.toLowerCase();
  } else if (xt.test(t)) {
    n = 2;
  } else if (Ct.test(t)) {
    n = 8;
  } else {
    throw Error(ht + t);
  }
  a = t.search(/p/i);
  if (a > 0) {
    c = +t.slice(a + 1);
    t = t.substring(2, a);
  } else {
    t = t.slice(2);
  }
  a = t.indexOf(`.`);
  o = a >= 0;
  r = e.constructor;
  if (o) {
    t = t.replace(`.`, ``);
    s = t.length;
    a = s - a;
    i = Bt(r, new r(n), a, a * 2);
  }
  l = Mt(t, n, Tt);
  u = l.length - 1;
  a = u;
  for (; l[a] === 0; --a) {
    l.pop();
  }
  if (a < 0) {
    return new r(e.s * 0);
  } else {
    e.e = Ft(l, u);
    e.d = l;
    K = false;
    if (o) {
      e = Y(e, i, s * 4);
    }
    if (c) {
      e = e.times(Math.abs(c) < 54 ? bt(2, c) : Z.pow(2, c));
    }
    K = true;
    return e;
  }
}
function Jt(e, t) {
  var n;
  var r = t.d.length;
  if (r < 3) {
    if (t.isZero()) {
      return t;
    } else {
      return Yt(e, 2, t, t);
    }
  }
  n = Math.sqrt(r) * 1.4;
  n = n > 16 ? 16 : n | 0;
  t = t.times(1 / Xt(5, n));
  t = Yt(e, 2, t, t);
  var i;
  var a = new e(5);
  var o = new e(16);
  var s = new e(20);
  for (; n--;) {
    i = t.times(t);
    t = t.times(a.plus(i.times(o.times(i).minus(s))));
  }
  return t;
}
function Yt(e, t, n, r, i) {
  var a;
  var o;
  var s;
  var c;
  var l = 1;
  var u = e.precision;
  var d = Math.ceil(u / q);
  K = false;
  c = n.times(n);
  s = new e(r);
  while (true) {
    o = Y(s.times(c), new e(t++ * t++), u, 1);
    s = i ? r.plus(o) : r.minus(o);
    r = Y(o.times(c), new e(t++ * t++), u, 1);
    o = s.plus(r);
    if (o.d[d] !== undefined) {
      for (a = d; o.d[a] === s.d[a] && a--;);
      if (a == -1) {
        break;
      }
    }
    a = s;
    s = r;
    r = o;
    o = a;
    l++;
  }
  K = true;
  o.d.length = d + 1;
  return o;
}
function Xt(e, t) {
  var n = e;
  for (; --t;) {
    n *= e;
  }
  return n;
}
function Zt(e, t) {
  var n;
  var r = t.s < 0;
  var i = Lt(e, e.precision, 1);
  var a = i.times(0.5);
  t = t.abs();
  if (t.lte(a)) {
    pt = r ? 4 : 1;
    return t;
  }
  n = t.divToInt(i);
  if (n.isZero()) {
    pt = r ? 3 : 2;
  } else {
    t = t.minus(n.times(i));
    if (t.lte(a)) {
      pt = Vt(n) ? r ? 2 : 3 : r ? 4 : 1;
      return t;
    }
    pt = Vt(n) ? r ? 1 : 4 : r ? 3 : 2;
  }
  return t.minus(i).abs();
}
function Qt(e, t, n, r) {
  var i;
  var a;
  var o;
  var s;
  var c;
  var l;
  var u;
  var d;
  var f;
  var p = e.constructor;
  var m = n !== undefined;
  if (m) {
    At(n, 1, st);
    if (r === undefined) {
      r = p.rounding;
    } else {
      At(r, 0, 8);
    }
  } else {
    n = p.precision;
    r = p.rounding;
  }
  if (!e.isFinite()) {
    u = Gt(e);
  } else {
    u = Pt(e);
    o = u.indexOf(`.`);
    if (m) {
      i = 2;
      if (t == 16) {
        n = n * 4 - 3;
      } else if (t == 8) {
        n = n * 3 - 2;
      }
    } else {
      i = t;
    }
    if (o >= 0) {
      u = u.replace(`.`, ``);
      f = new p(1);
      f.e = u.length - o;
      f.d = Mt(Pt(f), 10, i);
      f.e = f.d.length;
    }
    d = Mt(u, 10, i);
    a = c = d.length;
    while (d[--c] == 0) {
      d.pop();
    }
    if (!d[0]) {
      u = m ? `0p+0` : `0`;
    } else {
      if (o < 0) {
        a--;
      } else {
        e = new p(e);
        e.d = d;
        e.e = a;
        e = Y(e, f, n, r, 0, i);
        d = e.d;
        a = e.e;
        l = ft;
      }
      o = d[n];
      s = i / 2;
      l = l || d[n + 1] !== undefined;
      l = r < 4 ? (o !== undefined || l) && (r === 0 || r === (e.s < 0 ? 3 : 2)) : o > s || o === s && (r === 4 || l || r === 6 && d[n - 1] & 1 || r === (e.s < 0 ? 8 : 7));
      d.length = n;
      if (l) {
        while (++d[--n] > i - 1) {
          d[n] = 0;
          if (!n) {
            ++a;
            d.unshift(1);
          }
        }
      }
      for (c = d.length; !d[c - 1]; --c);
      o = 0;
      u = ``;
      for (; o < c; o++) {
        u += ct.charAt(d[o]);
      }
      if (m) {
        if (c > 1) {
          if (t == 16 || t == 8) {
            o = t == 16 ? 4 : 3;
            --c;
            for (; c % o; c++) {
              u += `0`;
            }
            d = Mt(u, i, t);
            c = d.length;
            for (; !d[c - 1]; --c);
            o = 1;
            u = `1.`;
            for (; o < c; o++) {
              u += ct.charAt(d[o]);
            }
          } else {
            u = `${u.charAt(0)}.${u.slice(1)}`;
          }
        }
        u = u + (a < 0 ? `p` : `p+`) + a;
      } else if (a < 0) {
        while (++a) {
          u = `0${u}`;
        }
        u = `0.${u}`;
      } else if (++a > c) {
        for (a -= c; a--;) {
          u += `0`;
        }
      } else if (a < c) {
        u = `${u.slice(0, a)}.${u.slice(a)}`;
      }
    }
    u = (t == 16 ? `0x` : t == 2 ? `0b` : t == 8 ? `0o` : ``) + u;
  }
  if (e.s < 0) {
    return `-${u}`;
  } else {
    return u;
  }
}
function $t(e, t) {
  if (e.length > t) {
    e.length = t;
    return true;
  }
}
function en(e) {
  return new this(e).abs();
}
function tn(e) {
  return new this(e).acos();
}
function nn(e) {
  return new this(e).acosh();
}
function rn(e, t) {
  return new this(e).plus(t);
}
function an(e) {
  return new this(e).asin();
}
function on(e) {
  return new this(e).asinh();
}
function sn(e) {
  return new this(e).atan();
}
function cn(e) {
  return new this(e).atanh();
}
function ln(e, t) {
  e = new this(e);
  t = new this(t);
  var n;
  var r = this.precision;
  var i = this.rounding;
  var a = r + 4;
  if (!e.s || !t.s) {
    n = new this(NaN);
  } else if (!e.d && !t.d) {
    n = Lt(this, a, 1).times(t.s > 0 ? 0.25 : 0.75);
    n.s = e.s;
  } else if (!t.d || e.isZero()) {
    n = t.s < 0 ? Lt(this, r, i) : new this(0);
    n.s = e.s;
  } else if (!e.d || t.isZero()) {
    n = Lt(this, a, 1).times(0.5);
    n.s = e.s;
  } else if (t.s < 0) {
    this.precision = a;
    this.rounding = 1;
    n = this.atan(Y(e, t, a, 1));
    t = Lt(this, a, 1);
    this.precision = r;
    this.rounding = i;
    n = e.s < 0 ? n.minus(t) : n.plus(t);
  } else {
    n = this.atan(Y(e, t, a, 1));
  }
  return n;
}
function un(e) {
  return new this(e).cbrt();
}
function dn(e) {
  return X(e = new this(e), e.e + 1, 2);
}
function fn(e, t, n) {
  return new this(e).clamp(t, n);
}
function pn(e) {
  if (!e || typeof e != `object`) {
    throw Error(`${mt}Object expected`);
  }
  var t;
  var n;
  var r;
  var i = e.defaults === true;
  var a = [`precision`, 1, st, `rounding`, 0, 8, `toExpNeg`, -ot, 0, `toExpPos`, 0, ot, `maxE`, 0, ot, `minE`, -ot, 0, `modulo`, 0, 9];
  for (t = 0; t < a.length; t += 3) {
    n = a[t];
    if (i) {
      this[n] = dt[n];
    }
    if ((r = e[n]) !== undefined) {
      if (yt(r) === r && r >= a[t + 1] && r <= a[t + 2]) {
        this[n] = r;
      } else {
        throw Error(`${ht + n}: ${r}`);
      }
    }
  }
  n = `crypto`;
  if (i) {
    this[n] = dt[n];
  }
  if ((r = e[n]) !== undefined) {
    if (r === true || r === false || r === 0 || r === 1) {
      if (r) {
        if (typeof crypto < `u` && crypto && (crypto.getRandomValues || crypto.randomBytes)) {
          this[n] = true;
        } else {
          throw Error(_t);
        }
      } else {
        this[n] = false;
      }
    } else {
      throw Error(`${ht + n}: ${r}`);
    }
  }
  return this;
}
function mn(e) {
  return new this(e).cos();
}
function hn(e) {
  return new this(e).cosh();
}
function gn(e) {
  var t;
  var n;
  var r;
  function i(e) {
    var t;
    var n;
    var r;
    var a = this;
    if (!(a instanceof i)) {
      return new i(e);
    }
    a.constructor = i;
    if (xn(e)) {
      a.s = e.s;
      if (K) {
        if (!e.d || e.e > i.maxE) {
          a.e = NaN;
          a.d = null;
        } else if (e.e < i.minE) {
          a.e = 0;
          a.d = [0];
        } else {
          a.e = e.e;
          a.d = e.d.slice();
        }
      } else {
        a.e = e.e;
        a.d = e.d ? e.d.slice() : e.d;
      }
      return;
    }
    r = typeof e;
    if (r === `number`) {
      if (e === 0) {
        a.s = 1 / e < 0 ? -1 : 1;
        a.e = 0;
        a.d = [0];
        return;
      }
      if (e < 0) {
        e = -e;
        a.s = -1;
      } else {
        a.s = 1;
      }
      if (e === ~~e && e < 10000000) {
        t = 0;
        n = e;
        for (; n >= 10; n /= 10) {
          t++;
        }
        if (K) {
          if (t > i.maxE) {
            a.e = NaN;
            a.d = null;
          } else if (t < i.minE) {
            a.e = 0;
            a.d = [0];
          } else {
            a.e = t;
            a.d = [e];
          }
        } else {
          a.e = t;
          a.d = [e];
        }
        return;
      }
      if (e * 0 != 0) {
        if (!e) {
          a.s = NaN;
        }
        a.e = NaN;
        a.d = null;
        return;
      }
      return Kt(a, e.toString());
    }
    if (r === `string`) {
      if ((n = e.charCodeAt(0)) === 45) {
        e = e.slice(1);
        a.s = -1;
      } else {
        if (n === 43) {
          e = e.slice(1);
        }
        a.s = 1;
      }
      if (wt.test(e)) {
        return Kt(a, e);
      } else {
        return qt(a, e);
      }
    }
    if (r === `bigint`) {
      if (e < 0) {
        e = -e;
        a.s = -1;
      } else {
        a.s = 1;
      }
      return Kt(a, e.toString());
    }
    throw Error(ht + e);
  }
  i.prototype = J;
  i.ROUND_UP = 0;
  i.ROUND_DOWN = 1;
  i.ROUND_CEIL = 2;
  i.ROUND_FLOOR = 3;
  i.ROUND_HALF_UP = 4;
  i.ROUND_HALF_DOWN = 5;
  i.ROUND_HALF_EVEN = 6;
  i.ROUND_HALF_CEIL = 7;
  i.ROUND_HALF_FLOOR = 8;
  i.EUCLID = 9;
  i.config = i.set = pn;
  i.clone = gn;
  i.isDecimal = xn;
  i.abs = en;
  i.acos = tn;
  i.acosh = nn;
  i.add = rn;
  i.asin = an;
  i.asinh = on;
  i.atan = sn;
  i.atanh = cn;
  i.atan2 = ln;
  i.cbrt = un;
  i.ceil = dn;
  i.clamp = fn;
  i.cos = mn;
  i.cosh = hn;
  i.div = _n;
  i.exp = vn;
  i.floor = yn;
  i.hypot = bn;
  i.ln = Sn;
  i.log = Cn;
  i.log10 = Tn;
  i.log2 = wn;
  i.max = En;
  i.min = Dn;
  i.mod = On;
  i.mul = kn;
  i.pow = An;
  i.random = jn;
  i.round = Mn;
  i.sign = Nn;
  i.sin = Pn;
  i.sinh = Fn;
  i.sqrt = In;
  i.sub = Ln;
  i.sum = Rn;
  i.tan = zn;
  i.tanh = Bn;
  i.trunc = Vn;
  if (e === undefined) {
    e = {};
  }
  if (e && e.defaults !== true) {
    r = [`precision`, `rounding`, `toExpNeg`, `toExpPos`, `maxE`, `minE`, `modulo`, `crypto`];
    t = 0;
    while (t < r.length) {
      if (!e.hasOwnProperty(n = r[t++])) {
        e[n] = this[n];
      }
    }
  }
  i.config(e);
  return i;
}
function _n(e, t) {
  return new this(e).div(t);
}
function vn(e) {
  return new this(e).exp();
}
function yn(e) {
  return X(e = new this(e), e.e + 1, 3);
}
function bn() {
  var e;
  var t;
  var n = new this(0);
  K = false;
  e = 0;
  while (e < arguments.length) {
    t = new this(arguments[e++]);
    if (t.d) {
      if (n.d) {
        n = n.plus(t.times(t));
      }
    } else {
      if (t.s) {
        K = true;
        return new this(Infinity);
      }
      n = t;
    }
  }
  K = true;
  return n.sqrt();
}
function xn(e) {
  return e instanceof Z || e && e.toStringTag === vt || false;
}
function Sn(e) {
  return new this(e).ln();
}
function Cn(e, t) {
  return new this(e).log(t);
}
function wn(e) {
  return new this(e).log(2);
}
function Tn(e) {
  return new this(e).log(10);
}
function En() {
  return Ht(this, arguments, -1);
}
function Dn() {
  return Ht(this, arguments, 1);
}
function On(e, t) {
  return new this(e).mod(t);
}
function kn(e, t) {
  return new this(e).mul(t);
}
function An(e, t) {
  return new this(e).pow(t);
}
function jn(e) {
  var t;
  var n;
  var r;
  var i;
  var a = 0;
  var o = new this(1);
  var s = [];
  if (e === undefined) {
    e = this.precision;
  } else {
    At(e, 1, st);
  }
  r = Math.ceil(e / q);
  if (!this.crypto) {
    while (a < r) {
      s[a++] = Math.random() * 10000000 | 0;
    }
  } else if (crypto.getRandomValues) {
    for (t = crypto.getRandomValues(new Uint32Array(r)); a < r;) {
      i = t[a];
      if (i >= 4290000000) {
        t[a] = crypto.getRandomValues(new Uint32Array(1))[0];
      } else {
        s[a++] = i % 10000000;
      }
    }
  } else if (crypto.randomBytes) {
    for (t = crypto.randomBytes(r *= 4); a < r;) {
      i = t[a] + (t[a + 1] << 8) + (t[a + 2] << 16) + ((t[a + 3] & 127) << 24);
      if (i >= 2140000000) {
        crypto.randomBytes(4).copy(t, a);
      } else {
        s.push(i % 10000000);
        a += 4;
      }
    }
    a = r / 4;
  } else {
    throw Error(_t);
  }
  r = s[--a];
  e %= q;
  if (r && e) {
    i = bt(10, q - e);
    s[a] = (r / i | 0) * i;
  }
  for (; s[a] === 0; a--) {
    s.pop();
  }
  if (a < 0) {
    n = 0;
    s = [0];
  } else {
    for (n = -1; s[0] === 0; n -= q) {
      s.shift();
    }
    r = 1;
    i = s[0];
    for (; i >= 10; i /= 10) {
      r++;
    }
    if (r < q) {
      n -= q - r;
    }
  }
  o.e = n;
  o.d = s;
  return o;
}
function Mn(e) {
  return X(e = new this(e), e.e + 1, this.rounding);
}
function Nn(e) {
  e = new this(e);
  if (e.d) {
    if (e.d[0]) {
      return e.s;
    } else {
      return e.s * 0;
    }
  } else {
    return e.s || NaN;
  }
}
function Pn(e) {
  return new this(e).sin();
}
function Fn(e) {
  return new this(e).sinh();
}
function In(e) {
  return new this(e).sqrt();
}
function Ln(e, t) {
  return new this(e).sub(t);
}
function Rn() {
  var e = 0;
  var t = arguments;
  var n = new this(t[e]);
  for (K = false; n.s && ++e < t.length;) {
    n = n.plus(t[e]);
  }
  K = true;
  return X(n, this.precision, this.rounding);
}
function zn(e) {
  return new this(e).tan();
}
function Bn(e) {
  return new this(e).tanh();
}
function Vn(e) {
  return X(e = new this(e), e.e + 1, 1);
}
J[Symbol.for(`nodejs.util.inspect.custom`)] = J.toString;
J[Symbol.toStringTag] = `Decimal`;
var Z = J.constructor = gn(dt);
lt = new Z(lt);
ut = new Z(ut);
var Hn = typeof globalThis == `object` && `crypto` in globalThis ? globalThis.crypto : undefined;
function Un(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === `Uint8Array`;
}
function Wn(e) {
  if (!Number.isSafeInteger(e) || e < 0) {
    throw Error(`positive integer expected, got ${e}`);
  }
}
function Gn(e, ...t) {
  if (!Un(e)) {
    throw Error(`Uint8Array expected`);
  }
  if (t.length > 0 && !t.includes(e.length)) {
    throw Error(`Uint8Array expected of length ${t}, got length=${e.length}`);
  }
}
function Kn(e, t = true) {
  if (e.destroyed) {
    throw Error(`Hash instance has been destroyed`);
  }
  if (t && e.finished) {
    throw Error(`Hash#digest() has already been called`);
  }
}
function qn(e, t) {
  Gn(e);
  let n = t.outputLen;
  if (e.length < n) {
    throw Error(`digestInto() expects output buffer of length at least ${n}`);
  }
}
function Jn(...e) {
  for (let t = 0; t < e.length; t++) {
    e[t].fill(0);
  }
}
function Yn(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function Xn(e, t) {
  return e << 32 - t | e >>> t;
}
function Zn(e) {
  if (typeof e != `string`) {
    throw Error(`string expected`);
  }
  return new Uint8Array(new TextEncoder().encode(e));
}
function Qn(e) {
  if (typeof e == `string`) {
    e = Zn(e);
  }
  Gn(e);
  return e;
}
var $n = class {};
function er(e) {
  let t = t => e().update(Qn(t)).digest();
  let n = e();
  t.outputLen = n.outputLen;
  t.blockLen = n.blockLen;
  t.create = () => e();
  return t;
}
function tr(e = 32) {
  if (Hn && typeof Hn.getRandomValues == `function`) {
    return Hn.getRandomValues(new Uint8Array(e));
  }
  if (Hn && typeof Hn.randomBytes == `function`) {
    return Uint8Array.from(Hn.randomBytes(e));
  }
  throw Error(`crypto.getRandomValues must be defined`);
}
function nr(e, t, n, r) {
  if (typeof e.setBigUint64 == `function`) {
    return e.setBigUint64(t, n, r);
  }
  let i = BigInt(32);
  let a = BigInt(4294967295);
  let o = Number(n >> i & a);
  let s = Number(n & a);
  let c = r ? 4 : 0;
  let l = r ? 0 : 4;
  e.setUint32(t + c, o, r);
  e.setUint32(t + l, s, r);
}
function rr(e, t, n) {
  return e & t ^ ~e & n;
}
function ir(e, t, n) {
  return e & t ^ e & n ^ t & n;
}
var ar = class extends $n {
  constructor(e, t, n, r) {
    super();
    this.finished = false;
    this.length = 0;
    this.pos = 0;
    this.destroyed = false;
    this.blockLen = e;
    this.outputLen = t;
    this.padOffset = n;
    this.isLE = r;
    this.buffer = new Uint8Array(e);
    this.view = Yn(this.buffer);
  }
  update(e) {
    Kn(this);
    e = Qn(e);
    Gn(e);
    let {
      view: t,
      buffer: n,
      blockLen: r
    } = this;
    let i = e.length;
    for (let a = 0; a < i;) {
      let o = Math.min(r - this.pos, i - a);
      if (o === r) {
        let t = Yn(e);
        for (; r <= i - a; a += r) {
          this.process(t, a);
        }
        continue;
      }
      n.set(e.subarray(a, a + o), this.pos);
      this.pos += o;
      a += o;
      if (this.pos === r) {
        this.process(t, 0);
        this.pos = 0;
      }
    }
    this.length += e.length;
    this.roundClean();
    return this;
  }
  digestInto(e) {
    Kn(this);
    qn(e, this);
    this.finished = true;
    let {
      buffer: t,
      view: n,
      blockLen: r,
      isLE: i
    } = this;
    let {
      pos: a
    } = this;
    t[a++] = 128;
    Jn(this.buffer.subarray(a));
    if (this.padOffset > r - a) {
      this.process(n, 0);
      a = 0;
    }
    for (let e = a; e < r; e++) {
      t[e] = 0;
    }
    nr(n, r - 8, BigInt(this.length * 8), i);
    this.process(n, 0);
    let o = Yn(e);
    let s = this.outputLen;
    if (s % 4) {
      throw Error(`_sha2: outputLen should be aligned to 32bit`);
    }
    let c = s / 4;
    let l = this.get();
    if (c > l.length) {
      throw Error(`_sha2: outputLen bigger than state`);
    }
    for (let e = 0; e < c; e++) {
      o.setUint32(e * 4, l[e], i);
    }
  }
  digest() {
    let {
      buffer: e,
      outputLen: t
    } = this;
    this.digestInto(e);
    let n = e.slice(0, t);
    this.destroy();
    return n;
  }
  _cloneInto(e) {
    e ||= new this.constructor();
    e.set(...this.get());
    let {
      blockLen: t,
      buffer: n,
      length: r,
      finished: i,
      destroyed: a,
      pos: o
    } = this;
    e.destroyed = a;
    e.finished = i;
    e.length = r;
    e.pos = o;
    if (r % t) {
      e.buffer.set(n);
    }
    return e;
  }
  clone() {
    return this._cloneInto();
  }
};
var or = Uint32Array.from([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]);
var sr = Uint32Array.from([1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298]);
var cr = new Uint32Array(64);
var lr = class extends ar {
  constructor(e = 32) {
    super(64, e, 8, false);
    this.A = or[0] | 0;
    this.B = or[1] | 0;
    this.C = or[2] | 0;
    this.D = or[3] | 0;
    this.E = or[4] | 0;
    this.F = or[5] | 0;
    this.G = or[6] | 0;
    this.H = or[7] | 0;
  }
  get() {
    let {
      A: e,
      B: t,
      C: n,
      D: r,
      E: i,
      F: a,
      G: o,
      H: s
    } = this;
    return [e, t, n, r, i, a, o, s];
  }
  set(e, t, n, r, i, a, o, s) {
    this.A = e | 0;
    this.B = t | 0;
    this.C = n | 0;
    this.D = r | 0;
    this.E = i | 0;
    this.F = a | 0;
    this.G = o | 0;
    this.H = s | 0;
  }
  process(e, t) {
    for (let n = 0; n < 16; n++, t += 4) {
      cr[n] = e.getUint32(t, false);
    }
    for (let e = 16; e < 64; e++) {
      let t = cr[e - 15];
      let n = cr[e - 2];
      let r = Xn(t, 7) ^ Xn(t, 18) ^ t >>> 3;
      let i = Xn(n, 17) ^ Xn(n, 19) ^ n >>> 10;
      cr[e] = i + cr[e - 7] + r + cr[e - 16] | 0;
    }
    let {
      A: n,
      B: r,
      C: i,
      D: a,
      E: o,
      F: s,
      G: c,
      H: l
    } = this;
    for (let e = 0; e < 64; e++) {
      let t = Xn(o, 6) ^ Xn(o, 11) ^ Xn(o, 25);
      let u = l + t + rr(o, s, c) + sr[e] + cr[e] | 0;
      let d = (Xn(n, 2) ^ Xn(n, 13) ^ Xn(n, 22)) + ir(n, r, i) | 0;
      l = c;
      c = s;
      s = o;
      o = a + u | 0;
      a = i;
      i = r;
      r = n;
      n = u + d | 0;
    }
    n = n + this.A | 0;
    r = r + this.B | 0;
    i = i + this.C | 0;
    a = a + this.D | 0;
    o = o + this.E | 0;
    s = s + this.F | 0;
    c = c + this.G | 0;
    l = l + this.H | 0;
    this.set(n, r, i, a, o, s, c, l);
  }
  roundClean() {
    Jn(cr);
  }
  destroy() {
    this.set(0, 0, 0, 0, 0, 0, 0, 0);
    Jn(this.buffer);
  }
};
var ur = er(() => new lr());
function dr(e) {
  return e instanceof Uint8Array || ArrayBuffer.isView(e) && e.constructor.name === `Uint8Array`;
}
function fr(e, t) {
  if (Array.isArray(t)) {
    if (t.length === 0) {
      return true;
    } else if (e) {
      return t.every(e => typeof e == `string`);
    } else {
      return t.every(e => Number.isSafeInteger(e));
    }
  } else {
    return false;
  }
}
function pr(e) {
  if (typeof e != `function`) {
    throw Error(`function expected`);
  }
  return true;
}
function mr(e, t) {
  if (typeof t != `string`) {
    throw Error(`${e}: string expected`);
  }
  return true;
}
function hr(e) {
  if (!Number.isSafeInteger(e)) {
    throw Error(`invalid integer: ${e}`);
  }
}
function gr(e) {
  if (!Array.isArray(e)) {
    throw Error(`array expected`);
  }
}
function _r(e, t) {
  if (!fr(true, t)) {
    throw Error(`${e}: array of strings expected`);
  }
}
function vr(e, t) {
  if (!fr(false, t)) {
    throw Error(`${e}: array of numbers expected`);
  }
}
function yr(...e) {
  let t = e => e;
  let n = (e, t) => n => e(t(n));
  return {
    encode: e.map(e => e.encode).reduceRight(n, t),
    decode: e.map(e => e.decode).reduce(n, t)
  };
}
function br(e) {
  let t = typeof e == `string` ? e.split(``) : e;
  let n = t.length;
  _r(`alphabet`, t);
  let r = new Map(t.map((e, t) => [e, t]));
  return {
    encode: r => {
      gr(r);
      return r.map(r => {
        if (!Number.isSafeInteger(r) || r < 0 || r >= n) {
          throw Error(`alphabet.encode: digit index outside alphabet "${r}". Allowed: ${e}`);
        }
        return t[r];
      });
    },
    decode: t => {
      gr(t);
      return t.map(t => {
        mr(`alphabet.decode`, t);
        let n = r.get(t);
        if (n === undefined) {
          throw Error(`Unknown letter: "${t}". Allowed: ${e}`);
        }
        return n;
      });
    }
  };
}
function xr(e = ``) {
  mr(`join`, e);
  return {
    encode: t => {
      _r(`join.decode`, t);
      return t.join(e);
    },
    decode: t => {
      mr(`join.decode`, t);
      return t.split(e);
    }
  };
}
function Sr(e, t = `=`) {
  hr(e);
  mr(`padding`, t);
  return {
    encode(n) {
      for (_r(`padding.encode`, n); n.length * e % 8;) {
        n.push(t);
      }
      return n;
    },
    decode(n) {
      _r(`padding.decode`, n);
      let r = n.length;
      if (r * e % 8) {
        throw Error(`padding: invalid, string should have whole number of bytes`);
      }
      for (; r > 0 && n[r - 1] === t; r--) {
        if ((r - 1) * e % 8 == 0) {
          throw Error(`padding: invalid, string has too much padding`);
        }
      }
      return n.slice(0, r);
    }
  };
}
function Cr(e) {
  pr(e);
  return {
    encode: e => e,
    decode: t => e(t)
  };
}
function wr(e, t, n) {
  if (t < 2) {
    throw Error(`convertRadix: invalid from=${t}, base cannot be less than 2`);
  }
  if (n < 2) {
    throw Error(`convertRadix: invalid to=${n}, base cannot be less than 2`);
  }
  gr(e);
  if (!e.length) {
    return [];
  }
  let r = 0;
  let i = [];
  let a = Array.from(e, e => {
    hr(e);
    if (e < 0 || e >= t) {
      throw Error(`invalid integer: ${e}`);
    }
    return e;
  });
  let o = a.length;
  while (true) {
    let e = 0;
    let s = true;
    for (let i = r; i < o; i++) {
      let o = a[i];
      let c = t * e;
      let l = c + o;
      if (!Number.isSafeInteger(l) || c / t !== e || l - o !== c) {
        throw Error(`convertRadix: carry overflow`);
      }
      let u = l / n;
      e = l % n;
      let d = Math.floor(u);
      a[i] = d;
      if (!Number.isSafeInteger(d) || d * n + e !== l) {
        throw Error(`convertRadix: carry overflow`);
      }
      if (s) {
        if (d) {
          s = false;
        } else {
          r = i;
        }
      } else {
        continue;
      }
    }
    i.push(e);
    if (s) {
      break;
    }
  }
  for (let t = 0; t < e.length - 1 && e[t] === 0; t++) {
    i.push(0);
  }
  return i.reverse();
}
var Tr = (e, t) => t === 0 ? e : Tr(t, e % t);
var Er = (e, t) => e + (t - Tr(e, t));
var Dr = (() => {
  let e = [];
  for (let t = 0; t < 40; t++) {
    e.push(2 ** t);
  }
  return e;
})();
function Or(e, t, n, r) {
  gr(e);
  if (t <= 0 || t > 32) {
    throw Error(`convertRadix2: wrong from=${t}`);
  }
  if (n <= 0 || n > 32) {
    throw Error(`convertRadix2: wrong to=${n}`);
  }
  if (Er(t, n) > 32) {
    throw Error(`convertRadix2: carry overflow from=${t} to=${n} carryBits=${Er(t, n)}`);
  }
  let i = 0;
  let a = 0;
  let o = Dr[t];
  let s = Dr[n] - 1;
  let c = [];
  for (let r of e) {
    hr(r);
    if (r >= o) {
      throw Error(`convertRadix2: invalid data word=${r} from=${t}`);
    }
    i = i << t | r;
    if (a + t > 32) {
      throw Error(`convertRadix2: carry overflow pos=${a} from=${t}`);
    }
    for (a += t; a >= n; a -= n) {
      c.push((i >> a - n & s) >>> 0);
    }
    let e = Dr[a];
    if (e === undefined) {
      throw Error(`invalid carry`);
    }
    i &= e - 1;
  }
  i = i << n - a & s;
  if (!r && a >= t) {
    throw Error(`Excess padding`);
  }
  if (!r && i > 0) {
    throw Error(`Non-zero padding: ${i}`);
  }
  if (r && a > 0) {
    c.push(i >>> 0);
  }
  return c;
}
function kr(e) {
  hr(e);
  return {
    encode: t => {
      if (!dr(t)) {
        throw Error(`radix.encode input should be Uint8Array`);
      }
      return wr(Array.from(t), 256, e);
    },
    decode: t => {
      vr(`radix.decode`, t);
      return Uint8Array.from(wr(t, e, 256));
    }
  };
}
function Ar(e, t = false) {
  hr(e);
  if (e <= 0 || e > 32) {
    throw Error(`radix2: bits should be in (0..32]`);
  }
  if (Er(8, e) > 32 || Er(e, 8) > 32) {
    throw Error(`radix2: carry overflow`);
  }
  return {
    encode: n => {
      if (!dr(n)) {
        throw Error(`radix2.encode input should be Uint8Array`);
      }
      return Or(Array.from(n), 8, e, !t);
    },
    decode: n => {
      vr(`radix2.decode`, n);
      return Uint8Array.from(Or(n, e, 8, t));
    }
  };
}
function jr(e) {
  pr(e);
  return function (...t) {
    try {
      return e.apply(null, t);
    } catch {}
  };
}
function Mr(e, t) {
  hr(e);
  pr(t);
  return {
    encode(n) {
      if (!dr(n)) {
        throw Error(`checksum.encode: input should be Uint8Array`);
      }
      let r = t(n).slice(0, e);
      let i = new Uint8Array(n.length + e);
      i.set(n);
      i.set(r, n.length);
      return i;
    },
    decode(n) {
      if (!dr(n)) {
        throw Error(`checksum.decode: input should be Uint8Array`);
      }
      let r = n.slice(0, -e);
      let i = n.slice(-e);
      let a = t(r).slice(0, e);
      for (let t = 0; t < e; t++) {
        if (a[t] !== i[t]) {
          throw Error(`Invalid checksum`);
        }
      }
      return r;
    }
  };
}
var Nr = {
  alphabet: br,
  chain: yr,
  checksum: Mr,
  convertRadix: wr,
  convertRadix2: Or,
  radix: kr,
  radix2: Ar,
  join: xr,
  padding: Sr
};
yr(Ar(4), br(`0123456789ABCDEF`), xr(``));
yr(Ar(5), br(`ABCDEFGHIJKLMNOPQRSTUVWXYZ234567`), Sr(5), xr(``));
yr(Ar(5), br(`ABCDEFGHIJKLMNOPQRSTUVWXYZ234567`), xr(``));
yr(Ar(5), br(`0123456789ABCDEFGHIJKLMNOPQRSTUV`), Sr(5), xr(``));
yr(Ar(5), br(`0123456789ABCDEFGHIJKLMNOPQRSTUV`), xr(``));
yr(Ar(5), br(`0123456789ABCDEFGHJKMNPQRSTVWXYZ`), xr(``), Cr(e => e.toUpperCase().replace(/O/g, `0`).replace(/[IL]/g, `1`)));
var Pr = typeof Uint8Array.from([]).toBase64 == `function` && typeof Uint8Array.fromBase64 == `function`;
if (!Pr) {
  yr(Ar(6), br(`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`), Sr(6), xr(``));
}
yr(Ar(6), br(`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`), xr(``));
if (!Pr) {
  yr(Ar(6), br(`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`), Sr(6), xr(``));
}
yr(Ar(6), br(`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`), xr(``));
var Fr = yr(br(`qpzry9x8gf2tvdw0s3jn54khce6mua7l`), xr(``));
var Ir = [996825010, 642813549, 513874426, 1027748829, 705979059];
function Lr(e) {
  let t = e >> 25;
  let n = (e & 33554431) << 5;
  for (let e = 0; e < Ir.length; e++) {
    if ((t >> e & 1) == 1) {
      n ^= Ir[e];
    }
  }
  return n;
}
function Rr(e, t, n = 1) {
  let r = e.length;
  let i = 1;
  for (let t = 0; t < r; t++) {
    let n = e.charCodeAt(t);
    if (n < 33 || n > 126) {
      throw Error(`Invalid prefix (${e})`);
    }
    i = Lr(i) ^ n >> 5;
  }
  i = Lr(i);
  for (let t = 0; t < r; t++) {
    i = Lr(i) ^ e.charCodeAt(t) & 31;
  }
  for (let e of t) {
    i = Lr(i) ^ e;
  }
  for (let e = 0; e < 6; e++) {
    i = Lr(i);
  }
  i ^= n;
  return Fr.encode(Or([i % Dr[30]], 30, 5, false));
}
function zr(e) {
  let t = e === `bech32` ? 1 : 734539939;
  let n = Ar(5);
  let r = n.decode;
  let i = n.encode;
  let a = jr(r);
  function o(e, n, r = 90) {
    mr(`bech32.encode prefix`, e);
    if (dr(n)) {
      n = Array.from(n);
    }
    vr(`bech32.encode`, n);
    let i = e.length;
    if (i === 0) {
      throw TypeError(`Invalid prefix length ${i}`);
    }
    let a = i + 7 + n.length;
    if (r !== false && a > r) {
      throw TypeError(`Length ${a} exceeds limit ${r}`);
    }
    let o = e.toLowerCase();
    let s = Rr(o, n, t);
    return `${o}1${Fr.encode(n)}${s}`;
  }
  function s(e, n = 90) {
    mr(`bech32.decode input`, e);
    let r = e.length;
    if (r < 8 || n !== false && r > n) {
      throw TypeError(`invalid string length: ${r} (${e}). Expected (8..${n})`);
    }
    let i = e.toLowerCase();
    if (e !== i && e !== e.toUpperCase()) {
      throw Error(`String must be lowercase or uppercase`);
    }
    let a = i.lastIndexOf(`1`);
    if (a === 0 || a === -1) {
      throw Error(`Letter "1" must be present between prefix and data only`);
    }
    let o = i.slice(0, a);
    let s = i.slice(a + 1);
    if (s.length < 6) {
      throw Error(`Data must be at least 6 characters long`);
    }
    let c = Fr.decode(s).slice(0, -6);
    let l = Rr(o, c, t);
    if (!s.endsWith(l)) {
      throw Error(`Invalid checksum in ${e}: expected "${l}"`);
    }
    return {
      prefix: o,
      words: c
    };
  }
  let c = jr(s);
  function l(e) {
    let {
      prefix: t,
      words: n
    } = s(e, false);
    return {
      prefix: t,
      words: n,
      bytes: r(n)
    };
  }
  function u(e, t) {
    return o(e, i(t));
  }
  return {
    encode: o,
    decode: s,
    encodeFromBytes: u,
    decodeToBytes: l,
    decodeUnsafe: c,
    fromWords: r,
    fromWordsUnsafe: a,
    toWords: i
  };
}
zr(`bech32`);
zr(`bech32m`);
if (typeof Uint8Array.from([]).toHex != `function` || typeof Uint8Array.fromHex != `function`) {
  yr(Ar(4), br(`0123456789abcdef`), xr(``), Cr(e => {
    if (typeof e != `string` || e.length % 2 != 0) {
      throw TypeError(`hex.decode: expected string, got ${typeof e} with length ${e.length}`);
    }
    return e.toLowerCase();
  }));
}
var Br = e => e[0] === `あいこくしん`;
function Vr(e) {
  Gn(e, 16, 20, 24, 28, 32);
}
function Hr(e, t = 128) {
  Wn(t);
  if (t % 32 != 0 || t > 256) {
    throw TypeError(`Invalid entropy`);
  }
  return Gr(tr(t / 8), e);
}
var Ur = e => {
  let t = 8 - e.length / 4;
  return new Uint8Array([ur(e)[0] >> t << t]);
};
function Wr(e) {
  if (!Array.isArray(e) || e.length !== 2048 || typeof e[0] != `string`) {
    throw Error(`Wordlist: expected array of 2048 strings`);
  }
  e.forEach(e => {
    if (typeof e != `string`) {
      throw Error(`wordlist: non-string element: ${e}`);
    }
  });
  return Nr.chain(Nr.checksum(1, Ur), Nr.radix2(11, true), Nr.alphabet(e));
}
function Gr(e, t) {
  Vr(e);
  return Wr(t).encode(e).join(Br(t) ? `　` : ` `);
}
var Kr = `abandon
ability
able
about
above
absent
absorb
abstract
absurd
abuse
access
accident
account
accuse
achieve
acid
acoustic
acquire
across
act
action
actor
actress
actual
adapt
add
addict
address
adjust
admit
adult
advance
advice
aerobic
affair
afford
afraid
again
age
agent
agree
ahead
aim
air
airport
aisle
alarm
album
alcohol
alert
alien
all
alley
allow
almost
alone
alpha
already
also
alter
always
amateur
amazing
among
amount
amused
analyst
anchor
ancient
anger
angle
angry
animal
ankle
announce
annual
another
answer
antenna
antique
anxiety
any
apart
apology
appear
apple
approve
april
arch
arctic
area
arena
argue
arm
armed
armor
army
around
arrange
arrest
arrive
arrow
art
artefact
artist
artwork
ask
aspect
assault
asset
assist
assume
asthma
athlete
atom
attack
attend
attitude
attract
auction
audit
august
aunt
author
auto
autumn
average
avocado
avoid
awake
aware
away
awesome
awful
awkward
axis
baby
bachelor
bacon
badge
bag
balance
balcony
ball
bamboo
banana
banner
bar
barely
bargain
barrel
base
basic
basket
battle
beach
bean
beauty
because
become
beef
before
begin
behave
behind
believe
below
belt
bench
benefit
best
betray
better
between
beyond
bicycle
bid
bike
bind
biology
bird
birth
bitter
black
blade
blame
blanket
blast
bleak
bless
blind
blood
blossom
blouse
blue
blur
blush
board
boat
body
boil
bomb
bone
bonus
book
boost
border
boring
borrow
boss
bottom
bounce
box
boy
bracket
brain
brand
brass
brave
bread
breeze
brick
bridge
brief
bright
bring
brisk
broccoli
broken
bronze
broom
brother
brown
brush
bubble
buddy
budget
buffalo
build
bulb
bulk
bullet
bundle
bunker
burden
burger
burst
bus
business
busy
butter
buyer
buzz
cabbage
cabin
cable
cactus
cage
cake
call
calm
camera
camp
can
canal
cancel
candy
cannon
canoe
canvas
canyon
capable
capital
captain
car
carbon
card
cargo
carpet
carry
cart
case
cash
casino
castle
casual
cat
catalog
catch
category
cattle
caught
cause
caution
cave
ceiling
celery
cement
census
century
cereal
certain
chair
chalk
champion
change
chaos
chapter
charge
chase
chat
cheap
check
cheese
chef
cherry
chest
chicken
chief
child
chimney
choice
choose
chronic
chuckle
chunk
churn
cigar
cinnamon
circle
citizen
city
civil
claim
clap
clarify
claw
clay
clean
clerk
clever
click
client
cliff
climb
clinic
clip
clock
clog
close
cloth
cloud
clown
club
clump
cluster
clutch
coach
coast
coconut
code
coffee
coil
coin
collect
color
column
combine
come
comfort
comic
common
company
concert
conduct
confirm
congress
connect
consider
control
convince
cook
cool
copper
copy
coral
core
corn
correct
cost
cotton
couch
country
couple
course
cousin
cover
coyote
crack
cradle
craft
cram
crane
crash
crater
crawl
crazy
cream
credit
creek
crew
cricket
crime
crisp
critic
crop
cross
crouch
crowd
crucial
cruel
cruise
crumble
crunch
crush
cry
crystal
cube
culture
cup
cupboard
curious
current
curtain
curve
cushion
custom
cute
cycle
dad
damage
damp
dance
danger
daring
dash
daughter
dawn
day
deal
debate
debris
decade
december
decide
decline
decorate
decrease
deer
defense
define
defy
degree
delay
deliver
demand
demise
denial
dentist
deny
depart
depend
deposit
depth
deputy
derive
describe
desert
design
desk
despair
destroy
detail
detect
develop
device
devote
diagram
dial
diamond
diary
dice
diesel
diet
differ
digital
dignity
dilemma
dinner
dinosaur
direct
dirt
disagree
discover
disease
dish
dismiss
disorder
display
distance
divert
divide
divorce
dizzy
doctor
document
dog
doll
dolphin
domain
donate
donkey
donor
door
dose
double
dove
draft
dragon
drama
drastic
draw
dream
dress
drift
drill
drink
drip
drive
drop
drum
dry
duck
dumb
dune
during
dust
dutch
duty
dwarf
dynamic
eager
eagle
early
earn
earth
easily
east
easy
echo
ecology
economy
edge
edit
educate
effort
egg
eight
either
elbow
elder
electric
elegant
element
elephant
elevator
elite
else
embark
embody
embrace
emerge
emotion
employ
empower
empty
enable
enact
end
endless
endorse
enemy
energy
enforce
engage
engine
enhance
enjoy
enlist
enough
enrich
enroll
ensure
enter
entire
entry
envelope
episode
equal
equip
era
erase
erode
erosion
error
erupt
escape
essay
essence
estate
eternal
ethics
evidence
evil
evoke
evolve
exact
example
excess
exchange
excite
exclude
excuse
execute
exercise
exhaust
exhibit
exile
exist
exit
exotic
expand
expect
expire
explain
expose
express
extend
extra
eye
eyebrow
fabric
face
faculty
fade
faint
faith
fall
false
fame
family
famous
fan
fancy
fantasy
farm
fashion
fat
fatal
father
fatigue
fault
favorite
feature
february
federal
fee
feed
feel
female
fence
festival
fetch
fever
few
fiber
fiction
field
figure
file
film
filter
final
find
fine
finger
finish
fire
firm
first
fiscal
fish
fit
fitness
fix
flag
flame
flash
flat
flavor
flee
flight
flip
float
flock
floor
flower
fluid
flush
fly
foam
focus
fog
foil
fold
follow
food
foot
force
forest
forget
fork
fortune
forum
forward
fossil
foster
found
fox
fragile
frame
frequent
fresh
friend
fringe
frog
front
frost
frown
frozen
fruit
fuel
fun
funny
furnace
fury
future
gadget
gain
galaxy
gallery
game
gap
garage
garbage
garden
garlic
garment
gas
gasp
gate
gather
gauge
gaze
general
genius
genre
gentle
genuine
gesture
ghost
giant
gift
giggle
ginger
giraffe
girl
give
glad
glance
glare
glass
glide
glimpse
globe
gloom
glory
glove
glow
glue
goat
goddess
gold
good
goose
gorilla
gospel
gossip
govern
gown
grab
grace
grain
grant
grape
grass
gravity
great
green
grid
grief
grit
grocery
group
grow
grunt
guard
guess
guide
guilt
guitar
gun
gym
habit
hair
half
hammer
hamster
hand
happy
harbor
hard
harsh
harvest
hat
have
hawk
hazard
head
health
heart
heavy
hedgehog
height
hello
helmet
help
hen
hero
hidden
high
hill
hint
hip
hire
history
hobby
hockey
hold
hole
holiday
hollow
home
honey
hood
hope
horn
horror
horse
hospital
host
hotel
hour
hover
hub
huge
human
humble
humor
hundred
hungry
hunt
hurdle
hurry
hurt
husband
hybrid
ice
icon
idea
identify
idle
ignore
ill
illegal
illness
image
imitate
immense
immune
impact
impose
improve
impulse
inch
include
income
increase
index
indicate
indoor
industry
infant
inflict
inform
inhale
inherit
initial
inject
injury
inmate
inner
innocent
input
inquiry
insane
insect
inside
inspire
install
intact
interest
into
invest
invite
involve
iron
island
isolate
issue
item
ivory
jacket
jaguar
jar
jazz
jealous
jeans
jelly
jewel
job
join
joke
journey
joy
judge
juice
jump
jungle
junior
junk
just
kangaroo
keen
keep
ketchup
key
kick
kid
kidney
kind
kingdom
kiss
kit
kitchen
kite
kitten
kiwi
knee
knife
knock
know
lab
label
labor
ladder
lady
lake
lamp
language
laptop
large
later
latin
laugh
laundry
lava
law
lawn
lawsuit
layer
lazy
leader
leaf
learn
leave
lecture
left
leg
legal
legend
leisure
lemon
lend
length
lens
leopard
lesson
letter
level
liar
liberty
library
license
life
lift
light
like
limb
limit
link
lion
liquid
list
little
live
lizard
load
loan
lobster
local
lock
logic
lonely
long
loop
lottery
loud
lounge
love
loyal
lucky
luggage
lumber
lunar
lunch
luxury
lyrics
machine
mad
magic
magnet
maid
mail
main
major
make
mammal
man
manage
mandate
mango
mansion
manual
maple
marble
march
margin
marine
market
marriage
mask
mass
master
match
material
math
matrix
matter
maximum
maze
meadow
mean
measure
meat
mechanic
medal
media
melody
melt
member
memory
mention
menu
mercy
merge
merit
merry
mesh
message
metal
method
middle
midnight
milk
million
mimic
mind
minimum
minor
minute
miracle
mirror
misery
miss
mistake
mix
mixed
mixture
mobile
model
modify
mom
moment
monitor
monkey
monster
month
moon
moral
more
morning
mosquito
mother
motion
motor
mountain
mouse
move
movie
much
muffin
mule
multiply
muscle
museum
mushroom
music
must
mutual
myself
mystery
myth
naive
name
napkin
narrow
nasty
nation
nature
near
neck
need
negative
neglect
neither
nephew
nerve
nest
net
network
neutral
never
news
next
nice
night
noble
noise
nominee
noodle
normal
north
nose
notable
note
nothing
notice
novel
now
nuclear
number
nurse
nut
oak
obey
object
oblige
obscure
observe
obtain
obvious
occur
ocean
october
odor
off
offer
office
often
oil
okay
old
olive
olympic
omit
once
one
onion
online
only
open
opera
opinion
oppose
option
orange
orbit
orchard
order
ordinary
organ
orient
original
orphan
ostrich
other
outdoor
outer
output
outside
oval
oven
over
own
owner
oxygen
oyster
ozone
pact
paddle
page
pair
palace
palm
panda
panel
panic
panther
paper
parade
parent
park
parrot
party
pass
patch
path
patient
patrol
pattern
pause
pave
payment
peace
peanut
pear
peasant
pelican
pen
penalty
pencil
people
pepper
perfect
permit
person
pet
phone
photo
phrase
physical
piano
picnic
picture
piece
pig
pigeon
pill
pilot
pink
pioneer
pipe
pistol
pitch
pizza
place
planet
plastic
plate
play
please
pledge
pluck
plug
plunge
poem
poet
point
polar
pole
police
pond
pony
pool
popular
portion
position
possible
post
potato
pottery
poverty
powder
power
practice
praise
predict
prefer
prepare
present
pretty
prevent
price
pride
primary
print
priority
prison
private
prize
problem
process
produce
profit
program
project
promote
proof
property
prosper
protect
proud
provide
public
pudding
pull
pulp
pulse
pumpkin
punch
pupil
puppy
purchase
purity
purpose
purse
push
put
puzzle
pyramid
quality
quantum
quarter
question
quick
quit
quiz
quote
rabbit
raccoon
race
rack
radar
radio
rail
rain
raise
rally
ramp
ranch
random
range
rapid
rare
rate
rather
raven
raw
razor
ready
real
reason
rebel
rebuild
recall
receive
recipe
record
recycle
reduce
reflect
reform
refuse
region
regret
regular
reject
relax
release
relief
rely
remain
remember
remind
remove
render
renew
rent
reopen
repair
repeat
replace
report
require
rescue
resemble
resist
resource
response
result
retire
retreat
return
reunion
reveal
review
reward
rhythm
rib
ribbon
rice
rich
ride
ridge
rifle
right
rigid
ring
riot
ripple
risk
ritual
rival
river
road
roast
robot
robust
rocket
romance
roof
rookie
room
rose
rotate
rough
round
route
royal
rubber
rude
rug
rule
run
runway
rural
sad
saddle
sadness
safe
sail
salad
salmon
salon
salt
salute
same
sample
sand
satisfy
satoshi
sauce
sausage
save
say
scale
scan
scare
scatter
scene
scheme
school
science
scissors
scorpion
scout
scrap
screen
script
scrub
sea
search
season
seat
second
secret
section
security
seed
seek
segment
select
sell
seminar
senior
sense
sentence
series
service
session
settle
setup
seven
shadow
shaft
shallow
share
shed
shell
sheriff
shield
shift
shine
ship
shiver
shock
shoe
shoot
shop
short
shoulder
shove
shrimp
shrug
shuffle
shy
sibling
sick
side
siege
sight
sign
silent
silk
silly
silver
similar
simple
since
sing
siren
sister
situate
six
size
skate
sketch
ski
skill
skin
skirt
skull
slab
slam
sleep
slender
slice
slide
slight
slim
slogan
slot
slow
slush
small
smart
smile
smoke
smooth
snack
snake
snap
sniff
snow
soap
soccer
social
sock
soda
soft
solar
soldier
solid
solution
solve
someone
song
soon
sorry
sort
soul
sound
soup
source
south
space
spare
spatial
spawn
speak
special
speed
spell
spend
sphere
spice
spider
spike
spin
spirit
split
spoil
sponsor
spoon
sport
spot
spray
spread
spring
spy
square
squeeze
squirrel
stable
stadium
staff
stage
stairs
stamp
stand
start
state
stay
steak
steel
stem
step
stereo
stick
still
sting
stock
stomach
stone
stool
story
stove
strategy
street
strike
strong
struggle
student
stuff
stumble
style
subject
submit
subway
success
such
sudden
suffer
sugar
suggest
suit
summer
sun
sunny
sunset
super
supply
supreme
sure
surface
surge
surprise
surround
survey
suspect
sustain
swallow
swamp
swap
swarm
swear
sweet
swift
swim
swing
switch
sword
symbol
symptom
syrup
system
table
tackle
tag
tail
talent
talk
tank
tape
target
task
taste
tattoo
taxi
teach
team
tell
ten
tenant
tennis
tent
term
test
text
thank
that
theme
then
theory
there
they
thing
this
thought
three
thrive
throw
thumb
thunder
ticket
tide
tiger
tilt
timber
time
tiny
tip
tired
tissue
title
toast
tobacco
today
toddler
toe
together
toilet
token
tomato
tomorrow
tone
tongue
tonight
tool
tooth
top
topic
topple
torch
tornado
tortoise
toss
total
tourist
toward
tower
town
toy
track
trade
traffic
tragic
train
transfer
trap
trash
travel
tray
treat
tree
trend
trial
tribe
trick
trigger
trim
trip
trophy
trouble
truck
true
truly
trumpet
trust
truth
try
tube
tuition
tumble
tuna
tunnel
turkey
turn
turtle
twelve
twenty
twice
twin
twist
two
type
typical
ugly
umbrella
unable
unaware
uncle
uncover
under
undo
unfair
unfold
unhappy
uniform
unique
unit
universe
unknown
unlock
until
unusual
unveil
update
upgrade
uphold
upon
upper
upset
urban
urge
usage
use
used
useful
useless
usual
utility
vacant
vacuum
vague
valid
valley
valve
van
vanish
vapor
various
vast
vault
vehicle
velvet
vendor
venture
venue
verb
verify
version
very
vessel
veteran
viable
vibrant
vicious
victory
video
view
village
vintage
violin
virtual
virus
visa
visit
visual
vital
vivid
vocal
voice
void
volcano
volume
vote
voyage
wage
wagon
wait
walk
wall
walnut
want
warfare
warm
warrior
wash
wasp
waste
water
wave
way
wealth
weapon
wear
weasel
weather
web
wedding
weekend
weird
welcome
west
wet
whale
what
wheat
wheel
when
where
whip
whisper
wide
width
wife
wild
will
win
window
wine
wing
wink
winner
winter
wire
wisdom
wise
wish
witness
wolf
woman
wonder
wood
wool
word
work
world
worry
worth
wrap
wreck
wrestle
wrist
write
wrong
yard
year
yellow
you
young
youth
zebra
zero
zone
zoo`.split(`
`);
var qr;
var Jr = typeof performance == `object` && performance && typeof performance.now == `function` ? performance : Date;
var Yr = new Set();
var Xr = typeof process == `object` && process ? process : {};
var Zr = (e, t, n, r) => {
  if (typeof Xr.emitWarning == `function`) {
    Xr.emitWarning(e, t, n, r);
  } else {
    console.error(`[${n}] ${t}: ${e}`);
  }
};
var Qr = globalThis.AbortController;
var $r = globalThis.AbortSignal;
if (Qr === undefined) {
  var ei;
  $r = class {
    constructor() {
      _(this, `onabort`, undefined);
      _(this, `_onabort`, []);
      _(this, `reason`, undefined);
      _(this, `aborted`, false);
    }
    addEventListener(e, t) {
      this._onabort.push(t);
    }
  };
  Qr = class {
    constructor() {
      _(this, `signal`, new $r());
      t();
    }
    abort(e) {
      var t;
      var n;
      if (!this.signal.aborted) {
        this.signal.reason = e;
        this.signal.aborted = true;
        for (let t of this.signal._onabort) {
          t(e);
        }
        if ((t = (n = this.signal).onabort) != null) {
          t.call(n, e);
        }
      }
    }
  };
  let e = ((ei = Xr.env) == null ? undefined : ei.LRU_CACHE_IGNORE_AC_WARNING) !== `1`;
  let t = () => {
    if (e) {
      e = false;
      Zr("AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.", `NO_ABORT_CONTROLLER`, `ENOTSUP`, t);
    }
  };
}
var ti = e => !Yr.has(e);
var ni = e => e && e === Math.floor(e) && e > 0 && isFinite(e);
var ri = e => ni(e) ? e <= 256 ? Uint8Array : e <= 65536 ? Uint16Array : e <= 4294967296 ? Uint32Array : e <= 9007199254740991 ? ii : null : null;
var ii = class extends Array {
  constructor(e) {
    super(e);
    this.fill(0);
  }
};
var ai = class e {
  static create(t) {
    let n = ri(t);
    if (!n) {
      return [];
    }
    oi._ = true;
    let r = new e(t, n);
    oi._ = false;
    return r;
  }
  constructor(e, t) {
    _(this, `heap`, undefined);
    _(this, `length`, undefined);
    if (!oi._) {
      throw TypeError(`instantiate Stack using Stack.create(n)`);
    }
    this.heap = new t(e);
    this.length = 0;
  }
  push(e) {
    this.heap[this.length++] = e;
  }
  pop() {
    return this.heap[--this.length];
  }
};
var oi = {
  _: false
};
var si = new WeakMap();
var ci = new WeakMap();
var li = new WeakMap();
var ui = new WeakMap();
var di = new WeakMap();
var fi = new WeakMap();
var pi = new WeakMap();
var mi = new WeakMap();
var hi = new WeakMap();
var Q = new WeakMap();
var gi = new WeakMap();
var _i = new WeakMap();
var vi = new WeakMap();
var yi = new WeakMap();
var bi = new WeakMap();
var xi = new WeakMap();
var Si = new WeakMap();
var Ci = new WeakMap();
var wi = new WeakMap();
var Ti = new WeakMap();
var Ei = new WeakMap();
var Di = new WeakMap();
var $ = new WeakSet();
var Oi = new WeakMap();
var ki = new WeakMap();
var Ai = new WeakMap();
var ji = new WeakMap();
var Mi = new WeakMap();
var Ni = new WeakMap();
var Pi = new WeakMap();
qr = Symbol.iterator;
var Fi = class e {
  static unsafeExposeInternals(e) {
    return {
      starts: s(Ci, e),
      ttls: s(wi, e),
      sizes: s(Si, e),
      keyMap: s(mi, e),
      keyList: s(hi, e),
      valList: s(Q, e),
      next: s(gi, e),
      prev: s(_i, e),
      get head() {
        return s(vi, e);
      },
      get tail() {
        return s(yi, e);
      },
      free: s(bi, e),
      isBackgroundFetch: t => y($, e, Ui).call(e, t),
      backgroundFetch: (t, n, r, i) => y($, e, Hi).call(e, t, n, r, i),
      moveToTail: t => y($, e, Gi).call(e, t),
      indexes: t => y($, e, Ri).call(e, t),
      rindexes: t => y($, e, zi).call(e, t),
      isStale: t => s(ji, e).call(e, t)
    };
  }
  get max() {
    return s(si, this);
  }
  get maxSize() {
    return s(ci, this);
  }
  get calculatedSize() {
    return s(pi, this);
  }
  get size() {
    return s(fi, this);
  }
  get fetchMethod() {
    return s(di, this);
  }
  get dispose() {
    return s(li, this);
  }
  get disposeAfter() {
    return s(ui, this);
  }
  constructor(t) {
    m(this, $);
    x(this, si, undefined);
    x(this, ci, undefined);
    x(this, li, undefined);
    x(this, ui, undefined);
    x(this, di, undefined);
    _(this, `ttl`, undefined);
    _(this, `ttlResolution`, undefined);
    _(this, `ttlAutopurge`, undefined);
    _(this, `updateAgeOnGet`, undefined);
    _(this, `updateAgeOnHas`, undefined);
    _(this, `allowStale`, undefined);
    _(this, `noDisposeOnSet`, undefined);
    _(this, `noUpdateTTL`, undefined);
    _(this, `maxEntrySize`, undefined);
    _(this, `sizeCalculation`, undefined);
    _(this, `noDeleteOnFetchRejection`, undefined);
    _(this, `noDeleteOnStaleGet`, undefined);
    _(this, `allowStaleOnFetchAbort`, undefined);
    _(this, `allowStaleOnFetchRejection`, undefined);
    _(this, `ignoreFetchAbort`, undefined);
    x(this, fi, undefined);
    x(this, pi, undefined);
    x(this, mi, undefined);
    x(this, hi, undefined);
    x(this, Q, undefined);
    x(this, gi, undefined);
    x(this, _i, undefined);
    x(this, vi, undefined);
    x(this, yi, undefined);
    x(this, bi, undefined);
    x(this, xi, undefined);
    x(this, Si, undefined);
    x(this, Ci, undefined);
    x(this, wi, undefined);
    x(this, Ti, undefined);
    x(this, Ei, undefined);
    x(this, Di, undefined);
    x(this, Oi, () => {});
    x(this, ki, () => {});
    x(this, Ai, () => {});
    x(this, ji, () => false);
    x(this, Mi, e => {});
    x(this, Ni, (e, t, n) => {});
    x(this, Pi, (e, t, n, r) => {
      if (n || r) {
        throw TypeError(`cannot set size without setting maxSize or maxEntrySize on cache`);
      }
      return 0;
    });
    let {
      max: n = 0,
      ttl: r,
      ttlResolution: i = 1,
      ttlAutopurge: a,
      updateAgeOnGet: o,
      updateAgeOnHas: c,
      allowStale: l,
      dispose: u,
      disposeAfter: d,
      noDisposeOnSet: f,
      noUpdateTTL: p,
      maxSize: h = 0,
      maxEntrySize: g = 0,
      sizeCalculation: v,
      fetchMethod: S,
      noDeleteOnFetchRejection: C,
      noDeleteOnStaleGet: w,
      allowStaleOnFetchRejection: T,
      allowStaleOnFetchAbort: E,
      ignoreFetchAbort: D
    } = t;
    if (n !== 0 && !ni(n)) {
      throw TypeError(`max option must be a nonnegative integer`);
    }
    let ee = n ? ri(n) : Array;
    if (!ee) {
      throw Error(`invalid max value: ${n}`);
    }
    b(si, this, n);
    b(ci, this, h);
    this.maxEntrySize = g || s(ci, this);
    this.sizeCalculation = v;
    if (this.sizeCalculation) {
      if (!s(ci, this) && !this.maxEntrySize) {
        throw TypeError(`cannot set sizeCalculation without setting maxSize or maxEntrySize`);
      }
      if (typeof this.sizeCalculation != `function`) {
        throw TypeError(`sizeCalculation set to non-function`);
      }
    }
    if (S !== undefined && typeof S != `function`) {
      throw TypeError(`fetchMethod must be a function if specified`);
    }
    b(di, this, S);
    b(Ei, this, !!S);
    b(mi, this, new Map());
    b(hi, this, Array(n).fill(undefined));
    b(Q, this, Array(n).fill(undefined));
    b(gi, this, new ee(n));
    b(_i, this, new ee(n));
    b(vi, this, 0);
    b(yi, this, 0);
    b(bi, this, ai.create(n));
    b(fi, this, 0);
    b(pi, this, 0);
    if (typeof u == `function`) {
      b(li, this, u);
    }
    if (typeof d == `function`) {
      b(ui, this, d);
      b(xi, this, []);
    } else {
      b(ui, this, undefined);
      b(xi, this, undefined);
    }
    b(Ti, this, !!s(li, this));
    b(Di, this, !!s(ui, this));
    this.noDisposeOnSet = !!f;
    this.noUpdateTTL = !!p;
    this.noDeleteOnFetchRejection = !!C;
    this.allowStaleOnFetchRejection = !!T;
    this.allowStaleOnFetchAbort = !!E;
    this.ignoreFetchAbort = !!D;
    if (this.maxEntrySize !== 0) {
      if (s(ci, this) !== 0 && !ni(s(ci, this))) {
        throw TypeError(`maxSize must be a positive integer if specified`);
      }
      if (!ni(this.maxEntrySize)) {
        throw TypeError(`maxEntrySize must be a positive integer if specified`);
      }
      y($, this, Li).call(this);
    }
    this.allowStale = !!l;
    this.noDeleteOnStaleGet = !!w;
    this.updateAgeOnGet = !!o;
    this.updateAgeOnHas = !!c;
    this.ttlResolution = ni(i) || i === 0 ? i : 1;
    this.ttlAutopurge = !!a;
    this.ttl = r || 0;
    if (this.ttl) {
      if (!ni(this.ttl)) {
        throw TypeError(`ttl must be a positive integer if specified`);
      }
      y($, this, Ii).call(this);
    }
    if (s(si, this) === 0 && this.ttl === 0 && s(ci, this) === 0) {
      throw TypeError(`At least one of max, maxSize, or ttl is required`);
    }
    if (!this.ttlAutopurge && !s(si, this) && !s(ci, this)) {
      let t = `LRU_CACHE_UNBOUNDED`;
      if (ti(t)) {
        Yr.add(t);
        Zr(`TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.`, `UnboundedCacheWarning`, t, e);
      }
    }
  }
  getRemainingTTL(e) {
    if (s(mi, this).has(e)) {
      return Infinity;
    } else {
      return 0;
    }
  }
  *entries() {
    for (let e of y($, this, Ri).call(this)) {
      if (s(Q, this)[e] !== undefined && s(hi, this)[e] !== undefined && !y($, this, Ui).call(this, s(Q, this)[e])) {
        yield [s(hi, this)[e], s(Q, this)[e]];
      }
    }
  }
  *rentries() {
    for (let e of y($, this, zi).call(this)) {
      if (s(Q, this)[e] !== undefined && s(hi, this)[e] !== undefined && !y($, this, Ui).call(this, s(Q, this)[e])) {
        yield [s(hi, this)[e], s(Q, this)[e]];
      }
    }
  }
  *keys() {
    for (let e of y($, this, Ri).call(this)) {
      let t = s(hi, this)[e];
      if (t !== undefined && !y($, this, Ui).call(this, s(Q, this)[e])) {
        yield t;
      }
    }
  }
  *rkeys() {
    for (let e of y($, this, zi).call(this)) {
      let t = s(hi, this)[e];
      if (t !== undefined && !y($, this, Ui).call(this, s(Q, this)[e])) {
        yield t;
      }
    }
  }
  *values() {
    for (let e of y($, this, Ri).call(this)) {
      if (s(Q, this)[e] !== undefined && !y($, this, Ui).call(this, s(Q, this)[e])) {
        yield s(Q, this)[e];
      }
    }
  }
  *rvalues() {
    for (let e of y($, this, zi).call(this)) {
      if (s(Q, this)[e] !== undefined && !y($, this, Ui).call(this, s(Q, this)[e])) {
        yield s(Q, this)[e];
      }
    }
  }
  [qr]() {
    return this.entries();
  }
  find(e, t = {}) {
    for (let n of y($, this, Ri).call(this)) {
      let r = s(Q, this)[n];
      let i = y($, this, Ui).call(this, r) ? r.__staleWhileFetching : r;
      if (i !== undefined && e(i, s(hi, this)[n], this)) {
        return this.get(s(hi, this)[n], t);
      }
    }
  }
  forEach(e, t = this) {
    for (let n of y($, this, Ri).call(this)) {
      let r = s(Q, this)[n];
      let i = y($, this, Ui).call(this, r) ? r.__staleWhileFetching : r;
      if (i !== undefined) {
        e.call(t, i, s(hi, this)[n], this);
      }
    }
  }
  rforEach(e, t = this) {
    for (let n of y($, this, zi).call(this)) {
      let r = s(Q, this)[n];
      let i = y($, this, Ui).call(this, r) ? r.__staleWhileFetching : r;
      if (i !== undefined) {
        e.call(t, i, s(hi, this)[n], this);
      }
    }
  }
  purgeStale() {
    let e = false;
    for (let t of y($, this, zi).call(this, {
      allowStale: true
    })) {
      if (s(ji, this).call(this, t)) {
        this.delete(s(hi, this)[t]);
        e = true;
      }
    }
    return e;
  }
  dump() {
    let e = [];
    for (let t of y($, this, Ri).call(this, {
      allowStale: true
    })) {
      let n = s(hi, this)[t];
      let r = s(Q, this)[t];
      let i = y($, this, Ui).call(this, r) ? r.__staleWhileFetching : r;
      if (i === undefined || n === undefined) {
        continue;
      }
      let a = {
        value: i
      };
      if (s(wi, this) && s(Ci, this)) {
        a.ttl = s(wi, this)[t];
        let e = Jr.now() - s(Ci, this)[t];
        a.start = Math.floor(Date.now() - e);
      }
      if (s(Si, this)) {
        a.size = s(Si, this)[t];
      }
      e.unshift([n, a]);
    }
    return e;
  }
  load(e) {
    this.clear();
    for (let [t, n] of e) {
      if (n.start) {
        let e = Date.now() - n.start;
        n.start = Jr.now() - e;
      }
      this.set(t, n.value, n);
    }
  }
  set(e, t, n = {}) {
    if (t === undefined) {
      this.delete(e);
      return this;
    }
    let {
      ttl: r = this.ttl,
      start: i,
      noDisposeOnSet: a = this.noDisposeOnSet,
      sizeCalculation: o = this.sizeCalculation,
      status: c
    } = n;
    let {
      noUpdateTTL: l = this.noUpdateTTL
    } = n;
    let u = s(Pi, this).call(this, e, t, n.size || 0, o);
    if (this.maxEntrySize && u > this.maxEntrySize) {
      if (c) {
        c.set = `miss`;
        c.maxEntrySizeExceeded = true;
      }
      this.delete(e);
      return this;
    }
    let d = s(fi, this) === 0 ? undefined : s(mi, this).get(e);
    if (d === undefined) {
      var f;
      d = s(fi, this) === 0 ? s(yi, this) : s(bi, this).length === 0 ? s(fi, this) === s(si, this) ? y($, this, Vi).call(this, false) : s(fi, this) : s(bi, this).pop();
      s(hi, this)[d] = e;
      s(Q, this)[d] = t;
      s(mi, this).set(e, d);
      s(gi, this)[s(yi, this)] = d;
      s(_i, this)[d] = s(yi, this);
      b(yi, this, d);
      b(fi, this, (f = s(fi, this), f++, f));
      s(Ni, this).call(this, d, u, c);
      if (c) {
        c.set = `add`;
      }
      l = false;
    } else {
      y($, this, Gi).call(this, d);
      let n = s(Q, this)[d];
      if (t !== n) {
        if (s(Ei, this) && y($, this, Ui).call(this, n)) {
          n.__abortController.abort(Error(`replaced`));
        } else if (!a) {
          if (s(Ti, this)) {
            var p;
            if ((p = s(li, this)) != null) {
              p.call(this, n, e, `set`);
            }
          }
          if (s(Di, this)) {
            var m;
            if ((m = s(xi, this)) != null) {
              m.push([n, e, `set`]);
            }
          }
        }
        s(Mi, this).call(this, d);
        s(Ni, this).call(this, d, u, c);
        s(Q, this)[d] = t;
        if (c) {
          c.set = `replace`;
          let e = n && y($, this, Ui).call(this, n) ? n.__staleWhileFetching : n;
          if (e !== undefined) {
            c.oldValue = e;
          }
        }
      } else if (c) {
        c.set = `update`;
      }
    }
    if (r !== 0 && !s(wi, this)) {
      y($, this, Ii).call(this);
    }
    if (s(wi, this)) {
      if (!l) {
        s(Ai, this).call(this, d, r, i);
      }
      if (c) {
        s(ki, this).call(this, c, d);
      }
    }
    if (!a && s(Di, this) && s(xi, this)) {
      let e = s(xi, this);
      let t;
      while (t = e == null ? undefined : e.shift()) {
        var h;
        if ((h = s(ui, this)) != null) {
          h.call(this, ...t);
        }
      }
    }
    return this;
  }
  pop() {
    try {
      while (s(fi, this)) {
        let e = s(Q, this)[s(vi, this)];
        y($, this, Vi).call(this, true);
        if (y($, this, Ui).call(this, e)) {
          if (e.__staleWhileFetching) {
            return e.__staleWhileFetching;
          }
        } else if (e !== undefined) {
          return e;
        }
      }
    } finally {
      if (s(Di, this) && s(xi, this)) {
        let t = s(xi, this);
        let n;
        while (n = t == null ? undefined : t.shift()) {
          var e;
          if ((e = s(ui, this)) != null) {
            e.call(this, ...n);
          }
        }
      }
    }
  }
  has(e, t = {}) {
    let {
      updateAgeOnHas: n = this.updateAgeOnHas,
      status: r
    } = t;
    let i = s(mi, this).get(e);
    if (i !== undefined) {
      let e = s(Q, this)[i];
      if (y($, this, Ui).call(this, e) && e.__staleWhileFetching === undefined) {
        return false;
      }
      if (s(ji, this).call(this, i)) {
        if (r) {
          r.has = `stale`;
          s(ki, this).call(this, r, i);
        }
      } else {
        if (n) {
          s(Oi, this).call(this, i);
        }
        if (r) {
          r.has = `hit`;
          s(ki, this).call(this, r, i);
        }
        return true;
      }
    } else if (r) {
      r.has = `miss`;
    }
    return false;
  }
  peek(e, t = {}) {
    let {
      allowStale: n = this.allowStale
    } = t;
    let r = s(mi, this).get(e);
    if (r !== undefined && (n || !s(ji, this).call(this, r))) {
      let e = s(Q, this)[r];
      if (y($, this, Ui).call(this, e)) {
        return e.__staleWhileFetching;
      } else {
        return e;
      }
    }
  }
  async fetch(e, t = {}) {
    let {
      allowStale: n = this.allowStale,
      updateAgeOnGet: r = this.updateAgeOnGet,
      noDeleteOnStaleGet: i = this.noDeleteOnStaleGet,
      ttl: a = this.ttl,
      noDisposeOnSet: o = this.noDisposeOnSet,
      size: c = 0,
      sizeCalculation: l = this.sizeCalculation,
      noUpdateTTL: u = this.noUpdateTTL,
      noDeleteOnFetchRejection: d = this.noDeleteOnFetchRejection,
      allowStaleOnFetchRejection: f = this.allowStaleOnFetchRejection,
      ignoreFetchAbort: p = this.ignoreFetchAbort,
      allowStaleOnFetchAbort: m = this.allowStaleOnFetchAbort,
      context: h,
      forceRefresh: g = false,
      status: _,
      signal: v
    } = t;
    if (!s(Ei, this)) {
      if (_) {
        _.fetch = `get`;
      }
      return this.get(e, {
        allowStale: n,
        updateAgeOnGet: r,
        noDeleteOnStaleGet: i,
        status: _
      });
    }
    let b = {
      allowStale: n,
      updateAgeOnGet: r,
      noDeleteOnStaleGet: i,
      ttl: a,
      noDisposeOnSet: o,
      size: c,
      sizeCalculation: l,
      noUpdateTTL: u,
      noDeleteOnFetchRejection: d,
      allowStaleOnFetchRejection: f,
      allowStaleOnFetchAbort: m,
      ignoreFetchAbort: p,
      status: _,
      signal: v
    };
    let x = s(mi, this).get(e);
    if (x === undefined) {
      if (_) {
        _.fetch = `miss`;
      }
      let t = y($, this, Hi).call(this, e, x, b, h);
      return t.__returned = t;
    }
    {
      let t = s(Q, this)[x];
      if (y($, this, Ui).call(this, t)) {
        let e = n && t.__staleWhileFetching !== undefined;
        if (_) {
          _.fetch = `inflight`;
          if (e) {
            _.returnedStale = true;
          }
        }
        if (e) {
          return t.__staleWhileFetching;
        } else {
          return t.__returned = t;
        }
      }
      let i = s(ji, this).call(this, x);
      if (!g && !i) {
        if (_) {
          _.fetch = `hit`;
        }
        y($, this, Gi).call(this, x);
        if (r) {
          s(Oi, this).call(this, x);
        }
        if (_) {
          s(ki, this).call(this, _, x);
        }
        return t;
      }
      let a = y($, this, Hi).call(this, e, x, b, h);
      let o = a.__staleWhileFetching !== undefined && n;
      if (_) {
        _.fetch = i ? `stale` : `refresh`;
        if (o && i) {
          _.returnedStale = true;
        }
      }
      if (o) {
        return a.__staleWhileFetching;
      } else {
        return a.__returned = a;
      }
    }
  }
  get(e, t = {}) {
    let {
      allowStale: n = this.allowStale,
      updateAgeOnGet: r = this.updateAgeOnGet,
      noDeleteOnStaleGet: i = this.noDeleteOnStaleGet,
      status: a
    } = t;
    let o = s(mi, this).get(e);
    if (o !== undefined) {
      let t = s(Q, this)[o];
      let c = y($, this, Ui).call(this, t);
      if (a) {
        s(ki, this).call(this, a, o);
      }
      if (s(ji, this).call(this, o)) {
        if (a) {
          a.get = `stale`;
        }
        if (c) {
          if (a && n && t.__staleWhileFetching !== undefined) {
            a.returnedStale = true;
          }
          if (n) {
            return t.__staleWhileFetching;
          } else {
            return undefined;
          }
        } else {
          if (!i) {
            this.delete(e);
          }
          if (a && n) {
            a.returnedStale = true;
          }
          if (n) {
            return t;
          } else {
            return undefined;
          }
        }
      } else {
        if (a) {
          a.get = `hit`;
        }
        if (c) {
          return t.__staleWhileFetching;
        } else {
          y($, this, Gi).call(this, o);
          if (r) {
            s(Oi, this).call(this, o);
          }
          return t;
        }
      }
    }
    if (a) {
      a.get = `miss`;
    }
  }
  delete(e) {
    var t;
    let n = false;
    if (s(fi, this) !== 0) {
      let t = s(mi, this).get(e);
      if (t !== undefined) {
        n = true;
        if (s(fi, this) === 1) {
          this.clear();
        } else {
          var r;
          s(Mi, this).call(this, t);
          let n = s(Q, this)[t];
          if (y($, this, Ui).call(this, n)) {
            n.__abortController.abort(Error(`deleted`));
          } else if (s(Ti, this) || s(Di, this)) {
            if (s(Ti, this)) {
              var i;
              if ((i = s(li, this)) != null) {
                i.call(this, n, e, `delete`);
              }
            }
            if (s(Di, this)) {
              var a;
              if ((a = s(xi, this)) != null) {
                a.push([n, e, `delete`]);
              }
            }
          }
          s(mi, this).delete(e);
          s(hi, this)[t] = undefined;
          s(Q, this)[t] = undefined;
          if (t === s(yi, this)) {
            b(yi, this, s(_i, this)[t]);
          } else if (t === s(vi, this)) {
            b(vi, this, s(gi, this)[t]);
          } else {
            s(gi, this)[s(_i, this)[t]] = s(gi, this)[t];
            s(_i, this)[s(gi, this)[t]] = s(_i, this)[t];
          }
          b(fi, this, (r = s(fi, this), r--, r));
          s(bi, this).push(t);
        }
      }
    }
    if (s(Di, this) && (t = s(xi, this)) != null && t.length) {
      let e = s(xi, this);
      let t;
      while (t = e == null ? undefined : e.shift()) {
        var o;
        if ((o = s(ui, this)) != null) {
          o.call(this, ...t);
        }
      }
    }
    return n;
  }
  clear() {
    for (let n of y($, this, zi).call(this, {
      allowStale: true
    })) {
      let r = s(Q, this)[n];
      if (y($, this, Ui).call(this, r)) {
        r.__abortController.abort(Error(`deleted`));
      } else {
        let i = s(hi, this)[n];
        if (s(Ti, this)) {
          var e;
          if ((e = s(li, this)) != null) {
            e.call(this, r, i, `delete`);
          }
        }
        if (s(Di, this)) {
          var t;
          if ((t = s(xi, this)) != null) {
            t.push([r, i, `delete`]);
          }
        }
      }
    }
    s(mi, this).clear();
    s(Q, this).fill(undefined);
    s(hi, this).fill(undefined);
    if (s(wi, this) && s(Ci, this)) {
      s(wi, this).fill(0);
      s(Ci, this).fill(0);
    }
    if (s(Si, this)) {
      s(Si, this).fill(0);
    }
    b(vi, this, 0);
    b(yi, this, 0);
    s(bi, this).length = 0;
    b(pi, this, 0);
    b(fi, this, 0);
    if (s(Di, this) && s(xi, this)) {
      let e = s(xi, this);
      let t;
      while (t = e == null ? undefined : e.shift()) {
        var n;
        if ((n = s(ui, this)) != null) {
          n.call(this, ...t);
        }
      }
    }
  }
};
function Ii() {
  let e = new ii(s(si, this));
  let t = new ii(s(si, this));
  b(wi, this, e);
  b(Ci, this, t);
  b(Ai, this, (n, r, i = Jr.now()) => {
    t[n] = r === 0 ? 0 : i;
    e[n] = r;
    if (r !== 0 && this.ttlAutopurge) {
      let e = setTimeout(() => {
        if (s(ji, this).call(this, n)) {
          this.delete(s(hi, this)[n]);
        }
      }, r + 1);
      if (e.unref) {
        e.unref();
      }
    }
  });
  b(Oi, this, n => {
    t[n] = e[n] === 0 ? 0 : Jr.now();
  });
  b(ki, this, (i, a) => {
    if (e[a]) {
      let o = e[a];
      let s = t[a];
      i.ttl = o;
      i.start = s;
      i.now = n || r();
      i.remainingTTL = o - (i.now - s);
    }
  });
  let n = 0;
  let r = () => {
    let e = Jr.now();
    if (this.ttlResolution > 0) {
      n = e;
      let t = setTimeout(() => n = 0, this.ttlResolution);
      if (t.unref) {
        t.unref();
      }
    }
    return e;
  };
  this.getRemainingTTL = i => {
    let a = s(mi, this).get(i);
    if (a === undefined) {
      return 0;
    }
    let o = e[a];
    let c = t[a];
    if (o === 0 || c === 0) {
      return Infinity;
    } else {
      return o - ((n || r()) - c);
    }
  };
  b(ji, this, i => e[i] !== 0 && t[i] !== 0 && (n || r()) - t[i] > e[i]);
}
function Li() {
  let e = new ii(s(si, this));
  b(pi, this, 0);
  b(Si, this, e);
  b(Mi, this, t => {
    b(pi, this, s(pi, this) - e[t]);
    e[t] = 0;
  });
  b(Pi, this, (e, t, n, r) => {
    if (y($, this, Ui).call(this, t)) {
      return 0;
    }
    if (!ni(n)) {
      if (r) {
        if (typeof r != `function`) {
          throw TypeError(`sizeCalculation must be a function`);
        }
        n = r(t, e);
        if (!ni(n)) {
          throw TypeError(`sizeCalculation return invalid (expect positive integer)`);
        }
      } else {
        throw TypeError(`invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.`);
      }
    }
    return n;
  });
  b(Ni, this, (t, n, r) => {
    e[t] = n;
    if (s(ci, this)) {
      let n = s(ci, this) - e[t];
      while (s(pi, this) > n) {
        y($, this, Vi).call(this, true);
      }
    }
    b(pi, this, s(pi, this) + e[t]);
    if (r) {
      r.entrySize = n;
      r.totalCalculatedSize = s(pi, this);
    }
  });
}
function* Ri({
  allowStale: e = this.allowStale
} = {}) {
  if (s(fi, this)) {
    for (let t = s(yi, this); !!y($, this, Bi).call(this, t) && !((e || !s(ji, this).call(this, t)) && (yield t), t === s(vi, this));) {
      t = s(_i, this)[t];
    }
  }
}
function* zi({
  allowStale: e = this.allowStale
} = {}) {
  if (s(fi, this)) {
    for (let t = s(vi, this); !!y($, this, Bi).call(this, t) && !((e || !s(ji, this).call(this, t)) && (yield t), t === s(yi, this));) {
      t = s(gi, this)[t];
    }
  }
}
function Bi(e) {
  return e !== undefined && s(mi, this).get(s(hi, this)[e]) === e;
}
function Vi(e) {
  var t;
  let n = s(vi, this);
  let r = s(hi, this)[n];
  let i = s(Q, this)[n];
  if (s(Ei, this) && y($, this, Ui).call(this, i)) {
    i.__abortController.abort(Error(`evicted`));
  } else if (s(Ti, this) || s(Di, this)) {
    if (s(Ti, this)) {
      var a;
      if ((a = s(li, this)) != null) {
        a.call(this, i, r, `evict`);
      }
    }
    if (s(Di, this)) {
      var o;
      if ((o = s(xi, this)) != null) {
        o.push([i, r, `evict`]);
      }
    }
  }
  s(Mi, this).call(this, n);
  if (e) {
    s(hi, this)[n] = undefined;
    s(Q, this)[n] = undefined;
    s(bi, this).push(n);
  }
  if (s(fi, this) === 1) {
    b(vi, this, b(yi, this, 0));
    s(bi, this).length = 0;
  } else {
    b(vi, this, s(gi, this)[n]);
  }
  s(mi, this).delete(r);
  b(fi, this, (t = s(fi, this), t--, t));
  return n;
}
function Hi(e, t, n, r) {
  let i = t === undefined ? undefined : s(Q, this)[t];
  if (y($, this, Ui).call(this, i)) {
    return i;
  }
  let a = new Qr();
  let {
    signal: o
  } = n;
  if (o != null) {
    o.addEventListener(`abort`, () => a.abort(o.reason), {
      signal: a.signal
    });
  }
  let c = {
    signal: a.signal,
    options: n,
    context: r
  };
  let l = (r, i = false) => {
    let {
      aborted: o
    } = a.signal;
    let l = n.ignoreFetchAbort && r !== undefined;
    if (n.status) {
      if (o && !i) {
        n.status.fetchAborted = true;
        n.status.fetchError = a.signal.reason;
        if (l) {
          n.status.fetchAbortIgnored = true;
        }
      } else {
        n.status.fetchResolved = true;
      }
    }
    if (o && !l && !i) {
      return d(a.signal.reason);
    }
    let u = p;
    if (s(Q, this)[t] === p) {
      if (r === undefined) {
        if (u.__staleWhileFetching) {
          s(Q, this)[t] = u.__staleWhileFetching;
        } else {
          this.delete(e);
        }
      } else {
        if (n.status) {
          n.status.fetchUpdated = true;
        }
        this.set(e, r, c.options);
      }
    }
    return r;
  };
  let u = e => {
    if (n.status) {
      n.status.fetchRejected = true;
      n.status.fetchError = e;
    }
    return d(e);
  };
  let d = r => {
    let {
      aborted: i
    } = a.signal;
    let o = i && n.allowStaleOnFetchAbort;
    let c = o || n.allowStaleOnFetchRejection;
    let l = c || n.noDeleteOnFetchRejection;
    let u = p;
    if (s(Q, this)[t] === p) {
      if (!l || u.__staleWhileFetching === undefined) {
        this.delete(e);
      } else if (!o) {
        s(Q, this)[t] = u.__staleWhileFetching;
      }
    }
    if (c) {
      if (n.status && u.__staleWhileFetching !== undefined) {
        n.status.returnedStale = true;
      }
      return u.__staleWhileFetching;
    }
    if (u.__returned === u) {
      throw r;
    }
  };
  let f = (t, r) => {
    var o;
    let u = (o = s(di, this)) == null ? undefined : o.call(this, e, i, c);
    if (u && u instanceof Promise) {
      u.then(e => t(e), r);
    }
    a.signal.addEventListener(`abort`, () => {
      if (!n.ignoreFetchAbort || n.allowStaleOnFetchAbort) {
        t();
        if (n.allowStaleOnFetchAbort) {
          t = e => l(e, true);
        }
      }
    });
  };
  if (n.status) {
    n.status.fetchDispatched = true;
  }
  let p = new Promise(f).then(l, u);
  let m = Object.assign(p, {
    __abortController: a,
    __staleWhileFetching: i,
    __returned: undefined
  });
  if (t === undefined) {
    this.set(e, m, {
      ...c.options,
      status: undefined
    });
    t = s(mi, this).get(e);
  } else {
    s(Q, this)[t] = m;
  }
  return m;
}
function Ui(e) {
  if (!s(Ei, this)) {
    return false;
  }
  let t = e;
  return !!t && t instanceof Promise && t.hasOwnProperty(`__staleWhileFetching`) && t.__abortController instanceof Qr;
}
function Wi(e, t) {
  s(_i, this)[t] = e;
  s(gi, this)[e] = t;
}
function Gi(e) {
  if (e !== s(yi, this)) {
    if (e === s(vi, this)) {
      b(vi, this, s(gi, this)[e]);
    } else {
      y($, this, Wi).call(this, s(_i, this)[e], s(gi, this)[e]);
    }
    y($, this, Wi).call(this, s(yi, this), e);
    b(yi, this, e);
  }
}
var Ki = S(l((e, t) => {
  (function (n, r) {
    if (typeof e == `object` && t !== undefined) {
      t.exports = r();
    } else if (typeof define == `function` && define.amd) {
      define(r);
    } else {
      n = n || self;
      n.JSBI = r();
    }
  })(e, function () {
    var e = Math.imul;
    var t = Math.clz32;
    function n(e, t) {
      if (t == null || t > e.length) {
        t = e.length;
      }
      for (var n = 0, r = Array(t); n < t; n++) {
        r[n] = e[n];
      }
      return r;
    }
    function r(e) {
      if (Array.isArray(e)) {
        return e;
      }
    }
    function i(e) {
      if (e === undefined) {
        throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);
      }
      return e;
    }
    function a(e, t, n) {
      t = d(t);
      return _(e, m() ? Reflect.construct(t, n || [], d(e).constructor) : t.apply(e, n));
    }
    function o(e, t) {
      if (!(e instanceof t)) {
        throw TypeError(`Cannot call a class as a function`);
      }
    }
    function s(e, t, n) {
      if (m()) {
        return Reflect.construct.apply(null, arguments);
      }
      var r = [null];
      r.push.apply(r, t);
      var i = new (e.bind.apply(e, r))();
      if (n) {
        v(i, n.prototype);
      }
      return i;
    }
    function c(e, t) {
      var n;
      for (var r = 0; r < t.length; r++) {
        n = t[r];
        n.enumerable = n.enumerable || false;
        n.configurable = true;
        if (`value` in n) {
          n.writable = true;
        }
        Object.defineProperty(e, x(n.key), n);
      }
    }
    function l(e, t, n) {
      if (t) {
        c(e.prototype, t);
      }
      if (n) {
        c(e, n);
      }
      Object.defineProperty(e, "prototype", {
        writable: false
      });
      return e;
    }
    function u(e, t) {
      var n = typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
      if (!n) {
        if (Array.isArray(e) || (n = C(e)) || t && e && typeof e.length == `number`) {
          if (n) {
            e = n;
          }
          var r = 0;
          function i() {}
          return {
            s: i,
            n: function () {
              if (r >= e.length) {
                return {
                  done: true
                };
              } else {
                return {
                  done: false,
                  value: e[r++]
                };
              }
            },
            e: function (e) {
              throw e;
            },
            f: i
          };
        }
        throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
      }
      var a;
      var o = true;
      var s = false;
      return {
        s: function () {
          n = n.call(e);
        },
        n: function () {
          var e = n.next();
          o = e.done;
          return e;
        },
        e: function (e) {
          s = true;
          a = e;
        },
        f: function () {
          try {
            if (!o && n.return != null) {
              n.return();
            }
          } finally {
            if (s) {
              throw a;
            }
          }
        }
      };
    }
    function d(e) {
      d = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function (e) {
        return e.__proto__ || Object.getPrototypeOf(e);
      };
      return d(e);
    }
    function f(e, t) {
      if (typeof t != `function` && t !== null) {
        throw TypeError(`Super expression must either be null or a function`);
      }
      e.prototype = Object.create(t && t.prototype, {
        constructor: {
          value: e,
          writable: true,
          configurable: true
        }
      });
      Object.defineProperty(e, "prototype", {
        writable: false
      });
      if (t) {
        v(e, t);
      }
    }
    function p(e) {
      try {
        return Function.toString.call(e).indexOf(`[native code]`) !== -1;
      } catch {
        return typeof e == `function`;
      }
    }
    function m() {
      try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
      } catch {}
      return (m = function () {
        return !!e;
      })();
    }
    function h(e, t) {
      var n = e == null ? null : typeof Symbol < `u` && e[Symbol.iterator] || e[`@@iterator`];
      if (n != null) {
        var r;
        var i;
        var a;
        var o;
        var s = [];
        var c = true;
        var l = false;
        try {
          a = (n = n.call(e)).next;
          if (t === 0) {
            if (Object(n) !== n) {
              return;
            }
            c = false;
          } else {
            for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = true);
          }
        } catch (e) {
          l = true;
          i = e;
        } finally {
          try {
            if (!c && n.return != null && (o = n.return(), Object(o) !== o)) {
              return;
            }
          } finally {
            if (l) {
              throw i;
            }
          }
        }
        return s;
      }
    }
    function g() {
      throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
    }
    function _(e, t) {
      if (t && (typeof t == `object` || typeof t == `function`)) {
        return t;
      }
      if (t !== undefined) {
        throw TypeError(`Derived constructors may only return object or undefined`);
      }
      return i(e);
    }
    function v(e, t) {
      v = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
        e.__proto__ = t;
        return e;
      };
      return v(e, t);
    }
    function y(e, t) {
      return r(e) || h(e, t) || C(e, t) || g();
    }
    function b(e, t) {
      if (typeof e != `object` || !e) {
        return e;
      }
      var n = e[Symbol.toPrimitive];
      if (n !== undefined) {
        var r = n.call(e, t || `default`);
        if (typeof r != `object`) {
          return r;
        }
        throw TypeError(`@@toPrimitive must return a primitive value.`);
      }
      return (t === `string` ? String : Number)(e);
    }
    function x(e) {
      var t = b(e, `string`);
      if (typeof t == `symbol`) {
        return t;
      } else {
        return `${t}`;
      }
    }
    function S(e) {
      "@babel/helpers - typeof";

      S = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
        return typeof e;
      } : function (e) {
        if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
          return `symbol`;
        } else {
          return typeof e;
        }
      };
      return S(e);
    }
    function C(e, t) {
      if (e) {
        if (typeof e == `string`) {
          return n(e, t);
        }
        var r = {}.toString.call(e).slice(8, -1);
        if (r === `Object` && e.constructor) {
          r = e.constructor.name;
        }
        if (r === `Map` || r === `Set`) {
          return Array.from(e);
        } else if (r === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)) {
          return n(e, t);
        } else {
          return undefined;
        }
      }
    }
    function w(e) {
      var t = typeof Map == `function` ? new Map() : undefined;
      w = function (e) {
        function n() {
          return s(e, arguments, d(this).constructor);
        }
        if (e === null || !p(e)) {
          return e;
        }
        if (typeof e != `function`) {
          throw TypeError(`Super expression must either be null or a function`);
        }
        if (t !== undefined) {
          if (t.has(e)) {
            return t.get(e);
          }
          t.set(e, n);
        }
        n.prototype = Object.create(e.prototype, {
          constructor: {
            value: n,
            enumerable: false,
            writable: true,
            configurable: true
          }
        });
        return v(n, e);
      };
      return w(e);
    }
    var T = function (e) {
      var t = Math.abs;
      var n = Math.max;
      var r = Math.floor;
      function i(e, t) {
        var n;
        o(this, i);
        n = a(this, i, [e]);
        n.sign = t;
        Object.setPrototypeOf(n, i.prototype);
        if (e > i.__kMaxLength) {
          throw RangeError(`Maximum BigInt size exceeded`);
        }
        return n;
      }
      f(i, e);
      return l(i, [{
        key: `toDebugString`,
        value: function () {
          var e;
          var t = [`BigInt[`];
          var n = u(this);
          try {
            for (n.s(); !(e = n.n()).done;) {
              var r = e.value;
              t.push(`${r && (r >>> 0).toString(16)}, `);
            }
          } catch (e) {
            n.e(e);
          } finally {
            n.f();
          }
          t.push(`]`);
          return t.join(``);
        }
      }, {
        key: `toString`,
        value: function (e = 10) {
          if (e < 2 || e > 36) {
            throw RangeError(`toString() radix argument must be between 2 and 36`);
          }
          if (this.length === 0) {
            return `0`;
          } else if (e & e - 1) {
            return i.__toStringGeneric(this, e, false);
          } else {
            return i.__toStringBasePowerOfTwo(this, e);
          }
        }
      }, {
        key: `valueOf`,
        value: function () {
          throw Error("Convert JSBI instances to native numbers using `toNumber`.");
        }
      }, {
        key: `__copy`,
        value: function () {
          var e = new i(this.length, this.sign);
          for (var t = 0; t < this.length; t++) {
            e[t] = this[t];
          }
          return e;
        }
      }, {
        key: `__trim`,
        value: function () {
          var e = this.length;
          for (var t = this[e - 1]; t === 0;) {
            e--;
            t = this[e - 1];
            this.pop();
          }
          if (e === 0) {
            this.sign = false;
          }
          return this;
        }
      }, {
        key: `__initializeDigits`,
        value: function () {
          for (var e = 0; e < this.length; e++) {
            this[e] = 0;
          }
        }
      }, {
        key: `__clzmsd`,
        value: function () {
          return i.__clz30(this.__digit(this.length - 1));
        }
      }, {
        key: `__inplaceMultiplyAdd`,
        value: function (e, t, n) {
          if (n > this.length) {
            n = this.length;
          }
          var r = e & 32767;
          var a = e >>> 15;
          var o = 0;
          var s = t;
          for (var c = 0; c < n; c++) {
            var l = this.__digit(c);
            var u = l & 32767;
            var d = l >>> 15;
            var f = i.__imul(u, r);
            var p = i.__imul(u, a);
            var m = i.__imul(d, r);
            var h = i.__imul(d, a);
            var g = s + f + o;
            o = g >>> 30;
            g &= 1073741823;
            g += ((p & 32767) << 15) + ((m & 32767) << 15);
            o += g >>> 30;
            s = h + (p >>> 15) + (m >>> 15);
            this.__setDigit(c, g & 1073741823);
          }
          if (o !== 0 || s !== 0) {
            throw Error(`implementation bug`);
          }
        }
      }, {
        key: `__inplaceAdd`,
        value: function (e, t, n) {
          var r;
          var i = 0;
          for (var a = 0; a < n; a++) {
            r = this.__halfDigit(t + a) + e.__halfDigit(a) + i;
            i = r >>> 15;
            this.__setHalfDigit(t + a, r & 32767);
          }
          return i;
        }
      }, {
        key: `__inplaceSub`,
        value: function (e, t, n) {
          var r = n - 1 >>> 1;
          var i = 0;
          if (t & 1) {
            t >>= 1;
            var a = this.__digit(t);
            var o = a & 32767;
            for (var s = 0; s < r; s++) {
              var c = e.__digit(s);
              var l = (a >>> 15) - (c & 32767) - i;
              i = l >>> 15 & 1;
              this.__setDigit(t + s, (l & 32767) << 15 | o & 32767);
              a = this.__digit(t + s + 1);
              o = (a & 32767) - (c >>> 15) - i;
              i = o >>> 15 & 1;
            }
            var u = e.__digit(s);
            var d = (a >>> 15) - (u & 32767) - i;
            i = d >>> 15 & 1;
            this.__setDigit(t + s, (d & 32767) << 15 | o & 32767);
            var f = u >>> 15;
            if (t + s + 1 >= this.length) {
              throw RangeError(`out of bounds`);
            }
            if (!(n & 1)) {
              a = this.__digit(t + s + 1);
              o = (a & 32767) - f - i;
              i = o >>> 15 & 1;
              this.__setDigit(t + e.length, a & 1073709056 | o & 32767);
            }
          } else {
            t >>= 1;
            for (var p = 0; p < e.length - 1; p++) {
              var m = this.__digit(t + p);
              var h = e.__digit(p);
              var g = (m & 32767) - (h & 32767) - i;
              i = g >>> 15 & 1;
              var _ = (m >>> 15) - (h >>> 15) - i;
              i = _ >>> 15 & 1;
              this.__setDigit(t + p, (_ & 32767) << 15 | g & 32767);
            }
            var v = this.__digit(t + p);
            var y = e.__digit(p);
            var b = (v & 32767) - (y & 32767) - i;
            i = b >>> 15 & 1;
            var x = 0;
            if (!(n & 1)) {
              x = (v >>> 15) - (y >>> 15) - i;
              i = x >>> 15 & 1;
            }
            this.__setDigit(t + p, (x & 32767) << 15 | b & 32767);
          }
          return i;
        }
      }, {
        key: `__inplaceRightShift`,
        value: function (e) {
          if (e !== 0) {
            var t;
            var n = this.__digit(0) >>> e;
            for (var r = this.length - 1, i = 0; i < r; i++) {
              t = this.__digit(i + 1);
              this.__setDigit(i, t << 30 - e & 1073741823 | n);
              n = t >>> e;
            }
            this.__setDigit(r, n);
          }
        }
      }, {
        key: `__digit`,
        value: function (e) {
          return this[e];
        }
      }, {
        key: `__unsignedDigit`,
        value: function (e) {
          return this[e] >>> 0;
        }
      }, {
        key: `__setDigit`,
        value: function (e, t) {
          this[e] = t | 0;
        }
      }, {
        key: `__setDigitGrow`,
        value: function (e, t) {
          this[e] = t | 0;
        }
      }, {
        key: `__halfDigitLength`,
        value: function () {
          var e = this.length;
          if (this.__unsignedDigit(e - 1) <= 32767) {
            return e * 2 - 1;
          } else {
            return e * 2;
          }
        }
      }, {
        key: `__halfDigit`,
        value: function (e) {
          return this[e >>> 1] >>> (e & 1) * 15 & 32767;
        }
      }, {
        key: `__setHalfDigit`,
        value: function (e, t) {
          var n = e >>> 1;
          var r = this.__digit(n);
          var i = e & 1 ? r & 32767 | t << 15 : r & 1073709056 | t & 32767;
          this.__setDigit(n, i);
        }
      }], [{
        key: `BigInt`,
        value: function (e) {
          var t = Number.isFinite;
          if (typeof e == `number`) {
            if (e === 0) {
              return i.__zero();
            }
            if (i.__isOneDigitInt(e)) {
              if (e < 0) {
                return i.__oneDigit(-e, true);
              } else {
                return i.__oneDigit(e, false);
              }
            }
            if (!t(e) || r(e) !== e) {
              throw RangeError(`The number ${e} cannot be converted to BigInt because it is not an integer`);
            }
            return i.__fromDouble(e);
          }
          if (typeof e == `string`) {
            var n = i.__fromString(e);
            if (n === null) {
              throw SyntaxError(`Cannot convert ${e} to a BigInt`);
            }
            return n;
          }
          if (typeof e == `boolean`) {
            if (e === true) {
              return i.__oneDigit(1, false);
            } else {
              return i.__zero();
            }
          }
          if (S(e) === `object`) {
            if (e.constructor === i) {
              return e;
            }
            var a = i.__toPrimitive(e);
            return i.BigInt(a);
          }
          throw TypeError(`Cannot convert ${e} to a BigInt`);
        }
      }, {
        key: `toNumber`,
        value: function (e) {
          var t = e.length;
          if (t === 0) {
            return 0;
          }
          if (t === 1) {
            var n = e.__unsignedDigit(0);
            if (e.sign) {
              return -n;
            } else {
              return n;
            }
          }
          var r = e.__digit(t - 1);
          var a = i.__clz30(r);
          var o = t * 30 - a;
          if (o > 1024) {
            if (e.sign) {
              return -Infinity;
            } else {
              return Infinity;
            }
          }
          var s = o - 1;
          var c = r;
          var l = t - 1;
          var u = a + 3;
          var d = u === 32 ? 0 : c << u;
          d >>>= 12;
          var f = u - 12;
          var p = u >= 12 ? 0 : c << 20 + u;
          var m = 20 + u;
          for (f > 0 && l > 0 && (l--, c = e.__digit(l), d |= c >>> 30 - f, p = c << f + 2, m = f + 2); m > 0 && l > 0;) {
            l--;
            c = e.__digit(l);
            p |= m >= 30 ? c << m - 30 : c >>> 30 - m;
            m -= 30;
          }
          var h = i.__decideRounding(e, m, l, c);
          if ((h === 1 || h === 0 && (p & 1) == 1) && (p = p + 1 >>> 0, p === 0 && (d++, d >>> 20 && (d = 0, s++, s > 1023)))) {
            if (e.sign) {
              return -Infinity;
            } else {
              return Infinity;
            }
          }
          var g = e.sign ? -2147483648 : 0;
          s = s + 1023 << 20;
          i.__kBitConversionInts[i.__kBitConversionIntHigh] = g | s | d;
          i.__kBitConversionInts[i.__kBitConversionIntLow] = p;
          return i.__kBitConversionDouble[0];
        }
      }, {
        key: `unaryMinus`,
        value: function (e) {
          if (e.length === 0) {
            return e;
          }
          var t = e.__copy();
          t.sign = !e.sign;
          return t;
        }
      }, {
        key: `bitwiseNot`,
        value: function (e) {
          if (e.sign) {
            return i.__absoluteSubOne(e).__trim();
          } else {
            return i.__absoluteAddOne(e, true);
          }
        }
      }, {
        key: `exponentiate`,
        value: function (e, t) {
          if (t.sign) {
            throw RangeError(`Exponent must be positive`);
          }
          if (t.length === 0) {
            return i.__oneDigit(1, false);
          }
          if (e.length === 0) {
            return e;
          }
          if (e.length === 1 && e.__digit(0) === 1) {
            if (e.sign && !(t.__digit(0) & 1)) {
              return i.unaryMinus(e);
            } else {
              return e;
            }
          }
          if (t.length > 1) {
            throw RangeError(`BigInt too big`);
          }
          var n = t.__unsignedDigit(0);
          if (n === 1) {
            return e;
          }
          if (n >= i.__kMaxLengthBits) {
            throw RangeError(`BigInt too big`);
          }
          if (e.length === 1 && e.__digit(0) === 2) {
            var r = 1 + (n / 30 | 0);
            var a = new i(r, e.sign && !!(n & 1));
            a.__initializeDigits();
            var o = 1 << n % 30;
            a.__setDigit(r - 1, o);
            return a;
          }
          var s = null;
          var c = e;
          if (n & 1) {
            s = e;
          }
          n >>= 1;
          for (; n !== 0; n >>= 1) {
            c = i.multiply(c, c);
            if (n & 1) {
              s = s === null ? c : i.multiply(s, c);
            }
          }
          return s;
        }
      }, {
        key: `multiply`,
        value: function (e, t) {
          if (e.length === 0) {
            return e;
          }
          if (t.length === 0) {
            return t;
          }
          var n = e.length + t.length;
          if (e.__clzmsd() + t.__clzmsd() >= 30) {
            n--;
          }
          var r = new i(n, e.sign !== t.sign);
          r.__initializeDigits();
          for (var a = 0; a < e.length; a++) {
            i.__multiplyAccumulate(t, e.__digit(a), r, a);
          }
          return r.__trim();
        }
      }, {
        key: `divide`,
        value: function (e, t) {
          if (t.length === 0) {
            throw RangeError(`Division by zero`);
          }
          if (i.__absoluteCompare(e, t) < 0) {
            return i.__zero();
          }
          var n;
          var r = e.sign !== t.sign;
          var a = t.__unsignedDigit(0);
          if (t.length === 1 && a <= 32767) {
            if (a === 1) {
              if (r === e.sign) {
                return e;
              } else {
                return i.unaryMinus(e);
              }
            }
            n = i.__absoluteDivSmall(e, a, null);
          } else {
            n = i.__absoluteDivLarge(e, t, true, false);
          }
          n.sign = r;
          return n.__trim();
        }
      }, {
        key: `remainder`,
        value: function (e, t) {
          if (t.length === 0) {
            throw RangeError(`Division by zero`);
          }
          if (i.__absoluteCompare(e, t) < 0) {
            return e;
          }
          var n = t.__unsignedDigit(0);
          if (t.length === 1 && n <= 32767) {
            if (n === 1) {
              return i.__zero();
            }
            var r = i.__absoluteModSmall(e, n);
            if (r === 0) {
              return i.__zero();
            } else {
              return i.__oneDigit(r, e.sign);
            }
          }
          var a = i.__absoluteDivLarge(e, t, false, true);
          a.sign = e.sign;
          return a.__trim();
        }
      }, {
        key: `add`,
        value: function (e, t) {
          var n = e.sign;
          if (n === t.sign) {
            return i.__absoluteAdd(e, t, n);
          } else if (i.__absoluteCompare(e, t) >= 0) {
            return i.__absoluteSub(e, t, n);
          } else {
            return i.__absoluteSub(t, e, !n);
          }
        }
      }, {
        key: `subtract`,
        value: function (e, t) {
          var n = e.sign;
          if (n === t.sign) {
            if (i.__absoluteCompare(e, t) >= 0) {
              return i.__absoluteSub(e, t, n);
            } else {
              return i.__absoluteSub(t, e, !n);
            }
          } else {
            return i.__absoluteAdd(e, t, n);
          }
        }
      }, {
        key: `leftShift`,
        value: function (e, t) {
          if (t.length === 0 || e.length === 0) {
            return e;
          } else if (t.sign) {
            return i.__rightShiftByAbsolute(e, t);
          } else {
            return i.__leftShiftByAbsolute(e, t);
          }
        }
      }, {
        key: `signedRightShift`,
        value: function (e, t) {
          if (t.length === 0 || e.length === 0) {
            return e;
          } else if (t.sign) {
            return i.__leftShiftByAbsolute(e, t);
          } else {
            return i.__rightShiftByAbsolute(e, t);
          }
        }
      }, {
        key: `unsignedRightShift`,
        value: function () {
          throw TypeError(`BigInts have no unsigned right shift; use >> instead`);
        }
      }, {
        key: `lessThan`,
        value: function (e, t) {
          return i.__compareToBigInt(e, t) < 0;
        }
      }, {
        key: `lessThanOrEqual`,
        value: function (e, t) {
          return i.__compareToBigInt(e, t) <= 0;
        }
      }, {
        key: `greaterThan`,
        value: function (e, t) {
          return i.__compareToBigInt(e, t) > 0;
        }
      }, {
        key: `greaterThanOrEqual`,
        value: function (e, t) {
          return i.__compareToBigInt(e, t) >= 0;
        }
      }, {
        key: `equal`,
        value: function (e, t) {
          if (e.sign !== t.sign || e.length !== t.length) {
            return false;
          }
          for (var n = 0; n < e.length; n++) {
            if (e.__digit(n) !== t.__digit(n)) {
              return false;
            }
          }
          return true;
        }
      }, {
        key: `notEqual`,
        value: function (e, t) {
          return !i.equal(e, t);
        }
      }, {
        key: `bitwiseAnd`,
        value: function (e, t) {
          if (!e.sign && !t.sign) {
            return i.__absoluteAnd(e, t).__trim();
          }
          if (e.sign && t.sign) {
            var r = n(e.length, t.length) + 1;
            var a = i.__absoluteSubOne(e, r);
            var o = i.__absoluteSubOne(t);
            a = i.__absoluteOr(a, o, a);
            return i.__absoluteAddOne(a, true, a).__trim();
          }
          if (e.sign) {
            var s = [t, e];
            e = s[0];
            t = s[1];
          }
          return i.__absoluteAndNot(e, i.__absoluteSubOne(t)).__trim();
        }
      }, {
        key: `bitwiseXor`,
        value: function (e, t) {
          if (!e.sign && !t.sign) {
            return i.__absoluteXor(e, t).__trim();
          }
          if (e.sign && t.sign) {
            var r = n(e.length, t.length);
            var a = i.__absoluteSubOne(e, r);
            var o = i.__absoluteSubOne(t);
            return i.__absoluteXor(a, o, a).__trim();
          }
          var s = n(e.length, t.length) + 1;
          if (e.sign) {
            var c = [t, e];
            e = c[0];
            t = c[1];
          }
          var l = i.__absoluteSubOne(t, s);
          l = i.__absoluteXor(l, e, l);
          return i.__absoluteAddOne(l, true, l).__trim();
        }
      }, {
        key: `bitwiseOr`,
        value: function (e, t) {
          var r = n(e.length, t.length);
          if (!e.sign && !t.sign) {
            return i.__absoluteOr(e, t).__trim();
          }
          if (e.sign && t.sign) {
            var a = i.__absoluteSubOne(e, r);
            var o = i.__absoluteSubOne(t);
            a = i.__absoluteAnd(a, o, a);
            return i.__absoluteAddOne(a, true, a).__trim();
          }
          if (e.sign) {
            var s = [t, e];
            e = s[0];
            t = s[1];
          }
          var c = i.__absoluteSubOne(t, r);
          c = i.__absoluteAndNot(c, e, c);
          return i.__absoluteAddOne(c, true, c).__trim();
        }
      }, {
        key: `asIntN`,
        value: function (e, t) {
          if (t.length === 0) {
            return t;
          }
          e = r(e);
          if (e < 0) {
            throw RangeError(`Invalid value: not (convertible to) a safe integer`);
          }
          if (e === 0) {
            return i.__zero();
          }
          if (e >= i.__kMaxLengthBits) {
            return t;
          }
          var n = (e + 29) / 30 | 0;
          if (t.length < n) {
            return t;
          }
          var a = t.__unsignedDigit(n - 1);
          var o = 1 << (e - 1) % 30;
          if (t.length === n && a < o) {
            return t;
          }
          if ((a & o) !== o) {
            return i.__truncateToNBits(e, t);
          }
          if (!t.sign) {
            return i.__truncateAndSubFromPowerOfTwo(e, t, true);
          }
          if (!(a & o - 1)) {
            for (var s = n - 2; s >= 0; s--) {
              if (t.__digit(s) !== 0) {
                return i.__truncateAndSubFromPowerOfTwo(e, t, false);
              }
            }
            if (t.length === n && a === o) {
              return t;
            } else {
              return i.__truncateToNBits(e, t);
            }
          }
          return i.__truncateAndSubFromPowerOfTwo(e, t, false);
        }
      }, {
        key: `asUintN`,
        value: function (e, t) {
          if (t.length === 0) {
            return t;
          }
          e = r(e);
          if (e < 0) {
            throw RangeError(`Invalid value: not (convertible to) a safe integer`);
          }
          if (e === 0) {
            return i.__zero();
          }
          if (t.sign) {
            if (e > i.__kMaxLengthBits) {
              throw RangeError(`BigInt too big`);
            }
            return i.__truncateAndSubFromPowerOfTwo(e, t, false);
          }
          if (e >= i.__kMaxLengthBits) {
            return t;
          }
          var n = (e + 29) / 30 | 0;
          if (t.length < n) {
            return t;
          }
          var a = e % 30;
          if (t.length == n && (a === 0 || !(t.__digit(n - 1) >>> a))) {
            return t;
          } else {
            return i.__truncateToNBits(e, t);
          }
        }
      }, {
        key: `ADD`,
        value: function (e, t) {
          e = i.__toPrimitive(e);
          t = i.__toPrimitive(t);
          if (typeof e == `string`) {
            if (typeof t != `string`) {
              t = t.toString();
            }
            return e + t;
          }
          if (typeof t == `string`) {
            return e.toString() + t;
          }
          e = i.__toNumeric(e);
          t = i.__toNumeric(t);
          if (i.__isBigInt(e) && i.__isBigInt(t)) {
            return i.add(e, t);
          }
          if (typeof e == `number` && typeof t == `number`) {
            return e + t;
          }
          throw TypeError(`Cannot mix BigInt and other types, use explicit conversions`);
        }
      }, {
        key: `LT`,
        value: function (e, t) {
          return i.__compare(e, t, 0);
        }
      }, {
        key: `LE`,
        value: function (e, t) {
          return i.__compare(e, t, 1);
        }
      }, {
        key: `GT`,
        value: function (e, t) {
          return i.__compare(e, t, 2);
        }
      }, {
        key: `GE`,
        value: function (e, t) {
          return i.__compare(e, t, 3);
        }
      }, {
        key: `EQ`,
        value: function (e, t) {
          while (true) {
            if (i.__isBigInt(e)) {
              if (i.__isBigInt(t)) {
                return i.equal(e, t);
              } else {
                return i.EQ(t, e);
              }
            }
            if (typeof e == `number`) {
              if (i.__isBigInt(t)) {
                return i.__equalToNumber(t, e);
              }
              if (S(t) !== `object`) {
                return e == t;
              }
              t = i.__toPrimitive(t);
            } else if (typeof e == `string`) {
              if (i.__isBigInt(t)) {
                e = i.__fromString(e);
                return e !== null && i.equal(e, t);
              }
              if (S(t) !== `object`) {
                return e == t;
              }
              t = i.__toPrimitive(t);
            } else if (typeof e == `boolean`) {
              if (i.__isBigInt(t)) {
                return i.__equalToNumber(t, +e);
              }
              if (S(t) !== `object`) {
                return e == t;
              }
              t = i.__toPrimitive(t);
            } else if (S(e) === `symbol`) {
              if (i.__isBigInt(t)) {
                return false;
              }
              if (S(t) !== `object`) {
                return e == t;
              }
              t = i.__toPrimitive(t);
            } else if (S(e) === `object`) {
              if (S(t) === `object` && t.constructor !== i) {
                return e == t;
              }
              e = i.__toPrimitive(e);
            } else {
              return e == t;
            }
          }
        }
      }, {
        key: `NE`,
        value: function (e, t) {
          return !i.EQ(e, t);
        }
      }, {
        key: `DataViewGetBigInt64`,
        value: function (e, t, n = false) {
          return i.asIntN(64, i.DataViewGetBigUint64(e, t, n));
        }
      }, {
        key: `DataViewGetBigUint64`,
        value: function (e, t, n = false) {
          var r = y(n ? [4, 0] : [0, 4], 2);
          var a = r[0];
          var o = r[1];
          var s = e.getUint32(t + a, n);
          var c = e.getUint32(t + o, n);
          var l = new i(3, false);
          l.__setDigit(0, c & 1073741823);
          l.__setDigit(1, (s & 268435455) << 2 | c >>> 30);
          l.__setDigit(2, s >>> 28);
          return l.__trim();
        }
      }, {
        key: `DataViewSetBigInt64`,
        value: function (e, t, n, r = false) {
          i.DataViewSetBigUint64(e, t, n, r);
        }
      }, {
        key: `DataViewSetBigUint64`,
        value: function (e, t, n, r = false) {
          n = i.asUintN(64, n);
          var a = 0;
          var o = 0;
          if (n.length > 0 && (o = n.__digit(0), n.length > 1)) {
            var s = n.__digit(1);
            o |= s << 30;
            a = s >>> 2;
            if (n.length > 2) {
              a |= n.__digit(2) << 28;
            }
          }
          var c = y(r ? [4, 0] : [0, 4], 2);
          var l = c[0];
          var u = c[1];
          e.setUint32(t + l, a, r);
          e.setUint32(t + u, o, r);
        }
      }, {
        key: `__zero`,
        value: function () {
          return new i(0, false);
        }
      }, {
        key: `__oneDigit`,
        value: function (e, t) {
          var n = new i(1, t);
          n.__setDigit(0, e);
          return n;
        }
      }, {
        key: `__decideRounding`,
        value: function (e, t, n, r) {
          if (t > 0) {
            return -1;
          }
          var i;
          if (t < 0) {
            i = -t - 1;
          } else {
            if (n === 0) {
              return -1;
            }
            n--;
            r = e.__digit(n);
            i = 29;
          }
          var a = 1 << i;
          if ((r & a) == 0) {
            return -1;
          }
          --a;
          if ((r & a) != 0) {
            return 1;
          }
          while (n > 0) {
            n--;
            if (e.__digit(n) !== 0) {
              return 1;
            }
          }
          return 0;
        }
      }, {
        key: `__fromDouble`,
        value: function (e) {
          var t = e < 0;
          i.__kBitConversionDouble[0] = e;
          var n;
          var r = (i.__kBitConversionInts[i.__kBitConversionIntHigh] >>> 20 & 2047) - 1023;
          var a = (r / 30 | 0) + 1;
          var o = new i(a, t);
          var s = i.__kBitConversionInts[i.__kBitConversionIntHigh] & 1048575 | 1048576;
          var c = i.__kBitConversionInts[i.__kBitConversionIntLow];
          var l = 20;
          var u = r % 30;
          var d = 0;
          if (u < l) {
            var f = l - u;
            d = f + 32;
            n = s >>> f;
            s = s << 32 - f | c >>> f;
            c <<= 32 - f;
          } else if (u === l) {
            d = 32;
            n = s;
            s = c;
            c = 0;
          } else {
            var p = u - l;
            d = 32 - p;
            n = s << p | c >>> 32 - p;
            s = c << p;
            c = 0;
          }
          o.__setDigit(a - 1, n);
          for (var m = a - 2; m >= 0; m--) {
            if (d > 0) {
              d -= 30;
              n = s >>> 2;
              s = s << 30 | c >>> 2;
              c <<= 30;
            } else {
              n = 0;
            }
            o.__setDigit(m, n);
          }
          return o.__trim();
        }
      }, {
        key: `__isWhitespace`,
        value: function (e) {
          return e <= 13 && e >= 9 || (e <= 159 ? e == 32 : e <= 131071 ? e == 160 || e == 5760 : e <= 196607 ? (e &= 131071, e <= 10 || e == 40 || e == 41 || e == 47 || e == 95 || e == 4096) : e == 65279);
        }
      }, {
        key: `__fromString`,
        value: function (e, t = 0) {
          var n = 0;
          var r = e.length;
          var a = 0;
          if (a === r) {
            return i.__zero();
          }
          for (var o = e.charCodeAt(a); i.__isWhitespace(o);) {
            if (++a === r) {
              return i.__zero();
            }
            o = e.charCodeAt(a);
          }
          if (o === 43) {
            if (++a === r) {
              return null;
            }
            o = e.charCodeAt(a);
            n = 1;
          } else if (o === 45) {
            if (++a === r) {
              return null;
            }
            o = e.charCodeAt(a);
            n = -1;
          }
          if (t === 0) {
            t = 10;
            if (o === 48) {
              if (++a === r) {
                return i.__zero();
              }
              o = e.charCodeAt(a);
              if (o === 88 || o === 120) {
                t = 16;
                if (++a === r) {
                  return null;
                }
                o = e.charCodeAt(a);
              } else if (o === 79 || o === 111) {
                t = 8;
                if (++a === r) {
                  return null;
                }
                o = e.charCodeAt(a);
              } else if (o === 66 || o === 98) {
                t = 2;
                if (++a === r) {
                  return null;
                }
                o = e.charCodeAt(a);
              }
            }
          } else if (t === 16 && o === 48) {
            if (++a === r) {
              return i.__zero();
            }
            o = e.charCodeAt(a);
            if (o === 88 || o === 120) {
              if (++a === r) {
                return null;
              }
              o = e.charCodeAt(a);
            }
          }
          if (n !== 0 && t !== 10) {
            return null;
          }
          while (o === 48) {
            if (++a === r) {
              return i.__zero();
            }
            o = e.charCodeAt(a);
          }
          var s = r - a;
          var c = i.__kMaxBitsPerChar[t];
          var l = i.__kBitsPerCharTableMultiplier - 1;
          if (s > 1073741824 / c) {
            return null;
          }
          var u = new i(((c * s + l >>> i.__kBitsPerCharTableShift) + 29) / 30 | 0, false);
          var d = t < 10 ? t : 10;
          var f = t > 10 ? t - 10 : 0;
          if (t & t - 1) {
            u.__initializeDigits();
            var p = false;
            var m = 0;
            do {
              var h;
              var g = 0;
              var _ = 1;
              while (true) {
                h = undefined;
                if (o - 48 >>> 0 < d) {
                  h = o - 48;
                } else if ((o | 32) - 97 >>> 0 < f) {
                  h = (o | 32) - 87;
                } else {
                  p = true;
                  break;
                }
                var v = _ * t;
                if (v > 1073741823) {
                  break;
                }
                _ = v;
                g = g * t + h;
                m++;
                if (++a === r) {
                  p = true;
                  break;
                }
                o = e.charCodeAt(a);
              }
              l = i.__kBitsPerCharTableMultiplier * 30 - 1;
              var y = (c * m + l >>> i.__kBitsPerCharTableShift) / 30 | 0;
              u.__inplaceMultiplyAdd(_, g, y);
            } while (!p);
          } else {
            c >>= i.__kBitsPerCharTableShift;
            var b = [];
            var x = [];
            var S = false;
            do {
              var C;
              var w = 0;
              var T = 0;
              while (true) {
                C = undefined;
                if (o - 48 >>> 0 < d) {
                  C = o - 48;
                } else if ((o | 32) - 97 >>> 0 < f) {
                  C = (o | 32) - 87;
                } else {
                  S = true;
                  break;
                }
                T += c;
                w = w << c | C;
                if (++a === r) {
                  S = true;
                  break;
                }
                o = e.charCodeAt(a);
                if (T + c > 30) {
                  break;
                }
              }
              b.push(w);
              x.push(T);
            } while (!S);
            i.__fillFromParts(u, b, x);
          }
          if (a !== r) {
            if (!i.__isWhitespace(o)) {
              return null;
            }
            for (a++; a < r; a++) {
              o = e.charCodeAt(a);
              if (!i.__isWhitespace(o)) {
                return null;
              }
            }
          }
          u.sign = n === -1;
          return u.__trim();
        }
      }, {
        key: `__fillFromParts`,
        value: function (e, t, n) {
          var r = 0;
          var i = 0;
          var a = 0;
          for (var o = t.length - 1; o >= 0; o--) {
            var s = t[o];
            var c = n[o];
            i |= s << a;
            a += c;
            if (a === 30) {
              e.__setDigit(r++, i);
              a = 0;
              i = 0;
            } else if (a > 30) {
              e.__setDigit(r++, i & 1073741823);
              a -= 30;
              i = s >>> c - a;
            }
          }
          if (i !== 0) {
            if (r >= e.length) {
              throw Error(`implementation bug`);
            }
            e.__setDigit(r++, i);
          }
          for (; r < e.length; r++) {
            e.__setDigit(r, 0);
          }
        }
      }, {
        key: `__toStringBasePowerOfTwo`,
        value: function (e, t) {
          var n = e.length;
          var r = t - 1;
          r = (r >>> 1 & 85) + (r & 85);
          r = (r >>> 2 & 51) + (r & 51);
          r = (r >>> 4 & 15) + (r & 15);
          var a = r;
          var o = t - 1;
          var s = e.__digit(n - 1);
          var c = i.__clz30(s);
          var l = (n * 30 - c + a - 1) / a | 0;
          if (e.sign) {
            l++;
          }
          if (l > 268435456) {
            throw Error(`string too long`);
          }
          var u = Array(l);
          var d = l - 1;
          var f = 0;
          var p = 0;
          for (var m = 0; m < n - 1; m++) {
            var h = e.__digit(m);
            var g = (f | h << p) & o;
            u[d--] = i.__kConversionChars[g];
            var _ = a - p;
            f = h >>> _;
            p = 30 - _;
            while (p >= a) {
              u[d--] = i.__kConversionChars[f & o];
              f >>>= a;
              p -= a;
            }
          }
          var v = (f | s << p) & o;
          u[d--] = i.__kConversionChars[v];
          f = s >>> a - p;
          while (f !== 0) {
            u[d--] = i.__kConversionChars[f & o];
            f >>>= a;
          }
          if (e.sign) {
            u[d--] = `-`;
          }
          if (d !== -1) {
            throw Error(`implementation bug`);
          }
          return u.join(``);
        }
      }, {
        key: `__toStringGeneric`,
        value: function (e, t, n) {
          var r = e.length;
          if (r === 0) {
            return ``;
          }
          if (r === 1) {
            var a = e.__unsignedDigit(0).toString(t);
            if (n === false && e.sign) {
              a = `-${a}`;
            }
            return a;
          }
          var o = r * 30 - i.__clz30(e.__digit(r - 1));
          var s = i.__kMaxBitsPerChar[t] - 1;
          var c = o * i.__kBitsPerCharTableMultiplier;
          c += s - 1;
          c = c / s | 0;
          var l;
          var u;
          var d = c + 1 >> 1;
          var f = i.exponentiate(i.__oneDigit(t, false), i.__oneDigit(d, false));
          var p = f.__unsignedDigit(0);
          if (f.length === 1 && p <= 32767) {
            l = new i(e.length, false);
            l.__initializeDigits();
            var m;
            var h = 0;
            for (var g = e.length * 2 - 1; g >= 0; g--) {
              m = h << 15 | e.__halfDigit(g);
              l.__setHalfDigit(g, m / p | 0);
              h = m % p | 0;
            }
            u = h.toString(t);
          } else {
            var _ = i.__absoluteDivLarge(e, f, true, true);
            l = _.quotient;
            var v = _.remainder.__trim();
            u = i.__toStringGeneric(v, t, true);
          }
          l.__trim();
          var y = i.__toStringGeneric(l, t, true);
          for (; u.length < d;) {
            u = `0${u}`;
          }
          if (n === false && e.sign) {
            y = `-${y}`;
          }
          return y + u;
        }
      }, {
        key: `__unequalSign`,
        value: function (e) {
          if (e) {
            return -1;
          } else {
            return 1;
          }
        }
      }, {
        key: `__absoluteGreater`,
        value: function (e) {
          if (e) {
            return -1;
          } else {
            return 1;
          }
        }
      }, {
        key: `__absoluteLess`,
        value: function (e) {
          if (e) {
            return 1;
          } else {
            return -1;
          }
        }
      }, {
        key: `__compareToBigInt`,
        value: function (e, t) {
          var n = e.sign;
          if (n !== t.sign) {
            return i.__unequalSign(n);
          }
          var r = i.__absoluteCompare(e, t);
          if (r > 0) {
            return i.__absoluteGreater(n);
          } else if (r < 0) {
            return i.__absoluteLess(n);
          } else {
            return 0;
          }
        }
      }, {
        key: `__compareToNumber`,
        value: function (e, n) {
          if (i.__isOneDigitInt(n)) {
            var r = e.sign;
            var a = n < 0;
            if (r !== a) {
              return i.__unequalSign(r);
            }
            if (e.length === 0) {
              if (a) {
                throw Error(`implementation bug`);
              }
              if (n === 0) {
                return 0;
              } else {
                return -1;
              }
            }
            if (e.length > 1) {
              return i.__absoluteGreater(r);
            }
            var o = t(n);
            var s = e.__unsignedDigit(0);
            if (s > o) {
              return i.__absoluteGreater(r);
            } else if (s < o) {
              return i.__absoluteLess(r);
            } else {
              return 0;
            }
          }
          return i.__compareToDouble(e, n);
        }
      }, {
        key: `__compareToDouble`,
        value: function (e, t) {
          if (t !== t) {
            return t;
          }
          if (t === Infinity) {
            return -1;
          }
          if (t === -Infinity) {
            return 1;
          }
          var n = e.sign;
          if (n !== t < 0) {
            return i.__unequalSign(n);
          }
          if (t === 0) {
            throw Error(`implementation bug: should be handled elsewhere`);
          }
          if (e.length === 0) {
            return -1;
          }
          i.__kBitConversionDouble[0] = t;
          var r = i.__kBitConversionInts[i.__kBitConversionIntHigh] >>> 20 & 2047;
          if (r == 2047) {
            throw Error(`implementation bug: handled elsewhere`);
          }
          var a = r - 1023;
          if (a < 0) {
            return i.__absoluteGreater(n);
          }
          var o = e.length;
          var s = e.__digit(o - 1);
          var c = i.__clz30(s);
          var l = o * 30 - c;
          var u = a + 1;
          if (l < u) {
            return i.__absoluteLess(n);
          }
          if (l > u) {
            return i.__absoluteGreater(n);
          }
          var d = i.__kBitConversionInts[i.__kBitConversionIntHigh] & 1048575 | 1048576;
          var f = i.__kBitConversionInts[i.__kBitConversionIntLow];
          var p = 20;
          var m = 29 - c;
          if (m !== ((l - 1) % 30 | 0)) {
            throw Error(`implementation bug`);
          }
          var h;
          var g = 0;
          if (m < p) {
            var _ = p - m;
            g = _ + 32;
            h = d >>> _;
            d = d << 32 - _ | f >>> _;
            f <<= 32 - _;
          } else if (m === p) {
            g = 32;
            h = d;
            d = f;
            f = 0;
          } else {
            var v = m - p;
            g = 32 - v;
            h = d << v | f >>> 32 - v;
            d = f << v;
            f = 0;
          }
          s >>>= 0;
          h >>>= 0;
          if (s > h) {
            return i.__absoluteGreater(n);
          }
          if (s < h) {
            return i.__absoluteLess(n);
          }
          for (var y = o - 2; y >= 0; y--) {
            if (g > 0) {
              g -= 30;
              h = d >>> 2;
              d = d << 30 | f >>> 2;
              f <<= 30;
            } else {
              h = 0;
            }
            var b = e.__unsignedDigit(y);
            if (b > h) {
              return i.__absoluteGreater(n);
            }
            if (b < h) {
              return i.__absoluteLess(n);
            }
          }
          if (d !== 0 || f !== 0) {
            if (g === 0) {
              throw Error(`implementation bug`);
            }
            return i.__absoluteLess(n);
          }
          return 0;
        }
      }, {
        key: `__equalToNumber`,
        value: function (e, n) {
          if (i.__isOneDigitInt(n)) {
            if (n === 0) {
              return e.length === 0;
            } else {
              return e.length === 1 && e.sign === n < 0 && e.__unsignedDigit(0) === t(n);
            }
          } else {
            return i.__compareToDouble(e, n) === 0;
          }
        }
      }, {
        key: `__comparisonResultToBool`,
        value: function (e, t) {
          if (t === 0) {
            return e < 0;
          } else if (t === 1) {
            return e <= 0;
          } else if (t === 2) {
            return e > 0;
          } else if (t === 3) {
            return e >= 0;
          } else {
            return undefined;
          }
        }
      }, {
        key: `__compare`,
        value: function (e, t, n) {
          e = i.__toPrimitive(e);
          t = i.__toPrimitive(t);
          if (typeof e == `string` && typeof t == `string`) {
            switch (n) {
              case 0:
                return e < t;
              case 1:
                return e <= t;
              case 2:
                return e > t;
              case 3:
                return e >= t;
            }
          }
          if (i.__isBigInt(e) && typeof t == `string`) {
            t = i.__fromString(t);
            return t !== null && i.__comparisonResultToBool(i.__compareToBigInt(e, t), n);
          }
          if (typeof e == `string` && i.__isBigInt(t)) {
            e = i.__fromString(e);
            return e !== null && i.__comparisonResultToBool(i.__compareToBigInt(e, t), n);
          }
          e = i.__toNumeric(e);
          t = i.__toNumeric(t);
          if (i.__isBigInt(e)) {
            if (i.__isBigInt(t)) {
              return i.__comparisonResultToBool(i.__compareToBigInt(e, t), n);
            }
            if (typeof t != `number`) {
              throw Error(`implementation bug`);
            }
            return i.__comparisonResultToBool(i.__compareToNumber(e, t), n);
          }
          if (typeof e != `number`) {
            throw Error(`implementation bug`);
          }
          if (i.__isBigInt(t)) {
            return i.__comparisonResultToBool(i.__compareToNumber(t, e), n ^ 2);
          }
          if (typeof t != `number`) {
            throw Error(`implementation bug`);
          }
          if (n === 0) {
            return e < t;
          } else if (n === 1) {
            return e <= t;
          } else if (n === 2) {
            return e > t;
          } else if (n === 3) {
            return e >= t;
          } else {
            return undefined;
          }
        }
      }, {
        key: `__absoluteAdd`,
        value: function (e, t, n) {
          if (e.length < t.length) {
            return i.__absoluteAdd(t, e, n);
          }
          if (e.length === 0) {
            return e;
          }
          if (t.length === 0) {
            if (e.sign === n) {
              return e;
            } else {
              return i.unaryMinus(e);
            }
          }
          var r = e.length;
          if (e.__clzmsd() === 0 || t.length === e.length && t.__clzmsd() === 0) {
            r++;
          }
          var a;
          var o = new i(r, n);
          var s = 0;
          for (var c = 0; c < t.length; c++) {
            a = e.__digit(c) + t.__digit(c) + s;
            s = a >>> 30;
            o.__setDigit(c, a & 1073741823);
          }
          for (; c < e.length; c++) {
            var l = e.__digit(c) + s;
            s = l >>> 30;
            o.__setDigit(c, l & 1073741823);
          }
          if (c < o.length) {
            o.__setDigit(c, s);
          }
          return o.__trim();
        }
      }, {
        key: `__absoluteSub`,
        value: function (e, t, n) {
          if (e.length === 0) {
            return e;
          }
          if (t.length === 0) {
            if (e.sign === n) {
              return e;
            } else {
              return i.unaryMinus(e);
            }
          }
          var r;
          var a = new i(e.length, n);
          var o = 0;
          for (var s = 0; s < t.length; s++) {
            r = e.__digit(s) - t.__digit(s) - o;
            o = r >>> 30 & 1;
            a.__setDigit(s, r & 1073741823);
          }
          for (; s < e.length; s++) {
            var c = e.__digit(s) - o;
            o = c >>> 30 & 1;
            a.__setDigit(s, c & 1073741823);
          }
          return a.__trim();
        }
      }, {
        key: `__absoluteAddOne`,
        value: function (e, t, n = null) {
          var r = e.length;
          if (n === null) {
            n = new i(r, t);
          } else {
            n.sign = t;
          }
          var a;
          var o = 1;
          for (var s = 0; s < r; s++) {
            a = e.__digit(s) + o;
            o = a >>> 30;
            n.__setDigit(s, a & 1073741823);
          }
          if (o !== 0) {
            n.__setDigitGrow(r, 1);
          }
          return n;
        }
      }, {
        key: `__absoluteSubOne`,
        value: function (e, t) {
          var n = e.length;
          t = t || n;
          var r;
          var a = new i(t, false);
          var o = 1;
          for (var s = 0; s < n; s++) {
            r = e.__digit(s) - o;
            o = r >>> 30 & 1;
            a.__setDigit(s, r & 1073741823);
          }
          if (o !== 0) {
            throw Error(`implementation bug`);
          }
          for (var c = n; c < t; c++) {
            a.__setDigit(c, 0);
          }
          return a;
        }
      }, {
        key: `__absoluteAnd`,
        value: function (e, t, n = null) {
          var r = e.length;
          var a = t.length;
          var o = a;
          if (r < a) {
            o = r;
            var s = e;
            var c = r;
            e = t;
            r = a;
            t = s;
            a = c;
          }
          var l = o;
          if (n === null) {
            n = new i(l, false);
          } else {
            l = n.length;
          }
          for (var u = 0; u < o; u++) {
            n.__setDigit(u, e.__digit(u) & t.__digit(u));
          }
          for (; u < l; u++) {
            n.__setDigit(u, 0);
          }
          return n;
        }
      }, {
        key: `__absoluteAndNot`,
        value: function (e, t, n = null) {
          var r = e.length;
          var a = t.length;
          var o = a;
          if (r < a) {
            o = r;
          }
          var s = r;
          if (n === null) {
            n = new i(s, false);
          } else {
            s = n.length;
          }
          for (var c = 0; c < o; c++) {
            n.__setDigit(c, e.__digit(c) & ~t.__digit(c));
          }
          for (; c < r; c++) {
            n.__setDigit(c, e.__digit(c));
          }
          for (; c < s; c++) {
            n.__setDigit(c, 0);
          }
          return n;
        }
      }, {
        key: `__absoluteOr`,
        value: function (e, t, n = null) {
          var r = e.length;
          var a = t.length;
          var o = a;
          if (r < a) {
            o = r;
            var s = e;
            var c = r;
            e = t;
            r = a;
            t = s;
            a = c;
          }
          var l = r;
          if (n === null) {
            n = new i(l, false);
          } else {
            l = n.length;
          }
          for (var u = 0; u < o; u++) {
            n.__setDigit(u, e.__digit(u) | t.__digit(u));
          }
          for (; u < r; u++) {
            n.__setDigit(u, e.__digit(u));
          }
          for (; u < l; u++) {
            n.__setDigit(u, 0);
          }
          return n;
        }
      }, {
        key: `__absoluteXor`,
        value: function (e, t, n = null) {
          var r = e.length;
          var a = t.length;
          var o = a;
          if (r < a) {
            o = r;
            var s = e;
            var c = r;
            e = t;
            r = a;
            t = s;
            a = c;
          }
          var l = r;
          if (n === null) {
            n = new i(l, false);
          } else {
            l = n.length;
          }
          for (var u = 0; u < o; u++) {
            n.__setDigit(u, e.__digit(u) ^ t.__digit(u));
          }
          for (; u < r; u++) {
            n.__setDigit(u, e.__digit(u));
          }
          for (; u < l; u++) {
            n.__setDigit(u, 0);
          }
          return n;
        }
      }, {
        key: `__absoluteCompare`,
        value: function (e, t) {
          var n = e.length - t.length;
          if (n != 0) {
            return n;
          }
          for (var r = e.length - 1; r >= 0 && e.__digit(r) === t.__digit(r);) {
            r--;
          }
          if (r < 0) {
            return 0;
          } else if (e.__unsignedDigit(r) > t.__unsignedDigit(r)) {
            return 1;
          } else {
            return -1;
          }
        }
      }, {
        key: `__multiplyAccumulate`,
        value: function (e, t, n, r) {
          if (t !== 0) {
            var a = t & 32767;
            var o = t >>> 15;
            var s = 0;
            var c = 0;
            for (var l = 0; l < e.length; l++, r++) {
              var u = n.__digit(r);
              var d = e.__digit(l);
              var f = d & 32767;
              var p = d >>> 15;
              var m = i.__imul(f, a);
              var h = i.__imul(f, o);
              var g = i.__imul(p, a);
              var _ = i.__imul(p, o);
              u += c + m + s;
              s = u >>> 30;
              u &= 1073741823;
              u += ((h & 32767) << 15) + ((g & 32767) << 15);
              s += u >>> 30;
              c = _ + (h >>> 15) + (g >>> 15);
              n.__setDigit(r, u & 1073741823);
            }
            for (; s !== 0 || c !== 0; r++) {
              var v = n.__digit(r);
              v += s + c;
              c = 0;
              s = v >>> 30;
              n.__setDigit(r, v & 1073741823);
            }
          }
        }
      }, {
        key: `__internalMultiplyAdd`,
        value: function (e, t, n, r, a) {
          var o = n;
          var s = 0;
          for (var c = 0; c < r; c++) {
            var l = e.__digit(c);
            var u = i.__imul(l & 32767, t);
            var d = i.__imul(l >>> 15, t);
            var f = u + ((d & 32767) << 15) + s + o;
            o = f >>> 30;
            s = d >>> 15;
            a.__setDigit(c, f & 1073741823);
          }
          if (a.length > r) {
            for (a.__setDigit(r++, o + s); r < a.length;) {
              a.__setDigit(r++, 0);
            }
          } else if (o + s !== 0) {
            throw Error(`implementation bug`);
          }
        }
      }, {
        key: `__absoluteDivSmall`,
        value: function (e, t, n = null) {
          if (n === null) {
            n = new i(e.length, false);
          }
          var r = 0;
          for (var a = e.length * 2 - 1; a >= 0; a -= 2) {
            var o = (r << 15 | e.__halfDigit(a)) >>> 0;
            var s = o / t | 0;
            r = o % t | 0;
            o = (r << 15 | e.__halfDigit(a - 1)) >>> 0;
            var c = o / t | 0;
            r = o % t | 0;
            n.__setDigit(a >>> 1, s << 15 | c);
          }
          return n;
        }
      }, {
        key: `__absoluteModSmall`,
        value: function (e, t) {
          var n;
          var r = 0;
          for (var i = e.length * 2 - 1; i >= 0; i--) {
            n = (r << 15 | e.__halfDigit(i)) >>> 0;
            r = n % t | 0;
          }
          return r;
        }
      }, {
        key: `__absoluteDivLarge`,
        value: function (e, t, n, r) {
          var a = t.__halfDigitLength();
          var o = t.length;
          var s = e.__halfDigitLength() - a;
          var c = null;
          if (n) {
            c = new i(s + 2 >>> 1, false);
            c.__initializeDigits();
          }
          var l = new i(a + 2 >>> 1, false);
          l.__initializeDigits();
          var u = i.__clz15(t.__halfDigit(a - 1));
          if (u > 0) {
            t = i.__specialLeftShift(t, u, 0);
          }
          var d = i.__specialLeftShift(e, u, 1);
          var f = t.__halfDigit(a - 1);
          var p = 0;
          for (var m = s; m >= 0; m--) {
            var h = 32767;
            var g = d.__halfDigit(m + a);
            if (g !== f) {
              var _ = (g << 15 | d.__halfDigit(m + a - 1)) >>> 0;
              h = _ / f | 0;
              for (var v = _ % f | 0, y = t.__halfDigit(a - 2), b = d.__halfDigit(m + a - 2); i.__imul(h, y) >>> 0 > (v << 16 | b) >>> 0 && (h--, v += f, !(v > 32767)););
            }
            i.__internalMultiplyAdd(t, h, 0, o, l);
            var x = d.__inplaceSub(l, m, a + 1);
            if (x !== 0) {
              x = d.__inplaceAdd(t, m, a);
              d.__setHalfDigit(m + a, d.__halfDigit(m + a) + x & 32767);
              h--;
            }
            if (n) {
              if (m & 1) {
                p = h << 15;
              } else {
                c.__setDigit(m >>> 1, p | h);
              }
            }
          }
          if (r) {
            d.__inplaceRightShift(u);
            if (n) {
              return {
                quotient: c,
                remainder: d
              };
            } else {
              return d;
            }
          }
          if (n) {
            return c;
          }
          throw Error(`unreachable`);
        }
      }, {
        key: `__clz15`,
        value: function (e) {
          return i.__clz30(e) - 15;
        }
      }, {
        key: `__specialLeftShift`,
        value: function (e, t, n) {
          var r = e.length;
          var a = new i(r + n, false);
          if (t === 0) {
            for (var o = 0; o < r; o++) {
              a.__setDigit(o, e.__digit(o));
            }
            if (n > 0) {
              a.__setDigit(r, 0);
            }
            return a;
          }
          var s;
          var c = 0;
          for (var l = 0; l < r; l++) {
            s = e.__digit(l);
            a.__setDigit(l, s << t & 1073741823 | c);
            c = s >>> 30 - t;
          }
          if (n > 0) {
            a.__setDigit(r, c);
          }
          return a;
        }
      }, {
        key: `__leftShiftByAbsolute`,
        value: function (e, t) {
          var n = i.__toShiftAmount(t);
          if (n < 0) {
            throw RangeError(`BigInt too big`);
          }
          var r = n / 30 | 0;
          var a = n % 30;
          var o = e.length;
          var s = a !== 0 && !!(e.__digit(o - 1) >>> 30 - a);
          var c = o + r + +!!s;
          var l = new i(c, e.sign);
          if (a === 0) {
            for (var u = 0; u < r; u++) {
              l.__setDigit(u, 0);
            }
            for (; u < c; u++) {
              l.__setDigit(u, e.__digit(u - r));
            }
          } else {
            var d = 0;
            for (var f = 0; f < r; f++) {
              l.__setDigit(f, 0);
            }
            var p;
            for (var m = 0; m < o; m++) {
              p = e.__digit(m);
              l.__setDigit(m + r, p << a & 1073741823 | d);
              d = p >>> 30 - a;
            }
            if (s) {
              l.__setDigit(o + r, d);
            } else if (d !== 0) {
              throw Error(`implementation bug`);
            }
          }
          return l.__trim();
        }
      }, {
        key: `__rightShiftByAbsolute`,
        value: function (e, t) {
          var n = e.length;
          var r = e.sign;
          var a = i.__toShiftAmount(t);
          if (a < 0) {
            return i.__rightShiftByMaximum(r);
          }
          var o = a / 30 | 0;
          var s = a % 30;
          var c = n - o;
          if (c <= 0) {
            return i.__rightShiftByMaximum(r);
          }
          var l = false;
          if (r) {
            var u = (1 << s) - 1;
            if ((e.__digit(o) & u) != 0) {
              l = true;
            } else {
              for (var d = 0; d < o; d++) {
                if (e.__digit(d) !== 0) {
                  l = true;
                  break;
                }
              }
            }
          }
          if (l && s === 0 && ~e.__digit(n - 1) == 0) {
            c++;
          }
          var f = new i(c, r);
          if (s === 0) {
            f.__setDigit(c - 1, 0);
            for (var p = o; p < n; p++) {
              f.__setDigit(p - o, e.__digit(p));
            }
          } else {
            var m;
            var h = e.__digit(o) >>> s;
            for (var g = n - o - 1, _ = 0; _ < g; _++) {
              m = e.__digit(_ + o + 1);
              f.__setDigit(_, m << 30 - s & 1073741823 | h);
              h = m >>> s;
            }
            f.__setDigit(g, h);
          }
          if (l) {
            f = i.__absoluteAddOne(f, true, f);
          }
          return f.__trim();
        }
      }, {
        key: `__rightShiftByMaximum`,
        value: function (e) {
          if (e) {
            return i.__oneDigit(1, true);
          } else {
            return i.__zero();
          }
        }
      }, {
        key: `__toShiftAmount`,
        value: function (e) {
          if (e.length > 1) {
            return -1;
          }
          var t = e.__unsignedDigit(0);
          if (t > i.__kMaxLengthBits) {
            return -1;
          } else {
            return t;
          }
        }
      }, {
        key: `__toPrimitive`,
        value: function (e, t = `default`) {
          if (S(e) !== `object` || e.constructor === i) {
            return e;
          }
          if (typeof Symbol < `u` && S(Symbol.toPrimitive) === `symbol` && e[Symbol.toPrimitive]) {
            var n = e[Symbol.toPrimitive](t);
            if (S(n) !== `object`) {
              return n;
            }
            throw TypeError(`Cannot convert object to primitive value`);
          }
          var r = e.valueOf;
          if (r) {
            var a = r.call(e);
            if (S(a) !== `object`) {
              return a;
            }
          }
          var o = e.toString;
          if (o) {
            var s = o.call(e);
            if (S(s) !== `object`) {
              return s;
            }
          }
          throw TypeError(`Cannot convert object to primitive value`);
        }
      }, {
        key: `__toNumeric`,
        value: function (e) {
          if (i.__isBigInt(e)) {
            return e;
          } else {
            return +e;
          }
        }
      }, {
        key: `__isBigInt`,
        value: function (e) {
          return S(e) === `object` && e !== null && e.constructor === i;
        }
      }, {
        key: `__truncateToNBits`,
        value: function (e, t) {
          var n = (e + 29) / 30 | 0;
          var r = new i(n, t.sign);
          for (var a = n - 1, o = 0; o < a; o++) {
            r.__setDigit(o, t.__digit(o));
          }
          var s = t.__digit(a);
          if (e % 30 != 0) {
            var c = 32 - e % 30;
            s = s << c >>> c;
          }
          r.__setDigit(a, s);
          return r.__trim();
        }
      }, {
        key: `__truncateAndSubFromPowerOfTwo`,
        value: function (e, t, n) {
          var r = Math.min;
          var a;
          var o = (e + 29) / 30 | 0;
          var s = new i(o, n);
          for (var c = 0, l = o - 1, u = 0, d = r(l, t.length); c < d; c++) {
            a = 0 - t.__digit(c) - u;
            u = a >>> 30 & 1;
            s.__setDigit(c, a & 1073741823);
          }
          for (; c < l; c++) {
            s.__setDigit(c, -u & 1073741823 | 0);
          }
          var f;
          var p = l < t.length ? t.__digit(l) : 0;
          var m = e % 30;
          if (m === 0) {
            f = 0 - p - u;
            f &= 1073741823;
          } else {
            var h = 32 - m;
            p = p << h >>> h;
            var g = 1 << 32 - h;
            f = g - p - u;
            f &= g - 1;
          }
          s.__setDigit(l, f);
          return s.__trim();
        }
      }, {
        key: `__digitPow`,
        value: function (e, t) {
          var n = 1;
          for (; t > 0;) {
            if (t & 1) {
              n *= e;
            }
            t >>>= 1;
            e *= e;
          }
          return n;
        }
      }, {
        key: `__detectBigEndian`,
        value: function () {
          i.__kBitConversionDouble[0] = -0;
          return i.__kBitConversionInts[0] !== 0;
        }
      }, {
        key: `__isOneDigitInt`,
        value: function (e) {
          return (e & 1073741823) === e;
        }
      }]);
    }(w(Array));
    T.__kMaxLength = 33554432;
    T.__kMaxLengthBits = T.__kMaxLength << 5;
    T.__kMaxBitsPerChar = [0, 0, 32, 51, 64, 75, 83, 90, 96, 102, 107, 111, 115, 119, 122, 126, 128, 131, 134, 136, 139, 141, 143, 145, 147, 149, 151, 153, 154, 156, 158, 159, 160, 162, 163, 165, 166];
    T.__kBitsPerCharTableShift = 5;
    T.__kBitsPerCharTableMultiplier = 1 << T.__kBitsPerCharTableShift;
    T.__kConversionChars = `0123456789abcdefghijklmnopqrstuvwxyz`.split(``);
    T.__kBitConversionBuffer = new ArrayBuffer(8);
    T.__kBitConversionDouble = new Float64Array(T.__kBitConversionBuffer);
    T.__kBitConversionInts = new Int32Array(T.__kBitConversionBuffer);
    T.__kBitConversionIntHigh = +!T.__detectBigEndian();
    T.__kBitConversionIntLow = +!!T.__detectBigEndian();
    T.__clz30 = t ? function (e) {
      return t(e) - 2;
    } : function (e) {
      var t = Math.LN2;
      var n = Math.log;
      if (e === 0) {
        return 30;
      } else {
        return 29 - (n(e >>> 0) / t | 0) | 0;
      }
    };
    T.__imul = e || function (e, t) {
      return e * t | 0;
    };
    return T;
  });
})(), 1);
var qi = function (e) {
  e.mainnet = `mainnet`;
  e.testnet = `testnet`;
  e.devnet = `devnet`;
  return e;
}({});
var Ji = 443636;
var Yi = -443636;
var Xi = `79226673515401279992447579055`;
var Zi = `4295048016`;
var Qi = `59543866431248`;
var $i = `184467440737095516`;
var ea = `15793534762490258745`;
var ta = class {
  generateMnemonic(e = 24) {
    return Hr(Kr, e === 12 ? 128 : 256);
  }
  getKeypairFromMnemonics(e, t = {}) {
    let n = this.getDerivePath(t);
    return pe.deriveKeypair(e, n);
  }
  getDerivePath(e = {}) {
    let {
      accountIndex: t = 0,
      isExternal: n = false,
      addressIndex: r = 0
    } = e;
    return `m/44'/784'/${t}'/${+!!n}'/${r}'`;
  }
};
function na(e) {
  "@babel/helpers - typeof";

  na = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function (e) {
    return typeof e;
  } : function (e) {
    if (e && typeof Symbol == `function` && e.constructor === Symbol && e !== Symbol.prototype) {
      return `symbol`;
    } else {
      return typeof e;
    }
  };
  return na(e);
}
function ra(e, t) {
  if (na(e) != `object` || !e) {
    return e;
  }
  var n = e[Symbol.toPrimitive];
  if (n !== undefined) {
    var r = n.call(e, t || `default`);
    if (na(r) != `object`) {
      return r;
    }
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function ia(e) {
  var t = ra(e, `string`);
  if (na(t) == `symbol`) {
    return t;
  } else {
    return `${t}`;
  }
}
function aa(e, t, n) {
  if ((t = ia(t)) in e) {
    Object.defineProperty(e, t, {
      value: n,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    e[t] = n;
  }
  return e;
}
var oa = class {
  constructor(e) {
    this.sdk = e;
    aa(this, `_lru`, undefined);
    aa(this, `_fetching`, {});
  }
  async getCacheOrSet(e, t, n = 0) {
    var r = this;
    let a = r._lru ||= new Fi({
      max: 100
    });
    if (a.has(e)) {
      return a.get(e);
    }
    let o = await (r._fetching[e] ||= t());
    delete r._fetching[e];
    a.set(e, o, {
      ttl: n
    });
    return o;
  }
  get provider() {
    return this.sdk.provider;
  }
  get math() {
    return this.sdk.math;
  }
  get account() {
    return this.sdk.account;
  }
  get network() {
    return this.sdk.network;
  }
  get contract() {
    return this.sdk.contract;
  }
  get position() {
    return this.sdk.position;
  }
  get coin() {
    return this.sdk.coin;
  }
  get trade() {
    return this.sdk.trade;
  }
  get pool() {
    return this.sdk.pool;
  }
};
function sa(e, t) {
  if (!e.content) {
    throw Error(`Object(${e.objectId}) content is missing; request it with include:{ content: true }`);
  }
  return t.parse(e.content);
}
var ca = async (e, t) => {
  t = [...new Set(t)];
  let n = [];
  for (let r = 0; r < t.length; r += 50) {
    let {
      objects: i
    } = await e.core.getObjects({
      objectIds: t.slice(r, r + 50),
      include: {
        content: true
      }
    });
    for (let e of i) {
      if (e instanceof Error) {
        throw e;
      }
      n.push(e);
    }
  }
  return n;
};
async function la(e, t, n, r) {
  let i = [];
  let a;
  let o = true;
  while (o) {
    let s = await e.core.listOwnedObjects({
      owner: t,
      cursor: a,
      type: n,
      include: {
        content: true
      }
    });
    for (let e of s.objects) {
      i.push(sa(e, r));
    }
    a = s.cursor;
    o = s.hasNextPage;
  }
  return i;
}
var ua = n.Address;
var da = n.u64();
var fa = n.struct(`I32`, {
  bits: n.u32()
});
var pa = n.struct(`Table`, {
  id: ua,
  size: n.u64()
});
var ma = n.struct(`TypeName`, {
  name: n.string()
});
var ha = n.struct(`PoolRewardInfo`, {
  id: ua,
  vault: n.Address,
  vault_coin_type: n.string(),
  emissions_per_second: n.u128(),
  growth_global: n.u128(),
  manager: n.Address
});
var ga = n.struct(`Pool`, {
  id: ua,
  coin_a: da,
  coin_b: da,
  protocol_fees_a: n.u64(),
  protocol_fees_b: n.u64(),
  sqrt_price: n.u128(),
  tick_current_index: fa,
  tick_spacing: n.u32(),
  max_liquidity_per_tick: n.u128(),
  fee: n.u32(),
  fee_protocol: n.u32(),
  unlocked: n.bool(),
  fee_growth_global_a: n.u128(),
  fee_growth_global_b: n.u128(),
  liquidity: n.u128(),
  tick_map: pa,
  deploy_time_ms: n.u64(),
  reward_infos: n.vector(ha),
  reward_last_updated_time_ms: n.u64()
});
var _a = n.struct(`PositionRewardInfo`, {
  reward_growth_inside: n.u128(),
  amount_owed: n.u64()
});
var va = n.struct(`Fee`, {
  id: ua,
  fee: n.u32(),
  tick_spacing: n.u32()
});
var ya = n.struct(`Position`, {
  id: ua,
  tick_lower_index: fa,
  tick_upper_index: fa,
  liquidity: n.u128(),
  fee_growth_inside_a: n.u128(),
  fee_growth_inside_b: n.u128(),
  tokens_owed_a: n.u64(),
  tokens_owed_b: n.u64(),
  reward_infos: n.vector(_a)
});
var ba = n.struct(`PoolSimpleInfo`, {
  pool_id: n.Address,
  pool_key: n.Address,
  coin_type_a: ma,
  coin_type_b: ma,
  fee_type: ma,
  fee: n.u32(),
  tick_spacing: n.u32()
});
var xa = n.struct(`Field`, {
  id: ua,
  name: n.Address,
  value: ba
});
var Sa = n.struct(`I128`, {
  bits: n.u128()
});
var Ca = n.struct(`Tick`, {
  id: ua,
  liquidity_gross: n.u128(),
  liquidity_net: Sa,
  fee_growth_outside_a: n.u128(),
  fee_growth_outside_b: n.u128(),
  reward_growths_outside: n.vector(n.u128()),
  initialized: n.bool()
});
var wa = n.struct(`TurbosPositionNFT`, {
  id: ua,
  name: n.string(),
  description: n.string(),
  img_url: n.string(),
  pool_id: n.Address,
  position_id: n.Address,
  coin_type_a: ma,
  coin_type_b: ma,
  fee_type: ma
});
n.struct(`Field`, {
  id: ua,
  name: fa,
  value: Ca
});
var Ta = n.struct(`TickInfo`, {
  id: n.Address,
  tick_index: fa,
  liquidity_gross: n.u128(),
  liquidity_net: Sa,
  fee_growth_outside_a: n.u128(),
  fee_growth_outside_b: n.u128(),
  reward_growths_outside: n.vector(n.u128()),
  initialized: n.bool()
});
var Ea = n.struct(`FetchTicksResultEvent`, {
  ticks: n.vector(Ta),
  next_cursor: n.option(fa)
});
var Da = n.struct(`Bag`, {
  id: ua,
  size: n.u64()
});
var Oa = n.struct(`VaultRewardInfo`, {
  reward: n.u128(),
  reward_debt: n.u128(),
  reward_harvested: n.u128()
});
var ka = n.struct(`VecMap`, {
  contents: n.vector(n.struct(`Entry`, {
    key: ma,
    value: Oa
  }))
});
var Aa = n.struct(`VaultInfo`, {
  vault_id: n.Address,
  strategy_id: n.Address,
  coin_a_type_name: ma,
  coin_b_type_name: ma,
  base_clmm_position_id: n.Address,
  base_lower_index: fa,
  base_upper_index: fa,
  base_liquidity: n.u128(),
  limit_clmm_position_id: n.Address,
  limit_lower_index: fa,
  limit_upper_index: fa,
  limit_liquidity: n.u128(),
  sqrt_price: n.u128(),
  base_last_tick_index: fa,
  limit_last_tick_index: fa,
  base_rebalance_threshold: n.u32(),
  limit_rebalance_threshold: n.u32(),
  base_tick_step: n.u32(),
  limit_tick_step: n.u32(),
  share: n.u128(),
  rewards: ka,
  management_fee_rate: n.option(n.u64()),
  performance_fee_rate: n.option(n.u64())
});
var ja = n.struct(`Node`, {
  prev: n.option(n.Address),
  next: n.option(n.Address),
  value: Aa
});
var Ma = n.struct(`VaultLinkedTable`, {
  id: ua,
  size: n.u64(),
  head: n.option(n.Address),
  tail: n.option(n.Address)
});
var Na = n.struct(`Strategy`, {
  id: ua,
  clmm_pool_id: n.Address,
  effective_tick_lower: fa,
  effective_tick_upper: fa,
  total_share: n.u128(),
  rewarders: n.vector(ma),
  coin_a_type_name: ma,
  coin_b_type_name: ma,
  fee_type_name: ma,
  vaults: Ma,
  vault_index: n.u64(),
  accounts: pa,
  management_fee_rate: n.u64(),
  performance_fee_rate: n.u64(),
  protocol_fees: Da,
  image_url: n.string(),
  tick_spacing: n.u32(),
  default_base_rebalance_percentage: n.u32(),
  default_limit_rebalance_percentage: n.u32(),
  base_tick_step_minimum: n.u32(),
  limit_tick_step_minimum: n.u32(),
  status: n.u8()
});
var Pa = n.struct(`Vault`, {
  id: ua,
  index: n.u64(),
  strategy_id: n.Address,
  coin_a_type_name: ma,
  coin_b_type_name: ma,
  name: n.string(),
  description: n.string(),
  url: n.string()
});
var Fa = n.struct(`WithdrawEvent`, {
  vault_id: n.Address,
  strategy_id: n.Address,
  clmm_pool_id: n.Address,
  percentage: n.u64(),
  burn_clmm_nft: n.bool(),
  amount_a: n.u64(),
  amount_b: n.u64(),
  protocol_fee_a_amount: n.u64(),
  protocol_fee_b_amount: n.u64()
});
var Ia = n.struct(`SwapEvent`, {
  pool: n.Address,
  recipient: n.Address,
  amount_a: n.u64(),
  amount_b: n.u64(),
  liquidity: n.u128(),
  tick_current_index: fa,
  tick_pre_index: fa,
  sqrt_price: n.u128(),
  protocol_fee: n.u64(),
  fee_amount: n.u64(),
  a_to_b: n.bool(),
  is_exact_in: n.bool()
});
var La = class extends oa {
  async getConfig() {
    var e = this;
    return (await e.fetchJSON())[e.network].contract;
  }
  getFees() {
    var e = this;
    return this.getCacheOrSet(`fees`, async () => {
      let t = (await e.fetchJSON())[e.network].fee;
      return (await ca(e.provider, Object.values(t))).map(e => {
        let t = sa(e, va);
        return {
          objectId: e.objectId,
          type: e.type.split(`<`)[1].slice(0, -1),
          fee: t.fee,
          tickSpacing: t.tick_spacing
        };
      });
    });
  }
  async getFee(e) {
    return (await this.getFees()).find(t => t.tickSpacing === e);
  }
  fetchJSON() {
    return this.getCacheOrSet(`contract-json`, async () => await (await fetch(`http://m-d02c642e83.localhost:3200/_hosts/s3.amazonaws.com/app.turbos.finance/sdk/contract.json?t=${Date.now()}`, {
      method: `GET`
    })).json());
  }
};
var Ra = new G.default(2).pow(new G.default(128));
var za = class {
  priceToSqrtPriceX64(e, t, n) {
    return new G.default(new Z(e).mul(Z.pow(10, n - t)).sqrt().mul(Z.pow(2, 64)).floor().toFixed(0));
  }
  sqrtPriceX64ToPrice(e, t, n) {
    return new Z(e.toString()).mul(Z.pow(2, -64)).pow(2).mul(Z.pow(10, t - n));
  }
  priceToTickIndex(e, t, n) {
    return this.sqrtPriceX64ToTickIndex(this.priceToSqrtPriceX64(e, t, n));
  }
  sqrtPriceX64ToTickIndex(e) {
    if (e.gt(new G.default(`79226673515401279992447579055`)) || e.lt(new G.default(`4295048016`))) {
      throw Error(`Provided sqrtPrice is not within the supported sqrtPrice range.`);
    }
    let t = e.bitLength() - 1;
    let n = new G.default(t - 64);
    let r = this.signedShiftLeft(n, 32, 128);
    let i = new G.default(`8000000000000000`, `hex`);
    let a = 0;
    let o = new G.default(0);
    let s = t >= 64 ? e.shrn(t - 63) : e.shln(63 - t);
    while (i.gt(new G.default(0)) && a < 14) {
      s = s.mul(s);
      let e = s.shrn(127);
      s = s.shrn(63 + e.toNumber());
      o = o.add(i.mul(e));
      i = i.shrn(1);
      a += 1;
    }
    let c = o.shrn(32);
    let l = r.add(c).mul(new G.default(Qi));
    let u = this.signedShiftRight(l.sub(new G.default($i)), 64, 128).toNumber();
    let d = this.signedShiftRight(l.add(new G.default(ea)), 64, 128).toNumber();
    if (u == d) {
      return u;
    } else if (this.tickIndexToSqrtPriceX64(d).lte(e)) {
      return d;
    } else {
      return u;
    }
  }
  tickIndexToSqrtPriceX64(e) {
    if (e > 0) {
      return new G.default(this.tickIndexToSqrtPricePositive(e));
    } else {
      return new G.default(this.tickIndexToSqrtPriceNegative(e));
    }
  }
  priceToInitializableTickIndex(e, t, n, r) {
    return this.getInitializableTickIndex(this.priceToTickIndex(e, t, n), r);
  }
  getNextInitializableTickIndex(e, t) {
    return this.getInitializableTickIndex(e, t) + t;
  }
  getPrevInitializableTickIndex(e, t) {
    return this.getInitializableTickIndex(e, t) - t;
  }
  getInitializableTickIndex(e, t) {
    return e - e % t;
  }
  tickIndexToPrice(e, t, n) {
    return this.sqrtPriceX64ToPrice(this.tickIndexToSqrtPriceX64(e), t, n);
  }
  toX64_Decimal(e) {
    return e.mul(Z.pow(2, 64));
  }
  fromX64_Decimal(e) {
    return e.mul(Z.pow(2, -64));
  }
  scaleDown(e, t) {
    return new Z(e).div(Z.pow(10, t)).toString();
  }
  scaleUp(e, t) {
    return new Z(e).mul(Z.pow(10, t)).toString();
  }
  bitsToNumber(e, t = 32) {
    return Ki.default.toNumber(Ki.default.asIntN(t, Ki.default.BigInt(e)));
  }
  subUnderflowU128(e, t) {
    return e.add(Ra).sub(t).mod(Ra);
  }
  tickIndexToSqrtPricePositive(e) {
    let t;
    t = e & 1 ? new G.default(`79232123823359799118286999567`) : new G.default(`79228162514264337593543950336`);
    if (e & 2) {
      t = this.signedShiftRight(t.mul(new G.default(`79236085330515764027303304731`)), 96, 256);
    }
    if (e & 4) {
      t = this.signedShiftRight(t.mul(new G.default(`79244008939048815603706035061`)), 96, 256);
    }
    if (e & 8) {
      t = this.signedShiftRight(t.mul(new G.default(`79259858533276714757314932305`)), 96, 256);
    }
    if (e & 16) {
      t = this.signedShiftRight(t.mul(new G.default(`79291567232598584799939703904`)), 96, 256);
    }
    if (e & 32) {
      t = this.signedShiftRight(t.mul(new G.default(`79355022692464371645785046466`)), 96, 256);
    }
    if (e & 64) {
      t = this.signedShiftRight(t.mul(new G.default(`79482085999252804386437311141`)), 96, 256);
    }
    if (e & 128) {
      t = this.signedShiftRight(t.mul(new G.default(`79736823300114093921829183326`)), 96, 256);
    }
    if (e & 256) {
      t = this.signedShiftRight(t.mul(new G.default(`80248749790819932309965073892`)), 96, 256);
    }
    if (e & 512) {
      t = this.signedShiftRight(t.mul(new G.default(`81282483887344747381513967011`)), 96, 256);
    }
    if (e & 1024) {
      t = this.signedShiftRight(t.mul(new G.default(`83390072131320151908154831281`)), 96, 256);
    }
    if (e & 2048) {
      t = this.signedShiftRight(t.mul(new G.default(`87770609709833776024991924138`)), 96, 256);
    }
    if (e & 4096) {
      t = this.signedShiftRight(t.mul(new G.default(`97234110755111693312479820773`)), 96, 256);
    }
    if (e & 8192) {
      t = this.signedShiftRight(t.mul(new G.default(`119332217159966728226237229890`)), 96, 256);
    }
    if (e & 16384) {
      t = this.signedShiftRight(t.mul(new G.default(`179736315981702064433883588727`)), 96, 256);
    }
    if (e & 32768) {
      t = this.signedShiftRight(t.mul(new G.default(`407748233172238350107850275304`)), 96, 256);
    }
    if (e & 65536) {
      t = this.signedShiftRight(t.mul(new G.default(`2098478828474011932436660412517`)), 96, 256);
    }
    if (e & 131072) {
      t = this.signedShiftRight(t.mul(new G.default(`55581415166113811149459800483533`)), 96, 256);
    }
    if (e & 262144) {
      t = this.signedShiftRight(t.mul(new G.default(`38992368544603139932233054999993551`)), 96, 256);
    }
    return this.signedShiftRight(t, 32, 256);
  }
  tickIndexToSqrtPriceNegative(e) {
    let t = Math.abs(e);
    let n;
    n = t & 1 ? new G.default(`18445821805675392311`) : new G.default(`18446744073709551616`);
    if (t & 2) {
      n = this.signedShiftRight(n.mul(new G.default(`18444899583751176498`)), 64, 256);
    }
    if (t & 4) {
      n = this.signedShiftRight(n.mul(new G.default(`18443055278223354162`)), 64, 256);
    }
    if (t & 8) {
      n = this.signedShiftRight(n.mul(new G.default(`18439367220385604838`)), 64, 256);
    }
    if (t & 16) {
      n = this.signedShiftRight(n.mul(new G.default(`18431993317065449817`)), 64, 256);
    }
    if (t & 32) {
      n = this.signedShiftRight(n.mul(new G.default(`18417254355718160513`)), 64, 256);
    }
    if (t & 64) {
      n = this.signedShiftRight(n.mul(new G.default(`18387811781193591352`)), 64, 256);
    }
    if (t & 128) {
      n = this.signedShiftRight(n.mul(new G.default(`18329067761203520168`)), 64, 256);
    }
    if (t & 256) {
      n = this.signedShiftRight(n.mul(new G.default(`18212142134806087854`)), 64, 256);
    }
    if (t & 512) {
      n = this.signedShiftRight(n.mul(new G.default(`17980523815641551639`)), 64, 256);
    }
    if (t & 1024) {
      n = this.signedShiftRight(n.mul(new G.default(`17526086738831147013`)), 64, 256);
    }
    if (t & 2048) {
      n = this.signedShiftRight(n.mul(new G.default(`16651378430235024244`)), 64, 256);
    }
    if (t & 4096) {
      n = this.signedShiftRight(n.mul(new G.default(`15030750278693429944`)), 64, 256);
    }
    if (t & 8192) {
      n = this.signedShiftRight(n.mul(new G.default(`12247334978882834399`)), 64, 256);
    }
    if (t & 16384) {
      n = this.signedShiftRight(n.mul(new G.default(`8131365268884726200`)), 64, 256);
    }
    if (t & 32768) {
      n = this.signedShiftRight(n.mul(new G.default(`3584323654723342297`)), 64, 256);
    }
    if (t & 65536) {
      n = this.signedShiftRight(n.mul(new G.default(`696457651847595233`)), 64, 256);
    }
    if (t & 131072) {
      n = this.signedShiftRight(n.mul(new G.default(`26294789957452057`)), 64, 256);
    }
    if (t & 262144) {
      n = this.signedShiftRight(n.mul(new G.default(`37481735321082`)), 64, 256);
    }
    return n;
  }
  signedShiftLeft(e, t, n) {
    let r = e.toTwos(n).shln(t);
    r.imaskn(n + 1);
    return r.fromTwos(n);
  }
  signedShiftRight(e, t, n) {
    let r = e.toTwos(n).shrn(t);
    r.imaskn(n - t + 1);
    return r.fromTwos(n - t);
  }
};
var Ba = {
  "0x839595a83dbb6b076a0fddad42dd512b66c065aa7ef3d298daa00a327d53ab31": [0],
  "0x6a3be30a31f88d9055da7f26f53dd34c85bc5aab9028212361ccf67f5f00fd46": [0]
};
var Va = (e, t) => Ba[e] ? Ba[e].includes(t) : false;
var Ha = 60000;
var Ua = class extends oa {
  async getPools(e = false) {
    var t = this;
    let n = await t.contract.getConfig();
    let r = [];
    let i;
    let a = true;
    while (a) {
      let e = await t.provider.core.listDynamicFields({
        parentId: n.PoolTableId,
        cursor: i
      });
      r.push(...e.dynamicFields.map(e => e.fieldId));
      i = e.cursor;
      a = e.hasNextPage;
    }
    if (!r.length) {
      return [];
    }
    let o = (await ca(t.provider, r)).map(e => sa(e, xa).value.pool_id);
    if (!o.length) {
      return [];
    }
    let s = await ca(t.provider, o);
    if (!e) {
      s = s.filter(e => sa(e, ga).unlocked);
    }
    return s.map(e => t.parsePool(e));
  }
  async getPool(e) {
    var t = this;
    return t.getCacheOrSet(`pool-${e}`, async () => {
      let {
        object: n
      } = await t.provider.core.getObject({
        objectId: e,
        include: {
          content: true
        }
      });
      return t.parsePool(n);
    }, 1500);
  }
  async createPool(e) {
    var t = this;
    let {
      fee: n,
      address: r,
      tickLower: i,
      tickUpper: a,
      sqrtPrice: o,
      slippage: s,
      coinTypeA: c,
      coinTypeB: l
    } = e;
    let u = await t.contract.getConfig();
    let d = new Z(e.amountA);
    let f = new Z(e.amountB);
    let p = e.txb || new M();
    let m = await t.coin.prepareTradeCoins(p, r, c, d);
    let h = await t.coin.prepareTradeCoins(p, r, l, f);
    p.moveCall({
      target: `${u.PackageId}::pool_factory::deploy_pool_and_mint`,
      typeArguments: [c, l, n.type],
      arguments: [p.object(u.PoolConfig), p.object(n.objectId), p.pure.u128(o), p.object(u.Positions), p.makeMoveVec({
        elements: m
      }), p.makeMoveVec({
        elements: h
      }), p.pure.u32(Number(Math.abs(i).toFixed(0))), p.pure.bool(i < 0), p.pure.u32(Number(Math.abs(a).toFixed(0))), p.pure.bool(a < 0), p.pure.u64(d.toFixed(0)), p.pure.u64(f.toFixed(0)), p.pure.u64(t.getMinimumAmountBySlippage(d, s)), p.pure.u64(t.getMinimumAmountBySlippage(f, s)), p.pure.address(r), p.pure.u64(Date.now() + (e.deadline || Ha)), p.object(j), p.object(u.Versioned)]
    });
    return p;
  }
  estimateAmountsFromOneAmount(e) {
    let t = new Z(e.amount).floor();
    let n = this.getTokenAmountsFromLiquidity({
      liquidity: new G.default(100000000),
      currentSqrtPrice: new G.default(e.sqrtPrice),
      lowerSqrtPrice: this.math.tickIndexToSqrtPriceX64(e.tickLower),
      upperSqrtPrice: this.math.tickIndexToSqrtPriceX64(e.tickUpper)
    });
    if (n[0].isZero()) {
      if (e.isAmountA) {
        return [`0`, `0`];
      } else {
        return [`0`, t.toString()];
      }
    }
    if (n[1].isZero()) {
      if (e.isAmountA) {
        return [t.toString(), `0`];
      } else {
        return [`0`, `0`];
      }
    }
    let r = new Z(n[0].toString()).div(n[1].toString());
    if (e.isAmountA) {
      return [t.toString(), t.div(r).toFixed(0)];
    } else {
      return [t.mul(r).toFixed(0), t.toString()];
    }
  }
  async addLiquidity(e) {
    var t = this;
    let {
      address: n,
      tickLower: r,
      tickUpper: i,
      slippage: a,
      pool: o,
      coinAObjectArguments: s,
      coinBObjectArguments: c
    } = e;
    let l = await t.contract.getConfig();
    let u = await t.getPoolTypeArguments(o);
    let [d, f] = u;
    let [p, m] = await Promise.all([t.coin.getMetadata(d), t.coin.getMetadata(f)]);
    if (!p || !m) {
      throw Error(`Invalid coin type`);
    }
    let h = e.txb || new M();
    let g = new Z(e.amountA);
    let _ = new Z(e.amountB);
    let v = s || (await t.coin.prepareTradeCoins(h, n, d, g));
    let y = c || (await t.coin.prepareTradeCoins(h, n, f, _));
    h.moveCall({
      target: `${l.PackageId}::position_manager::mint`,
      typeArguments: u,
      arguments: [h.object(o), h.object(l.Positions), h.makeMoveVec({
        elements: v
      }), h.makeMoveVec({
        elements: y
      }), h.pure.u32(Number(Math.abs(r).toFixed(0))), h.pure.bool(r < 0), h.pure.u32(Number(Math.abs(i).toFixed(0))), h.pure.bool(i < 0), h.pure.u64(g.toFixed(0)), h.pure.u64(_.toFixed(0)), h.pure.u64(t.getMinimumAmountBySlippage(g, a)), h.pure.u64(t.getMinimumAmountBySlippage(_, a)), h.pure.address(n), h.pure.u64(Date.now() + (e.deadline || Ha)), h.object(j), h.object(l.Versioned)]
    });
    return h;
  }
  async addLiquidityByAmountObject(e) {
    var t = this;
    let {
      address: n,
      tickLower: r,
      tickUpper: i,
      slippage: a,
      pool: o,
      coinAObjectArguments: s,
      coinBObjectArguments: c,
      amountAObject: l,
      amountBObject: u
    } = e;
    let d = await t.contract.getConfig();
    let f = await t.getPoolTypeArguments(o);
    let [p, m] = f;
    let [h, g] = await Promise.all([t.coin.getMetadata(p), t.coin.getMetadata(m)]);
    if (!h || !g) {
      throw Error(`Invalid coin type`);
    }
    let _ = e.txb || new M();
    let v = new Z(e.amountA);
    let y = new Z(e.amountB);
    let b = s || (await t.coin.prepareTradeCoins(_, n, p, v));
    let x = c || (await t.coin.prepareTradeCoins(_, n, m, y));
    _.moveCall({
      target: `${d.PackageId}::position_manager::mint`,
      typeArguments: f,
      arguments: [_.object(o), _.object(d.Positions), _.makeMoveVec({
        elements: b
      }), _.makeMoveVec({
        elements: x
      }), _.pure.u32(Number(Math.abs(r).toFixed(0))), _.pure.bool(r < 0), _.pure.u32(Number(Math.abs(i).toFixed(0))), _.pure.bool(i < 0), l || _.pure.u64(v.toFixed(0)), u || _.pure.u64(y.toFixed(0)), _.pure.u64(t.getMinimumAmountBySlippage(v, a)), _.pure.u64(t.getMinimumAmountBySlippage(y, a)), _.pure.address(n), _.pure.u64(Date.now() + (e.deadline || Ha)), _.object(j), _.object(d.Versioned)]
    });
    return _;
  }
  async increaseLiquidity(e) {
    var t = this;
    let {
      pool: n,
      slippage: r,
      address: i,
      nft: a,
      coinAObjectArguments: o,
      coinBObjectArguments: s
    } = e;
    let c = await t.contract.getConfig();
    let l = new Z(e.amountA);
    let u = new Z(e.amountB);
    let d = await t.getPoolTypeArguments(n);
    let [f, p] = d;
    let m = e.txb || new M();
    let h = o || (await t.coin.prepareTradeCoins(m, i, f, l));
    let g = s || (await t.coin.prepareTradeCoins(m, i, p, u));
    m.moveCall({
      target: `${c.PackageId}::position_manager::increase_liquidity`,
      typeArguments: d,
      arguments: [m.object(n), m.object(c.Positions), m.makeMoveVec({
        elements: h
      }), m.makeMoveVec({
        elements: g
      }), m.object(a), m.pure.u64(l.toFixed(0)), m.pure.u64(u.toFixed(0)), m.pure.u64(t.getMinimumAmountBySlippage(l, r)), m.pure.u64(t.getMinimumAmountBySlippage(u, r)), m.pure.u64(Date.now() + (e.deadline || Ha * 3)), m.object(j), m.object(c.Versioned)]
    });
    return m;
  }
  async increaseLiquidityByAmountObject(e) {
    var t = this;
    let {
      pool: n,
      slippage: r,
      address: i,
      nft: a,
      coinAObjectArguments: o,
      coinBObjectArguments: s,
      amountAObject: c,
      amountBObject: l
    } = e;
    let u = await t.contract.getConfig();
    let d = new Z(e.amountA);
    let f = new Z(e.amountB);
    let p = await t.getPoolTypeArguments(n);
    let [m, h] = p;
    let g = e.txb || new M();
    let _ = o || (await t.coin.prepareTradeCoins(g, i, m, d));
    let v = s || (await t.coin.prepareTradeCoins(g, i, h, f));
    g.moveCall({
      target: `${u.PackageId}::position_manager::increase_liquidity`,
      typeArguments: p,
      arguments: [g.object(n), g.object(u.Positions), g.makeMoveVec({
        elements: _
      }), g.makeMoveVec({
        elements: v
      }), g.object(a), c || g.pure.u64(d.toFixed(0)), l || g.pure.u64(f.toFixed(0)), g.pure.u64(t.getMinimumAmountBySlippage(d, r)), g.pure.u64(t.getMinimumAmountBySlippage(f, r)), g.pure.u64(Date.now() + (e.deadline || Ha * 3)), g.object(j), g.object(u.Versioned)]
    });
    return g;
  }
  async decreaseLiquidity(e) {
    var t = this;
    let {
      slippage: n,
      nft: r,
      pool: i,
      decreaseLiquidity: a
    } = e;
    let o = new Z(e.amountA);
    let s = new Z(e.amountB);
    let c = await t.contract.getConfig();
    let l = await t.getPoolTypeArguments(i);
    let u = e.txb || new M();
    u.moveCall({
      target: `${c.PackageId}::position_manager::decrease_liquidity`,
      typeArguments: l,
      arguments: [u.object(i), u.object(c.Positions), u.object(r), u.pure.u128(new G.default(a).toString()), u.pure.u64(t.getMinimumAmountBySlippage(o, n)), u.pure.u64(t.getMinimumAmountBySlippage(s, n)), u.pure.u64(Date.now() + (e.deadline || Ha * 3)), u.object(j), u.object(c.Versioned)]
    });
    return u;
  }
  async decreaseLiquidityWithReturn(e) {
    var t = this;
    let {
      slippage: n,
      nft: r,
      pool: i,
      decreaseLiquidity: a,
      address: o
    } = e;
    let s = new Z(e.amountA);
    let c = new Z(e.amountB);
    let l = await t.contract.getConfig();
    let u = await t.getPoolTypeArguments(i);
    let d = e.txb || new M();
    let [f, p] = d.moveCall({
      target: `${l.PackageId}::position_manager::decrease_liquidity_with_return_`,
      typeArguments: u,
      arguments: [d.object(i), d.object(l.Positions), d.object(r), d.pure.u128(new G.default(a).toString()), d.pure.u64(t.getMinimumAmountBySlippage(s, n)), d.pure.u64(t.getMinimumAmountBySlippage(c, n)), d.pure.u64(Date.now() + (e.deadline || Ha * 3)), d.object(j), d.object(l.Versioned)]
    });
    if (e.txb) {
      d.transferObjects([f, p], o);
    }
    return {
      coinA: f,
      coinB: p,
      txb: d
    };
  }
  async removeLiquidity(e) {
    var t = this;
    let n = await t.decreaseLiquidity(e);
    n = await t.collectFee({
      txb: n,
      ...e
    });
    n = await t.collectReward({
      txb: n,
      ...e
    });
    n = await t.position.burn({
      txb: n,
      nft: e.nft,
      pool: e.pool
    });
    return n;
  }
  async removeLiquidityWithReturn(e) {
    var t = this;
    let {
      txb: n,
      coinA: r,
      coinB: i
    } = await t.decreaseLiquidityWithReturn(e);
    n = await t.collectFee({
      txb: n,
      ...e
    });
    n = await t.collectReward({
      txb: n,
      ...e
    });
    n = await t.position.burn({
      txb: n,
      nft: e.nft,
      pool: e.pool
    });
    return {
      txb: n,
      coinA: r,
      coinB: i
    };
  }
  async collectFee(e) {
    var t = this;
    let {
      pool: n,
      nft: r,
      address: i,
      collectAmountA: a,
      collectAmountB: o
    } = e;
    let s = e.txb || new M();
    if (Number(a) === 0 && Number(o) === 0) {
      return s;
    }
    let c = await t.contract.getConfig();
    let l = await t.getPoolTypeArguments(n);
    s.moveCall({
      target: `${c.PackageId}::position_manager::collect`,
      typeArguments: l,
      arguments: [s.object(n), s.object(c.Positions), s.object(r), s.pure.u64(a), s.pure.u64(o), s.pure.address(i), s.pure.u64(Date.now() + (e.deadline || Ha * 3)), s.object(j), s.object(c.Versioned)]
    });
    return s;
  }
  async collectReward(e) {
    var t = this;
    let {
      pool: n,
      nft: r,
      rewardAmounts: i,
      address: a
    } = e;
    let o = e.txb || new M();
    let s = await t.contract.getConfig();
    let c = await t.getPoolTypeArguments(n);
    let l = await t.getPool(n);
    l.reward_infos.forEach((t, u) => {
      if (i[u] !== `0` && i[u] !== 0 && !Va(l.id, u)) {
        o.moveCall({
          target: `${s.PackageId}::position_manager::collect_reward`,
          typeArguments: [...c, A(t.vault_coin_type)],
          arguments: [o.object(n), o.object(s.Positions), o.object(r), o.object(t.vault), o.pure.u64(u), o.pure.u64(i[u]), o.pure.address(a), o.pure.u64(Date.now() + (e.deadline || Ha * 3)), o.object(j), o.object(s.Versioned)]
        });
      }
    });
    return o;
  }
  getTokenAmountsFromLiquidity(e) {
    let t = new Z((e.liquidity || new G.default(100000000)).toString());
    let n = new Z(e.currentSqrtPrice.toString());
    let r = new Z(e.lowerSqrtPrice.toString());
    let i = new Z(e.upperSqrtPrice.toString());
    let a;
    let o;
    if (e.currentSqrtPrice.lt(e.lowerSqrtPrice)) {
      a = this.math.toX64_Decimal(t).mul(i.sub(r)).div(r.mul(i));
      o = new Z(0);
    } else if (e.currentSqrtPrice.lt(e.upperSqrtPrice)) {
      a = this.math.toX64_Decimal(t).mul(i.sub(n)).div(n.mul(i));
      o = this.math.fromX64_Decimal(t.mul(n.sub(r)));
    } else {
      a = new Z(0);
      o = this.math.fromX64_Decimal(t.mul(i.sub(r)));
    }
    let s = e.ceil === false ? `floor` : `ceil`;
    return [new G.default(a[s]().toString()), new G.default(o[s]().toString())];
  }
  async getPoolTypeArguments(e) {
    var t = this;
    return t.getCacheOrSet(`pool-type-${e}`, async () => (await t.getPool(e)).types);
  }
  parsePoolType(e, t) {
    var n;
    let r = ((n = e.replace(`>`, ``).split(`<`)[1]) == null ? undefined : n.split(/,\s*/)) || [];
    if (t !== undefined && t !== r.length) {
      throw Error(`Invalid pool type`);
    }
    return r;
  }
  async getFixedLiquidity(e) {
    var t = this;
    let {
      coinTypeA: n,
      coinTypeB: r,
      amountA: i,
      amountB: a
    } = e;
    let [o, s] = await Promise.all([t.coin.getMetadata(n), t.coin.getMetadata(r)]);
    let c = new Z(t.math.scaleDown(i, o.decimals)).mul(e.priceA ?? 1);
    let l = new Z(t.math.scaleDown(a, s.decimals)).mul(e.priceB ?? 1);
    return {
      liquidityA: c.toString(),
      liquidityB: l.toString(),
      liquidity: c.plus(l).toString()
    };
  }
  async fetchTicks(e) {
    var t = this;
    let n = await t.getPoolTypeArguments(e);
    let r = await t.contract.getConfig();
    let i = [];
    let a = [];
    while (true) {
      let o = new M();
      o.moveCall({
        target: `${r.PackageId}::pool_fetcher::fetch_ticks`,
        typeArguments: n,
        arguments: [o.object(e), o.pure.vector(`u32`, a.map(Math.abs)), o.pure.bool(a[0] === undefined || a[0] < 0), o.pure.u64(900), o.object(r.Versioned)]
      });
      o.setSender(`0x0000000000000000000000000000000000000000000000000000000000000000`);
      let s = await t.provider.core.simulateTransaction({
        transaction: o,
        checksEnabled: false,
        include: {
          events: true
        }
      });
      if (s.$kind === `FailedTransaction`) {
        throw Error(`Get pool ${e} ticks with error: simulation failed`);
      }
      let c = (s.Transaction.events ?? []).find(e => e.eventType.includes(`::pool_fetcher::FetchTicksResultEvent`));
      if (!c) {
        throw Error(`Get pool ${e} ticks: FetchTicksResultEvent missing`);
      }
      let l = Ea.parse(c.bcs);
      for (let e of l.ticks) {
        i.push({
          id: e.id,
          tick_index: t.math.bitsToNumber(e.tick_index.bits),
          initialized: e.initialized,
          liquidity_net: t.math.bitsToNumber(e.liquidity_net.bits.toString(), 128).toString(),
          liquidity_gross: e.liquidity_gross.toString(),
          fee_growth_outside_a: e.fee_growth_outside_a.toString(),
          fee_growth_outside_b: e.fee_growth_outside_b.toString(),
          reward_growths_outside: e.reward_growths_outside.map(e => e.toString())
        });
      }
      if (!l.next_cursor) {
        break;
      }
      a = [t.math.bitsToNumber(l.next_cursor.bits)];
      await new Promise(e => setTimeout(e, 100));
    }
    return i;
  }
  parsePool(e) {
    let t = sa(e, ga);
    let n = e.objectId;
    let r = e.type;
    let i = this.parsePoolType(r, 3);
    this.getCacheOrSet(`pool-type-${n}`, async () => i);
    return {
      ...t,
      objectId: n,
      type: r,
      types: i
    };
  }
  getMinimumAmountBySlippage(e, t) {
    let n = new Z(e);
    let r = new Z(1).minus(new Z(t).div(100));
    if (r.lte(0) || r.gt(1)) {
      throw Error(`invalid slippage range`);
    }
    return n.mul(r).toFixed(0);
  }
};
var Wa = (e, t) => {
  let {
    pool: n,
    position: r,
    tickLowerDetail: i,
    tickUpperDetail: a
  } = t;
  let o = new G.default(n.fee_growth_global_a);
  let s = new G.default(r.fee_growth_inside_a);
  let c = new G.default(r.tokens_owed_a);
  let l = new G.default(n.fee_growth_global_b);
  let u = new G.default(r.fee_growth_inside_b);
  let d = new G.default(r.tokens_owed_b);
  let f = new G.default(r.liquidity);
  let p;
  let m;
  let h;
  let g;
  let _ = e.bitsToNumber(n.tick_current_index.bits);
  let v = e.bitsToNumber(r.tick_lower_index.bits);
  let y = e.bitsToNumber(r.tick_upper_index.bits);
  if (_ < v) {
    p = e.subUnderflowU128(o, i.feeGrowthOutsideA);
    m = e.subUnderflowU128(l, i.feeGrowthOutsideB);
  } else {
    p = i.feeGrowthOutsideA;
    m = i.feeGrowthOutsideB;
  }
  if (_ < y) {
    h = a.feeGrowthOutsideA;
    g = a.feeGrowthOutsideB;
  } else {
    h = e.subUnderflowU128(o, a.feeGrowthOutsideA);
    g = e.subUnderflowU128(l, a.feeGrowthOutsideB);
  }
  let b = e.subUnderflowU128(e.subUnderflowU128(o, p), h);
  let x = e.subUnderflowU128(e.subUnderflowU128(l, m), g);
  let S = e.subUnderflowU128(b, s).mul(f).shrn(64);
  let C = e.subUnderflowU128(x, u).mul(f).shrn(64);
  return {
    feeOwedA: c.add(S).toString(),
    feeOwedB: d.add(C).toString()
  };
};
var Ga = new G.default(0);
var Ka = new G.default(1);
var qa = new G.default(2);
var Ja = {
  mul(e, t, n) {
    let r = e.mul(t);
    if (this.isOverLimit(r, n)) {
      throw Error(`Mul result higher than u${n}`);
    }
    return r;
  },
  mulDiv(e, t, n, r) {
    return this.mulDivRoundUpIf(e, t, n, false, r);
  },
  mulDivRoundUpIf(e, t, n, r, i) {
    if (n.eq(Ga)) {
      throw Error(`mulDiv denominator is zero`);
    }
    let a = this.mul(e, t, i);
    let o = a.div(n);
    if (r && a.mod(n).gt(Ga)) {
      return o.add(Ka);
    } else {
      return o;
    }
  },
  isOverLimit(e, t) {
    let n = qa.pow(new G.default(t)).sub(Ka);
    return e.gt(n);
  }
};
var Ya = (e, t) => {
  let {
    pool: n,
    position: r,
    tickLowerDetail: i,
    tickUpperDetail: a,
    timeStampInSeconds: o
  } = t;
  let s = new G.default(new Z(n.reward_last_updated_time_ms).div(1000).toFixed(0));
  let c = (o ?? new G.default(Date.now()).div(new G.default(1000))).sub(new G.default(s));
  let l = [];
  let u = new G.default(n.liquidity);
  let d = new G.default(r.liquidity);
  for (let t = 0; t < 3; ++t) {
    var f;
    var p;
    let o = n.reward_infos[t];
    let s = {
      emissionsPerSecondX64: new G.default(o ? o.emissions_per_second : `0`),
      growthGlobalX64: new G.default(o ? o.growth_global : `0`)
    };
    let m = {
      growthInsideCheckpoint: new G.default(((f = r.reward_infos[t]) == null ? undefined : f.reward_growth_inside) ?? `0`),
      amountOwed: new G.default(((p = r.reward_infos[t]) == null ? undefined : p.amount_owed) ?? `0`)
    };
    let h = s.growthGlobalX64;
    if (!u.isZero()) {
      let e = Ja.mulDiv(c, s.emissionsPerSecondX64, u, 128);
      h = s.growthGlobalX64.add(e);
    }
    let g = i.rewardGrowthsOutside[t];
    let _ = a.rewardGrowthsOutside[t];
    let v = h;
    if (i.initialized) {
      v = e.bitsToNumber(n.tick_current_index.bits) < e.bitsToNumber(r.tick_lower_index.bits) ? e.subUnderflowU128(h, g) : g;
    }
    let y = new G.default(0);
    if (a.initialized) {
      y = e.bitsToNumber(n.tick_current_index.bits) < e.bitsToNumber(r.tick_upper_index.bits) ? _ : e.subUnderflowU128(h, _);
    }
    let b = e.subUnderflowU128(e.subUnderflowU128(h, v), y);
    let x = m.amountOwed.shln(64);
    l[t] = Va(n.id, t) ? `0` : x.add(e.subUnderflowU128(b, m.growthInsideCheckpoint).mul(d)).shrn(64).toString();
  }
  return l;
};
var Xa = class extends oa {
  async getOwner(e) {
    let t = (await this.getObject(e)).owner;
    if (t && typeof t != `string`) {
      if (`ObjectOwner` in t) {
        return t.ObjectOwner;
      }
      if (`AddressOwner` in t) {
        return t.AddressOwner;
      }
    }
  }
  async getFields(e) {
    return sa(await this.getObject(e), wa);
  }
  async getPositionFields(e) {
    var t = this;
    let r = await t.contract.getConfig();
    let {
      dynamicField: i
    } = await t.provider.core.getDynamicField({
      parentId: r.Positions,
      name: {
        type: `0x2::dynamic_object_field::Wrapper<address>`,
        bcs: n.Address.serialize(e).toBytes()
      }
    });
    if (i.$kind !== `DynamicObject`) {
      throw Error(`Position for nft(${e}) is not found`);
    }
    return t.getPositionFieldsByPositionId(i.childId);
  }
  async getPositionFieldsByPositionId(e) {
    let {
      object: t
    } = await this.provider.core.getObject({
      objectId: e,
      include: {
        content: true
      }
    });
    return sa(t, ya);
  }
  async getPositionTick(e, t) {
    var n = this;
    let r = await n.contract.getConfig();
    let i;
    try {
      i = await n.provider.core.getDynamicField({
        parentId: e,
        name: {
          type: `${r.PackageIdOriginal}::i32::I32`,
          bcs: fa.serialize({
            bits: t.bits
          }).toBytes()
        }
      });
    } catch {
      return;
    }
    let a = Ca.parse(i.dynamicField.value.bcs);
    return {
      tickIndex: n.math.bitsToNumber(t.bits),
      initialized: a.initialized,
      liquidityNet: new G.default(n.math.bitsToNumber(a.liquidity_net.bits, 128).toString()),
      liquidityGross: new G.default(a.liquidity_gross),
      feeGrowthOutsideA: new G.default(a.fee_growth_outside_a),
      feeGrowthOutsideB: new G.default(a.fee_growth_outside_b),
      rewardGrowthsOutside: a.reward_growths_outside.map(e => new G.default(e))
    };
  }
  async getPositionAPR(e) {
    var t = this;
    let {
      poolId: n,
      getPrice: r,
      fees24h: i,
      tickLower: a,
      tickUpper: o,
      liquidity: s
    } = e;
    let c = await t.pool.getPool(n);
    let l = t.math.bitsToNumber(c.tick_current_index.bits);
    let [u, d, f, p] = await Promise.all([t.coin.getMetadata(c.types[0]), t.coin.getMetadata(c.types[1]), r(c.types[0]), r(c.types[1])]);
    if (!f || !p || a >= o || l < a || l >= o) {
      return {
        fees: `0`,
        rewards: `0`,
        total: `0`
      };
    }
    let {
      minTokenA: m,
      minTokenB: h
    } = t.getRemoveLiquidityQuote({
      ...c,
      liquidity: s || c.liquidity
    }, a, o);
    let g = new Z(t.math.scaleDown(m.toString(), u.decimals)).mul(f);
    let _ = new Z(t.math.scaleDown(h.toString(), d.decimals)).mul(p);
    let v = g.add(_);
    let y = v.isZero() ? new Z(0) : new Z(i).mul(365).div(v).mul(100);
    let b = new Z(0);
    await Promise.all(c.reward_infos.map(async e => {
      let {
        emissions_per_second: n
      } = e;
      let i = t.coin.formatCoinType(e.vault_coin_type);
      let [a, o] = await Promise.all([r(i), t.coin.getMetadata(i)]);
      if (n && n !== `0` && a) {
        b = b.add(new Z(new G.default(n).shrn(64).toString()).div(10 ** o.decimals).mul(31536000).mul(a).div(v).mul(100));
      }
    }));
    return {
      fees: y.toString(),
      rewards: b.toString(),
      total: y.plus(b).toString()
    };
  }
  getRemoveLiquidityQuote(e, t, n) {
    let r = new G.default(0);
    let i = new G.default(e.liquidity);
    let a = this.math.bitsToNumber(e.tick_current_index.bits);
    let o = this.math.tickIndexToSqrtPriceX64(t);
    let s = this.math.tickIndexToSqrtPriceX64(n);
    if (a < t) {
      let e = this.getTokenAFromLiquidity(i, o, s);
      return {
        minTokenA: this.adjustForSlippage(e),
        minTokenB: r
      };
    }
    if (a < n) {
      let t = new G.default(e.sqrt_price);
      let n = this.getTokenAFromLiquidity(i, t, s);
      let r = this.getTokenBFromLiquidity(i, o, t);
      return {
        minTokenA: this.adjustForSlippage(n),
        minTokenB: this.adjustForSlippage(r)
      };
    }
    let c = this.getTokenBFromLiquidity(i, o, s);
    return {
      minTokenA: r,
      minTokenB: this.adjustForSlippage(c)
    };
  }
  adjustForSlippage(e) {
    let t = {
      numerator: new G.default(0),
      denominator: new G.default(1000)
    };
    return e.mul(t.denominator).div(t.denominator.add(t.numerator));
  }
  getTokenAFromLiquidity(e, t, n) {
    let r = e.mul(n.sub(t)).shln(64);
    let i = n.mul(t);
    return r.div(i);
  }
  getTokenBFromLiquidity(e, t, n) {
    return e.mul(n.sub(t)).shrn(64);
  }
  async burn(e) {
    var t = this;
    let {
      pool: n,
      nft: r
    } = e;
    let i = e.txb || new M();
    let a = await t.contract.getConfig();
    let o = await t.pool.getPoolTypeArguments(n);
    i.moveCall({
      target: `${a.PackageId}::position_manager::burn`,
      typeArguments: o,
      arguments: [i.object(a.Positions), i.object(r), i.object(a.Versioned)]
    });
    return i;
  }
  async getPositionLiquidityUSD(e) {
    var t = this;
    let {
      position: n,
      poolId: r,
      priceA: i,
      priceB: a
    } = e;
    let o = await t.pool.getPool(r);
    let s = t.pool.getTokenAmountsFromLiquidity({
      currentSqrtPrice: new G.default(o.sqrt_price),
      lowerSqrtPrice: t.math.tickIndexToSqrtPriceX64(t.math.bitsToNumber(n.tick_lower_index.bits)),
      upperSqrtPrice: t.math.tickIndexToSqrtPriceX64(t.math.bitsToNumber(n.tick_upper_index.bits)),
      liquidity: new G.default(n.liquidity === undefined ? 100000000 : n.liquidity)
    });
    let [c, l] = await Promise.all([t.coin.getMetadata(o.types[0]), t.coin.getMetadata(o.types[1])]);
    let u = new Z(s[0].toString()).div(10 ** c.decimals).mul(i || 0);
    let d = new Z(s[1].toString()).div(10 ** l.decimals).mul(a || 0);
    return u.plus(d).toString();
  }
  async getUnclaimedFeesAndRewards(e) {
    var t = this;
    let {
      position: n,
      poolId: r
    } = e;
    let [i, a, o] = await Promise.all([t.pool.getPool(r), t.getPositionTick(r, n.tick_lower_index), t.getPositionTick(r, n.tick_upper_index)]);
    let s = {
      ...e,
      pool: i,
      tickLowerDetail: a,
      tickUpperDetail: o
    };
    let [c, l] = await Promise.all([t.getUnclaimedFees(s), t.getUnclaimedRewards(s)]);
    let {
      unclaimedFees: u,
      ...d
    } = c;
    let {
      unclaimedRewards: f,
      ...p
    } = l;
    return {
      fees: c.unclaimedFees.toString(),
      rewards: f.toString(),
      total: u.plus(f).toString(),
      fields: {
        ...d,
        ...p
      }
    };
  }
  async getUnclaimedFees(e) {
    var t = this;
    let {
      position: n,
      pool: r,
      getPrice: i,
      tickLowerDetail: a,
      tickUpperDetail: o
    } = e;
    let [s, c, l, u] = await Promise.all([t.coin.getMetadata(r.types[0]), t.coin.getMetadata(r.types[1]), i == null ? undefined : i(r.types[0]), i == null ? undefined : i(r.types[1])]);
    let d = Wa(t.math, {
      pool: r,
      position: n,
      tickLowerDetail: a,
      tickUpperDetail: o
    });
    let f = t.math.scaleDown(d.feeOwedA, s.decimals);
    let p = t.math.scaleDown(d.feeOwedB, c.decimals);
    let m = l === undefined ? new Z(0) : new Z(l).mul(f);
    let h = u === undefined ? new Z(0) : new Z(u).mul(p);
    return {
      unclaimedFees: m.plus(h),
      scaledFeeOwedA: f,
      scaledFeeOwedB: p,
      ...d
    };
  }
  async getUnclaimedRewards(e) {
    var t = this;
    let {
      position: n,
      pool: r,
      getPrice: i,
      tickLowerDetail: a,
      tickUpperDetail: o
    } = e;
    let s = Ya(t.math, {
      pool: r,
      position: n,
      tickLowerDetail: a,
      tickUpperDetail: o
    });
    let c = [...s];
    let l = r.reward_infos.map(e => t.coin.formatCoinType(e.vault_coin_type));
    let u = await Promise.all([...r.reward_infos.map((e, n) => t.coin.getMetadata(l[n]))]);
    let d = await Promise.all(r.reward_infos.map((e, t) => i == null ? undefined : i(l[t])));
    u.forEach((e, n) => {
      c[n] = t.math.scaleDown(c[n], e.decimals);
    });
    let f = new Z(0);
    r.reward_infos.some((e, t) => {
      let n = d[t];
      if (n) {
        f = f.plus(new Z(n).mul(c[t]));
        return false;
      } else {
        f = f.plus(1);
        return true;
      }
    });
    return {
      unclaimedRewards: f,
      collectRewards: s,
      scaledCollectRewards: c
    };
  }
  getObject(e) {
    var t = this;
    return this.getCacheOrSet(`nft-object-${e}`, async () => {
      let {
        object: n
      } = await t.provider.core.getObject({
        objectId: e,
        include: {
          content: true
        }
      });
      return n;
    });
  }
};
var Za = class extends oa {
  isSUI(e) {
    try {
      return A(e).toLowerCase() === `0x0000000000000000000000000000000000000000000000000000000000000002::sui::sui`;
    } catch {
      return false;
    }
  }
  async getMetadata(e) {
    var t = this;
    return t.getCacheOrSet(`coin-metadata-${e}`, async () => {
      let {
        coinMetadata: n
      } = await t.provider.core.getCoinMetadata({
        coinType: e
      });
      if (!n) {
        throw Error(`Coin "${e}" is not found`);
      }
      return n;
    });
  }
  async selectTradeCoins(e, t, n) {
    var r = this;
    if (n.eq(0)) {
      return [];
    }
    let i = [];
    let a = [];
    let o = new Z(0);
    let s;
    do {
      s = await r.provider.core.listCoins({
        owner: e,
        coinType: t,
        cursor: s == null ? undefined : s.cursor
      });
      i.push(...s.objects);
    } while (s.hasNextPage);
    i.sort((e, t) => Number(t.balance) - Number(e.balance));
    for (let e of i) {
      a.push(e.objectId);
      o = o.add(e.balance);
      if (o.gte(n)) {
        break;
      }
    }
    return a;
  }
  convertTradeCoins(e, t, n, r) {
    if (this.isSUI(n)) {
      return [e.splitCoins(e.gas, [e.pure.u64(r.toFixed(0))])];
    }
    if (t.length > 1) {
      let [n, ...i] = t;
      let a = e.object(n);
      e.mergeCoins(a, i.map(t => e.object(t)));
      return [e.splitCoins(a, [e.pure.u64(r.toFixed(0))])];
    }
    return [e.splitCoins(t[0], [e.pure.u64(r.toFixed(0))])];
  }
  async prepareTradeCoins(e, t, n, r) {
    var i = this;
    if (r.eq(0)) {
      return [i.zero(n, e)];
    } else {
      e.setSenderIfNotSet(t);
      return [T({
        type: n,
        balance: BigInt(r.toFixed(0))
      })(e)];
    }
  }
  zero(e, t) {
    return t.moveCall({
      typeArguments: [e],
      target: `0x2::coin::zero`,
      arguments: []
    });
  }
  formatCoinType(e, t = false) {
    let n = e.replace(/^0x/i, ``);
    n = n.replace(/^0+(2::sui::SUI)$/, `$1`);
    return `0x${t && n.length < 64 && e !== `2::sui:SUI` ? `0`.repeat(64 - n.length) : ``}${n}`;
  }
  async takeAmountFromCoins(e, t, n, r) {
    var i = this;
    let a = await i.selectTradeCoins(e, t, new Z(n));
    if (i.isSUI(t)) {
      return [i.splitSUIFromGas([n], r)];
    } else {
      return i.splitMultiCoins(a, [n], r);
    }
  }
  splitSUIFromGas(e, t) {
    return t.splitCoins(t.gas, e);
  }
  splitMultiCoins(e, t, n) {
    let r = e.map(e => n.object(e));
    let i = r[0];
    if (e.length > 1) {
      n.mergeCoins(i, r.slice(1));
    }
    return [n.splitCoins(i, t), i];
  }
};
var Qa = 100;
var $a = class extends oa {
  async swap(e) {
    var t = this;
    let {
      coinTypeA: n,
      coinTypeB: r,
      address: i,
      amountSpecifiedIsInput: a,
      slippage: o
    } = e;
    let s = new Z(e.amountA);
    let c = new Z(e.amountB);
    let l = await t.contract.getConfig();
    let u = await Promise.all(e.routes.map(async e => {
      let n = await t.pool.getPoolTypeArguments(e.pool);
      let [r, i] = await Promise.all([t.coin.getMetadata(n[0]), t.coin.getMetadata(n[1])]);
      return {
        ...e,
        coinA: r,
        coinB: i,
        typeArguments: n
      };
    }));
    let d = await t.coin.selectTradeCoins(i, n, s);
    let {
      functionName: f,
      typeArguments: p
    } = t.getFunctionNameAndTypeArguments(u.map(({
      typeArguments: e
    }) => e), n, r);
    let m = u.map(({
      nextTickIndex: e,
      coinA: n,
      coinB: r,
      a2b: i
    }) => {
      let a = t.math.tickIndexToPrice(e, n.decimals, r.decimals);
      return t.sqrtPriceWithSlippage(a, o, i, n.decimals, r.decimals);
    });
    let h = e.txb || new M();
    h.moveCall({
      target: `${l.PackageId}::swap_router::${f}`,
      typeArguments: p,
      arguments: [...u.map(({
        pool: e
      }) => h.object(e)), h.makeMoveVec({
        elements: t.coin.convertTradeCoins(h, d, n, s)
      }), h.pure.u64((a ? s : c).toFixed(0)), h.pure.u64(t.amountOutWithSlippage(a ? c : s, o, a)), ...m.map(e => h.pure.u128(e)), h.pure.bool(a), h.pure.address(i), h.pure.u64(Date.now() + (e.deadline || 180000)), h.object(j), h.object(l.Versioned)]
    });
    return h;
  }
  async swapWithPartner(e) {
    var t = this;
    let {
      poolId: n,
      swapAmount: r,
      address: i,
      slippage: a,
      amountSpecifiedIsInput: o,
      a2b: s,
      partner: c
    } = e;
    let l = e.txb || new M();
    let u = await t.pool.getPoolTypeArguments(n);
    let d = u[0];
    let f = u[1];
    let p = await t.contract.getConfig();
    let m = await t.computeSwapResultV2({
      pools: [{
        pool: n,
        a2b: s,
        amountSpecified: r
      }],
      address: i,
      amountSpecifiedIsInput: o
    });
    let h = t.amountOutWithSlippage(new Z(s == o ? m[0].amount_b : m[0].amount_a), a, o);
    let g;
    let _;
    let v;
    if (s) {
      [g, v] = await t.coin.takeAmountFromCoins(i, d, new Z(o ? r : h).toNumber(), l);
      _ = t.coin.zero(f, l);
    } else {
      [_, v] = await t.coin.takeAmountFromCoins(i, f, new Z(o ? r : h).toNumber(), l);
      g = t.coin.zero(d, l);
    }
    let [y, b] = l.moveCall({
      target: `${p.PackageId}::swap_router::swap_with_partner`,
      typeArguments: u,
      arguments: [l.object(n), l.object(c), g, _, l.pure.bool(s), l.pure.u64(r), l.pure.u64(h), l.pure.u128(t.getDefaultSqrtPriceLimit(s)), l.pure.bool(o), l.pure.u64(Date.now() + (e.deadline || 180000)), l.object(j), l.object(p.Versioned)]
    });
    if (v) {
      l.transferObjects([v], i);
    }
    l.transferObjects([y, b], i);
    return l;
  }
  async swapWithPartnerWithReturn(e) {
    var t = this;
    let {
      poolId: n,
      swapAmount: r,
      address: i,
      slippage: a,
      amountSpecifiedIsInput: o,
      a2b: s,
      partner: c
    } = e;
    let l = e.txb || new M();
    let u = await t.pool.getPoolTypeArguments(n);
    let d = u[0];
    let f = u[1];
    let p = await t.contract.getConfig();
    let m = await t.computeSwapResultV2({
      pools: [{
        pool: n,
        a2b: s,
        amountSpecified: r
      }],
      address: i,
      amountSpecifiedIsInput: o
    });
    let h = t.amountOutWithSlippage(new Z(s == o ? m[0].amount_b : m[0].amount_a), a, o);
    let g;
    let _;
    let v;
    if (s) {
      [g, v] = await t.coin.takeAmountFromCoins(i, d, new Z(o ? r : h).toNumber(), l);
      _ = t.coin.zero(f, l);
    } else {
      [_, v] = await t.coin.takeAmountFromCoins(i, f, new Z(o ? r : h).toNumber(), l);
      g = t.coin.zero(d, l);
    }
    let [y, b] = l.moveCall({
      target: `${p.PackageId}::swap_router::swap_with_partner`,
      typeArguments: u,
      arguments: [l.object(n), l.object(c), g, _, l.pure.bool(s), l.pure.u64(r), l.pure.u64(h), l.pure.u128(t.getDefaultSqrtPriceLimit(s)), l.pure.bool(o), l.pure.u64(Date.now() + (e.deadline || 180000)), l.object(j), l.object(p.Versioned)]
    });
    if (v) {
      l.transferObjects([v], i);
    }
    return {
      txb: l,
      coinA: y,
      coinB: b
    };
  }
  async computeSwapResult(e) {
    var t = this;
    let {
      pools: n,
      amountSpecified: r,
      amountSpecifiedIsInput: i,
      address: a,
      tickStep: o
    } = e;
    let s = await t.contract.getConfig();
    let c = n.map(e => e.pool);
    let l = await ca(t.provider, c);
    let u = new M();
    l.map(async e => {
      let a = sa(e, ga);
      let c = n.find(e => e.pool === a.id);
      let l = t.math.bitsToNumber(a.tick_current_index.bits);
      let d = l - a.tick_spacing * (o || Qa);
      let f = l + a.tick_spacing * (o || Qa);
      d = d < -443636 ? Yi : d;
      f = f > 443636 ? Ji : f;
      let p = t.pool.parsePoolType(e.type);
      u.moveCall({
        target: `${s.PackageId}::pool_fetcher::compute_swap_result`,
        typeArguments: p,
        arguments: [u.object(a.id), u.pure.bool(c.a2b), u.pure.u128(new Z(r).toFixed(0)), u.pure.bool(i), u.pure.u128(t.math.tickIndexToSqrtPriceX64(c.a2b ? d : f).toString()), u.object(j), u.object(s.Versioned)]
      });
    });
    return t.simulateComputeSwapResult(u, a);
  }
  async computeSwapResultV2(e) {
    var t = this;
    let {
      pools: n,
      amountSpecifiedIsInput: r,
      address: i,
      tickStep: a
    } = e;
    let o = await t.contract.getConfig();
    let s = n.map(e => e.pool);
    let c = await ca(t.provider, Array.from(new Set(s)));
    let l = new M();
    n.forEach(async e => {
      let n = c.find(t => t.objectId === e.pool);
      let i = sa(n, ga);
      let s = t.math.bitsToNumber(i.tick_current_index.bits);
      let u = s - i.tick_spacing * (a || Qa);
      let d = s + i.tick_spacing * (a || Qa);
      u = u < -443636 ? Yi : u;
      d = d > 443636 ? Ji : d;
      let f = t.pool.parsePoolType(n.type);
      l.moveCall({
        target: `${o.PackageId}::pool_fetcher::compute_swap_result`,
        typeArguments: f,
        arguments: [l.object(i.id), l.pure.bool(e.a2b), l.pure.u128(new Z(e.amountSpecified).toFixed(0)), l.pure.bool(r), l.pure.u128(t.math.tickIndexToSqrtPriceX64(e.a2b ? u : d).toString()), l.object(j), l.object(o.Versioned)]
      });
    });
    return t.simulateComputeSwapResult(l, i);
  }
  async simulateComputeSwapResult(e, t) {
    var n = this;
    e.setSender(t);
    let r = await n.provider.core.simulateTransaction({
      transaction: e,
      checksEnabled: false,
      include: {
        events: true
      }
    });
    if (r.$kind === `FailedTransaction`) {
      throw Error(`computeSwapResult simulation failed`);
    }
    return (r.Transaction.events ?? []).filter(e => e.eventType.includes(`::pool::SwapEvent`)).map(e => {
      let t = Ia.parse(e.bcs);
      return {
        a_to_b: t.a_to_b,
        amount_a: t.amount_a.toString(),
        amount_b: t.amount_b.toString(),
        fee_amount: t.fee_amount.toString(),
        is_exact_in: t.is_exact_in,
        liquidity: t.liquidity.toString(),
        pool: t.pool,
        protocol_fee: t.protocol_fee.toString(),
        recipient: t.recipient,
        sqrt_price: t.sqrt_price.toString(),
        tick_current_index: {
          bits: t.tick_current_index.bits
        },
        tick_pre_index: {
          bits: t.tick_pre_index.bits
        }
      };
    });
  }
  async swapWithReturn(e) {
    var t = this;
    let {
      poolId: n,
      coinType: r,
      amountA: i,
      amountB: a,
      swapAmount: o,
      address: s,
      slippage: c,
      amountSpecifiedIsInput: l,
      nextTickIndex: u,
      a2b: d
    } = e;
    let f = e.txb || new M();
    let p = new Z(i);
    let m = new Z(a);
    let h = await t.pool.getPoolTypeArguments(n);
    let [g, _] = await Promise.all([t.coin.getMetadata(h[0]), t.coin.getMetadata(h[1])]);
    let v = await t.contract.getConfig();
    let y = t.math.tickIndexToPrice(u, g.decimals, _.decimals);
    let b = t.sqrtPriceWithSlippage(y, c, d, g.decimals, _.decimals);
    let [x, S] = await t.coin.takeAmountFromCoins(s, r, d ? p.toNumber() : m.toNumber(), f);
    let [C, w] = f.moveCall({
      target: `${v.PackageId}::swap_router::swap_${d ? `a_b` : `b_a`}_with_return_`,
      typeArguments: h,
      arguments: [f.object(n), f.makeMoveVec({
        elements: [x]
      }), f.pure.u64(o), f.pure.u64(t.amountOutWithSlippage(new Z(d ? a : i), c, l)), f.pure.u128(b), f.pure.bool(l), f.pure.address(s), f.pure.u64(Date.now() + (e.deadline || 180000)), f.object(j), f.object(v.Versioned)]
    });
    if (S) {
      f.transferObjects([S], s);
    }
    return {
      txb: f,
      coinVecA: d ? w : C,
      coinVecB: d ? C : w
    };
  }
  getFunctionNameAndTypeArguments(e, t, n) {
    let r = [];
    let i = [`swap`];
    if (e.length === 1) {
      r = e[0];
      if (A(t) === A(r[0])) {
        i.push(`a`, `b`);
      } else {
        i.push(`b`, `a`);
      }
    } else {
      let a = e[0];
      let o = e[1];
      if (A(t) === A(a[0])) {
        i.push(`a`, `b`);
        r.push(a[0], a[2], a[1]);
      } else {
        i.push(`b`, `a`);
        r.push(a[1], a[2], a[0]);
      }
      r.push(o[2], n);
      if (A(n) === A(o[0])) {
        i.push(`c`, `b`);
      } else {
        i.push(`b`, `c`);
      }
    }
    return {
      functionName: i.join(`_`),
      typeArguments: r
    };
  }
  amountOutWithSlippage(e, t, n) {
    if (n) {
      let n = new Z(100).minus(t).div(100);
      return new Z(e).mul(n).toFixed(0);
    }
    let r = new Z(100).plus(t).div(100);
    return new Z(e).mul(r).toFixed(0);
  }
  getDefaultSqrtPriceLimit(e) {
    if (e) {
      return Zi;
    } else {
      return Xi;
    }
  }
  sqrtPriceWithSlippage(e, t, n, r, i) {
    let a = new Z(e).mul(n ? new Z(100).minus(t).div(100) : new Z(100).plus(t).div(100));
    let o = this.math.priceToSqrtPriceX64(a, r, i);
    if (o.lt(new G.BN(`4295048016`))) {
      return Zi;
    } else if (o.gt(new G.BN(`79226673515401279992447579055`))) {
      return Xi;
    } else {
      return o.toString();
    }
  }
};
var eo = e => e === `0x0000000000000000000000000000000000000000000000000000000000000000`;
var to = class extends oa {
  async createAndDepositVault(e) {
    var t = this;
    let {
      address: n,
      strategyId: r,
      poolId: i,
      coinTypeA: a,
      coinTypeB: o,
      baseLowerIndex: s,
      baseUpperIndex: c,
      limitLowerIndex: l,
      limitUpperIndex: u,
      baseTickStep: d,
      limitTickStep: f
    } = e;
    let p = e.txb || new M();
    let m = await t.contract.getConfig();
    let h = await t.pool.getPoolTypeArguments(i);
    let g = s;
    let _ = c;
    let v = l;
    let y = u;
    let b;
    let x;
    if (e.amountA === `0` && e.amountB === `0`) {
      return p;
    }
    if (e.amountB === `0` || e.amountA === `0`) {
      let l = await t.pool.getPool(i);
      let u = await t.onlyTokenSwapWithReturn({
        liquidity: l.liquidity,
        sqrt_price: l.sqrt_price,
        lowerIndex: s,
        upperIndex: c,
        amountA: e.amountA,
        amountB: e.amountB,
        coinTypeA: a,
        coinTypeB: o,
        poolId: i,
        txb: p,
        address: n,
        deadline: e.deadline,
        a2b: e.amountB === `0`
      });
      let f = await t.getStrategy(r);
      let [m, h] = t.getCalculateVaultStepTick(d, l.tick_spacing.toString(), u.swapResultSqrtPrice);
      let [S, C] = t.getCalculateVaultStepTick(f.base_tick_step_minimum, l.tick_spacing.toString(), u.swapResultSqrtPrice);
      p = u.txb;
      g = m;
      _ = h;
      v = S;
      y = C;
      b = u.coinVecA;
      x = u.coinVecB;
    } else {
      let [r, i] = await t.coin.takeAmountFromCoins(n, a, Number(e.amountA), p);
      let [s, c] = await t.coin.takeAmountFromCoins(n, o, Number(e.amountB), p);
      b = r;
      x = s;
      let l = [];
      [i, c].forEach(e => {
        if (e) {
          l.push(e);
        }
      });
      if (l.length > 0) {
        p.transferObjects(l, n);
      }
    }
    p.moveCall({
      target: `${m.VaultPackageId}::router::open_vault_and_deposit`,
      arguments: [p.object(m.VaultGlobalConfig), p.object(m.VaultRewarderManager), p.object(r), p.object(i), p.object(m.Positions), b, x, p.pure.u32(Number(Math.abs(g).toFixed(0))), p.pure.bool(g < 0), p.pure.u32(Number(Math.abs(_).toFixed(0))), p.pure.bool(_ < 0), p.pure.u32(Number(Math.abs(v).toFixed(0))), p.pure.bool(v < 0), p.pure.u32(Number(Math.abs(y).toFixed(0))), p.pure.bool(y < 0), p.pure.u32(d), p.pure.u32(f), p.pure.address(n), p.object(j), p.object(m.Versioned)],
      typeArguments: h
    });
    return p;
  }
  async createVault(e) {
    var t = this;
    let {
      strategyId: n,
      address: r,
      baseLowerIndex: i,
      baseUpperIndex: a,
      limitLowerIndex: o,
      limitUpperIndex: s
    } = e;
    let c = e.txb || new M();
    let l = await t.contract.getConfig();
    let u = await t.getStrategy(n);
    c.moveCall({
      target: `${l.VaultPackageId}::router::open_vault`,
      arguments: [c.object(l.VaultGlobalConfig), c.object(n), c.pure.u32(Number(Math.abs(i).toFixed(0))), c.pure.bool(i < 0), c.pure.u32(Number(Math.abs(a).toFixed(0))), c.pure.bool(a < 0), c.pure.u32(Number(Math.abs(o).toFixed(0))), c.pure.bool(o < 0), c.pure.u32(Number(Math.abs(s).toFixed(0))), c.pure.bool(s < 0), c.pure.address(r)],
      typeArguments: [u.coin_a_type_name.name, u.coin_b_type_name.name]
    });
    return c;
  }
  async depositVault(e) {
    var t = this;
    let {
      strategyId: n,
      vaultId: r,
      poolId: i,
      coinTypeA: a,
      coinTypeB: o,
      address: s
    } = e;
    let c = e.txb || new M();
    let l = await t.contract.getConfig();
    let u = await t.pool.getPoolTypeArguments(i);
    let d;
    let f;
    if (!e.amountA && !e.amountB) {
      return c;
    }
    if (e.amountB === `0` || e.amountA === `0`) {
      let l = await t.getStrategy(n);
      let u = await t.getStrategyVault(l.vaults.id, r);
      let p = await t.pool.getPool(i);
      let m = t.math.bitsToNumber(u.base_lower_index.bits);
      let h = t.math.bitsToNumber(u.base_upper_index.bits);
      let g = await t.onlyTokenSwapWithReturn({
        liquidity: p.liquidity,
        sqrt_price: p.sqrt_price,
        lowerIndex: m,
        upperIndex: h,
        amountA: e.amountA,
        amountB: e.amountB,
        coinTypeA: a,
        coinTypeB: o,
        poolId: i,
        txb: c,
        address: s,
        deadline: e.deadline,
        a2b: e.amountB === `0`
      });
      c = g.txb;
      d = g.coinVecA;
      f = g.coinVecB;
    } else {
      let [n, r] = await t.coin.takeAmountFromCoins(s, a, Number(e.amountA), c);
      let [i, l] = await t.coin.takeAmountFromCoins(s, o, Number(e.amountB), c);
      d = n;
      f = i;
      let u = [];
      [r, l].forEach(e => {
        if (e) {
          u.push(e);
        }
      });
      if (u.length > 0) {
        c.transferObjects(u, s);
      }
    }
    c.moveCall({
      target: `${l.VaultPackageId}::router::deposit`,
      arguments: [c.object(l.VaultGlobalConfig), c.object(l.VaultRewarderManager), c.object(n), c.object(r), c.object(i), c.object(l.Positions), d, f, c.object(j), c.object(l.Versioned)],
      typeArguments: u
    });
    return c;
  }
  async withdrawVaultV2(e) {
    var t = this;
    let {
      strategyId: n,
      vaultId: r,
      poolId: i,
      address: a,
      percentage: o
    } = e;
    let s = e.txb || new M();
    if (e.onlyTokenA && e.onlyTokenB) {
      return s;
    }
    if (e.onlyTokenA || e.onlyTokenB) {
      return t.onlyTokenWithdrawVault(e);
    }
    let c = await t.contract.getConfig();
    let l = await t.pool.getPoolTypeArguments(i);
    s.moveCall({
      target: `${c.VaultPackageId}::router::withdraw_v2`,
      arguments: [s.object(c.VaultGlobalConfig), s.object(c.VaultUserTierConfig), s.object(c.VaultRewarderManager), s.object(n), s.object(r), s.object(i), s.object(c.Positions), s.pure.u64(o), s.pure.bool(o === 1000000), s.pure.address(a), s.object(j), s.object(c.Versioned)],
      typeArguments: l
    });
    return s;
  }
  async collectClmmRewardDirectReturnVault(e) {
    var t = this;
    let {
      address: n,
      strategyId: r,
      poolId: i,
      vaultId: a
    } = e;
    let o = e.txb || new M();
    let s = await t.contract.getConfig();
    let c = await t.pool.getPoolTypeArguments(i);
    (await t.pool.getPool(i)).reward_infos.forEach((e, t) => {
      o.moveCall({
        target: `${s.VaultPackageId}::router::collect_clmm_reward_direct_return`,
        arguments: [o.object(s.VaultGlobalConfig), o.object(r), o.object(a), o.object(i), o.object(s.Positions), o.object(e.vault), o.pure.u64(t), o.pure.address(n), o.object(j), o.object(s.Versioned)],
        typeArguments: [...c, e.vault_coin_type]
      });
    });
    return o;
  }
  async closeVault(e) {
    var t = this;
    let {
      strategyId: n,
      vaultId: r
    } = e;
    let i = e.txb || new M();
    let a = await t.contract.getConfig();
    let o = await t.getStrategy(n);
    i.moveCall({
      target: `${a.VaultPackageId}::router::close_vault`,
      arguments: [i.object(a.VaultGlobalConfig), i.object(n), i.object(r)],
      typeArguments: [o.coin_a_type_name.name, o.coin_b_type_name.name]
    });
    return i;
  }
  async withdrawAllVault(e) {
    var t = this;
    let n = await t.collectClmmRewardDirectReturnVault(e);
    n = await t.withdrawVaultV2({
      txb: n,
      ...e
    });
    n = await t.closeVault({
      txb: n,
      ...e
    });
    return n;
  }
  async computeTokenWithdrawVaultSwapResult(e) {
    var t = this;
    var n;
    var r;
    let {
      poolId: i,
      strategyId: a,
      vaultId: o,
      percentage: s,
      address: c
    } = e;
    let l = e.txb ? M.from(e.txb) : new M();
    l = await t.collectClmmRewardDirectReturnVault(e);
    let u = await t.contract.getConfig();
    let d = await t.pool.getPoolTypeArguments(i);
    let [f, p] = l.moveCall({
      target: `${u.VaultPackageId}::vault::withdraw_v2`,
      arguments: [l.object(u.VaultGlobalConfig), l.object(u.VaultUserTierConfig), l.object(u.VaultRewarderManager), l.object(a), l.object(o), l.object(i), l.object(u.Positions), l.pure.u64(s), l.pure.bool(s === 1000000), l.object(j), l.object(u.Versioned)],
      typeArguments: d
    });
    l.setSender(c);
    let m = await t.provider.core.simulateTransaction({
      transaction: l,
      checksEnabled: false,
      include: {
        events: true
      }
    });
    if (m.$kind === `FailedTransaction`) {
      throw Error(`vault withdraw simulation failed`);
    }
    let h;
    let g;
    for (let e of m.Transaction.events ?? []) {
      if (e.eventType.includes(`::vault::WithdrawEvent`)) {
        let t = Fa.parse(e.bcs);
        if (t.percentage) {
          h = t.amount_a.toString();
          g = t.amount_b.toString();
        }
      }
    }
    if (!h || !g) {
      throw Error(`event does not exist`);
    }
    let _ = !!e.onlyTokenB;
    let [v, y] = l.moveCall({
      target: `${u.PackageId}::swap_router::swap_${_ ? `a_b` : `b_a`}_with_return_`,
      typeArguments: d,
      arguments: [l.object(i), l.makeMoveVec({
        elements: [_ ? f : p]
      }), l.pure.u64(_ ? h : g), l.pure.u64(t.trade.amountOutWithSlippage(new Z(0), ((n = e.slippage) == null ? undefined : n.toString()) || `99`, true)), l.pure.u128(t.math.tickIndexToSqrtPriceX64(_ ? Yi : Ji).toString()), l.pure.bool(true), l.pure.address(c), l.pure.u64(Date.now() + (e.deadline || 180000)), l.object(j), l.object(u.Versioned)]
    });
    l.transferObjects([e.onlyTokenB ? p : f, y, v], c);
    l.setSender(c);
    let b = await t.provider.core.simulateTransaction({
      transaction: l,
      checksEnabled: false,
      include: {
        events: true
      }
    });
    if (b.$kind === `FailedTransaction`) {
      throw Error(`vault swap simulation failed`);
    }
    let x;
    for (let e of b.Transaction.events ?? []) {
      if (e.eventType.includes(`::pool::SwapEvent`)) {
        let t = Ia.parse(e.bcs);
        x = {
          a_to_b: t.a_to_b,
          amount_a: t.amount_a.toString(),
          amount_b: t.amount_b.toString(),
          tick_current_index: {
            bits: t.tick_current_index.bits
          },
          tick_pre_index: {
            bits: t.tick_pre_index.bits
          }
        };
        break;
      }
    }
    if (!x) {
      throw Error(`event does not exist`);
    }
    let [S, C] = await Promise.all([t.coin.getMetadata(d[0]), t.coin.getMetadata(d[1])]);
    let w = t.math.tickIndexToPrice(t.math.bitsToNumber(x.tick_current_index.bits), S.decimals, C.decimals);
    let T = t.trade.sqrtPriceWithSlippage(w, ((r = e.slippage) == null ? undefined : r.toString()) || `1`, !!e.onlyTokenB, S.decimals, C.decimals);
    return {
      amountA: h,
      amountB: g,
      resultAmountA: x.amount_a,
      resultAmountB: x.amount_b,
      sqrt_price: T,
      current_index: t.math.bitsToNumber(x.tick_current_index.bits),
      prev_index: t.math.bitsToNumber(x.tick_pre_index.bits),
      a2b: x.a_to_b
    };
  }
  async onlyTokenSwapWithReturn(e) {
    var t = this;
    var n;
    let {
      coinTypeA: r,
      coinTypeB: i,
      liquidity: a,
      sqrt_price: o,
      lowerIndex: s,
      upperIndex: c,
      poolId: l,
      address: u,
      a2b: d
    } = e;
    let f = e.txb || new M();
    let [p, m] = await Promise.all([t.coin.getMetadata(r), t.coin.getMetadata(i)]);
    let h = t.math.sqrtPriceX64ToPrice(new G.default(o), p.decimals, m.decimals).toString();
    let [g, _] = t.pool.getTokenAmountsFromLiquidity({
      liquidity: new G.default(a),
      currentSqrtPrice: new G.default(o),
      lowerSqrtPrice: t.math.tickIndexToSqrtPriceX64(s),
      upperSqrtPrice: t.math.tickIndexToSqrtPriceX64(c)
    });
    let v = new Z(g.toString()).div(10 ** p.decimals);
    let y = new Z(_.toString()).div(10 ** m.decimals);
    let b = v.mul(h).add(y);
    let x = y.div(b);
    let S = new Z(1).sub(x);
    let C = new Z(d ? e.amountA.toString() : e.amountB.toString()).mul(d ? x : S).toFixed(0);
    let w = await t.trade.computeSwapResultV2({
      pools: [{
        pool: l,
        a2b: d,
        amountSpecified: C
      }],
      amountSpecifiedIsInput: true,
      address: u
    });
    let {
      txb: T,
      coinVecA: E,
      coinVecB: D
    } = await t.trade.swapWithReturn({
      poolId: l,
      coinType: d ? r : i,
      amountA: d ? e.amountA : w[0].amount_a,
      swapAmount: C,
      amountB: d ? w[0].amount_b : e.amountB,
      nextTickIndex: t.math.bitsToNumber(w[0].tick_current_index.bits),
      slippage: ((n = e.slippage) == null ? undefined : n.toString()) || `5`,
      amountSpecifiedIsInput: true,
      a2b: d,
      address: u,
      deadline: e.deadline,
      txb: f
    });
    f = T;
    return {
      txb: f,
      coinVecA: E,
      coinVecB: D,
      swapResultSqrtPrice: w[0].sqrt_price
    };
  }
  async onlyTokenWithdrawVault(e) {
    var t = this;
    var n;
    let {
      poolId: r,
      strategyId: i,
      vaultId: a,
      percentage: o,
      address: s
    } = e;
    let c = e.txb ? M.from(e.txb) : new M();
    let l = await t.computeTokenWithdrawVaultSwapResult({
      ...e,
      txb: c
    });
    let u = e.txb || new M();
    let d = await t.contract.getConfig();
    let f = await t.pool.getPoolTypeArguments(r);
    let [p, m] = u.moveCall({
      target: `${d.VaultPackageId}::vault::withdraw_v2`,
      arguments: [u.object(d.VaultGlobalConfig), u.object(d.VaultUserTierConfig), u.object(d.VaultRewarderManager), u.object(i), u.object(a), u.object(r), u.object(d.Positions), u.pure.u64(o), u.pure.bool(o === 1000000), u.object(j), u.object(d.Versioned)],
      typeArguments: f
    });
    let h = !!e.onlyTokenB;
    let [g, _] = u.moveCall({
      target: `${d.PackageId}::swap_router::swap_${h ? `a_b` : `b_a`}_with_return_`,
      typeArguments: f,
      arguments: [u.object(r), u.makeMoveVec({
        elements: [h ? p : m]
      }), u.pure.u64(h ? l.amountA : l.amountB), u.pure.u64(t.trade.amountOutWithSlippage(new Z(h ? l.resultAmountB : l.resultAmountA), ((n = e.slippage) == null ? undefined : n.toString()) || `1`, true)), u.pure.u128(l.sqrt_price), u.pure.bool(true), u.pure.address(s), u.pure.u64(Date.now() + (e.deadline || 180000)), u.object(j), u.object(d.Versioned)]
    });
    u.transferObjects([e.onlyTokenB ? m : p, _, g], s);
    return u;
  }
  async getStrategy(e) {
    var t = this;
    return t.getCacheOrSet(`strategy-${e}`, async () => {
      let {
        object: n
      } = await t.provider.core.getObject({
        objectId: e,
        include: {
          content: true
        }
      });
      return sa(n, Na);
    }, 1500);
  }
  async getStrategyVault(e, t) {
    var r = this;
    return r.getCacheOrSet(`vaultId-${e}-${t}`, async () => {
      let {
        dynamicField: i
      } = await r.provider.core.getDynamicField({
        parentId: e,
        name: {
          type: `0x2::object::ID`,
          bcs: n.Address.serialize(t).toBytes()
        }
      });
      return ja.parse(i.value.bcs).value;
    }, 1500);
  }
  getCalculateVaultStepTick(e, t, n) {
    let r = Number(t);
    let i = this.math.sqrtPriceX64ToTickIndex(new G.default(n));
    let a = i - i % r - (e + 1) * r;
    let o = i - i % r + (e + 1) * r;
    return [a < -443636 ? Yi : a, o > 443636 ? Ji : o];
  }
  async getVaultBalanceAmount(e) {
    var t = this;
    let {
      strategyId: r,
      vaultId: i,
      coinTypeA: a,
      coinTypeB: o
    } = e;
    let s = new M();
    let c = await t.contract.getConfig();
    s.moveCall({
      target: `${c.VaultPackageId}::vault::vault_balance_amount`,
      arguments: [s.object(r), s.pure.address(i)],
      typeArguments: [A(a)]
    });
    s.moveCall({
      target: `${c.VaultPackageId}::vault::vault_balance_amount`,
      arguments: [s.object(r), s.pure.address(i)],
      typeArguments: [A(o)]
    });
    try {
      let e = await t.provider.core.simulateTransaction({
        transaction: s,
        checksEnabled: false,
        include: {
          commandResults: true
        }
      });
      if (e.$kind === `FailedTransaction`) {
        return [`0`, `0`];
      }
      let r = e.commandResults;
      if (r) {
        return [n.U64.parse(r[0].returnValues[0].bcs).toString(), n.U64.parse(r[1].returnValues[0].bcs).toString()];
      } else {
        return [`0`, `0`];
      }
    } catch (e) {
      console.log(`getVaultBalanceAmount error: ${e}`);
    }
    return [`0`, `0`];
  }
  async getMyVaults(e) {
    var t = this;
    let r = `${(await t.contract.getConfig()).VaultOriginPackageId}::vault::Vault`;
    let i = await la(t.provider, e, r, Pa);
    if (i.length === 0) {
      return [];
    }
    let a = i.map(e => e.strategy_id);
    let o = await ca(t.provider, Array.from(new Set(a)));
    let s = {};
    o.forEach(e => {
      let t = sa(e, Na);
      let n = e.objectId;
      s[n] = {
        vaultId: t.vaults.id,
        clmm_pool_id: t.clmm_pool_id,
        accountsId: t.accounts.id
      };
    });
    let c = i.filter(e => {
      var t;
      if ((t = s[e.strategy_id]) == null) {
        return undefined;
      } else {
        return t.vaultId;
      }
    });
    if (c.length < 1) {
      return [];
    }
    let l = await Promise.all(c.map(e => t.provider.core.getDynamicField({
      parentId: s[e.strategy_id].vaultId,
      name: {
        type: `0x2::object::ID`,
        bcs: n.Address.serialize(e.id).toBytes()
      }
    })));
    let u = c.map((e, n) => {
      let {
        dynamicField: r
      } = l[n];
      let i = ja.parse(r.value.bcs).value;
      return {
        accountsId: s[e.strategy_id].accountsId,
        coinTypeA: e.coin_a_type_name.name,
        coinTypeB: e.coin_b_type_name.name,
        strategyId: e.strategy_id,
        url: e.url,
        name: e.name,
        id: e.id,
        nftId: e.id,
        vaultId: i.vault_id,
        baseLowerTick: t.math.bitsToNumber(i.base_lower_index.bits),
        baseUpperTick: t.math.bitsToNumber(i.base_upper_index.bits),
        limitLowerTick: t.math.bitsToNumber(i.limit_lower_index.bits),
        limitUpperTick: t.math.bitsToNumber(i.limit_upper_index.bits),
        sqrt_price: String(i.sqrt_price),
        base_liquidity: String(i.base_liquidity),
        limit_liquidity: String(i.limit_liquidity),
        clmm_pool_id: s[e.strategy_id].clmm_pool_id,
        limit_clmm_position_id: i.limit_clmm_position_id,
        base_clmm_position_id: i.base_clmm_position_id
      };
    });
    let d = [];
    u.forEach(e => {
      if (!eo(e.limit_clmm_position_id)) {
        d.push(e.limit_clmm_position_id);
      }
      if (!eo(e.base_clmm_position_id)) {
        d.push(e.base_clmm_position_id);
      }
    });
    (await ca(t.provider, Array.from(new Set(d)))).forEach(e => {
      let n = sa(e, ya);
      let r = e.objectId;
      let i = {
        ...n,
        tickLower: t.math.bitsToNumber(n.tick_lower_index.bits),
        tickUpper: t.math.bitsToNumber(n.tick_upper_index.bits),
        objectId: r
      };
      let a;
      let o = u.find((e, t) => {
        let n = e.limit_clmm_position_id === r || e.base_clmm_position_id === r;
        if (n) {
          a = t;
        }
        return n;
      });
      if (o && a !== undefined && o.limit_clmm_position_id === r) {
        o.limit_clmm_position = i;
        u[a] = o;
      } else if (o && a !== undefined && o.base_clmm_position_id === r) {
        o.base_clmm_position = i;
        u[a] = o;
      }
    });
    return u;
  }
  async getVaultAmount(e) {
    var t = this;
    let [n, r] = t.pool.getTokenAmountsFromLiquidity({
      liquidity: new G.default(e.base_liquidity === undefined ? 100000000 : e.base_liquidity),
      currentSqrtPrice: new G.default(e.poolSqrtPrice),
      lowerSqrtPrice: t.math.tickIndexToSqrtPriceX64(e.baseLowerTick),
      upperSqrtPrice: t.math.tickIndexToSqrtPriceX64(e.baseUpperTick)
    });
    let [i, a] = t.pool.getTokenAmountsFromLiquidity({
      liquidity: new G.default(e.limit_liquidity === undefined ? 100000000 : e.limit_liquidity),
      currentSqrtPrice: new G.default(e.poolSqrtPrice),
      lowerSqrtPrice: t.math.tickIndexToSqrtPriceX64(e.limitLowerTick),
      upperSqrtPrice: t.math.tickIndexToSqrtPriceX64(e.limitUpperTick)
    });
    let [o, s] = await t.getVaultBalanceAmount({
      strategyId: e.strategyId,
      vaultId: e.vaultId,
      coinTypeA: e.coinTypeA,
      coinTypeB: e.coinTypeB,
      address: e.address
    });
    return [n.add(i).add(new G.default(o)).toString(), r.add(a).add(new G.default(s)).toString()];
  }
};
var no = class {
  constructor(e, t) {
    this.network = e;
    aa(this, `pool`, undefined);
    aa(this, `contract`, undefined);
    aa(this, `math`, new za());
    aa(this, `account`, new ta());
    aa(this, `coin`, undefined);
    aa(this, `position`, undefined);
    aa(this, `trade`, undefined);
    aa(this, `provider`, undefined);
    aa(this, `vault`, undefined);
    let n = e === `mainnet` ? `mainnet` : `testnet`;
    this.provider = t && `core` in t ? t : new oe(t ?? {
      network: n,
      baseUrl: e === `mainnet` ? `http://m-d02c642e83.localhost:3200/_hosts/fullnode.mainnet.sui.io_443` : `http://m-d02c642e83.localhost:3200/_hosts/fullnode.testnet.sui.io_443`
    });
    this.contract = new La(this);
    this.pool = new Ua(this);
    this.position = new Xa(this);
    this.coin = new Za(this);
    this.trade = new $a(this);
    this.vault = new to(this);
  }
};
var ro = new no(qi.mainnet, k);
async function io(e) {
  try {
    return await e(ro);
  } catch (e) {
    ro = new no(qi.mainnet, k);
    throw e;
  }
}
var ao = new Set([$e, et]);
var oo = 10000;
async function so(e) {
  let t = await co(e.contract.getConfig(), oo, `Turbos' contract list timed out`);
  let n = v(t.PackageId);
  let r = v(t.Versioned);
  if (!ao.has(n)) {
    var i;
    let {
      response: e
    } = await k.movePackageService.getPackage({
      packageId: n
    });
    if (v(((i = e.package) == null ? undefined : i.originalId) ?? `0x0`) !== `0x91bfbc386a41afcfd9b2533058d7e915a1d3829089cc268ff4333d54d6339ca1`) {
      throw Error(`Turbos contract failed verification`);
    }
    ao.add(n);
  }
  if (!ao.has(r)) {
    let [e] = (await k.getObjects({
      objectIds: [r]
    })).objects;
    let t = e instanceof Error || !e ? `` : e.type;
    if (!t || A(t) !== A(`0x91bfbc386a41afcfd9b2533058d7e915a1d3829089cc268ff4333d54d6339ca1::pool::Versioned`)) {
      throw Error(`Turbos contract failed verification`);
    }
    ao.add(r);
  }
  return {
    PackageId: n,
    Versioned: r
  };
}
function co(e, t, n) {
  let r;
  let i = new Promise((e, i) => {
    r = setTimeout(() => i(Error(n)), t);
  });
  return Promise.race([e, i]).finally(() => clearTimeout(r));
}
var lo = `0x0000000000000000000000000000000000000000000000000000000000000000`;
var uo = e => e === `LOFI`;
async function fo(e, t, n) {
  let r = uo(e);
  let [i] = await io(async e => {
    await so(e);
    return e.trade.computeSwapResultV2({
      pools: [{
        pool: Qe,
        a2b: r,
        amountSpecified: t.toString()
      }],
      address: n ?? lo,
      amountSpecifiedIsInput: true
    });
  });
  if (!i) {
    throw Error(`No quote returned for this pool`);
  }
  return {
    from: e,
    to: e === `SUI` ? `LOFI` : `SUI`,
    amountIn: BigInt(r ? i.amount_a : i.amount_b),
    amountOut: BigInt(r ? i.amount_b : i.amount_a),
    fee: BigInt(i.fee_amount),
    nextTickIndex: ro.math.bitsToNumber(i.tick_current_index.bits)
  };
}
function po(e, t) {
  return BigInt(ro.trade.amountOutWithSlippage(new Z(e.amountOut.toString()), String(t), true));
}
var mo = 1200000;
var ho = 5000;
async function go() {
  let e = new AbortController();
  let t = setTimeout(() => e.abort(), ho);
  try {
    var n;
    let [t] = (await k.getObjects({
      objectIds: [j],
      include: {
        json: true
      },
      signal: e.signal
    })).objects;
    let r = t instanceof Error ? NaN : Number(t == null || (n = t.json) == null ? undefined : n.timestamp_ms);
    if (Number.isSafeInteger(r) && r > 0) {
      return r + mo;
    }
  } catch {} finally {
    clearTimeout(t);
  }
  return Date.now() + mo;
}
async function _o(e, t, n, r) {
  let i = uo(e.from);
  let a = String(n);
  let o = po(e, n);
  if (o <= 0n) {
    throw Error(`Amount too small. Enter a larger amount.`);
  }
  let [s, c] = await io(e => Promise.all([so(e), e.pool.getPoolTypeArguments(Qe)]));
  let l = ro.math.tickIndexToPrice(e.nextTickIndex, 9, 9);
  let u = ro.trade.sqrtPriceWithSlippage(l, a, i, 9, 9);
  let d = new M();
  d.setSender(t);
  let f = d.add(T({
    type: i ? Ze : Xe,
    balance: e.amountIn
  }));
  d.moveCall({
    target: `${s.PackageId}::swap_router::${i ? `swap_a_b` : `swap_b_a`}`,
    typeArguments: c,
    arguments: [d.object(Qe), d.makeMoveVec({
      elements: [f]
    }), d.pure.u64(e.amountIn), d.pure.u64(o), d.pure.u128(u), d.pure.bool(true), d.pure.address(t), d.pure.u64(r), d.object.clock(), d.object(s.Versioned)]
  });
  return d;
}
var vo = class extends Error {
  constructor() {
    super(`The price changed. Check the new amount, then press Swap again.`);
  }
};
var yo = /abort code: 20, in '[^']*::pool::compute_swap_result'/i;
async function bo(e, t, n) {
  let r = po(e, n);
  let [i, a] = await Promise.all([fo(e.from, e.amountIn, t), go()]);
  if (i.amountOut < r) {
    throw new vo();
  }
  let o = await _o(e, t, n, a);
  let s;
  try {
    s = await o.build({
      client: k
    });
    let e = await k.simulateTransaction({
      transaction: s
    });
    if (e.$kind === `FailedTransaction`) {
      var c;
      throw Error(((c = e.FailedTransaction.status.error) == null ? undefined : c.message) ?? `The swap would fail`);
    }
  } catch (e) {
    throw e instanceof Error && yo.test(e.message) ? new vo() : e;
  }
  return {
    quote: e,
    minimum: r,
    sender: t,
    transaction: await _o(e, t, n, a),
    bytes: s
  };
}
function xo(e) {
  return qe({
    queryKey: [`balances`, e],
    enabled: !!e,
    refetchInterval: 30000,
    queryFn: async () => {
      let [t, n] = await Promise.all([k.getBalance({
        owner: e,
        coinType: nt.SUI
      }), k.getBalance({
        owner: e,
        coinType: nt.LOFI
      })]);
      return {
        SUI: BigInt(t.balance.balance),
        LOFI: BigInt(n.balance.balance)
      };
    }
  });
}
function So(e, t, n, r = false) {
  let i = Do(t, 300);
  return {
    ...qe({
      queryKey: [`quote`, e, i == null ? undefined : i.toString(), n],
      enabled: i !== null && i > 0n && !r,
      refetchInterval: 10000,
      staleTime: 5000,
      queryFn: () => fo(e, i, n)
    }),
    typing: t !== i
  };
}
var Co = class extends Error {
  constructor(e, t) {
    super(e);
    _(this, `digest`, undefined);
    this.digest = t;
  }
};
var wo = new Set([`com.mystenlabs.suiwallet.web`]);
var To = e => e !== null && wo.has(C(e));
function Eo() {
  let e = o();
  return (0, U.useCallback)(async (t, n, r) => {
    if (n.address !== t.sender) {
      throw Error(`Your wallet switched accounts. Press Swap again.`);
    }
    let a = r ? i(t.bytes) : t.transaction;
    let o = await fe.signAndExecuteTransaction({
      transaction: a,
      account: n
    });
    let s = o.$kind === `FailedTransaction` ? o.FailedTransaction : o.Transaction;
    let {
      digest: c
    } = s;
    k.waitForTransaction({
      digest: c
    }).catch(() => undefined).then(() => e.invalidateQueries({
      queryKey: [`balances`, n.address]
    }));
    if (o.$kind === `FailedTransaction`) {
      var l;
      throw new Co(((l = s.status.error) == null ? undefined : l.message) ?? `The swap failed on chain`, c);
    }
    return {
      digest: c
    };
  }, [e]);
}
function Do(e, t) {
  let [n, r] = (0, U.useState)(e);
  (0, U.useEffect)(() => {
    let n = setTimeout(() => r(e), t);
    return () => clearTimeout(n);
  }, [e, t]);
  return n;
}
var Oo = `lofi-swap-data`;
var ko = 10;
function Ao() {
  try {
    let e = JSON.parse(localStorage.getItem(Oo) ?? `{}`);
    if (e && typeof e == `object`) {
      return e;
    } else {
      return {};
    }
  } catch {
    return {};
  }
}
var jo = new Set([`success`, `pending`, `failed`]);
var Mo = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
var No = e => typeof e == `string` || typeof e == `number` ? String(e) : ``;
function Po(e) {
  if (!e || typeof e != `object`) {
    return null;
  }
  let t = e;
  let n = Number(t.timestamp);
  if (!Number.isFinite(n) || n <= 0 || t.status !== undefined && !jo.has(t.status)) {
    return null;
  } else {
    return {
      hash: Mo.test(No(t.hash)) ? No(t.hash) : ``,
      from: No(t.from) || `SUI`,
      to: No(t.to) || `LOFI`,
      fromAmount: No(t.fromAmount),
      toAmount: No(t.toAmount),
      timestamp: n,
      status: t.status ?? `success`
    };
  }
}
function Fo() {
  let e = Ao().recentTransactions;
  if (Array.isArray(e)) {
    return e.map(Po).filter(e => e !== null).slice(0, ko);
  } else {
    return [];
  }
}
function Io(e) {
  try {
    localStorage.setItem(Oo, JSON.stringify({
      ...Ao(),
      recentTransactions: e.slice(0, ko)
    }));
  } catch {}
}
var Lo = `http://m-d02c642e83.localhost:3200/_hosts/api.dexscreener.com/latest/dex/pairs/sui/0xd6918afa64d432b84b48088d165b0dda0b7459463a7d66365f7ff890cae22d2d`;
function Ro(e) {
  return qe({
    queryKey: [`usd-prices`],
    enabled: e,
    refetchInterval: 30000,
    staleTime: 15000,
    queryFn: async () => {
      var e;
      let t = await fetch(Lo);
      if (!t.ok) {
        throw Error(`DexScreener returned ${t.status}`);
      }
      let n = await t.json();
      let r = n.pair ?? ((e = n.pairs) == null ? undefined : e[0]);
      let i = Number(r == null ? undefined : r.priceUsd);
      let a = Number(r == null ? undefined : r.priceNative);
      if (!(i > 0) || !(a > 0)) {
        throw Error(`DexScreener returned no price`);
      }
      return {
        LOFI: i,
        SUI: i / a
      };
    }
  });
}
var zo = {
  success: `✓`,
  pending: `⏳`,
  failed: `✗`
};
function Bo(e) {
  let t = Math.floor((Date.now() - e) / 1000);
  if (t < 60) {
    return `just now`;
  } else if (t < 3600) {
    return `${Math.floor(t / 60)}m ago`;
  } else if (t < 86400) {
    return `${Math.floor(t / 3600)}h ago`;
  } else {
    return `${Math.floor(t / 86400)}d ago`;
  }
}
function Vo({
  items: e,
  onClear: t
}) {
  var n;
  let [r, i] = (0, U.useState)(0);
  let a = (0, U.useRef)(null);
  let o = e.length;
  let s = Math.min(r, Math.max(o - 1, 0));
  (0, U.useEffect)(() => i(0), [(n = e[0]) == null ? undefined : n.hash]);
  (0, U.useEffect)(() => {
    let e = a.current;
    let t = e == null ? undefined : e.querySelectorAll(`.lofi-transaction-item`)[s];
    if (e && t) {
      e.scrollTo({
        left: t.offsetLeft - e.clientWidth / 2 + t.clientWidth / 2,
        behavior: `smooth`
      });
    }
  }, [s, o]);
  const Component = `h3`;
  const Component2 = `button`;
  const Component3 = `span`;
  const Component4 = `button`;
  const Component5 = `button`;
  const Component6 = `div`;
  const Component7 = `div`;
  const Component8 = `div`;
  const Component9 = `div`;
  const Component10 = `div`;
  const Component11 = `div`;
  const Component12 = `div`;
  const Component13 = `a`;
  const Component14 = `div`;
  const Component15 = `div`;
  const Component16 = `div`;
  const Component17 = `div`;
  return <Component17 className={`lofi-recent-section`} id={`lofi-recent-section`}><Component7 className={`lofi-recent-header`}><Component>{`Recent Transactions`}</Component><Component6 className={`lofi-transaction-controls`}><Component2 type={`button`} className={`lofi-tx-nav`} id={`lofi-tx-prev`} disabled={s <= 0 || o === 0} onClick={() => i(s - 1)}>{`‹`}</Component2><Component3 id={`lofi-tx-counter`} className={`lofi-tx-counter`}>{o > 0 ? s + 1 : 0}{` / `}{o}</Component3><Component4 type={`button`} className={`lofi-tx-nav`} id={`lofi-tx-next`} disabled={s >= o - 1 || o === 0} onClick={() => i(s + 1)}>{`›`}</Component4><Component5 type={`button`} className={`lofi-clear-recent`} id={`lofi-clear-recent`} onClick={t}>{`Clear`}</Component5></Component6></Component7><Component16 className={`lofi-transaction-slider-wrapper`}><Component15 className={`lofi-transaction-slider`} id={`lofi-transaction-slider`} ref={a}>{o === 0 ? <Component8 className={`lofi-no-transactions`}>{`No recent transactions`}</Component8> : e.map((e, t) => <Component14 className={`lofi-transaction-item ${e.status}${t === s ? ` active` : ``}`} data-index={t} onClick={() => i(t)} key={`${e.hash}-${e.timestamp}`}><Component9 className={`lofi-transaction-icon`}>{zo[e.status] ?? `•`}</Component9><Component12 className={`lofi-transaction-details`}><Component10 className={`lofi-transaction-pair`}>{e.fromAmount}{` `}{e.from}{` → `}{e.toAmount}{` `}{e.to}</Component10><Component11 className={`lofi-transaction-time`}>{Bo(e.timestamp)}</Component11></Component12>{e.hash && <Component13 href={`http://m-d02c642e83.localhost:3200/_hosts/suiscan.xyz/mainnet/tx/${e.hash}`} target={`_blank`} rel={`noopener noreferrer`} className={`lofi-transaction-link`} onClick={e => e.stopPropagation()}>{`↗`}</Component13>}</Component14>)}</Component15></Component16></Component17>;
}
var Ho = `http://m-d02c642e83.localhost:3200/_hosts/assets.coingecko.com/coins/images/26375/small/sui_asset.jpeg`;
var Uo = `/images/yetihead_-lofi_cutout_logo.png`;
var Wo = [0.5, 1, 3];
var Go = 0.1;
var Ko = 50;
var qo = 5;
var Jo = 30000;
function Yo(e) {
  let t = e.trim();
  if (!/^(\d+[.,]?\d*|[.,]\d+)$/.test(t)) {
    return null;
  }
  let n = Number(t.replace(`,`, `.`));
  if (n >= Go && n <= Ko) {
    return n;
  } else {
    return null;
  }
}
var Xo = e => it(e, {
  maxFraction: 4
});
var Zo = e => Number(it(e, {
  maxFraction: 9
}));
var Qo = e => `≈ $${e.toFixed(2)}`;
function $o(e) {
  let {
    side: t,
    loading: n,
    value: r,
    symbol: i,
    children: a
  } = e;
  const Component18 = `div`;
  const Component19 = `div`;
  const Component20 = `span`;
  const Component21 = `span`;
  const Component22 = `div`;
  const Component23 = `div`;
  return <Component23 className={`lofi-balance-display`}><Component19 className={`lofi-balance-loader`} id={`lofi-${t}-balance-loader`} style={n ? undefined : {
      display: `none`
    }}><Component18 className={`lofi-skeleton lofi-skeleton-text`} /></Component19><Component22 className={`lofi-balance-content`} style={{
      display: n ? `none` : `flex`
    }}><Component20 id={`lofi-${t}-balance-label`}>{`Balance: `}</Component20><Component21 id={`lofi-${t}-balance`} className={`lofi-balance-value`}>{r === undefined ? `-` : `${Xo(r)} ${i}`}</Component21>{a}</Component22></Component23>;
}
function es({
  open: e
}) {
  var t;
  var n;
  let r = ce(e);
  let i = ne();
  let a = te();
  let o = i == null ? undefined : i.address;
  let [s, c] = (0, U.useState)(D);
  (0, U.useEffect)(() => void ee.then(() => c(false)), []);
  let l = !o && s;
  let [u, d] = (0, U.useState)(``);
  let [f, p] = (0, U.useState)(`1`);
  let [m, h] = (0, U.useState)(`idle`);
  let [g, _] = (0, U.useState)(null);
  let [v, y] = (0, U.useState)(null);
  let [b, x] = (0, U.useState)(Fo);
  let [S, C] = (0, U.useState)(false);
  let T = (0, U.useRef)(null);
  let O = (0, U.useRef)(() => {});
  let ie = (0, U.useRef)([]);
  let oe = (e, t) => void ie.current.push(setTimeout(e, t));
  let k = () => {
    ie.current.forEach(clearTimeout);
    ie.current = [];
  };
  let le = (0, U.useRef)(undefined);
  let fe = () => clearTimeout(le.current);
  let pe = (0, U.useRef)(0);
  let A = (0, U.useRef)(undefined);
  (0, U.useEffect)(() => () => {
    k();
    fe();
  }, []);
  let j = (0, U.useMemo)(() => rt(u), [u]);
  let M = j.units !== null && j.units > 0n ? j.units : null;
  let N = Yo(f);
  let P = xo(e ? o : undefined);
  let F = So(`SUI`, e ? M : null, o, m === `loading` || v !== null);
  let I = Ro(e);
  let L = Eo();
  let me = (t = P.data) == null ? undefined : t.SUI;
  let R = M !== null && !F.typing && !F.isError ? F.data : undefined;
  let z = (v == null ? undefined : v.quote) ?? (m === `loading` ? A.current : undefined) ?? R;
  let he = v ? v.minimum : z && N !== null ? po(z, N) : undefined;
  let B = he !== undefined && he <= 0n;
  let ge = M !== null && (F.typing || F.isLoading);
  let _e = M !== null && me !== undefined && M > me;
  let ve = M !== null && me !== undefined && !_e && M + 20000000n > me;
  let V = !!o && R !== undefined && N !== null && !_e && !B && m === `idle`;
  let ye = v !== null && m === `idle`;
  let H = null;
  if (g) {
    H = {
      text: g,
      type: `error`
    };
  } else if (j.error) {
    H = {
      text: j.error,
      type: `error`
    };
  } else if (N === null) {
    H = {
      text: `Enter a slippage tolerance from ${Go}% to ${Ko}%`,
      type: `error`
    };
  } else if (o && _e) {
    H = {
      text: `Insufficient SUI balance`,
      type: `error`
    };
  } else if (B) {
    H = {
      text: `Amount too small. Enter a larger amount.`,
      type: `error`
    };
  } else if (o && ve) {
    H = {
      text: `Insufficient SUI for gas fees`,
      type: `warning`
    };
  } else if (M !== null && !F.typing && F.isError) {
    H = {
      text: `Quote temporarily unavailable. Please try again in a moment.`,
      type: `warning`
    };
  } else if (N > qo) {
    H = {
      text: `High slippage: you could receive up to ${N}% less than quoted.`,
      type: `warning`
    };
  }
  let be = (0, U.useCallback)(() => E(`swap`), []);
  w(e, be);
  de(e);
  let xe = re(be);
  (0, U.useEffect)(() => {
    if (!r.shown) {
      return;
    }
    let e = setTimeout(() => {
      var e;
      if ((e = T.current) == null) {
        return undefined;
      } else {
        return e.focus();
      }
    }, 300);
    return () => clearTimeout(e);
  }, [r.shown]);
  (0, U.useEffect)(() => {
    pe.current++;
    fe();
    y(null);
  }, [e, o]);
  (0, U.useEffect)(() => {
    if (!v) {
      return;
    }
    let e = setTimeout(() => y(null), Jo);
    return () => clearTimeout(e);
  }, [v]);
  (0, U.useEffect)(() => {
    if (!e) {
      return;
    }
    let t = e => {
      if (e.key !== `Enter` || e.isComposing || e.keyCode === 229) {
        return;
      }
      let t = e.target;
      if (!t || t === T.current || !t.closest(`input, button, a, select, textarea`)) {
        O.current();
      }
    };
    document.addEventListener(`keydown`, t);
    return () => document.removeEventListener(`keydown`, t);
  }, [e]);
  let Se = (H == null ? undefined : H.type) === `error` ? H.text : null;
  (0, U.useEffect)(() => {
    if (!Se) {
      return;
    }
    C(true);
    let e = setTimeout(() => C(false), 500);
    return () => clearTimeout(e);
  }, [Se]);
  let Ce = (0, U.useRef)(null);
  (0, U.useEffect)(() => {
    var e;
    if (g) {
      if ((e = Ce.current) != null) {
        e.scrollIntoView({
          block: `nearest`
        });
      }
    }
  }, [g]);
  (0, U.useEffect)(() => Io(b), [b]);
  function we(e) {
    x(t => [e, ...t].slice(0, 10));
  }
  function Te() {
    pe.current++;
    A.current = undefined;
    _(null);
    fe();
    y(null);
  }
  function Ee(e, t) {
    let n = me === undefined ? undefined : t + tt <= me;
    h(`error`);
    _(se(e, `Swap failed`, n));
    oe(() => h(`idle`), 3000);
  }
  async function De() {
    if (!o || !i) {
      if (!l) {
        ae(`wallet`, `swap`);
      }
      return;
    }
    if (v) {
      if (ye) {
        Oe(v, v.account, true);
      }
      return;
    }
    if (!V || !R || N === null) {
      return;
    }
    let e = ++pe.current;
    k();
    fe();
    A.current = R;
    h(`loading`);
    _(null);
    let t;
    try {
      t = await bo(R, o, N);
    } catch (t) {
      if (e === pe.current) {
        if (t instanceof vo) {
          F.refetch();
          h(`idle`);
          _(t.message);
        } else {
          Ee(t, R.amountIn);
        }
      } else {
        h(`idle`);
      }
      return;
    }
    if (e === pe.current) {
      if (To(a)) {
        y({
          ...t,
          account: i
        });
        h(`idle`);
      } else {
        await Oe(t, i, false);
      }
    } else {
      h(`idle`);
    }
  }
  async function Oe(e, t, n) {
    A.current = e.quote;
    y(null);
    h(`loading`);
    _(null);
    try {
      let {
        digest: r
      } = await L(e, t, n);
      we({
        hash: r,
        from: `SUI`,
        to: `LOFI`,
        fromAmount: Xo(e.quote.amountIn),
        toAmount: Xo(e.quote.amountOut),
        timestamp: Date.now(),
        status: `success`
      });
      h(`success`);
      ue.success(`Swap successful! Transaction: ${r.slice(0, 8)}...`);
      d(``);
      oe(() => h(`idle`), 2000);
      le.current = setTimeout(be, 3000);
    } catch (t) {
      if (t instanceof Co) {
        we({
          hash: t.digest,
          from: `SUI`,
          to: `LOFI`,
          fromAmount: Xo(e.quote.amountIn),
          toAmount: Xo(e.quote.amountOut),
          timestamp: Date.now(),
          status: `failed`
        });
      }
      Ee(t, e.quote.amountIn);
    }
  }
  (0, U.useEffect)(() => {
    O.current = () => void De();
  });
  function ke() {
    if (me === undefined) {
      return;
    }
    let e = me > 20000000n ? me - tt : 0n;
    d(it(e, {
      maxFraction: 9
    }));
    Te();
  }
  function Ae(e) {
    p(e);
    Te();
  }
  let je = M === null ? `` : z ? Xo(z.amountOut) : F.isError ? `---` : ``;
  let Me = !!o && P.isLoading;
  let Ne = o ? m === `error` ? `Failed - Try Again` : v ? `Confirm in ${(a == null ? undefined : a.name) ?? `your wallet`}` : `Swap` : l ? `Reconnecting...` : `Connect Wallet`;
  const Component24 = `img`;
  const Component25 = `h2`;
  const Component26 = `path`;
  const Component27 = `svg`;
  const Component28 = `button`;
  const Component29 = `div`;
  const Component30 = `label`;
  const Component31 = `button`;
  const Component32 = `div`;
  const Component33 = `input`;
  const Component34 = `img`;
  const Component35 = `span`;
  const Component36 = `div`;
  const Component37 = `div`;
  const Component38 = `div`;
  const Component39 = `div`;
  const Component40 = `label`;
  const Component41 = `div`;
  const Component42 = `div`;
  const Component43 = `div`;
  const Component44 = `div`;
  const Component45 = `input`;
  const Component46 = `img`;
  const Component47 = `span`;
  const Component48 = `div`;
  const Component49 = `div`;
  const Component50 = `div`;
  const Component51 = `div`;
  const Component52 = `span`;
  const Component53 = `button`;
  const Component54 = `div`;
  const Component55 = `input`;
  const Component56 = `span`;
  const Component57 = `div`;
  const Component58 = `div`;
  const Component59 = `div`;
  const Component60 = `span`;
  const Component61 = `span`;
  const Component62 = `div`;
  const Component63 = `div`;
  const Component64 = `span`;
  const Component65 = `animateTransform`;
  const Component66 = `circle`;
  const Component67 = `svg`;
  const Component68 = `span`;
  const Component69 = `path`;
  const Component70 = `svg`;
  const Component71 = `span`;
  const Component72 = `button`;
  const Component73 = `div`;
  const Component74 = `div`;
  const Component75 = `div`;
  const Component76 = `div`;
  return <Component76 id={`lofi-swap-modal`} className={r.shown ? `show` : undefined} style={r.style} {...xe} role={`dialog`} aria-modal={`true`} aria-label={`Lofi Swap`}><Component75 className={`lofi-swap-container`}><Component29 className={`lofi-modal-header`}><Component25><Component24 src={Uo} alt={`LOFI`} className={`lofi-modal-logo`} />{`Lofi Swap`}</Component25><Component28 type={`button`} className={`lofi-modal-close`} aria-label={`Close modal`} onClick={be}><Component27 width={`20`} height={`20`} viewBox={`0 0 20 20`} fill={`none`}><Component26 d={`M15 5L5 15M5 5L15 15`} stroke={`currentColor`} strokeWidth={`2`} strokeLinecap={`round`} /></Component27></Component28></Component29><Component74 className={`lofi-swap-content`}><Component39 className={`lofi-swap-token-section lofi-swap-from${j.error ? ` error` : ``}`}><Component32 className={`lofi-swap-token-header`}><Component30 htmlFor={`lofi-from-amount`}>{`From`}</Component30><$o side={`from`} loading={Me} value={me} symbol={`SUI`}>{o && <Component31 type={`button`} id={`lofi-max-from`} className={`lofi-max-button`} onClick={ke}>{`MAX`}</Component31>}</$o></Component32><Component37 className={`lofi-swap-input-group`}><Component33 ref={T} type={`text`} inputMode={`decimal`} id={`lofi-from-amount`} className={`lofi-swap-input`} placeholder={`0.0`} autoComplete={`off`} autoCapitalize={`off`} spellCheck={false} aria-invalid={j.error ? true : undefined} value={u} onChange={e => {
              d(e.target.value);
              Te();
            }} /><Component36 className={`lofi-token-selector`} id={`lofi-from-token`}><Component34 id={`lofi-from-token-icon`} src={Ho} alt={``} /><Component35 id={`lofi-from-token-symbol`}>{`SUI`}</Component35></Component36></Component37><Component38 className={`lofi-input-value-usd`} id={`lofi-from-value-usd`}>{M !== null && I.data ? Qo(Zo(M) * I.data.SUI) : ``}</Component38></Component39><Component51 className={`lofi-swap-token-section lofi-swap-to`}><Component41 className={`lofi-swap-token-header`}><Component40 htmlFor={`lofi-to-amount`}>{`To`}</Component40><$o side={`to`} loading={Me} value={(n = P.data) == null ? undefined : n.LOFI} symbol={`LOFI`} /></Component41><Component49 className={`lofi-swap-input-group`}><Component44 className={`lofi-quote-loader`} id={`lofi-quote-loader`} style={{
              display: ge ? `block` : `none`
            }}><Component43 className={`lofi-quote-skeleton`}><Component42 className={`lofi-skeleton lofi-skeleton-number`} /></Component43></Component44><Component45 type={`text`} id={`lofi-to-amount`} className={`lofi-swap-input`} placeholder={`0.0`} readOnly={true} tabIndex={-1} value={je} style={ge ? {
              display: `none`
            } : undefined} /><Component48 className={`lofi-token-selector`} id={`lofi-to-token`}><Component46 id={`lofi-to-token-icon`} src={Uo} alt={``} /><Component47 id={`lofi-to-token-symbol`}>{`LOFI`}</Component47></Component48></Component49><Component50 className={`lofi-input-value-usd`} id={`lofi-to-value-usd`}>{z && I.data ? Qo(Zo(z.amountOut) * I.data.LOFI) : ``}</Component50></Component51><Component63 className={`lofi-swap-details`}><Component59 className={`lofi-swap-detail-row`}><Component52>{`Slippage Tolerance`}</Component52><Component58 className={`lofi-slippage-group`}><Component54 className={`lofi-slippage-presets`}>{Wo.map(e => <Component53 type={`button`} className={`lofi-slippage-preset${N === e ? ` active` : ``}`} data-value={e} onClick={() => Ae(String(e))} key={e}>{e}{`%`}</Component53>)}</Component54><Component57 className={`lofi-slippage-input-group`}><Component55 type={`text`} inputMode={`decimal`} id={`lofi-slippage-input`} className={`lofi-slippage-input`} aria-label={`Custom slippage tolerance (%)`} aria-invalid={N === null || undefined} autoComplete={`off`} spellCheck={false} value={f} onChange={e => Ae(e.target.value)} /><Component56>{`%`}</Component56></Component57></Component58></Component59><Component62 className={`lofi-swap-detail-row`} id={`lofi-minimum-received-row`}><Component60>{`Minimum Received`}</Component60><Component61 id={`lofi-minimum-received`}>{he === undefined ? `-` : `${Xo(he)} LOFI`}</Component61></Component62></Component63><Component72 type={`button`} id={`lofi-swap-button`} className={`lofi-swap-button${m === `idle` ? `` : ` ${m}`}`} disabled={o ? !V && !ye : l} onClick={() => void De()}><Component64 className={`lofi-button-text`} style={m === `loading` || m === `success` ? {
            display: `none`
          } : undefined}>{Ne}</Component64><Component68 className={`lofi-button-loader`} style={{
            display: m === `loading` ? `flex` : `none`
          }}><Component67 className={`lofi-spinner`} width={`20`} height={`20`} viewBox={`0 0 20 20`}><Component66 cx={`10`} cy={`10`} r={`8`} stroke={`currentColor`} strokeWidth={`2`} fill={`none`} strokeDasharray={`40`} strokeDashoffset={`10`}><Component65 attributeName={`transform`} type={`rotate`} from={`0 10 10`} to={`360 10 10`} dur={`1s`} repeatCount={`indefinite`} /></Component66></Component67></Component68><Component71 className={`lofi-button-success`} style={{
            display: m === `success` ? `flex` : `none`
          }}><Component70 width={`20`} height={`20`} viewBox={`0 0 20 20`}><Component69 d={`M4 10L8 14L16 6`} stroke={`currentColor`} strokeWidth={`2`} fill={`none`} strokeLinecap={`round`} strokeLinejoin={`round`} /></Component70></Component71></Component72><Component73 ref={Ce} id={`lofi-swap-message`} className={H ? `lofi-swap-message lofi-swap-message-${H.type}${S ? ` shake` : ``}` : `lofi-swap-message`} style={{
          display: H ? `block` : `none`
        }} role={(H == null ? undefined : H.type) === `error` ? `alert` : undefined}>{H == null ? undefined : H.text}</Component73><Vo items={b} onClear={() => x([])} /></Component74></Component75></Component76>;
}
export { es as default };