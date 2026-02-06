import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { FaHome, FaCalendar, FaHeart, FaClock, FaMapMarkerAlt, FaRupeeSign } from 'react-icons/fa';
import Image from 'next/image';

export default function GuestDashboard() {
  const { user, logout, loading } = useAuth();
  const router = useRouter();
  const [bookings, setBookings] = useState([]);
  const [stats, setStats] = useState({
    totalBookings: 0,
    upcomingEvents: 0,
    completedEvents: 0,
    totalSpent: 0,
  });

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    // Load mock bookings data
    const mockBookings = [
      {
        id: 1,
        propertyName: 'Luxury Villa with Pool',
        location: 'Mumbai',
        checkIn: '2025-02-15',
        checkOut: '2025-02-16',
        status: 'upcoming',
        amount: 50000,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400'
      },
      {
        id: 2,
        propertyName: 'Beach House',
        location: 'Goa',
        checkIn: '2025-01-20',
        checkOut: '2025-01-21',
        status: 'completed',
        amount: 40000,
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400'
      },
    ];

    setBookings(mockBookings);
    setStats({
      totalBookings: mockBookings.length,
      upcomingEvents: mockBookings.filter(b => b.status === 'upcoming').length,
      completedEvents: mockBookings.filter(b => b.status === 'completed').length,
      totalSpent: mockBookings.reduce((sum, b) => sum + b.amount, 0),
    });
  }, []);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="mt-4 text-gray-600 font-semibold">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary via-purple-600 to-pink-500 rounded-2xl p-8 text-white mb-8 shadow-xl animate-fadeIn">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">Welcome back, {user.name}! 👋</h1>
              <p className="text-purple-100 text-lg">Your personalized guest dashboard</p>
            </div>
            <button
              onClick={logout}
              className="bg-white text-primary px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 hover:shadow-lg transition-all transform hover:scale-105"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:scale-105 transition-transform duration-300 animate-fadeIn" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-semibold">Total Bookings</p>
              <h3 className="text-4xl font-bold mt-2">{stats.totalBookings}</h3>
            </div>
            <FaCalendar className="text-5xl text-blue-200 opacity-80" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white hover:scale-105 transition-transform duration-300 animate-fadeIn" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-semibold">Upcoming Events</p>
              <h3 className="text-4xl font-bold mt-2">{stats.upcomingEvents}</h3>
            </div>
            <FaClock className="text-5xl text-green-200 opacity-80" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white hover:scale-105 transition-transform duration-300 animate-fadeIn" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-semibold">Completed</p>
              <h3 className="text-4xl font-bold mt-2">{stats.completedEvents}</h3>
            </div>
            <FaHome className="text-5xl text-purple-200 opacity-80" />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-orange-500 to-orange-600 text-white hover:scale-105 transition-transform duration-300 animate-fadeIn" style={{ animationDelay: '400ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm font-semibold">Total Spent</p>
              <h3 className="text-4xl font-bold mt-2">₹{(stats.totalSpent / 1000).toFixed(0)}k</h3>
            </div>
            <FaRupeeSign className="text-5xl text-orange-200 opacity-80" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <button
          onClick={() => router.push('/search')}
          className="card hover:shadow-2xl transition-all duration-300 text-left p-6 border-2 border-transparent hover:border-primary group"
        >
          <div className="flex items-center gap-4">
            <div className="bg-primary text-white p-4 rounded-full group-hover:scale-110 transition-transform">
              <FaHome className="text-2xl" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900">Browse Venues</h3>
              <p className="text-gray-600 text-sm">Find perfect spaces</p>
            </div>
          </div>
        </button>

        <button
          onClick={() => router.push('/my-bookings')}
          className="card hover:shadow-2xl transition-all duration-300 text-left p-6 border-2 border-transparent hover:border-secondary group"
        >
          <div className="flex items-center gap-4">
            <div className="bg-secondary text-white p-4 rounded-full group-hover:scale-110 transition-transform">
              <FaCalendar className="text-2xl" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900">My Bookings</h3>
              <p className="text-gray-600 text-sm">View all bookings</p>
            </div>
          </div>
        </button>

        <button
          className="card hover:shadow-2xl transition-all duration-300 text-left p-6 border-2 border-transparent hover:border-accent group"
        >
          <div className="flex items-center gap-4">
            <div className="bg-accent text-white p-4 rounded-full group-hover:scale-110 transition-transform">
              <FaHeart className="text-2xl" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900">Favorites</h3>
              <p className="text-gray-600 text-sm">Saved properties</p>
            </div>
          </div>
        </button>
      </div>

      {/* Recent Bookings */}
      <div className="card bg-white/80 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Recent Bookings</h2>
          <button
            onClick={() => router.push('/my-bookings')}
            className="text-primary hover:text-purple-600 font-semibold"
          >
            View All
          </button>
        </div>

        {bookings.length === 0 ? (
          <div className="text-center py-12">
            <FaCalendar className="text-6xl text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">No bookings yet</p>
            <button
              onClick={() => router.push('/search')}
              className="btn-primary"
            >
              Browse Venues
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all"
              >
                <Image
                  src={booking.image}
                  alt={booking.propertyName}
                  width={96}
                  height={96}
                  className="rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{booking.propertyName}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
                    <span className="flex items-center gap-1">
                      <FaMapMarkerAlt /> {booking.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <FaCalendar /> {booking.checkIn} to {booking.checkOut}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">₹{booking.amount.toLocaleString()}</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                      booking.status === 'upcoming'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {booking.status === 'upcoming' ? 'Upcoming' : 'Completed'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
