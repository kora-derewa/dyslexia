const STORAGE_PREFIX = 'opendyslexic_';

const DEFAULTS = {
  enabled: true,
  lang: 'pl',
  bold: false,
  fontSize: 100,
  letterSpacing: 5,
  wordSpacing: 10,
  lineHeight: 150,
  bgColor: 'none'
};

const i18n = {
  pl: {
    title: 'dyslexia by derewa',
    enabled: 'W\u0142\u0105czony',
    disabled: 'Wy\u0142\u0105czony',
    langLabel: 'J\u0119zyk',
    advanced: 'Opcje zaawansowane',
    bold: 'Pogrubienie tekstu',
    fontSize: 'Rozmiar czcionki',
    letterSpacing: 'Odst\u0119py mi\u0119dzy literami',
    wordSpacing: 'Odst\u0119py mi\u0119dzy wyrazami',
    lineHeight: 'Odst\u0119py mi\u0119dzy wierszami',
    bgLabel: 'T\u0142o strony',
    bgNone: 'Bez zmian',
    bgCream: 'Kremowe',
    bgDark: 'Ciemne',
    reset: 'Resetuj ustawienia'
  },
  be: {
    title: 'dyslexia by derewa',
    enabled: '\u0423\u043a\u043b\u044e\u0447\u0430\u043d\u044b',
    disabled: '\u0412\u044b\u043a\u043b\u044e\u0447\u0430\u043d\u044b',
    langLabel: '\u041c\u043e\u0432\u0430',
    advanced: '\u041f\u0430\u0448\u044b\u0440\u0430\u043d\u044b\u044f \u043d\u0430\u043b\u0430\u0434\u044b',
    bold: '\u0422\u043b\u0443\u0441\u0442\u044b \u0442\u044d\u043a\u0441\u0442',
    fontSize: '\u041f\u0430\u043c\u0435\u0440 \u0448\u0440\u044b\u0444\u0442\u0430',
    letterSpacing: '\u041f\u0440\u0430\u0431\u0435\u043b \u043f\u0430\u043c\u0456\u0436 \u043b\u0456\u0442\u0430\u0440\u0430\u043c\u0456',
    wordSpacing: '\u041f\u0440\u0430\u0431\u0435\u043b \u043f\u0430\u043c\u0456\u0436 \u0441\u043b\u043e\u0432\u0430\u043c\u0456',
    lineHeight: '\u0412\u044b\u0448\u044b\u043d\u044f \u0440\u0430\u0434\u043a\u0430',
    bgLabel: '\u0424\u043e\u043d \u0441\u0442\u0430\u0440\u043e\u043d\u043a\u0456',
    bgNone: '\u0411\u0435\u0437 \u0437\u043c\u0435\u043d',
    bgCream: '\u041a\u0440\u044d\u043c\u0430\u0432\u044b',
    bgDark: '\u0426\u0451\u043c\u043d\u044b',
    reset: '\u0421\u043a\u0456\u043d\u0443\u0446\u044c \u043d\u0430\u043b\u0430\u0434\u044b'
  },
  en: {
    title: 'dyslexia by derewa',
    enabled: 'Enabled',
    disabled: 'Disabled',
    langLabel: 'Language',
    advanced: 'Advanced options',
    bold: 'Bold text',
    fontSize: 'Font size',
    letterSpacing: 'Letter spacing',
    wordSpacing: 'Word spacing',
    lineHeight: 'Line height',
    bgLabel: 'Background color',
    bgNone: 'None',
    bgCream: 'Cream',
    bgDark: 'Dark',
    reset: 'Reset settings'
  }
};

const els = {
  title: document.getElementById('title'),
  toggle: document.getElementById('toggle'),
  statusText: document.getElementById('status-text'),
  langSelect: document.getElementById('lang-select'),
  advancedSummary: document.getElementById('advanced-summary'),
  optBold: document.getElementById('opt-bold'),
  optBoldLabel: document.getElementById('opt-bold-label'),
  optSize: document.getElementById('opt-size'),
  optSizeVal: document.getElementById('opt-size-val'),
  optSizeLabel: document.getElementById('opt-size-label'),
  optLs: document.getElementById('opt-ls'),
  optLsVal: document.getElementById('opt-ls-val'),
  optLsLabel: document.getElementById('opt-ls-label'),
  optWs: document.getElementById('opt-ws'),
  optWsVal: document.getElementById('opt-ws-val'),
  optWsLabel: document.getElementById('opt-ws-label'),
  optLh: document.getElementById('opt-lh'),
  optLhVal: document.getElementById('opt-lh-val'),
  optLhLabel: document.getElementById('opt-lh-label'),
  optBg: document.getElementById('opt-bg'),
  optBgLabel: document.getElementById('opt-bg-label'),
  bgNone: document.getElementById('bg-none'),
  bgCream: document.getElementById('bg-cream'),
  bgDark: document.getElementById('bg-dark'),
  langLabel: document.getElementById('lang-label'),
  resetBtn: document.getElementById('reset-btn')
};

let currentLang = 'pl';

function applyLang(lang) {
  currentLang = lang;
  const t = i18n[lang] || i18n.en;

  document.title = t.title;
  els.title.textContent = t.title;
  els.langLabel.textContent = t.langLabel;
  els.advancedSummary.textContent = t.advanced;
  els.optBoldLabel.textContent = t.bold;
  els.optSizeLabel.textContent = t.fontSize;
  els.optLsLabel.textContent = t.letterSpacing;
  els.optWsLabel.textContent = t.wordSpacing;
  els.optLhLabel.textContent = t.lineHeight;
  els.optBgLabel.textContent = t.bgLabel;
  els.bgNone.textContent = t.bgNone;
  els.bgCream.textContent = t.bgCream;
  els.bgDark.textContent = t.bgDark;
  els.resetBtn.textContent = t.reset;
  updateStatusText();
}

function updateStatusText() {
  const t = i18n[currentLang] || i18n.en;
  els.statusText.textContent = els.toggle.checked ? t.enabled : t.disabled;
}

function formatSliderVal(id, val) {
  switch (id) {
    case 'opt-size': return val + '%';
    case 'opt-ls': return (val / 100).toFixed(2) + 'em';
    case 'opt-ws': return (val / 100).toFixed(2) + 'em';
    case 'opt-lh': return (val / 100).toFixed(1);
    default: return val;
  }
}

function readSettings() {
  return {
    enabled: els.toggle.checked,
    lang: els.langSelect.value,
    bold: els.optBold.checked,
    fontSize: parseInt(els.optSize.value, 10),
    letterSpacing: parseInt(els.optLs.value, 10),
    wordSpacing: parseInt(els.optWs.value, 10),
    lineHeight: parseInt(els.optLh.value, 10),
    bgColor: els.optBg.value
  };
}

function applySettingsToUI(settings) {
  els.toggle.checked = settings.enabled;
  els.langSelect.value = settings.lang;
  els.optBold.checked = settings.bold;
  els.optSize.value = settings.fontSize;
  els.optSizeVal.textContent = formatSliderVal('opt-size', settings.fontSize);
  els.optLs.value = settings.letterSpacing;
  els.optLsVal.textContent = formatSliderVal('opt-ls', settings.letterSpacing);
  els.optWs.value = settings.wordSpacing;
  els.optWsVal.textContent = formatSliderVal('opt-ws', settings.wordSpacing);
  els.optLh.value = settings.lineHeight;
  els.optLhVal.textContent = formatSliderVal('opt-lh', settings.lineHeight);
  els.optBg.value = settings.bgColor;
  applyLang(settings.lang);
}

function saveSettings(settings) {
  chrome.storage.sync.set({
    [STORAGE_PREFIX + 'enabled']: settings.enabled,
    [STORAGE_PREFIX + 'lang']: settings.lang,
    [STORAGE_PREFIX + 'bold']: settings.bold,
    [STORAGE_PREFIX + 'fontSize']: settings.fontSize,
    [STORAGE_PREFIX + 'letterSpacing']: settings.letterSpacing,
    [STORAGE_PREFIX + 'wordSpacing']: settings.wordSpacing,
    [STORAGE_PREFIX + 'lineHeight']: settings.lineHeight,
    [STORAGE_PREFIX + 'bgColor']: settings.bgColor
  });
}

function loadSettings(callback) {
  chrome.storage.sync.get(null, (data) => {
    const settings = {};
    for (const [key, def] of Object.entries(DEFAULTS)) {
      const stored = data[STORAGE_PREFIX + key];
      settings[key] = stored !== undefined ? stored : def;
    }
    callback(settings);
  });
}

els.toggle.addEventListener('change', () => {
  const s = readSettings();
  updateStatusText();
  saveSettings(s);
});

els.langSelect.addEventListener('change', () => {
  const s = readSettings();
  applyLang(s.lang);
  saveSettings(s);
});

els.optBold.addEventListener('change', () => {
  saveSettings(readSettings());
});

els.optSize.addEventListener('input', () => {
  els.optSizeVal.textContent = formatSliderVal('opt-size', els.optSize.value);
  saveSettings(readSettings());
});

els.optLs.addEventListener('input', () => {
  els.optLsVal.textContent = formatSliderVal('opt-ls', els.optLs.value);
  saveSettings(readSettings());
});

els.optWs.addEventListener('input', () => {
  els.optWsVal.textContent = formatSliderVal('opt-ws', els.optWs.value);
  saveSettings(readSettings());
});

els.optLh.addEventListener('input', () => {
  els.optLhVal.textContent = formatSliderVal('opt-lh', els.optLh.value);
  saveSettings(readSettings());
});

els.optBg.addEventListener('change', () => {
  saveSettings(readSettings());
});

els.resetBtn.addEventListener('click', () => {
  applySettingsToUI(DEFAULTS);
  saveSettings(DEFAULTS);
});

loadSettings((settings) => {
  applySettingsToUI(settings);
});
