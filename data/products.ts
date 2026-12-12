export interface ProductStatistic {
  value: string;
  label: string;
}

export interface ProductLink {
  label: string;
  href: string;
}

export interface Product {
  name: string;
  headline: string;
  timeline: string;
  logo: string;
  screenshot: string;
  statistics: ProductStatistic[];
  links: ProductLink[];
}

export const PRODUCTS: Product[] = [
  {
    name: 'Futsal House',
    headline: "Fill tonight's match. Or join one.",
    timeline: 'Since 2022',
    logo: '/assets/products/futsal_house_logo.png',
    screenshot: '/assets/products/futsal_house_screenshot.webp',
    statistics: [
      { value: '1K+', label: 'Players' },
      { value: '100+', label: 'Venues' },
      { value: '12', label: 'Cities' },
    ],
    links: [
      { label: 'thefutsalhouse.com', href: 'https://thefutsalhouse.com' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.charicha.futsalhouse' },
    ],
  },
  {
    name: 'Tank Battle Classic 2018',
    headline: 'My first launch, start to finish',
    timeline: '2018, rebuilt 2026',
    logo: '/assets/products/tank_battle_logo.png',
    screenshot: '/assets/products/tank_battle_screenshot.webp',
    statistics: [{ value: '1K+', label: 'Downloads' }],
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.charicha.tankbattleclassic2018',
      },
    ],
  },
  {
    name: 'Charicha Institute',
    headline: 'AI for everyday life, taught right',
    timeline: '7+ years teaching',
    logo: '/assets/products/charicha_institute_logo.png',
    screenshot: '/assets/products/charicha_institute_screenshot.webp',
    statistics: [{ value: '1.5K+', label: 'Students trained' }],
    links: [{ label: 'charichainstitute.com.np', href: 'https://charichainstitute.com.np' }],
  },
  {
    name: 'OMS app',
    headline: 'Restaurant orders and receipts on Android',
    timeline: '2023',
    logo: '/assets/products/oms_app_logo.png',
    screenshot: '/assets/products/oms_app_screenshot.webp',
    statistics: [{ value: '52', label: 'Sales' }],
    links: [],
  },
  {
    name: 'Charicha Gaming',
    headline: 'Esports tournaments in Nepal',
    timeline: 'Since 2021',
    logo: '/assets/products/charicha_gaming_logo.png',
    screenshot: '/assets/products/charicha_gaming_screenshot.webp',
    statistics: [],
    links: [{ label: 'charichagaming.com.np', href: 'https://charichagaming.com.np' }],
  },
];
