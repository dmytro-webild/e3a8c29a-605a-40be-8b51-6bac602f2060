import { useShop } from '@/context/useShop';
import type { ProductItem } from '@/context/ShopContext';
import { ShoppingBag, Heart, Sparkles, ArrowLeft, Shirt } from 'lucide-react';
import { Link } from 'react-router-dom';

const FASHION_PRODUCTS: ProductItem[] = [
  {
    id: 'fash-1',
    name: 'Oversized Sculptural Trench Coat',
    price: 1350,
    image: 'https://img.b2bpic.net/free-photo/full-shot-punk-woman-posing_23-2149267435.jpg',
    category: 'Outerwear',
    demoSource: 'MAISON NOIR Demo',
    description: 'Deconstructed wool-gabardine trench coat featuring silver hardware and raw hems.',
    tags: ['Haute Couture', 'Gabardine', 'Runway']
  },
  {
    id: 'fash-2',
    name: 'Asymmetric Monolith Leather Boot',
    price: 980,
    image: 'https://img.b2bpic.net/free-photo/stylish-pretty-brunette-black-leather-jacket-crop-top-shorts-leather-boots-sitting-confidently-relaxed-high-director-chair-white-background_132075-10090.jpg',
    category: 'Footwear',
    demoSource: 'MAISON NOIR Demo',
    description: 'Calfskin leather platform boots with chiseled square toe and chrome accent zip.',
    tags: ['Calfskin', 'Platform', 'Black']
  }
];

export default function FashionDemoPage() {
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
              MAISON NOIR PARIS <Shirt className="w-6 h-6 text-[#ACFFAC]" />
            </h1>
            <p className="text-xs font-mono text-gray-400 mt-1">
              LAXY TECH Fashion Concept #06 • Avant-Garde Luxury Runway Demo
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#08090A] border border-[#ACFFAC]/30 text-xs font-mono text-[#ACFFAC]">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Demo Active
          </div>
        </div>
      </div>

      <div className="w-[var(--container)] mx-auto pt-10 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {FASHION_PRODUCTS.map((product) => (
            <div key={product.id} className="bg-[#111316] border border-[#22262B] group hover:border-[#ACFFAC]/50 transition-all p-6 space-y-4">
              <div className="relative aspect-3/4 overflow-hidden bg-[#16181B] border border-[#22262B]">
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
                  Quick View
                </button>
                <button onClick={() => addToCart(product)} className="px-4 py-2.5 bg-[#ACFFAC] text-[#08090A] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#99f899] transition-all flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5" /> Acquire Piece
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
