import { Sparkles, Check, Instagram } from 'lucide-react';

export default function PricingPage() {
  const INSTAGRAM_URL = "https://www.instagram.com/lazyy.tech?dmpr=YWZmbnhmM2Ryb2Vp&utm_source=qr";

  const tiers = [
    {
      name: 'Starter Concept',
      price: '$299',
      tagline: 'Ideal for rapid brand validation or single-product showcase landing pages.',
      features: [
        'Custom Single Landing Page',
        'Dark Editorial Aesthetic',
        'Responsive Mobile Design',
        'Basic Micro-Animations',
        'Instagram DM Support Integration',
      ],
      cta: 'Choose Starter',
      featured: false,
    },
    {
      name: 'Growth E-Commerce',
      price: '$599',
      tagline: 'Complete functional e-commerce store with working cart and checkout UI.',
      features: [
        'Full E-Commerce Storefront',
        'Interactive Category Filters',
        'Slide-Over Cart Drawer',
        'Saved Wishlist Drawer',
        'Interactive Checkout Modal',
        'Product QuickView Windows',
      ],
      cta: 'Choose Growth',
      featured: true,
    },
    {
      name: 'Pro 3D WebGL',
      price: '$899',
      tagline: 'Immersive hardware-accelerated 3D canvas and GSAP scroll timelines.',
      features: [
        'Interactive 3D Three.js Mesh',
        'Metallic Chrome Shaders',
        'GSAP Scroll-Driven Animations',
        '60 FPS Particle Systems',
        'Mobile Fallback Optimization',
        'Custom Material Tints',
      ],
      cta: 'Choose Pro 3D',
      featured: false,
    },
    {
      name: 'Enterprise Agency Suite',
      price: '$999+',
      tagline: 'Bespoke agency suite with Firebase dashboard backend and multi-page router.',
      features: [
        'Full Custom Web Architecture',
        'Firebase Real-time Backend',
        'Secure Admin Management Dashboard',
        'Developer API Integration',
        'TypeScript Strict Codebase',
        'Priority Direct Communication',
      ],
      cta: 'Choose Enterprise',
      featured: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#08090A] text-[#F5F5F7] space-y-16 pb-24">
      {/* Header */}
      <div className="bg-[#111316] border-b border-[#22262B] py-16">
        <div className="w-[var(--container)] mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#08090A] border border-[#ACFFAC]/30 text-xs font-mono text-[#ACFFAC]">
            <Sparkles className="w-3.5 h-3.5" /> Transparent Pricing
          </div>
          <h1 className="text-3xl sm:text-6xl font-heading font-bold uppercase text-white tracking-wider">
            TRANSPARENT <span className="text-[#ACFFAC]">INVESTMENT.</span>
          </h1>
          <p className="text-sm font-mono text-gray-400 max-w-2xl leading-relaxed">
            Flat-rate agency pricing packages with zero hidden fees. Pick your tier and commission directly via Instagram DM.
          </p>
        </div>
      </div>

      <div className="w-[var(--container)] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={`bg-[#111316] border p-8 space-y-6 flex flex-col justify-between transition-all ${
              tier.featured
                ? 'border-[#ACFFAC] shadow-xl shadow-[#ACFFAC]/10 relative'
                : 'border-[#22262B] hover:border-gray-500'
            }`}
          >
            {tier.featured && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#ACFFAC] text-[#08090A] text-[10px] font-mono font-bold uppercase tracking-widest">
                Most Popular
              </span>
            )}

            <div className="space-y-4">
              <span className="text-xs font-mono text-gray-400 uppercase">{tier.name}</span>
              <p className="text-4xl font-mono font-bold text-white">{tier.price}</p>
              <p className="text-xs text-gray-400 leading-relaxed font-sans">{tier.tagline}</p>

              <div className="space-y-2 pt-4 border-t border-[#22262B]">
                <p className="text-[10px] font-mono text-[#ACFFAC] uppercase tracking-wider">Includes:</p>
                <ul className="space-y-2 text-xs font-mono text-gray-300">
                  {tier.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-[#ACFFAC] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full py-3.5 text-xs font-mono font-bold uppercase tracking-widest text-center flex items-center justify-center gap-2 transition-all ${
                tier.featured
                  ? 'bg-[#ACFFAC] text-[#08090A] hover:bg-[#99f899]'
                  : 'bg-[#08090A] border border-[#22262B] text-white hover:border-[#ACFFAC]'
              }`}
            >
              <Instagram className="w-4 h-4" /> {tier.cta}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
