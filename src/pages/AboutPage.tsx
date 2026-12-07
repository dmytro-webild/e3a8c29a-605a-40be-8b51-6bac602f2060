import { Sparkles, Instagram, Terminal } from 'lucide-react';

export default function AboutPage() {
  const INSTAGRAM_URL = "https://www.instagram.com/lazyy.tech?dmpr=YWZmbnhmM2Ryb2Vp&utm_source=qr";

  const stackItems = [
    { name: 'Next.js 15 & React 19', desc: 'App router, server-side rendering, and ultra-fast client hydration.' },
    { name: 'Three.js & React Three Fiber', desc: 'Hardware-accelerated 3D shaders, real-time lighting, and custom GLTF models.' },
    { name: 'GSAP & Framer Motion', desc: 'Cinematic scroll-driven animations, micro-interactions, and fluid timeline choreography.' },
    { name: 'Firebase Cloud Engine', desc: 'Real-time database, authentication, cloud storage, and secure admin APIs.' },
    { name: 'Tailwind CSS v4 & TypeScript', desc: 'Strict type safety, custom design tokens, and modular utility styling.' },
  ];

  const workflowSteps = [
    { step: '01', title: 'Strategy & Architecture', desc: 'We map user journeys, define technical requirements, and formulate a bespoke visual language.' },
    { step: '02', title: '3D & UI Prototyping', desc: 'Interactive chrome models, responsive component systems, and dark aesthetic editorial wireframes.' },
    { step: '03', title: 'Full Stack Engineering', desc: 'High-performance Next.js code, Three.js shaders, Firebase state, and strict TypeScript validation.' },
    { step: '04', title: 'Deployment & Optimization', desc: 'Exhaustive lighthouse optimization, mobile responsiveness verification, and global CDN launch.' },
  ];

  return (
    <div className="min-h-screen bg-[#08090A] text-[#F5F5F7] space-y-20 pb-24">
      {/* Page Header */}
      <div className="bg-[#111316] border-b border-[#22262B] py-16">
        <div className="w-[var(--container)] mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#08090A] border border-[#ACFFAC]/30 text-xs font-mono text-[#ACFFAC]">
            <Sparkles className="w-3.5 h-3.5" /> About LAXY TECH
          </div>
          <h1 className="text-3xl sm:text-6xl font-heading font-bold uppercase text-white tracking-wider">
            ENGINEERED FOR THE <br /><span className="text-[#ACFFAC]">EXTRAORDINARY.</span>
          </h1>
          <p className="text-sm font-mono text-gray-400 max-w-2xl leading-relaxed">
            LAXY TECH is an elite digital agency specializing in immersive 3D web experiences, Next.js applications, luxury e-commerce platforms, and creative design systems.
          </p>
        </div>
      </div>

      {/* Agency Philosophy */}
      <div className="w-[var(--container)] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-xs font-mono text-[#ACFFAC] uppercase tracking-widest">Core Mission</span>
          <h2 className="text-2xl sm:text-4xl font-heading uppercase text-white">We Reject Generic Templates.</h2>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
            Every digital product we engineer is handcrafted from scratch. We combine industrial-grade technical rigor with high-fashion aesthetic precision to create digital experiences that command attention and convert visitors into loyal advocates.
          </p>
          <div className="p-4 bg-[#111316] border-l-2 border-[#ACFFAC] space-y-1">
            <p className="text-xs font-mono text-[#ACFFAC] font-bold">BRAND MANIFESTO</p>
            <p className="text-xs text-gray-400 italic">"Design is not merely what it looks like. Design is how the browser responds, moves, and captivates."</p>
          </div>
        </div>

        <div className="bg-[#111316] border border-[#22262B] p-8 space-y-6">
          <h3 className="text-lg font-heading uppercase text-white flex items-center gap-2">
            <Terminal className="w-5 h-5 text-[#ACFFAC]" /> Agency Statistics
          </h3>
          <div className="grid grid-cols-2 gap-6 text-center">
            <div className="p-4 bg-[#08090A] border border-[#22262B]">
              <p className="text-3xl font-mono font-bold text-[#ACFFAC]">40+</p>
              <p className="text-[10px] font-mono text-gray-400 uppercase mt-1">Unique Concepts</p>
            </div>
            <div className="p-4 bg-[#08090A] border border-[#22262B]">
              <p className="text-3xl font-mono font-bold text-white">8</p>
              <p className="text-[10px] font-mono text-gray-400 uppercase mt-1">Live Functional Demos</p>
            </div>
            <div className="p-4 bg-[#08090A] border border-[#22262B]">
              <p className="text-3xl font-mono font-bold text-white">100%</p>
              <p className="text-[10px] font-mono text-gray-400 uppercase mt-1">Custom WebGL</p>
            </div>
            <div className="p-4 bg-[#08090A] border border-[#22262B]">
              <p className="text-3xl font-mono font-bold text-[#ACFFAC]">24/7</p>
              <p className="text-[10px] font-mono text-gray-400 uppercase mt-1">Direct IG DM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="bg-[#111316] border-y border-[#22262B] py-16">
        <div className="w-[var(--container)] mx-auto space-y-10">
          <div>
            <span className="text-xs font-mono text-[#ACFFAC] uppercase tracking-widest">Engineering Standard</span>
            <h2 className="text-2xl sm:text-4xl font-heading uppercase text-white mt-1">Our Technology Stack</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {stackItems.map((item, idx) => (
              <div key={idx} className="p-6 bg-[#08090A] border border-[#22262B] space-y-2 hover:border-[#ACFFAC]/50 transition-colors">
                <h3 className="font-heading text-sm text-[#ACFFAC] uppercase">{item.name}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Creative Process */}
      <div className="w-[var(--container)] mx-auto space-y-10">
        <div>
          <span className="text-xs font-mono text-[#ACFFAC] uppercase tracking-widest">Execution Methodology</span>
          <h2 className="text-2xl sm:text-4xl font-heading uppercase text-white mt-1">Our Creative Process</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {workflowSteps.map((step) => (
            <div key={step.step} className="p-6 bg-[#111316] border border-[#22262B] space-y-3">
              <span className="text-2xl font-mono font-bold text-[#ACFFAC]">{step.step}</span>
              <h3 className="font-heading text-sm text-white uppercase">{step.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Instagram Contact Banner */}
      <div className="bg-[#111316] border-t border-[#22262B] py-14 text-center">
        <div className="w-[var(--container)] mx-auto space-y-4">
          <h3 className="text-2xl font-heading uppercase text-white">COMMISSION LAXY TECH TODAY</h3>
          <p className="text-xs font-mono text-gray-400">Direct Instagram DM support for all commissions.</p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#ACFFAC] text-[#08090A] text-xs font-mono font-bold uppercase tracking-widest hover:bg-[#99f899] transition-all"
          >
            <Instagram className="w-4 h-4" /> Instagram DM
          </a>
        </div>
      </div>
    </div>
  );
}
