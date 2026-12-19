/**
 * TechZone Static Product Catalogue & App Configuration.
 * Add new products or adjust tax/currency settings here.
 */

export const APP_CONFIG = {
  currencySymbol: '₹',
  taxRate: 0.18, // 18% GST
  maxCompareItems: 3
};

// Pre-seeded demo user so testers and evaluators can log in immediately
export const SEED_USERS = [
  {
    id: 'user-demo-1',
    name: 'Aryan Sharma',
    email: 'demo@techzone.in',
    password: 'Password@123'
  }
];

export const PRODUCTS = [
  {
    id: 'prod-1',
    name: 'AeroBook Pro 14',
    brand: 'NovaTech',
    category: 'Laptops',
    price: 74999,
    mrp: 84999,
    ram: '16GB',
    storage: '512GB NVMe SSD',
    battery: 'Up to 14 hrs',
    connectivity: 'Wi-Fi 6E, Thunderbolt 4',
    rating: 4.8,
    reviews: 214,
    stock: 8,
    iconType: 'laptop',
    accent: '#38bdf8'
  },
  {
    id: 'prod-2',
    name: 'StrideBook Air 13',
    brand: 'OrbitPC',
    category: 'Laptops',
    price: 58999,
    mrp: 66999,
    ram: '8GB',
    storage: '512GB SSD',
    battery: 'Up to 12 hrs',
    connectivity: 'Wi-Fi 6, USB-C',
    rating: 4.5,
    reviews: 162,
    stock: 2, // Low stock boundary item
    iconType: 'laptop',
    accent: '#818cf8'
  },
  {
    id: 'prod-3',
    name: 'TitanForge Gaming 16',
    brand: 'ApexRig',
    category: 'Laptops',
    price: 118999,
    mrp: 134999,
    ram: '32GB',
    storage: '1TB Gen4 SSD',
    battery: 'Up to 7 hrs',
    connectivity: 'Wi-Fi 7, RTX Graphics',
    rating: 4.9,
    reviews: 98,
    stock: 5,
    iconType: 'laptop',
    accent: '#f43f5e'
  },
  {
    id: 'prod-4',
    name: 'PixelWave X5 Pro',
    brand: 'ZenMobile',
    category: 'Smartphones',
    price: 54999,
    mrp: 62999,
    ram: '16GB',
    storage: '256GB UFS 4.0',
    battery: '5000 mAh / 67W',
    connectivity: '5G, NFC, Bluetooth 5.4',
    rating: 4.7,
    reviews: 341,
    stock: 10,
    iconType: 'phone',
    accent: '#22c55e'
  },
  {
    id: 'prod-5',
    name: 'NovaOne 5G Lite',
    brand: 'NovaTech',
    category: 'Smartphones',
    price: 24999,
    mrp: 29999,
    ram: '8GB',
    storage: '128GB',
    battery: '5200 mAh / 45W',
    connectivity: '5G, Dual SIM',
    rating: 4.3,
    reviews: 419,
    stock: 14,
    iconType: 'phone',
    accent: '#38bdf8'
  },
  {
    id: 'prod-6',
    name: 'Helios Fold Ultra',
    brand: 'ZenMobile',
    category: 'Smartphones',
    price: 92999,
    mrp: 104999,
    ram: '16GB',
    storage: '512GB',
    battery: '4800 mAh / Wireless',
    connectivity: '5G, Wi-Fi 6E, NFC',
    rating: 4.6,
    reviews: 63,
    stock: 0, // Out of stock boundary item
    iconType: 'phone',
    accent: '#f59e0b'
  },
  {
    id: 'prod-7',
    name: 'SonicPulse ANC 700',
    brand: 'SoundCoreX',
    category: 'Headphones',
    price: 14999,
    mrp: 18999,
    ram: 'N/A',
    storage: 'N/A',
    battery: 'Up to 40 hrs ANC',
    connectivity: 'Bluetooth 5.3, Multipoint',
    rating: 4.8,
    reviews: 527,
    stock: 6,
    iconType: 'headphones',
    accent: '#a78bfa'
  },
  {
    id: 'prod-8',
    name: 'StudioBass Wireless One',
    brand: 'OrbitPC',
    category: 'Headphones',
    price: 7999,
    mrp: 10499,
    ram: 'N/A',
    storage: 'N/A',
    battery: 'Up to 30 hrs',
    connectivity: 'Bluetooth 5.3, 3.5mm Aux',
    rating: 4.4,
    reviews: 189,
    stock: 2, // Low stock boundary item
    iconType: 'headphones',
    accent: '#38bdf8'
  },
  {
    id: 'prod-9',
    name: 'EchoPods Pro Gen 2',
    brand: 'SoundCoreX',
    category: 'Headphones',
    price: 9999,
    mrp: 12999,
    ram: 'N/A',
    storage: 'N/A',
    battery: '28 hrs with Case',
    connectivity: 'Bluetooth 5.4, Spatial Audio',
    rating: 4.6,
    reviews: 276,
    stock: 0, // Out of stock boundary item
    iconType: 'earbuds',
    accent: '#22c55e'
  },
  {
    id: 'prod-10',
    name: 'KeyStorm Mechanical TKL',
    brand: 'ApexRig',
    category: 'Accessories',
    price: 6499,
    mrp: 7999,
    ram: 'N/A',
    storage: 'N/A',
    battery: '4000 mAh / Wired',
    connectivity: '2.4GHz, BT 5.1, USB-C',
    rating: 4.7,
    reviews: 312,
    stock: 9,
    iconType: 'keyboard',
    accent: '#f43f5e'
  },
  {
    id: 'prod-11',
    name: 'GlidePro Ergonomic Mouse',
    brand: 'OrbitPC',
    category: 'Accessories',
    price: 3299,
    mrp: 4199,
    ram: 'N/A',
    storage: 'N/A',
    battery: 'Up to 70 days',
    connectivity: '2.4GHz Dongle, Bluetooth',
    rating: 4.5,
    reviews: 205,
    stock: 12,
    iconType: 'mouse',
    accent: '#06b6d4'
  },
  {
    id: 'prod-12',
    name: 'VoltDock 100W GaN Hub',
    brand: 'NovaTech',
    category: 'Accessories',
    price: 4499,
    mrp: 5999,
    ram: 'N/A',
    storage: 'N/A',
    battery: 'AC Powered',
    connectivity: '2x USB-C PD, HDMI 4K, USB-A',
    rating: 4.6,
    reviews: 147,
    stock: 7,
    iconType: 'hub',
    accent: '#f59e0b'
  }
];
