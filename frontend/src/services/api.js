import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Products API
export const getProducts = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.brand) params.append('brand', filters.brand);
  if (filters.search) params.append('search', filters.search);
  if (filters.inStock !== undefined) params.append('inStock', filters.inStock);
  
  const response = await axios.get(`${API}/products?${params.toString()}`);
  return response.data;
};

export const getProduct = async (productId) => {
  const response = await axios.get(`${API}/products/${productId}`);
  return response.data;
};

export const createProduct = async (productData) => {
  const response = await axios.post(`${API}/products`, productData);
  return response.data;
};

export const updateProduct = async (productId, productData) => {
  const response = await axios.put(`${API}/products/${productId}`, productData);
  return response.data;
};

export const deleteProduct = async (productId) => {
  const response = await axios.delete(`${API}/products/${productId}`);
  return response.data;
};

// Special Offers API
export const getOffers = async () => {
  const response = await axios.get(`${API}/offers`);
  return response.data;
};

export const createOffer = async (offerData) => {
  const response = await axios.post(`${API}/offers`, offerData);
  return response.data;
};

export const deleteOffer = async (offerId) => {
  const response = await axios.delete(`${API}/offers/${offerId}`);
  return response.data;
};

// Contact API
export const submitContact = async (contactData) => {
  const response = await axios.post(`${API}/contact`, contactData);
  return response.data;
};

export const getContactInquiries = async (status) => {
  const params = status ? `?status=${status}` : '';
  const response = await axios.get(`${API}/contact${params}`);
  return response.data;
};

// Brands (static for now)
export const brands = ["All", "Apple", "Samsung", "Google", "OnePlus", "Xiaomi", "Vivo", "Nothing", "Realme"];

// Shop Info (static)
export const shopInfo = {
  name: "Bhawani Mobile Center",
  tagline: "Your Trusted Mobile Partner",
  phone: "+91 98765 43210",
  whatsapp: "+919876543210",
  email: "info@bhawanimobile.com",
  address: "Shop No. 12, Main Market, City Center, New Delhi - 110001",
  mapLocation: "https://maps.google.com/maps?q=28.6139,77.2090&z=15&output=embed",
  timing: "Mon - Sat: 10:00 AM - 9:00 PM | Sun: 11:00 AM - 7:00 PM",
  socialMedia: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    twitter: "https://twitter.com"
  }
};
