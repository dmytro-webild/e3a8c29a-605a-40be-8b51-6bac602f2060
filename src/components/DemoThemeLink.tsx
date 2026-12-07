import React from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { useDemoTheme } from '@/context/useDemoTheme';
import { INDUSTRY_THEMES } from '@/context/DemoThemeTypes';

export interface DemoThemeLinkProps extends Omit<LinkProps, 'to'> {
  to: string;
  demoId?: string;
  children: React.ReactNode;
  className?: string;
}

export const DemoThemeLink: React.FC<DemoThemeLinkProps> = ({
  to,
  demoId,
  children,
  className,
  onClick,
  ...rest
}) => {
  const { switchTheme } = useDemoTheme();

  // Extract demo ID from URL if not explicitly provided
  const targetDemoId = demoId || (to.startsWith('/demo/') ? to.replace('/demo/', '') : undefined);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (onClick) {
      onClick(e);
    }

    if (targetDemoId && INDUSTRY_THEMES[targetDemoId]) {
      e.preventDefault();
      switchTheme(targetDemoId, to);
    }
  };

  return (
    <Link to={to} onClick={handleClick} className={className} {...rest}>
      {children}
    </Link>
  );
};
