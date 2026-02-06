import { useState } from 'react';
import { FaHeart, FaMapMarkerAlt, FaUsers, FaStar, FaTrash, FaCalendarAlt } from 'react-icons/fa';

export default function Favorites() {
  const [favorites, setFavorites] = useState([
    {
      id: 1,
      name: 'Elegant Wedding Venue',
      location: 'South Mumbai',
      capacity: '200-300 guests',
      pricePerHr: 5000,
      rating: 4.8,
      reviews: 124,
      image: '💒',
      addedDate: '2026-01-25',
    },
    {
      id: 2,
      name: 'Modern Conference Hall',
      location: 'BKC',
      capacity: '100-150 guests',
      pricePerHr: 3000,
      rating: 4.9,
      reviews: 89,
      image: '🏢',
      addedDate: '2026-01-22',
    },
    {
      id: 3,
      name: 'Rooftop Party Space',
      location: 'Bandra',
      capacity: '75-150 guests',
      pricePerHr: 2500,
      rating: 4.7,
      reviews: 156,
      image: '🎊',
      addedDate: '2026-01-20',
    },
    {
      id: 4,
      name: 'Garden Event Space',
      location: 'Juhu',
      capacity: '150-250 guests',
      pricePerHr: 4000,
      rating: 4.9,
      reviews: 98,
      image: '🌳',
      addedDate: '2026-01-18',
    },
    {
      id: 5,
      name: 'Luxury Banquet Hall',
      location: 'Andheri',
      capacity: '300-500 guests',
      pricePerHr: 6000,
      rating: 4.8,
      reviews: 203,
      image: '💎',
      addedDate: '2026-01-15',
    },
  ]);

  const removeFavorite = (id) => {
    setFavorites(favorites.filter(fav => fav.id !== id));
  };

  const stats = [
    { label: 'Saved Spaces', value: favorites.length },
    { label: 'Total Capacity', value: '1,000+' },
    { label: 'Avg Rating', value: '4.8⭐' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
              <FaHeart className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">My Favorites</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              All your saved event spaces in one place. Book anytime!
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white shadow-md">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-primary-600 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Favorites List */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {favorites.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-8xl mb-6">💔</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">No Favorites Yet</h2>
                <p className="text-gray-600 mb-8">Start exploring and save your favorite event spaces!</p>
                <a href="/search" className="inline-block bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                  Browse Spaces
                </a>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-3xl font-bold text-gray-900">Saved Spaces ({favorites.length})</h2>
                  <button
                    onClick={() => setFavorites([])}
                    className="text-red-600 hover:text-red-700 font-semibold flex items-center gap-2"
                  >
                    <FaTrash /> Clear All
                  </button>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {favorites.map((favorite) => (
                    <div key={favorite.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-100 overflow-hidden group">
                      {/* Image Section */}
                      <div className="relative">
                        <div className="bg-gradient-to-br from-primary-400 to-purple-500 h-48 flex items-center justify-center text-8xl">
                          {favorite.image}
                        </div>
                        <button
                          onClick={() => removeFavorite(favorite.id)}
                          className="absolute top-4 right-4 w-12 h-12 bg-white/90 hover:bg-red-500 text-red-500 hover:text-white rounded-full flex items-center justify-center shadow-lg transition-colors group/btn"
                          title="Remove from favorites"
                        >
                          <FaHeart className="text-xl" />
                        </button>
                        <div className="absolute bottom-4 left-4 bg-white/90 px-3 py-1 rounded-full text-sm font-semibold text-gray-700">
                          Saved {new Date(favorite.addedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                        </div>
                      </div>

                      {/* Content Section */}
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-3">{favorite.name}</h3>
                        
                        <div className="space-y-2 mb-4">
                          <div className="flex items-center gap-2 text-gray-600">
                            <FaMapMarkerAlt className="text-primary-600" />
                            <span>{favorite.location}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <FaUsers className="text-primary-600" />
                            <span>{favorite.capacity}</span>
                          </div>
                          <div className="flex items-center gap-2 text-gray-600">
                            <FaStar className="text-yellow-500" />
                            <span className="font-semibold">{favorite.rating}</span>
                            <span className="text-gray-500">({favorite.reviews} reviews)</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                          <div>
                            <div className="text-sm text-gray-500">Starting from</div>
                            <div className="text-2xl font-bold text-primary-600">₹{favorite.pricePerHr.toLocaleString()}<span className="text-sm text-gray-500">/hr</span></div>
                          </div>
                          <a
                            href={`/listing/${favorite.id}`}
                            className="bg-primary-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center gap-2"
                          >
                            <FaCalendarAlt /> Book Now
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Pro Tips</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="text-4xl mb-4">💡</div>
                <h3 className="font-bold text-gray-900 mb-2">Save for Later</h3>
                <p className="text-gray-600 text-sm">Bookmark spaces you like and compare them before booking.</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="text-4xl mb-4">🔔</div>
                <h3 className="font-bold text-gray-900 mb-2">Price Alerts</h3>
                <p className="text-gray-600 text-sm">Get notified when prices drop on your favorite spaces.</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-xl">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="font-bold text-gray-900 mb-2">Quick Book</h3>
                <p className="text-gray-600 text-sm">Instant booking available on most favorited spaces.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Discover More Amazing Spaces</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Explore our curated collection of event spaces perfect for any occasion.
          </p>
          <a href="/search" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Explore More Spaces
          </a>
        </div>
      </section>
    </div>
  );
}
