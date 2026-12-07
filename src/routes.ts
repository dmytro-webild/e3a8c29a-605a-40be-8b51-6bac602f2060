export interface Route {
  path: string;
  label: string;
  pageFile: string;
  hidden?: boolean;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/about', label: 'About', pageFile: 'AboutPage' },
  { path: '/services', label: 'Services', pageFile: 'ServicesPage' },
  { path: '/portfolio', label: 'Portfolio', pageFile: 'PortfolioPage' },
  { path: '/studio', label: 'Design Studio', pageFile: 'StudioPage' },
  { path: '/playground', label: 'Playground', pageFile: 'PlaygroundPage' },
  { path: '/pricing', label: 'Pricing', pageFile: 'PricingPage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
  { path: '/admin', label: 'Admin', pageFile: 'AdminPage' },

  // Functional Live Demo Routes
  { path: '/demo/bakery', label: 'Bakery Demo', pageFile: 'BakeryDemoPage', hidden: true },
  { path: '/demo/jewellery', label: 'Jewellery Demo', pageFile: 'JewelleryDemoPage', hidden: true },
  { path: '/demo/automotive', label: 'Automotive Demo', pageFile: 'AutomotiveDemoPage', hidden: true },
  { path: '/demo/skincare', label: 'Skincare Demo', pageFile: 'SkincareDemoPage', hidden: true },
  { path: '/demo/furniture', label: 'Furniture Demo', pageFile: 'FurnitureDemoPage', hidden: true },
  { path: '/demo/fashion', label: 'Fashion Demo', pageFile: 'FashionDemoPage', hidden: true },
  { path: '/demo/saas', label: 'SaaS Demo', pageFile: 'SaasDemoPage', hidden: true },
  { path: '/demo/real-estate', label: 'Real Estate Demo', pageFile: 'RealEstateDemoPage', hidden: true },
];
