(function() {
  const PREFIX = 'opendyslexic_';
  let styleEl = null;
  let bgStyleEl = null;
  let enabled = true;
  let pageLoaded = false;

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
      `font-family: "OpenDyslexic", sans-serif !important`,
      `letter-spacing: ${(opts.letterSpacing / 100).toFixed(2)}em !important`,
      `word-spacing: ${(opts.wordSpacing / 100).toFixed(2)}em !important`,
      `line-height: ${(opts.lineHeight / 100).toFixed(1)} !important`
    ];
    if (opts.bold) rules.push(`font-weight: bold !important`);
    if (opts.fontSize !== 100) rules.push(`font-size: ${opts.fontSize}% !important`);
    return `*, *::before, *::after { ${rules.join('; ')} }`;
  }

  function pageHasBg() {
    try {
      const htmlBg = getComputedStyle(document.documentElement).backgroundColor;
      const bodyBg = document.body ? getComputedStyle(document.body).backgroundColor : '';
      const isBlank = (c) => !c || c === 'transparent' || c === 'rgba(0, 0, 0, 0)';
      return !(isBlank(htmlBg) && isBlank(bodyBg));
    } catch (e) {
      return false;
    }
  }

  function pageAlreadyDark() {
    try {
      if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return true;
      const html = document.documentElement;
      if (html.getAttribute('data-theme') === 'dark' || html.getAttribute('data-bs-theme') === 'dark') return true;
      const bg = document.body ? getComputedStyle(document.body).backgroundColor : '';
      if (!bg || bg === 'transparent' || bg === 'rgba(0,0,0,0)') return false;
      const m = bg.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
      if (m) {
        const [r, g, b] = [parseInt(m[1]), parseInt(m[2]), parseInt(m[3])];
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        return lum < 0.3;
      }
    } catch (e) {}
    return false;
  }

  function getBgCSS(color) {
    if (color === 'cream') {
      if (pageHasBg()) return '';
      return 'html { background-color: #FFF8E7 !important; }';
    }
    if (color === 'dark') {
      if (pageAlreadyDark()) return '';
      const containers = 'html,body,div,section,article,header,footer,nav,main,aside,form,fieldset,table,tr,td,th,tbody,thead,tfoot,ul,ol,li,p,h1,h2,h3,h4,h5,h6,blockquote,figure,figcaption,dl,dt,dd,details,summary,address';
      const textEls = containers + ',span,a,label,legend,caption,small,strong,em,b,i,u,s,mark,ins,del,sub,sup,q,cite,abbr,time,code,pre,kbd,samp,var,output';
      return [
        'html { background: #0d1117 none !important; color-scheme: dark !important; }',
        containers + ' { background: rgba(13,17,23,0.85) none !important; backdrop-filter: blur(3px) !important; -webkit-backdrop-filter: blur(3px) !important; }',
        textEls + ' { color: #c9d1d9 !important; border-color: #30363d !important; }',
        'a { color: #58a6ff !important; }',
        'a:visited { color: #8957e5 !important; }',
        'input:not([type="image"]):not([type="radio"]):not([type="checkbox"]), textarea, select, button, [contenteditable] { background: #21262d none !important; }',
        'code, pre, kbd, samp { background: #161b22 none !important; }',
        'img:not([src*=".svg"]):not([src*="logo"]):not([src*="icon"]):not([src*="badge"]) { filter: brightness(0.8) !important; }'
      ].join(' ');
    }
    return '';
  }

  function applyFont() {
    if (!enabled) return;
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'opendyslexic-style';
      document.documentElement.insertBefore(styleEl, document.head || document.documentElement.firstChild);
    }
    styleEl.textContent = getFontCSS() + '\n' + getRuleCSS(currentOpts);
  }

  function injectBgCSS(color) {
    if (!enabled || !color || color === 'none') {
      if (bgStyleEl) { bgStyleEl.remove(); bgStyleEl = null; }
      return;
    }
    const css = getBgCSS(color);
    if (css) {
      if (!bgStyleEl) {
        bgStyleEl = document.createElement('style');
        bgStyleEl.id = 'opendyslexic-bg';
        (document.head || document.documentElement).appendChild(bgStyleEl);
      }
      bgStyleEl.textContent = css;
    } else {
      if (bgStyleEl) { bgStyleEl.remove(); bgStyleEl = null; }
    }
  }

  function scheduleBg() {
    if (pageLoaded) {
      injectBgCSS(currentOpts.bgColor);
    } else {
      window.addEventListener('load', () => {
        pageLoaded = true;
        injectBgCSS(currentOpts.bgColor);
      }, { once: true });
    }
  }

  function remove() {
    if (styleEl) { styleEl.remove(); styleEl = null; }
    if (bgStyleEl) { bgStyleEl.remove(); bgStyleEl = null; }
  }

  function updateOpts(opts) {
    currentOpts = { ...DEFAULTS, ...opts };
    if (!enabled) { remove(); return; }
    remove();
    applyFont();
    scheduleBg();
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
      if (enabled) { applyFont(); scheduleBg(); }
    }
  });
})();
