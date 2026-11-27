export const SITE_THEME_KEY = 'unityalgo-site-theme';

// Runs in the document head before the first paint, including on statically generated pages.
export const siteThemeScript = `(() => {
    const key = ${JSON.stringify(SITE_THEME_KEY)};
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    function applyPreference() {
        let preference;
        try { preference = localStorage.getItem(key); } catch {}
        document.documentElement.dataset.siteTheme = preference === 'light' || preference === 'dark'
            ? preference : system.matches ? 'dark' : 'light';
    }
    applyPreference();
    system.addEventListener('change', applyPreference);
    window.addEventListener('storage', event => {
        if (event.key === key || event.key === null) applyPreference();
    });
})();`;
