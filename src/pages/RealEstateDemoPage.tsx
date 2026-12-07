import { useShop } from '@/context/useShop';
import type { ProductItem } from '@/context/ShopContext';
import { ShoppingBag, Heart, Sparkles, ArrowLeft, Building } from 'lucide-react';
import { Link } from 'react-router-dom';

const REAL_ESTATE_PRODUCTS: ProductItem[] = [
  {
    id: 're-1',
    name: 'The Glass Monolith Penthouse',
    price: 14500000,
    image: 'photo://luxury modern glass penthouse pool ocean view architecture',
    category: 'Penthouse',
    demoSource: 'AETHER Estates Demo',
    description: '7,800 sq.ft. triplex penthouse in Tribeca with private infinity pool and 360° skyline views.',
    tags: ['Triplex', 'Skyline', 'Private Pool']
  },
  {
    id: 're-2',
    name: 'Malibu Coastal Cliff Villa',
    price: 28900000,
    image: 'photo://luxury coastal villa ocean cliff infinity pool architecture',
    category: 'Coastal Villa',
    demoSource: 'AETHER Estates Demo',
    description: 'Direct oceanfront modernist sanctuary with cantilevered terraces, helipad, and private beach cove.',
    tags: ['Oceanfront', 'Helipad', 'Malibu']
  }
];

export default function RealEstateDemoPage() {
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
              AETHER REAL ESTATE <Building className="w-6 h-6 text-[#ACFFAC]" />
            </h1>
            <p className="text-xs font-mono text-gray-400 mt-1">
              LAXY TECH Real Estate Concept #08 • Ultra-Luxury Architectural Listings Demo
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#08090A] border border-[#ACFFAC]/30 text-xs font-mono text-[#ACFFAC]">
            <Sparkles className="w-3.5 h-3.5" /> 3D Blueprint Viewer Active
          </div>
        </div>
      </div>

      <div className="w-[var(--container)] mx-auto pt-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REAL_ESTATE_PRODUCTS.map((product) => (
            <div key={product.id} className="bg-[#111316] border border-[#22262B] group hover:border-[#ACFFAC]/50 transition-all p-6 space-y-4">
              <div className="relative aspect-16/9 overflow-hidden bg-[#16181B] border border-[#22262B]">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <button onClick={() => toggleWishlist(product)} className="absolute top-3 right-3 p-2 bg-[#08090A]/80 border border-[#22262B] text-white hover:text-red-400">
                  <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-red-400 text-red-400' : ''}`} />
                </button>
              </div>

              <div>
                <span className="text-[10px] font-mono text-[#ACFFAC] uppercase">{product.category}</span>
                <h3 className="font-heading text-xl text-white mt-1 group-hover:text-[#ACFFAC] transition-colors">{product.name}</h3>
                <p className="text-lg font-mono text-[#ACFFAC] font-bold mt-2">${product.price.toLocaleString()}</p>
                <p className="text-xs text-gray-300 mt-2">{product.description}</p>
              </div>

              <div className="pt-4 border-t border-[#22262B] flex items-center justify-between">
                <button onClick={() => openProductQuickView(product)} className="text-xs font-mono text-gray-400 hover:text-white underline">
                  Interactive Floorplan
                </button>
                <button onClick={() => addToCart(product)} className="px-5 py-2.5 bg-[#ACFFAC] text-[#08090A] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#99f899] transition-all flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5" /> Book Private Viewing
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
