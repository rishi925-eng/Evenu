import { useState } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { FaStar, FaMapMarkerAlt, FaUsers } from 'react-icons/fa';
import EventVisualizer from '@/components/ai/EventVisualizer';
import DynamicPricing from '@/components/ai/DynamicPricing';

export default function Listing() {
  const router = useRouter();
  const { id } = router.query;
  
  const [space] = useState({
    id: 1,
    title: 'Elegant Garden Villa',
    city: 'Mumbai',
    address: 'Bandra West, Mumbai',
    price_per_hr: 5000,
    capacity: 150,
    rating: 4.8,
    reviews: 42,
    description: 'Beautiful villa with spacious garden, perfect for weddings and outdoor events.',
    amenities: ['Parking', 'WiFi', 'Catering', 'Sound System', 'Air Conditioning'],
    rules: 'No smoking, No loud music after 11 PM',
    images: ['/images/space1.jpg', '/images/space2.jpg']
  });

  const handleBooking = () => {
    router.push(`/booking/${id}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left - Images & Details */}
        <div className="lg:col-span-2">
          <div className="relative h-96 rounded-lg overflow-hidden mb-6">
            <Image
              src={space.images[0] || '/images/placeholder.jpg'}
              alt={space.title}
              fill
              className="object-cover"
            />
          </div>
          
          <h1 className="text-3xl font-bold mb-4">{space.title}</h1>
          
          <div className="flex items-center text-gray-600 mb-4">
            <FaMapMarkerAlt className="mr-2" />
            <span>{space.address}</span>
          </div>
          
          <div className="flex items-center mb-6">
            <FaStar className="text-yellow-500 mr-1" />
            <span className="font-semibold">{space.rating}</span>
            <span className="text-gray-500 ml-1">({space.reviews} reviews)</span>
          </div>
          
          <div className="card mb-6">
            <h3 className="text-xl font-bold mb-4">Description</h3>
            <p className="text-gray-700">{space.description}</p>
          </div>
          
          <div className="card mb-6">
            <h3 className="text-xl font-bold mb-4">Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {space.amenities.map((amenity, index) => (
                <span key={index} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                  {amenity}
                </span>
              ))}
            </div>
          </div>
          
          <div className="card">
            <h3 className="text-xl font-bold mb-4">House Rules</h3>
            <p className="text-gray-700">{space.rules}</p>
          </div>
        </div>
        
        {/* Right - Booking & AI */}
        <div className="space-y-6">
          <DynamicPricing 
            spaceId={space.id} 
            basePrice={space.price_per_hr}
          />
          
          <EventVisualizer />
        </div>
      </div>
    </div>
  );
}
