(function() {
  const PREFIX = 'opendyslexic_';
  let styleEl = null;
  let bgStyleEl = null;
  let enabled = true;

  const DEFAULTS = {
    bold: false,
    fontSize: 100,
    letterSpacing: 0,
    wordSpacing: 0,
    lineHeight: 150,
    bgColor: 'none'
  };

  let currentOpts = { ...DEFAULTS };

  function getFontCSS() {
    return [
      `@font-face { font-family: 'OpenDyslexic'; src: url('${chrome.runtime.getURL("fonts/OpenDyslexic-Regular.woff2")}') format('woff2'); font-weight: normal; font-style: normal; font-display: swap; }`,
      `@font-face { font-family: 'OpenDyslexic'; src: url('${chrome.runtime.getURL("fonts/OpenDyslexic-Bold.woff2")}') format('woff2'); font-weight: bold; font-style: normal; font-display: swap; }`,
      `@font-face { font-family: 'OpenDyslexic'; src: url('${chrome.runtime.getURL("fonts/OpenDyslexic-Italic.woff2")}') format('woff2'); font-weight: normal; font-style: italic; font-display: swap; }`,
      `@font-face { font-family: 'OpenDyslexic'; src: url('${chrome.runtime.getURL("fonts/OpenDyslexic-Bold-Italic.woff2")}') format('woff2'); font-weight: bold; font-style: italic; font-display: swap; }`
    ].join('\n');
  }

  function getRuleCSS(opts) {
    const rules = [
      `font-family: "OpenDyslexic", sans-serif !important`
    ];
    if (opts.bold) rules.push(`font-weight: bold !important`);
    if (opts.fontSize !== 100) rules.push(`font-size: ${opts.fontSize}% !important`);
    if (opts.letterSpacing > 0) rules.push(`letter-spacing: ${(opts.letterSpacing / 100).toFixed(2)}em !important`);
    if (opts.wordSpacing > 0) rules.push(`word-spacing: ${(opts.wordSpacing / 100).toFixed(2)}em !important`);
    if (opts.lineHeight !== 100) rules.push(`line-height: ${(opts.lineHeight / 100).toFixed(1)} !important`);
    return `*, *::before, *::after { ${rules.join('; ')} }`;
  }

  function pageHasBg() {
    try {
      const htmlBg = getComputedStyle(document.documentElement).backgroundColor;
      const bodyBg = document.body ? getComputedStyle(document.body).backgroundColor : '';
      const isTransparent = (c) => !c || c === 'transparent' || c === 'rgba(0, 0, 0, 0)';
      const isWhite = (c) => c === 'rgb(255, 255, 255)';
      if (isTransparent(htmlBg) && isTransparent(bodyBg)) return false;
      if (isWhite(htmlBg) && isWhite(bodyBg)) return false;
      if (isTransparent(htmlBg) && isWhite(bodyBg)) return false;
      if (isWhite(htmlBg) && isTransparent(bodyBg)) return false;
      return true;
    } catch (e) {
      return false;
    }
  }

  function getBgCSS(color) {
    const hasBg = pageHasBg();
    if (hasBg) return '';
    if (color === 'cream') {
      return 'html { background-color: #FFF8E7 !important; }';
    }
    if (color === 'dark') {
      return [
        'html { background-color: #0d1117 !important; }',
        'html, body { color: #c9d1d9 !important; }',
        'a { color: #58a6ff !important; }',
        'a:visited { color: #8957e5 !important; }'
      ].join(' ');
    }
    return '';
  }

  function apply() {
    if (!enabled) return;
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'opendyslexic-style';
      document.documentElement.insertBefore(styleEl, document.head || document.documentElement.firstChild);
    }
    styleEl.textContent = getFontCSS() + '\n' + getRuleCSS(currentOpts);

    if (currentOpts.bgColor && currentOpts.bgColor !== 'none') {
      const bgCSS = getBgCSS(currentOpts.bgColor);
      if (bgCSS) {
        if (!bgStyleEl) {
          bgStyleEl = document.createElement('style');
          bgStyleEl.id = 'opendyslexic-bg';
          document.documentElement.insertBefore(bgStyleEl, document.head || document.documentElement.firstChild);
        }
        bgStyleEl.textContent = bgCSS;
      } else {
        if (bgStyleEl) { bgStyleEl.remove(); bgStyleEl = null; }
      }
    } else {
      if (bgStyleEl) { bgStyleEl.remove(); bgStyleEl = null; }
    }
  }

  function remove() {
    if (styleEl) { styleEl.remove(); styleEl = null; }
    if (bgStyleEl) { bgStyleEl.remove(); bgStyleEl = null; }
  }

  function updateOpts(opts) {
    currentOpts = { ...DEFAULTS, ...opts };
    if (enabled) { remove(); apply(); }
  }

  chrome.storage.sync.get(null, (data) => {
    const storedEnabled = data[PREFIX + 'enabled'];
    enabled = storedEnabled !== undefined ? storedEnabled : true;
    const opts = {};
    for (const key of Object.keys(DEFAULTS)) {
      const v = data[PREFIX + key];
      if (v !== undefined) opts[key] = v;
    }
    updateOpts(opts);
    if (enabled) apply();
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'sync') return;
    let changed = false;
    for (const key of Object.keys(changes)) {
      if (!key.startsWith(PREFIX)) continue;
      changed = true;
      const shortKey = key.slice(PREFIX.length);
      if (shortKey === 'enabled') {
        enabled = changes[key].newValue;
      } else if (shortKey in DEFAULTS) {
        currentOpts[shortKey] = changes[key].newValue;
      }
    }
    if (changed) {
      remove();
      if (enabled) apply();
    }
  });
})();
