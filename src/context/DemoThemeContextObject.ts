import { createContext } from 'react';
import type { ThemeConfig } from './DemoThemeTypes';

export interface DemoThemeContextType {
  activeTheme: ThemeConfig;
  activeThemeId: string;
  isTransitioning: boolean;
  targetTheme: ThemeConfig | null;
  switchTheme: (themeId: string, navigatePath?: string) => void;
  resetToDefaultTheme: () => void;
}

export const DemoThemeContext = createContext<DemoThemeContextType | undefined>(undefined);
