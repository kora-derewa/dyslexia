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

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get(null, (data) => {
    const toSet = {};
    for (const [key, val] of Object.entries(DEFAULTS)) {
      const k = PREFIX + key;
      if (data[k] === undefined) toSet[k] = val;
    }
    if (Object.keys(toSet).length) chrome.storage.sync.set(toSet);
  });
});
