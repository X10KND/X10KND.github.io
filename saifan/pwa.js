/* Shared PWA setup and install button for the homepage and all game pages. */
(() => {
  'use strict';
  // Keep one anonymous, 8-character ID on this device. It is local-only for now;
  // no identifier or browsing activity is transmitted to a server by this project.
  const ANONYMOUS_ID_KEY = 'mathSproutAnonymousId';
  function makeAnonymousId() {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let id = '';
    if (window.crypto && typeof window.crypto.getRandomValues === 'function') {
      const bytes = new Uint8Array(8);
      window.crypto.getRandomValues(bytes);
      for (const byte of bytes) id += alphabet[byte % alphabet.length];
    } else {
      for (let i = 0; i < 8; i++) id += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    return id;
  }
  try {
    let anonymousId = window.localStorage.getItem(ANONYMOUS_ID_KEY);
    if (!/^[A-Za-z0-9]{8}$/.test(anonymousId || '')) {
      anonymousId = makeAnonymousId();
      window.localStorage.setItem(ANONYMOUS_ID_KEY, anonymousId);
    }
    window.mathSproutAnonymousId = anonymousId;
  } catch (_) {
    window.mathSproutAnonymousId = null;
  }

  const installButton = document.getElementById('install-btn');
  const script = [...document.scripts].find(item => /(?:^|\/)pwa\.js(?:\?|$)/.test(item.src));
  const appRoot = script ? new URL('.', script.src) : new URL('./', location.href);
  let installPrompt = null;

  if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
    if (installButton) installButton.hidden = true;
  }

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    if (installButton) {
      installButton.hidden = false;
      installButton.textContent = 'Install app';
      installButton.setAttribute('aria-label', 'Install Math Sprout on this device');
    }
  });

  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    if (installButton) installButton.hidden = true;
  });

  if (installButton) {
    installButton.addEventListener('click', async () => {
      if (installPrompt) {
        installPrompt.prompt();
        try {
          const choice = await installPrompt.userChoice;
          if (choice && choice.outcome === 'accepted') installButton.hidden = true;
        } catch (_) { /* The user can still install from the browser menu. */ }
        installPrompt = null;
        return;
      }
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      const message = isIOS
        ? 'To install Math Sprout on iPhone or iPad: open this page in Safari, tap Share, then choose “Add to Home Screen”.'
        : 'To install Math Sprout, open the browser menu and choose “Install app” or “Add to Home screen”. If that option is missing, open this site over HTTPS and try again.';
      window.alert(message);
    });
  }

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    // If an installed app already had a controlling worker, refresh the document
    // once when a replacement worker takes control so its HTML matches the new cache.
    const hadController = Boolean(navigator.serviceWorker.controller);
    let refreshingForUpdate = false;
    if (hadController) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (refreshingForUpdate) return;
        refreshingForUpdate = true;
        window.location.reload();
      });
    }
    const workerUrl = new URL('sw.js', appRoot);
    navigator.serviceWorker.register(workerUrl.href, { scope: appRoot.pathname }).catch(() => {
      // The site still works online if a browser blocks service workers.
    });
  }
})();
