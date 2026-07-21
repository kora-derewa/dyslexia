const STORAGE_KEY = 'opendyslexic_enabled';

const toggle = document.getElementById('toggle');
const statusText = document.getElementById('status-text');

function updateUI(enabled) {
  toggle.checked = enabled;
  statusText.textContent = enabled
    ? 'Włączony / Уключаны'
    : 'Wyłączony / Выключаны';
}

chrome.storage.sync.get(STORAGE_KEY, (data) => {
  const enabled = data[STORAGE_KEY] !== false;
  updateUI(enabled);
});

toggle.addEventListener('change', () => {
  const enabled = toggle.checked;
  chrome.storage.sync.set({ [STORAGE_KEY]: enabled });
  updateUI(enabled);
});
