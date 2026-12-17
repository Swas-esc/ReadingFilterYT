const toggleBtn = document.getElementById('toggleBtn');
const warmthSlider = document.getElementById('warmthSlider');
const brightSlider = document.getElementById('brightSlider');
const warmthVal = document.getElementById('warmthVal');
const brightVal = document.getElementById('brightVal');

function updateUI(enabled, warmth, brightness) {
  toggleBtn.innerText = enabled ? 'Filter: ON' : 'Filter: OFF';
  toggleBtn.className = `toggle-btn ${enabled ? 'btn-on' : 'btn-off'}`;
  
  warmthSlider.value = warmth;
  warmthVal.innerText = `${warmth}%`;
  
  brightSlider.value = brightness;
  brightVal.innerText = `${brightness}%`;
}

// Load current values
chrome.storage.sync.get(['enabled', 'warmth', 'brightness'], (data) => {
  const enabled = data.enabled ?? false;
  const warmth = data.warmth ?? 40;
  const brightness = data.brightness ?? 90;
  updateUI(enabled, warmth, brightness);
});

// Event Listeners
toggleBtn.addEventListener('click', () => {
  chrome.storage.sync.get(['enabled'], (data) => {
    const newState = !data.enabled;
    chrome.storage.sync.set({ enabled: newState });
    updateUI(newState, warmthSlider.value, brightSlider.value);
  });
});

warmthSlider.addEventListener('input', (e) => {
  const warmth = e.target.value;
  warmthVal.innerText = `${warmth}%`;
  chrome.storage.sync.set({ warmth: parseInt(warmth) });
});

brightSlider.addEventListener('input', (e) => {
  const brightness = e.target.value;
  brightVal.innerText = `${brightness}%`;
  chrome.storage.sync.set({ brightness: parseInt(brightness) });
});