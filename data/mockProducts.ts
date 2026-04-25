export type Category = 'Electronics' | 'Clothing' | 'Books' | 'Home' | 'Sports';

export const CATEGORIES: Category[] = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports'];

export type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  category: Category;
  imageUrl: string;
  sellerId: string;
  sellerName: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export const MOCK_USER_ID = 'user-001';
export const MOCK_USER_NAME = 'You';

export const mockProducts: Product[] = [
  {
    id: '1',
    title: 'Wireless Noise-Cancelling Headphones',
    description: 'Premium over-ear headphones with 30-hour battery life and active noise cancellation. Perfect for travel and work.',
    price: 2999,
    category: 'Electronics',
    imageUrl: 'https://picsum.photos/seed/headphones/400/300',
    sellerId: 'user-002',
    sellerName: 'TechStore',
  },
  {
    id: '2',
    title: 'Running Shoes - Size 10',
    description: 'Lightweight and breathable running shoes with responsive cushioning. Used twice, like new.',
    price: 1500,
    category: 'Sports',
    imageUrl: 'https://picsum.photos/seed/shoes/400/300',
    sellerId: 'user-003',
    sellerName: 'SportsDeal',
  },
  {
    id: '3',
    title: 'JavaScript: The Good Parts',
    description: 'Classic programming book by Douglas Crockford. Minor wear on cover, all pages intact.',
    price: 1100,
    category: 'Books',
    imageUrl: 'https://picsum.photos/seed/jsbook/400/300',
    sellerId: 'user-004',
    sellerName: 'BookNook',
  },
  {
    id: '4',
    title: 'Vintage Denim Jacket',
    description: '90s style denim jacket, size M. Lightly worn with authentic fade. Great statement piece.',
    price: 1800,
    category: 'Clothing',
    imageUrl: 'https://picsum.photos/seed/denim/400/300',
    sellerId: 'user-005',
    sellerName: 'RetroFits',
  },
  {
    id: '5',
    title: 'Smart LED Desk Lamp',
    description: 'Touch-control lamp with adjustable color temperature and brightness. USB charging port built in.',
    price: 1350,
    category: 'Home',
    imageUrl: 'https://picsum.photos/seed/lamp/400/300',
    sellerId: 'user-002',
    sellerName: 'TechStore',
  },
  {
    id: '6',
    title: 'Mechanical Keyboard - TKL',
    description: 'Tenkeyless mechanical keyboard with blue switches. RGB backlight. Barely used.',
    price: 2500,
    category: 'Electronics',
    imageUrl: 'https://picsum.photos/seed/keyboard/400/300',
    sellerId: 'user-006',
    sellerName: 'GadgetHub',
  },
  {
    id: '7',
    title: 'Yoga Mat - 6mm',
    description: 'Non-slip eco-friendly yoga mat, 6mm thick. Includes carrying strap. Used 5 times.',
    price: 1200,
    category: 'Sports',
    imageUrl: 'https://picsum.photos/seed/yogamat/400/300',
    sellerId: 'user-007',
    sellerName: 'WellnessShop',
  },
  {
    id: '8',
    title: 'Atomic Habits - James Clear',
    description: 'Bestselling self-improvement book. Excellent condition, no highlights or marks.',
    price: 1000,
    category: 'Books',
    imageUrl: 'https://picsum.photos/seed/habits/400/300',
    sellerId: 'user-004',
    sellerName: 'BookNook',
  },
  {
    id: '9',
    title: 'Linen Throw Pillow Set (2)',
    description: 'Set of two 20x20 linen throw pillows in sage green. Minimal use, covers washable.',
    price: 1600,
    category: 'Home',
    imageUrl: 'https://picsum.photos/seed/pillows/400/300',
    sellerId: 'user-008',
    sellerName: 'HomeDecorCo',
  },
  {
    id: '10',
    title: 'Oversized Graphic Hoodie',
    description: 'Soft cotton blend hoodie, size L. Unisex fit. Washed gently, no pilling.',
    price: 1750,
    category: 'Clothing',
    imageUrl: 'https://picsum.photos/seed/hoodie/400/300',
    sellerId: 'user-005',
    sellerName: 'RetroFits',
  },
  {
    id: '11',
    title: 'USB-C Hub - 7-in-1',
    description: 'Multiport hub with HDMI 4K, 3x USB-A, SD card reader, and 100W PD charging.',
    price: 2200,
    category: 'Electronics',
    imageUrl: 'https://picsum.photos/seed/usbhub/400/300',
    sellerId: 'user-006',
    sellerName: 'GadgetHub',
  },
  {
    id: '12',
    title: 'Ceramic Coffee Mug Set (4)',
    description: 'Handmade ceramic mugs, 12oz each. Matte finish in earthy tones. Dishwasher safe.',
    price: 1450,
    category: 'Home',
    imageUrl: 'https://picsum.photos/seed/mugs/400/300',
    sellerId: 'user-008',
    sellerName: 'HomeDecorCo',
  },
];
