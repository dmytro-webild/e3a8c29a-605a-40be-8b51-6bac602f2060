import { useState } from 'react';
import { Sparkles, Instagram, CheckCircle, Code, Palette, ShoppingBag, Cpu } from 'lucide-react';

export default function ServicesPage() {
  const INSTAGRAM_URL = "https://www.instagram.com/lazyy.tech?dmpr=YWZmbnhmM2Ryb2Vp&utm_source=qr";

  const [selectedServices, setSelectedServices] = useState<string[]>(['3d-webgl', 'ecommerce']);

  const services = [
    {
      id: '3d-webgl',
      title: 'Interactive 3D & WebGL Experiences',
      price: 899,
      icon: Cpu,
      desc: 'Hardware-accelerated Three.js 3D models, metallic chrome shaders, interactive particle engines, and GSAP scroll timelines.',
      deliverables: ['Custom 3D Mesh / Model', 'WebGL Canvas Engine', '60 FPS Motion Controls', 'Mobile Fallback Shaders']
    },
    {
      id: 'ecommerce',
      title: 'Full-Service E-Commerce Platforms',
      price: 599,
      icon: ShoppingBag,
      desc: 'High-conversion online stores equipped with custom category filters, slide-over cart drawers, wishlist UI, and instant checkout flows.',
      deliverables: ['Cart & Wishlist Engine', 'Product QuickView Modals', 'Interactive Checkout Flow', 'Inventory Matrix']
    },
    {
      id: 'saas-app',
      title: 'Next.js SaaS & Cloud Applications',
      price: 999,
      icon: Code,
      desc: 'Scalable Next.js App Router architectures integrated with Firebase authentication, real-time database, and cloud dashboard APIs.',
      deliverables: ['Firebase Auth & Database', 'Admin Management Panel', 'Developer API Key Generator', 'TypeScript Strict Codebase']
    },
    {
      id: 'brand-studio',
      title: 'Brand Identity & Design System',
      price: 299,
      icon: Palette,
      desc: 'Cinematic dark visual aesthetics, typography scales, custom color tokens (#08090A, #ACFFAC), and responsive UI component libraries.',
      deliverables: ['Custom Theme Tokens', 'Typography Pairings', 'Framer Motion System', 'Mobile App Mockups']
    }
  ];

  const toggleService = (id: string) => {
    setSelectedServices(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const estimatedTotal = services
    .filter(s => selectedServices.includes(s.id))
    .reduce((sum, s) => sum + s.price, 0);

  return (
    <div className="min-h-screen bg-[#08090A] text-[#F5F5F7] space-y-20 pb-24">
      {/* Header */}
      <div className="bg-[#111316] border-b border-[#22262B] py-16">
        <div className="w-[var(--container)] mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#08090A] border border-[#ACFFAC]/30 text-xs font-mono text-[#ACFFAC]">
            <Sparkles className="w-3.5 h-3.5" /> Capabilities Catalog
          </div>
          <h1 className="text-3xl sm:text-6xl font-heading font-bold uppercase text-white tracking-wider">
            SERVICES & <span className="text-[#ACFFAC]">CAPABILITIES.</span>
          </h1>
          <p className="text-sm font-mono text-gray-400 max-w-2xl leading-relaxed">
            Full-spectrum digital agency solutions ranging from single-page cinematic concepts to full 3D WebGL platforms and e-commerce architectures.
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="w-[var(--container)] mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            const isSelected = selectedServices.includes(service.id);
            return (
              <div
                key={service.id}
                className={`bg-[#111316] border p-8 space-y-6 transition-all cursor-pointer ${
                  isSelected ? 'border-[#ACFFAC] shadow-lg shadow-[#ACFFAC]/5' : 'border-[#22262B] hover:border-gray-500'
                }`}
                onClick={() => toggleService(service.id)}
              >
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-[#08090A] border border-[#22262B] text-[#ACFFAC]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-xl font-mono font-bold text-[#ACFFAC]">${service.price}</span>
                </div>

                <div>
                  <h3 className="font-heading text-xl text-white uppercase">{service.title}</h3>
                  <p className="text-xs text-gray-400 mt-2 leading-relaxed">{service.desc}</p>
                </div>

                <div className="space-y-2 pt-4 border-t border-[#22262B]">
                  <p className="text-[10px] font-mono text-[#ACFFAC] uppercase tracking-wider">Key Deliverables:</p>
                  <ul className="grid grid-cols-2 gap-2 text-xs font-mono text-gray-300">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5 text-[#ACFFAC] shrink-0" />
                        <span className="truncate">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex justify-between items-center text-xs font-mono">
                  <span className={isSelected ? 'text-[#ACFFAC]' : 'text-gray-500'}>
                    {isSelected ? '✓ Included in Estimate' : '+ Click to add to estimate'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Estimator Box */}
        <div className="p-8 bg-[#111316] border border-[#ACFFAC]/40 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1">
            <span className="text-xs font-mono text-[#ACFFAC] uppercase tracking-widest">Interactive Project Estimator</span>
            <h3 className="text-xl font-heading text-white uppercase">Selected Capabilities Summary</h3>
            <p className="text-xs text-gray-400 font-mono">
              {selectedServices.length} service(s) selected. Estimated investment: <strong className="text-[#ACFFAC]">${estimatedTotal}</strong>
            </p>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-[#ACFFAC] text-[#08090A] text-xs font-mono font-bold uppercase tracking-widest hover:bg-[#99f899] transition-all flex items-center gap-2 shadow-lg"
          >
            <Instagram className="w-4 h-4" /> Request Quote via Instagram (${estimatedTotal})
          </a>
        </div>
      </div>
    </div>
  );
}
