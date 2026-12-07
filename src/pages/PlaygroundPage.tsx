import { useState } from 'react';
import { Sparkles, Smartphone, Palette, Type, Layers, Zap } from 'lucide-react';

type PlaygroundTab = 'colors' | 'typography' | 'components' | 'mobile' | 'animations';

export default function PlaygroundPage() {
  const [activeTab, setActiveTab] = useState<PlaygroundTab>('colors');
  const [mobileOs, setMobileOs] = useState<'ios' | 'android'>('ios');
  const [mobileScreen, setMobileScreen] = useState<'store' | 'feed' | 'profile'>('store');

  const brandColors = [
    { name: 'Dark Void', hex: '#08090A', role: 'Primary Background' },
    { name: 'Card Obsidian', hex: '#111316', role: 'Container Surface' },
    { name: 'Silver Pure', hex: '#F5F5F7', role: 'Primary Foreground' },
    { name: 'Mint Electric', hex: '#ACFFAC', role: 'Accent & Active CTA' },
    { name: 'Slate Border', hex: '#22262B', role: 'Structural Lines' },
  ];

  return (
    <div className="min-h-screen bg-[#08090A] text-[#F5F5F7] space-y-16 pb-24">
      {/* Header */}
      <div className="bg-[#111316] border-b border-[#22262B] py-16">
        <div className="w-[var(--container)] mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#08090A] border border-[#ACFFAC]/30 text-xs font-mono text-[#ACFFAC]">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Sandbox
          </div>
          <h1 className="text-3xl sm:text-6xl font-heading font-bold uppercase text-white tracking-wider">
            INTERACTIVE <span className="text-[#ACFFAC]">PLAYGROUND.</span>
          </h1>
          <p className="text-sm font-mono text-gray-400 max-w-2xl leading-relaxed">
            Test brand colors, typography pairs, UI component primitives, mobile app frame mockups, and CSS micro-animations.
          </p>
        </div>
      </div>

      <div className="w-[var(--container)] mx-auto space-y-10">
        {/* Navigation Tabs */}
        <div className="flex border-b border-[#22262B] overflow-x-auto">
          {[
            { id: 'colors' as const, label: 'Color Tokens', icon: Palette },
            { id: 'typography' as const, label: 'Typography Scale', icon: Type },
            { id: 'components' as const, label: 'Component Kit', icon: Layers },
            { id: 'mobile' as const, label: 'Mobile App Mockups', icon: Smartphone },
            { id: 'animations' as const, label: 'Motion Physics', icon: Zap },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 text-xs font-mono uppercase tracking-wider whitespace-nowrap transition-all border-b-2 ${
                  isActive
                    ? 'border-[#ACFFAC] text-[#ACFFAC] bg-[#111316]'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Colors */}
        {activeTab === 'colors' && (
          <div className="space-y-6">
            <h3 className="text-xl font-heading uppercase text-white">LAXY Brand Color Palette</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {brandColors.map((color) => (
                <div key={color.hex} className="bg-[#111316] border border-[#22262B] p-4 space-y-3">
                  <div className="h-24 w-full border border-[#22262B]" style={{ backgroundColor: color.hex }} />
                  <div>
                    <h4 className="font-heading text-sm text-white uppercase">{color.name}</h4>
                    <p className="text-xs font-mono text-[#ACFFAC] mt-0.5">{color.hex}</p>
                    <p className="text-[10px] font-mono text-gray-400 mt-2">{color.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Typography */}
        {activeTab === 'typography' && (
          <div className="space-y-8 bg-[#111316] border border-[#22262B] p-8">
            <div className="border-b border-[#22262B] pb-4">
              <span className="text-[10px] font-mono text-[#ACFFAC] uppercase">H1 Display / Unbounded Bold</span>
              <h1 className="text-4xl sm:text-6xl font-heading uppercase font-bold text-white mt-1">BUILD BEYOND ORDINARY</h1>
            </div>

            <div className="border-b border-[#22262B] pb-4">
              <span className="text-[10px] font-mono text-[#ACFFAC] uppercase">H2 Section Heading / Unbounded Medium</span>
              <h2 className="text-2xl sm:text-4xl font-heading uppercase font-semibold text-white mt-1">INTERACTIVE 3D WEBGL PLATFORM</h2>
            </div>

            <div className="border-b border-[#22262B] pb-4">
              <span className="text-[10px] font-mono text-[#ACFFAC] uppercase">H3 Card Title / Unbounded Regular</span>
              <h3 className="text-xl font-heading uppercase text-white mt-1">Kinetic Motors Hypercar Configurator</h3>
            </div>

            <div>
              <span className="text-[10px] font-mono text-[#ACFFAC] uppercase">Body Copy / Inter Clean Sans</span>
              <p className="text-sm text-gray-300 font-sans leading-relaxed mt-2 max-w-2xl">
                LAXY TECH designs high-performance digital experiences combining Next.js, Three.js shaders, and custom e-commerce architectures. Built for responsive screens.
              </p>
            </div>
          </div>
        )}

        {/* Tab 3: Components */}
        {activeTab === 'components' && (
          <div className="space-y-8">
            <h3 className="text-xl font-heading uppercase text-white">UI Component Library</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Buttons */}
              <div className="bg-[#111316] border border-[#22262B] p-6 space-y-4">
                <h4 className="text-xs font-mono text-[#ACFFAC] uppercase">Button Primitives</h4>
                <div className="space-y-3">
                  <button className="w-full py-3 bg-[#ACFFAC] text-[#08090A] text-xs font-mono font-bold uppercase tracking-widest hover:bg-[#99f899]">
                    Primary Mint Solid
                  </button>
                  <button className="w-full py-3 bg-[#08090A] border border-[#22262B] text-white text-xs font-mono uppercase tracking-widest hover:border-[#ACFFAC]">
                    Secondary Dark Hairline
                  </button>
                  <button className="w-full py-3 bg-[#16181B] border border-[#ACFFAC]/30 text-[#ACFFAC] text-xs font-mono font-bold uppercase tracking-widest">
                    Accent Glow Action
                  </button>
                </div>
              </div>

              {/* Badges & Tags */}
              <div className="bg-[#111316] border border-[#22262B] p-6 space-y-4">
                <h4 className="text-xs font-mono text-[#ACFFAC] uppercase">Status Badges & Pills</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-[#08090A] border border-[#ACFFAC]/40 text-[#ACFFAC] text-xs font-mono uppercase">
                    ● Live Sandbox
                  </span>
                  <span className="px-3 py-1 bg-[#ACFFAC] text-[#08090A] text-xs font-mono font-bold uppercase">
                    E-Commerce
                  </span>
                  <span className="px-3 py-1 bg-[#16181B] border border-[#22262B] text-gray-300 text-xs font-mono uppercase">
                    Next.js 15
                  </span>
                </div>
              </div>

              {/* Cards */}
              <div className="bg-[#111316] border border-[#22262B] p-6 space-y-4">
                <h4 className="text-xs font-mono text-[#ACFFAC] uppercase">Interactive Card Frame</h4>
                <div className="p-4 bg-[#08090A] border border-[#22262B] space-y-2">
                  <span className="text-[10px] font-mono text-gray-400 uppercase">Card Sample</span>
                  <p className="text-sm font-heading uppercase text-white">Hypercar Spec Matrix</p>
                  <p className="text-xs text-gray-400">0-60 in 1.79s quad-motor EV.</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Mobile App Mockups */}
        {activeTab === 'mobile' && (
          <div className="space-y-8">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div>
                <h3 className="text-xl font-heading uppercase text-white">Mobile App Mockups</h3>
                <p className="text-xs font-mono text-gray-400">Interactive mobile frame switcher & screen tab simulator.</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setMobileOs('ios')}
                  className={`px-3 py-1.5 text-xs font-mono uppercase ${mobileOs === 'ios' ? 'bg-[#ACFFAC] text-[#08090A] font-bold' : 'bg-[#111316] text-gray-400 border border-[#22262B]'}`}
                >
                  iOS Frame
                </button>
                <button
                  onClick={() => setMobileOs('android')}
                  className={`px-3 py-1.5 text-xs font-mono uppercase ${mobileOs === 'android' ? 'bg-[#ACFFAC] text-[#08090A] font-bold' : 'bg-[#111316] text-gray-400 border border-[#22262B]'}`}
                >
                  Android Frame
                </button>
              </div>
            </div>

            {/* Mobile Device Container */}
            <div className="flex justify-center py-6">
              <div className={`w-[320px] bg-[#08090A] border-4 ${mobileOs === 'ios' ? 'border-[#333] rounded-[40px]' : 'border-[#22262B] rounded-2xl'} p-4 shadow-2xl space-y-4 relative`}>
                {/* Notch */}
                <div className="w-28 h-4 bg-[#16181B] mx-auto rounded-full mb-4" />

                {/* Mobile App Header */}
                <div className="flex justify-between items-center border-b border-[#22262B] pb-3 text-xs font-mono">
                  <span className="font-heading font-bold text-white">LAXY APP</span>
                  <span className="text-[#ACFFAC]">v2.4</span>
                </div>

                {/* Mobile Screens Switcher */}
                <div className="grid grid-cols-3 gap-1 text-[10px] font-mono text-center">
                  {(['store', 'feed', 'profile'] as const).map((sc) => (
                    <button
                      key={sc}
                      onClick={() => setMobileScreen(sc)}
                      className={`py-1 uppercase ${mobileScreen === sc ? 'bg-[#ACFFAC] text-black font-bold' : 'bg-[#111316] text-gray-400'}`}
                    >
                      {sc}
                    </button>
                  ))}
                </div>

                {/* Mobile Screen Body */}
                <div className="h-72 bg-[#111316] border border-[#22262B] p-4 overflow-y-auto space-y-3">
                  {mobileScreen === 'store' && (
                    <div className="space-y-3">
                      <p className="text-xs font-heading uppercase text-[#ACFFAC]">App Store Mobile</p>
                      <div className="p-3 bg-[#08090A] border border-[#22262B]">
                        <p className="text-xs font-bold text-white">Aura Sourdough</p>
                        <p className="text-[10px] text-gray-400">$14.00 • In Stock</p>
                      </div>
                      <div className="p-3 bg-[#08090A] border border-[#22262B]">
                        <p className="text-xs font-bold text-white">Pistachio Croissant</p>
                        <p className="text-[10px] text-gray-400">$9.00 • Fresh Baked</p>
                      </div>
                    </div>
                  )}

                  {mobileScreen === 'feed' && (
                    <div className="space-y-3">
                      <p className="text-xs font-heading uppercase text-[#ACFFAC]">3D Studio Feed</p>
                      <div className="p-3 bg-[#08090A] border border-[#22262B]">
                        <p className="text-xs font-bold text-white">Chrome Shader #09</p>
                        <p className="text-[10px] text-gray-400">Reflective metalness 0.95</p>
                      </div>
                    </div>
                  )}

                  {mobileScreen === 'profile' && (
                    <div className="space-y-3">
                      <p className="text-xs font-heading uppercase text-[#ACFFAC]">Client Portal</p>
                      <div className="p-3 bg-[#08090A] border border-[#22262B] text-xs font-mono">
                        <p className="text-white font-bold">LAXY VIP Client</p>
                        <p className="text-[#ACFFAC]">Instagram DM Active</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Animations */}
        {activeTab === 'animations' && (
          <div className="space-y-8">
            <h3 className="text-xl font-heading uppercase text-white">CSS & Motion Physics Preview</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-6 bg-[#111316] border border-[#22262B] space-y-4 text-center">
                <span className="text-xs font-mono text-[#ACFFAC] uppercase">Pulse Glow</span>
                <div className="w-16 h-16 rounded-full bg-[#ACFFAC] mx-auto animate-pulse" />
                <p className="text-xs text-gray-400 font-mono">Ease-in-out continuous glow</p>
              </div>

              <div className="p-6 bg-[#111316] border border-[#22262B] space-y-4 text-center">
                <span className="text-xs font-mono text-[#ACFFAC] uppercase">Spin Matrix</span>
                <div className="w-12 h-12 border-2 border-[#ACFFAC] border-t-transparent rounded-full mx-auto animate-spin" />
                <p className="text-xs text-gray-400 font-mono">Hardware spinner</p>
              </div>

              <div className="p-6 bg-[#111316] border border-[#22262B] space-y-4 text-center">
                <span className="text-xs font-mono text-[#ACFFAC] uppercase">Bounce Motion</span>
                <div className="w-12 h-12 bg-[#ACFFAC] mx-auto animate-bounce flex items-center justify-center font-bold text-black font-mono">
                  LX
                </div>
                <p className="text-xs text-gray-400 font-mono">Elastic jump physics</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
