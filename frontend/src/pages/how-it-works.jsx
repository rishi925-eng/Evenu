import { FaSearch, FaRobot, FaCalendarAlt, FaCheckCircle, FaHome, FaDollarSign, FaChartLine, FaShieldAlt } from 'react-icons/fa';

export default function HowItWorks() {
  const guestSteps = [
    {
      icon: FaSearch,
      title: 'Search & Discover',
      description: 'Enter your event details, location, and preferences. Our AI analyzes your requirements.',
    },
    {
      icon: FaRobot,
      title: 'AI Recommendations',
      description: 'Get personalized space suggestions powered by machine learning algorithms.',
    },
    {
      icon: FaCalendarAlt,
      title: 'Visualize & Book',
      description: 'See AI-generated previews of your event, check availability, and book instantly.',
    },
    {
      icon: FaCheckCircle,
      title: 'Enjoy Your Event',
      description: 'Complete secure payment, get instant confirmation, and enjoy your perfect space.',
    },
  ];

  const hostSteps = [
    {
      icon: FaHome,
      title: 'List Your Space',
      description: 'Create a detailed listing with photos, amenities, and availability.',
    },
    {
      icon: FaDollarSign,
      title: 'Dynamic Pricing',
      description: 'Our AI sets optimal prices based on demand, seasonality, and market trends.',
    },
    {
      icon: FaShieldAlt,
      title: 'Risk Protection',
      description: 'ML-powered risk detection screens bookings and protects your property.',
    },
    {
      icon: FaChartLine,
      title: 'Earn & Grow',
      description: 'Accept bookings, track earnings, and grow your event space business.',
    },
  ];

  const features = [
    {
      title: 'AI Space Matching',
      description: 'Natural language processing understands your requirements and matches you with perfect venues.',
      icon: '🤖',
    },
    {
      title: 'Event Visualization',
      description: 'DALL-E 3 powered previews show how your event will look in the space.',
      icon: '🎨',
    },
    {
      title: 'Dynamic Pricing',
      description: 'Real-time price optimization based on 20+ factors including demand and seasonality.',
      icon: '💰',
    },
    {
      title: 'Risk Detection',
      description: 'Machine learning algorithms analyze bookings to prevent fraud and property damage.',
      icon: '🛡️',
    },
    {
      title: 'Smart Reviews',
      description: 'Sentiment analysis provides insights into guest experiences and host quality.',
      icon: '⭐',
    },
    {
      title: 'Instant Booking',
      description: 'Real-time availability checking and instant confirmation for seamless booking.',
      icon: '⚡',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">How Evenuo Works</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Discover how our AI-powered platform makes event space booking simple, smart, and seamless.
            </p>
          </div>
        </div>
      </section>

      {/* For Guests Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">For Guests</h2>
            <p className="text-xl text-gray-600">Book your perfect event space in 4 simple steps</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {guestSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-6">
                    <step.icon className="text-2xl" />
                  </div>
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For Hosts Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">For Hosts</h2>
            <p className="text-xl text-gray-600">Start earning from your space in 4 easy steps</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {hostSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 text-purple-600 rounded-full mb-6">
                    <step.icon className="text-2xl" />
                  </div>
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-purple-600 text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">AI-Powered Features</h2>
            <p className="text-xl text-gray-600">Technology that makes booking smarter</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">See It In Action</h2>
            <div className="aspect-video bg-gradient-to-br from-primary-400 to-purple-500 rounded-xl shadow-2xl flex items-center justify-center text-white">
              <div className="text-center">
                <div className="text-6xl mb-4">▶️</div>
                <p className="text-xl font-semibold">Watch Demo Video</p>
                <p className="text-white/80 mt-2">Coming Soon</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of hosts and guests who trust Evenuo for their event space needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/search" className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Find a Space
            </a>
            <a href="/become-host" className="bg-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
              List Your Space
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
