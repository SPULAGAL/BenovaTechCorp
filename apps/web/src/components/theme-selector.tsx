import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'dark' | 'light';

export function ThemeSelector() {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('benova-theme');
      if (saved === 'light' || saved === 'dark') {
        setTheme(saved);
        document.documentElement.dataset.theme = saved;
      }
    } catch {
      // The default theme remains available if browser storage is blocked.
    }
  }, []);

  function chooseTheme(next: Theme) {
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('benova-theme', next); } catch { /* The selection still applies for this visit. */ }
  }

  return <div className="theme-selector" role="group" aria-label="Choose website theme">
    <button type="button" aria-label="Use light theme" title="Light theme" aria-pressed={theme === 'light'} onClick={() => chooseTheme('light')}><Sun size={16}/></button>
    <button type="button" aria-label="Use dark theme" title="Dark theme" aria-pressed={theme === 'dark'} onClick={() => chooseTheme('dark')}><Moon size={16}/></button>
  </div>;
}
