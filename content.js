let settings = {
  enabled: false,
  warmth: 40,
  brightness: 90
};

// Check if the user is actively watching a video or Short
function isVideoPlayerActive() {
  const video = document.querySelector('video');
  const isWatchPage = window.location.pathname.includes('/watch') || window.location.pathname.includes('/shorts');
  
  return video && isWatchPage;
}

function showToast(message) {
  let toast = document.getElementById('yt-warm-filter-toast');

  // Inject M3 Font & Keyframe Animations if not present
  if (!document.getElementById('m3-toast-styles')) {
    const styleTag = document.createElement('style');
    styleTag.id = 'm3-toast-styles';
    styleTag.innerHTML = `
      @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600&display=swap');

      /* M3 Slide-up and Fade Animations */
      @keyframes m3SnackbarIn {
        from {
          transform: translate(-50%, 20px) scale(0.95);
          opacity: 0;
        }
        to {
          transform: translate(-50%, 0) scale(1);
          opacity: 1;
        }
      }

      @keyframes m3SnackbarOut {
        from {
          transform: translate(-50%, 0) scale(1);
          opacity: 1;
        }
        to {
          transform: translate(-50%, -10px) scale(0.98);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(styleTag);
  }

  // Create toast element if it doesn't exist
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'yt-warm-filter-toast';
    
    // M3 Snackbar Tokens: Tonal Surface, Rounded Pill (28px), Elevated Elevation
    toast.style.cssText = `
      position: fixed;
      top: 60px;
      left: 50%;
      transform: translateX(-50%);
      background-color: #2b2930;
      color: #f8bd67;
      border: 1px solid #49454f;
      padding: 10px 22px;
      border-radius: 28px;
      font-size: 13px;
      font-family: 'Plus Jakarta Sans', -apple-system, sans-serif;
      font-weight: 600;
      letter-spacing: 0.2px;
      z-index: 99999999;
      pointer-events: none;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
      display: flex;
      align-items: center;
      gap: 10px;
      opacity: 0;
      box-sizing: border-box;
    `;

    document.body.appendChild(toast);
  }

  // Set M3 Icon and Message
  toast.innerHTML = `<span style="font-size: 15px;">✨</span> <span>${message}</span>`;

  // Trigger M3 Slide-In Animation
  toast.style.animation = 'm3SnackbarIn 0.35s cubic-bezier(0.05, 0.7, 0.1, 1) forwards';

  // Clear existing timeouts
  clearTimeout(window.toastTimeout);

  // Trigger M3 Slide-Out Animation after 2 seconds
  window.toastTimeout = setTimeout(() => {
    toast.style.animation = 'm3SnackbarOut 0.25s cubic-bezier(0.3, 0, 0.8, 0.15) forwards';
  }, 2000);
}

// Apply styles directly to the YouTube video element
function applyFilter() {
  const video = document.querySelector('video');
  if (!video) return;

  if (settings.enabled) {
    const sepiaVal = settings.warmth / 100;
    const brightVal = settings.brightness / 100;
    video.style.filter = `sepia(${sepiaVal}) hue-rotate(-15deg) contrast(0.95) brightness(${brightVal})`;
  } else {
    video.style.filter = '';
  }
}

// Load saved settings on start
chrome.storage.sync.get(['enabled', 'warmth', 'brightness'], (data) => {
  if (data.enabled !== undefined) settings.enabled = data.enabled;
  if (data.warmth !== undefined) settings.warmth = data.warmth;
  if (data.brightness !== undefined) settings.brightness = data.brightness;
  applyFilter();
});

// Sync when user changes controls in the settings popup
chrome.storage.onChanged.addListener((changes) => {
  if (changes.enabled) settings.enabled = changes.enabled.newValue;
  if (changes.warmth) settings.warmth = changes.warmth.newValue;
  if (changes.brightness) settings.brightness = changes.brightness.newValue;
  applyFilter();
});

// Global hotkey trigger: Alt + Shift + Y
document.addEventListener('keydown', (event) => {
  if (event.altKey && event.shiftKey && (event.key === 'Y' || event.key === 'y')) {
    
    // 🛑 Guard Check: Do nothing if user is on Home/Feed/Search and no video is playing
    if (!isVideoPlayerActive()) {
      return;
    }

    settings.enabled = !settings.enabled;
    chrome.storage.sync.set({ enabled: settings.enabled });
    applyFilter();
    showToast(settings.enabled ? "Yellow Light Filter Has Been Enabled!" : "Yellow Light Filter Disabled");
  }
});