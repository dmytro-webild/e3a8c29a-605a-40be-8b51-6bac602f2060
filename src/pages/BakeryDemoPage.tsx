import { useState } from 'react';
import { useShop } from '@/context/useShop';
import type { ProductItem } from '@/context/ShopContext';
import { ShoppingBag, Heart, Sparkles, Filter, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const BAKERY_PRODUCTS: ProductItem[] = [
  {
    id: 'bakery-1',
    name: 'Artisan Sourdough Loaf',
    price: 14,
    rating: 4.9,
    image: 'https://img.b2bpic.net/free-photo/delicious-food-presentation_23-2151914045.jpg',
    category: 'Bread',
    demoSource: 'Aura Bakery Demo',
    description: 'Slow-fermented for 36 hours using organic heritage grains and spring water.',
    tags: ['Sourdough', 'Vegan', 'Organic']
  },
  {
    id: 'bakery-2',
    name: 'Pistachio Velvet Croissant',
    price: 9,
    rating: 5.0,
    image: 'https://img.b2bpic.net/free-photo/spinach-croissant_1339-2918.jpg',
    category: 'Pastries',
    demoSource: 'Aura Bakery Demo',
    description: 'Flaky butter croissant filled with homemade Sicilian pistachio praline paste.',
    tags: ['Flaky', 'Pistachio', 'Freshly Baked']
  },
  {
    id: 'bakery-3',
    name: 'Matcha Opera Layer Cake',
    price: 48,
    rating: 4.8,
    image: 'https://img.b2bpic.net/free-photo/3d-delicious-weeding-cake-design_23-2151109514.jpg',
    category: 'Cakes',
    demoSource: 'Aura Bakery Demo',
    description: 'Ceremonial grade Uji matcha biscuit, white chocolate ganache, and almond buttercream.',
    tags: ['Matcha', 'Celebration', 'Gluten-Free Option']
  },
  {
    id: 'bakery-4',
    name: 'Wild Blueberry Brioche',
    price: 18,
    rating: 4.7,
    image: 'https://img.b2bpic.net/free-photo/bun-with-raisins-with-cup-black-tea_140725-2706.jpg',
    category: 'Pastries',
    demoSource: 'Aura Bakery Demo',
    description: 'Rich French brioche dough infused with organic Maine blueberries and lemon glaze.',
    tags: ['Sweet', 'Breakfast', 'Brioche']
  },
  {
    id: 'bakery-5',
    name: 'Smoked Sea Salt Focaccia',
    price: 16,
    rating: 4.9,
    image: 'https://img.b2bpic.net/free-photo/top-view-homemade-bread-olive-oil_23-2148364441.jpg',
    category: 'Bread',
    demoSource: 'Aura Bakery Demo',
    description: 'High-hydration focaccia studded with fresh rosemary, garlic, and Maldon sea salt.',
    tags: ['Savory', 'Olive Oil', 'Sourdough']
  },
  {
    id: 'bakery-6',
    name: 'Valrhona Dark Chocolate Tart',
    price: 36,
    rating: 5.0,
    image: 'https://img.b2bpic.net/free-photo/chocolate-brownie-cake-pie-homemade-pastries-sweet-cooking_114579-576.jpg',
    category: 'Cakes',
    demoSource: 'Aura Bakery Demo',
    description: '70% Guanaja dark chocolate ganache inside a crisp cocoa sablé pastry shell.',
    tags: ['Chocolate', 'Decadent', 'Dessert']
  }
];

export default function BakeryDemoPage() {
  const { addToCart, toggleWishlist, isInWishlist, openProductQuickView } = useShop();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Bread', 'Pastries', 'Cakes'];

  const filteredProducts = selectedCategory === 'All'
    ? BAKERY_PRODUCTS
    : BAKERY_PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#08090A] text-[#F5F5F7] pb-24">
      {/* Banner & Breadcrumb */}
      <div className="bg-[#111316] border-b border-[#22262B] py-8">
        <div className="w-[var(--container)] mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <Link to="/portfolio" className="inline-flex items-center gap-1.5 text-xs font-mono text-[#ACFFAC] hover:underline mb-2">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to LAXY Portfolio
            </Link>
            <h1 className="text-2xl sm:text-4xl font-heading uppercase font-bold text-white tracking-wider">
              AURA ARTISANAL BAKERY
            </h1>
            <p className="text-xs font-mono text-gray-400 mt-1">
              LAXY TECH E-Commerce Concept #01 • Functional Food & Beverage Demo
            </p>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#08090A] border border-[#ACFFAC]/30 text-xs font-mono text-[#ACFFAC]">
            <Sparkles className="w-3.5 h-3.5" /> Interactive Demo Active
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-[var(--container)] mx-auto pt-10 space-y-8">
        {/* Category Filters */}
        <div className="flex items-center justify-between border-b border-[#22262B] pb-4 flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <span className="text-xs font-mono text-gray-400 uppercase">Categories:</span>
            <div className="flex gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-mono uppercase transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#ACFFAC] text-[#08090A] font-bold'
                      : 'bg-[#111316] text-gray-300 border border-[#22262B] hover:border-gray-500'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <span className="text-xs font-mono text-gray-400">{filteredProducts.length} Items Available</span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-[#111316] border border-[#22262B] group hover:border-[#ACFFAC]/50 transition-all flex flex-col justify-between"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-[#16181B]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-3 right-3 p-2 bg-[#08090A]/80 border border-[#22262B] text-white hover:text-red-400"
                  aria-label="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-red-400 text-red-400' : ''}`} />
                </button>
                <span className="absolute bottom-3 left-3 px-2 py-1 bg-[#08090A]/90 text-[#ACFFAC] text-[10px] font-mono uppercase tracking-widest border border-[#ACFFAC]/20">
                  {product.category}
                </span>
              </div>

              <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-heading text-base text-white group-hover:text-[#ACFFAC] transition-colors">{product.name}</h3>
                    <span className="font-mono text-sm text-[#ACFFAC] font-bold">${product.price}</span>
                  </div>
                  <p className="text-xs text-gray-400 mt-2 line-clamp-2">{product.description}</p>
                </div>

                <div className="pt-3 border-t border-[#22262B] flex items-center justify-between gap-2">
                  <button
                    onClick={() => openProductQuickView(product)}
                    className="text-xs font-mono text-gray-400 hover:text-white underline"
                  >
                    Quick View
                  </button>
                  <button
                    onClick={() => addToCart(product)}
                    className="px-4 py-2 bg-[#ACFFAC] text-[#08090A] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#99f899] transition-all flex items-center gap-1.5"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
