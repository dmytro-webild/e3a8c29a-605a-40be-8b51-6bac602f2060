import React, { useState } from 'react';
import { useDemoTheme } from '@/context/useDemoTheme';
import { INDUSTRY_THEMES } from '@/context/DemoThemeTypes';
import { Palette, ChevronDown, Check, Sparkles, RefreshCw } from 'lucide-react';

export const ThemeSelectorBar: React.FC = () => {
  const { activeTheme, switchTheme, resetToDefaultTheme } = useDemoTheme();
  const [isOpen, setIsOpen] = useState(false);

  const themeList = Object.values(INDUSTRY_THEMES);

  return (
    <div className="relative isolate">
      {/* Active Theme Indicator Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-[var(--radius-button)] border border-border text-xs font-mono uppercase tracking-[var(--label-tracking)] transition-all duration-300 hover:border-primary/50 shadow-sm"
        style={{
          backgroundColor: activeTheme.colors.card,
          borderColor: activeTheme.colors.cardBorder,
          color: activeTheme.colors.primary,
        }}
        title="Switch Industry Brand Theme"
      >
        <span className="text-sm">{activeTheme.icon}</span>
        <span className="hidden sm:inline-block font-semibold truncate max-w-[120px]">
          {activeTheme.badgeTag}
        </span>
        <Palette className="w-3.5 h-3.5 opacity-80" />
        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-72 z-50 p-3 rounded-[var(--radius-card)] border border-border bg-[#08090A]/95 backdrop-blur-xl shadow-2xl space-y-2 divide-y divide-border/60 animate-in fade-in slide-in-from-top-2 duration-200">
            {/* Header info */}
            <div className="space-y-1.5 pb-2">
              <div className="flex items-center justify-between">
                <span className="kit-chip rounded-full px-2 py-0.5 text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)] flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-primary" /> Industry Identity Themes
                </span>
                {activeTheme.id !== 'default' && (
                  <button
                    onClick={() => {
                      resetToDefaultTheme();
                      setIsOpen(false);
                    }}
                    className="text-[length:var(--text-label)] font-mono text-muted-foreground hover:text-foreground flex items-center gap-1 underline transition-colors"
                  >
                    <RefreshCw className="w-2.5 h-2.5" /> Reset
                  </button>
                )}
              </div>
              <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                Clicking any demo changes site colors, background animations, and brand identity.
              </p>
            </div>

            {/* List of themes */}
            <div className="pt-2 max-h-80 overflow-y-auto space-y-1 pr-1">
              {themeList.map((theme) => {
                const isCurrent = theme.id === activeTheme.id;
                return (
                  <button
                    key={theme.id}
                    onClick={() => {
                      switchTheme(theme.id);
                      setIsOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-2.5 text-left transition-all text-xs font-mono rounded-[var(--radius-button)] border ${
                      isCurrent
                        ? 'border-primary bg-card text-foreground font-bold shadow-sm'
                        : 'border-transparent text-muted-foreground hover:bg-white/5 hover:text-foreground hover:border-border'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-base shrink-0">{theme.icon}</span>
                      <div className="min-w-0 truncate">
                        <div className="truncate font-medium flex items-center gap-1.5">
                          <span style={{ color: theme.colors.primary }}>{theme.name}</span>
                        </div>
                        <div className="text-[10px] text-muted-foreground truncate opacity-80">{theme.industry}</div>
                      </div>
                    </div>
                    {isCurrent && <Check className="w-4 h-4 text-primary shrink-0 ml-2" />}
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
