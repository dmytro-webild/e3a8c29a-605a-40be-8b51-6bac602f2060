import { useState, useEffect, useCallback, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { INDUSTRY_THEMES, type ThemeConfig } from './DemoThemeTypes';
import { DemoThemeContext } from './DemoThemeContextObject';

export function DemoThemeProvider({ children }: { children: ReactNode }) {
  const [activeThemeId, setActiveThemeId] = useState<string>('default');
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [targetTheme, setTargetTheme] = useState<ThemeConfig | null>(null);

  const location = useLocation();
  const navigate = useNavigate();

  const activeTheme = INDUSTRY_THEMES[activeThemeId] || INDUSTRY_THEMES.default;

  // Apply theme CSS variables to :root
  const applyThemeVariables = (theme: ThemeConfig) => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    root.style.setProperty('--background', theme.colors.background);
    root.style.setProperty('--card', theme.colors.card);
    root.style.setProperty('--border', theme.colors.cardBorder);
    root.style.setProperty('--primary-cta', theme.colors.primary);
    root.style.setProperty('--primary', theme.colors.primary);
    root.style.setProperty('--primary-cta-text', theme.colors.primaryText);
    root.style.setProperty('--accent', theme.colors.accent);
    root.style.setProperty('--strand-tint', theme.colors.primary);
    root.style.setProperty('--ring', theme.colors.ring);
    root.style.setProperty('--glow-color', theme.colors.glow);
  };

  const switchTheme = useCallback(
    (themeId: string, navigatePath?: string) => {
      const newTheme = INDUSTRY_THEMES[themeId] || INDUSTRY_THEMES.default;
      if (newTheme.id === activeThemeId && !navigatePath) {
        return;
      }

      setTargetTheme(newTheme);
      setIsTransitioning(true);

      // Apply colors quickly
      applyThemeVariables(newTheme);

      setTimeout(() => {
        setActiveThemeId(newTheme.id);
        if (navigatePath) {
          navigate(navigatePath);
        }
      }, 350);

      setTimeout(() => {
        setIsTransitioning(false);
        setTargetTheme(null);
      }, 900);
    },
    [activeThemeId, navigate]
  );

  // Sync theme when user navigates directly to a /demo/* page
  useEffect(() => {
    const path = location.pathname;
    if (path.startsWith('/demo/')) {
      const demoKey = path.replace('/demo/', '');
      if (INDUSTRY_THEMES[demoKey] && activeThemeId !== demoKey) {
        switchTheme(demoKey);
      }
    }
  }, [location.pathname, activeThemeId, switchTheme]);

  const resetToDefaultTheme = useCallback(() => {
    switchTheme('default');
  }, [switchTheme]);

  return (
    <DemoThemeContext.Provider
      value={{
        activeTheme,
        activeThemeId,
        isTransitioning,
        targetTheme,
        switchTheme,
        resetToDefaultTheme,
      }}
    >
      {children}
    </DemoThemeContext.Provider>
  );
}
