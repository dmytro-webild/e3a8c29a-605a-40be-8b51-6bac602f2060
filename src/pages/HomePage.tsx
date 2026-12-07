import { Link } from 'react-router-dom';
import { DemoThemeLink } from '@/components/DemoThemeLink';
import { ChromeVisualCanvas } from '@/components/3d/ChromeVisualCanvas';
import StrandField from '@/components/kit/StrandField';
import TwoToneSweepTitle from '@/components/kit/TwoToneSweepTitle';
import { RevealStyleProvider } from '@/components/animation/RevealStyle';
import { Sparkles, ArrowRight, Instagram, Palette, Cpu, ArrowUpRight } from 'lucide-react';

const reveal = { titles: "sweep", text: "static", boxes: "opacity" } as const;

export default function HomePage() {
  const INSTAGRAM_URL = "https://www.instagram.com/lazyy.tech?dmpr=YWZmbnhmM2Ryb2Vp&utm_source=qr";

  const liveDemos = [
    { name: 'Aura Bakery', industry: 'Food & Beverage', path: '/demo/bakery', image: 'https://img.b2bpic.net/free-photo/top-view-delicious-brad-knife_23-2148365449.jpg', tag: 'E-Commerce' },
    { name: 'Vance & Co.', industry: 'Luxury Jewellery', path: '/demo/jewellery', image: 'https://img.b2bpic.net/free-photo/fresh-wildlife-insecta-summer-bug_1232-3548.jpg', tag: 'High Jewelry' },
    { name: 'Kinetic Motors', industry: 'Automotive', path: '/demo/automotive', image: 'https://img.b2bpic.net/free-photo/modern-car-driving-city_23-2151674245.jpg', tag: '3D Configurator' },
    { name: 'Nectaria Botanicals', industry: 'Skincare', path: '/demo/skincare', image: 'https://img.b2bpic.net/free-photo/natural-products-arrangement_23-2148899415.jpg', tag: 'Clinical' },
    { name: 'Kravt Studio', industry: 'Interior & Furniture', path: '/demo/furniture', image: 'https://img.b2bpic.net/free-photo/couch-with-cushions_1203-449.jpg', tag: 'Minimalist' },
    { name: 'Maison Noir', industry: 'Fashion', path: '/demo/fashion', image: 'https://img.b2bpic.net/free-photo/portrait-bossy-woman-with-attitude-posing-white_158595-5522.jpg', tag: 'Haute Couture' },
    { name: 'Synapse AI', industry: 'Technology & SaaS', path: '/demo/saas', image: 'https://img.b2bpic.net/free-photo/3d-render-modern-technology-background-with-flowing-particles_1048-12683.jpg', tag: 'AI Cloud' },
    { name: 'Aether Estates', industry: 'Real Estate', path: '/demo/real-estate', image: 'https://img.b2bpic.net/free-photo/3d-rendering-wooden-house_23-2151264452.jpg', tag: 'Architectural' },
  ];

  const coreServices = [
    { title: 'Interactive 3D Web Experiences', desc: 'Custom Three.js, WebGL shaders, and GSAP timeline animations for immersive digital presence.' },
    { title: 'Full-Service E-Commerce', desc: 'High-conversion stores with custom product filters, instant cart drawers, wishlist UI, and checkout flows.' },
    { title: 'Next.js & Cloud SaaS Apps', desc: 'Scalable Next.js applications powered by Firebase real-time infrastructure and TypeScript strict architecture.' },
    { title: 'Brand Identity & Design Studio', desc: 'Cinematic dark aesthetics, bespoke typography systems, and modular component design systems.' },
  ];

  return (
    <RevealStyleProvider value={reveal}>
      <main data-button="default" data-card="glass" data-pattern="none" className="relative isolate overflow-x-clip bg-background text-foreground pb-24 space-y-24">
        {/* Animated Strand Field Background */}
        <StrandField />

        {/* Hero Section */}
        <section id="hero" data-section="hero" aria-label="LAXY TECH Hero" className="relative pt-12 lg:pt-16">
          <div className="w-[var(--container)] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-background/50 py-1.5 pl-1.5 pr-3 shadow.card border border-[#22262B]">
                <div className="kit-chip shrink-0 rounded-full px-2.5 py-0.5 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  <span className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] font-medium">AGENCY</span>
                </div>
                <p className="text-[length:var(--text-small)] leading-tight text-foreground/90">Full-Service Digital Agency</p>
              </div>

              <TwoToneSweepTitle
                tag="h1"
                title="BUILD BEYOND"
                muted="ORDINARY."
                delay={0.1}
                className="text-[length:var(--text-display)] font-medium leading-[1.08] tracking-[var(--heading-tracking)]"
              />

              <p className="max-w-[36rem] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
                LAXY TECH crafts futuristic web experiences, 3D chrome visualizers, Next.js SaaS platforms, and luxury e-commerce architectures for industry leaders.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex h-11 items-center px-6 text-[length:var(--text-small)] font-medium tracking-wide uppercase"
                >
                  <Instagram className="w-4 h-4 mr-2" />
                  <span>Start Commission via Instagram</span>
                </a>

                <Link
                  to="/portfolio"
                  className="btn-secondary inline-flex h-11 items-center px-6 text-[length:var(--text-small)] font-medium tracking-wide uppercase"
                >
                  <span>Explore 40+ Concepts</span>
                  <ArrowRight className="w-4 h-4 ml-2 text-primary" />
                </Link>
              </div>
            </div>

            {/* Right 3D Visualizer Card */}
            <div className="lg:col-span-5">
              <div className="kit-card p-4 overflow-hidden relative">
                <div className="kit-chip absolute top-7 left-7 z-20 rounded-full px-3 py-1 text-[11px] font-mono tracking-widest uppercase flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  Interactive 3D Chrome
                </div>
                <ChromeVisualCanvas roughness={0.12} metalness={0.98} color="#E2E8F0" heightClass="h-[380px] sm:h-[440px]" />
              </div>
            </div>
          </div>
        </section>

        {/* 8 Live Demos Section */}
        <section id="demos" data-section="demos" aria-label="Functional Interactive Sites" className="w-[var(--container)] mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-border pb-6">
            <div className="space-y-2">
              <div className="kit-chip inline-block rounded-full px-2.5 py-0.5 text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)]">
                FUNCTIONAL INTERACTIVE SITES
              </div>
              <h2 className="text-[length:var(--text-h2)] font-medium text-foreground tracking-tight">8 Live Demo Websites</h2>
            </div>
            <p className="text-[length:var(--text-small)] text-muted-foreground max-w-xs leading-relaxed">
              Test fully functional e-commerce demos with real-time cart, wishlist, filters, and checkout UI.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {liveDemos.map((demo) => (
              <DemoThemeLink
                key={demo.path}
                to={demo.path}
                className="kit-card group hover:border-primary/40 transition-all p-4 space-y-4 flex flex-col justify-between"
              >
                <div className="relative aspect-4/3 overflow-hidden rounded-[var(--radius-image)] border border-border">
                  <img
                    src={demo.image}
                    alt={demo.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 kit-chip px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest rounded-full">
                    {demo.tag}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">{demo.industry}</span>
                  <h3 className="font-heading text-base text-foreground group-hover:text-primary transition-colors flex items-center justify-between mt-0.5">
                    {demo.name}
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </h3>
                </div>
              </DemoThemeLink>
            ))}
          </div>
        </section>

        {/* Services Breakdown Section */}
        <section id="services" data-section="services" aria-label="Full-Service Capabilities" className="w-[var(--container)] mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-border pb-6">
            <div className="space-y-2">
              <div className="kit-chip inline-block rounded-full px-2.5 py-0.5 text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)]">
                FULL-SERVICE CAPABILITIES
              </div>
              <h2 className="text-[length:var(--text-h2)] font-medium text-foreground tracking-tight">What We Build</h2>
            </div>
            <Link to="/services" className="btn-link text-primary font-medium">
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4 inline ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {coreServices.map((service, idx) => (
              <div key={idx} className="kit-card p-6 space-y-3 hover:border-primary/40 transition-colors">
                <span className="text-xs font-mono text-primary uppercase tracking-widest">0{idx + 1} // CAPABILITY</span>
                <h3 className="text-[length:var(--text-h3)] font-medium text-foreground">{service.title}</h3>
                <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Design Studio & Playground Section */}
        <section id="tools" data-section="tools" aria-label="Studio & Playground Tools" className="w-[var(--container)] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="kit-card p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="kit-chip w-10 h-10 rounded-full flex items-center justify-center">
                <Palette className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-[length:var(--text-h2)] font-medium text-foreground">3D Design Studio</h3>
              <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                Interactive 3D chrome sandbox to experiment with metalness, roughness, light intensity, and geometric meshes in real-time.
              </p>
            </div>
            <Link
              to="/studio"
              className="btn-secondary inline-flex h-10 items-center px-5 text-[length:var(--text-small)] font-medium tracking-wide uppercase w-fit"
            >
              <span>Launch Design Studio</span>
              <ArrowRight className="w-4 h-4 ml-2 text-primary" />
            </Link>
          </div>

          <div className="kit-card p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="kit-chip w-10 h-10 rounded-full flex items-center justify-center">
                <Cpu className="w-5 h-5 text-primary" />
              </div>
              <h3 className="text-[length:var(--text-h2)] font-medium text-foreground">Interactive Playground</h3>
              <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">
                Explore typography pairs, brand color tokens, mobile app frame mockups, and component physics in action.
              </p>
            </div>
            <Link
              to="/playground"
              className="btn-secondary inline-flex h-10 items-center px-5 text-[length:var(--text-small)] font-medium tracking-wide uppercase w-fit"
            >
              <span>Open Playground</span>
              <ArrowRight className="w-4 h-4 ml-2 text-primary" />
            </Link>
          </div>
        </section>

        {/* Pricing Teaser Section */}
        <section id="pricing" data-section="pricing" aria-label="Transparent Investment" className="w-[var(--container)] mx-auto space-y-8">
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <div className="kit-chip inline-block rounded-full px-2.5 py-0.5 text-[length:var(--text-label)] font-mono uppercase tracking-[var(--label-tracking)]">
              TRANSPARENT INVESTMENT
            </div>
            <h2 className="text-[length:var(--text-h2)] font-medium text-foreground">Agency Pricing Tiers</h2>
            <p className="text-[length:var(--text-small)] text-muted-foreground">Fixed-scope transparent packages starting at $299 with zero hidden fees.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="kit-card p-6 space-y-4">
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">STARTER</span>
              <p className="text-3xl font-mono font-medium text-foreground">$299</p>
              <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">Single concept landing page with high-end dark editorial styling.</p>
            </div>

            <div className="kit-card p-6 space-y-4 border border-primary/50 relative overflow-hidden">
              <div className="absolute top-3 right-3 kit-chip rounded-full px-2 py-0.5 text-[10px] font-mono uppercase">POPULAR</div>
              <span className="text-xs font-mono text-primary uppercase tracking-wider">GROWTH</span>
              <p className="text-3xl font-mono font-medium text-primary">$599</p>
              <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">Full functional e-commerce store with cart, wishlist, and checkout UI.</p>
            </div>

            <div className="kit-card p-6 space-y-4">
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">PRO STUDIO</span>
              <p className="text-3xl font-mono font-medium text-foreground">$899</p>
              <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">3D WebGL interactive canvas, GSAP animations, and custom shaders.</p>
            </div>

            <div className="kit-card p-6 space-y-4">
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">ENTERPRISE</span>
              <p className="text-3xl font-mono font-medium text-foreground">$999+</p>
              <p className="text-[length:var(--text-small)] text-muted-foreground leading-relaxed">Full custom agency suite, Firebase backend dashboard, and multi-page routing.</p>
            </div>
          </div>

          <div className="text-center pt-2">
            <Link to="/pricing" className="btn-link text-primary font-medium">
              <span>View Full Pricing Details & Feature Comparison</span>
              <ArrowRight className="w-4 h-4 inline ml-1" />
            </Link>
          </div>
        </section>

        {/* Instagram Contact Banner Section */}
        <section id="contact" data-section="contact" aria-label="Contact Banner" className="w-[var(--container)] mx-auto">
          <div className="kit-card p-8 sm:p-12 text-center space-y-6 relative overflow-hidden">
            <TwoToneSweepTitle
              tag="h2"
              title="READY TO BUILD"
              muted="BEYOND ORDINARY?"
              delay={0.1}
              className="text-[length:var(--text-h1)] font-medium leading-tight"
            />
            <p className="text-[length:var(--text-body)] text-muted-foreground max-w-xl mx-auto leading-relaxed">
              We communicate exclusively via Instagram Direct Message. Send us your project brief or inquiry directly.
            </p>
            <div className="pt-2">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex h-12 items-center px-8 text-[length:var(--text-small)] font-medium tracking-wide uppercase"
              >
                <Instagram className="w-5 h-5 mr-2.5" />
                <span>Connect on Instagram DM</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </RevealStyleProvider>
  );
}
