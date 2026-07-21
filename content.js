(function() {
  const FONT_FAMILY = '"OpenDyslexic", sans-serif';

  const STORAGE_KEY = 'opendyslexic_enabled';

  let styleEl = null;
  let enabled = true;

  function css() {
    return `
@font-face {
  font-family: 'OpenDyslexic';
  src: url('${chrome.runtime.getURL("fonts/OpenDyslexic-Regular.woff2")}') format('woff2');
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'OpenDyslexic';
  src: url('${chrome.runtime.getURL("fonts/OpenDyslexic-Bold.woff2")}') format('woff2');
  font-weight: bold;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'OpenDyslexic';
  src: url('${chrome.runtime.getURL("fonts/OpenDyslexic-Italic.woff2")}') format('woff2');
  font-weight: normal;
  font-style: italic;
  font-display: swap;
}
@font-face {
  font-family: 'OpenDyslexic';
  src: url('${chrome.runtime.getURL("fonts/OpenDyslexic-Bold-Italic.woff2")}') format('woff2');
  font-weight: bold;
  font-style: italic;
  font-display: swap;
}
*, *::before, *::after {
  font-family: ${FONT_FAMILY} !important;
}
`;
  }

  function apply() {
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'opendyslexic-style';
      styleEl.textContent = css();
      document.documentElement.insertBefore(styleEl, document.head || document.documentElement.firstChild);
    }
  }

  function remove() {
    if (styleEl) {
      styleEl.remove();
      styleEl = null;
    }
  }

  function toggle(state) {
    enabled = state;
    if (enabled) apply();
    else remove();
  }

  chrome.storage.sync.get(STORAGE_KEY, (data) => {
    const stored = data[STORAGE_KEY];
    if (stored !== undefined) {
      toggle(stored);
    } else {
      apply();
    }
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'sync' && changes[STORAGE_KEY]) {
      toggle(changes[STORAGE_KEY].newValue);
    }
  });
})();
