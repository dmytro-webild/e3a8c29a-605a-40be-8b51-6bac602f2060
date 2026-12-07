import { useShop } from '@/context/useShop';
import { useDemoTheme } from '@/context/useDemoTheme';
import type { ProductItem } from '@/context/ShopContext';
import { ShoppingBag, Heart, Sparkles, ArrowLeft, Zap, Gauge, Shield, Cpu, Activity } from 'lucide-react';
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
              KINETIC MOTORS <Zap className="w-6 h-6 text-primary animate-bounce" />
            </h1>
            <p className="text-xs font-mono text-muted-foreground mt-1">
              LAXY TECH Automotive Concept #03 • Next-Gen EV & Configurator Demo
            </p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-background border border-primary/40 text-xs font-mono text-primary rounded-[var(--radius-button)] shadow-sm">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span className="font-bold">Interactive Configurator Active</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
              <Activity className="w-3 h-3 text-primary" />
              <span>{activeTheme.animationStyle}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-[var(--container)] mx-auto pt-10 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-6 bg-card border border-border rounded-[var(--radius-card)] shadow-sm">
          <div className="flex items-center gap-3">
            <Gauge className="w-6 h-6 text-primary" />
            <div>
              <p className="text-xs font-mono text-muted-foreground uppercase">Top Speed</p>
              <p className="text-sm font-heading font-bold text-foreground">265 MPH</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-primary" />
            <div>
              <p className="text-xs font-mono text-muted-foreground uppercase">Acceleration</p>
              <p className="text-sm font-heading font-bold text-foreground">0-60 in 1.79s</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Cpu className="w-6 h-6 text-primary" />
            <div>
              <p className="text-xs font-mono text-muted-foreground uppercase">Power output</p>
              <p className="text-sm font-heading font-bold text-foreground">1,400 HP</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-primary" />
            <div>
              <p className="text-xs font-mono text-muted-foreground uppercase">Chassis Monocoque</p>
              <p className="text-sm font-heading font-bold text-foreground">T1000 Carbon</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {AUTO_PRODUCTS.map((product) => (
            <div key={product.id} className="bg-card border border-border group hover:border-primary/60 transition-all p-6 space-y-5 rounded-[var(--radius-card)] shadow-sm">
              <div className="relative aspect-16/9 overflow-hidden bg-background/50 rounded-[var(--radius-image)] border border-border">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <button onClick={() => toggleWishlist(product)} className="absolute top-3 right-3 p-2 bg-background/80 border border-border text-foreground hover:text-red-400 rounded-full transition-colors">
                  <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-red-400 text-red-400' : ''}`} />
                </button>
              </div>

              <div>
                <span className="text-[10px] font-mono text-primary uppercase font-semibold">{product.category}</span>
                <h3 className="font-heading text-lg text-foreground mt-1 group-hover:text-primary transition-colors">{product.name}</h3>
                <p className="text-base font-mono text-primary font-bold mt-2">${product.price.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{product.description}</p>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <button onClick={() => openProductQuickView(product)} className="text-xs font-mono text-muted-foreground hover:text-foreground underline">
                  View Full Specs
                </button>
                <button onClick={() => addToCart(product)} className="px-5 py-2.5 bg-primary text-primary-foreground text-xs font-mono font-bold uppercase tracking-wider hover:opacity-90 transition-all flex items-center gap-1.5 rounded-[var(--radius-button)] shadow-sm">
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
