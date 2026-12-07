import React from 'react';
import { Link } from 'react-router-dom';

export const HeaderNav: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#08090A]/85 backdrop-blur-md border-b border-[#22262B]/80 transition-all">
      <div className="w-[var(--container)] mx-auto h-20 flex items-center justify-between">
        <Link
          to="/"
          className="font-heading text-lg sm:text-xl font-bold tracking-widest text-white uppercase hover:text-[#ACFFAC] transition-colors"
        >
          LAZY TECH
        </Link>
      </div>
    </header>
  );
};
