import { useShop } from '@/context/useShop';
import type { ProductItem } from '@/context/ShopContext';
import { ShoppingBag, Heart, Sparkles, ArrowLeft, Droplet } from 'lucide-react';
import { Link } from 'react-router-dom';

const SKINCARE_PRODUCTS: ProductItem[] = [
  {
    id: 'skin-1',
    name: 'Botanical Radiance Elixir',
    price: 88,
    image: 'photo://skincare bottle glass droplet luxury serum',
    category: 'Serums',
    demoSource: 'Nectaria Skincare Demo',
    description: 'Cold-pressed squalane, bakuchiol, and fermented rosehip oil for glass-skin luminescence.',
    tags: ['Organic', 'Anti-Aging', 'Squalane']
  },
  {
    id: 'skin-2',
    name: 'Deep Renewal Peptide Cream',
    price: 110,
    image: 'photo://skincare moisturizer cream jar elegant studio',
    category: 'Moisturizers',
    demoSource: 'Nectaria Skincare Demo',
    description: 'Triple peptide complex with bio-fermented hyaluronic acid and ceramides.',
    tags: ['Hydration', 'Peptides', 'Ceramides']
  }
];

export default function SkincareDemoPage() {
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
              NECTARIA BOTANICALS <Droplet className="w-6 h-6 text-[#ACFFAC]" />
            </h1>
            <p className="text-xs font-mono text-gray-400 mt-1">
              LAXY TECH E-Commerce Concept #04 • Luxury Skincare & Clinical Formulations Demo
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#08090A] border border-[#ACFFAC]/30 text-xs font-mono text-[#ACFFAC]">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Demo Active
          </div>
        </div>
      </div>

      <div className="w-[var(--container)] mx-auto pt-10 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {SKINCARE_PRODUCTS.map((product) => (
            <div key={product.id} className="bg-[#111316] border border-[#22262B] group hover:border-[#ACFFAC]/50 transition-all p-6 space-y-4">
              <div className="relative aspect-square overflow-hidden bg-[#16181B] border border-[#22262B]">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <button onClick={() => toggleWishlist(product)} className="absolute top-3 right-3 p-2 bg-[#08090A]/80 border border-[#22262B] text-white hover:text-red-400">
                  <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-red-400 text-red-400' : ''}`} />
                </button>
              </div>

              <div>
                <span className="text-[10px] font-mono text-[#ACFFAC] uppercase">{product.category}</span>
                <h3 className="font-heading text-lg text-white mt-1 group-hover:text-[#ACFFAC] transition-colors">{product.name}</h3>
                <p className="text-base font-mono text-[#ACFFAC] font-bold mt-2">${product.price}</p>
                <p className="text-xs text-gray-300 mt-2">{product.description}</p>
              </div>

              <div className="pt-4 border-t border-[#22262B] flex items-center justify-between">
                <button onClick={() => openProductQuickView(product)} className="text-xs font-mono text-gray-400 hover:text-white underline">
                  Quick View
                </button>
                <button onClick={() => addToCart(product)} className="px-4 py-2.5 bg-[#ACFFAC] text-[#08090A] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#99f899] transition-all flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5" /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
