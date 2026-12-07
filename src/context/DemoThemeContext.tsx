import { useState, useEffect, useCallback, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { INDUSTRY_THEMES, type ThemeConfig } from './DemoThemeTypes';
import { DemoThemeContext } from './DemoThemeContextObject';

function getInitialThemeId(): string {
  if (typeof window !== 'undefined') {
    const path = window.location.pathname;
    if (path.startsWith('/demo/')) {
      const demoKey = path.replace('/demo/', '');
      if (INDUSTRY_THEMES[demoKey]) return demoKey;
    }
  }
  return 'default';
}

export function DemoThemeProvider({ children }: { children: ReactNode }) {
  const [activeThemeId, setActiveThemeId] = useState<string>(getInitialThemeId);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [targetTheme, setTargetTheme] = useState<ThemeConfig | null>(null);

  const location = useLocation();
  const navigate = useNavigate();

  const activeTheme = INDUSTRY_THEMES[activeThemeId] || INDUSTRY_THEMES.default;

  // Apply theme CSS variables to :root and body
  const applyThemeVariables = useCallback((theme: ThemeConfig) => {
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
    document.body.style.backgroundColor = theme.colors.background;
  }, []);

  // Sync theme variables on initial mount or activeThemeId change
  useEffect(() => {
    applyThemeVariables(activeTheme);
  }, [activeTheme, applyThemeVariables]);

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
      }, 950);
    },
    [activeThemeId, applyThemeVariables, navigate]
  );

  // Sync theme when user navigates to a /demo/* page directly or via router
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
