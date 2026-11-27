'use client';

import { Moon, Sun } from 'lucide-react';
import { SITE_THEME_KEY } from '@/lib/site-theme';

export function SiteThemeToggle() {
    function toggleTheme() {
        const root = document.documentElement;
        const next = root.dataset.siteTheme === 'dark' ? 'light' : 'dark';
        root.dataset.siteTheme = next;
        try {
            localStorage.setItem(SITE_THEME_KEY, next);
        } catch {
            // The current page can still switch themes when storage is unavailable.
        }
    }

    return (
        <button type="button" onClick={toggleTheme} className="grid size-btn shrink-0 place-items-center rounded-lg text-foreground hover:bg-secondary focus-visible:outline-2 focus-visible:outline-ring">
            <span className="site-theme-moon"><Moon aria-hidden="true" className="size-5" /><span className="sr-only">Switch to dark theme</span></span>
            <span className="site-theme-sun"><Sun aria-hidden="true" className="size-5" /><span className="sr-only">Switch to light theme</span></span>
        </button>
    );
}
