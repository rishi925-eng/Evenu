import Image from 'next/image';
import Link from 'next/link';
import { FaStar, FaMapMarkerAlt } from 'react-icons/fa';

export default function SpaceCard({ space }) {
  return (
    <Link href={`/listing/${space.id}`}>
      <div className="group bg-white rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-cyan-200">
        <div className="relative h-64 overflow-hidden">
          <Image
            src={space.image || '/images/placeholder.jpg'}
            alt={space.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        </div>
        
        <div className="p-6">
          <h3 className="font-bold text-xl mb-3 text-gray-900 group-hover:text-cyan-600 transition-colors">{space.title}</h3>
          
          <div className="flex items-center text-gray-600 mb-3">
            <FaMapMarkerAlt className="mr-2 text-cyan-600" />
            <span className="text-sm">{space.city}</span>
          </div>
          
          <div className="flex items-center mb-4">
            <FaStar className="text-yellow-400 mr-1" />
            <span className="font-semibold text-sm">{space.rating || 'New'}</span>
            <span className="text-gray-500 ml-1 text-sm">({space.reviews || 0} reviews)</span>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">₹{space.price_per_hr}</span>
              <span className="text-sm text-gray-600">/hour</span>
            </div>
            <span className="text-sm text-gray-500 bg-gray-50 px-3 py-1 rounded-full">Up to {space.capacity} guests</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
