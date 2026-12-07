import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useShop } from '@/context/useShop';
import { ThemeSelectorBar } from '@/components/ThemeSelectorBar';
import { ShoppingBag, Heart, Menu, X, Instagram } from 'lucide-react';

export const HeaderNav: React.FC = () => {
  const location = useLocation();
  const { cartCount, wishlist, setIsCartOpen, setIsWishlistOpen } = useShop();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const INSTAGRAM_URL = "https://www.instagram.com/lazyy.tech?dmpr=YWZmbnhmM2Ryb2Vp&utm_source=qr";

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/studio', label: 'Studio' },
    { path: '/playground', label: 'Playground' },
    { path: '/pricing', label: 'Pricing' },
    { path: '/contact', label: 'Contact' },
    { path: '/admin', label: 'Admin' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#08090A]/85 backdrop-blur-md border-b border-[#22262B]/80 transition-all">
      <div className="w-[var(--container)] mx-auto h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-none bg-[#ACFFAC] text-[#08090A] flex items-center justify-center font-bold font-mono text-sm tracking-tighter group-hover:scale-105 transition-transform">
            LX
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-sm sm:text-base font-bold tracking-widest text-white uppercase group-hover:text-[#ACFFAC] transition-colors">
              LAXY TECH
            </span>
            <span className="text-[9px] font-mono tracking-widest text-[#ACFFAC] uppercase">
              Build Beyond Ordinary
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition-all rounded-none ${
                  isActive
                    ? 'text-[#ACFFAC] bg-[#16181B] border-b-2 border-[#ACFFAC]'
                    : 'text-gray-300 hover:text-white hover:bg-[#111316]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeSelectorBar />

          <button
            onClick={() => setIsWishlistOpen(true)}
            className="relative p-2.5 bg-[#111316] border border-[#22262B] text-gray-300 hover:text-white hover:border-[#ACFFAC]/40 transition-colors"
            title="View Saved Wishlist"
            aria-label="Wishlist"
          >
            <Heart className="w-4 h-4" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-mono flex items-center justify-center font-bold">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2.5 bg-[#111316] border border-[#22262B] text-gray-300 hover:text-white hover:border-[#ACFFAC]/40 transition-colors"
            title="View Demo Cart"
            aria-label="Cart"
          >
            <ShoppingBag className="w-4 h-4 text-[#ACFFAC]" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 rounded-full bg-[#ACFFAC] text-[#08090A] text-[10px] font-mono flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#ACFFAC] text-[#08090A] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#99f899] transition-all shadow-md"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>Instagram DM</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 bg-[#111316] border border-[#22262B] text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#08090A] border-b border-[#22262B] px-6 py-6 space-y-4 animate-in slide-in-from-top-2">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 text-xs font-mono uppercase tracking-wider border ${
                  location.pathname === link.path
                    ? 'border-[#ACFFAC] text-[#ACFFAC] bg-[#111316]'
                    : 'border-[#22262B] text-gray-300 hover:bg-[#111316]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 bg-[#ACFFAC] text-[#08090A] text-xs font-mono font-bold uppercase tracking-widest flex items-center justify-center gap-2"
          >
            <Instagram className="w-4 h-4" /> Contact via Instagram DM
          </a>
        </div>
      )}
    </header>
  );
};
