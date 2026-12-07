import { useShop } from '@/context/useShop';
import type { ProductItem } from '@/context/ShopContext';
import { ShoppingBag, Heart, Sparkles, ArrowLeft, Gem } from 'lucide-react';
import { Link } from 'react-router-dom';

const JEWELLERY_PRODUCTS: ProductItem[] = [
  {
    id: 'jewel-1',
    name: 'Solitaire Platinum Diamond Ring',
    price: 4800,
    image: 'https://img.b2bpic.net/free-photo/beautiful-engagement-ring-with-diamonds_23-2149509272.jpg',
    category: 'Rings',
    demoSource: 'Vance & Co. Luxury Demo',
    description: '1.8-carat VVS1 emerald-cut diamond mounted on 950 platinum hand-burnished band.',
    tags: ['Diamond', 'Platinum', 'High Jewelry']
  },
  {
    id: 'jewel-2',
    name: 'Chrono-Silver Tourbillon Watch',
    price: 12500,
    image: 'https://img.b2bpic.net/free-photo/grayscale-closeup-shot-person-wearing-wristwatch_181624-3953.jpg',
    category: 'Watches',
    demoSource: 'Vance & Co. Luxury Demo',
    description: 'Manual-wind flying tourbillon movement with sapphire crystal back and alligator strap.',
    tags: ['Tourbillon', 'Horology', 'Limited Edition']
  },
  {
    id: 'jewel-3',
    name: 'South Sea Pearl & Gold Choker',
    price: 3200,
    image: 'https://img.b2bpic.net/free-photo/young-woman-wearing-chain-necklace_23-2149490496.jpg',
    category: 'Necklaces',
    demoSource: 'Vance & Co. Luxury Demo',
    description: '18k yellow gold collar strung with AAA flawless Australian white South Sea pearls.',
    tags: ['Pearls', '18K Gold', 'Atelier']
  },
  {
    id: 'jewel-4',
    name: 'Emerald Cut Diamond Studs',
    price: 2900,
    image: 'https://img.b2bpic.net/free-photo/still-life-aesthetic-earrings_23-2149649120.jpg',
    category: 'Earrings',
    demoSource: 'Vance & Co. Luxury Demo',
    description: 'Pair of matched 1.0-carat total weight emerald-cut diamonds set in platinum.',
    tags: ['Earrings', 'Platinum', 'Fine Jewelry']
  }
];

export default function JewelleryDemoPage() {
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
              VANCE & CO. ATELIER <Gem className="w-6 h-6 text-[#ACFFAC]" />
            </h1>
            <p className="text-xs font-mono text-gray-400 mt-1">
              LAXY TECH E-Commerce Concept #02 • High Jewelry & Fine Horology Demo
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#08090A] border border-[#ACFFAC]/30 text-xs font-mono text-[#ACFFAC]">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Demo Active
          </div>
        </div>
      </div>

      <div className="w-[var(--container)] mx-auto pt-10 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {JEWELLERY_PRODUCTS.map((product) => (
            <div key={product.id} className="bg-[#111316] border border-[#22262B] group hover:border-[#ACFFAC]/50 transition-all flex flex-col justify-between p-5 space-y-4">
              <div className="relative aspect-square overflow-hidden bg-[#16181B] border border-[#22262B]">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-3 right-3 p-2 bg-[#08090A]/80 border border-[#22262B] text-white hover:text-red-400"
                >
                  <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-red-400 text-red-400' : ''}`} />
                </button>
              </div>

              <div>
                <span className="text-[10px] font-mono text-[#ACFFAC] uppercase">{product.category}</span>
                <h3 className="font-heading text-sm text-white mt-1 group-hover:text-[#ACFFAC] transition-colors">{product.name}</h3>
                <p className="text-sm font-mono text-gray-300 font-bold mt-2">${product.price.toLocaleString()}</p>
                <p className="text-xs text-gray-400 mt-2 line-clamp-2">{product.description}</p>
              </div>

              <div className="pt-3 border-t border-[#22262B] flex items-center justify-between gap-2">
                <button onClick={() => openProductQuickView(product)} className="text-xs font-mono text-gray-400 hover:text-white underline">
                  Quick View
                </button>
                <button onClick={() => addToCart(product)} className="px-3.5 py-2 bg-[#ACFFAC] text-[#08090A] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#99f899] transition-all flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5" /> Reserve
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
