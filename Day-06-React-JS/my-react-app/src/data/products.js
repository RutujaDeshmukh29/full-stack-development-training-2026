import product1 from '../asset/product1.jpg';
import product2 from '../asset/product2.jpg';
import product3 from '../asset/product3.jpg';
import product4 from '../asset/product4.jpg';
import product5 from '../asset/product5.jpg';
import product6 from '../asset/product6.jpg';
import product7 from '../asset/product7.jpg';
import product8 from '../asset/product8.jpg';

export const CATEGORIES = ['All', 'Dresses', 'Tops', 'Outerwear', 'Trousers'];

export const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

export const FREE_SHIPPING_THRESHOLD = 5999;

export const PRICE_RANGES = [
  { id: 'all', label: 'All Prices' },
  { id: 'under3000', label: 'Under ₹3,000' },
  { id: '3000to6000', label: '₹3,000 – ₹6,000' },
  { id: 'over6000', label: '₹6,000+' },
];

export const FILTER_COLORS = [
  { hex: '#1f1f1f', name: 'Obsidian Black' },
  { hex: '#d8cec2', name: 'Warm Ivory' },
  { hex: '#5c5248', name: 'Espresso Brown' },
  { hex: '#a68f78', name: 'Camel Sand' },
  { hex: '#4e5d52', name: 'Sage Olive' },
  { hex: '#2f3e52', name: 'Midnight Navy' },
  { hex: '#8c5347', name: 'Terracotta Rust' },
  { hex: '#7d8b99', name: 'Slate Mist' },
];

export const PRODUCTS = [
  {
    id: 1,
    code: '01',
    dropTag: 'DROP / 010',
    title: 'Belted Black Dress',
    category: 'Dresses',
    price: 3999,
    image: product1,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['#1f1f1f', '#5c5248', '#a68f78'],
    fabric: '68% Tencel Lyocell, 28% Cotton, 4% Elastane',
    description:
      'Architectural double-breasted silhouette tailored with a detachable waist belt and crisp notched lapels for after-hours structure.',
    featured: true,
  },
  {
    id: 2,
    code: '02',
    dropTag: 'DROP / 010',
    title: 'Long Sleeve Ribbed Top',
    category: 'Tops',
    price: 2499,
    image: product2,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#1f1f1f', '#d8cec2', '#4e5d52'],
    fabric: '95% Organic Combed Cotton, 5% Elastane',
    description:
      'Second-skin heavyweight fine rib knit built for nocturnal layering under oversized coats or worn solo.',
    featured: true,
  },
  {
    id: 3,
    code: '03',
    dropTag: 'DROP / 010',
    title: 'Tailored Blazer Coat',
    category: 'Outerwear',
    price: 6499,
    image: product3,
    sizes: ['XS', 'S', 'M', 'XL'],
    colors: ['#1f1f1f', '#2f3e52', '#a68f78'],
    fabric: '72% Recycled Wool Blend, 28% Viscose Lining',
    description:
      'Boxy studio blazer featuring sharp dropped shoulders, horn-style buttons, and breathable satin lining.',
    featured: true,
  },
  {
    id: 4,
    code: '04',
    dropTag: 'DROP / 010',
    title: 'Sage Linen Button Shirt',
    category: 'Tops',
    price: 1999,
    image: product4,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['#4e5d52', '#d8cec2', '#8c5347', '#7d8b99'],
    fabric: '100% Pure Washed Belgian Linen',
    description:
      'Airy garment-washed button-down with boxy ease, dropped shoulders, and matte mother-of-pearl hardware.',
    featured: true,
  },
  {
    id: 5,
    code: '05',
    dropTag: 'DROP / 010',
    title: 'Classic Camel Trench Coat',
    category: 'Outerwear',
    price: 7499,
    image: product5,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['#a68f78', '#5c5248', '#d8cec2', '#1f1f1f'],
    fabric: '100% Water-Repellent Organic Cotton Twill',
    description:
      'Full-length storm-flap double-breasted trench cut for late commutes, belted cuffs, and deep welt pockets.',
    featured: true,
  },
  {
    id: 6,
    code: '06',
    dropTag: 'DROP / 010',
    title: 'Cream Pleated Trousers',
    category: 'Trousers',
    price: 3499,
    image: product6,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['#d8cec2', '#a68f78', '#1f1f1f', '#7d8b99'],
    fabric: '64% Linen Blend, 36% Drape Viscose',
    description:
      'High-waisted wide-leg trousers with crisp double front pleats and clean architectural puddle drape.',
    featured: true,
  },
  {
    id: 7,
    code: '07',
    dropTag: 'DROP / 010',
    title: 'Terracotta Satin Slip Dress',
    category: 'Dresses',
    price: 4499,
    image: product7,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['#8c5347', '#5c5248', '#4e5d52', '#7d8b99'],
    fabric: '100% Matte Eco-Satin Viscose',
    description:
      'Bias-cut midi slip dress with raw edge poise, delicate adjustable straps, and fluid movement.',
    featured: false,
  },
  {
    id: 8,
    code: '08',
    dropTag: 'DROP / 010',
    title: 'Midnight Navy Trousers',
    category: 'Trousers',
    price: 2299,
    image: product8,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['#2f3e52', '#1f1f1f', '#d8cec2', '#7d8b99'],
    fabric: '70% Cotton Twill, 27% Recycled Poly, 3% Stretch',
    description:
      'Straight-leg utility trousers in midnight navy engineered with concealed stretch comfort.',
    featured: false,
  },
];

export const LOOKBOOK_FRAMES = [
  {
    id: 1,
    image: product1,
    caption: '01 / NO CURFEW — BELTED SILHOUETTE',
    meta: 'MUMBAI STUDIO / CAMPAIGN 010',
  },
  {
    id: 2,
    image: product5,
    caption: '02 / AFTER THE LAST TRAIN — STORM TRENCH',
    meta: 'CAMPAIGN 010 / OUTERWEAR',
  },
  {
    id: 3,
    image: product3,
    caption: '03 / OUTSIDE THE LINES — BOXY BLAZER',
    meta: 'SMALL BATCH / DROP 010',
  },
  {
    id: 4,
    image: product7,
    caption: '04 / NIGHT SHIFT — MATTE SATIN MIDI',
    meta: 'CAMPAIGN 010 / DRESSES',
  },
  {
    id: 5,
    image: product6,
    caption: '05 / DAYLIGHT IS OPTIONAL — WIDE PLEAT',
    meta: 'CAMPAIGN 010 / TROUSERS',
  },
];

export function formatINR(amount) {
  return `₹${Number(amount).toLocaleString('en-IN')}`;
}

export function getColorName(hex) {
  return FILTER_COLORS.find((c) => c.hex === hex)?.name || hex;
}
