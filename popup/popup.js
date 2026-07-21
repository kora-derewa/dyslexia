const PREFIX = 'opendyslexic_';

const DEFAULTS = {
  enabled: true,
  lang: 'pl',
  bold: false,
  fontSize: 100,
  letterSpacing: 0,
  wordSpacing: 0,
  lineHeight: 150,
  bgColor: 'none'
};

function detectLang() {
  const lang = (navigator.language || '').slice(0, 2);
  if (['pl', 'be'].includes(lang)) return lang;
  return 'en';
}

const i18n = {
  pl: {
    title: 'dyslexia by derewa',
    enabled: 'W\u0142\u0105czony',
    disabled: 'Wy\u0142\u0105czony',
    settings: 'Ustawienia',
    more: 'wi\u0119cej',
    bold: 'Pogrubienie tekstu',
    fontSize: 'Rozmiar czcionki',
    letterSpacing: 'Odst\u0119py liter',
    wordSpacing: 'Odst\u0119py wyraz\u00f3w',
    lineHeight: 'Wysoko\u015b\u0107 wiersza',
    bgLabel: 'T\u0142o',
    bgNone: 'Bez zmian',
    bgCream: 'Kremowe',
    bgDark: 'Ciemne',
    bgHint: 'dzia\u0142a gdy strona nie ma w\u0142asnego t\u0142a',
    reset: 'Resetuj ustawienia',
    undo: 'Cofnij (Ctrl+Z)',
    redo: 'Pon\u00f3w (Ctrl+Y)',
    langLabel: 'J\u0119zyk'
  },
  be: {
    title: 'dyslexia by derewa',
    enabled: '\u0423\u043a\u043b\u044e\u0447\u0430\u043d\u044b',
    disabled: '\u0412\u044b\u043a\u043b\u044e\u0447\u0430\u043d\u044b',
    settings: '\u041d\u0430\u043b\u0430\u0434\u044b',
    more: '\u044f\u0448\u044d',
    bold: '\u0422\u043b\u0443\u0441\u0442\u044b \u0442\u044d\u043a\u0441\u0442',
    fontSize: '\u041f\u0430\u043c\u0435\u0440 \u0448\u0440\u044b\u0444\u0442\u0430',
    letterSpacing: '\u041f\u0440\u0430\u0431\u0435\u043b \u043b\u0456\u0442\u0430\u0440',
    wordSpacing: '\u041f\u0440\u0430\u0431\u0435\u043b \u0441\u043b\u043e\u045e',
    lineHeight: '\u0412\u044b\u0448\u044b\u043d\u044f \u0440\u0430\u0434\u043a\u0430',
    bgLabel: '\u0424\u043e\u043d',
    bgNone: '\u0411\u0435\u0437 \u0437\u043c\u0435\u043d',
    bgCream: '\u041a\u0440\u044d\u043c\u0430\u0432\u044b',
    bgDark: '\u0426\u0451\u043c\u043d\u044b',
    bgHint: '\u043f\u0440\u0430\u0446\u0443\u0435 \u043a\u043e\u043b\u0456 \u0441\u0442\u0430\u0440\u043e\u043d\u043a\u0430 \u043d\u0435 \u043c\u0430\u0435 \u0443\u043b\u0430\u0441\u043d\u0430\u0433\u0430 \u0444\u043e\u043d\u0443',
    reset: '\u0421\u043a\u0456\u043d\u0443\u0446\u044c \u043d\u0430\u043b\u0430\u0434\u044b',
    undo: '\u041d\u0430\u0437\u0430\u0434 (Ctrl+Z)',
    redo: '\u041d\u0430\u043f\u044f\u0440\u043e\u0434 (Ctrl+Y)',
    langLabel: '\u041c\u043e\u0432\u0430'
  },
  en: {
    title: 'dyslexia by derewa',
    enabled: 'Enabled',
    disabled: 'Disabled',
    settings: 'Settings',
    more: 'more',
    bold: 'Bold text',
    fontSize: 'Font size',
    letterSpacing: 'Letter spacing',
    wordSpacing: 'Word spacing',
    lineHeight: 'Line height',
    bgLabel: 'Background',
    bgNone: 'None',
    bgCream: 'Cream',
    bgDark: 'Dark',
    bgHint: 'only applies when page has no background',
    reset: 'Reset settings',
    undo: 'Undo (Ctrl+Z)',
    redo: 'Redo (Ctrl+Y)',
    langLabel: 'Language'
  }
};

const els = {
  title: document.getElementById('title'),
  toggle: document.getElementById('toggle'),
  statusText: document.getElementById('status-text'),
  settingsDetails: document.getElementById('settings-details'),
  settingsSummary: document.getElementById('settings-summary'),
  moreDetails: document.getElementById('more-details'),
  moreSummary: document.getElementById('more-summary'),
  langSelect: document.getElementById('lang-select'),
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
  bgHint: document.getElementById('bg-hint'),
  bgNone: document.getElementById('bg-none'),
  bgCream: document.getElementById('bg-cream'),
  bgDark: document.getElementById('bg-dark'),
  undoBtn: document.getElementById('undo-btn'),
  redoBtn: document.getElementById('redo-btn'),
  resetBtn: document.getElementById('reset-btn')
};

const sliders = ['opt-size', 'opt-ls', 'opt-ws', 'opt-lh'];

let currentLang = 'pl';
let history = [];
let historyIdx = -1;

function pushHistory(settings) {
  history = history.slice(0, historyIdx + 1);
  history.push({ ...settings });
  if (history.length > 50) history.shift();
  historyIdx = history.length - 1;
  updateUndoButtons();
}

function applyLang(lang) {
  currentLang = lang;
  const t = i18n[lang] || i18n.en;
  document.title = t.title;
  els.title.textContent = t.title;
  els.settingsSummary.textContent = t.settings;
  els.moreSummary.textContent = t.more;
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
  els.bgHint.textContent = t.bgHint;
  els.resetBtn.textContent = t.reset;
  els.undoBtn.title = t.undo;
  els.redoBtn.title = t.redo;
  updateStatusText();
}

function updateStatusText() {
  const t = i18n[currentLang] || i18n.en;
  els.statusText.textContent = els.toggle.checked ? t.enabled : t.disabled;
}

function sliderVal(id) {
  return parseInt(document.getElementById(id).value, 10);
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
  updateStatusText();
}

function saveSettings(settings) {
  const data = {};
  for (const [key, val] of Object.entries(settings)) {
    data[PREFIX + key] = val;
  }
  chrome.storage.sync.set(data);
  pushHistory(settings);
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

function updateUndoButtons() {
  els.undoBtn.disabled = historyIdx <= 0;
  els.redoBtn.disabled = historyIdx >= history.length - 1;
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
    num.value = slider.value;
    markChanged();
  });

  num.addEventListener('change', () => {
    let v = parseFloat(num.value);
    const min = parseInt(slider.min, 10);
    const max = parseInt(slider.max, 10);
    if (isNaN(v)) v = parseInt(slider.defaultValue, 10);
    if (v < min) v = min;
    if (v > max) v = max;
    num.value = v;
    slider.value = v;
    markChanged();
  });

  num.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') num.blur();
  });
});

els.optBg.addEventListener('change', markChanged);

els.undoBtn.addEventListener('click', () => {
  if (historyIdx > 0) {
    historyIdx--;
    const s = history[historyIdx];
    els.langSelect.value = s.lang;
    applyLang(s.lang);
    applySettingsToUI(s);
    saveSettings(s);
    updateUndoButtons();
  }
});

els.redoBtn.addEventListener('click', () => {
  if (historyIdx < history.length - 1) {
    historyIdx++;
    const s = history[historyIdx];
    els.langSelect.value = s.lang;
    applyLang(s.lang);
    applySettingsToUI(s);
    saveSettings(s);
    updateUndoButtons();
  }
});

els.resetBtn.addEventListener('click', () => {
  const s = { ...DEFAULTS, lang: currentLang };
  els.langSelect.value = s.lang;
  applySettingsToUI(s);
  saveSettings(s);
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

document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key === 'z') {
    els.undoBtn.click();
    e.preventDefault();
  }
  if (e.ctrlKey && (e.key === 'y' || (e.key === 'Z' && e.shiftKey))) {
    els.redoBtn.click();
    e.preventDefault();
  }
});

els.settingsDetails.addEventListener('toggle', () => {
  if (els.settingsDetails.open) {
    loadSettings((settings) => {
      els.langSelect.value = settings.lang;
      applyLang(settings.lang);
      applySettingsToUI(settings);
      pushHistory(settings);
    });
  }
});

els.moreDetails.addEventListener('toggle', () => {
  if (els.moreDetails.open) {
    loadSettings((settings) => {
      els.langSelect.value = settings.lang;
      applyLang(settings.lang);
      applySettingsToUI(settings);
    });
  }
});

const detected = detectLang();
loadSettings((settings) => {
  const lang = settings.lang || detected;
  els.langSelect.value = lang;
  applyLang(lang);
  settings.lang = lang;
  applySettingsToUI(settings);
  pushHistory(settings);
});
