/**
 * Mock data for development and testing
 */

export const mockSpaces = [
  {
    id: 1,
    title: 'Elegant Garden Villa',
    city: 'Mumbai',
    address: 'Bandra West, Mumbai',
    capacity: 150,
    price_per_hr: 5000,
    allowed_events: 'birthday,wedding,corporate',
    amenities: 'Parking,WiFi,Catering,Sound System',
    rating: 4.8,
    reviews: 42,
    image: 'https://images.unsplash.com/photo-1519167758481-83f29da8c8e0?w=800',
  },
  {
    id: 2,
    title: 'Rooftop Terrace Paradise',
    city: 'Bangalore',
    address: 'Koramangala, Bangalore',
    capacity: 80,
    price_per_hr: 3500,
    allowed_events: 'birthday,corporate,workshop',
    amenities: 'WiFi,Projector,Sound System',
    rating: 4.5,
    reviews: 28,
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800',
  },
  {
    id: 3,
    title: 'Modern Banquet Hall',
    city: 'Delhi',
    address: 'Connaught Place, Delhi',
    capacity: 200,
    price_per_hr: 7000,
    allowed_events: 'wedding,corporate,conference',
    amenities: 'AC,Parking,Catering,Stage',
    rating: 4.9,
    reviews: 56,
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800',
  },
];

export const mockSuggestions = [
  {
    title: 'Perfect for your birthday party',
    description: 'This elegant garden villa offers the perfect ambiance for celebrations with ample space and beautiful decor options.',
    match_score: 94,
  },
  {
    title: 'Great value for money',
    description: 'Competitive pricing with premium amenities and excellent host reviews.',
    match_score: 88,
  },
];

export const mockUser = {
  user_id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  role: 'guest',
  id_verified: true,
};
