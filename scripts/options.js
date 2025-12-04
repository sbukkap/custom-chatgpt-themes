// Theme color definitions
const THEMES = {
  purple: { name: "Purple", colors: { "color-text":"#d5bbff","color-text-s":"#f7edffff","color-bg":"#40384C","color-code-bg":"#231c2f86","color-nav":"#231C2F","color-chat-bar":"#2A2235","color-scrollbar":"#635b70ff","color-scrollbar-hover":"#978ca4ff","color-nav-danger":"#51001a" } },
  blue:   { name: "Blue",   colors: { "color-text":"#b3d9ff","color-text-s":"#e6f2ff","color-bg":"#1a3a52","color-code-bg":"#0f1f2e86","color-nav":"#0d1b2a","color-chat-bar":"#1a2f42","color-scrollbar":"#3d5a7f","color-scrollbar-hover":"#5a7fa4","color-nav-danger":"#5a1a1a" } },
  green:  { name: "Green",  colors: { "color-text":"#b3ffb3","color-text-s":"#e6ffe6","color-bg":"#1a4d2e","color-code-bg":"#0d2818","color-nav":"#0a331d","color-chat-bar":"#1a4d2e","color-scrollbar":"#3d7d52","color-scrollbar-hover":"#5aad6f","color-nav-danger":"#5a1a1a" } },
  orange: { name: "Orange", colors: { "color-text":"#ffcb99","color-text-s":"#ffe6cc","color-bg":"#5c3d1f","color-code-bg":"#3d2810","color-nav":"#331a0d","color-chat-bar":"#664d2e","color-scrollbar":"#8f6f4f","color-scrollbar-hover":"#b8926f","color-nav-danger":"#5a1a1a" } },
  red:    { name: "Red",    colors: { "color-text":"#ffb3b3","color-text-s":"#ffe6e6","color-bg":"#4d1a1a","color-code-bg":"#2e0f0f","color-nav":"#330a0a","color-chat-bar":"#661a1a","color-scrollbar":"#7f3d3d","color-scrollbar-hover":"#ad5a5a","color-nav-danger":"#5a1a1a" } },
  pink:   { name: "Pink",   colors: { "color-text":"#ffb3e6","color-text-s":"#ffe6f7","color-bg":"#4d1a3d","color-code-bg":"#2e0f1f","color-nav":"#330a2e","color-chat-bar":"#661a4d","color-scrollbar":"#7f3d66","color-scrollbar-hover":"#ad5a99","color-nav-danger":"#5a1a1a" } },
  dark:   { name: "Dark (Default)", colors: { "color-text":"#b0b0b0","color-text-s":"#e0e0e0","color-bg":"#262626","color-code-bg":"#1a1a1a","color-nav":"#1a1a1a","color-chat-bar":"#2d2d2d","color-scrollbar":"#404040","color-scrollbar-hover":"#565656","color-nav-danger":"#5a1a1a" } }
};

async function saveTheme(themeName) {
  const theme = THEMES[themeName];
  if (!theme) return;
  await chrome.storage.sync.set({ currentTheme: themeName, customColors: theme.colors });
  showStatus(`Theme "${theme.name}" applied!`, 'success');
  updateThemeDisplay();
}

async function getCurrentTheme() { const data = await chrome.storage.sync.get(['currentTheme','customColors']); return data.currentTheme || 'purple'; }
async function getCustomColors() { const data = await chrome.storage.sync.get('customColors'); return data.customColors || THEMES.purple.colors; }

async function updateColorInputs() {
  const colors = await getCustomColors();
  Object.entries(colors).forEach(([key,value]) => {
    const input = document.querySelector(`input[data-color="${key}"]`);
    if (input) input.value = value;
    const textInput = document.querySelector(`input[data-color-text="${key}"]`);
    if (textInput) textInput.value = value;
  });
  updateColorPreview();
}

async function updateColorPreview() {
  const colors = await getCustomColors();
  const preview = document.getElementById('colorPreview');
  if (!preview) return;
  preview.innerHTML = Object.entries(colors).map(([key,value]) => ` <div class="color-sample" title="${key}"><div style="width:100%;height:100%;background-color:${value};border-radius:2px;"></div></div>`).join('');
}

async function updateThemeDisplay() { const current = await getCurrentTheme(); document.querySelectorAll('.theme-option').forEach(el => el.classList.toggle('active', el.dataset.theme === current)); }

function showStatus(message, type='success') { const statusEl = document.getElementById('statusMessage'); if (!statusEl) return; statusEl.textContent = message; statusEl.className = `status-message ${type}`; setTimeout(() => { statusEl.classList.remove(type); }, 3000); }

// Initialize options page
document.addEventListener('DOMContentLoaded', async () => {
  const themeGrid = document.getElementById('themeGrid');
  if (themeGrid) {
    themeGrid.innerHTML = Object.entries(THEMES).map(([key,theme]) => {
      const colors = theme.colors; const gradientColors = `${colors['color-nav']}, ${colors['color-bg']}`;
      return `<div class="theme-option" data-theme="${key}"><div class="theme-preview" style="background: linear-gradient(135deg, ${gradientColors})"></div><div class="theme-name">${theme.name}</div></div>`;
    }).join('');

    document.querySelectorAll('.theme-option').forEach(el => el.addEventListener('click', async () => { await saveTheme(el.dataset.theme); }));
  }

  const colorPickerGroup = document.getElementById('colorPickerGroup');
  if (colorPickerGroup) {
    const colorKeys = ['color-text','color-text-s','color-bg','color-nav','color-chat-bar','color-code-bg','color-scrollbar','color-scrollbar-hover'];
    colorPickerGroup.innerHTML = colorKeys.map(key => `<div class="color-input-wrapper"><label>${key}</label><input type="color" data-color="${key}"><input type="text" data-color-text="${key}" placeholder="#000000"></div>`).join('');

    document.querySelectorAll('input[type="color"]').forEach(el => el.addEventListener('change', async (e) => { const key = e.target.dataset.color; const colors = await getCustomColors(); colors[key] = e.target.value; const textInput = document.querySelector(`input[data-color-text="${key}"]`); if (textInput) textInput.value = e.target.value; await chrome.storage.sync.set({ customColors: colors }); updateColorPreview(); }));

    document.querySelectorAll('input[type="text"][data-color-text]').forEach(el => el.addEventListener('change', async (e) => { const key = e.target.dataset.colorText; const colors = await getCustomColors(); if (/^#[0-9A-F]{6}$/i.test(e.target.value)) { colors[key] = e.target.value; const colorInput = document.querySelector(`input[type="color"][data-color="${key}"]`); if (colorInput) colorInput.value = e.target.value; await chrome.storage.sync.set({ customColors: colors }); updateColorPreview(); } }));
  }

  const saveBtn = document.getElementById('saveBtn'); if (saveBtn) saveBtn.addEventListener('click', async () => { const colors = await getCustomColors(); await chrome.storage.sync.set({ currentTheme: 'custom', customColors: colors }); showStatus('Custom theme saved!', 'success'); updateThemeDisplay(); });

  const resetBtn = document.getElementById('resetBtn'); if (resetBtn) resetBtn.addEventListener('click', async () => { await saveTheme('purple'); await updateColorInputs(); });

  await updateColorInputs(); await updateThemeDisplay();
});
