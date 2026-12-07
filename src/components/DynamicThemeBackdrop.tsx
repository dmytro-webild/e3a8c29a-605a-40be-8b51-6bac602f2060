import React from 'react';
import { useDemoTheme } from '@/context/useDemoTheme';

export const DynamicThemeBackdrop: React.FC = () => {
  const { activeTheme } = useDemoTheme();
  const { colors, ambientPattern } = activeTheme;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-colors duration-700">
      {/* Primary Ambient Gradient Spot 1 */}
      <div
        className="absolute -top-[10%] left-[15%] w-[650px] h-[650px] rounded-full blur-[160px] opacity-25 transition-all duration-1000 animate-pulse"
        style={{ backgroundColor: colors.primary }}
      />

      {/* Secondary Ambient Gradient Spot 2 */}
      <div
        className="absolute top-[40%] right-[10%] w-[550px] h-[550px] rounded-full blur-[150px] opacity-20 transition-all duration-1000"
        style={{ backgroundColor: colors.accent }}
      />

      {/* Bottom Ambient Glow Spot 3 */}
      <div
        className="absolute -bottom-[10%] left-[30%] w-[750px] h-[750px] rounded-full blur-[180px] opacity-15 transition-all duration-1000"
        style={{ backgroundColor: colors.glow }}
      />

      {/* INDUSTRY 01: BAKERY - Warm Flour & Floating Amber Embers */}
      {ambientPattern === 'bakery' && (
        <>
          <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(var(--accent)_1.5px,transparent_1.5px)] [background-size:28px_28px]" />
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute left-[10%] w-2 h-2 rounded-full bg-primary blur-[1px] opacity-70 animate-float-up [animation-delay:0s]" />
            <div className="absolute left-[35%] w-3 h-3 rounded-full bg-accent blur-[2px] opacity-60 animate-float-up [animation-delay:2.5s]" />
            <div className="absolute left-[60%] w-2 h-2 rounded-full bg-primary blur-[1px] opacity-70 animate-float-up [animation-delay:5s]" />
            <div className="absolute left-[80%] w-3.5 h-3.5 rounded-full bg-accent blur-[2px] opacity-50 animate-float-up [animation-delay:1.5s]" />
            <div className="absolute left-[25%] w-2 h-2 rounded-full bg-primary blur-[1px] opacity-80 animate-float-up [animation-delay:7s]" />
          </div>
        </>
      )}

      {/* INDUSTRY 02: JEWELLERY - Platinum Shimmer & Facet Sparkles */}
      {ambientPattern === 'jewellery' && (
        <>
          <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(var(--foreground)_1px,transparent_1px)] [background-size:24px_24px]" />
          <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <div className="w-[600px] h-[600px] border border-border/50 rounded-full animate-shimmer-pulse" />
            <div className="absolute w-[450px] h-[450px] border border-primary/30 rotate-45 transform animate-spin [animation-duration:40s]" />
          </div>
          <div className="absolute top-[20%] left-[20%] w-1.5 h-1.5 bg-foreground rounded-full shadow-[0_0_12px_var(--foreground)] animate-ping [animation-duration:3s]" />
          <div className="absolute top-[60%] right-[25%] w-2 h-2 bg-foreground rounded-full shadow-[0_0_15px_var(--foreground)] animate-ping [animation-duration:4s]" />
        </>
      )}

      {/* INDUSTRY 03: AUTOMOTIVE - Kinetic Speed Lines & Velocity Pulse */}
      {ambientPattern === 'automotive' && (
        <>
          <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,var(--primary)_1px,transparent_1px),linear-gradient(to_bottom,var(--primary)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-[25%] left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-80 animate-speed-streak [animation-delay:0s]" />
            <div className="absolute top-[55%] left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent opacity-70 animate-speed-streak [animation-delay:1.8s]" />
            <div className="absolute top-[75%] left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-60 animate-speed-streak [animation-delay:0.9s]" />
          </div>
        </>
      )}

      {/* INDUSTRY 04: SKINCARE - Botanical Dew Drops & Serene Ripples */}
      {ambientPattern === 'skincare' && (
        <>
          <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(var(--primary)_2px,transparent_2px)] [background-size:36px_36px]" />
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-[15%] left-[20%] w-24 h-24 border border-primary/20 rounded-full animate-ping [animation-duration:6s]" />
            <div className="absolute bottom-[20%] right-[20%] w-32 h-32 border border-accent/20 rounded-full animate-ping [animation-duration:8s]" />
            <div className="absolute left-[45%] w-3 h-3 bg-primary rounded-full blur-[1px] opacity-60 animate-float-up [animation-delay:1s]" />
            <div className="absolute left-[70%] w-2.5 h-2.5 bg-accent rounded-full blur-[1px] opacity-50 animate-float-up [animation-delay:4s]" />
          </div>
        </>
      )}

      {/* INDUSTRY 05: FURNITURE - Architectural Blueprint Grid */}
      {ambientPattern === 'furniture' && (
        <>
          <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,var(--primary)_1px,transparent_1px)] bg-[size:6rem_100%]" />
          <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_bottom,var(--primary)_1px,transparent_1px)] bg-[size:100%_6rem]" />
          <div className="absolute top-12 left-12 w-6 h-6 border-l-2 border-t-2 border-primary/40" />
          <div className="absolute top-12 right-12 w-6 h-6 border-r-2 border-t-2 border-primary/40" />
          <div className="absolute bottom-12 left-12 w-6 h-6 border-l-2 border-b-2 border-primary/40" />
          <div className="absolute bottom-12 right-12 w-6 h-6 border-r-2 border-b-2 border-primary/40" />
        </>
      )}

      {/* INDUSTRY 06: FASHION - Avant-Garde Runway Spotlight */}
      {ambientPattern === 'fashion' && (
        <>
          <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(var(--primary)_1.5px,transparent_1.5px)] [background-size:28px_28px]" />
          <div className="absolute -top-[20%] left-[30%] w-[500px] h-[900px] bg-gradient-to-b from-primary/20 via-accent/5 to-transparent blur-3xl transform origin-top animate-spotlight-sweep" />
        </>
      )}

      {/* INDUSTRY 07: SAAS - Quantum Digital Data Particle Rain */}
      {ambientPattern === 'saas' && (
        <>
          <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,var(--primary)_1px,transparent_1px),linear-gradient(to_bottom,var(--primary)_1px,transparent_1px)] bg-[size:3rem_3rem]" />
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute left-[15%] w-1 h-20 bg-gradient-to-b from-transparent via-primary to-transparent opacity-80 animate-matrix-rain [animation-delay:0s]" />
            <div className="absolute left-[40%] w-1 h-32 bg-gradient-to-b from-transparent via-accent to-transparent opacity-70 animate-matrix-rain [animation-delay:2s]" />
            <div className="absolute left-[65%] w-1 h-24 bg-gradient-to-b from-transparent via-primary to-transparent opacity-80 animate-matrix-rain [animation-delay:4s]" />
            <div className="absolute left-[85%] w-1 h-28 bg-gradient-to-b from-transparent via-accent to-transparent opacity-60 animate-matrix-rain [animation-delay:1.5s]" />
          </div>
        </>
      )}

      {/* INDUSTRY 08: REAL ESTATE - Perspective Blueprint Horizon Grid */}
      {ambientPattern === 'real-estate' && (
        <>
          <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(45deg,var(--primary)_1px,transparent_1px)] [background-size:36px_36px]" />
          <div className="absolute bottom-0 left-0 right-0 h-[40vh] bg-gradient-to-t from-primary/10 to-transparent opacity-70" />
          <div className="absolute top-[45%] left-0 right-0 h-px bg-primary/40 shadow-[0_0_15px_var(--primary)]" />
        </>
      )}

      {/* DEFAULT / TECH STUDIO */}
      {ambientPattern === 'tech' && (
        <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(var(--primary)_1.5px,transparent_1.5px)] [background-size:30px_30px]" />
      )}
    </div>
  );
};

