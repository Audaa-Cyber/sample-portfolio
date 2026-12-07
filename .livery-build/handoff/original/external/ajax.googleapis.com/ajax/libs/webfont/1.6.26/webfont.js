/*
 * Copyright 2016 Small Batch, Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License"); you may not
 * use this file except in compliance with the License. You may obtain a copy of
 * the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS, WITHOUT
 * WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the
 * License for the specific language governing permissions and limitations under
 * the License.
 */
/* Web Font Loader v1.6.26 - (c) Adobe Systems, Google. License: Apache 2.0 */(function () {
  function aa(a, b, c) {
    return a.call.apply(a.bind, arguments);
  }
  function ba(a, b, c) {
    if (!a) {
      throw Error();
    }
    if (arguments.length > 2) {
      var d = Array.prototype.slice.call(arguments, 2);
      return function () {
        var c = Array.prototype.slice.call(arguments);
        Array.prototype.unshift.apply(c, d);
        return a.apply(b, c);
      };
    }
    return function () {
      return a.apply(b, arguments);
    };
  }
  function p(a, b, c) {
    p = Function.prototype.bind && Function.prototype.bind.toString().indexOf("native code") != -1 ? aa : ba;
    return p.apply(null, arguments);
  }
  var q = Date.now || function () {
    return +new Date();
  };
  function ca(a, b) {
    this.a = a;
    this.m = b || a;
    this.c = this.m.document;
  }
  var da = !!window.FontFace;
  function t(a, b, c, d) {
    b = a.c.createElement(b);
    if (c) {
      for (var e in c) {
        if (c.hasOwnProperty(e)) {
          if (e == "style") {
            b.style.cssText = c[e];
          } else {
            b.setAttribute(e, c[e]);
          }
        }
      }
    }
    if (d) {
      b.appendChild(a.c.createTextNode(d));
    }
    return b;
  }
  function u(a, b, c) {
    a = a.c.getElementsByTagName(b)[0];
    a ||= document.documentElement;
    a.insertBefore(c, a.lastChild);
  }
  function v(a) {
    if (a.parentNode) {
      a.parentNode.removeChild(a);
    }
  }
  function w(a, b, c) {
    b = b || [];
    c = c || [];
    var d = a.className.split(/\s+/);
    for (var e = 0; e < b.length; e += 1) {
      var f = false;
      for (var g = 0; g < d.length; g += 1) {
        if (b[e] === d[g]) {
          f = true;
          break;
        }
      }
      if (!f) {
        d.push(b[e]);
      }
    }
    b = [];
    for (e = 0; e < d.length; e += 1) {
      f = false;
      for (g = 0; g < c.length; g += 1) {
        if (d[e] === c[g]) {
          f = true;
          break;
        }
      }
      if (!f) {
        b.push(d[e]);
      }
    }
    a.className = b.join(" ").replace(/\s+/g, " ").replace(/^\s+|\s+$/, "");
  }
  function y(a, b) {
    var c = a.className.split(/\s+/);
    for (var d = 0, e = c.length; d < e; d++) {
      if (c[d] == b) {
        return true;
      }
    }
    return false;
  }
  function z(a) {
    if (typeof a.f === "string") {
      return a.f;
    }
    var b = a.m.location.protocol;
    if (b == "about:") {
      b = a.a.location.protocol;
    }
    if (b == "https:") {
      return "https:";
    } else {
      return "http:";
    }
  }
  function ea(a) {
    return a.m.location.hostname || a.a.location.hostname;
  }
  function A(a, b, c) {
    function d() {
      if (k && e && f) {
        k(g);
        k = null;
      }
    }
    b = t(a, "link", {
      rel: "stylesheet",
      href: b,
      media: "all"
    });
    var e = false;
    var f = true;
    var g = null;
    var k = c || null;
    if (da) {
      b.onload = function () {
        e = true;
        d();
      };
      b.onerror = function () {
        e = true;
        g = Error("Stylesheet failed to load");
        d();
      };
    } else {
      setTimeout(function () {
        e = true;
        d();
      }, 0);
    }
    u(a, "head", b);
  }
  function B(a, b, c, d) {
    var e = a.c.getElementsByTagName("head")[0];
    if (e) {
      var f = t(a, "script", {
        src: b
      });
      var g = false;
      f.onload = f.onreadystatechange = function () {
        if (!g && (!this.readyState || this.readyState == "loaded" || this.readyState == "complete")) {
          g = true;
          if (c) {
            c(null);
          }
          f.onload = f.onreadystatechange = null;
          if (f.parentNode.tagName == "HEAD") {
            e.removeChild(f);
          }
        }
      };
      e.appendChild(f);
      setTimeout(function () {
        if (!g) {
          g = true;
          if (c) {
            c(Error("Script load timeout"));
          }
        }
      }, d || 5000);
      return f;
    }
    return null;
  }
  ;
  function C() {
    this.a = 0;
    this.c = null;
  }
  function D(a) {
    a.a++;
    return function () {
      a.a--;
      E(a);
    };
  }
  function F(a, b) {
    a.c = b;
    E(a);
  }
  function E(a) {
    if (a.a == 0 && a.c) {
      a.c();
      a.c = null;
    }
  }
  ;
  function G(a) {
    this.a = a || "-";
  }
  G.prototype.c = function (a) {
    var b = [];
    for (var c = 0; c < arguments.length; c++) {
      b.push(arguments[c].replace(/[\W_]+/g, "").toLowerCase());
    }
    return b.join(this.a);
  };
  function H(a, b) {
    this.c = a;
    this.f = 4;
    this.a = "n";
    var c = (b || "n4").match(/^([nio])([1-9])$/i);
    if (c) {
      this.a = c[1];
      this.f = parseInt(c[2], 10);
    }
  }
  function fa(a) {
    return I(a) + " " + (a.f + "00") + " 300px " + J(a.c);
  }
  function J(a) {
    var b = [];
    a = a.split(/,\s*/);
    for (var c = 0; c < a.length; c++) {
      var d = a[c].replace(/['"]/g, "");
      if (d.indexOf(" ") != -1 || /^\d/.test(d)) {
        b.push("'" + d + "'");
      } else {
        b.push(d);
      }
    }
    return b.join(",");
  }
  function K(a) {
    return a.a + a.f;
  }
  function I(a) {
    var b = "normal";
    if (a.a === "o") {
      b = "oblique";
    } else if (a.a === "i") {
      b = "italic";
    }
    return b;
  }
  function ga(a) {
    var b = 4;
    var c = "n";
    var d = null;
    if (a) {
      if ((d = a.match(/(normal|oblique|italic)/i)) && d[1]) {
        c = d[1].substr(0, 1).toLowerCase();
      }
      if ((d = a.match(/([1-9]00|normal|bold)/i)) && d[1]) {
        if (/bold/i.test(d[1])) {
          b = 7;
        } else if (/[1-9]00/.test(d[1])) {
          b = parseInt(d[1].substr(0, 1), 10);
        }
      }
    }
    return c + b;
  }
  ;
  function ha(a, b) {
    this.c = a;
    this.f = a.m.document.documentElement;
    this.h = b;
    this.a = new G("-");
    this.j = b.events !== false;
    this.g = b.classes !== false;
  }
  function ia(a) {
    if (a.g) {
      w(a.f, [a.a.c("wf", "loading")]);
    }
    L(a, "loading");
  }
  function M(a) {
    if (a.g) {
      var b = y(a.f, a.a.c("wf", "active"));
      var c = [];
      var d = [a.a.c("wf", "loading")];
      if (!b) {
        c.push(a.a.c("wf", "inactive"));
      }
      w(a.f, c, d);
    }
    L(a, "inactive");
  }
  function L(a, b, c) {
    if (a.j && a.h[b]) {
      if (c) {
        a.h[b](c.c, K(c));
      } else {
        a.h[b]();
      }
    }
  }
  ;
  function ja() {
    this.c = {};
  }
  function ka(a, b, c) {
    var d = [];
    var e;
    for (e in b) {
      if (b.hasOwnProperty(e)) {
        var f = a.c[e];
        if (f) {
          d.push(f(b[e], c));
        }
      }
    }
    return d;
  }
  ;
  function N(a, b) {
    this.c = a;
    this.f = b;
    this.a = t(this.c, "span", {
      "aria-hidden": "true"
    }, this.f);
  }
  function O(a) {
    u(a.c, "body", a.a);
  }
  function P(a) {
    return "display:block;position:absolute;top:-9999px;left:-9999px;font-size:300px;width:auto;height:auto;line-height:normal;margin:0;padding:0;font-variant:normal;white-space:nowrap;font-family:" + J(a.c) + ";" + ("font-style:" + I(a) + ";font-weight:" + (a.f + "00") + ";");
  }
  ;
  function Q(a, b, c, d, e, f) {
    this.g = a;
    this.j = b;
    this.a = d;
    this.c = c;
    this.f = e || 3000;
    this.h = f || undefined;
  }
  Q.prototype.start = function () {
    var a = this.c.m.document;
    var b = this;
    var c = q();
    var d = new Promise(function (d, e) {
      function k() {
        if (q() - c >= b.f) {
          e();
        } else {
          a.fonts.load(fa(b.a), b.h).then(function (a) {
            if (a.length >= 1) {
              d();
            } else {
              setTimeout(k, 25);
            }
          }, function () {
            e();
          });
        }
      }
      k();
    });
    var e = new Promise(function (a, d) {
      setTimeout(d, b.f);
    });
    Promise.race([e, d]).then(function () {
      b.g(b.a);
    }, function () {
      b.j(b.a);
    });
  };
  function R(a, b, c, d, e, f, g) {
    this.v = a;
    this.B = b;
    this.c = c;
    this.a = d;
    this.s = g || "BESbswy";
    this.f = {};
    this.w = e || 3000;
    this.u = f || null;
    this.o = this.j = this.h = this.g = null;
    this.g = new N(this.c, this.s);
    this.h = new N(this.c, this.s);
    this.j = new N(this.c, this.s);
    this.o = new N(this.c, this.s);
    a = new H(this.a.c + ",serif", K(this.a));
    a = P(a);
    this.g.a.style.cssText = a;
    a = new H(this.a.c + ",sans-serif", K(this.a));
    a = P(a);
    this.h.a.style.cssText = a;
    a = new H("serif", K(this.a));
    a = P(a);
    this.j.a.style.cssText = a;
    a = new H("sans-serif", K(this.a));
    a = P(a);
    this.o.a.style.cssText = a;
    O(this.g);
    O(this.h);
    O(this.j);
    O(this.o);
  }
  var S = {
    D: "serif",
    C: "sans-serif"
  };
  var T = null;
  function U() {
    if (T === null) {
      var a = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(window.navigator.userAgent);
      T = !!a && (parseInt(a[1], 10) < 536 || parseInt(a[1], 10) === 536 && parseInt(a[2], 10) <= 11);
    }
    return T;
  }
  R.prototype.start = function () {
    this.f.serif = this.j.a.offsetWidth;
    this.f["sans-serif"] = this.o.a.offsetWidth;
    this.A = q();
    la(this);
  };
  function ma(a, b, c) {
    for (var d in S) {
      if (S.hasOwnProperty(d) && b === a.f[S[d]] && c === a.f[S[d]]) {
        return true;
      }
    }
    return false;
  }
  function la(a) {
    var b = a.g.a.offsetWidth;
    var c = a.h.a.offsetWidth;
    var d;
    if (!(d = b === a.f.serif && c === a.f["sans-serif"])) {
      d = U() && ma(a, b, c);
    }
    if (d) {
      if (q() - a.A >= a.w) {
        if (U() && ma(a, b, c) && (a.u === null || a.u.hasOwnProperty(a.a.c))) {
          V(a, a.v);
        } else {
          V(a, a.B);
        }
      } else {
        na(a);
      }
    } else {
      V(a, a.v);
    }
  }
  function na(a) {
    setTimeout(p(function () {
      la(this);
    }, a), 50);
  }
  function V(a, b) {
    setTimeout(p(function () {
      v(this.g.a);
      v(this.h.a);
      v(this.j.a);
      v(this.o.a);
      b(this.a);
    }, a), 0);
  }
  ;
  function W(a, b, c) {
    this.c = a;
    this.a = b;
    this.f = 0;
    this.o = this.j = false;
    this.s = c;
  }
  var X = null;
  W.prototype.g = function (a) {
    var b = this.a;
    if (b.g) {
      w(b.f, [b.a.c("wf", a.c, K(a).toString(), "active")], [b.a.c("wf", a.c, K(a).toString(), "loading"), b.a.c("wf", a.c, K(a).toString(), "inactive")]);
    }
    L(b, "fontactive", a);
    this.o = true;
    oa(this);
  };
  W.prototype.h = function (a) {
    var b = this.a;
    if (b.g) {
      var c = y(b.f, b.a.c("wf", a.c, K(a).toString(), "active"));
      var d = [];
      var e = [b.a.c("wf", a.c, K(a).toString(), "loading")];
      if (!c) {
        d.push(b.a.c("wf", a.c, K(a).toString(), "inactive"));
      }
      w(b.f, d, e);
    }
    L(b, "fontinactive", a);
    oa(this);
  };
  function oa(a) {
    if (--a.f == 0 && a.j) {
      if (a.o) {
        a = a.a;
        if (a.g) {
          w(a.f, [a.a.c("wf", "active")], [a.a.c("wf", "loading"), a.a.c("wf", "inactive")]);
        }
        L(a, "active");
      } else {
        M(a.a);
      }
    }
  }
  ;
  function pa(a) {
    this.j = a;
    this.a = new ja();
    this.h = 0;
    this.f = this.g = true;
  }
  pa.prototype.load = function (a) {
    this.c = new ca(this.j, a.context || this.j);
    this.g = a.events !== false;
    this.f = a.classes !== false;
    qa(this, new ha(this.c, a), a);
  };
  function ra(a, b, c, d, e) {
    var f = --a.h == 0;
    if (a.f || a.g) {
      setTimeout(function () {
        var a = e || null;
        var k = d || null || {};
        if (c.length === 0 && f) {
          M(b.a);
        } else {
          b.f += c.length;
          if (f) {
            b.j = f;
          }
          var h;
          var m = [];
          for (h = 0; h < c.length; h++) {
            var l = c[h];
            var n = k[l.c];
            var r = b.a;
            var x = l;
            if (r.g) {
              w(r.f, [r.a.c("wf", x.c, K(x).toString(), "loading")]);
            }
            L(r, "fontloading", x);
            r = null;
            if (X === null) {
              X = window.FontFace ? (x = /Gecko.*Firefox\/(\d+)/.exec(window.navigator.userAgent)) ? parseInt(x[1], 10) > 42 : true : false;
            }
            if (X) {
              r = new Q(p(b.g, b), p(b.h, b), b.c, l, b.s, n);
            } else {
              r = new R(p(b.g, b), p(b.h, b), b.c, l, b.s, a, n);
            }
            m.push(r);
          }
          for (h = 0; h < m.length; h++) {
            m[h].start();
          }
        }
      }, 0);
    }
  }
  function qa(a, b, c) {
    var d = [];
    var e = c.timeout;
    ia(b);
    var d = ka(a.a, c, a.c);
    var f = new W(a.c, b, e);
    a.h = d.length;
    b = 0;
    for (c = d.length; b < c; b++) {
      d[b].load(function (b, d, c) {
        ra(a, f, b, d, c);
      });
    }
  }
  ;
  function sa(a, b) {
    this.c = a;
    this.a = b;
  }
  function ta(a, b, c) {
    var d = z(a.c);
    a = (a.a.api || "fast.fonts.net/jsapi").replace(/^.*http(s?):(\/\/)?/, "");
    return d + "//" + a + "/" + b + ".js" + (c ? "?v=" + c : "");
  }
  sa.prototype.load = function (a) {
    function b() {
      if (f["__mti_fntLst" + d]) {
        var c = f["__mti_fntLst" + d]();
        var e = [];
        var h;
        if (c) {
          for (var m = 0; m < c.length; m++) {
            var l = c[m].fontfamily;
            if (c[m].fontStyle != undefined && c[m].fontWeight != undefined) {
              h = c[m].fontStyle + c[m].fontWeight;
              e.push(new H(l, h));
            } else {
              e.push(new H(l));
            }
          }
        }
        a(e);
      } else {
        setTimeout(function () {
          b();
        }, 50);
      }
    }
    var c = this;
    var d = c.a.projectId;
    var e = c.a.version;
    if (d) {
      var f = c.c.m;
      B(this.c, ta(c, d, e), function (e) {
        if (e) {
          a([]);
        } else {
          f["__MonotypeConfiguration__" + d] = function () {
            return c.a;
          };
          b();
        }
      }).id = "__MonotypeAPIScript__" + d;
    } else {
      a([]);
    }
  };
  function ua(a, b) {
    this.c = a;
    this.a = b;
  }
  ua.prototype.load = function (a) {
    var b;
    var c;
    var d = this.a.urls || [];
    var e = this.a.families || [];
    var f = this.a.testStrings || {};
    var g = new C();
    b = 0;
    for (c = d.length; b < c; b++) {
      A(this.c, d[b], D(g));
    }
    var k = [];
    b = 0;
    for (c = e.length; b < c; b++) {
      d = e[b].split(":");
      if (d[1]) {
        for (var h = d[1].split(","), m = 0; m < h.length; m += 1) {
          k.push(new H(d[0], h[m]));
        }
      } else {
        k.push(new H(d[0]));
      }
    }
    F(g, function () {
      a(k, f);
    });
  };
  function va(a, b, c) {
    if (a) {
      this.c = a;
    } else {
      this.c = b + wa;
    }
    this.a = [];
    this.f = [];
    this.g = c || "";
  }
  var wa = "//fonts.googleapis.com/css";
  function xa(a, b) {
    for (var c = b.length, d = 0; d < c; d++) {
      var e = b[d].split(":");
      if (e.length == 3) {
        a.f.push(e.pop());
      }
      var f = "";
      if (e.length == 2 && e[1] != "") {
        f = ":";
      }
      a.a.push(e.join(f));
    }
  }
  function ya(a) {
    if (a.a.length == 0) {
      throw Error("No fonts to load!");
    }
    if (a.c.indexOf("kit=") != -1) {
      return a.c;
    }
    for (var b = a.a.length, c = [], d = 0; d < b; d++) {
      c.push(a.a[d].replace(/ /g, "+"));
    }
    b = a.c + "?family=" + c.join("%7C");
    if (a.f.length > 0) {
      b += "&subset=" + a.f.join(",");
    }
    if (a.g.length > 0) {
      b += "&text=" + encodeURIComponent(a.g);
    }
    return b;
  }
  ;
  function za(a) {
    this.f = a;
    this.a = [];
    this.c = {};
  }
  var Aa = {
    latin: "BESbswy",
    "latin-ext": "çöüğş",
    cyrillic: "йяЖ",
    greek: "αβΣ",
    khmer: "កខគ",
    Hanuman: "កខគ"
  };
  var Ba = {
    thin: "1",
    extralight: "2",
    "extra-light": "2",
    ultralight: "2",
    "ultra-light": "2",
    light: "3",
    regular: "4",
    book: "4",
    medium: "5",
    "semi-bold": "6",
    semibold: "6",
    "demi-bold": "6",
    demibold: "6",
    bold: "7",
    "extra-bold": "8",
    extrabold: "8",
    "ultra-bold": "8",
    ultrabold: "8",
    black: "9",
    heavy: "9",
    l: "3",
    r: "4",
    b: "7"
  };
  var Ca = {
    i: "i",
    italic: "i",
    n: "n",
    normal: "n"
  };
  var Da = /^(thin|(?:(?:extra|ultra)-?)?light|regular|book|medium|(?:(?:semi|demi|extra|ultra)-?)?bold|black|heavy|l|r|b|[1-9]00)?(n|i|normal|italic)?$/;
  function Ea(a) {
    for (var b = a.f.length, c = 0; c < b; c++) {
      var d = a.f[c].split(":");
      var e = d[0].replace(/\+/g, " ");
      var f = ["n4"];
      if (d.length >= 2) {
        var g;
        var k = d[1];
        g = [];
        if (k) {
          var k = k.split(",");
          for (var h = k.length, m = 0; m < h; m++) {
            var l;
            l = k[m];
            if (l.match(/^[\w-]+$/)) {
              var n = Da.exec(l.toLowerCase());
              if (n == null) {
                l = "";
              } else {
                l = n[2];
                l = l == null || l == "" ? "n" : Ca[l];
                n = n[1];
                if (n == null || n == "") {
                  n = "4";
                } else {
                  var r = Ba[n];
                  var n = r ? r : isNaN(n) ? "4" : n.substr(0, 1);
                }
                l = [l, n].join("");
              }
            } else {
              l = "";
            }
            if (l) {
              g.push(l);
            }
          }
        }
        if (g.length > 0) {
          f = g;
        }
        if (d.length == 3) {
          d = d[2];
          g = [];
          d = d ? d.split(",") : g;
          if (d.length > 0 && (d = Aa[d[0]])) {
            a.c[e] = d;
          }
        }
      }
      if (!a.c[e]) {
        if (d = Aa[e]) {
          a.c[e] = d;
        }
      }
      for (d = 0; d < f.length; d += 1) {
        a.a.push(new H(e, f[d]));
      }
    }
  }
  ;
  function Fa(a, b) {
    this.c = a;
    this.a = b;
  }
  var Ga = {
    Arimo: true,
    Cousine: true,
    Tinos: true
  };
  Fa.prototype.load = function (a) {
    var b = new C();
    var c = this.c;
    var d = new va(this.a.api, z(c), this.a.text);
    var e = this.a.families;
    xa(d, e);
    var f = new za(e);
    Ea(f);
    A(c, ya(d), D(b));
    F(b, function () {
      a(f.a, f.c, Ga);
    });
  };
  function Ha(a, b) {
    this.c = a;
    this.a = b;
  }
  Ha.prototype.load = function (a) {
    var b = this.a.id;
    var c = this.c.m;
    if (b) {
      B(this.c, (this.a.api || "http://m-d02c642e83.localhost:3200/_hosts/use.typekit.net") + "/" + b + ".js", function (b) {
        if (b) {
          a([]);
        } else if (c.Typekit && c.Typekit.config && c.Typekit.config.fn) {
          b = c.Typekit.config.fn;
          var e = [];
          for (var f = 0; f < b.length; f += 2) {
            var g = b[f];
            for (var k = b[f + 1], h = 0; h < k.length; h++) {
              e.push(new H(g, k[h]));
            }
          }
          try {
            c.Typekit.load({
              events: false,
              classes: false,
              async: true
            });
          } catch (m) {}
          a(e);
        }
      }, 2000);
    } else {
      a([]);
    }
  };
  function Ia(a, b) {
    this.c = a;
    this.f = b;
    this.a = [];
  }
  Ia.prototype.load = function (a) {
    var b = this.f.id;
    var c = this.c.m;
    var d = this;
    if (b) {
      c.__webfontfontdeckmodule__ ||= {};
      c.__webfontfontdeckmodule__[b] = function (b, c) {
        for (var g = 0, k = c.fonts.length; g < k; ++g) {
          var h = c.fonts[g];
          d.a.push(new H(h.name, ga("font-weight:" + h.weight + ";font-style:" + h.style)));
        }
        a(d.a);
      };
      B(this.c, z(this.c) + (this.f.api || "//f.fontdeck.com/s/css/js/") + ea(this.c) + "/" + b + ".js", function (b) {
        if (b) {
          a([]);
        }
      });
    } else {
      a([]);
    }
  };
  var Y = new pa(window);
  Y.a.c.custom = function (a, b) {
    return new ua(b, a);
  };
  Y.a.c.fontdeck = function (a, b) {
    return new Ia(b, a);
  };
  Y.a.c.monotype = function (a, b) {
    return new sa(b, a);
  };
  Y.a.c.typekit = function (a, b) {
    return new Ha(b, a);
  };
  Y.a.c.google = function (a, b) {
    return new Fa(b, a);
  };
  var Z = {
    load: p(Y.load, Y)
  };
  if (typeof define === "function" && define.amd) {
    define(function () {
      return Z;
    });
  } else if (typeof module !== "undefined" && module.exports) {
    module.exports = Z;
  } else {
    window.WebFont = Z;
    if (window.WebFontConfig) {
      Y.load(window.WebFontConfig);
    }
  }
})();