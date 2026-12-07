import React from 'react';
import { useDemoTheme } from '@/context/useDemoTheme';
import { Sparkles, Activity } from 'lucide-react';

export const ThemeTransitionOverlay: React.FC = () => {
  const { isTransitioning, targetTheme, activeTheme } = useDemoTheme();

  const theme = targetTheme || activeTheme;

  if (!isTransitioning) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none select-none overflow-hidden animate-in fade-in duration-300">
      {/* Background Curtain Wipes */}
      <div
        className="absolute inset-0 transition-all duration-700 backdrop-blur-xl"
        style={{
          backgroundColor: theme.colors.background,
          opacity: 0.94,
        }}
      />

      {/* Radial Glow Pulse */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-[140px] animate-pulse"
        style={{
          background: `radial-gradient(circle, ${theme.colors.glow} 0%, transparent 70%)`,
        }}
      />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* Center Content Card */}
      <div
        className="relative z-10 max-w-md w-full mx-4 p-8 rounded-[var(--radius-card)] border backdrop-blur-2xl text-center space-y-6 shadow-2xl animate-in zoom-in-95 duration-300"
        style={{
          backgroundColor: `${theme.colors.card}F0`,
          borderColor: theme.colors.cardBorder,
          boxShadow: `0 0 50px ${theme.colors.glow}`,
        }}
      >
        {/* Animated Badge & Icon */}
        <div className="relative inline-flex items-center justify-center">
          <div
            className="w-20 h-20 rounded-[var(--radius-card)] flex items-center justify-center text-4xl shadow-lg transform transition-transform duration-500 scale-110"
            style={{
              backgroundColor: theme.colors.background,
              borderColor: theme.colors.primary,
              borderWidth: '1px',
              boxShadow: `0 0 30px ${theme.colors.glow}`,
            }}
          >
            {theme.icon}
          </div>
          <span
            className="kit-chip absolute -top-2.5 -right-2.5 px-2.5 py-0.5 rounded-full text-[length:var(--text-label)] font-mono font-bold uppercase tracking-[var(--label-tracking)]"
            style={{
              backgroundColor: theme.colors.primary,
              color: theme.colors.primaryText,
            }}
          >
            {theme.badgeTag}
          </span>
        </div>

        {/* Text Details */}
        <div className="space-y-2">
          <div
            className="inline-flex items-center gap-1.5 text-[length:var(--text-label)] font-mono tracking-[var(--label-tracking)] uppercase font-semibold"
            style={{ color: theme.colors.primary }}
          >
            <Sparkles className="w-3.5 h-3.5 animate-spin" /> Dynamic Theme Transition Active
          </div>
          <h2 className="text-[length:var(--text-h2)] font-heading uppercase font-bold tracking-[var(--heading-tracking)] text-white">
            {theme.name}
          </h2>
          <p className="text-[length:var(--text-small)] font-mono tracking-wide uppercase opacity-80 text-gray-300">
            {theme.industry}
          </p>
          <p className="text-[length:var(--text-small)] font-mono italic opacity-75 text-gray-400">
            "{theme.tagline}"
          </p>

          <div className="pt-2 flex items-center justify-center gap-1.5 text-xs font-mono" style={{ color: theme.colors.primary }}>
            <Activity className="w-3.5 h-3.5" />
            <span>Animation Style: {theme.animationStyle}</span>
          </div>
        </div>

        {/* Color Palette Preview Swatches */}
        <div className="flex items-center justify-center gap-2 pt-1">
          <span className="text-[length:var(--text-label)] font-mono text-gray-400 uppercase tracking-[var(--label-tracking)] mr-1">Brand Palette:</span>
          <div className="w-5 h-5 rounded-full border border-border" style={{ backgroundColor: theme.colors.background }} title="Background" />
          <div className="w-5 h-5 rounded-full border border-border" style={{ backgroundColor: theme.colors.card }} title="Card Surface" />
          <div className="w-5 h-5 rounded-full border border-border" style={{ backgroundColor: theme.colors.primary }} title="Primary Accent" />
          <div className="w-5 h-5 rounded-full border border-border" style={{ backgroundColor: theme.colors.cardBorder }} title="Hairline Border" />
        </div>

        {/* Progress Bar Sweep */}
        <div className="w-full bg-border/40 h-1.5 rounded-full overflow-hidden relative">
          <div
            className="h-full rounded-full animate-pulse transition-all duration-700 w-full origin-left"
            style={{
              backgroundColor: theme.colors.primary,
              boxShadow: `0 0 15px ${theme.colors.primary}`,
            }}
          />
        </div>
      </div>
    </div>
  );
};
