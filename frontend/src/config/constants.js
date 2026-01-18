// API configuration
export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json'
  }
};

// App configuration
export const APP_CONFIG = {
  appName: 'Food Delivery',
  version: '1.0.0',
  environment: import.meta.env.MODE
};

// Auth configuration
export const AUTH_CONFIG = {
  tokenKey: 'token',
  userIdKey: 'userId',
  tokenExpiry: 7 * 24 * 60 * 60 * 1000 // 7 days in milliseconds
};

// Order status constants
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PREPARING: 'preparing',
  OUT_FOR_DELIVERY: 'out_for_delivery',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled'
};

export const ORDER_STATUS_LABELS = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  out_for_delivery: 'Out for Delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled'
};

// Payment methods
export const PAYMENT_METHODS = [
  { value: 'card', label: 'Credit/Debit Card' },
  { value: 'upi', label: 'UPI' },
  { value: 'wallet', label: 'Wallet' },
  { value: 'cod', label: 'Cash on Delivery' }
];

// Food categories
export const FOOD_CATEGORIES = [
  { id: 'north-indian', name: 'North Indian' },
  { id: 'south-indian', name: 'South Indian' },
  { id: 'chinese', name: 'Chinese' },
  { id: 'pizza', name: 'Pizza' },
  { id: 'biryani', name: 'Biryani' },
  { id: 'desserts', name: 'Desserts' },
  { id: 'beverages', name: 'Beverages' }
];
