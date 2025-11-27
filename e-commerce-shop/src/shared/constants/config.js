// Application configuration

export const APP_CONFIG = {
  name: 'E-Commerce Shop',
  version: '1.0.0',
  description: 'Modern e-commerce web application',
};

// API configuration
export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
};

// Pagination configuration
export const PAGINATION = {
  defaultPageSize: 12,
  pageSizeOptions: [12, 24, 36, 48],
};

// Product configuration
export const PRODUCT_CONFIG = {
  minPrice: 0,
  maxPrice: 10000,
  defaultSort: 'popular',
  sortOptions: [
    { value: 'popular', label: 'Most Popular' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
    { value: 'newest', label: 'Newest First' },
    { value: 'rating', label: 'Highest Rated' },
  ],
};

// Cart configuration
export const CART_CONFIG = {
  maxQuantity: 99,
  storageKey: 'ecommerce_cart',
};

// Local storage keys
export const STORAGE_KEYS = {
  cart: 'ecommerce_cart',
  wishlist: 'ecommerce_wishlist',
  theme: 'ecommerce_theme',
  user: 'ecommerce_user',
  token: 'ecommerce_token',
};

// Routes
export const ROUTES = {
  home: '/',
  products: '/products',
  productDetail: '/products/:id',
  cart: '/cart',
  checkout: '/checkout',
  profile: '/profile',
  orders: '/orders',
  wishlist: '/wishlist',
  login: '/login',
  register: '/register',
  about: '/about',
  contact: '/contact',
};

// Breakpoints (must match CSS variables)
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
};

// Toast/Notification configuration
export const TOAST_CONFIG = {
  position: 'top-right',
  duration: 3000,
  maxToasts: 3,
};
