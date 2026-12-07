"use strict";

(function (__c0, __c1) {
  "use strict";

  (function () {
    function Jn(e, r, t, n, a, u, l) {
      try {
        var d = e[u](l);
        var f = d.value;
      } catch (s) {
        t(s);
        return;
      }
      if (d.done) {
        r(f);
      } else {
        Promise.resolve(f).then(n, a);
      }
    }
    function jn(e) {
      return function () {
        var r = this;
        var t = arguments;
        return new Promise(function (n, a) {
          var u = e.apply(r, t);
          function l(f) {
            Jn(u, n, a, l, d, "next", f);
          }
          function d(f) {
            Jn(u, n, a, l, d, "throw", f);
          }
          l(undefined);
        });
      };
    }
    function re(e, r, t) {
      if (r in e) {
        Object.defineProperty(e, r, {
          value: t,
          enumerable: true,
          configurable: true,
          writable: true
        });
      } else {
        e[r] = t;
      }
      return e;
    }
    function w(e, r) {
      "@swc/helpers - instanceof";

      if (r != null && typeof Symbol != "undefined" && r[Symbol.hasInstance]) {
        return !!r[Symbol.hasInstance](e);
      } else {
        return e instanceof r;
      }
    }
    function ke(e) {
      for (var r = 1; r < arguments.length; r++) {
        var t = arguments[r] ?? {};
        var n = Object.keys(t);
        if (typeof Object.getOwnPropertySymbols == "function") {
          n = n.concat(Object.getOwnPropertySymbols(t).filter(function (a) {
            return Object.getOwnPropertyDescriptor(t, a).enumerable;
          }));
        }
        n.forEach(function (a) {
          re(e, a, t[a]);
        });
      }
      return e;
    }
    function Ji(e, r) {
      var t = Object.keys(e);
      if (Object.getOwnPropertySymbols) {
        var n = Object.getOwnPropertySymbols(e);
        if (r) {
          n = n.filter(function (a) {
            return Object.getOwnPropertyDescriptor(e, a).enumerable;
          });
        }
        t.push.apply(t, n);
      }
      return t;
    }
    function Ir(e, r) {
      r = r ?? {};
      if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(e, Object.getOwnPropertyDescriptors(r));
      } else {
        Ji(Object(r)).forEach(function (t) {
          Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
        });
      }
      return e;
    }
    function Kn(e) {
      if (Array.isArray(e)) {
        return e;
      }
    }
    function zn(e, r) {
      var t = e == null ? null : typeof Symbol != "undefined" && e[Symbol.iterator] || e["@@iterator"];
      if (t != null) {
        var n = [];
        var a = true;
        var u = false;
        var l;
        var d;
        try {
          for (t = t.call(e); !(a = (l = t.next()).done) && (n.push(l.value), !r || n.length !== r); a = true);
        } catch (f) {
          u = true;
          d = f;
        } finally {
          try {
            if (!a && t.return != null) {
              t.return();
            }
          } finally {
            if (u) {
              throw d;
            }
          }
        }
        return n;
      }
    }
    function Gn() {
      throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function wr(e, r) {
      if (r == null || r > e.length) {
        r = e.length;
      }
      for (var t = 0, n = new Array(r); t < r; t++) {
        n[t] = e[t];
      }
      return n;
    }
    function Zr(e, r) {
      if (e) {
        if (typeof e == "string") {
          return wr(e, r);
        }
        var t = Object.prototype.toString.call(e).slice(8, -1);
        if (t === "Object" && e.constructor) {
          t = e.constructor.name;
        }
        if (t === "Map" || t === "Set") {
          return Array.from(t);
        }
        if (t === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)) {
          return wr(e, r);
        }
      }
    }
    function ar(e, r) {
      return Kn(e) || zn(e, r) || Zr(e, r) || Gn();
    }
    function Xn(e) {
      if (Array.isArray(e)) {
        return wr(e);
      }
    }
    function Yn(e) {
      if (typeof Symbol != "undefined" && e[Symbol.iterator] != null || e["@@iterator"] != null) {
        return Array.from(e);
      }
    }
    function Qn() {
      throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
    }
    function te(e) {
      return Xn(e) || Yn(e) || Zr(e) || Qn();
    }
    function $n(e, r) {
      var t;
      var n;
      var a;
      var u = {
        label: 0,
        sent: function () {
          if (a[0] & 1) {
            throw a[1];
          }
          return a[1];
        },
        trys: [],
        ops: []
      };
      var l = Object.create((typeof Iterator == "function" ? Iterator : Object).prototype);
      var d = Object.defineProperty;
      d(l, "next", {
        value: f(0)
      });
      d(l, "throw", {
        value: f(1)
      });
      d(l, "return", {
        value: f(2)
      });
      if (typeof Symbol == "function") {
        d(l, Symbol.iterator, {
          value: function () {
            return this;
          }
        });
      }
      return l;
      function f(m) {
        return function (T) {
          return s([m, T]);
        };
      }
      function s(m) {
        if (t) {
          throw new TypeError("Generator is already executing.");
        }
        while (l && (l = 0, m[0] && (u = 0)), u) {
          try {
            t = 1;
            if (n && (a = m[0] & 2 ? n.return : m[0] ? n.throw || ((a = n.return) && a.call(n), 0) : n.next) && !(a = a.call(n, m[1])).done) {
              return a;
            }
            n = 0;
            if (a) {
              m = [m[0] & 2, a.value];
            }
            switch (m[0]) {
              case 0:
              case 1:
                a = m;
                break;
              case 4:
                u.label++;
                return {
                  value: m[1],
                  done: false
                };
              case 5:
                u.label++;
                n = m[1];
                m = [0];
                continue;
              case 7:
                m = u.ops.pop();
                u.trys.pop();
                continue;
              default:
                a = u.trys;
                if (!(a = a.length > 0 && a[a.length - 1]) && (m[0] === 6 || m[0] === 2)) {
                  u = 0;
                  continue;
                }
                if (m[0] === 3 && (!a || m[1] > a[0] && m[1] < a[3])) {
                  u.label = m[1];
                  break;
                }
                if (m[0] === 6 && u.label < a[1]) {
                  u.label = a[1];
                  a = m;
                  break;
                }
                if (a && u.label < a[2]) {
                  u.label = a[2];
                  u.ops.push(m);
                  break;
                }
                if (a[2]) {
                  u.ops.pop();
                }
                u.trys.pop();
                continue;
            }
            m = r.call(e, u);
          } catch (T) {
            m = [6, T];
            n = 0;
          } finally {
            t = a = 0;
          }
        }
        if (m[0] & 5) {
          throw m[1];
        }
        return {
          value: m[0] ? m[1] : undefined,
          done: true
        };
      }
    }
    function W(e) {
      "@swc/helpers - typeof";

      if (e && typeof Symbol != "undefined" && e.constructor === Symbol) {
        return "symbol";
      } else {
        return typeof e;
      }
    }
    var et = "cf-chl-widget-";
    var J = "cloudflare-challenge";
    var Zn = ".cf-turnstile";
    var ea = ".cf-challenge";
    var ra = ".g-recaptcha";
    var ta = "cf-turnstile-response";
    var na = "g-recaptcha-response";
    var ir = 30000;
    var Rr = 180000;
    var aa = 10000;
    var ia = 8000;
    var oa = 3600000;
    var Ft = "private-token";
    var ua = 300;
    var la = 10;
    var ca = 200100;
    var da = 200500;
    var sa = 300020;
    var rt = 300030;
    var tt = 300031;
    var fa = 3;
    var pa = 500;
    var va = 500;
    var Le = "";
    var Ht = "_cftscs_";
    var ma = 512;
    var de = function (e) {
      e.Managed = "managed";
      e.NonInteractive = "non-interactive";
      e.Invisible = "invisible";
      return e;
    }({});
    var ne = function (e) {
      e.Normal = "normal";
      e.Compact = "compact";
      e.Invisible = "invisible";
      e.Flexible = "flexible";
      return e;
    }({});
    var nt = function (e) {
      e.Auto = "auto";
      e.Light = "light";
      e.Dark = "dark";
      return e;
    }({});
    var at = function (e) {
      e.Verifying = "verifying";
      e.VerifyingHavingTroubles = "verifying-having-troubles";
      e.VerifyingOverrun = "verifying-overrun";
      e.FailureWoHavingTroubles = "failure-wo-having-troubles";
      e.FailureHavingTroubles = "failure-having-troubles";
      e.FailureFeedback = "failure-feedback";
      e.FailureFeedbackCode = "failure-feedback-code";
      e.ExpiredNeverRefresh = "expired-never-refresh";
      e.ExpiredManualRefresh = "expired-manual-refresh";
      e.TimeoutNeverRefresh = "timeout-never-refresh";
      e.TimeoutManualRefresh = "timeout-manual-refresh";
      e.InteractivityRequired = "interactivity-required";
      e.UnsupportedBrowser = "unsupported-browser";
      e.TimeCheckCachedWarning = "time-check-cached-warning";
      e.InvalidDomain = "invalid-domain";
      return e;
    }({});
    var it = function (e) {
      e.Never = "never";
      e.Auto = "auto";
      return e;
    }({});
    var or = function (e) {
      e.Never = "never";
      e.Manual = "manual";
      e.Auto = "auto";
      return e;
    }({});
    var Ar = function (e) {
      e.Never = "never";
      e.Manual = "manual";
      e.Auto = "auto";
      return e;
    }({});
    var oe = function (e) {
      e.Always = "always";
      e.Execute = "execute";
      e.InteractionOnly = "interaction-only";
      return e;
    }({});
    var Or = function (e) {
      e.Render = "render";
      e.Execute = "execute";
      return e;
    }({});
    var Cr = function (e) {
      e.Execute = "execute";
      return e;
    }({});
    var ae = function (e) {
      e.New = "new";
      e.CrashedRetry = "crashed_retry";
      e.FailureRetry = "failure_retry";
      e.StaleExecute = "stale_execute";
      e.AutoExpire = "auto_expire";
      e.AutoTimeout = "auto_timeout";
      e.ManualRefresh = "manual_refresh";
      e.Api = "api";
      e.CheckDelays = "check_delays";
      e.UpgradeReload = "upgrade_reload";
      e.TimeCheckCachedWarningAux = "time_check_cached_warning_aux";
      e.JsCookiesMissingAux = "js_cookies_missing_aux";
      e.RedirectingTextOverrun = "redirecting_text_overrun";
      return e;
    }({});
    function Vt(r, t = 3) {
      if (r.length > t) {
        return r.slice(0, t);
      } else {
        return r;
      }
    }
    function _a(e) {
      if (!e) {
        return "-";
      }
      function r(n, a) {
        if (!n || n.tagName === "BODY") {
          return a;
        }
        var u = 1;
        for (var l = n.previousElementSibling; l;) {
          if (l.tagName === n.tagName) {
            u++;
          }
          l = l.previousElementSibling;
        }
        var d = Vt(n.tagName.toLowerCase());
        var f = `${d}[${u}]`;
        return r(n.parentElement, `/${f}${a}`);
      }
      return r(e, "");
    }
    function ba(e) {
      if (!e) {
        return "";
      }
      var r = e.getBoundingClientRect();
      return `${r.top}|${r.right}`;
    }
    var ji = {
      button: "b",
      checkbox: "c",
      email: "e",
      hidden: "h",
      number: "n",
      password: "p",
      radio: "r",
      select: "sl",
      submit: "s",
      text: "t",
      textarea: "ta"
    };
    function Ki(e) {
      return w(e, HTMLInputElement) || w(e, HTMLSelectElement) || w(e, HTMLTextAreaElement) || w(e, HTMLButtonElement);
    }
    function Bt(e) {
      return te(e.querySelectorAll("input, select, textarea, button")).filter(Ki);
    }
    function ga(e) {
      return te(e.querySelectorAll("a")).filter(function (r) {
        return w(r, HTMLAnchorElement);
      });
    }
    function Ea(e) {
      if (!e) {
        return "";
      }
      var t = e.closest("form");
      if (!t) {
        return "nf";
      }
      var n = Bt(t);
      var a = n.slice(0, 20).map(function (l) {
        return ji[l.type] ?? "-";
      }).join("");
      var u = [`m:${t.getAttribute("method") ?? ""}`, `f:${n.length}`, a].join("|");
      return u;
    }
    var qt = "c";
    var Jt = "cp";
    var jt = "ct";
    var Kt = "l";
    var zt = "nl";
    var Wt = "n";
    var Gt = "r";
    var Xt = "s";
    var zi = "u";
    var Yt = "up";
    var Gi = "c";
    var Xi = "f";
    var Ut = "n";
    var Yi = "d";
    var Qi = "g";
    var ut = "n";
    var $i = "x";
    var Zi = "p";
    var eo = "b";
    var ro = "c";
    var to = "e";
    var lt = "n";
    var no = "s";
    var ur = 20;
    var ao = 512;
    var ha = 99;
    var Ee;
    Ee = {};
    re(Ee, qt, [2071475277, 2531075807, 2087764529, 2650702126, 897792407, 1900861264, 193440998, 181887339]);
    re(Ee, Jt, [3710748438, 194507255, 2123698751, 2088097853]);
    re(Ee, jt, [3716925445, 1236122734, 1917612522]);
    re(Ee, Kt, [173246534, 1422232710, 2984385681, 2172846769]);
    re(Ee, zt, [517084052, 3937470477]);
    re(Ee, Gt, [194507792, 1354128738, 1385023551]);
    re(Ee, Xt, [2172845875, 2984384787, 2901189036, 3027005952, 2088000679]);
    re(Ee, Yt, [1759493702, 1322218894]);
    var io = Ee;
    function Ve(e) {
      return io[e] ?? [];
    }
    function ue(e) {
      return (e ?? "").slice(0, ao).toLowerCase();
    }
    function qe(e) {
      return Qt(e);
    }
    function oo(e) {
      var r = [];
      var t = "";
      for (var n = 0; n < e.length; n++) {
        var a = e.charCodeAt(n);
        var u = a >= 97 && a <= 122 || a >= 48 && a <= 57;
        if (u) {
          t += e.charAt(n);
          continue;
        }
        if (t.length > 0) {
          r.push(t);
          t = "";
        }
      }
      if (t.length > 0) {
        r.push(t);
      }
      var l = new Set();
      for (var d = 0; d < r.length; d++) {
        l.add(qe(r[d]));
        if (d + 1 < r.length) {
          l.add(qe(`${r[d]} ${r[d + 1]}`));
        }
      }
      return l;
    }
    function Be(e, r) {
      return r.some(function (t) {
        return e.has(t);
      });
    }
    function ot(e) {
      if (e > ha) {
        return `${ha}+`;
      } else {
        return String(e);
      }
    }
    function ct(e) {
      if (w(e, HTMLSelectElement)) {
        return "sl";
      }
      if (w(e, HTMLTextAreaElement)) {
        return "ta";
      }
      if (w(e, HTMLButtonElement)) {
        var r = qe(e.type);
        if (r === 2139762449) {
          return "s";
        } else if (r === 194507792) {
          return "rs";
        } else {
          return "b";
        }
      }
      switch (qe(e.type)) {
        case 1516724467:
          return "b";
        case 2071469654:
          return "c";
        case 165454089:
          return "e";
        case 2087597251:
          return "f";
        case 1576159471:
          return "h";
        case 1682699846:
          return "n";
        case 1569157018:
          return "p";
        case 194663892:
          return "r";
        case 2158674347:
          return "se";
        case 2139762449:
          return "s";
        case 193421944:
          return "tel";
        case 193422222:
          return "u";
        default:
          return "t";
      }
    }
    function uo(e) {
      var r = e.getAttribute("action");
      if (r === null || r === "") {
        return to;
      }
      try {
        if (new URL(r, window.location.href).origin === window.location.origin) {
          return no;
        } else {
          return ro;
        }
      } catch (t) {
        return eo;
      }
    }
    function lo(e) {
      var r = e.getAttribute("method");
      var t = ue(r === null || r === "" ? "get" : r);
      var n = qe(t);
      if (n === 193411891) {
        return Qi;
      } else if (n === 2088097853) {
        return Zi;
      } else if (n === 1125889741) {
        return Yi;
      } else {
        return $i;
      }
    }
    function Ta(e) {
      if (e === null || e === "") {
        return "";
      }
      try {
        return new URL(e, window.location.href).pathname;
      } catch (r) {
        return "";
      }
    }
    function xa(e) {
      var r = [];
      var t = true;
      var n = false;
      var a = undefined;
      try {
        for (var u = e.attributes[Symbol.iterator](), l; !(t = (l = u.next()).done); t = true) {
          var d = l.value;
          if ([2203664931, 2087944093, 2087876002, 5861160, 247325877, 3566271494].indexOf(qe(d.name)) !== -1) {
            r.push(ue(d.value));
          }
        }
      } catch (f) {
        n = true;
        a = f;
      } finally {
        try {
          if (!t && u.return != null) {
            u.return();
          }
        } finally {
          if (n) {
            throw a;
          }
        }
      }
      if (w(e, HTMLButtonElement)) {
        r.push(ue(e.value), ue(e.textContent));
      } else if (w(e, HTMLInputElement) && [1516724467, 2139762449].indexOf(qe(e.type)) !== -1) {
        r.push(ue(e.value));
      }
      return r;
    }
    function co(e, r) {
      var t = [];
      var n = Ta(e.getAttribute("action"));
      t.push(ue(e.getAttribute("id")), ue(e.getAttribute("class")), ue(e.getAttribute("name")), ue(n));
      var a = true;
      var u = false;
      var l = undefined;
      try {
        for (var d = r.slice(0, ur)[Symbol.iterator](), f; !(a = (f = d.next()).done); a = true) {
          var s = f.value;
          var m;
          (m = t).push.apply(m, te(xa(s)));
        }
      } catch (I) {
        u = true;
        l = I;
      } finally {
        try {
          if (!a && d.return != null) {
            d.return();
          }
        } finally {
          if (u) {
            throw l;
          }
        }
      }
      var T = true;
      var S = false;
      var O = undefined;
      try {
        for (var _ = te(e.querySelectorAll("label")).slice(0, ur)[Symbol.iterator](), A; !(T = (A = _.next()).done); T = true) {
          var P = A.value;
          t.push(ue(P.textContent));
        }
      } catch (I) {
        S = true;
        O = I;
      } finally {
        try {
          if (!T && _.return != null) {
            _.return();
          }
        } finally {
          if (S) {
            throw O;
          }
        }
      }
      return t.join(" ");
    }
    function so(e, r, t) {
      var n = [];
      n.push(ue(e.getAttribute("id")), ue(e.getAttribute("class")));
      var a = true;
      var u = false;
      var l = undefined;
      try {
        for (var d = r.slice(0, ur)[Symbol.iterator](), f; !(a = (f = d.next()).done); a = true) {
          var s = f.value;
          var m;
          (m = n).push.apply(m, te(xa(s)));
        }
      } catch (M) {
        u = true;
        l = M;
      } finally {
        try {
          if (!a && d.return != null) {
            d.return();
          }
        } finally {
          if (u) {
            throw l;
          }
        }
      }
      var T = true;
      var S = false;
      var O = undefined;
      try {
        for (var _ = t.slice(0, ur)[Symbol.iterator](), A; !(T = (A = _.next()).done); T = true) {
          var P = A.value;
          var I = Ta(P.getAttribute("href"));
          n.push(ue(P.textContent), ue(I));
        }
      } catch (M) {
        S = true;
        O = M;
      } finally {
        try {
          if (!T && _.return != null) {
            _.return();
          }
        } finally {
          if (S) {
            throw O;
          }
        }
      }
      return n.join(" ");
    }
    function Sa(e, r) {
      var t = false;
      var n = false;
      var a = false;
      var u = 0;
      var l = true;
      var d = false;
      var f = undefined;
      try {
        for (var s = e[Symbol.iterator](), m; !(l = (m = s.next()).done); l = true) {
          var T = m.value;
          if (w(T, HTMLTextAreaElement)) {
            a = true;
            continue;
          }
          if (w(T, HTMLInputElement)) {
            var S = qe(T.type);
            if (S === 165454089) {
              t = true;
            } else if (S === 2087597251) {
              n = true;
            } else if (S === 1569157018) {
              u++;
            }
          }
        }
      } catch (I) {
        d = true;
        f = I;
      } finally {
        try {
          if (!l && s.return != null) {
            s.return();
          }
        } finally {
          if (d) {
            throw f;
          }
        }
      }
      var O = u > 0;
      var _ = oo(r);
      var A = Be(_, Ve(Kt));
      var P = Be(_, Ve(Gt));
      if (P && !A && (t || O)) {
        return Gt;
      } else if (O && u <= 1 && A) {
        return Kt;
      } else if (O && (u > 1 || Be(_, Ve(Xt)))) {
        return Xt;
      } else if (Be(_, Ve(qt))) {
        return qt;
      } else if (n || Be(_, Ve(Yt))) {
        return Yt;
      } else if (a && Be(_, Ve(Jt))) {
        return Jt;
      } else if (Be(_, Ve(jt))) {
        return jt;
      } else if (t && Be(_, Ve(zt))) {
        return zt;
      } else {
        return zi;
      }
    }
    function kr(e, r, t, n, a, u, l, d) {
      return [e, r, t, ot(n), ot(a), ot(u), ot(l), d].join("|");
    }
    function ya(e, r) {
      return r.filter(function (t) {
        return e.contains(t);
      });
    }
    function fo(e, r, t) {
      var n = r.filter(function (l) {
        return w(l, HTMLInputElement) && l.type === "hidden";
      }).length;
      var a = r.filter(function (l) {
        return w(l, HTMLButtonElement) || ct(l) === "s";
      }).length;
      var u = r.slice(0, ur).map(ct).join(",");
      return {
        pac: Sa(r, so(e, r, t)),
        pad: kr(Gi, ut, lt, r.length, n, a, t.length, u)
      };
    }
    function Ia(e) {
      if (!e) {
        return {
          pac: Wt,
          pad: kr(Ut, ut, lt, 0, 0, 0, 0, "")
        };
      }
      var r = e.closest("form");
      if (!r) {
        var t = [];
        for (var n = e.parentElement, a = 0; n && n !== document.body && a < 5; n = n.parentElement, a++) {
          t.push(n);
        }
        if (t.length === 0) {
          return {
            pac: Wt,
            pad: kr(Ut, ut, lt, 0, 0, 0, 0, "")
          };
        }
        var u = t[t.length - 1];
        var l = Bt(u).filter(function (k) {
          return !e.contains(k);
        });
        var d = ga(u).filter(function (k) {
          return !e.contains(k);
        });
        var f = null;
        var s = true;
        var m = false;
        var T = undefined;
        try {
          for (var S = t[Symbol.iterator](), O; !(s = (O = S.next()).done); s = true) {
            var _ = O.value;
            var A = ya(_, l);
            var P = ya(_, d);
            if (A.length > 0 || P.length > 0) {
              f = fo(_, A, P);
              break;
            }
          }
        } catch (k) {
          m = true;
          T = k;
        } finally {
          try {
            if (!s && S.return != null) {
              S.return();
            }
          } finally {
            if (m) {
              throw T;
            }
          }
        }
        if (f !== null) {
          return f;
        } else {
          return {
            pac: Wt,
            pad: kr(Ut, ut, lt, 0, 0, 0, 0, "")
          };
        }
      }
      var I = Bt(r);
      var M = I.filter(function (k) {
        return w(k, HTMLInputElement) && k.type === "hidden";
      }).length;
      var C = I.filter(function (k) {
        return w(k, HTMLButtonElement) || ct(k) === "s";
      }).length;
      var j = ga(r).length;
      var U = I.slice(0, ur).map(ct).join(",");
      return {
        pac: Sa(I, co(r, I)),
        pad: kr(Xi, lo(r), uo(r), I.length, M, C, j, U)
      };
    }
    function po(e) {
      if (w(e, Element)) {
        return e;
      } else {
        return e.parentElement;
      }
    }
    function vo(e) {
      return "querySelectorAll" in e;
    }
    function wa(e, r) {
      var t;
      var n = r == null ? undefined : r.shouldIgnoreElement;
      if (n !== undefined) {
        var a = w(e, Element) ? [e] : [];
        (t = a).push.apply(t, te(e.querySelectorAll("*")));
        var u = new Set();
        var l;
        var d = true;
        var f = false;
        var s = undefined;
        try {
          for (var m = a[Symbol.iterator](), T; !(d = (T = m.next()).done); d = true) {
            var S = T.value;
            if (l !== undefined) {
              if (l.contains(S)) {
                u.add(S);
                continue;
              }
              l = undefined;
            }
            if (n(S)) {
              u.add(S);
              l = S;
            }
          }
        } catch (O) {
          f = true;
          s = O;
        } finally {
          try {
            if (!d && m.return != null) {
              m.return();
            }
          } finally {
            if (f) {
              throw s;
            }
          }
        }
        return u;
      }
    }
    function Ra(e, r) {
      var t = po(e);
      if (t === null || r === undefined) {
        return false;
      } else {
        return r.has(t);
      }
    }
    function Aa(e, r) {
      var t = wa(e, r);
      return te(e.querySelectorAll("*")).filter(function (n) {
        return !Ra(n, t);
      }).length;
    }
    function Oa(e, r, t, n) {
      for (var a = "", u = vo(e) ? wa(e, n) : undefined, l = document.createNodeIterator(e, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT), d = l.nextNode(); d !== null && a.length < t;) {
        if (!Ra(d, u)) {
          var f = 0;
          for (var s = d; s !== null && s !== e;) {
            f++;
            s = s.parentNode;
          }
          if (f <= r) {
            if (w(d, Element)) {
              var m = d;
              a += Vt(m.tagName.toLowerCase());
              var T = true;
              var S = false;
              var O = undefined;
              try {
                for (var _ = m.attributes[Symbol.iterator](), A; !(T = (A = _.next()).done); T = true) {
                  var P = A.value;
                  var I;
                  if ((n == null || (I = n.shouldIgnoreAttribute) === null || I === undefined ? undefined : I.call(n, m, P)) !== true) {
                    a += `_${Vt(P.name, 2)}`;
                  }
                }
              } catch (M) {
                S = true;
                O = M;
              } finally {
                try {
                  if (!T && _.return != null) {
                    _.return();
                  }
                } finally {
                  if (S) {
                    throw O;
                  }
                }
              }
              a += ">";
            } else if (d.nodeType === Node.TEXT_NODE) {
              a += "-t";
            }
          }
        }
        d = l.nextNode();
      }
      return a.slice(0, t);
    }
    function Qt(e) {
      if (typeof e != "string") {
        throw new TypeError(`djb2: expected string, got ${typeof e == "undefined" ? "undefined" : W(e)}`);
      }
      var r = 5381;
      for (var t = 0; t < e.length; t++) {
        var n = e.charCodeAt(t);
        r = r * 33 ^ n;
      }
      return r >>> 0;
    }
    function Ye(e) {
      Ye = Object.setPrototypeOf ? Object.getPrototypeOf : function (t) {
        return t.__proto__ || Object.getPrototypeOf(t);
      };
      return Ye(e);
    }
    function Lr() {
      try {
        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
      } catch (r) {}
      return (Lr = function () {
        return !!e;
      })();
    }
    function Ca(e) {
      if (e === undefined) {
        throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
      }
      return e;
    }
    function ka(e, r) {
      if (r && (W(r) === "object" || typeof r == "function")) {
        return r;
      } else {
        return Ca(e);
      }
    }
    function La(e, r, t) {
      r = Ye(r);
      return ka(e, Lr() ? Reflect.construct(r, t || [], Ye(e).constructor) : r.apply(e, t));
    }
    function Ma(e, r) {
      if (!w(e, r)) {
        throw new TypeError("Cannot call a class as a function");
      }
    }
    function Je(e, r) {
      Je = Object.setPrototypeOf || function (n, a) {
        n.__proto__ = a;
        return n;
      };
      return Je(e, r);
    }
    function Na(e, r) {
      if (typeof r != "function" && r !== null) {
        throw new TypeError("Super expression must either be null or a function");
      }
      e.prototype = Object.create(r && r.prototype, {
        constructor: {
          value: e,
          writable: true,
          configurable: true
        }
      });
      if (r) {
        Je(e, r);
      }
    }
    function Mr(e, r, t) {
      if (Lr()) {
        Mr = Reflect.construct;
      } else {
        Mr = function (a, u, l) {
          var d = [null];
          d.push.apply(d, u);
          var f = Function.bind.apply(a, d);
          var s = new f();
          if (l) {
            Je(s, l.prototype);
          }
          return s;
        };
      }
      return Mr.apply(null, arguments);
    }
    function Pa(e) {
      return Function.toString.call(e).indexOf("[native code]") !== -1;
    }
    function dt(e) {
      var r = typeof Map == "function" ? new Map() : undefined;
      dt = function (n) {
        if (n === null || !Pa(n)) {
          return n;
        }
        if (typeof n != "function") {
          throw new TypeError("Super expression must either be null or a function");
        }
        if (typeof r != "undefined") {
          if (r.has(n)) {
            return r.get(n);
          }
          r.set(n, a);
        }
        function a() {
          return Mr(n, arguments, Ye(this).constructor);
        }
        a.prototype = Object.create(n.prototype, {
          constructor: {
            value: a,
            enumerable: false,
            writable: true,
            configurable: true
          }
        });
        return Je(a, n);
      };
      return dt(e);
    }
    var Da = function (e) {
      "use strict";

      Na(r, e);
      function r(t, n) {
        Ma(this, r);
        var a;
        a = La(this, r, [t]);
        re(a, "code", undefined);
        a.name = "TurnstileError";
        a.code = n;
        return a;
      }
      return r;
    }(dt(Error));
    var mo = RegExp("^https:\\/\\/(?:challenges(?:\\.fed)?\\.cloudflare\\.com|challenges\\.cloudflare-cn\\.com)\\/turnstile\\/v0(?:\\/.*)?\\/api\\.js", "u");
    var Jl = RegExp("\\/turnstile\\/v0(?:\\/.*)?\\/api\\.js", "u");
    function x(e, r) {
      var t = `[Cloudflare Turnstile] ${e}.`;
      throw new Da(t, r);
    }
    function R(e) {
      console.warn(`[Cloudflare Turnstile] ${e}`);
    }
    function Fa(e, r) {
      try {
        return r();
      } catch (t) {
        try {
          R(`Uncaught error in ${e}: ${String(t)}`);
        } catch (n) {}
        return;
      }
    }
    function Me(e, r) {
      if (r !== undefined) {
        return function () {
          for (var t = arguments.length, n = new Array(t), a = 0; a < t; a++) {
            n[a] = arguments[a];
          }
          Fa(e, function () {
            r.apply(undefined, te(n));
          });
        };
      }
    }
    function $t(e) {
      if (e !== undefined) {
        return function (r) {
          return Fa("error-callback", function () {
            return e(r);
          }) === true;
        };
      }
    }
    function Nr(e) {
      if (e.startsWith(et)) {
        return e.slice(et.length);
      } else {
        return null;
      }
    }
    function Q(e) {
      return `${et}${e}`;
    }
    function lr(e, r) {
      var t = true;
      var n = false;
      var a = undefined;
      try {
        for (var u = Object.getOwnPropertySymbols(e)[Symbol.iterator](), l; !(t = (l = u.next()).done); t = true) {
          var d = l.value;
          var f = Object.getOwnPropertyDescriptor(e, d);
          var s = f === undefined ? undefined : Reflect.get(f, "value");
          if (r(s)) {
            return s;
          }
        }
      } catch (m) {
        n = true;
        a = m;
      } finally {
        try {
          if (!t && u.return != null) {
            u.return();
          }
        } finally {
          if (n) {
            throw a;
          }
        }
      }
    }
    function Pr() {
      var e = mo;
      var r = document.currentScript;
      if (w(r, HTMLScriptElement) && e.test(r.src)) {
        return r;
      }
      var t = document.querySelectorAll("script");
      var n = true;
      var a = false;
      var u = undefined;
      try {
        for (var l = t[Symbol.iterator](), d; !(n = (d = l.next()).done); n = true) {
          var f = d.value;
          if (w(f, HTMLScriptElement) && e.test(f.src)) {
            return f;
          }
        }
      } catch (s) {
        a = true;
        u = s;
      } finally {
        try {
          if (!n && l.return != null) {
            l.return();
          }
        } finally {
          if (a) {
            throw u;
          }
        }
      }
    }
    function Ha() {
      var e = Pr();
      if (e === undefined) {
        x("Could not find Turnstile valid script tag, some features may not be available", 43777);
      }
      var r = e.src;
      var t;
      try {
        t = new URL(r);
      } catch (u) {
        x("Could not parse Turnstile script tag URL", 43777);
      }
      var n = {
        loadedAsync: false,
        params: new URLSearchParams(),
        src: r,
        url: t
      };
      if (e.async || e.defer) {
        n.loadedAsync = true;
      }
      var a = r.split("?");
      if (a.length > 1) {
        n.params = new URLSearchParams(a[1]);
      }
      return n;
    }
    function $() {
      return Date.now();
    }
    function st(e) {
      if (e != null && e.iframeHost) {
        e.iframeHost.remove();
      }
    }
    var Dr = 1;
    var Fr = 2;
    var Ne = 0;
    var Qe = 1;
    var cr = 2;
    var je = 0;
    var dr = 1;
    var Ke = 2;
    var Wa = Symbol();
    function ft(e, r) {
      Object.defineProperty(e, Wa, {
        configurable: true,
        enumerable: false,
        value: r
      });
    }
    function Ua(e, r) {
      var t = Object.getOwnPropertyDescriptor(e, Wa);
      var n = t === undefined ? undefined : Reflect.get(t, "value");
      if (r(n)) {
        return n;
      } else {
        return lr(e, r);
      }
    }
    function go(e) {
      return Array.isArray(e) && e.length === 3 && (typeof e[0] == "string" || e[0] === undefined) && (typeof e[1] == "boolean" || e[1] === undefined) && typeof e[2] == "boolean";
    }
    function ho(e) {
      return Array.isArray(e) && e.length === 3 && (typeof e[0] == "string" || e[0] === undefined) && (e[1] === Dr || e[1] === Fr || e[1] === undefined) && typeof e[2] == "boolean";
    }
    function sr(e) {
      var r = Ua(e, go);
      if (r !== undefined) {
        ft(e, r);
        return r;
      }
      var t = [undefined, undefined, false];
      ft(e, t);
      return t;
    }
    function fr(e) {
      var r = Ua(e, ho);
      if (r !== undefined) {
        ft(e, r);
        return r;
      }
      var t = [undefined, undefined, false];
      ft(e, t);
      return t;
    }
    function Hr(e, r) {
      var t = fr(e);
      var n = t[je];
      if (t[Ke] && n !== undefined && n !== "") {
        return n;
      } else {
        return r;
      }
    }
    var Va = function (e) {
      e.Failure = "failure";
      e.Verifying = "verifying";
      e.Overrunning = "overrunning";
      e.TimeCheckCachedWarning = "timecheckcachedwarning";
      e.UnsupportedBrowser = "unsupportedbrowser";
      e.InvalidDomain = "invaliddomain";
      e.InvalidSitekey = "invalidsitekey";
      e.Custom = "custom";
      return e;
    }({});
    var pt = ".";
    function pe(e, r) {
      if (r.kills === undefined) {
        return false;
      } else {
        return `${pt}${r.kills}${pt}`.includes(`${pt}${e}${pt}`);
      }
    }
    function pr(e) {
      try {
        return new URL(e, window.location.href).origin;
      } catch (r) {
        return;
      }
    }
    function Zt(e, r, t) {
      if (t === undefined || t === "") {
        if (0) {
          var n;
        }
        return;
      }
      if (e != null) {
        e.postMessage(r, t);
      }
    }
    function ve(e, r, t) {
      Zt(e.contentWindow, r, t);
    }
    var Ba = 16;
    var yo = 1;
    var qa = 0;
    var Ja = 1;
    var ja = 2;
    var Ka = 3;
    var za = 4;
    var Ga = 5;
    var Xa = 6;
    var Ya = 7;
    function _o(e, r) {
      try {
        var t = new Error().stack;
        if (typeof t != "string") {
          return undefined;
        } else {
          return [e, Math.max(0, Math.floor($() - r)), t, yo];
        }
      } catch (n) {
        return;
      }
    }
    function Pe(e, r) {
      return _o(e, r.turnstileLoadInitTimeTsMs);
    }
    function Qa(e) {
      if (e[3] === undefined) {
        return [e[0], e[1], e[2]];
      } else {
        return [e[0], e[1], e[2], e[3]];
      }
    }
    function vr(e) {
      return (e == null ? undefined : e.slice(-Ba).map(Qa)) ?? [];
    }
    function Wr(e, r) {
      if (!r) {
        return false;
      }
      if (e.length > 0) {
        var t = e[e.length - 1];
        if (t[0] === r[0] && t[2] === r[2]) {
          var u = (t[3] ?? 1) + (r[3] ?? 1);
          if (u === t[3]) {
            return false;
          } else {
            t[3] = u;
            return true;
          }
        }
      }
      for (e.push(Qa(r)); e.length > Ba;) {
        e.shift();
      }
      return true;
    }
    function vt(e) {
      return pe("gcs", e);
    }
    function Ur(e, r) {
      if (vt(e)) {
        return false;
      } else {
        return Wr(e.gcs, r);
      }
    }
    function bo(e) {
      var r = vr(e.gcs);
      if (r.length > 0) {
        return r;
      } else {
        return undefined;
      }
    }
    function Vr(e) {
      if (!vt(e)) {
        return bo(e);
      }
    }
    function mt(e, r) {
      if (r.isInitialized) {
        var t = Vr(r);
        if (t) {
          var n = r.shadow.querySelector(`#${Q(e)}`);
          if (n) {
            ve(n, {
              cs: t,
              event: "gcs",
              source: J,
              widgetId: e
            }, r.iframeOrigin);
          }
        }
      }
    }
    function ze(e, r, t) {
      var n = Ur(r, t);
      if (n) {
        mt(e, r);
      }
      return n;
    }
    var ei = 12;
    var Eo = "fivs";
    var To = "tf";
    var $a = "...";
    function _t(e) {
      if (e.iframeHost) {
        return e.iframeHost;
      } else if (e.shadow.host === e.wrapper) {
        return e.wrapper;
      } else {
        return x("Turnstile Initialization Error", 3606);
      }
    }
    function xo(e) {
      return w(e.iframeHost, HTMLDivElement) && e.iframeHost !== e.wrapper;
    }
    function tn(e) {
      return pe(Eo, e);
    }
    function ht(e) {
      if (xo(e)) {
        var r = e.iframeHost;
        var t = e.mode === de.Invisible && !tn(e) ? document.body : e.wrapper;
        if (r.parentNode !== t) {
          t.appendChild(r);
        }
      }
    }
    function ri(e) {
      var r = e.getBoundingClientRect();
      return {
        h: Math.round(r.height),
        w: Math.round(r.width),
        x: Math.round(r.left),
        y: Math.round(r.top)
      };
    }
    function nn(e) {
      return e.w > 0 && e.h > 0 && e.x + e.w > 0 && e.y + e.h > 0 && e.x < window.innerWidth && e.y < window.innerHeight;
    }
    function So(e) {
      if (e.isConnected) {
        return nn(ri(e));
      } else {
        return false;
      }
    }
    function ti(e, r = 80) {
      if (e.length <= r) {
        return e;
      } else {
        return `${e.slice(0, r - $a.length)}${$a}`;
      }
    }
    function an(e, r) {
      if (e) {
        if (e === r.wrapper) {
          return "wrapper";
        } else if (e === r.iframeHost) {
          return "iframe-host";
        } else if (e === r.iframe) {
          return "iframe";
        } else if (e === document.body) {
          return "body";
        } else if (e === document.documentElement) {
          return "document-element";
        } else if (e === r.wrapper.parentElement) {
          return "wrapper-parent";
        } else if (e.contains(r.wrapper) || e.contains(r.iframeHost)) {
          return "ancestor";
        } else {
          return "other";
        }
      } else {
        return null;
      }
    }
    function Za(e) {
      var r = [];
      if (e.style.display === "none") {
        r.push("dn");
      }
      if (e.style.visibility === "hidden" || e.style.visibility === "collapse") {
        r.push(e.style.visibility === "hidden" ? "vh" : "vc");
      }
      var t = Number(e.style.opacity);
      if (Number.isFinite(t) && t <= 0.01) {
        r.push("op");
      }
      if (e.style.contentVisibility === "hidden") {
        r.push("cv");
      }
      return r;
    }
    function Io(e) {
      var r = [];
      if (!e.connected) {
        r.push("dt");
      }
      if (e.rect.w === 0 || e.rect.h === 0) {
        r.push("zs");
      }
      return r;
    }
    function wo(e) {
      if (e === "" || e === "none") {
        return null;
      }
      var r;
      try {
        r = new DOMMatrixReadOnly(e);
      } catch (t) {
        return null;
      }
      if (r.a === 1 && r.b === 0 && r.c === 0 && r.d === 1) {
        return [r.e, r.f];
      } else {
        return null;
      }
    }
    function Ro(e, r, t) {
      for (var n = e, a = 0; n && a < ei;) {
        var u = gt(n, r, t);
        var l = wo(u.style.transform);
        if (l && u.rect.w > 0 && u.rect.h > 0 && !u.inViewport && nn(Ir(ke({}, u.rect), {
          x: u.rect.x - l[0],
          y: u.rect.y - l[1]
        }))) {
          return yt(u, [To]);
        }
        n = n.parentElement;
        a += 1;
      }
      return null;
    }
    function ni(e, r) {
      var n = ri(e);
      var a = window.getComputedStyle(e);
      return {
        connected: e.isConnected,
        element: an(e, r) ?? "unknown",
        inViewport: e.isConnected && nn(n),
        rect: n,
        style: {
          contentVisibility: a.contentVisibility,
          display: a.display,
          opacity: a.opacity,
          position: a.position,
          transform: ti(a.transform),
          visibility: a.visibility
        }
      };
    }
    function ai(e, r) {
      var n = window.getComputedStyle(e);
      return {
        connected: e.isConnected,
        element: an(e, r) ?? "unknown",
        inViewport: false,
        rect: {
          h: 0,
          w: 0,
          x: 0,
          y: 0
        },
        style: {
          contentVisibility: n.contentVisibility,
          display: n.display,
          opacity: n.opacity,
          position: n.position,
          transform: ti(n.transform),
          visibility: n.visibility
        }
      };
    }
    function gt(e, r, t) {
      var n = t.get(e);
      if (n) {
        return n;
      }
      var a = ni(e, r);
      t.set(e, a);
      return a;
    }
    function yt(e, r) {
      if (r.length === 0) {
        return null;
      } else {
        return {
          element: oi(e.element),
          reasons: r
        };
      }
    }
    function ii(e, r, t, n, a = false) {
      var u = Za(r);
      if (!r.connected) {
        u.push("dt");
      }
      if (u.length > 0) {
        return yt(r, u);
      }
      for (var l = e.parentElement, d = 0; l && d < ei;) {
        var f = n == null ? undefined : n.get(l);
        if (!f) {
          f = a ? ai(l, t) : ni(l, t);
          if (n != null) {
            n.set(l, f);
          }
        }
        var s = Za(f);
        if (s.length > 0) {
          return yt(f, s);
        }
        l = l.parentElement;
        d += 1;
      }
      return null;
    }
    function en(e, r, t, n) {
      var a = ii(e, r, t, n);
      if (a) {
        return a;
      }
      if (!r.inViewport) {
        var u = Ro(e, t, n);
        if (u) {
          return u;
        }
      }
      return yt(r, Io(r));
    }
    function Ao(e) {
      if (e.mode === de.Invisible) {
        return {
          expectedHidden: true,
          reason: "mi"
        };
      } else if (e.params.appearance === oe.InteractionOnly) {
        return {
          expectedHidden: true,
          reason: "ai"
        };
      } else if (e.params.appearance === oe.Execute && !e.isExecuting) {
        return {
          expectedHidden: true,
          reason: "ae"
        };
      } else {
        return {
          expectedHidden: false,
          reason: null
        };
      }
    }
    function Oo(e, r) {
      if (r === e.wrapper) {
        return "wrapper";
      } else if (r.isConnected) {
        if (r.parentElement === e.wrapper) {
          return "wrapper";
        } else if (r.parentElement === document.body) {
          return "body";
        } else {
          return "other";
        }
      } else {
        return "detached";
      }
    }
    function oi(e) {
      switch (e) {
        case null:
          return "u";
        case "ancestor":
          return "a";
        case "body":
          return "b";
        case "detached":
          return "d";
        case "document-element":
          return "r";
        case "iframe":
          return "i";
        case "iframe-host":
          return "h";
        case "other":
          return "o";
        case "wrapper":
          return "w";
        case "wrapper-parent":
          return "p";
        default:
          return "u";
      }
    }
    function Co(e) {
      switch (e) {
        case "body":
          return "b";
        case "detached":
          return "d";
        case "other":
          return "o";
        case "wrapper":
          return "w";
        default:
          return "u";
      }
    }
    function rn(e, r) {
      if (!r) {
        return null;
      }
      var t;
      switch (e) {
        case "iframe":
          t = "i";
          break;
        case "iframeHost":
          t = "h";
          break;
        case "wrapper":
          t = "w";
          break;
        default:
          t = "u";
          break;
      }
      return `${t}:${r.element}:${r.reasons.join(".")}`;
    }
    function ui(e, r) {
      var a = _t(e);
      var u = {
        iframe: r,
        iframeHost: a,
        wrapper: e.wrapper
      };
      var l = Ao(e);
      var d = Oo(e, a);
      var f = an(a.parentElement, u);
      var s = {
        height: window.innerHeight,
        visibilityState: document.visibilityState,
        width: window.innerWidth
      };
      if (l.expectedHidden) {
        return {
          appearance: e.params.appearance ?? oe.Always,
          expectedHidden: true,
          expectedHiddenReason: l.reason,
          hostParent: f,
          isExecuting: e.isExecuting,
          mode: e.mode ?? null,
          mount: d,
          reasons: [],
          unexpectedHidden: false,
          viewport: s
        };
      }
      var S = new Map();
      var O = gt(e.wrapper, u, S);
      var _ = gt(a, u, S);
      var A = gt(r, u, S);
      var P = en(e.wrapper, O, u, S);
      var I = en(a, _, u, S);
      var M = en(r, A, u, S);
      var C = [d === "wrapper" ? null : `m:${Co(d)}:${oi(f)}`, rn("wrapper", P), rn("iframeHost", I), rn("iframe", M)].filter(function (j) {
        return j !== null;
      });
      return {
        appearance: e.params.appearance ?? oe.Always,
        expectedHidden: false,
        expectedHiddenReason: null,
        hostParent: f,
        isExecuting: e.isExecuting,
        mode: e.mode ?? null,
        mount: d,
        reasons: te(new Set(C)),
        unexpectedHidden: C.length > 0,
        viewport: s
      };
    }
    function ko(e, r) {
      var t = _t(e);
      if (t.parentElement === document.body) {
        return false;
      }
      if (!So(r)) {
        return true;
      }
      var n = {
        iframe: r,
        iframeHost: t,
        wrapper: e.wrapper
      };
      var a = new Map();
      var u = ai(t, n);
      a.set(t, u);
      return ii(t, u, n, a, true) !== null;
    }
    function li(e, r) {
      if (e.mode !== de.Invisible || tn(e)) {
        ht(e);
        return;
      }
      if (ko(e, r)) {
        ht(e);
      }
    }
    function Lo(e) {
      e.style.width = "1px";
      e.style.height = "1px";
      e.style.opacity = "0.01";
      e.style.position = "fixed";
      e.style.left = "0";
      e.style.top = "0";
      e.style.visibility = "visible";
      e.style.pointerEvents = "none";
      e.style.zIndex = "-1";
      e.setAttribute("tabindex", "-1");
      e.setAttribute("aria-hidden", "true");
    }
    function Mo(e) {
      e.style.width = "0";
      e.style.height = "0";
      e.style.opacity = "";
      e.style.position = "absolute";
      e.style.left = "";
      e.style.top = "";
      e.style.visibility = "hidden";
      e.style.pointerEvents = "";
      e.style.zIndex = "";
      e.setAttribute("tabindex", "-1");
      e.setAttribute("aria-hidden", "true");
    }
    function on(e, r) {
      if (r.mode === undefined || tn(r)) {
        Mo(e);
        return;
      }
      Lo(e);
    }
    function G(e, r) {
      return e.indexOf(r) !== -1;
    }
    var No = ["bg-bg", "da-dk", "de-de", "el-gr", "ja-jp", "ms-my", "ru-ru", "sk-sk", "sl-si", "sr-ba", "sw-ke", "tl-ph", "uk-ua"];
    var Po = ["ar-eg", "es-es", "cs-cz", "fa-ir", "fr-fr", "hr-hr", "hu-hu", "id-id", "it-it", "lv-lv", "nb-no", "nl-nl", "pl-pl", "pt-br", "th-th", "tr-tr", "ro-ro"];
    var ci = "http://m-d02c642e83.localhost:3200/_hosts/challenges.cloudflare.com";
    var di = [ci, "http://m-d02c642e83.localhost:3200/_hosts/challenges.fed.cloudflare.com", "http://m-d02c642e83.localhost:3200/_hosts/challenges.cloudflare-cn.com", "http://m-d02c642e83.localhost:3200/_hosts/challenges-staging.cloudflare.com"];
    function bt(e, r, t) {
      var a = ci;
      var u = (t == null ? undefined : t.origin) ?? a;
      if (r) {
        return e["base-url"] ?? u;
      }
      return u;
    }
    function un(e, r, t, n, a, u, l, d, f, s) {
      var m = bt(t, a, d);
      var T = s !== undefined && s !== "" ? s : u;
      var S = T !== undefined && T !== "" ? `h/${encodeURIComponent(T)}/` : "";
      var O = f !== undefined && f !== "" ? `&${f}` : "";
      var _ = t["feedback-enabled"] === false ? "fbD" : "fbE";
      var A = t.chlPageOfflabel === true ? "&offlabel=true" : "";
      return `${m}/cdn-cgi/challenge-platform/${S}turnstile/f/av0/rch${n}/${e}/${r}/${t.theme}/${_}/${l}/${t.size}?lang=${t.language}${A}${O}`;
    }
    function ln(r) {
      var a;
      var u;
      var l = window.innerWidth < 400;
      var d = r.state !== at.FailureFeedbackCode && (r.state === at.FailureFeedback || r.state === at.FailureHavingTroubles || r.errorCode === undefined || r.errorCode === 0);
      var f = G(No, ((a = r.displayLanguage) === null || a === undefined ? undefined : a.toLowerCase()) ?? "nonexistent");
      var s = G(Po, ((u = r.displayLanguage) === null || u === undefined ? undefined : u.toLowerCase()) ?? "nonexistent");
      if (l) {
        return Do({
          isModeratelyVerbose: s,
          isSmallerFeedback: d,
          isVerboseLanguage: f
        });
      } else if (d && f) {
        return "680px";
      } else if (d && s) {
        return "670px";
      } else if (d) {
        return "650px";
      } else if (f) {
        return "690px";
      } else {
        return "680px";
      }
    }
    function Do(r) {
      var t = r.isVerboseLanguage;
      var n = r.isSmallerFeedback;
      var a = r.isModeratelyVerbose;
      if (n && t) {
        return "660px";
      } else if (n && a) {
        return "620px";
      } else if (n) {
        return "600px";
      } else if (t) {
        return "770px";
      } else if (a) {
        return "740px";
      } else {
        return "730px";
      }
    }
    var Fo = 5000;
    var Ho = "auto-troubleshoot-click";
    function Wo(e, r) {
      var t = bt(e.params, false, r);
      var n = Hr(e, "g");
      var a = n === undefined ? "" : `h/${encodeURIComponent(n)}/`;
      return `${t}/cdn-cgi/challenge-platform/${a}fr`;
    }
    function pi(r, t, n, a, u) {
      if (a === undefined || a === "" || n === undefined || n === "") {
        return false;
      }
      var O = Wo(r, u);
      var _ = new FormData();
      _.append("consent", "on");
      _.append("origin", t);
      _.append("issue", Ho);
      _.append("description", "");
      _.append("rayId", n);
      _.append("sitekey", r.params.sitekey ?? "");
      _.append("rcV", r.rcV ?? "");
      _.append("cfChlOut", r.cfChlOut ?? "");
      _.append("cfChlOutS", r.cfChlOutS ?? "");
      if (r.xhrError !== undefined) {
        _.append("xhrError", r.xhrError);
      }
      _.append("mode", r.mode ?? "");
      _.append("errorCode", String(r.errorCode ?? 0));
      _.append("frMd", a);
      _.append("displayLanguage", r.displayLanguage ?? "");
      try {
        if (typeof navigator != "undefined" && typeof navigator.sendBeacon == "function" && navigator.sendBeacon(O, _)) {
          return true;
        }
      } catch (A) {
        R(`auto feedback report: sendBeacon threw synchronously, falling through to fetch (${cn(A)})`);
      }
      try {
        fetch(O, ke({
          body: _,
          keepalive: true,
          method: "POST",
          mode: "no-cors"
        }, si()));
        return true;
      } catch (A) {
        R(`auto feedback report: keepalive fetch threw synchronously, falling through to plain fetch (${cn(A)})`);
      }
      try {
        fetch(O, ke({
          body: _,
          method: "POST",
          mode: "no-cors"
        }, si()));
      } catch (A) {
        R(`auto feedback report: all transports failed (${cn(A)})`);
      }
      return false;
    }
    function si() {
      if (typeof AbortSignal == "undefined" || typeof AbortSignal.timeout != "function") {
        return {};
      } else {
        return {
          signal: AbortSignal.timeout(Fo)
        };
      }
    }
    function cn(e) {
      if (w(e, Error)) {
        return e.message;
      } else {
        return "unknown error";
      }
    }
    var Et = null;
    var Br = 0;
    function vi() {
      Br++;
      if (Br === 1) {
        var r = document.querySelector("meta[http-equiv=\"refresh\"]");
        if (r) {
          Et = r.getAttribute("content");
          r.remove();
        }
      }
    }
    function mi() {
      if (Br > 0) {
        Br--;
      }
      if (Br === 0 && Et !== null) {
        var r = document.createElement("meta");
        r.httpEquiv = "refresh";
        r.content = Et;
        Et = null;
        document.head.appendChild(r);
      }
    }
    var dn = Symbol();
    var Uo = "host-origin";
    function mr(r) {
      if (r.feedbackPopup && !r.feedbackPopup.closed) {
        r.feedbackPopup.close();
      }
      r.feedbackPopup = undefined;
      r.feedbackPopupOrigin = undefined;
    }
    function gi(e) {
      if (e.endsWith("-fr")) {
        return e;
      } else {
        return `${e}-fr`;
      }
    }
    function hi(e) {
      var r;
      var t;
      var n;
      var a = (n = document.querySelector(`#${e}`)) === null || n === undefined || (t = n.parentElement) === null || t === undefined || (r = t.parentElement) === null || r === undefined ? undefined : r.parentElement;
      if (w(a, HTMLDivElement)) {
        return a;
      } else {
        return null;
      }
    }
    function fi(e) {
      if ((typeof e == "undefined" ? "undefined" : W(e)) === "object" && e !== null) {
        var r = Object.getOwnPropertyDescriptor(e, "cleanup");
        var t = r === undefined ? undefined : Reflect.get(r, "value");
        if (typeof t == "function") {
          return function () {
            Reflect.apply(t, undefined, []);
          };
        }
      }
    }
    function yi(e) {
      var t = fi(Object.getOwnPropertyDescriptor(e, dn)?.value);
      if (t) {
        return t;
      }
      var n = true;
      var a = false;
      var u = undefined;
      try {
        for (var l = Object.getOwnPropertySymbols(e)[Symbol.iterator](), d; !(n = (d = l.next()).done); n = true) {
          var f = d.value;
          var m = fi(Object.getOwnPropertyDescriptor(e, f)?.value);
          if (m) {
            return m;
          }
        }
      } catch (T) {
        a = true;
        u = T;
      } finally {
        try {
          if (!n && l.return != null) {
            l.return();
          }
        } finally {
          if (a) {
            throw u;
          }
        }
      }
    }
    function Vo(e, r) {
      Object.defineProperty(e, dn, {
        configurable: true,
        enumerable: false,
        value: {
          cleanup: r
        }
      });
    }
    function Bo(e) {
      Reflect.deleteProperty(e, dn);
    }
    function qo(e) {
      var r = new URL(e, window.location.href);
      var t = new URLSearchParams(r.hash.startsWith("#") ? r.hash.slice(1) : r.hash);
      t.set(Uo, window.location.origin);
      r.hash = t.toString();
      return r.toString();
    }
    function sn(r, t, n, a, u) {
      var l;
      var f = gi(r);
      var s = bt(t.params, false, a);
      var m = Hr(t, "g");
      var T = m === undefined ? "" : `h/${encodeURIComponent(m)}/`;
      var S = qo(`${s}/cdn-cgi/challenge-platform/${T}fr/${Nr(r)}/${t.displayLanguage}/${t.params.theme ?? t.theme}/${n}`);
      mr(t);
      if (window.top !== window.self) {
        var O = window.open(S, "_blank");
        if (O) {
          t.feedbackPopupOrigin = pr(S);
          t.feedbackPopup = O;
          var _ = window.setInterval(function () {
            if (O.closed) {
              window.clearInterval(_);
              t.feedbackPopupCloseCheck = undefined;
              if (u != null) {
                u();
              }
            }
          }, 500);
          t.feedbackPopupCloseCheck = _;
          return;
        }
        R("Unable to open feedback report popup, falling back to the embedded feedback overlay.");
      }
      if (!t.wrapper.parentNode) {
        x(`Cannot initialize Widget, Element not found (#${r}).`, 3074);
      }
      var A = hi(f);
      if (A) {
        var P;
        if ((P = yi(A)) !== null && P !== undefined) {
          P();
        }
      }
      var I = document.createElement("div");
      I.style.position = "fixed";
      I.style.zIndex = "2147483646";
      I.style.width = "100vw";
      I.style.height = "100vh";
      I.style.top = "0";
      I.style.left = "0";
      I.style.transformOrigin = "center center";
      I.style.overflowX = "hidden";
      I.style.overflowY = "auto";
      I.style.background = "rgba(0,0,0,0.4)";
      var M = document.createElement("div");
      M.className = "cf-wrapper-turnstile-feedback";
      M.style.display = "table-cell";
      M.style.verticalAlign = "middle";
      M.style.width = "100vw";
      M.style.height = "100vh";
      var C = document.createElement("div");
      C.className = "cf-turnstile-feedback";
      C.id = "cf-fr-id";
      C.style.width = "100vw";
      C.style.maxWidth = "500px";
      C.style.height = ln(t);
      C.style.position = "relative";
      C.style.zIndex = "2147483647";
      C.style.backgroundColor = "#ffffff";
      C.style.borderRadius = "5px";
      C.style.left = "0px";
      C.style.top = "0px";
      C.style.overflow = "hidden";
      C.style.margin = "0px auto";
      function j() {
        C.style.height = ln(t);
      }
      function U() {
        var B;
        Bo(I);
        t.feedbackIframeOrigin = undefined;
        window.removeEventListener("resize", j);
        if ((B = I.parentNode) !== null && B !== undefined) {
          B.removeChild(I);
        }
        if (u != null) {
          u();
        }
      }
      var k = document.createElement("iframe");
      k.id = f;
      k.setAttribute("src", S);
      k.setAttribute("title", "Turnstile feedback report");
      k.setAttribute("allow", "cross-origin-isolated; fullscreen");
      k.setAttribute("sandbox", "allow-same-origin allow-scripts allow-popups allow-forms");
      k.setAttribute("scrolling", "yes");
      k.style.borderWidth = "0px";
      k.style.width = "100%";
      k.style.height = "100%";
      k.style.overflow = "auto";
      t.feedbackIframeOrigin = pr(S);
      var D = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      D.setAttribute("tabindex", "0");
      D.setAttribute("role", "button");
      D.setAttribute("aria-label", "Close feedback report");
      D.style.position = "absolute";
      D.style.width = "26px";
      D.style.height = "26px";
      D.style.zIndex = "2147483647";
      D.style.cursor = "pointer";
      if (t.displayRtl === true) {
        D.style.left = "24px";
      } else {
        D.style.right = "24px";
      }
      D.style.top = "24px";
      D.setAttribute("width", "20");
      D.setAttribute("height", "20");
      D.addEventListener("click", function (X) {
        X.stopPropagation();
        U();
      });
      D.addEventListener("keydown", function (X) {
        if (X.key === "Enter" || X.key === " ") {
          X.preventDefault();
          X.stopPropagation();
          U();
        }
      });
      var ie = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
      ie.setAttribute("ry", "12");
      ie.setAttribute("rx", "12");
      ie.setAttribute("cy", "12");
      ie.setAttribute("cx", "12");
      ie.setAttribute("fill", "none");
      ie.setAttribute("stroke-width", "0");
      D.appendChild(ie);
      var H = document.createElementNS("http://www.w3.org/2000/svg", "line");
      H.setAttribute("stroke-width", "1");
      H.setAttribute("fill", "none");
      H.setAttribute("x1", "6");
      H.setAttribute("x2", "18");
      H.setAttribute("y1", "18");
      H.setAttribute("y2", "5");
      var K = document.createElementNS("http://www.w3.org/2000/svg", "line");
      K.setAttribute("stroke-width", "1");
      K.setAttribute("fill", "none");
      K.setAttribute("x1", "6");
      K.setAttribute("x2", "18");
      K.setAttribute("y1", "5");
      K.setAttribute("y2", "18");
      if (t.theme === nt.Light) {
        H.setAttribute("stroke", "#0A0A0A");
        K.setAttribute("stroke", "#0A0A0A");
      } else {
        H.setAttribute("stroke", "#F2F2F2");
        K.setAttribute("stroke", "#F2F2F2");
      }
      D.appendChild(H);
      D.appendChild(K);
      C.appendChild(k);
      C.appendChild(D);
      M.appendChild(C);
      I.appendChild(M);
      I.addEventListener("click", U);
      t.wrapper.parentNode.appendChild(I);
      window.addEventListener("resize", j);
      Vo(I, U);
    }
    function qr(r) {
      var t;
      var n = gi(r);
      var a = hi(n);
      if (a) {
        var u = yi(a);
        if (u) {
          u();
          return;
        }
        R("Unable to find feedback overlay cleanup handler. Removing overlay without cleanup.");
        if ((t = a.parentNode) !== null && t !== undefined) {
          t.removeChild(a);
        }
      }
    }
    var Jo = 900;
    var jo = 45;
    var Ko = 50;
    function zo(e) {
      return w(e, ShadowRoot);
    }
    function Go(e, r, t) {
      var n = e.widgetMap.get(r);
      if ((n == null ? undefined : n.retryTimeout) !== undefined) {
        window.clearTimeout(n.retryTimeout);
        n.retryTimeout = undefined;
      }
      st(n);
      R(`Cannot find Widget ${t}, consider using turnstile.remove() to clean up a widget.`);
      e.widgetMap.delete(r);
    }
    function Xo(e) {
      e.watchCatSeq++;
      var r = [];
      var t = true;
      var n = false;
      var a = undefined;
      try {
        for (var u = e.widgetMap[Symbol.iterator](), l; !(t = (l = u.next()).done); t = true) {
          var d = ar(l.value, 2);
          var f = d[0];
          var s = d[1];
          var m = Q(f);
          var T = s.shadow;
          if (!zo(T) || !s.wrapper.isConnected) {
            if (!s.watchcat.missingWidgetWarning) {
              s.watchcat.missingWidgetWarning = true;
              r.push({
                widgetElId: m,
                widgetId: f
              });
            }
            continue;
          }
          var S = T.querySelector(`#${m}`);
          if (S === null) {
            if (!s.watchcat.missingWidgetWarning) {
              s.watchcat.missingWidgetWarning = true;
              r.push({
                widgetElId: m,
                widgetId: f
              });
            }
            continue;
          }
          s.watchcat.seq = e.watchCatSeq;
          if (s.watchcat.lastAckedSeq === 0) {
            s.watchcat.lastAckedSeq = e.watchCatSeq;
          }
          if (!s.isComplete && !s.isFailed && !s.feedbackOpen) {
            var O = s.watchcat.seq - 1 - jo;
            var _ = s.watchcat.lastAckedSeq < O;
            var A = s.watchcat.seq - 1 - Ko;
            var P = s.isOverrunning && s.watchcat.overrunBeginSeq !== 0 && s.watchcat.overrunBeginSeq < A;
            if ((s.isExecuting || !s.isInitialized || !s.isStale && !s.isExecuted) && s.watchcat.lastAckedSeq !== 0 && _ || P) {
              var M;
              s.watchcat.lastAckedSeq = 0;
              s.watchcat.seq = 0;
              s.isExecuting = false;
              function C(Ze, He) {
                console.log(`Turnstile Widget seem to have ${Ze}: `, He);
              }
              C(_ ? "hung" : "crashed", f);
              var j = _ ? rt : tt;
              if ((M = e.internalMsgHandler) !== null && M !== undefined) {
                M.call(e, {
                  code: j,
                  event: "fail",
                  rcV: s.nextRcV ?? Le,
                  source: J,
                  widgetId: f
                });
              }
              if (0) {
                var U;
              }
              continue;
            }
            ve(S, {
              event: "meow",
              seq: e.watchCatSeq,
              source: J,
              widgetId: f
            }, s.iframeOrigin);
          }
        }
      } catch (Se) {
        n = true;
        a = Se;
      } finally {
        try {
          if (!t && u.return != null) {
            u.return();
          }
        } finally {
          if (n) {
            throw a;
          }
        }
      }
      var k = true;
      var D = false;
      var ie = undefined;
      try {
        for (var H = r[Symbol.iterator](), K; !(k = (K = H.next()).done); k = true) {
          var X = K.value;
          var B = X.widgetElId;
          var xe = X.widgetId;
          Go(e, xe, B);
        }
      } catch (Se) {
        D = true;
        ie = Se;
      } finally {
        try {
          if (!k && H.return != null) {
            H.return();
          }
        } finally {
          if (D) {
            throw ie;
          }
        }
      }
      if (r.length > 0 && e.widgetMap.size === 0) {
        Jr(e);
      }
    }
    function fn(e) {
      var r;
      var t;
      if ((t = (r = e).watchCatInterval) === null || t === undefined) {
        r.watchCatInterval = setInterval(function () {
          Xo(e);
        }, Jo);
      }
    }
    function Jr(e, r = false) {
      if (e.watchCatInterval !== null && (e.widgetMap.size === 0 || r)) {
        clearInterval(e.watchCatInterval);
        e.watchCatInterval = null;
      }
    }
    var vn = Symbol();
    function bi(e) {
      if ((typeof e == "undefined" ? "undefined" : W(e)) === "object" && e !== null) {
        return e;
      } else {
        return undefined;
      }
    }
    function pn(e) {
      return (typeof e == "undefined" ? "undefined" : W(e)) === "object" && e !== null && "widgetMap" in e && w(e.widgetMap, Map) && "upgradeAttempts" in e && typeof e.upgradeAttempts == "number" && "upgradeCompletedCount" in e && typeof e.upgradeCompletedCount == "number";
    }
    function Yo(e, r) {
      Object.defineProperty(e, vn, {
        configurable: true,
        enumerable: false,
        value: r
      });
    }
    function Qo(e) {
      var r = Object.getOwnPropertyDescriptor(e, vn);
      var t = r === undefined ? undefined : Reflect.get(r, "value");
      if (pn(t)) {
        return t;
      }
      var n = lr(e, pn);
      if (n) {
        return n;
      }
    }
    function Ei(e) {
      Reflect.deleteProperty(e, vn);
      var r = true;
      var t = false;
      var n = undefined;
      try {
        for (var a = Object.getOwnPropertySymbols(e)[Symbol.iterator](), u; !(r = (u = a.next()).done); r = true) {
          var l = u.value;
          var d = Object.getOwnPropertyDescriptor(e, l);
          var f = d === undefined ? undefined : Reflect.get(d, "value");
          if (pn(f)) {
            Reflect.deleteProperty(e, l);
          }
        }
      } catch (s) {
        t = true;
        n = s;
      } finally {
        try {
          if (!r && a.return != null) {
            a.return();
          }
        } finally {
          if (t) {
            throw n;
          }
        }
      }
    }
    function $o(e) {
      if (!Number.isFinite(e.apiJsReloadBackoffMs) || e.apiJsReloadBackoffMs <= 0) {
        return ir;
      } else {
        return Math.min(e.apiJsReloadBackoffMs, Rr);
      }
    }
    function Zo(e) {
      if (!Number.isFinite(e.apiJsReloadNextAllowedTsMs) || e.apiJsReloadNextAllowedTsMs <= 0) {
        return 0;
      } else {
        return e.apiJsReloadNextAllowedTsMs;
      }
    }
    function _i(e, r) {
      var t = Reflect.get(e, r);
      if (typeof t == "number") {
        return t;
      } else {
        return 0;
      }
    }
    function Ti(e, r, t = Pr) {
      r.upgradeAttempts++;
      var n = t();
      if (n == null || !n.parentNode) {
        return false;
      }
      var a = bi(e);
      if (!a) {
        return false;
      }
      var u = n.nonce;
      Yo(a, r);
      var l = new URL(n.src);
      var d = document.createElement("script");
      l.searchParams.set("_upgrade", "true");
      l.searchParams.set("_cb", String(Date.now()));
      d.async = true;
      if (u) {
        d.nonce = u;
      }
      d.setAttribute("crossorigin", "anonymous");
      d.src = l.toString();
      try {
        n.parentNode.replaceChild(d, n);
        return true;
      } catch (f) {
        if (!w(f, DOMException)) {
          throw f;
        }
        Ei(a);
        return false;
      }
    }
    function xi(e, r, t) {
      var n = bi(e);
      if (!n) {
        return false;
      }
      var a = Qo(n);
      if (!a) {
        return false;
      }
      var u = a.apiJsMismatchReloadPending;
      r.isReady = a.isReady;
      r.isRecaptchaCompatibilityMode = a.isRecaptchaCompatibilityMode;
      r.gcs = vr(a.gcs);
      r.lastWidgetIdx = a.lastWidgetIdx;
      r.scriptWasLoadedAsync = a.scriptWasLoadedAsync;
      r.apiJsReloadBackoffMs = u ? ir : $o(a);
      r.apiJsReloadNextAllowedTsMs = Zo(a);
      r.apiJsMismatchReloadAttempts = _i(a, "apiJsMismatchReloadAttempts");
      r.apiJsMismatchReloadCompletedCount = _i(a, "apiJsMismatchReloadCompletedCount") + (u ? 1 : 0);
      r.apiJsMismatchReloadPending = false;
      r.upgradeAttempts = a.upgradeAttempts;
      r.upgradeCompletedCount = a.upgradeCompletedCount + 1;
      r.turnstileLoadInitTimeTsMs = $();
      var l = sr(r);
      var d = sr(a);
      var f = l[cr];
      if (!f) {
        var s;
        var m;
        var T;
        var S;
        var O;
        var _;
        l[cr] = d[cr];
        if ((T = (s = l)[m = Ne]) === null || T === undefined) {
          s[m] = d[Ne];
        }
        if ((_ = (S = l)[O = Qe]) === null || _ === undefined) {
          S[O] = d[Qe];
        }
      }
      r.watchCatInterval = null;
      r.watchCatSeq = a.watchCatSeq;
      r.widgetMap = a.widgetMap;
      var A = true;
      var P = false;
      var I = undefined;
      try {
        for (var M = r.widgetMap.values()[Symbol.iterator](), C; !(A = (C = M.next()).done); A = true) {
          var j = C.value;
          j.gcs = vr(j.gcs);
          var U = fr(j);
          if (!!f && U[dr] !== Fr) {
            if (l[Qe] === true && typeof l[Ne] == "string") {
              U[je] = l[Ne];
              U[dr] = Dr;
              U[Ke] = true;
            } else {
              U[je] = undefined;
              U[dr] = undefined;
              U[Ke] = false;
            }
          }
        }
      } catch (k) {
        P = true;
        I = k;
      } finally {
        try {
          if (!A && M.return != null) {
            M.return();
          }
        } finally {
          if (P) {
            throw I;
          }
        }
      }
      Jr(a, true);
      if (a.msgHandler) {
        window.removeEventListener("message", a.msgHandler);
      }
      Ei(n);
      t();
      return true;
    }
    function mn(e) {
      return G(["auto", "dark", "light"], e);
    }
    function gn(e) {
      return G(["auto", "never"], e);
    }
    function hn(e) {
      return e > 0 && e < 900000;
    }
    function yn(e) {
      return e > 0 && e < 360000;
    }
    var eu = RegExp("^[0-9A-Za-z_-]{3,100}$", "u");
    function Si(e) {
      return eu.test(e);
    }
    var ru = RegExp("^[a-z0-9_-]{0,32}$", "iu");
    function _n(e) {
      if (e === undefined) {
        return true;
      } else {
        return typeof e == "string" && ru.test(e);
      }
    }
    var tu = RegExp("^[a-z0-9_\\-=]{0,255}$", "iu");
    function bn(e) {
      if (e === undefined) {
        return true;
      } else {
        return typeof e == "string" && tu.test(e);
      }
    }
    function En(e) {
      return G([ne.Normal, ne.Compact, ne.Invisible, ne.Flexible], e);
    }
    function Tn(e) {
      return G(["auto", "manual", "never"], e);
    }
    function xn(e) {
      return G(["auto", "manual", "never"], e);
    }
    var nu = RegExp("^[a-z]{2,3}(?:[-_][a-z]{2})?$", "iu");
    function Sn(e) {
      return e === "auto" || nu.test(e);
    }
    function In(e) {
      return G(["always", "execute", "interaction-only"], e);
    }
    function Ii(e) {
      return G(["true", "false"], e);
    }
    function wn(e) {
      return G(["render", "execute"], e);
    }
    var Vc = RegExp("^[0-9a-z_\\-.]{5,2000}$", "iu");
    function Rn(e) {
      var r = new URLSearchParams();
      if (0) {
        var t;
        if (t != null && t !== "") {
          var n;
        }
      }
      if (e.params["offlabel-show-privacy"] !== undefined) {
        r.set("offlabel_show_privacy", String(e.params["offlabel-show-privacy"]));
      }
      if (e.params["offlabel-show-help"] !== undefined) {
        r.set("offlabel_show_help", String(e.params["offlabel-show-help"]));
      }
      if (r.size !== 0 && r.toString() !== "") {
        return r.toString();
      }
    }
    function wi(e, r) {
      e.isResetting = false;
      if (r) {
        r(String(da));
        return;
      }
      x("Could not load challenge from challenges.cloudflare.com.", 161);
    }
    function Ri(e, r) {
      if (e) {
        if (r) {
          return true;
        } else {
          return G(di, e);
        }
      } else {
        return false;
      }
    }
    function Ai(e = window) {
      for (var r = e; r && r.top !== r && !r.location.href.startsWith("http");) {
        r = r.top;
      }
      if (r == null) {
        return undefined;
      } else {
        return r.location.href;
      }
    }
    var Pi = Symbol();
    var au = "Turnstile has already been rendered in this container. The render attempt was rejected.";
    var iu = "Turnstile skipped implicit render because a widget already exists in this container.";
    var An = undefined;
    function ou(e) {
      return e.styleSheets.length;
    }
    function Mn(e) {
      return Reflect.get(window, e);
    }
    function Nn(e) {
      var r = Mn(e);
      if (typeof r == "function") {
        return function () {
          for (var t = arguments.length, n = new Array(t), a = 0; a < t; a++) {
            n[a] = arguments[a];
          }
          return Reflect.apply(r, window, n);
        };
      } else {
        return undefined;
      }
    }
    function Oi(e, r) {
      if (e == null) {
        return r;
      } else {
        return Number(e);
      }
    }
    function uu(e) {
      return e === "new" || e === "crashed_retry" || e === "failure_retry" || e === "stale_execute" || e === "auto_expire" || e === "auto_timeout" || e === "manual_refresh" || e === "api" || e === "check_delays" || e === "upgrade_reload" || e === "time_check_cached_warning_aux" || e === "js_cookies_missing_aux" || e === "redirecting_text_overrun";
    }
    function lu(e) {
      var r = JSON.stringify(e);
      return JSON.parse(r);
    }
    function Ci(e) {
      return (typeof e == "undefined" ? "undefined" : W(e)) === "object" && e !== null && "clearPendingApiJsReloadRequest" in e && typeof e.clearPendingApiJsReloadRequest == "function" && "rejectPendingApiJsReloadRequest" in e && typeof e.rejectPendingApiJsReloadRequest == "function" && "rearmTimedUpgrade" in e && typeof e.rearmTimedUpgrade == "function" && "reloadAfterUpgrade" in e && typeof e.reloadAfterUpgrade == "function";
    }
    function ki(e) {
      if ((typeof e == "undefined" ? "undefined" : W(e)) === "object" && e !== null) {
        var r = Object.getOwnPropertyDescriptor(e, Pi);
        var t = r === undefined ? undefined : Reflect.get(r, "value");
        if (Ci(t)) {
          return t;
        }
        var n = lr(e, Ci);
        if (n) {
          return n;
        }
      }
    }
    function cu(e) {
      for (var r = window.length, t = 0; t < r; t++) {
        if (e === window[t]) {
          return true;
        }
      }
      return false;
    }
    var h = {
      apiJsMismatchReloadAttempts: 0,
      apiJsMismatchReloadCompletedCount: 0,
      apiJsMismatchReloadPending: false,
      apiJsReloadBackoffMs: ir,
      apiJsReloadNextAllowedTsMs: 0,
      apiVersion: 1,
      gcs: [],
      isReady: false,
      isRecaptchaCompatibilityMode: false,
      lastWidgetIdx: 0,
      scriptUrl: "undefined",
      scriptUrlParsed: undefined,
      scriptWasLoadedAsync: false,
      turnstileLoadInitTimeTsMs: $(),
      upgradeAttempts: 0,
      upgradeCompletedCount: 0,
      watchCatInterval: null,
      watchCatSeq: 0,
      widgetMap: new Map()
    };
    function du() {
      if (__c0 !== undefined && __c0.length !== 0) {
        var e = sr(h);
        e[cr] = true;
        e[Ne] = __c0;
        e[Qe] = __c1 === true;
      }
    }
    var zr;
    var Ct;
    var Lt;
    function su(e) {
      var r = true;
      var t = false;
      var n = undefined;
      try {
        for (var a = h.widgetMap[Symbol.iterator](), u; !(r = (u = a.next()).done); r = true) {
          var l = ar(u.value, 2);
          var d = l[0];
          var f = l[1];
          if (f.wrapper.parentElement === e || f.wrapper !== e && f.wrapper.contains(e) || f.shadow.contains(e)) {
            return d;
          }
        }
      } catch (s) {
        t = true;
        n = s;
      } finally {
        try {
          if (!r && a.return != null) {
            a.return();
          }
        } finally {
          if (t) {
            throw n;
          }
        }
      }
      return null;
    }
    function Tt(e) {
      if (typeof e == "string") {
        var r = Nr(e);
        if (r !== null && h.widgetMap.has(r)) {
          return r;
        } else if (h.widgetMap.has(e)) {
          return e;
        } else {
          return null;
        }
      }
      return su(e);
    }
    function fu(e) {
      if (e === "implicit") {
        return iu;
      } else {
        return au;
      }
    }
    function Li(e, r) {
      return e === "explicit" && (r == null ? undefined : r.renderSource) === "implicit";
    }
    function Pn() {
      if (zr !== undefined) {
        window.clearTimeout(zr);
        zr = undefined;
      }
    }
    function Di() {
      var e = true;
      var r = false;
      var t = undefined;
      try {
        for (var n = h.widgetMap.values()[Symbol.iterator](), a; !(e = (a = n.next()).done); e = true) {
          var u = a.value;
          if (u.chlPageData !== undefined && u.chlPageData !== "") {
            return true;
          }
        }
      } catch (l) {
        r = true;
        t = l;
      } finally {
        try {
          if (!e && n.return != null) {
            n.return();
          }
        } finally {
          if (r) {
            throw t;
          }
        }
      }
      return false;
    }
    function Kr(e) {
      var r = h.widgetMap.get(e);
      var t = Q(e);
      if (r !== undefined) {
        var n = Fe(r, t);
        if (n !== null) {
          ve(n, {
            apiJsMismatchReloadAttempts: h.apiJsMismatchReloadAttempts,
            apiJsMismatchReloadCompletedCount: h.apiJsMismatchReloadCompletedCount,
            event: "reloadApiJsRejected",
            source: J,
            widgetId: e
          }, r.iframeOrigin);
        }
      }
    }
    function Dn(e = {}) {
      var r = e.preserveMismatchReloadPending;
      var t = r === undefined ? false : r;
      Lt = undefined;
      if (!t) {
        h.apiJsMismatchReloadPending = false;
      }
      if (Ct !== undefined) {
        window.clearTimeout(Ct);
        Ct = undefined;
      }
    }
    function Fi() {
      var e = Lt;
      Dn();
      if (e !== undefined) {
        Kr(e);
      }
    }
    function pu() {
      return $() < h.apiJsReloadNextAllowedTsMs;
    }
    function vu() {
      var e = h.apiJsReloadBackoffMs;
      var r = Number.isFinite(e) && e > 0 ? Math.min(e, Rr) : ir;
      var t = Math.round(r * (0.8 + Math.random() * 0.4));
      h.apiJsReloadNextAllowedTsMs = $() + t;
      h.apiJsReloadBackoffMs = Math.min(r * 2, Rr);
    }
    function mu(e) {
      Dn({
        preserveMismatchReloadPending: true
      });
      h.apiJsMismatchReloadPending = true;
      Lt = e;
      Ct = window.setTimeout(function () {
        Fi();
      }, aa);
    }
    function Fn() {
      Pn();
      if (!Di()) {
        zr = window.setTimeout(function () {
          zr = undefined;
          Vi();
        }, oa);
      }
    }
    function On(e, r) {
      Wi(e, r, "");
    }
    var Hn = [];
    function Mi() {
      h.isReady = true;
      var e = true;
      var r = false;
      var t = undefined;
      try {
        for (var n = Hn[Symbol.iterator](), a; !(e = (a = n.next()).done); e = true) {
          var u = a.value;
          u();
        }
      } catch (l) {
        r = true;
        t = l;
      } finally {
        try {
          if (!e && n.return != null) {
            n.return();
          }
        } finally {
          if (r) {
            throw t;
          }
        }
      }
    }
    function Ni(e, r) {
      e.onerror = function () {
        wi(r, r.cbError);
      };
    }
    function Hi(e, r) {
      var n = e.params["response-field"] ?? true;
      var a = h.isRecaptchaCompatibilityMode;
      var u = `${r}_response`;
      var l = `${r}_g_response`;
      var d = (!n || w(document.querySelector(`#${u}`), HTMLInputElement)) && (!a || w(document.querySelector(`#${l}`), HTMLInputElement));
      if (!e.responseElementsBuilt || !d) {
        if (n && !w(document.querySelector(`#${u}`), HTMLInputElement)) {
          var s = document.createElement("input");
          s.type = "hidden";
          s.name = e.params["response-field-name"] ?? ta;
          s.id = u;
          e.wrapper.appendChild(s);
        }
        if (a && !w(document.querySelector(`#${l}`), HTMLInputElement)) {
          var m = document.createElement("input");
          m.type = "hidden";
          m.name = na;
          m.id = l;
          e.wrapper.appendChild(m);
        }
        e.responseElementsBuilt = true;
      }
    }
    function Wi(e, r, t) {
      Hi(e, r);
      var n = document.querySelector(`#${r}_response`);
      if (n !== null && w(n, HTMLInputElement)) {
        n.value = t;
      }
      if (h.isRecaptchaCompatibilityMode) {
        var a = document.querySelector(`#${r}_g_response`);
        if (a !== null && w(a, HTMLInputElement)) {
          a.value = t;
        }
      }
    }
    function gu(e) {
      return e.chlPageData !== undefined && e.chlPageData !== "";
    }
    function hu(e) {
      return !gu(e) && !pe("pac", e);
    }
    function xt(e, r) {
      var n = r.params.size ?? ne.Normal;
      var a = r.mode;
      switch (a) {
        case de.NonInteractive:
        case de.Managed:
          e.style.display = "";
          e.style.opacity = "";
          e.style.position = "";
          e.style.left = "";
          e.style.top = "";
          e.style.visibility = "";
          e.style.pointerEvents = "";
          e.style.zIndex = "";
          e.setAttribute("tabindex", String(r.params.tabindex ?? 0));
          e.removeAttribute("aria-hidden");
          switch (n) {
            case ne.Compact:
              e.style.width = "150px";
              e.style.height = "140px";
              break;
            case ne.Invisible:
              x(`Invalid value for parameter "size", expected "${ne.Compact}", "${ne.Flexible}", or "${ne.Normal}", got "${n}"`, 2817);
            case ne.Normal:
              e.style.width = "300px";
              e.style.maxWidth = "100%";
              e.style.height = "65px";
              break;
            case ne.Flexible:
              e.style.width = "100%";
              e.style.maxWidth = "100vw";
              e.style.minWidth = "300px";
              e.style.height = "65px";
              break;
            default:
              break;
          }
          break;
        case de.Invisible:
          on(e, r);
          break;
        default:
          x(`Invalid value for parameter "mode", expected "${de.NonInteractive}", "${de.Managed}" or "${de.Invisible}", got "${String(a)}"`, 2818);
      }
    }
    function Cn(e, r) {
      on(e, r);
    }
    function yu(e, r) {
      var t = r.get("turnstile_iframe_alt");
      if (t !== undefined && t !== "") {
        e.title = t;
      }
    }
    function Fe(e, r) {
      return e.shadow.querySelector(`#${r}`);
    }
    function _u(e, r) {
      var n;
      return ((n = e.wrapper.parentNode) === null || n === undefined ? undefined : n.querySelector(`#${r}-fr`)) ?? null;
    }
    function bu(e) {
      if (e.feedbackPopup?.closed === true) {
        e.feedbackPopup = undefined;
        e.feedbackPopupOrigin = undefined;
        return null;
      } else {
        return e.feedbackPopup ?? null;
      }
    }
    function kt(e, r) {
      var a = _u(e, r)?.contentWindow ?? null;
      if (a !== null) {
        return {
          targetOrigin: e.feedbackIframeOrigin,
          targetWindow: a
        };
      }
      var u = bu(e);
      return {
        targetOrigin: u === null ? undefined : e.feedbackPopupOrigin,
        targetWindow: u
      };
    }
    function kn(e) {
      if (typeof e == "string") {
        return e.slice(0, 8192);
      } else {
        return undefined;
      }
    }
    function Eu(e) {
      if ((typeof e == "undefined" ? "undefined" : W(e)) !== "object" || e === null) {
        return false;
      }
      var r = e;
      return r.source === J && typeof r.event == "string" && typeof r.widgetId == "string";
    }
    function Tu(e) {
      return e.isTrusted && Eu(e.data);
    }
    function xu(e) {
      return Ri(e.origin, false);
    }
    function Su(e, r, t) {
      var u = Fe(r, t)?.contentWindow ?? null;
      var l = kt(r, t).targetWindow;
      function d(T) {
        return T !== null && e.source === T;
      }
      var f = e.data.event;
      switch (f) {
        case "feedbackActivity":
        case "requestFeedbackData":
        case "closeFeedbackReportIframe":
          return d(l);
        case "refreshRequest":
          return d(u) || e.data.reason === "feedback_refresh" && d(l);
        case "complete":
        case "fail":
        case "feedbackInit":
        case "food":
        case "init":
        case "interactiveBegin":
        case "interactiveEnd":
        case "interactiveTimeout":
        case "languageUnsupported":
        case "overrunBegin":
        case "overrunEnd":
        case "reject":
        case "reloadApiJsRequest":
        case "reloadRequest":
        case "requestExtraParams":
        case "tokenExpired":
        case "translationInit":
        case "turnstileResults":
        case "widgetStale":
          return d(u);
        default:
          {
            var s = f;
            return false;
          }
      }
    }
    function Ln() {
      return Ai(window);
    }
    function St(e, r, t) {
      if (e === null) {
        return r;
      } else if (Ii(e)) {
        return e === "true";
      } else {
        R(t(e));
        return r;
      }
    }
    function Iu() {
      try {
        var e = Pr();
        if (!e) {
          return;
        }
        var r = e.src;
        var t = true;
        var n = false;
        var a = undefined;
        try {
          for (var u = performance.getEntriesByType("resource")[Symbol.iterator](), l; !(t = (l = u.next()).done); t = true) {
            var d = l.value;
            if (w(d, PerformanceResourceTiming) && d.name.includes(r)) {
              return d;
            }
          }
        } catch (f) {
          n = true;
          a = f;
        } finally {
          try {
            if (!t && u.return != null) {
              u.return();
            }
          } finally {
            if (n) {
              throw a;
            }
          }
        }
      } catch (f) {
        return;
      }
    }
    var Ui = function () {
      var e = Iu();
      var r = new WeakMap();
      var t = new WeakMap();
      var n = new WeakSet();
      var a = new WeakSet();
      function u(c) {
        var i;
        if ((i = t.get(c)) !== null && i !== undefined) {
          i();
        }
        t.delete(c);
      }
      function l(c) {
        var i = r.get(c);
        if (!!n.has(c) && !!a.has(c) && i !== undefined && c.autoFeedbackSent !== true && !pe("feedback-report-auto-submit", c)) {
          var v = pi(c, i.feedbackOrigin, i.rayId, c.frMd, h.scriptUrlParsed);
          if (v) {
            c.autoFeedbackSent = true;
            u(c);
            n.delete(c);
            r.delete(c);
            a.delete(c);
          }
        }
      }
      function d(c) {
        u(c);
        if (r.get(c) !== undefined && c.autoFeedbackSent !== true) {
          function i(y) {
            if (y.isTrusted) {
              n.add(c);
              l(c);
            }
          }
          window.addEventListener("keydown", i, true);
          window.addEventListener("mousemove", i, true);
          window.addEventListener("touchstart", i, true);
          t.set(c, function () {
            window.removeEventListener("keydown", i, true);
            window.removeEventListener("mousemove", i, true);
            window.removeEventListener("touchstart", i, true);
          });
        }
      }
      function f(c, i, v, y, p, o) {
        return jn(function () {
          var g;
          var L;
          var b;
          var N;
          var F;
          var z;
          var q;
          var me;
          var We;
          var se;
          var le;
          var ge;
          return $n(this, function (fe) {
            switch (fe.label) {
              case 0:
                L = function (Z, we) {
                  var ee = h.widgetMap.get(i);
                  if (ee === c && !ee.isComplete && !ee.isResetting && ee.response === y) {
                    if (!Z && we !== undefined && we !== "") {
                      R(we);
                    }
                    S(ee, v, Z);
                  }
                };
                b = c.params.sitekey;
                N = Ln();
                if (N === undefined || N === "") {
                  R("Cannot determine Turnstile's embedded location, aborting clearance redemption.");
                  S(c, v, false);
                  return [2];
                }
                F = Hr(c, "g");
                z = F === undefined ? "" : `h/${encodeURIComponent(F)}/`;
                q = new URL(N);
                me = "https";
                We = "";
                se = `${me}://${q.host}/cdn-cgi/challenge-platform/${z}c/${o}${We}`;
                fe.label = 1;
              case 1:
                fe.trys.push([1, 3,, 4]);
                return [4, fetch(se, {
                  body: JSON.stringify({
                    secondaryToken: p,
                    sitekey: b
                  }),
                  headers: {
                    "Content-Type": "application/json"
                  },
                  method: "POST",
                  redirect: "manual"
                })];
              case 2:
                le = fe.sent();
                if (le.status === 200) {
                  L(true);
                } else {
                  L(false, "Cannot determine Turnstile's embedded location, aborting clearance redemption, are you running Turnstile on a Cloudflare Zone?");
                }
                return [3, 4];
              case 3:
                ge = fe.sent();
                L(false, "Error contacting Turnstile, aborting clearance redemption.");
                return [3, 4];
              case 4:
                return [2];
            }
          });
        })();
      }
      function s(c, i, v) {
        if (c.params.retry === it.Auto || v) {
          if (c.feedbackOpen) {
            c.pendingRetry = {
              crashed: v
            };
            return;
          }
          var p = v ? 0 : 2000 + (c.params["retry-interval"] ?? 0);
          c.retryTimeout = window.setTimeout(function () {
            var o = v ? ae.CrashedRetry : ae.FailureRetry;
            H(o, i);
          }, p);
        }
      }
      function m(c, i, v) {
        if (c.params.execution === Or.Render) {
          return true;
        } else {
          return (i === ae.CrashedRetry || i === ae.FailureRetry || i === ae.CheckDelays || i === ae.UpgradeReload) && c.params.execution === Or.Execute && v;
        }
      }
      function T(c, i, v) {
        if (c.feedbackOpen && (c.feedbackOpen = false, u(c), n.delete(c), r.delete(c), a.delete(c), c.feedbackPopupCloseCheck !== undefined && (window.clearInterval(c.feedbackPopupCloseCheck), c.feedbackPopupCloseCheck = undefined), mi(), window.postMessage({
          event: "feedbackClose",
          source: J,
          widgetId: v
        }, "*"), c.pendingRetry)) {
          var y = c.pendingRetry.crashed;
          c.pendingRetry = undefined;
          s(c, i, y);
        }
      }
      function S(c, i, v) {
        var y;
        if (c.response === undefined) {
          x("[Internal Error] Widget was completed but no response was given", 1362);
        }
        c.isExecuting = false;
        c.isComplete = true;
        Wi(c, i, c.response);
        if ((y = c.cbSuccess) !== null && y !== undefined) {
          y.call(c, c.response, v);
        }
      }
      function O(c) {
        if (!c) {
          return [];
        }
        var i = c.attributes;
        for (var v = i.length, y = new Array(v), p = 0; p < v; p++) {
          y[p] = i[p].name;
        }
        return y;
      }
      function _() {
        var c = {};
        for (var i = [], v = document.querySelectorAll("*"), y = 0; y < v.length && i.length < 50; y++) {
          var p = v[y].tagName.toLowerCase();
          if (p.includes("-") && !c[p]) {
            c[p] = true;
            i.push(p);
          }
        }
        return i;
      }
      function A(c, i, v) {
        c.rcV = i;
        if (0) {
          var y;
        }
      }
      function P(i) {
        var v = Reflect.get(i, "source");
        if (v === J) {
          var y = Reflect.get(i, "widgetId");
          if (typeof y == "string" && y !== "" && !!h.widgetMap.has(y)) {
            var p = Q(y);
            var o = h.widgetMap.get(y);
            if (o !== undefined) {
              switch (i.event) {
                case "init":
                  {
                    o.widgetInitStartTimeTsMs = $();
                    o.kills = i.kills;
                    if (vt(o)) {
                      o.gcs.length = 0;
                    }
                    var g = Fe(o, p);
                    if (!g) {
                      x(`Cannot initialize Widget, Element not found (#${p}).`, 3074);
                    }
                    o.mode = i.mode;
                    o.nextRcV = i.nextRcV;
                    if (o.mode === de.Invisible && o.params["refresh-expired"] === or.Manual) {
                      R(`refresh-expired=manual is impossible in invisible mode, consider using '${or.Auto}' or '${or.Never}.'`);
                    }
                    if (o.mode !== de.Managed && o.params["refresh-timeout"] !== Ar.Auto) {
                      R("setting refresh-timeout has no effect on an invisible/non-interactive widget and will be ignored.");
                    }
                    if (o.params.appearance === oe.Always || o.isExecuting && o.params.appearance === oe.Execute) {
                      xt(g, o);
                    } else {
                      Cn(g, o);
                    }
                    li(o, g);
                    var L = Fe(o, p);
                    if (!L) {
                      x(`Received state for an unknown widget: ${i.widgetId}`, 3078);
                    }
                    ve(L, {
                      event: "init",
                      source: J,
                      widgetId: i.widgetId
                    }, o.iframeOrigin);
                    break;
                  }
                case "translationInit":
                  {
                    var b = o.shadow.querySelector(`#${p}`);
                    if (!w(b, HTMLElement)) {
                      x(`Cannot initialize Widget, Element not found (#${p}).`, 3074);
                    }
                    var N = new Map();
                    o.displayLanguage = i.displayLanguage;
                    o.displayRtl = i.displayRtl;
                    Object.keys(i.translationData).forEach(function (Ue) {
                      N.set(Ue, i.translationData[Ue]);
                    });
                    yu(b, N);
                    break;
                  }
                case "languageUnsupported":
                  {
                    R(`Language ${o.params.language} is not supported, falling back to: ${i.fallback}.`);
                    o.displayLanguage = i.fallback;
                    break;
                  }
                case "reject":
                  {
                    var F = o.shadow.querySelector(`#${p}`);
                    o.isExecuting = false;
                    if (!w(F, HTMLElement)) {
                      x(`Cannot initialize Widget, Element not found (#${p}).`, 3075);
                    }
                    var z = Reflect.get(i, "reason");
                    if (z === "unsupported_browser") {
                      var q;
                      if ((q = o.cbUnsupported) !== null && q !== undefined) {
                        q.call(o);
                      }
                    }
                    break;
                  }
                case "food":
                  {
                    if (i.seq > o.watchcat.lastAckedSeq) {
                      o.watchcat.lastAckedSeq = i.seq;
                    }
                    break;
                  }
                case "overrunBegin":
                  {
                    o.isOverrunning = true;
                    o.watchcat.overrunBeginSeq = o.watchcat.lastAckedSeq;
                    break;
                  }
                case "overrunEnd":
                  {
                    o.isOverrunning = false;
                    break;
                  }
                case "complete":
                  {
                    A(o, Le, i.widgetId);
                    o.response = i.token;
                    if (i.aC !== undefined && i.aC !== "") {
                      var me;
                      if ((me = o.assetCtxCallback) !== null && me !== undefined) {
                        me.call(o, i.aC);
                      }
                    }
                    if (i.scs !== undefined && i.scs !== "" && !pe("scs", o) && (o.scs = i.scs, o.params["session-continuity-persist"] === true && !pe("scs_persist", o))) {
                      var We = o.params.sitekey;
                      if (We !== null && We !== "") {
                        var se = `${Ht}${We}`;
                        try {
                          localStorage.setItem(se, i.scs);
                        } catch (Ue) {}
                      }
                    }
                    if (i.sToken !== undefined && i.sToken !== "") {
                      f(o, i.widgetId, p, i.token, i.sToken, i.chlId);
                    } else {
                      S(o, p, false);
                    }
                    break;
                  }
                case "fail":
                  {
                    var le = Reflect.get(i, "rcV");
                    if (typeof le == "string" && le !== "") {
                      A(o, le, y);
                    }
                    if (i.cfChlOut !== undefined && i.cfChlOut !== "") {
                      o.cfChlOut = i.cfChlOut;
                    }
                    if (i.cfChlOutS !== undefined && i.cfChlOutS !== "") {
                      o.cfChlOutS = i.cfChlOutS;
                    }
                    o.xhrError = kn(i.xhrError);
                    if (i.code !== undefined && i.code !== 0) {
                      o.errorCode = i.code;
                    }
                    if (i.aC !== undefined && i.aC !== "") {
                      var ge;
                      if ((ge = o.assetCtxCallback) !== null && ge !== undefined) {
                        ge.call(o, i.aC);
                      }
                    }
                    o.isExecuting = false;
                    o.isFailed = true;
                    o.isInitialized = true;
                    if (i.frMd !== undefined && i.frMd !== "") {
                      o.frMd = i.frMd;
                    }
                    On(o, p);
                    var fe = o.cbError;
                    var Ie = i.code === rt || i.code === tt;
                    var Z = i.code !== ca;
                    if (Ie) {
                      var we = Fe(o, p);
                      if (we) {
                        ve(we, {
                          event: "forceFail",
                          source: J,
                          widgetId: i.widgetId
                        }, o.iframeOrigin);
                      }
                    }
                    if (fe !== undefined) {
                      if (fe(String(i.code ?? sa)) === true) {
                        if (Z && o.params.retry === it.Auto && !o.isResetting) {
                          s(o, p, Ie);
                        }
                      } else {
                        if (i.code !== undefined && i.code !== 0) {
                          R(`Error: ${i.code}.`);
                        }
                        if (Z) {
                          s(o, p, Ie);
                        }
                      }
                    } else if (i.code !== undefined && i.code !== 0) {
                      if (Z) {
                        s(o, p, Ie);
                      }
                      x(`Error: ${i.code}`, 3076);
                    } else {
                      s(o, p, false);
                    }
                    break;
                  }
                case "feedbackInit":
                  {
                    if (i.cfChlOut !== undefined && i.cfChlOut !== "") {
                      o.cfChlOut = i.cfChlOut;
                      o.xhrError = undefined;
                    }
                    if (i.cfChlOutS !== undefined && i.cfChlOutS !== "") {
                      o.cfChlOutS = i.cfChlOutS;
                    }
                    var ye = kn(i.xhrError);
                    if (ye !== undefined) {
                      o.xhrError = ye;
                    }
                    var Gr = kt(o, p).targetWindow;
                    if (Gr) {
                      R("A feedback report form is already opened for this widget.");
                      return;
                    }
                    if (o.autoFeedbackSent !== true && !pe("feedback-report-auto-submit", o)) {
                      r.set(o, {
                        feedbackOrigin: i.feedbackOrigin,
                        rayId: i.rayId
                      });
                    } else {
                      r.delete(o);
                    }
                    o.feedbackOpen = true;
                    if (o.retryTimeout !== undefined) {
                      var yr;
                      var E;
                      clearTimeout(o.retryTimeout);
                      o.retryTimeout = undefined;
                      if ((E = (yr = o).pendingRetry) === null || E === undefined) {
                        yr.pendingRetry = {
                          crashed: false
                        };
                      }
                    }
                    vi();
                    window.postMessage({
                      event: "feedbackOpen",
                      source: J,
                      widgetId: i.widgetId
                    }, "*");
                    sn(p, o, i.feedbackOrigin, h.scriptUrlParsed, function () {
                      T(o, p, i.widgetId);
                    });
                    break;
                  }
                case "feedbackActivity":
                  {
                    n.add(o);
                    l(o);
                    break;
                  }
                case "requestFeedbackData":
                  {
                    a.add(o);
                    d(o);
                    var rr = Fe(o, p);
                    if (!w(rr, HTMLElement)) {
                      x(`Received state for an unknown widget: #${p} / ${i.widgetId}`, 3078);
                    }
                    ve(rr, {
                      event: "requestTurnstileResults",
                      source: J,
                      widgetId: i.widgetId
                    }, o.iframeOrigin);
                    l(o);
                    break;
                  }
                case "turnstileResults":
                  {
                    var Xr = kt(o, p);
                    var Mt = Xr.targetOrigin;
                    var Yr = Xr.targetWindow;
                    if (!Yr) {
                      break;
                    }
                    Zt(Yr, {
                      cfChlOut: o.cfChlOut ?? i.cfChlOut,
                      cfChlOutS: o.cfChlOutS ?? i.cfChlOutS,
                      errorCode: o.errorCode,
                      event: "feedbackData",
                      frMd: o.frMd ?? i.frMd,
                      mode: i.mode,
                      rayId: i.rayId,
                      rcV: i.rcV,
                      sitekey: i.sitekey,
                      source: J,
                      widgetId: i.widgetId,
                      xhrError: o.cfChlOut === undefined ? kn(i.xhrError) : o.xhrError
                    }, Mt);
                    break;
                  }
                case "closeFeedbackReportIframe":
                  {
                    var Nt = kt(o, p).targetWindow;
                    if (!Nt) {
                      x(`Received state for an unknown widget: ${i.widgetId}`, 3078);
                    }
                    qr(`${p}-fr`);
                    mr(o);
                    T(o, p, i.widgetId);
                    break;
                  }
                case "tokenExpired":
                  {
                    var br;
                    var Pt = i.token;
                    o.isExpired = true;
                    if ((br = o.cbExpired) !== null && br !== undefined) {
                      br.call(o, Pt);
                    }
                    if (o.params["refresh-expired"] === or.Auto && !o.isResetting) {
                      H(ae.AutoExpire, p);
                    }
                    break;
                  }
                case "interactiveTimeout":
                  {
                    A(o, Le, i.widgetId);
                    On(o, p);
                    var Qr = o.cbTimeout;
                    if (Qr) {
                      Qr();
                    } else if (o.params["refresh-timeout"] === Ar.Never && !o.isResetting) {
                      R("The widget encountered an interactive timeout and is set to never refresh. Consider defining a timeout handler and resetting the widget upon timeout as solving a widget in a timed-out state is going to fail.");
                    }
                    if (o.params["refresh-timeout"] === Ar.Auto && !o.isResetting) {
                      var Re = o.cbAfterInteractive;
                      if (Re != null) {
                        Re();
                      }
                      H(ae.AutoTimeout, p);
                    }
                    break;
                  }
                case "refreshRequest":
                  {
                    A(o, Le, i.widgetId);
                    qr(p);
                    mr(o);
                    H(ae.ManualRefresh, p);
                    break;
                  }
                case "reloadRequest":
                  {
                    A(o, i.nextRcV, i.widgetId);
                    H(uu(i.trigger) ? i.trigger : ae.Api, p);
                    break;
                  }
                case "reloadApiJsRequest":
                  {
                    if (pe("reload", o)) {
                      Kr(i.widgetId);
                      break;
                    }
                    if (Lt !== undefined) {
                      Kr(i.widgetId);
                      break;
                    }
                    if (pu()) {
                      Kr(i.widgetId);
                      break;
                    }
                    if (Vi()) {
                      h.apiJsMismatchReloadAttempts++;
                      vu();
                      mu(i.widgetId);
                    } else {
                      Kr(i.widgetId);
                    }
                    break;
                  }
                case "interactiveBegin":
                  {
                    var Ae;
                    var ce = o.shadow.querySelector(`#${p}`);
                    if (!w(ce, HTMLElement)) {
                      x(`Cannot layout widget, Element not found (#${p}).`, 3076);
                    }
                    if ((Ae = o.cbBeforeInteractive) !== null && Ae !== undefined) {
                      Ae.call(o);
                    }
                    if (o.params.appearance === oe.InteractionOnly) {
                      xt(ce, o);
                    }
                    break;
                  }
                case "interactiveEnd":
                  {
                    var tr;
                    if ((tr = o.cbAfterInteractive) !== null && tr !== undefined) {
                      tr.call(o);
                    }
                    break;
                  }
                case "widgetStale":
                  {
                    o.isStale = true;
                    break;
                  }
                case "requestExtraParams":
                  {
                    o.widgetParamsStartTimeTsMs = $();
                    var Xe = Fe(o, p);
                    if (!Xe) {
                      x(`Received state for an unknown widget: ${i.widgetId}`, 3078);
                    }
                    o.isResetting = false;
                    var $r = {};
                    var nr = $();
                    var Y = ui(o, Xe);
                    var Oe = hu(o) ? Ia(o.wrapper) : undefined;
                    var Er = [_(), O(document.body.parentElement), document.referrer, Ea(o.wrapper), window.self !== window.top, window.location.href, document.querySelectorAll("meta").length, Oe == null ? undefined : Oe.pac, Oe == null ? undefined : Oe.pad, Oa(document, fa, pa, An), document.scripts.length, _t(o).shadowRoot === null, ou(document, An), `${document.title.length}|${Qt(document.title)}`, Aa(document, An), Y.appearance, Y.expectedHidden, Y.hostParent, Y.expectedHiddenReason, Y.isExecuting, Y.mode, Y.mount, Y.reasons, Y.unexpectedHidden, Y.viewport.height, Y.viewport.visibilityState, Y.viewport.width, ba(o.wrapper), _a(o.wrapper).slice(0, va), window.innerWidth];
                    var he = o.scs;
                    if ((he === undefined || he === "") && o.params["session-continuity-persist"] === true && !pe("scs_persist", o)) {
                      var Tr = o.params.sitekey;
                      if (Tr !== null && Tr !== "") {
                        var xr = `${Ht}${Tr}`;
                        try {
                          he = localStorage.getItem(xr) ?? undefined;
                        } catch (Ue) {}
                      }
                    }
                    if (he !== undefined && he !== "" && he.length > ma) {
                      he = undefined;
                    }
                    ve(Xe, ke({
                      action: o.action,
                      apiJsMismatchReloadAttempts: h.apiJsMismatchReloadAttempts,
                      apiJsMismatchReloadCompletedCount: h.apiJsMismatchReloadCompletedCount,
                      apiJsResourceTiming: e === undefined ? undefined : lu(e),
                      appearance: o.params.appearance,
                      au: h.scriptUrl,
                      cData: o.cData,
                      ch: "8eb8d769d22a",
                      chlPageData: o.chlPageData,
                      cs: Vr(o),
                      event: "extraParams",
                      execution: o.params.execution,
                      "expiry-interval": o.params["expiry-interval"],
                      language: o.params.language,
                      rcV: o.rcV,
                      "refresh-expired": o.params["refresh-expired"],
                      "refresh-timeout": o.params["refresh-timeout"],
                      retry: o.params.retry,
                      "retry-interval": o.params["retry-interval"],
                      scs: he,
                      source: J,
                      timeExtraParamsMs: $() - o.widgetRenderStartTimeTsMs,
                      timeInitMs: o.widgetInitStartTimeTsMs - o.widgetRenderEndTimeTsMs,
                      timeLoadInitMs: $() - h.turnstileLoadInitTimeTsMs,
                      timeParamsMs: o.widgetParamsStartTimeTsMs - o.widgetInitStartTimeTsMs,
                      timeRenderMs: o.widgetRenderEndTimeTsMs - o.widgetRenderStartTimeTsMs,
                      timeTiefMs: $() - nr,
                      upgradeAttempts: h.upgradeAttempts,
                      upgradeCompletedCount: h.upgradeCompletedCount,
                      url: Ln(),
                      wPr: Er,
                      widgetId: i.widgetId
                    }, $r), o.iframeOrigin);
                    j(o, i.widgetId, Xe);
                    o.isInitialized = true;
                    break;
                  }
                default:
                  break;
              }
            }
          }
        }
      }
      function I(i) {
        if (Tu(i)) {
          var v = i.data;
          if (!xu(i)) {
            R(`Ignored message from wrong origin: ${i.origin}.`);
            return;
          }
          if (v.widgetId !== "" && !!h.widgetMap.has(v.widgetId)) {
            var y = Q(v.widgetId);
            var p = h.widgetMap.get(v.widgetId);
            if (p !== undefined) {
              if (!Su(i, p, y)) {
                R(`Ignored message from unexpected source for event: ${v.event}.`);
                return;
              }
              P(v);
            }
          }
        }
      }
      h.msgHandler = I;
      h.internalMsgHandler = P;
      window.addEventListener("message", I);
      function M() {
        var c = "abcdefghijklmnopqrstuvwxyz0123456789";
        var i = c.length;
        var v;
        do {
          v = "";
          for (var y = 0; y < 5; y++) {
            v += c.charAt(Math.floor(Math.random() * i));
          }
        } while (h.widgetMap.has(v));
        return v;
      }
      function C(c) {
        if (typeof c == "string") {
          var v = Tt(c);
          if (v !== null) {
            return v;
          }
          try {
            var y = document.querySelector(c);
            if (y === null) {
              return null;
            } else {
              return C(y);
            }
          } catch (o) {
            return null;
          }
        }
        if (w(c, Element)) {
          return Tt(c);
        }
        var p = !!c;
        if (p || h.widgetMap.size === 0) {
          return null;
        } else {
          return He() ?? null;
        }
      }
      function j(c, i, v) {
        while (c.msgQueue.length > 0) {
          var y = c.msgQueue.pop();
          ve(v, {
            cs: y === Cr.Execute ? Vr(c) : undefined,
            event: y,
            source: J,
            widgetId: i
          }, c.iframeOrigin);
        }
      }
      function U(c) {
        return c.isExecuting;
      }
      function k(c, i) {
        if (i) {
          var v = ["retry-interval", "retry", "size", "theme", "tabindex", "execution", "refresh-expired", "refresh-timeout", "response-field-name", "response-field", "language", "base-url", "appearance", "sitekey", "feedback-enabled", "_tcsrp"];
          var y = [];
          var p = true;
          var o = false;
          var g = undefined;
          try {
            for (var L = v[Symbol.iterator](), b; !(p = (b = L.next()).done); p = true) {
              var N = b.value;
              if (Object.getOwnPropertyDescriptor(i, N) !== undefined && i[N] !== undefined && i[N] !== c.params[N]) {
                y.push(N);
              }
            }
          } catch (F) {
            o = true;
            g = F;
          } finally {
            try {
              if (!p && L.return != null) {
                L.return();
              }
            } finally {
              if (o) {
                throw g;
              }
            }
          }
          if (y.length > 0) {
            x(`The parameters ${v.join(",")} is/are not allowed be changed between the calls of render() and execute() of a widget.
    Consider rendering a new widget if you want to change the following parameters ${y.join(",")}`, 3618);
          }
          if (i.action !== undefined && i.action !== "") {
            if (!_n(i.action)) {
              x(`Invalid input for optional parameter "action", got "${i.action}"`, 3604);
            }
            c.action = i.action;
          }
          if (i.cData !== undefined && i.cData !== "") {
            if (!bn(i.cData)) {
              x(`Invalid input for optional parameter "cData", got "${i.cData}"`, 3605);
            }
            c.cData = i.cData;
          }
          if (i["after-interactive-callback"] !== undefined) {
            c.cbAfterInteractive = Me("after-interactive-callback", i["after-interactive-callback"]);
          }
          if (i["before-interactive-callback"] !== undefined) {
            c.cbBeforeInteractive = Me("before-interactive-callback", i["before-interactive-callback"]);
          }
          if (i.callback !== undefined) {
            c.cbSuccess = i.callback;
          }
          if (i["expired-callback"] !== undefined) {
            c.cbExpired = Me("expired-callback", i["expired-callback"]);
          }
          if (i["timeout-callback"] !== undefined) {
            c.cbTimeout = Me("timeout-callback", i["timeout-callback"]);
          }
          if (i["error-callback"] !== undefined) {
            c.cbError = $t(i["error-callback"]);
          }
          if (i["unsupported-callback"] !== undefined) {
            c.cbUnsupported = i["unsupported-callback"];
          }
          if (i.chlPageData !== undefined && i.chlPageData !== "") {
            c.chlPageData = i.chlPageData;
          }
        }
      }
      function D(c, i, v) {
        if (c === "explicit" && i !== undefined) {
          k(i, v);
        }
        R(fu(c));
      }
      function ie(c) {
        H(ae.Api, c, Pe(ja, h));
      }
      function H(c, i, v) {
        var p;
        var o = C(i);
        if (o === null) {
          x("Nothing to reset found for provided container", 3329);
        }
        var g = h.widgetMap.get(o);
        if (g === undefined) {
          x(`Widget ${o} to reset was not found.`, 3331);
        }
        Ur(g, v);
        var L = g.isExecuted;
        g.isResetting = true;
        g.response = undefined;
        g.mode = undefined;
        g.msgQueue = [];
        g.isComplete = false;
        g.isExecuted = false;
        g.isExecuting = false;
        g.isExpired = false;
        g.isFailed = false;
        g.isInitialized = false;
        g.isStale = false;
        g.isOverrunning = false;
        g.cfChlOut = undefined;
        g.cfChlOutS = undefined;
        g.xhrError = undefined;
        g.errorCode = undefined;
        g.frMd = undefined;
        g.autoFeedbackSent = false;
        u(g);
        n.delete(g);
        r.delete(g);
        a.delete(g);
        g.watchcat.overrunBeginSeq = 0;
        g.watchcat.lastAckedSeq = 0;
        g.watchcat.seq = 0;
        if (m(g, c, L)) {
          g.msgQueue.push(Cr.Execute);
          g.isExecuted = true;
          g.isExecuting = true;
        }
        var b = Q(o);
        var N = Fe(g, b);
        if (N === null) {
          x(`Widget ${o} to reset was not found.`, 3330);
        }
        if (g.params.appearance === oe.InteractionOnly || g.params.appearance === oe.Execute) {
          Cn(N, g);
        }
        if (g.params.sitekey === null) {
          x("Unexpected Error: Sitekey is null", 3347);
        }
        var F = N.cloneNode();
        if (!w(F, HTMLIFrameElement)) {
          x("Unexpected Error: Cloned widget is not an iframe", 3348);
        }
        var z = fr(g);
        var q = un(o, g.params.sitekey, g.params, g.rcV ?? Le, false, "g", c, h.scriptUrlParsed, Rn(g), z[Ke] ? z[je] : undefined);
        F.src = q;
        Ni(F, g);
        g.iframeOrigin = pr(q);
        if ((p = N.parentNode) !== null && p !== undefined) {
          p.replaceChild(F, N);
        }
        On(g, b);
        if (g.retryTimeout !== undefined) {
          window.clearTimeout(g.retryTimeout);
        }
      }
      function K(c, i) {
        var v = Q(c);
        var y = [`input#${v}_response`, `input#${v}_g_response`];
        document.querySelectorAll(y.join(", ")).forEach(function (p) {
          p.remove();
        });
        i.shadow.querySelectorAll(y.join(", ")).forEach(function (p) {
          p.remove();
        });
        qr(v);
        mr(i);
        i.wrapper.remove();
        st(i);
        if (i.retryTimeout !== undefined) {
          window.clearTimeout(i.retryTimeout);
        }
        h.widgetMap.delete(c);
        Jr(h);
      }
      function X(c) {
        var i = Pe(Ka, h);
        var v = C(c);
        var y = v === null ? undefined : h.widgetMap.get(v);
        if (v === null || y === undefined) {
          R("Nothing to remove found for the provided container.");
          return;
        }
        Wr(h.gcs, i);
        Ur(y, i);
        K(v, y);
      }
      function B() {
        var c = te(h.widgetMap.keys());
        var i = true;
        var v = false;
        var y = undefined;
        try {
          for (var p = c[Symbol.iterator](), o; !(i = (o = p.next()).done); i = true) {
            var g = o.value;
            var L = h.widgetMap.get(g);
            var b = Q(g);
            if (L !== undefined) {
              qr(b);
              mr(L);
              H(ae.UpgradeReload, b);
            }
          }
        } catch (N) {
          v = true;
          y = N;
        } finally {
          try {
            if (!i && p.return != null) {
              p.return();
            }
          } finally {
            if (v) {
              throw y;
            }
          }
        }
      }
      function xe(c, i, v, y) {
        var q;
        var me;
        var We = $();
        var se;
        var le;
        if (typeof c == "string") {
          var ge = Tt(c);
          if (ge === null) {
            var fe;
            try {
              fe = document.querySelector(c);
            } catch (Au) {
              x(`Invalid type for "container", expected "selector" or an implementation of "HTMLElement", got "${c}"`, 3586);
            }
            if (fe === null) {
              x(`Unable to find a container for "${c}"`, 3585);
            }
            se = fe;
          } else {
            var Z = h.widgetMap.get(ge);
            var we = (Z == null ? undefined : Z.wrapper.parentElement) ?? null;
            if (we !== null && Li(v, Z)) {
              se = we;
              le = {
                widget: Z,
                widgetId: ge
              };
            } else {
              if (Z !== undefined) {
                ze(ge, Z, y);
              }
              D(v, Z, i);
              return Q(ge);
            }
          }
        } else if (w(c, HTMLElement)) {
          se = c;
        } else {
          x("Invalid type for parameter \"container\", expected \"string\" or an implementation of \"HTMLElement\"", 3587);
        }
        if (le === undefined) {
          var ee = Tt(se);
          if (ee !== null) {
            var ye = h.widgetMap.get(ee);
            if (ye !== undefined && Li(v, ye) && ye.wrapper.parentElement === se) {
              le = {
                widget: ye,
                widgetId: ee
              };
            } else {
              if (ye) {
                ze(ee, ye, y);
              }
              D(v, ye, i);
              return Q(ee);
            }
          }
        }
        var Gr = Ln();
        if (Gr === undefined || Gr === "") {
          return x("Turnstile cannot determine its page location", 3607);
        }
        var yr = Ru(se);
        if (yr !== undefined) {
          var E = Object.assign(yr, i);
          var rr = E.action;
          var Ge = E.cData;
          var _r = E.chlPageData;
          var _e = E.sitekey;
          E.theme = E.theme ?? nt.Auto;
          E.retry = E.retry ?? it.Auto;
          E.execution = E.execution ?? Or.Render;
          E.appearance = E.appearance ?? oe.Always;
          E["retry-interval"] = Oi(E["retry-interval"], ia);
          E["expiry-interval"] = Oi(E["expiry-interval"], (ua - la) * 1000);
          E.size = E.size ?? ne.Normal;
          var Xr = E.callback;
          var Mt = Me("expired-callback", E["expired-callback"]);
          var Yr = Me("timeout-callback", E["timeout-callback"]);
          var Nt = Me("after-interactive-callback", E["after-interactive-callback"]);
          var br = Me("before-interactive-callback", E["before-interactive-callback"]);
          var Pt = $t(E["error-callback"]);
          var Qr = E["unsupported-callback"];
          if (typeof _e != "string") {
            x(`Invalid or missing type for parameter "sitekey", expected "string", got "${typeof _e == "undefined" ? "undefined" : W(_e)}"`, 3588);
          }
          if (!Si(_e)) {
            x(`Invalid input for parameter "sitekey", got "${_e}"`, 3589);
          }
          if (!En(E.size)) {
            x(`Invalid type for parameter "size", expected normal|compact, got "${String(E.size)}" ${W(E.size)}`, 3590);
          }
          if (!mn(E.theme)) {
            x(`Invalid type for parameter "theme", expected dark|light|auto, got "${String(E.theme)}" ${W(E.theme)}`, 3591);
          }
          if (!gn(E.retry)) {
            x(`Invalid type for parameter "retry", expected never|auto, got "${String(E.retry)}" ${W(E.retry)}`, 3592);
          }
          if (E.language === undefined || E.language === "") {
            E.language = "auto";
          }
          if (!Sn(E.language)) {
            R(`Invalid language value: "${E.language}, expected either: auto, or an ISO 639-1 two-letter language code (e.g. en) or language and country code (e.g. en-US).`);
            E.language = "auto";
          }
          if (!In(E.appearance)) {
            x(`Unknown appearance value: "${String(E.appearance)}, expected either: 'always', 'execute', or 'interaction-only'.`, 3600);
          }
          if (!wn(E.execution)) {
            x(`Unknown execution value: "${String(E.execution)}, expected either: 'render' or 'execute'.`, 3601);
          }
          if (!hn(E["retry-interval"])) {
            x(`Invalid retry-interval value: "${E["retry-interval"]}, expected an integer value > 0 and < 900000"`, 3602);
          }
          if (!yn(E["expiry-interval"])) {
            x(`Invalid expiry-interval value: "${E["expiry-interval"]}, expected an integer value > 0 and < 360000"`, 3602);
          }
          var Re = E["refresh-expired"] ?? or.Auto;
          if (Tn(Re)) {
            E["refresh-expired"] = Re;
          } else {
            x(`Invalid type for parameter "refresh-expired", expected never|manual|auto, got "${String(Re)}" ${typeof Re == "undefined" ? "undefined" : W(Re)}`, 3603);
          }
          var Ae = E["refresh-timeout"] ?? Ar.Auto;
          if (xn(Ae)) {
            E["refresh-timeout"] = Ae;
          } else {
            x(`Invalid type for parameter "refresh-timeout", expected never|manual|auto, got "${String(Ae)}" ${typeof Ae == "undefined" ? "undefined" : W(Ae)}`, 3603);
          }
          if (!_n(rr)) {
            x(`Invalid input for optional parameter "action", got "${rr}"`, 3604);
          }
          if (!bn(Ge)) {
            x(`Invalid input for optional parameter "cData", got "${Ge}"`, 3605);
          }
          var ce = document.createElement("iframe");
          var tr = document.createElement("div");
          var Xe = document.createElement("div");
          var $r = Xe.attachShadow({
            mode: "closed"
          });
          var nr = M();
          var Y = Q(nr);
          var Oe = [];
          var Er = E.execution === Or.Render;
          if (Er) {
            Oe.push(Cr.Execute);
          }
          var he = vr(h.gcs);
          Wr(he, y);
          h.lastWidgetIdx++;
          var Tr = {};
          var xr = E._tcsrp;
          var Ce = typeof xr == "string" && xr.length > 0 ? xr : undefined;
          var Ue = sr(h);
          var Un = Ce ?? Ue[Ne];
          var Dt;
          if (Ce !== undefined) {
            Dt = Fr;
          } else if (Ue[Ne] !== undefined) {
            Dt = Dr;
          }
          var qi = Ce === undefined ? Un !== undefined && Ue[Qe] === true : true;
          var Vn = Ir(ke({
            action: rr,
            assetCtxCallback: E._acCb,
            autoFeedbackSent: false,
            cData: Ge,
            cbAfterInteractive: Nt,
            cbBeforeInteractive: br,
            cbError: Pt,
            cbExpired: Mt,
            cbSuccess: Xr,
            cbTimeout: Yr,
            cbUnsupported: Qr,
            chlPageData: _r,
            feedbackOpen: false,
            gcs: he,
            idx: h.lastWidgetIdx,
            isComplete: false,
            isExecuted: Er,
            isExecuting: Er,
            isExpired: false,
            isFailed: false,
            isInitialized: false,
            isOverrunning: false,
            isResetting: false,
            isStale: false,
            msgQueue: Oe,
            params: E,
            rcV: Le,
            renderSource: v,
            responseElementsBuilt: false,
            shadow: $r,
            watchcat: {
              lastAckedSeq: 0,
              missingWidgetWarning: false,
              overrunBeginSeq: 0,
              seq: 0
            }
          }, Tr), {
            iframeHost: Xe,
            widgetInitStartTimeTsMs: 0,
            widgetParamsStartTimeTsMs: 0,
            widgetRenderEndTimeTsMs: 0,
            widgetRenderStartTimeTsMs: We,
            wrapper: tr
          });
          var Sr = fr(Vn);
          Sr[je] = Un;
          Sr[dr] = Dt;
          Sr[Ke] = qi;
          h.widgetMap.set(nr, Vn);
          fn(h);
          var be = h.widgetMap.get(nr);
          if (be === undefined) {
            x("Turnstile Initialization Error", 3606);
          }
          if (be.chlPageData !== undefined && be.chlPageData !== "") {
            Pn();
          }
          ce.style.border = "none";
          ce.style.overflow = "hidden";
          var Bn = un(nr, _e, E, Le, false, "g", ae.New, h.scriptUrlParsed, Rn(be), Sr[Ke] ? Sr[je] : undefined);
          be.iframeOrigin = pr(Bn);
          ce.setAttribute("src", Bn);
          Ni(ce, be);
          var qn = ["cross-origin-isolated", "fullscreen", "autoplay", "keyboard-map", "gamepad", "xr-spatial-tracking"];
          if (G(((me = document.featurePolicy) === null || me === undefined || (q = me.features) === null || q === undefined ? undefined : q.call(me)) ?? [], Ft)) {
            qn.push(Ft);
          }
          ce.setAttribute("allow", qn.join("; "));
          ce.setAttribute("sandbox", "allow-same-origin allow-scripts allow-popups");
          ce.id = Y;
          ce.title = "Widget containing a Cloudflare security challenge";
          $r.appendChild(ce);
          Cn(ce, be);
          ht(be);
          Hi(be, Y);
          if (le) {
            K(le.widgetId, le.widget);
          }
          se.appendChild(tr);
          be.widgetRenderEndTimeTsMs = $();
          return Y;
        }
      }
      function Se(c, i) {
        return xe(c, i, "explicit", Pe(qa, h));
      }
      function Ze() {
        var c = [Zn, ea];
        if (h.isRecaptchaCompatibilityMode) {
          c.push(ra);
        }
        var i = Pe(Ya, h);
        document.querySelectorAll(c.join(", ")).forEach(function (v) {
          xe(v, undefined, "implicit", i);
        });
      }
      function He() {
        var c;
        var i = -1;
        var v = true;
        var y = false;
        var p = undefined;
        try {
          for (var o = h.widgetMap[Symbol.iterator](), g; !(v = (g = o.next()).done); v = true) {
            var L = ar(g.value, 2);
            var b = L[0];
            var N = L[1];
            if (i < N.idx) {
              c = b;
              i = N.idx;
            }
          }
        } catch (F) {
          y = true;
          p = F;
        } finally {
          try {
            if (!v && o.return != null) {
              o.return();
            }
          } finally {
            if (y) {
              throw p;
            }
          }
        }
        if (i === -1) {
          x("Could not find widget", 43778);
        }
        return c;
      }
      var er = {};
      var Bi = {
        showFeedback: function (i) {
          var v = C(i);
          if (v !== null) {
            var y = Q(v);
            var p = h.widgetMap.get(v);
            if (p !== undefined) {
              sn(y, p, Va.Custom, h.scriptUrlParsed);
            }
          }
        }
      };
      var Wn = Ir(ke({}, er), {
        _private: Bi,
        execute: function (i, v) {
          var y = Pe(Ja, h);
          var p = false;
          var o = C(i);
          if (o === null) {
            if (v === undefined) {
              x("Please provide 2 parameters to execute: container and parameters", 43521);
            }
            var L = xe(i, v, "explicit", y);
            p = true;
            if (L == null) {
              x("Failed to render widget", 43522);
            }
            o = Nr(L) ?? C(i);
            if (o === null) {
              x("Failed to render widget", 43522);
            }
          }
          var b = h.widgetMap.get(o);
          if (b !== undefined) {
            var N = p ? false : Ur(b, y);
            k(b, v);
            var F = Q(o);
            if (b.isExecuting) {
              R(`Call to execute() on a widget that is already executing (${F}), consider using reset() before execute().`);
              if (N) {
                mt(o, b);
              }
              return;
            }
            b.isExecuting = true;
            if (b.response !== undefined && b.response !== "") {
              var z;
              b.isExecuting = false;
              R(`Call to execute() on a widget that was already executed (${F}), execute() will return the previous token obtained. Consider using reset() before execute() to obtain a fresh token.`);
              if (N) {
                mt(o, b);
              }
              if ((z = b.cbSuccess) !== null && z !== undefined) {
                z.call(b, b.response, false);
              }
              return;
            }
            if (b.isExpired) {
              R(`Call to execute on a expired-widget (${F}), consider using reset() before.`);
            }
            if (b.isStale) {
              H(ae.StaleExecute, F);
              b.isExecuting = true;
            }
            if (b.isResetting || !b.isInitialized) {
              b.msgQueue.push(Cr.Execute);
            }
            b.isExecuted = true;
            var q = Fe(b, F);
            if (!q) {
              b.isExecuting = false;
              x(`Widget ${F} to execute was not found`, 43522);
            }
            if (b.isResetting || !b.isInitialized) {
              return;
            }
            if (b.msgQueue.length > 0) {
              j(b, o, q);
              if (b.params.appearance === oe.Execute) {
                xt(q, b);
              }
              return;
            }
            if (b.params.appearance === oe.Execute) {
              xt(q, b);
            }
            if (U(b)) {
              ve(q, {
                cs: Vr(b),
                event: "execute",
                source: J,
                widgetId: o
              }, b.iframeOrigin);
            }
          }
        },
        getResponse: function (i) {
          var v = Pe(za, h);
          if (typeof i == "undefined") {
            var y = He();
            if (y !== undefined) {
              var p = h.widgetMap.get(y);
              if (p !== undefined) {
                ze(y, p, v);
              }
              if ((p == null ? undefined : p.isExpired) === true) {
                R("Call to getResponse on a widget that expired, consider refreshing the widget.");
              }
              if (p == null) {
                return undefined;
              } else {
                return p.response;
              }
            }
            x("Could not find a widget", 43794);
          }
          var o = C(i);
          if (o === null) {
            x("Could not find widget for provided container", 43778);
          }
          var g = h.widgetMap.get(o);
          if (g) {
            ze(o, g, v);
          }
          if (g == null) {
            return undefined;
          } else {
            return g.response;
          }
        },
        isExpired: function (i) {
          var y = Pe(Ga, h);
          if (typeof i == "undefined") {
            var p = He();
            if (p !== undefined) {
              var g = h.widgetMap.get(p);
              if (g !== undefined) {
                ze(p, g, y);
              }
              return (g == null ? undefined : g.isExpired) ?? false;
            }
            x("Could not find a widget", 43794);
          }
          var L = C(i);
          if (L === null) {
            x("Could not find widget for provided container", 43778);
          }
          var b = h.widgetMap.get(L);
          if (b) {
            ze(L, b, y);
          }
          return (b == null ? undefined : b.isExpired) ?? false;
        },
        ready: function (i) {
          if (h.scriptWasLoadedAsync) {
            R("turnstile.ready() would break if called *before* the Turnstile api.js script is loaded by visitors.");
            x("Remove async/defer from the Turnstile api.js script tag before using turnstile.ready().", 3857);
          }
          if (typeof i != "function") {
            x(`turnstile.ready() expected a "function" argument, got "${typeof i == "undefined" ? "undefined" : W(i)}"`, 3841);
          }
          var v = Pe(Xa, h);
          Wr(h.gcs, v);
          var y = true;
          var p = false;
          var o = undefined;
          try {
            for (var g = h.widgetMap[Symbol.iterator](), L; !(y = (L = g.next()).done); y = true) {
              var b = ar(L.value, 2);
              var N = b[0];
              var F = b[1];
              ze(N, F, v);
            }
          } catch (z) {
            p = true;
            o = z;
          } finally {
            try {
              if (!y && g.return != null) {
                g.return();
              }
            } finally {
              if (p) {
                throw o;
              }
            }
          }
          if (h.isReady) {
            i();
            return;
          }
          Hn.push(i);
        },
        remove: X,
        render: Se,
        reset: ie
      });
      Object.defineProperty(Wn, Pi, {
        configurable: true,
        enumerable: false,
        value: {
          clearPendingApiJsReloadRequest: function () {
            Dn();
          },
          rearmTimedUpgrade: function () {
            Fn();
          },
          rejectPendingApiJsReloadRequest: function () {
            Fi();
          },
          reloadAfterUpgrade: function () {
            B();
          }
        }
      });
      return {
        runImplicitRender: Ze,
        turnstile: Wn
      };
    }();
    function wu() {
      Ui.runImplicitRender();
    }
    var It = Ui.turnstile;
    function Ru(e) {
      var n = e.getAttribute("data-sitekey");
      var a = {
        sitekey: n
      };
      var u = e.getAttribute("data-tabindex");
      if (u !== null && u !== "") {
        a.tabindex = Math.trunc(Number(u));
      }
      var l = e.getAttribute("data-theme");
      if (l !== null && l !== "") {
        if (mn(l)) {
          a.theme = l;
        } else {
          R(`Unknown data-theme value: "${l}".`);
        }
      }
      var d = e.getAttribute("data-size");
      if (d !== null && d !== "") {
        if (En(d)) {
          a.size = d;
        } else {
          R(`Unknown data-size value: "${d}".`);
        }
      }
      if (0) {
        var f;
      }
      var s = e.getAttribute("data-action");
      if (typeof s == "string") {
        a.action = s;
      }
      var m = e.getAttribute("data-cdata");
      if (typeof m == "string") {
        a.cData = m;
      }
      var T = e.getAttribute("data-retry");
      if (T !== null && T !== "") {
        if (gn(T)) {
          a.retry = T;
        } else {
          R(`Invalid data-retry value: "${T}, expected either 'never' or 'auto'".`);
        }
      }
      var S = e.getAttribute("data-retry-interval");
      if (S !== null && S !== "") {
        var O = Math.trunc(Number(S));
        if (hn(O)) {
          a["retry-interval"] = O;
        } else {
          R(`Invalid data-retry-interval value: "${S}, expected an integer value > 0 and < 900000".`);
        }
      }
      var _ = e.getAttribute("data-expiry-interval");
      if (_ !== null && _ !== "") {
        var A = Math.trunc(Number(_));
        if (yn(A)) {
          a["expiry-interval"] = A;
        } else {
          R(`Invalid data-expiry-interval value: "${A}, expected an integer value > 0 and < 360000".`);
        }
      }
      var P = e.getAttribute("data-refresh-expired");
      if (P !== null && P !== "") {
        if (Tn(P)) {
          a["refresh-expired"] = P;
        } else {
          R(`Unknown data-refresh-expired value: "${P}, expected either: 'never', 'auto' or 'manual'.`);
        }
      }
      var I = e.getAttribute("data-refresh-timeout");
      if (I !== null && I !== "") {
        if (xn(I)) {
          a["refresh-timeout"] = I;
        } else {
          R(`Unknown data-refresh-timeout value: "${I}, expected either: 'never', 'auto' or 'manual'.`);
        }
      }
      var M = e.getAttribute("data-language");
      if (M !== null && M !== "") {
        if (Sn(M)) {
          a.language = M;
        } else {
          R(`Invalid data-language value: "${M}, expected either: auto, or an ISO 639-1 two-letter language code (e.g. en) or language and country code (e.g. en-US).`);
        }
      }
      function C(B) {
        var xe = e.getAttribute(B);
        if (xe !== null && xe !== "") {
          var Se = Nn(xe);
          if (Se === undefined) {
            return undefined;
          } else {
            return function () {
              for (var Ze = arguments.length, He = new Array(Ze), er = 0; er < Ze; er++) {
                He[er] = arguments[er];
              }
              return Se.apply(undefined, te(He));
            };
          }
        }
      }
      var j = ["error-callback", "unsupported-callback", "callback", "expired-callback", "timeout-callback", "after-interactive-callback", "before-interactive-callback"];
      j.forEach(function (B) {
        Object.assign(a, re({}, B, C(`data-${B}`)));
      });
      a["feedback-enabled"] = St(e.getAttribute("data-feedback-enabled"), true, function (B) {
        return `Invalid data-feedback-enabled value: "${B}", expected either: 'true' or 'false'. Value is ignored.`;
      }) ?? true;
      a["response-field"] = St(e.getAttribute("data-response-field"), true, function (B) {
        return `Invalid data-response-field value: "${B}", expected either: 'true' or 'false'. Value is ignored.`;
      }) ?? true;
      var U = e.getAttribute("data-response-field-name");
      if (U !== null && U !== "") {
        a["response-field-name"] = U;
      }
      var k = e.getAttribute("data-execution");
      if (k !== null && k !== "") {
        if (wn(k)) {
          a.execution = k;
        } else {
          R(`Unknown data-execution value: "${k}, expected either: 'render' or 'execute'.`);
        }
      }
      var D = e.getAttribute("data-appearance");
      if (D !== null && D !== "") {
        if (In(D)) {
          a.appearance = D;
        } else {
          R(`Unknown data-appearance value: "${D}, expected either: 'always', 'execute', or 'interaction-only'.`);
        }
      }
      var ie = e.getAttribute("data-offlabel-show-privacy");
      var H = St(ie, undefined, function (B) {
        return `Invalid data-offlabel-show-privacy value: "${B}", expected "true" or "false".`;
      });
      if (typeof H == "boolean") {
        a["offlabel-show-privacy"] = H;
      }
      var K = e.getAttribute("data-offlabel-show-help");
      var X = St(K, undefined, function (B) {
        return `Invalid data-offlabel-show-help value: "${B}", expected "true" or "false".`;
      });
      if (typeof X == "boolean") {
        a["offlabel-show-help"] = X;
      }
      return a;
    }
    function Vi() {
      Pn();
      if (Di()) {
        return false;
      }
      var e = Ti(window.turnstile, h);
      if (e) {
        return true;
      } else {
        Fn();
        return false;
      }
    }
    $e = false;
    V = Ha();
    h.scriptWasLoadedAsync = (V == null ? undefined : V.loadedAsync) ?? false;
    h.scriptUrl = (V == null ? undefined : V.src) ?? "undefined";
    h.scriptUrlParsed = V == null ? undefined : V.url;
    du();
    if ((V == null ? undefined : V.params) !== undefined && V.params !== null) {
      gr = V.params.get("compat");
      if ((gr == null ? undefined : gr.toLowerCase()) === "recaptcha") {
        if (typeof window.grecaptcha == "undefined") {
          R("Compatibility layer enabled.");
          h.isRecaptchaCompatibilityMode = true;
          window.grecaptcha = It;
        } else {
          R("grecaptcha is already defined. The compatibility layer will not be enabled.");
        }
      } else if (gr !== null) {
        R(`Unknown value for api.js?compat: "${gr}", ignoring.`);
      }
      V.params.forEach(function (e, r) {
        if (!G(["onload", "compat", "_cb", "_upgrade", "_reload", "render"], r)) {
          R(`Unknown parameter passed to api.js: "?${r}=...", ignoring.`);
        }
      });
      $e = V.params.get("_upgrade") === "true";
      De = V.params.get("onload");
      if (De !== null && De !== "" && !$e) {
        setTimeout(function () {
          var e = Nn(De);
          if (e === undefined) {
            R(`Unable to find onload callback '${De}' immediately after loading, expected 'function', got '${W(Mn(De))}'.`);
            setTimeout(function () {
              var r = Nn(De);
              if (r === undefined) {
                R(`Unable to find onload callback '${De}' after 1 second, expected 'function', got '${W(Mn(De))}'.`);
              } else {
                r();
              }
            }, 1000);
          } else {
            e();
          }
        }, 0);
      }
    }
    hr = window.turnstile;
    jr = "turnstile" in window && !cu(hr) && !w(hr, Element) && !w(hr, HTMLCollection);
    Te = jr ? ki(hr) : undefined;
    At = jr && $e ? xi(hr, h, function () {
      var e;
      window.turnstile = It;
      if ((e = ki(It)) !== null && e !== undefined) {
        e.reloadAfterUpgrade();
      }
      fn(h);
    }) : false;
    if (At) {
      if (Te != null) {
        Te.clearPendingApiJsReloadRequest();
      }
    }
    if (jr && $e && !At) {
      R("Turnstile upgrade state was missing. Keeping the existing Turnstile instance.");
      if (Te != null) {
        Te.rejectPendingApiJsReloadRequest();
      }
      if (Te != null) {
        Te.rearmTimedUpgrade();
      }
    } else if (jr && !$e) {
      R("Turnstile already has been loaded. Was Turnstile imported multiple times?");
    } else {
      if (!At) {
        window.turnstile = It;
      }
      if (!$e) {
        if ((V == null || (Ot = V.params) === null || Ot === undefined ? undefined : Ot.get("render")) !== "explicit") {
          Hn.push(wu);
        }
        if (document.readyState === "complete" || document.readyState === "interactive") {
          setTimeout(Mi, 0);
        } else {
          window.addEventListener("DOMContentLoaded", Mi);
        }
      }
      Fn();
    }
    var $e;
    var V;
    var gr;
    var De;
    var hr;
    var jr;
    var Te;
    var At;
    var Ot;
  })();
})(undefined, undefined);