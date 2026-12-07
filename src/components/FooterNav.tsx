import React from 'react';
import { Link } from 'react-router-dom';
import { DemoThemeLink } from '@/components/DemoThemeLink';
import { Instagram, ArrowUpRight } from 'lucide-react';

export const FooterNav: React.FC = () => {
  const INSTAGRAM_URL = "https://www.instagram.com/lazyy.tech?dmpr=YWZmbnhmM2Ryb2Vp&utm_source=qr";

  return (
    <footer className="bg-[#08090A] border-t border-[#22262B] text-[#F5F5F7] pt-16 pb-12 relative overflow-hidden" data-webild-section="Footer" data-section="footer">
      <div className="w-[var(--container)] mx-auto space-y-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-[#22262B]">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#ACFFAC] text-[#08090A] flex items-center justify-center font-bold font-mono text-sm">
                LX
              </div>
              <span className="font-heading text-lg font-bold tracking-widest text-white uppercase">
                LAXY TECH
              </span>
            </div>
            <p className="text-xs font-mono text-[#ACFFAC] uppercase tracking-wider">
              BUILD BEYOND ORDINARY
            </p>
            <p className="text-xs text-gray-400 leading-relaxed max-w-xs">
              Full-service digital agency crafting futuristic 3D web experiences, Next-Gen SaaS platforms, and luxury e-commerce architectures.
            </p>
          </div>

          {/* Core Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest">Agency Navigation</h4>
            <ul className="space-y-2 text-xs font-mono">
              <li><Link to="/" className="text-gray-300 hover:text-[#ACFFAC] transition-colors">Home Page</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-[#ACFFAC] transition-colors">About & Culture</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-[#ACFFAC] transition-colors">Services & Capabilities</Link></li>
              <li><Link to="/portfolio" className="text-gray-300 hover:text-[#ACFFAC] transition-colors">Portfolio (40+ Concepts)</Link></li>
              <li><Link to="/studio" className="text-gray-300 hover:text-[#ACFFAC] transition-colors">Design Studio Sandbox</Link></li>
              <li><Link to="/playground" className="text-gray-300 hover:text-[#ACFFAC] transition-colors">Interactive Playground</Link></li>
              <li><Link to="/pricing" className="text-gray-300 hover:text-[#ACFFAC] transition-colors">Pricing Tiers ($299 - $999+)</Link></li>
              <li><Link to="/admin" className="text-gray-300 hover:text-[#ACFFAC] transition-colors">Admin Dashboard</Link></li>
            </ul>
          </div>

          {/* 8 Functional Demos */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest">Live Functional Demos</h4>
            <ul className="grid grid-cols-2 gap-x-2 gap-y-2 text-xs font-mono">
              <li><DemoThemeLink to="/demo/bakery" className="text-gray-300 hover:text-[#ACFFAC] transition-colors">Bakery Store</DemoThemeLink></li>
              <li><DemoThemeLink to="/demo/jewellery" className="text-gray-300 hover:text-[#ACFFAC] transition-colors">Jewellery Atelier</DemoThemeLink></li>
              <li><DemoThemeLink to="/demo/automotive" className="text-gray-300 hover:text-[#ACFFAC] transition-colors">Hypercar EV</DemoThemeLink></li>
              <li><DemoThemeLink to="/demo/skincare" className="text-gray-300 hover:text-[#ACFFAC] transition-colors">Skincare Care</DemoThemeLink></li>
              <li><DemoThemeLink to="/demo/furniture" className="text-gray-300 hover:text-[#ACFFAC] transition-colors">Furniture Studio</DemoThemeLink></li>
              <li><DemoThemeLink to="/demo/fashion" className="text-gray-300 hover:text-[#ACFFAC] transition-colors">Haute Couture</DemoThemeLink></li>
              <li><DemoThemeLink to="/demo/saas" className="text-gray-300 hover:text-[#ACFFAC] transition-colors">AI SaaS Platform</DemoThemeLink></li>
              <li><DemoThemeLink to="/demo/real-estate" className="text-gray-300 hover:text-[#ACFFAC] transition-colors">Luxury Estates</DemoThemeLink></li>
            </ul>
          </div>

          {/* Instagram Only Contact */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest">Exclusive Direct Contact</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              We communicate exclusively via Instagram Direct Message for commission inquiries and project briefs.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#ACFFAC] text-[#08090A] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#99f899] transition-all"
            >
              <Instagram className="w-4 h-4" />
              <span>Connect on Instagram</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-gray-500 pt-2">
          <p>© {new Date().getFullYear()} LAXY TECH. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-gray-400">
              <span className="w-2 h-2 rounded-full bg-[#ACFFAC] animate-pulse" />
              Next.js • Three.js • GSAP • Firebase
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
