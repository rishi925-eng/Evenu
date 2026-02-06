import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
const login = async (email, password) => {
  const response = await api.post('/api/auth/login', { email, password });
  return response.data;
};

const register = async (userData) => {
  const response = await api.post('/api/auth/register', userData);
  return response.data;
};

// Listings
export const searchSpaces = async (filters) => {
  const response = await api.get('/api/listings/search', { params: filters });
  return response.data;
};

export const getListingById = async (id) => {
  const response = await api.get(`/api/listings/${id}`);
  return response.data;
};

// Bookings
export const createBooking = async (bookingData) => {
  const response = await api.post('/api/bookings', bookingData);
  return response.data;
};

export const getUserBookings = async () => {
  const response = await api.get('/api/bookings/user');
  return response.data;
};

// Listings Management
export const createListing = async (listingData) => {
  try {
    const response = await api.post('/api/listings', listingData);
    return response.data;
  } catch (error) {
    console.error('Create listing error:', error);
    throw error;
  }
};

export const getMyListings = async () => {
  try {
    const response = await api.get('/api/listings/my-listings');
    return response.data;
  } catch (error) {
    console.error('Get my listings error:', error);
    // Return mock data as fallback
    return [
      {
        home_id: 1,
        title: 'Garden Villa',
        city: 'Mumbai',
        address: 'Bandra West',
        capacity: 150,
        price_per_hr: 5000,
        status: 'active'
      },
      {
        home_id: 2,
        title: 'Rooftop Terrace',
        city: 'Bangalore',
        address: 'Koramangala',
        capacity: 80,
        price_per_hr: 3500,
        status: 'active'
      }
    ];
  }
};

export const updateListing = async (id, updateData) => {
  try {
    const response = await api.put(`/api/listings/${id}`, updateData);
    return response.data;
  } catch (error) {
    console.error('Update listing error:', error);
    throw error;
  }
};

export const deleteListing = async (id) => {
  try {
    const response = await api.delete(`/api/listings/${id}`);
    return response.data;
  } catch (error) {
    console.error('Delete listing error:', error);
    throw error;
  }
};

// Payments
export const processPayment = async (bookingId, amount) => {
  const response = await api.post('/api/payments/process', { bookingId, amount });
  return response.data;
};

// AI Services
export const getAISuggestions = async (filters) => {
  try {
    const response = await api.post('/api/ai/suggestions', filters);
    return response.data.suggestions || response.data;
  } catch (error) {
    console.error('AI suggestions error:', error);
    // Return mock data as fallback
    return [];
  }
};

export const generateEventVisualization = async (spaceId, eventType, theme) => {
  try {
    const response = await api.post('/api/ai/visualize', { spaceId, eventType, theme });
    return response.data.visualization || response.data;
  } catch (error) {
    console.error('Visualization error:', error);
    return null;
  }
};

export const getDynamicPricing = async (spaceId, date, duration, eventType) => {
  try {
    const response = await api.post('/api/ai/pricing', { 
      spaceId, 
      date, 
      duration, 
      eventType 
    });
    return response.data.pricing || response.data;
  } catch (error) {
    console.error('Dynamic pricing error:', error);
    return null;
  }
};

export const checkRiskScore = async (bookingData) => {
  try {
    const response = await api.post('/api/ai/risk', bookingData);
    return response.data.risk || response.data;
  } catch (error) {
    console.error('Risk detection error:', error);
    return { score: 0, level: 'low' };
  }
};

export const analyzeReviewSentiment = async (reviewText) => {
  try {
    const response = await api.post('/api/ai/sentiment', { text: reviewText });
    return response.data;
  } catch (error) {
    console.error('Sentiment analysis error:', error);
    return { sentiment: 'neutral', score: 0 };
  }
};

export default {
  login,
  register,
  searchSpaces,
  getListingById,
  createBooking,
  getUserBookings,
  createListing,
  getMyListings,
  updateListing,
  deleteListing,
  processPayment,
  getAISuggestions,
  generateEventVisualization,
  getDynamicPricing,
  checkRiskScore,
  analyzeReviewSentiment,
};
