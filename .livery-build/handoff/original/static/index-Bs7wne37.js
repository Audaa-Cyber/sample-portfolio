(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) {
    return;
  }
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) {
    n(e);
  }
  new MutationObserver(e => {
    for (let t of e) {
      if (t.type === `childList`) {
        for (let e of t.addedNodes) {
          if (e.tagName === `LINK` && e.rel === `modulepreload`) {
            n(e);
          }
        }
      }
    }
  }).observe(document, {
    childList: true,
    subtree: true
  });
  function t(e) {
    let t = {};
    if (e.integrity) {
      t.integrity = e.integrity;
    }
    if (e.referrerPolicy) {
      t.referrerPolicy = e.referrerPolicy;
    }
    t.credentials = e.crossOrigin === `use-credentials` ? `include` : e.crossOrigin === `anonymous` ? `omit` : `same-origin`;
    return t;
  }
  function n(e) {
    if (e.ep) {
      return;
    }
    e.ep = true;
    let n = t(e);
    fetch(e.href, n);
  }
})();
var e = `lofi-reopen`;
function t() {
  try {
    let t = sessionStorage.getItem(e);
    sessionStorage.removeItem(e);
    if (t === `wallet` || t === `swap`) {
      return t;
    } else {
      return null;
    }
  } catch {
    return null;
  }
}
var n = t();
function r(t) {
  if (n) {
    return false;
  }
  try {
    sessionStorage.setItem(e, t);
  } catch {
    return false;
  }
  window.location.reload();
  return true;
}
var i = `mysten-dapp-kit:selected-wallet-and-address`;
function a() {
  try {
    return localStorage.getItem(i);
  } catch {
    return null;
  }
}
function o() {
  return !!a();
}
function s() {
  var e;
  var t;
  let n = (e = a()) == null ? undefined : e.split(`:`)[0];
  if (!!n && !!/^phantom$/i.test(n) && ((t = window.phantom) == null || !t.sui)) {
    try {
      localStorage.removeItem(i);
    } catch {}
  }
}
var c = `modulepreload`;
function l(e) {
  return `/${e}`;
}
var u = {};
function d(e) {
  return e.pathname.endsWith(`.css`);
}
function f(e, t, n) {
  let r = Promise.resolve();
  if (t && t.length > 0) {
    let e;
    let i = document.querySelector(`meta[property=csp-nonce]`);
    let a = (i == null ? undefined : i.nonce) || (i == null ? undefined : i.getAttribute(`nonce`));
    function o(e) {
      return Promise.all(e.map(e => Promise.resolve(e).then(e => ({
        status: `fulfilled`,
        value: e
      }), e => ({
        status: `rejected`,
        reason: e
      }))));
    }
    function s(e) {
      if (import.meta.resolve) {
        return new URL(import.meta.resolve(e));
      } else {
        return new URL(e, import.meta.url);
      }
    }
    r = o(t.map(t => {
      t = l(t, n);
      let r = s(t);
      if (r.href in u) {
        return;
      }
      u[r.href] = true;
      let i = d(r);
      if (e === undefined) {
        e = {
          all: new Set(),
          styles: new Set()
        };
        let t = document.getElementsByTagName(`link`);
        for (let n = t.length - 1; n >= 0; n--) {
          let r = t[n];
          e.all.add(r.href);
          if (r.rel === `stylesheet`) {
            e.styles.add(r.href);
          }
        }
      }
      if ((i ? e.styles : e.all).has(r.href)) {
        return;
      }
      let o = document.createElement(`link`);
      o.rel = i ? `stylesheet` : c;
      if (!i) {
        o.as = `script`;
      }
      o.crossOrigin = ``;
      o.href = r.href;
      if (a) {
        o.setAttribute(`nonce`, a);
      }
      document.head.appendChild(o);
      if (i) {
        return new Promise((e, t) => {
          o.addEventListener(`load`, e);
          o.addEventListener(`error`, () => t(Error(`Unable to preload CSS for ${r}`)));
        });
      }
    }).filter(e => e !== undefined));
  }
  function i(e) {
    let t = new Event(`vite:preloadError`, {
      cancelable: true
    });
    t.payload = e;
    window.dispatchEvent(t);
    if (!t.defaultPrevented) {
      throw e;
    }
  }
  return r.then(t => {
    for (let e of t || []) {
      if (e.status === `rejected`) {
        i(e.reason);
      }
    }
    return e().catch(i);
  });
}
s();
var p;
var m = () => p ??= f(() => import(`./boot-3etUfk5i.js`).then(e => e.t), []).catch(e => {
  p = undefined;
  throw e;
});
var h = e => e.target instanceof Element ? e.target.closest(`[data-lofi-open]`) : null;
var g = e => e.dataset.lofiOpen === `swap` ? `swap` : `wallet`;
function _(e) {
  let t = e.getAttribute(`href`);
  if (e instanceof HTMLAnchorElement && t && !t.startsWith(`#`)) {
    return e.href;
  } else {
    return null;
  }
}
document.addEventListener(`click`, e => {
  let t = h(e);
  if (!t) {
    return;
  }
  let n = _(t);
  if (n && (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)) {
    return;
  }
  e.preventDefault();
  let i = g(t);
  m().then(({
    open: e
  }) => e(i)).catch(e => {
    if (n) {
      window.location.href = n;
    } else if (!r(i)) {
      v(e);
    }
  });
});
for (let e of [`pointerover`, `focusin`, `touchstart`]) {
  document.addEventListener(e, e => {
    let t = h(e);
    if (t) {
      m().then(({
        prefetch: e
      }) => e(g(t)), () => undefined);
    }
  }, {
    passive: true
  });
}
if (n) {
  let e = n;
  m().then(({
    open: t
  }) => t(e), v);
} else if (o()) {
  let e = () => void m().catch(() => undefined);
  if (`requestIdleCallback` in window) {
    window.requestIdleCallback(e, {
      timeout: 4000
    });
  } else {
    setTimeout(e, 1500);
  }
}
function v(e) {
  var t;
  let n = e instanceof TypeError && /module/i.test(e.message) ? `The wallet couldn't load. Check your connection, then reload the page.` : `This browser can't run the wallet. Update your browser or iOS, or open ${window.location.hostname} in your wallet app's browser.`;
  let r = document.getElementById(`turbos-notification-container`);
  if (!r) {
    r = document.createElement(`div`);
    r.id = `turbos-notification-container`;
    r.setAttribute(`aria-live`, `polite`);
    document.body.append(r);
  }
  if ((t = r.querySelector(`.lofi-load-error`)) != null) {
    t.remove();
  }
  let i = document.createElement(`div`);
  i.className = `turbos-notification turbos-notification-error lofi-load-error`;
  i.setAttribute(`role`, `alert`);
  i.innerHTML = `<div class="turbos-notification-header"><div class="turbos-notification-title"><span aria-hidden="true">✕</span><span>Error</span></div><button type="button" class="turbos-notification-close" aria-label="Dismiss">×</button></div><div class="turbos-notification-message"></div>`;
  i.querySelector(`.turbos-notification-message`).textContent = n;
  i.querySelector(`button`).addEventListener(`click`, () => i.remove());
  r.append(i);
}
export { r as a, a as i, i as n, o as r, f as t };