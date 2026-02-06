import { useState } from 'react';
import { useRouter } from 'next/router';
import HostStats from '@/components/host/HostStats';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

export default function Dashboard() {
  const router = useRouter();
  const [userRole] = useState('host'); // or 'guest'
  const [stats] = useState({
    total_listings: 3,
    total_bookings: 15,
    pending_bookings: 2,
    total_earnings: 75000
  });

  const [listings] = useState([
    { id: 1, title: 'Garden Villa', status: 'active', bookings: 8 },
    { id: 2, title: 'Rooftop Terrace', status: 'active', bookings: 5 },
    { id: 3, title: 'Banquet Hall', status: 'inactive', bookings: 2 }
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50/50 to-purple-50/50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">Dashboard</h1>
            <p className="text-gray-600 mt-2 text-lg">Manage your listings and bookings</p>
          </div>
          {userRole === 'host' && (
            <button
              onClick={() => router.push('/create-listing')}
              className="bg-gradient-to-r from-cyan-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all flex items-center gap-2"
            >
              <FaPlus />
              Add New Listing
            </button>
          )}
        </div>

        {userRole === 'host' && (
          <>
            <HostStats stats={stats} />
            
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mt-6">
              <h2 className="text-xl font-bold mb-6 text-gray-900">My Listings</h2>
              <div className="space-y-3">
                {listings.map((listing) => (
                  <div key={listing.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-sm transition-all">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">{listing.title}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-sm text-gray-600">{listing.bookings} bookings</span>
                        <span className="text-sm text-gray-400">•</span>
                        <span className={`text-sm font-medium ${
                          listing.status === 'active' ? 'text-green-600' : 'text-gray-500'
                        }`}>{listing.status}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2.5 hover:bg-primary-50 text-primary-600 rounded-lg transition-colors">
                        <FaEdit />
                      </button>
                      <button className="p-2.5 hover:bg-red-50 text-red-600 rounded-lg transition-colors">
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
