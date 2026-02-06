import { useState } from 'react';
import { FaCalendarAlt, FaUsers, FaMusic, FaBirthdayCake, FaBriefcase, FaHeart, FaMapMarkerAlt, FaSearch } from 'react-icons/fa';

export default function Events() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Events', icon: FaCalendarAlt, count: 125 },
    { id: 'wedding', name: 'Weddings', icon: FaHeart, count: 45 },
    { id: 'birthday', name: 'Birthdays', icon: FaBirthdayCake, count: 35 },
    { id: 'corporate', name: 'Corporate', icon: FaBriefcase, count: 25 },
    { id: 'party', name: 'Parties', icon: FaMusic, count: 20 },
  ];

  const events = [
    {
      title: 'Elegant Wedding Reception Venue',
      category: 'wedding',
      location: 'South Mumbai',
      capacity: '200-300 guests',
      price: '₹50,000/day',
      image: '💒',
      features: ['Catering', 'Decoration', 'Parking'],
    },
    {
      title: 'Modern Birthday Party Space',
      category: 'birthday',
      location: 'Andheri West',
      capacity: '50-100 guests',
      price: '₹15,000/day',
      image: '🎉',
      features: ['Music System', 'AC', 'Games Area'],
    },
    {
      title: 'Corporate Conference Hall',
      category: 'corporate',
      location: 'BKC',
      capacity: '100-150 guests',
      price: '₹25,000/day',
      image: '🏢',
      features: ['Projector', 'WiFi', 'Catering'],
    },
    {
      title: 'Rooftop Party Venue',
      category: 'party',
      location: 'Bandra',
      capacity: '75-150 guests',
      price: '₹20,000/day',
      image: '🎊',
      features: ['Bar', 'DJ Setup', 'City View'],
    },
    {
      title: 'Luxury Wedding Banquet',
      category: 'wedding',
      location: 'Juhu',
      capacity: '300-500 guests',
      price: '₹80,000/day',
      image: '💍',
      features: ['Valet', 'Premium Catering', 'Stage'],
    },
    {
      title: 'Private Birthday Celebration Hall',
      category: 'birthday',
      location: 'Powai',
      capacity: '30-50 guests',
      price: '₹8,000/day',
      image: '🎂',
      features: ['Kitchen', 'Decor', 'Sound System'],
    },
    {
      title: 'Executive Meeting Room',
      category: 'corporate',
      location: 'Lower Parel',
      capacity: '20-40 guests',
      price: '₹10,000/day',
      image: '💼',
      features: ['Video Conferencing', 'Whiteboard', 'Refreshments'],
    },
    {
      title: 'Garden Party Venue',
      category: 'party',
      location: 'Goregaon',
      capacity: '100-200 guests',
      price: '₹18,000/day',
      image: '🌳',
      features: ['Open Air', 'Lighting', 'Seating'],
    },
  ];

  const filteredEvents = selectedCategory === 'all' 
    ? events 
    : events.filter(event => event.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Browse Events</h1>
            <p className="text-xl text-white/90 leading-relaxed mb-8">
              Discover perfect event spaces for weddings, birthdays, corporate events, and more.
            </p>
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto bg-white rounded-lg p-2 flex gap-2">
              <input
                type="text"
                placeholder="Search by event type, location..."
                className="flex-1 px-4 py-3 text-gray-900 outline-none"
              />
              <button className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center gap-2">
                <FaSearch /> Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-3 px-6 py-3 rounded-lg font-semibold transition-all ${
                  selectedCategory === category.id
                    ? 'bg-primary-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 shadow-md hover:shadow-lg'
                }`}
              >
                <category.icon className="text-xl" />
                <span>{category.name}</span>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  selectedCategory === category.id ? 'bg-white text-primary-600' : 'bg-gray-100 text-gray-600'
                }`}>
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-gray-900">
                {selectedCategory === 'all' ? 'All Events' : categories.find(c => c.id === selectedCategory)?.name}
              </h2>
              <p className="text-gray-600">{filteredEvents.length} venues found</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event, index) => (
                <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all border border-gray-100 overflow-hidden group">
                  <div className="bg-gradient-to-br from-primary-400 to-purple-500 h-48 flex items-center justify-center text-8xl group-hover:scale-110 transition-transform">
                    {event.image}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h3>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <FaMapMarkerAlt className="text-primary-600" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <FaUsers className="text-primary-600" />
                        <span>{event.capacity}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {event.features.map((feature, idx) => (
                        <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                          {feature}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <div>
                        <div className="text-2xl font-bold text-primary-600">{event.price}</div>
                      </div>
                      <a href="/search" className="bg-primary-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                        View Details
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Can't Find What You're Looking For?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Use our AI-powered search to find the perfect venue for your event.
          </p>
          <a href="/search" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Start Smart Search
          </a>
        </div>
      </section>
    </div>
  );
}
