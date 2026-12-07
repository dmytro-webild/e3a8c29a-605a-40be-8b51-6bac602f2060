import { useState } from 'react';
import { useShop } from '@/context/useShop';
import type { ProductItem } from '@/context/ShopContext';
import { ShoppingBag, Heart, Sparkles, ArrowLeft, Cpu, Terminal, Check, Copy } from 'lucide-react';
import { Link } from 'react-router-dom';

const SAAS_PRODUCTS: ProductItem[] = [
  {
    id: 'saas-1',
    name: 'SYNAPSE AI Pro Developer License',
    price: 199,
    image: 'photo://abstract futuristic AI code matrix digital network',
    category: 'SaaS Platform',
    demoSource: 'SYNAPSE AI Demo',
    description: 'Unlimited LLM orchestration API keys, real-time WebGL canvas rendering, 100k requests/mo.',
    tags: ['AI Engine', 'API Access', 'Developer']
  },
  {
    id: 'saas-2',
    name: 'SYNAPSE Enterprise Cluster',
    price: 899,
    image: 'photo://datacenter server rack futuristic cyan light',
    category: 'Enterprise',
    demoSource: 'SYNAPSE AI Demo',
    description: 'Dedicated GPU clusters, SOC-2 Type II compliance, custom fine-tuning and 99.99% SLA.',
    tags: ['Dedicated GPU', 'Enterprise', 'SOC-2']
  }
];

export default function SaasDemoPage() {
  const { addToCart, toggleWishlist, isInWishlist, openProductQuickView, showToast } = useShop();
  const [copiedKey, setCopiedKey] = useState(false);

  const sampleApiKey = "sk_laxy_live_99f899acffac_3d7782";

  const handleCopyKey = () => {
    navigator.clipboard.writeText(sampleApiKey);
    setCopiedKey(true);
    showToast("Demo API key copied to clipboard!");
    setTimeout(() => setCopiedKey(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#08090A] text-[#F5F5F7] pb-24">
      <div className="bg-[#111316] border-b border-[#22262B] py-8">
        <div className="w-[var(--container)] mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <Link to="/portfolio" className="inline-flex items-center gap-1.5 text-xs font-mono text-[#ACFFAC] hover:underline mb-2">
              <ArrowLeft className="w-3.5 h-3.5" /> Back to LAXY Portfolio
            </Link>
            <h1 className="text-2xl sm:text-4xl font-heading uppercase font-bold text-white tracking-wider flex items-center gap-3">
              SYNAPSE AI PLATFORM <Cpu className="w-6 h-6 text-[#ACFFAC]" />
            </h1>
            <p className="text-xs font-mono text-gray-400 mt-1">
              LAXY TECH SaaS Concept #07 • Autonomous Agent & AI Cloud Infrastructure Demo
            </p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-[#08090A] border border-[#ACFFAC]/30 text-xs font-mono text-[#ACFFAC]">
            <Sparkles className="w-3.5 h-3.5" /> Live Sandbox Active
          </div>
        </div>
      </div>

      <div className="w-[var(--container)] mx-auto pt-10 space-y-10">
        {/* Interactive API Key Generator */}
        <div className="bg-[#111316] border border-[#22262B] p-6 space-y-4">
          <div className="flex items-center gap-2 text-white">
            <Terminal className="w-5 h-5 text-[#ACFFAC]" />
            <h3 className="font-heading uppercase text-sm font-bold">Interactive API Key Generator</h3>
          </div>
          <p className="text-xs text-gray-400">
            Test the live developer interface. Generate a sandbox bearer token for API integration.
          </p>
          <div className="flex items-center gap-3 bg-[#08090A] border border-[#22262B] p-3 max-w-xl">
            <code className="text-xs font-mono text-[#ACFFAC] flex-1 truncate">{sampleApiKey}</code>
            <button
              onClick={handleCopyKey}
              className="px-3 py-1.5 bg-[#ACFFAC] text-[#08090A] text-xs font-mono font-bold uppercase hover:bg-[#99f899] transition-all flex items-center gap-1"
            >
              {copiedKey ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedKey ? 'Copied' : 'Copy Key'}
            </button>
          </div>
        </div>

        {/* Subscriptions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {SAAS_PRODUCTS.map((product) => (
            <div key={product.id} className="bg-[#111316] border border-[#22262B] group hover:border-[#ACFFAC]/50 transition-all p-6 space-y-4">
              <div className="relative aspect-16/9 overflow-hidden bg-[#16181B] border border-[#22262B]">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <button onClick={() => toggleWishlist(product)} className="absolute top-3 right-3 p-2 bg-[#08090A]/80 border border-[#22262B] text-white hover:text-red-400">
                  <Heart className={`w-4 h-4 ${isInWishlist(product.id) ? 'fill-red-400 text-red-400' : ''}`} />
                </button>
              </div>

              <div>
                <span className="text-[10px] font-mono text-[#ACFFAC] uppercase">{product.category}</span>
                <h3 className="font-heading text-lg text-white mt-1 group-hover:text-[#ACFFAC] transition-colors">{product.name}</h3>
                <p className="text-base font-mono text-[#ACFFAC] font-bold mt-2">${product.price}/mo</p>
                <p className="text-xs text-gray-300 mt-2">{product.description}</p>
              </div>

              <div className="pt-4 border-t border-[#22262B] flex items-center justify-between">
                <button onClick={() => openProductQuickView(product)} className="text-xs font-mono text-gray-400 hover:text-white underline">
                  View Specs
                </button>
                <button onClick={() => addToCart(product)} className="px-4 py-2.5 bg-[#ACFFAC] text-[#08090A] text-xs font-mono font-bold uppercase tracking-wider hover:bg-[#99f899] transition-all flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5" /> Deploy License
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
