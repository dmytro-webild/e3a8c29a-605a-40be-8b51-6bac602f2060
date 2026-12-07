import { useState } from 'react';
import { DemoThemeLink } from '@/components/DemoThemeLink';
import { Sparkles, ArrowUpRight, Filter, Play, Eye } from 'lucide-react';

interface Concept {
  id: string;
  name: string;
  category: 'Food' | 'Fashion' | 'Luxury' | 'Business' | 'Healthcare' | 'Real Estate' | 'Technology' | 'Automotive' | 'Creative';
  image: string;
  description: string;
  demoRoute?: string;
  isLiveDemo?: boolean;
}

const CONCEPTS_LIST: Concept[] = [
  // Live 8 Demos
  { id: 'c-1', name: 'Aura Artisanal Bakery', category: 'Food', image: 'https://img.b2bpic.net/free-photo/top-view-cut-sliced-sandwich-bread-bread-slice-with-butter-it-knife-cutting-board-wooden-background_141793-5910.jpg', description: 'Pastry & bakery store with sourdough filters and fresh inventory cart.', demoRoute: '/demo/bakery', isLiveDemo: true },
  { id: 'c-2', name: 'Vance & Co. Atelier', category: 'Luxury', image: 'https://img.b2bpic.net/free-photo/beautiful-engagement-ring-with-diamonds_23-2149509263.jpg', description: 'High jewelry & fine horology showcase with diamond specs.', demoRoute: '/demo/jewellery', isLiveDemo: true },
  { id: 'c-3', name: 'Kinetic Motors EV', category: 'Automotive', image: 'https://img.b2bpic.net/free-photo/view-3d-car-model_23-2151138933.jpg', description: '3D hypercar configurator with power matrix and track stats.', demoRoute: '/demo/automotive', isLiveDemo: true },
  { id: 'c-4', name: 'Nectaria Botanicals', category: 'Healthcare', image: 'https://img.b2bpic.net/free-photo/elegant-bronze-cosmetic-bottle-with-transparent-cap_187299-48035.jpg', description: 'Clinical botanical skincare store with serum filters and quiz.', demoRoute: '/demo/skincare', isLiveDemo: true },
  { id: 'c-5', name: 'Kravt Furniture Studio', category: 'Creative', image: 'https://img.b2bpic.net/free-photo/view-3d-sofa-with-clouds_23-2151113488.jpg', description: 'Architectural Scandinavian interior design and custom order UI.', demoRoute: '/demo/furniture', isLiveDemo: true },
  { id: 'c-6', name: 'Maison Noir Paris', category: 'Fashion', image: 'https://img.b2bpic.net/free-photo/front-view-man-wearing-suit-posing-black-white_23-2149411391.jpg', description: 'Avant-garde haute couture runway lookbook and sizing.', demoRoute: '/demo/fashion', isLiveDemo: true },
  { id: 'c-7', name: 'Synapse AI Platform', category: 'Technology', image: 'photo://abstract futuristic AI code matrix digital network', description: 'Next-gen cloud AI developer interface and API key generator.', demoRoute: '/demo/saas', isLiveDemo: true },
  { id: 'c-8', name: 'Aether Real Estate', category: 'Real Estate', image: 'photo://luxury modern glass penthouse pool ocean view architecture', description: 'Ultra-luxury penthouse and coastal villa architectural 3D blueprint.', demoRoute: '/demo/real-estate', isLiveDemo: true },

  // Additional 34 Unique Concepts
  { id: 'c-9', name: 'Umami Omakase Tokyo', category: 'Food', image: 'photo://japanese omakase sushi chef plating salmon', description: 'Minimalist Tokyo Michelin-star sushi reservation & tea pairing.' },
  { id: 'c-10', name: 'Solstice Espresso Lab', category: 'Food', image: 'photo://specialty coffee beans pour over glass barista', description: 'Specialty coffee roastery subscription and roast level selector.' },
  { id: 'c-11', name: 'Truffle & Barrel Bistro', category: 'Food', image: 'photo://gourmet truffle pasta dish dark moody bistro', description: 'Fine dining dark aesthetic wine cellar booking platform.' },
  { id: 'c-12', name: 'Matcha Rituals Co.', category: 'Food', image: 'photo://matcha green tea whisk bowl traditional bamboo', description: 'Japanese Ceremonial grade matcha subscription box.' },
  { id: 'c-13', name: 'Atelier Silk & Cashmere', category: 'Fashion', image: 'photo://silk fabric draped elegant fashion texture', description: 'Ethical raw silk scarves and cashmere knitwear editorial.' },
  { id: 'c-14', name: 'Cyberpunk Apparel Lab', category: 'Fashion', image: 'photo://streetwear model neon lights jacket futuristic', description: 'Futuristic techwear apparel with reflective chrome accents.' },
  { id: 'c-15', name: 'Monochrome Denim Studio', category: 'Fashion', image: 'photo://denim jacket raw indigo fashion studio', description: 'Raw Japanese selvedge denim customization experience.' },
  { id: 'c-16', name: 'Minimalist Sneaker Vault', category: 'Fashion', image: 'photo://white leather luxury sneakers minimalist background', description: 'Limited drop sneaker release platform with queue counter.' },
  { id: 'c-17', name: 'Chronos Horological Vault', category: 'Luxury', image: 'photo://gold mechanical watch movement gears macro', description: 'Rare vintage Swiss horology auction and verification portal.' },
  { id: 'c-18', name: 'Aethelgard Private Jet', category: 'Luxury', image: 'photo://private jet interior luxury leather seats cabin', description: 'Ultra-long-range private aviation charter booking app.' },
  { id: 'c-19', name: 'Obsidian Superyacht Charter', category: 'Luxury', image: 'photo://luxury superyacht deck Mediterranean turquoise water', description: '80m megayacht charter and Mediterranean itinerary planner.' },
  { id: 'c-20', name: 'Titanium Audio Heritage', category: 'Luxury', image: 'photo://high end audiophile headphone wood aluminum', description: 'Handcrafted audiophile headphones and analog tube ampers.' },
  { id: 'c-21', name: 'Vanguard Global Capital', category: 'Business', image: 'photo://modern glass skyscraper architecture reflection sunset', description: 'Venture capital fund showcase & portfolio tracking dashboard.' },
  { id: 'c-22', name: 'Apex Strategy Partners', category: 'Business', image: 'photo://corporate boardroom executive table dark glass', description: 'Enterprise management consulting and M&A analytics advisory.' },
  { id: 'c-23', name: 'Lexis Legal Advisory', category: 'Business', image: 'photo://modern law firm office dark minimalist desk', description: 'Cross-border IP litigation and corporate legal hub.' },
  { id: 'c-24', name: 'Veritas Private Equity', category: 'Business', image: 'photo://financial chart hologram glass desk office', description: 'Institutional equity portfolio matrix and investor portal.' },
  { id: 'c-25', name: 'BioGen Longevity Lab', category: 'Healthcare', image: 'photo://microscope laboratory scientific research tube', description: 'Cellular rejuvenation biotech research & supplement portal.' },
  { id: 'c-26', name: 'Zenith Wellness Sanctuary', category: 'Healthcare', image: 'photo://luxury spa wellness pool natural stone steam', description: 'Holistic wellness retreat booking and spa therapy engine.' },
  { id: 'c-27', name: 'NeuroMind Clinic', category: 'Healthcare', image: 'photo://brain synapse neural network medical visualization', description: 'Cognitive health & neurofeedback consultation platform.' },
  { id: 'c-28', name: 'Aura Fitness & Performance', category: 'Healthcare', image: 'photo://athlete training dark gym equipment aesthetic', description: 'Biometric tracking & elite athletic training platform.' },
  { id: 'c-29', name: 'Skyline Glass Penthouse', category: 'Real Estate', image: 'photo://modern glass skyscraper balcony evening city lights', description: 'New York high-rise luxury penthouse virtual tour.' },
  { id: 'c-30', name: 'Kyoto Bamboo Villa', category: 'Real Estate', image: 'photo://traditional japanese villa garden bamboo courtyard', description: 'Zen architectural residence in Arashiyama.' },
  { id: 'c-31', name: 'Alpine Chalet Zermatt', category: 'Real Estate', image: 'photo://luxury wooden chalet snow mountain view fireplace', description: 'Swiss ski-in ski-out luxury timber sanctuary.' },
  { id: 'c-32', name: 'Tuscan Estate & Vineyard', category: 'Real Estate', image: 'photo://tuscan villa cypress trees vineyard sunset', description: 'Historical Italian olive grove and wine estate.' },
  { id: 'c-33', name: 'Quantum Core Cloud', category: 'Technology', image: 'photo://quantum computer server blue glow cryogenic', description: 'Quantum computing API framework and cloud simulator.' },
  { id: 'c-34', name: 'Vortex Cyber Defense', category: 'Technology', image: 'photo://cybersecurity matrix code glowing shield dark', description: 'Autonomous zero-trust threat response platform.' },
  { id: 'c-35', name: 'Orbital Satellite Mesh', category: 'Technology', image: 'photo://earth satellite view space orbit glowing constellation', description: 'LEO satellite telemetry and space data dashboard.' },
  { id: 'c-36', name: 'HoloLens AR Engine', category: 'Technology', image: 'photo://augmented reality glasses HUD interface developer', description: 'Spatial computing SDK and 3D hologram studio.' },
  { id: 'c-37', name: 'Apex Electric Hyperbike', category: 'Automotive', image: 'photo://electric motorcycle carbon fiber futuristic dark', description: '200 HP electric superbike configurator.' },
  { id: 'c-38', name: 'Aero VTOL Sky Taxi', category: 'Automotive', image: 'photo://futuristic VTOL aircraft landing pad city lights', description: 'Urban air mobility passenger shuttle booking app.' },
  { id: 'c-39', name: 'Hydrocraft Electric Boat', category: 'Automotive', image: 'photo://foiling electric speedboat ocean turquoise water', description: 'Hydrofoil electric yacht platform.' },
  { id: 'c-40', name: 'Monolith Architectural Studio', category: 'Creative', image: 'photo://architectural concrete museum building minimalist', description: 'Brutalist architectural concrete design portfolio.' },
  { id: 'c-41', name: 'Luminary Film Festival', category: 'Creative', image: 'photo://cinema camera lens anamorphic flare film set', description: 'Independent film showcase and ticket reservation UI.' },
  { id: 'c-42', name: 'Soundwave Audio Synthesizer', category: 'Creative', image: 'photo://modular synthesizer knobs jack cables dark studio', description: 'Web Audio API modular synthesizer playground.' }
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedConcept, setSelectedConcept] = useState<Concept | null>(null);

  const categories = ['All', 'Food', 'Fashion', 'Luxury', 'Business', 'Healthcare', 'Real Estate', 'Technology', 'Automotive', 'Creative'];

  const filteredConcepts = activeCategory === 'All'
    ? CONCEPTS_LIST
    : CONCEPTS_LIST.filter(c => c.category === activeCategory);

  return (
    <div className="min-h-screen bg-background text-foreground space-y-16 pb-24 transition-colors duration-500">
      {/* Header */}
      <div className="bg-card border-b border-border py-16 backdrop-blur-md">
        <div className="w-[var(--container)] mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-background border border-primary/40 text-xs font-mono text-primary rounded-[var(--radius-button)] shadow-sm">
            <Sparkles className="w-3.5 h-3.5" /> Concept Showcase
          </div>
          <h1 className="text-3xl sm:text-6xl font-heading font-bold uppercase text-foreground tracking-wider">
            40+ WEBSITE <span className="text-primary">CONCEPTS.</span>
          </h1>
          <p className="text-sm font-mono text-muted-foreground max-w-2xl leading-relaxed">
            Explore our catalog across 9 industries. Includes 8 live functional demo websites. Clicking any demo triggers a global dynamic transition to its brand colors, backdrop particles, and animation style.
          </p>
        </div>
      </div>

      <div className="w-[var(--container)] mx-auto space-y-8">
        {/* Filter bar */}
        <div className="flex items-center justify-between border-b border-border pb-4 flex-wrap gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs font-mono text-muted-foreground uppercase">Industry:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-mono uppercase transition-colors rounded-[var(--radius-button)] ${
                  activeCategory === cat
                    ? 'bg-primary text-primary-foreground font-bold shadow-sm'
                    : 'bg-card text-muted-foreground border border-border hover:border-primary/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <span className="text-xs font-mono text-muted-foreground">{filteredConcepts.length} Concepts</span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredConcepts.map((concept) => (
            <div
              key={concept.id}
              className={`bg-card border transition-all group flex flex-col justify-between rounded-[var(--radius-card)] p-4 space-y-4 shadow-sm ${
                concept.isLiveDemo ? 'border-primary/60 shadow-md shadow-primary/5' : 'border-border hover:border-primary/40'
              }`}
            >
              <div className="relative aspect-4/3 overflow-hidden bg-background/50 rounded-[var(--radius-image)] border border-border">
                <img
                  src={concept.image}
                  alt={concept.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-background/90 text-primary text-[10px] font-mono uppercase tracking-widest border border-primary/30 rounded-md">
                  {concept.category}
                </span>

                {concept.isLiveDemo && (
                  <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 bg-primary text-primary-foreground text-[10px] font-mono font-bold uppercase tracking-widest rounded-full flex items-center gap-1 shadow-sm">
                    <Play className="w-2.5 h-2.5 fill-current" /> Live Demo
                  </span>
                )}
              </div>

              <div className="space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-sm text-foreground group-hover:text-primary transition-colors font-medium">{concept.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">{concept.description}</p>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between">
                  {concept.isLiveDemo && concept.demoRoute ? (
                    <DemoThemeLink
                      to={concept.demoRoute}
                      className="w-full py-2 bg-primary text-primary-foreground text-xs font-mono font-bold uppercase tracking-wider hover:opacity-90 transition-all text-center flex items-center justify-center gap-1 rounded-[var(--radius-button)] shadow-sm"
                    >
                      Launch Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
                    </DemoThemeLink>
                  ) : (
                    <button
                      onClick={() => setSelectedConcept(concept)}
                      className="w-full py-2 bg-background border border-border text-muted-foreground text-xs font-mono uppercase tracking-wider hover:text-foreground hover:border-primary/50 transition-all flex items-center justify-center gap-1 rounded-[var(--radius-button)]"
                    >
                      Inspect Concept <Eye className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Concept Modal */}
      {selectedConcept && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/85 backdrop-blur-md" onClick={() => setSelectedConcept(null)} />
          <div className="relative z-10 w-full max-w-lg bg-card border border-border p-6 space-y-4 text-foreground rounded-[var(--radius-card)] shadow-2xl">
            <div className="relative aspect-video overflow-hidden bg-background/50 border border-border rounded-[var(--radius-image)]">
              <img src={selectedConcept.image} alt={selectedConcept.name} className="w-full h-full object-cover" />
            </div>
            <span className="text-[10px] font-mono text-primary uppercase font-bold">{selectedConcept.category} Industry</span>
            <h3 className="font-heading text-xl uppercase font-bold text-foreground">{selectedConcept.name}</h3>
            <p className="text-xs text-muted-foreground font-mono leading-relaxed">{selectedConcept.description}</p>
            <p className="text-[11px] text-primary font-mono">Fictional sample concept created for LAXY TECH portfolio library.</p>
            <button
              onClick={() => setSelectedConcept(null)}
              className="w-full py-2.5 bg-primary text-primary-foreground text-xs font-mono font-bold uppercase tracking-widest hover:opacity-90 rounded-[var(--radius-button)] transition-all"
            >
              Close Inspector
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
