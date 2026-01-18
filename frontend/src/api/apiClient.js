import axios from 'axios';

const API_URL = 'http://localhost:4000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Food APIs
export const foodApi = {
  getAll: () => api.get('/food'),
  getById: (id) => api.get(`/food/${id}`),
  add: (foodData) => api.post('/food/add', foodData),
  update: (id, foodData) => api.put(`/food/${id}`, foodData),
  delete: (id) => api.delete(`/food/${id}`)
};

// User APIs
export const userApi = {
  register: (userData) => api.post('/user/register', userData),
  login: (credentials) => api.post('/user/login', credentials),
  getProfile: (userId) => api.get(`/user/${userId}`),
  updateProfile: (userId, userData) => api.put(`/user/${userId}`, userData)
};

// Cart APIs
export const cartApi = {
  getCart: (userId) => api.get(`/cart/${userId}`),
  addItem: (cartData) => api.post('/cart/add', cartData),
  updateItem: (cartItemId, quantity) => api.put(`/cart/${cartItemId}`, { quantity }),
  removeItem: (cartItemId) => api.delete(`/cart/${cartItemId}`),
  clearCart: (userId) => api.delete(`/cart/user/${userId}`)
};

// Order APIs
export const orderApi = {
  placeOrder: (orderData) => api.post('/order/place-order', orderData),
  getUserOrders: (userId) => api.get(`/order/user/${userId}`),
  getOrderDetails: (orderId) => api.get(`/order/${orderId}`),
  updateOrderStatus: (orderId, status) => api.put(`/order/${orderId}/status`, { status }),
  getAllOrders: () => api.get('/order')
};

export default api;
