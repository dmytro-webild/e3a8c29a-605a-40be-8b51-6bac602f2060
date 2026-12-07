import React from 'react';
import { useDemoTheme } from '@/context/useDemoTheme';

export const DynamicThemeBackdrop: React.FC = () => {
  const { activeTheme } = useDemoTheme();
  const { colors, ambientPattern } = activeTheme;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-colors duration-700">
      {/* Primary Ambient Gradient Spot 1 */}
      <div
        className="absolute -top-[10%] left-[15%] w-[600px] h-[600px] rounded-full blur-[160px] opacity-25 transition-all duration-1000 animate-pulse"
        style={{ backgroundColor: colors.primary }}
      />

      {/* Secondary Ambient Gradient Spot 2 */}
      <div
        className="absolute top-[40%] right-[10%] w-[500px] h-[500px] rounded-full blur-[150px] opacity-20 transition-all duration-1000"
        style={{ backgroundColor: colors.accent }}
      />

      {/* Bottom Ambient Glow Spot 3 */}
      <div
        className="absolute -bottom-[10%] left-[30%] w-[700px] h-[700px] rounded-full blur-[180px] opacity-15 transition-all duration-1000"
        style={{ backgroundColor: colors.glow }}
      />

      {/* Industry Pattern Variations */}
      {ambientPattern === 'bakery' && (
        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#F59E0B_1.5px,transparent_1.5px)] [background-size:32px_32px]" />
      )}

      {ambientPattern === 'jewellery' && (
        <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#E2E8F0_1px,transparent_1px)] [background-size:24px_24px]" />
      )}

      {ambientPattern === 'automotive' && (
        <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#FF5A1F_1px,transparent_1px),linear-gradient(to_bottom,#FF5A1F_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />
      )}

      {ambientPattern === 'skincare' && (
        <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#34D399_2px,transparent_2px)] [background-size:40px_40px]" />
      )}

      {ambientPattern === 'furniture' && (
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#D97706_1px,transparent_1px)] bg-[size:6rem_100%]" />
      )}

      {ambientPattern === 'fashion' && (
        <div className="absolute inset-0 opacity-[0.05] bg-[radial-gradient(#EC4899_1.5px,transparent_1.5px)] [background-size:28px_28px]" />
      )}

      {ambientPattern === 'saas' && (
        <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,#06B6D4_1px,transparent_1px),linear-gradient(to_bottom,#06B6D4_1px,transparent_1px)] bg-[size:3rem_3rem]" />
      )}

      {ambientPattern === 'real-estate' && (
        <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(45deg,#3B82F6_1px,transparent_1px)] [background-size:36px_36px]" />
      )}
    </div>
  );
};
