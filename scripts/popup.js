// Popup script to display and switch themes quickly
const THEME_NAMES = {
  purple: '🟣 Purple',
  blue: '🔵 Blue',
  green: '💚 Green',
  orange: '🟠 Orange',
  red: '❤️ Red',
  pink: '💗 Pink',
  dark: '⚫ Dark'
};

// Switch to theme
async function switchTheme(themeName) {
  const THEMES = {
    purple: { colors: { "color-text": "#d5bbff","color-text-s": "#f7edffff","color-bg": "#40384C","color-code-bg": "#231c2f86","color-nav": "#231C2F","color-chat-bar": "#2A2235","color-scrollbar": "#635b70ff","color-scrollbar-hover": "#978ca4ff","color-nav-danger": "#51001a" } },
    blue:   { colors: { "color-text": "#b3d9ff","color-text-s": "#e6f2ff","color-bg": "#1a3a52","color-code-bg": "#0f1f2e86","color-nav": "#0d1b2a","color-chat-bar": "#1a2f42","color-scrollbar": "#3d5a7f","color-scrollbar-hover": "#5a7fa4","color-nav-danger": "#5a1a1a" } },
    green:  { colors: { "color-text": "#b3ffb3","color-text-s": "#e6ffe6","color-bg": "#1a4d2e","color-code-bg": "#0d2818","color-nav": "#0a331d","color-chat-bar": "#1a4d2e","color-scrollbar": "#3d7d52","color-scrollbar-hover": "#5aad6f","color-nav-danger": "#5a1a1a" } },
    orange: { colors: { "color-text": "#ffcb99","color-text-s": "#ffe6cc","color-bg": "#5c3d1f","color-code-bg": "#3d2810","color-nav": "#331a0d","color-chat-bar": "#664d2e","color-scrollbar": "#8f6f4f","color-scrollbar-hover": "#b8926f","color-nav-danger": "#5a1a1a" } },
    red:    { colors: { "color-text": "#ffb3b3","color-text-s": "#ffe6e6","color-bg": "#4d1a1a","color-code-bg": "#2e0f0f","color-nav": "#330a0a","color-chat-bar": "#661a1a","color-scrollbar": "#7f3d3d","color-scrollbar-hover": "#ad5a5a","color-nav-danger": "#5a1a1a" } },
    pink:   { colors: { "color-text": "#ffb3e6","color-text-s": "#ffe6f7","color-bg": "#4d1a3d","color-code-bg": "#2e0f1f","color-nav": "#330a2e","color-chat-bar": "#661a4d","color-scrollbar": "#7f3d66","color-scrollbar-hover": "#ad5a99","color-nav-danger": "#5a1a1a" } },
    dark:   { colors: { "color-text": "#b0b0b0","color-text-s": "#e0e0e0","color-bg": "#262626","color-code-bg": "#1a1a1a","color-nav": "#1a1a1a","color-chat-bar": "#2d2d2d","color-scrollbar": "#404040","color-scrollbar-hover": "#565656","color-nav-danger": "#5a1a1a" } }
  };

  const theme = THEMES[themeName];
  if (!theme) return;

  await chrome.storage.sync.set({ currentTheme: themeName, customColors: theme.colors });
  updateDisplay();
}

// Update popup display
async function updateDisplay() {
  const data = await chrome.storage.sync.get(['currentTheme', 'customColors']);
  const currentTheme = data.currentTheme || 'purple';
  const colors = data.customColors || {};

  const themeNameEl = document.getElementById('currentTheme');
  if (themeNameEl) themeNameEl.textContent = THEME_NAMES[currentTheme] || currentTheme;

  const colorSamples = document.getElementById('colorSamples');
  if (colorSamples && colors) {
    const sampleKeys = ['color-bg','color-nav','color-chat-bar','color-text'];
    colorSamples.innerHTML = sampleKeys.map(key => `<div class="color-sample" style="background-color:${colors[key]||'#000'};"></div>`).join('');
  }

  const quickThemesEl = document.getElementById('quickThemes');
  if (quickThemesEl) {
    quickThemesEl.innerHTML = Object.keys(THEME_NAMES).map(theme => `
      <button class="quick-theme-btn ${theme===currentTheme?'active':''}" data-theme="${theme}">${THEME_NAMES[theme]}</button>
    `).join('');

    quickThemesEl.querySelectorAll('.quick-theme-btn').forEach(btn => btn.addEventListener('click', () => switchTheme(btn.dataset.theme)));
  }
}

// Init
document.addEventListener('DOMContentLoaded', () => {
  updateDisplay();
  const settingsBtn = document.getElementById('settingsBtn');
  if (settingsBtn) settingsBtn.addEventListener('click', () => chrome.runtime.openOptionsPage());
});

chrome.storage.onChanged.addListener(() => updateDisplay());
