import { useContext } from 'react';
import { DemoThemeContext } from './DemoThemeContextObject';

export function useDemoTheme() {
  const context = useContext(DemoThemeContext);
  if (!context) {
    throw new Error('useDemoTheme must be used within a DemoThemeProvider');
  }
  return context;
}
