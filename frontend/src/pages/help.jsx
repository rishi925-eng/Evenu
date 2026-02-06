import { useState } from 'react';
import { FaSearch, FaQuestionCircle, FaBook, FaVideo, FaEnvelope, FaPhone } from 'react-icons/fa';

export default function Help() {
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    {
      icon: '🏠',
      title: 'Getting Started',
      articles: 12,
      topics: ['Creating Account', 'First Booking', 'Platform Navigation', 'Profile Setup'],
    },
    {
      icon: '📅',
      title: 'Bookings & Reservations',
      articles: 18,
      topics: ['Making Booking', 'Cancellations', 'Modifications', 'Instant Booking'],
    },
    {
      icon: '💳',
      title: 'Payments & Pricing',
      articles: 15,
      topics: ['Payment Methods', 'Refunds', 'Dynamic Pricing', 'Gift Cards'],
    },
    {
      icon: '👤',
      title: 'Account Management',
      articles: 10,
      topics: ['Profile Settings', 'Verification', 'Privacy', 'Notifications'],
    },
    {
      icon: '🏢',
      title: 'For Hosts',
      articles: 25,
      topics: ['Listing Creation', 'Calendar Management', 'Earnings', 'Host Dashboard'],
    },
    {
      icon: '🤖',
      title: 'AI Features',
      articles: 14,
      topics: ['Space Matching', 'Event Visualization', 'Risk Detection', 'Smart Reviews'],
    },
  ];

  const popularArticles = [
    'How do I book an event space?',
    'What is the cancellation policy?',
    'How does dynamic pricing work?',
    'How to become a verified host?',
    'Understanding risk protection',
    'How to use AI space matching?',
    'Payment methods and security',
    'How to contact customer support?',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <FaQuestionCircle className="text-5xl mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Help Center</h1>
            <p className="text-xl text-white/90 mb-8">How can we help you today?</p>
            {/* Search */}
            <div className="max-w-2xl mx-auto bg-white rounded-lg p-2 flex gap-2">
              <input
                type="text"
                placeholder="Search for help articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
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
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Browse by Category</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {categories.map((category, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100 cursor-pointer group">
                <div className="text-5xl mb-4">{category.icon}</div>
                <h3 className="font-bold text-gray-900 text-xl mb-2">{category.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{category.articles} articles</p>
                <ul className="space-y-2">
                  {category.topics.map((topic, idx) => (
                    <li key={idx} className="text-gray-600 text-sm hover:text-primary-600 transition-colors">
                      • {topic}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Articles */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Popular Articles</h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-4">
            {popularArticles.map((article, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition-shadow border border-gray-100 cursor-pointer flex items-center gap-3 group">
                <FaBook className="text-primary-600 text-xl flex-shrink-0" />
                <span className="text-gray-700 group-hover:text-primary-600 transition-colors">{article}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Still Need Help?</h2>
            <p className="text-gray-600 mb-12">Our support team is here to help you 24/7</p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <FaEnvelope className="text-4xl text-primary-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">Email Support</h3>
                <p className="text-gray-600 text-sm mb-4">Get help via email</p>
                <a href="mailto:support@evenuo.com" className="text-primary-600 font-semibold hover:text-primary-700">
                  support@evenuo.com
                </a>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <FaPhone className="text-4xl text-primary-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">Phone Support</h3>
                <p className="text-gray-600 text-sm mb-4">Call us anytime</p>
                <a href="tel:+918001234567" className="text-primary-600 font-semibold hover:text-primary-700">
                  +91 (800) 123-4567
                </a>
              </div>
              <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <FaVideo className="text-4xl text-primary-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900 mb-2">Video Tutorials</h3>
                <p className="text-gray-600 text-sm mb-4">Watch how-to videos</p>
                <a href="#" className="text-primary-600 font-semibold hover:text-primary-700">
                  View Tutorials
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Didn't Find What You're Looking For?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Contact our support team and we'll get back to you within 24 hours.
          </p>
          <a href="/contact" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Contact Support
          </a>
        </div>
      </section>
    </div>
  );
}
