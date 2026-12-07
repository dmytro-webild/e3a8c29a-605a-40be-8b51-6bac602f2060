import { useShop } from '@/context/useShop';
import type { ProductItem } from '@/context/ShopContext';
import { ShoppingBag, Heart, Sparkles, ArrowLeft, Zap, Gauge, Shield, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

const AUTO_PRODUCTS: ProductItem[] = [
  {
    id: 'auto-1',
    name: 'KINETIC RS Hypercar Allocation',
    price: 320000,
    image: 'https://img.b2bpic.net/free-photo/modern-car-driving-city_23-2151674247.jpg',
    category: 'Hypercars',
    demoSource: 'KINETIC Automotive Demo',
    description: '1,400 HP quad-motor electric hypercar. 0-60 mph in 1.79s with active aero wings.',
    tags: ['EV', 'Quad-Motor', 'Carbon Fiber']
  },
  {
    id: 'auto-2',
    name: 'KINETIC GT Stealth Coupe',
    price: 185000,
    image: 'https://img.b2bpic.net/free-photo/view-3d-car_23-2150796982.jpg',
    category: 'Coupe',
    demoSource: 'KINETIC Automotive Demo',
    description: 'Twin-turbo hybrid powertrain, carbon ceramic brakes, and custom titanium exhaust.',
    tags: ['GT', 'Hybrid', 'V8']
  }
];

export default function AutomotiveDemoPage() {
  const { addToCart, toggleWishlist, isInWishlist, openProductQuickView } = useShop();

  return (
    <div className="min-h-screen bg-[#08090A] text-[#F5F5F7] pb-24">
      <div className="bg-[#111316] border-b border-[#22262B] py-8">
        <div className="w-[var(--container)] mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <Link to="/portfolio" className="inline-flex items-center gap-1.5 text-xs font-mono text-[#ACFFAC] hover:underline mb-2">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to LAXY Portfolio
            </Link>
            <h1 className="text-2xl sm:text-4xl font-heading uppercase font-bold text-white tracking-wider flex items-center gap-3">
              KINETIC MOTORS <Zap className="w-6 h-6 text-[#ACFFAC]" />
            </h1>
            <p className="text-xs font-mono text-gray-400 mt-1">
              LAXY TECH Automotive Concept #03 • Next-Gen EV & Configurator Demo
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#08090A] border border-[#ACFFAC]/30 text-xs font-mono text-[#ACFFAC]">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Configurator Active
          </div>
        </div>
      </div>

      <div className="w-[var(--container)] mx-auto pt-10 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-6 bg-[#111316] border border-[#22262B]">
          <div className="flex items-center gap-3">
            <Gauge className="w-6 h-6 text-[#ACFFAC]" />
            <div>
              <p className="text-xs font-mono text-gray-400 uppercase">Top Speed</p>
              <p className="text-sm font-heading font-bold text-white">265 MPH</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-[#ACFFAC]" />
            <div>
              <p className="text-xs font-mono text-gray-400 uppercase">Acceleration</p>
              <p className="text-sm font-heading font-bold text-white">0-60 in 1.79s</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Cpu className="w-6 h-6 text-[#ACFFAC]" />
            <div>
              <p className="text-xs font-mono text-gray-400 uppercase">Power output</p>
              <p className="text-sm font-heading font-bold text-white">1,400 HP</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-[#ACFFAC]" />
            <div>
              <p className="text-xs font-mono text-gray-400 uppercase">Chassis Monocoque</p>
              <p className="text-sm font-heading font-bold text-white">T1000 Carbon</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {AUTO_PRODUCTS.map((product) => (
            <div key={product.id} className="bg-[#111316] border border-[#22262B] group hover:border-[#ACFFAC]/50 transition-all p-6 space-y-5">
              <div className="relative aspect-16/9 overflow-hidden bg-[#16181B] border border-[#22262B]">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <button onClick={() => toggleWishlist(product)} className="absolute top-3 right-3 p-2 bg-[#08090A]/80 border border-[#22262B] text-white hover:text-red-400">
                  <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-red-400 text-red-400' : ''}`} />
                </button>
              </div>

              <div>
                <span className="text-[10px] font-mono text-[#ACFFAC] uppercase">{product.category}</span>
                <h3 className="font-heading text-lg text-white mt-1 group-hover:text-[#ACFFAC] transition-colors">{product.name}</h3>
                <p className="text-base font-mono text-[#ACFFAC] font-bold mt-2">${product.price.toLocaleString()}</p>
                <p className="text-xs text-gray-300 mt-2">{product.description}</p>
              </div>

              <div className="pt-4 border-t border-[#22262B] flex items-center justify-between">
                <button onClick={() => openProductQuickView(product)} className="text-xs font-mono text-gray-400 hover:text-white underline">
                  View Full Specs
                </button>
                <button onClick={() => addToCart(product)} className="px-5 py-2.5 bg-[#ACFFAC] text-[#08090A] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#99f899] transition-all flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5" /> Reserve Slot
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
