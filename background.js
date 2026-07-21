const STORAGE_KEY = 'opendyslexic_enabled';

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.get(STORAGE_KEY, (data) => {
    if (data[STORAGE_KEY] === undefined) {
      chrome.storage.sync.set({ [STORAGE_KEY]: true });
    }
  });
});
