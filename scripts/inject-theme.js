// Script to inject theme CSS dynamically based on saved settings
(function() {
  // Get stored theme and apply it
  chrome.storage.sync.get(['currentTheme', 'customColors'], (data) => {
    const colors = data.customColors || {
      "color-text": "#d5bbff",
      "color-text-s": "#f7edffff",
      "color-bg": "#40384C",
      "color-code-bg": "#231c2f86",
      "color-nav": "#231C2F",
      "color-chat-bar": "#2A2235",
      "color-scrollbar": "#635b70ff",
      "color-scrollbar-hover": "#978ca4ff",
      "color-nav-danger": "#51001a"
    };

    // Create CSS with custom colors
    const cssContent = generateThemeCSS(colors);
    
    // Inject the CSS
    const style = document.createElement('style');
    style.id = 'chatgpt-theme-injected';
    style.textContent = cssContent;
    
    // Insert before DOM parsing completes if possible
    if (document.head) {
      document.head.appendChild(style);
    } else {
      document.addEventListener('DOMContentLoaded', () => {
        document.head.appendChild(style);
      });
    }
  });

  // Generate theme CSS based on color variables
  function generateThemeCSS(colors) {
    const cssVars = Object.entries(colors)
      .map(([key, value]) => `--${key}: ${value};`)
      .join('\n  ');

    return `
/*==============================================================================
  ||                        ChatGPT Theme Customizer                          ||
  ||                      Dynamically Generated Theme CSS                     ||
=============================================================================*/

:root {
  ${cssVars}
  --main-surface-secondary: ${colors['color-bg']};
  --main-surface-secondary-c: ${colors['color-bg']} !important;
}

/*───────────────────────────────────────────────
|               Main Styles                      |
───────────────────────────────────────────────*/

button[data-testid="send-button"] svg {
  color: var(--color-bg) !important;
}

button[data-testid="send-button"]:hover svg {
  color: var(--color-bg) !important;
}

[dir=ltr] .bg-gradient-to-l {
  background-image: linear-gradient(to left, var(--color-bg));
}

.bg-token-main-surface-tertiary {
  background-color: var(--color-bg);
}

p.placeholder {
  color: var(--color-text) !important;
}

.bg-token-main-surface-secondary {
  background-color: var(--main-surface-secondary-c);
}

.text-token-text-secondary {
  color: var(--color-text);
}

@media (hover: hover) and (pointer: fine) {
  .btn-primary:hover:is(.dark *) {
    --tw-bg-opacity: 1;
    background-color: ${colors['color-nav']};
  }
}

.btn-primary:is(.dark *) {
  background-color: ${colors['color-nav']};
  color: #fff;
}

.dark\\:prose-invert:is(.dark *) :where(code):not(:where([class~=not-prose] *)) {
  background-color: var(--color-code-bg);
}

.dark\\:bg-gray-700:is(.dark *) {
  --tw-bg-opacity: 1;
  background-color: ${colors['color-bg']};
  border: #fff;
}

.btn-secondary {
  background-color: var(--color-chat-bar);
}

@media (hover: hover) and (pointer: fine) {
  .btn-secondary:hover {
    background-color: var(--color-nav);
  }
}

@media (hover: hover) and (pointer: fine) {
  .btn-danger-outline:hover {
    background-color: var(--color-nav-danger);
  }
}

@media (min-width: 768px) {
  .md\\:radix-state-active\\:bg-token-main-surface-secondary[data-state=active] {
    background-color: var(--color-bg);
  }
}

button.btn.relative.btn-primary.mt-4.self-start {
  background: ${colors['color-nav']};
}

svg.icon-2xl {
  color: var(--color-bg);
}

svg {
  color: var(--color-bg);
}

.sticky.top-\\[calc\\(1\\.75em-1px\\)\\].z-\\[1\\].h-3.bg-gradient-to-b.from-token-main-surface-primary.from-50\\%.to-transparent.md\\:static {
  background: var(--color-bg);
}

.dark\\:bg-white:is(.dark *) {
  --tw-bg-opacity: 1;
  background-color: var(--color-bg);
}

* {
  color: var(--color-text-s);
  scrollbar-color: var(--color-scrollbar) transparent;
}

*:hover {
  scrollbar-color: var(--color-scrollbar-hover) transparent;
}

.dark :hover {
  scrollbar-color: var(--color-scrollbar-hover) transparent;
}

@media (hover: hover) and (pointer: fine) {
  .dark\\:hover\\:bg-token-main-surface-secondary:hover:is(.dark *) {
    background-color: ${colors['color-bg']};
  }
}

h1, h2, h3, h4, h5, h6 {
  color: var(--color-text);
}

body {
  color: var(--color-text);
  background: var(--color-bg);
}

.bg-token-main-surface-primary {
  background: var(--color-nav);
}

.dark\\:bg-token-main-surface-secondary:is(.dark *) {
  background-color: var(--color-chat-bar);
}

nav.flex.h-full.w-full.flex-col.px-3 {
  background-color: ${colors['color-nav']};
}

@media (hover: hover) and (pointer: fine) {
  .hover\\:bg-token-sidebar-surface-secondary:hover {
    background-color: var(--color-bg);
  }
}

.bg-token-sidebar-surface-primary {
  background-color: ${colors['color-nav']};
}

.from-token-sidebar-surface-primary {
  --tw-gradient-from: ${colors['color-nav']};
}

.ltr\\:bg-gradient-to-l:where([dir=ltr], [dir=ltr] *) {
  background-image: none;
}

@media (hover: hover) and (pointer: fine) {
  .enabled\\:hover\\:bg-token-main-surface-secondary:hover:enabled {
    background-color: ${colors['color-nav']};
  }
}

.bg-token-sidebar-surface-secondary {
  background-color: var(--color-bg);
}

.flex.items-center.text-token-text-secondary.bg-token-main-surface-secondary.px-4.py-2.text-xs.font-sans.justify-between.rounded-t-md.h-9 {
  background: ${colors['color-nav']};
}

.flex.items-center.rounded.bg-token-main-surface-secondary.px-2.font-sans.text-xs.text-token-text-secondary {
  background: var(--color-bg);
}

[dir=ltr] code.hljs,
[dir=ltr] code[class*=language-],
[dir=ltr] pre[class*=language-] {
  background: ${colors['color-code-bg']};
}

.overflow-y-auto.p-4 {
  background: ${colors['color-code-bg']};
}

.hljs-keyword { color: #ab82ff; font-weight: bold; }
.hljs-string { color: #c4a7e7; }
.hljs-function .hljs-title, .hljs-title { color: #ae81ff; font-weight: bold; }
.hljs-number { color: #d291e4; }
.hljs-comment { color: #6c6783; font-style: italic; }

[class*="sidebar"] { background-color: var(--color-nav) !important; }

div[class*="sidebar"] { background-color: var(--color-nav) !important; }

aside { background-color: var(--color-nav) !important; }

input[type="text"], input[type="search"], textarea { background-color: var(--color-chat-bar) !important; color: var(--color-text) !important; border-color: var(--color-bg) !important; }

input::placeholder, textarea::placeholder { color: var(--color-text) !important; opacity: 0.6; }

[role="menu"], [role="listbox"], [role="option"] { background-color: var(--color-nav) !important; color: var(--color-text) !important; }

[role="option"]:hover, [role="menuitem"]:hover { background-color: var(--color-bg) !important; }

/* THE END */
    `;
  }
})();
