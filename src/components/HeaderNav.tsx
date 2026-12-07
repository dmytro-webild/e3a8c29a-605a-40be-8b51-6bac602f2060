import React from 'react';
import { Link } from 'react-router-dom';
import { ThemeSelectorBar } from '@/components/ThemeSelectorBar';

export const HeaderNav: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-md border-b border-border/80 transition-all">
      <div className="w-[var(--container)] mx-auto h-20 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="font-heading text-lg sm:text-xl font-bold tracking-widest text-foreground uppercase hover:text-primary transition-colors"
        >
          LAZY TECH
        </Link>
        <ThemeSelectorBar />
      </div>
    </header>
  );
};
