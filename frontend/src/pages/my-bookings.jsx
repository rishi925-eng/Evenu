import { useState } from 'react';
import { useRouter } from 'next/router';
import { FaCheckCircle, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';

export default function MyBookings() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('upcoming');
  
  const bookings = {
    upcoming: [
      {
        id: 1,
        space: 'Garden Villa',
        city: 'Mumbai',
        date: '2026-02-15',
        time: '18:00 - 23:00',
        guests: 100,
        amount: 25000,
        status: 'confirmed'
      },
      {
        id: 2,
        space: 'Rooftop Terrace',
        city: 'Bangalore',
        date: '2026-02-20',
        time: '19:00 - 01:00',
        guests: 50,
        amount: 21000,
        status: 'confirmed'
      }
    ],
    past: [
      {
        id: 3,
        space: 'Banquet Hall',
        city: 'Delhi',
        date: '2026-01-10',
        time: '18:00 - 22:00',
        guests: 150,
        amount: 28000,
        status: 'completed'
      }
    ]
  };

  const currentBookings = bookings[activeTab];

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Bookings</h1>

      {/* Tabs */}
      <div className="flex gap-4 mb-8 border-b">
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`px-6 py-3 font-medium transition ${
            activeTab === 'upcoming'
              ? 'border-b-2 border-primary text-primary'
              : 'text-gray-600 hover:text-primary'
          }`}
        >
          Upcoming ({bookings.upcoming.length})
        </button>
        <button
          onClick={() => setActiveTab('past')}
          className={`px-6 py-3 font-medium transition ${
            activeTab === 'past'
              ? 'border-b-2 border-primary text-primary'
              : 'text-gray-600 hover:text-primary'
          }`}
        >
          Past ({bookings.past.length})
        </button>
      </div>

      {/* Bookings List */}
      <div className="space-y-4">
        {currentBookings.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">No {activeTab} bookings</p>
            <button
              onClick={() => router.push('/search')}
              className="btn-primary"
            >
              Find Spaces
            </button>
          </div>
        ) : (
          currentBookings.map((booking) => (
            <div key={booking.id} className="card hover:shadow-lg transition">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">{booking.space}</h3>
                  <div className="space-y-2 text-gray-600">
                    <div className="flex items-center gap-2">
                      <FaMapMarkerAlt className="text-primary" />
                      <span>{booking.city}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaCalendarAlt className="text-primary" />
                      <span>{new Date(booking.date).toLocaleDateString()} • {booking.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FaCheckCircle className="text-green-500" />
                      <span className="font-medium capitalize">{booking.status}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-primary mb-2">
                    ₹{booking.amount.toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600 mb-4">
                    {booking.guests} guests
                  </div>
                  <button
                    onClick={() => router.push(`/booking/${booking.id}`)}
                    className="btn-primary"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
