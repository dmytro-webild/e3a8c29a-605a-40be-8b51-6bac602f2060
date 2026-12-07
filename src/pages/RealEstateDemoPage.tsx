import { useShop } from '@/context/useShop';
import { useDemoTheme } from '@/context/useDemoTheme';
import type { ProductItem } from '@/context/ShopContext';
import { ShoppingBag, Heart, Sparkles, ArrowLeft, Building, Activity } from 'lucide-react';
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
  const { activeTheme } = useDemoTheme();

  return (
    <div className="min-h-screen bg-background text-foreground pb-24 transition-colors duration-500">
      <div className="bg-card border-b border-border py-8 backdrop-blur-md">
        <div className="w-[var(--container)] mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <Link to="/portfolio" className="inline-flex items-center gap-1.5 text-xs font-mono text-primary hover:underline mb-2">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to LAXY Portfolio
            </Link>
            <h1 className="text-2xl sm:text-4xl font-heading uppercase font-bold text-foreground tracking-wider flex items-center gap-3">
              AETHER REAL ESTATE <Building className="w-6 h-6 text-primary" />
            </h1>
            <p className="text-xs font-mono text-muted-foreground mt-1">
              LAXY TECH Real Estate Concept #08 • Ultra-Luxury Architectural Listings Demo
            </p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-background border border-primary/40 text-xs font-mono text-primary rounded-[var(--radius-button)] shadow-sm">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span className="font-bold">3D Blueprint Viewer Active</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
              <Activity className="w-3 h-3 text-primary" />
              <span>{activeTheme.animationStyle}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-[var(--container)] mx-auto pt-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REAL_ESTATE_PRODUCTS.map((product) => (
            <div key={product.id} className="bg-card border border-border group hover:border-primary/60 transition-all p-6 space-y-4 rounded-[var(--radius-card)] shadow-sm">
              <div className="relative aspect-16/9 overflow-hidden bg-background/50 rounded-[var(--radius-image)] border border-border">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <button onClick={() => toggleWishlist(product)} className="absolute top-3 right-3 p-2 bg-background/80 border border-border text-foreground hover:text-red-400 rounded-full transition-colors">
                  <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-red-400 text-red-400' : ''}`} />
                </button>
              </div>

              <div>
                <span className="text-[10px] font-mono text-primary uppercase font-semibold">{product.category}</span>
                <h3 className="font-heading text-xl text-foreground mt-1 group-hover:text-primary transition-colors">{product.name}</h3>
                <p className="text-lg font-mono text-primary font-bold mt-2">${product.price.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{product.description}</p>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <button onClick={() => openProductQuickView(product)} className="text-xs font-mono text-muted-foreground hover:text-foreground underline">
                  Interactive Floorplan
                </button>
                <button onClick={() => addToCart(product)} className="px-5 py-2.5 bg-primary text-primary-foreground text-xs font-mono font-bold uppercase tracking-wider hover:opacity-90 transition-all flex items-center gap-1.5 rounded-[var(--radius-button)] shadow-sm">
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
