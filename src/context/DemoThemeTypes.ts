export interface ThemeConfig {
  id: string;
  name: string;
  industry: string;
  tagline: string;
  icon: string;
  badgeTag: string;
  animationStyle: string;
  colors: {
    background: string;
    card: string;
    cardBorder: string;
    primary: string;
    primaryText: string;
    accent: string;
    mutedForeground: string;
    glow: string;
    ring: string;
  };
  ambientPattern: 'tech' | 'bakery' | 'jewellery' | 'automotive' | 'skincare' | 'furniture' | 'fashion' | 'saas' | 'real-estate';
}

export const INDUSTRY_THEMES: Record<string, ThemeConfig> = {
  default: {
    id: 'default',
    name: 'LAXY TECH Studio',
    industry: 'Digital Agency & Web Studio',
    tagline: 'BUILD BEYOND ORDINARY',
    icon: '⚡',
    badgeTag: 'CYBER MINT',
    animationStyle: 'Cyber Mint Drift & Tech Ribbon Glow',
    colors: {
      background: '#08090A',
      card: '#111316',
      cardBorder: '#22262B',
      primary: '#ACFFAC',
      primaryText: '#08090A',
      accent: '#ACFFAC',
      mutedForeground: '#8A8F9B',
      glow: 'rgba(172, 255, 172, 0.18)',
      ring: '#ACFFAC',
    },
    ambientPattern: 'tech',
  },
  bakery: {
    id: 'bakery',
    name: 'Aura Artisanal Bakery',
    industry: 'Food & Gourmet Bakery',
    tagline: 'WARM HANDCRAFTED FERMENTATION',
    icon: '🥐',
    badgeTag: 'GOLDEN AMBER',
    animationStyle: 'Warm Flour Grains & Floating Amber Embers',
    colors: {
      background: '#130e09',
      card: '#1c150e',
      cardBorder: '#3d2b1b',
      primary: '#F59E0B',
      primaryText: '#130e09',
      accent: '#FBBF24',
      mutedForeground: '#A8927C',
      glow: 'rgba(245, 158, 11, 0.22)',
      ring: '#F59E0B',
    },
    ambientPattern: 'bakery',
  },
  jewellery: {
    id: 'jewellery',
    name: 'Vance & Co. Luxury',
    industry: 'High Jewelry & Fine Horology',
    tagline: 'PLATINUM DIAMONDS & RARE TIMEPIECES',
    icon: '💎',
    badgeTag: 'DIAMOND PLATINUM',
    animationStyle: 'Platinum Shimmer & Facet Diamond Sparkles',
    colors: {
      background: '#070a0e',
      card: '#0f141d',
      cardBorder: '#1e2838',
      primary: '#E2E8F0',
      primaryText: '#070a0e',
      accent: '#F59E0B',
      mutedForeground: '#94A3B8',
      glow: 'rgba(226, 232, 240, 0.22)',
      ring: '#F59E0B',
    },
    ambientPattern: 'jewellery',
  },
  automotive: {
    id: 'automotive',
    name: 'Kinetic Motors EV',
    industry: 'Hypercar & Automotive 3D',
    tagline: 'ENGINEERED BEYOND LIMITS',
    icon: '🏎️',
    badgeTag: 'KINETIC ORANGE',
    animationStyle: 'Kinetic Photon Light Streaks & Velocity Pulse',
    colors: {
      background: '#080706',
      card: '#160d09',
      cardBorder: '#3d1b11',
      primary: '#FF5A1F',
      primaryText: '#080706',
      accent: '#FF5A1F',
      mutedForeground: '#A38175',
      glow: 'rgba(255, 90, 31, 0.25)',
      ring: '#FF5A1F',
    },
    ambientPattern: 'automotive',
  },
  skincare: {
    id: 'skincare',
    name: 'Nectaria Botanicals',
    industry: 'Clinical Skincare & Serums',
    tagline: 'PURE BOTANICAL CLINICAL SCIENCE',
    icon: '🌿',
    badgeTag: 'BOTANICAL SAGE',
    animationStyle: 'Botanical Mist Dew Drops & Serene Ripples',
    colors: {
      background: '#06120b',
      card: '#0c1b12',
      cardBorder: '#193d29',
      primary: '#34D399',
      primaryText: '#06120b',
      accent: '#6EE7B7',
      mutedForeground: '#7EA691',
      glow: 'rgba(52, 211, 153, 0.22)',
      ring: '#34D399',
    },
    ambientPattern: 'skincare',
  },
  furniture: {
    id: 'furniture',
    name: 'Kravt Studio',
    industry: 'Interior & Scandinavian Furniture',
    tagline: 'ARCHITECTURAL MINIMALISM',
    icon: '🪑',
    badgeTag: 'NORDIC OAK',
    animationStyle: 'Architectural Blueprint Structural Grid',
    colors: {
      background: '#0e0f12',
      card: '#17191e',
      cardBorder: '#2e313b',
      primary: '#D97706',
      primaryText: '#0e0f12',
      accent: '#F59E0B',
      mutedForeground: '#9CA3AF',
      glow: 'rgba(217, 119, 6, 0.22)',
      ring: '#D97706',
    },
    ambientPattern: 'furniture',
  },
  fashion: {
    id: 'fashion',
    name: 'Maison Noir Paris',
    industry: 'Haute Couture & Fashion Runway',
    tagline: 'AVANT-GARDE LUXURY COUTURE',
    icon: '👗',
    badgeTag: 'NEON FUCHSIA',
    animationStyle: 'Avant-Garde Runway Spotlight & Pulsing Aura',
    colors: {
      background: '#0c0710',
      card: '#160e1d',
      cardBorder: '#361845',
      primary: '#EC4899',
      primaryText: '#0c0710',
      accent: '#F472B6',
      mutedForeground: '#AC8BAE',
      glow: 'rgba(236, 72, 153, 0.25)',
      ring: '#EC4899',
    },
    ambientPattern: 'fashion',
  },
  saas: {
    id: 'saas',
    name: 'Synapse AI Platform',
    industry: 'Cloud SaaS & AI Matrix',
    tagline: 'QUANTUM DEVELOPER CLOUD',
    icon: '⚡',
    badgeTag: 'QUANTUM CYAN',
    animationStyle: 'Quantum Digital Data Particle Matrix Rain',
    colors: {
      background: '#030a16',
      card: '#081326',
      cardBorder: '#112a4f',
      primary: '#06B6D4',
      primaryText: '#030a16',
      accent: '#38BDF8',
      mutedForeground: '#7AA3CC',
      glow: 'rgba(6, 182, 212, 0.25)',
      ring: '#06B6D4',
    },
    ambientPattern: 'saas',
  },
  'real-estate': {
    id: 'real-estate',
    name: 'Aether Estates',
    industry: 'Architectural Real Estate',
    tagline: 'ULTRA-LUXURY COASTAL PENTHOUSES',
    icon: '🏛️',
    badgeTag: 'SAPPHIRE GOLD',
    animationStyle: 'Perspective 3D Architectural Horizon Grid',
    colors: {
      background: '#050c18',
      card: '#0f1826',
      cardBorder: '#1c2d45',
      primary: '#3B82F6',
      primaryText: '#050c18',
      accent: '#60A5FA',
      mutedForeground: '#829CB8',
      glow: 'rgba(59, 130, 246, 0.25)',
      ring: '#3B82F6',
    },
    ambientPattern: 'real-estate',
  },
};
