const PREFIX = 'opendyslexic_';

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
    settings: 'Ustawienia',
    langLabel: 'J\u0119zyk',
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
    settings: '\u041d\u0430\u043b\u0430\u0434\u044b',
    langLabel: '\u041c\u043e\u0432\u0430',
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
    settings: 'Settings',
    langLabel: 'Language',
    bold: 'Bold text',
    fontSize: 'Font size',
    letterSpacing: 'Letter spacing',
    wordSpacing: 'Word spacing',
    lineHeight: 'Line height',
    bgLabel: 'Background',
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
  settingsDetails: document.getElementById('settings-details'),
  settingsSummary: document.getElementById('settings-summary'),
  langLabel: document.getElementById('lang-label'),
  optBold: document.getElementById('opt-bold'),
  optBoldLabel: document.getElementById('opt-bold-label'),
  optSize: document.getElementById('opt-size'),
  optSizeNum: document.getElementById('opt-size-num'),
  optSizeLabel: document.getElementById('opt-size-label'),
  optLs: document.getElementById('opt-ls'),
  optLsNum: document.getElementById('opt-ls-num'),
  optLsSuffix: document.getElementById('opt-ls-suffix'),
  optLsLabel: document.getElementById('opt-ls-label'),
  optWs: document.getElementById('opt-ws'),
  optWsNum: document.getElementById('opt-ws-num'),
  optWsSuffix: document.getElementById('opt-ws-suffix'),
  optWsLabel: document.getElementById('opt-ws-label'),
  optLh: document.getElementById('opt-lh'),
  optLhNum: document.getElementById('opt-lh-num'),
  optLhSuffix: document.getElementById('opt-lh-suffix'),
  optLhLabel: document.getElementById('opt-lh-label'),
  optBg: document.getElementById('opt-bg'),
  optBgLabel: document.getElementById('opt-bg-label'),
  bgNone: document.getElementById('bg-none'),
  bgCream: document.getElementById('bg-cream'),
  bgDark: document.getElementById('bg-dark'),
  resetBtn: document.getElementById('reset-btn')
};

const sliders = ['opt-size', 'opt-ls', 'opt-ws', 'opt-lh'];

let currentLang = 'pl';

function applyLang(lang) {
  currentLang = lang;
  const t = i18n[lang] || i18n.en;
  document.title = t.title;
  els.title.textContent = t.title;
  els.settingsSummary.textContent = t.settings;
  els.langLabel.textContent = t.langLabel;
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

function sliderVal(id) {
  const el = document.getElementById(id);
  return parseInt(el.value, 10);
}

function displaySuffix(id) {
  switch (id) {
    case 'opt-size': return '%';
    case 'opt-ls': return 'em';
    case 'opt-ws': return 'em';
    case 'opt-lh': return '';
    default: return '';
  }
}

function numToDisplay(id, val) {
  switch (id) {
    case 'opt-size': return val + '%';
    case 'opt-ls': return (val / 100).toFixed(2) + 'em';
    case 'opt-ws': return (val / 100).toFixed(2) + 'em';
    case 'opt-lh': return (val / 100).toFixed(1);
    default: return val;
  }
}

function numToRaw(id, displayVal) {
  return parseInt(displayVal, 10);
}

function syncSliderToNum(sliderId) {
  const slider = document.getElementById(sliderId);
  const num = document.getElementById(sliderId + '-num');
  num.value = slider.value;
}

function syncNumToSlider(sliderId) {
  const slider = document.getElementById(sliderId);
  const num = document.getElementById(sliderId + '-num');
  let v = parseFloat(num.value);
  const min = parseInt(slider.min, 10);
  const max = parseInt(slider.max, 10);
  if (isNaN(v)) v = parseInt(slider.defaultValue, 10);
  if (v < min) v = min;
  if (v > max) v = max;
  num.value = v;
  slider.value = v;
}

function readSettings() {
  return {
    enabled: els.toggle.checked,
    lang: els.langSelect.value,
    bold: els.optBold.checked,
    fontSize: sliderVal('opt-size'),
    letterSpacing: sliderVal('opt-ls'),
    wordSpacing: sliderVal('opt-ws'),
    lineHeight: sliderVal('opt-lh'),
    bgColor: els.optBg.value
  };
}

function applySettingsToUI(settings) {
  els.toggle.checked = settings.enabled;
  els.langSelect.value = settings.lang;
  els.optBold.checked = settings.bold;
  els.optSize.value = settings.fontSize;
  els.optSizeNum.value = settings.fontSize;
  els.optLs.value = settings.letterSpacing;
  els.optLsNum.value = settings.letterSpacing;
  els.optWs.value = settings.wordSpacing;
  els.optWsNum.value = settings.wordSpacing;
  els.optLh.value = settings.lineHeight;
  els.optLhNum.value = settings.lineHeight;
  els.optBg.value = settings.bgColor;
  applyLang(settings.lang);
}

function saveSettings(settings) {
  const data = {};
  for (const [key, val] of Object.entries(settings)) {
    data[PREFIX + key] = val;
  }
  chrome.storage.sync.set(data);
}

function loadSettings(callback) {
  chrome.storage.sync.get(null, (data) => {
    const settings = {};
    for (const [key, def] of Object.entries(DEFAULTS)) {
      const stored = data[PREFIX + key];
      settings[key] = stored !== undefined ? stored : def;
    }
    callback(settings);
  });
}

function markChanged() {
  saveSettings(readSettings());
}

els.toggle.addEventListener('change', () => {
  updateStatusText();
  markChanged();
});

els.langSelect.addEventListener('change', () => {
  applyLang(els.langSelect.value);
  markChanged();
});

els.optBold.addEventListener('change', markChanged);

sliders.forEach(id => {
  const slider = document.getElementById(id);
  const num = document.getElementById(id + '-num');

  slider.addEventListener('input', () => {
    syncSliderToNum(id);
    markChanged();
  });

  num.addEventListener('change', () => {
    syncNumToSlider(id);
    markChanged();
  });

  num.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      num.blur();
    }
  });
});

els.optBg.addEventListener('change', markChanged);

els.resetBtn.addEventListener('click', () => {
  applySettingsToUI(DEFAULTS);
  saveSettings(DEFAULTS);
});

document.querySelectorAll('.step-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const targetId = btn.dataset.target;
    const dir = parseInt(btn.dataset.dir, 10);
    const slider = document.getElementById(targetId);
    const num = document.getElementById(targetId + '-num');
    let v = parseInt(slider.value, 10) + dir;
    const min = parseInt(slider.min, 10);
    const max = parseInt(slider.max, 10);
    if (v < min) v = min;
    if (v > max) v = max;
    slider.value = v;
    num.value = v;
    markChanged();
  });
});

els.settingsDetails.addEventListener('toggle', () => {
  if (els.settingsDetails.open) {
    loadSettings((settings) => {
      applySettingsToUI(settings);
    });
  }
});

loadSettings((settings) => {
  applySettingsToUI(settings);
});
