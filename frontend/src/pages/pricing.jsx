import { useState } from 'react';
import { FaCalculator, FaCalendarAlt, FaClock, FaUsers, FaDollarSign, FaChartLine, FaCheckCircle, FaStar, FaBolt, FaShieldAlt } from 'react-icons/fa';

export default function Pricing() {
  const [eventType, setEventType] = useState('wedding');
  const [capacity, setCapacity] = useState(100);
  const [duration, setDuration] = useState(6);
  const [isWeekend, setIsWeekend] = useState(false);
  const [season, setSeason] = useState('peak');
  const [amenities, setAmenities] = useState({
    catering: false,
    decoration: false,
    parking: false,
    ac: false,
    sound: false,
  });

  // Base pricing calculations
  const basePrice = 5000;
  const eventMultipliers = {
    wedding: 2.0,
    birthday: 1.2,
    corporate: 1.5,
    party: 1.3,
    conference: 1.4,
  };

  const calculatePrice = () => {
    let total = basePrice * eventMultipliers[eventType];
    
    // Capacity multiplier
    if (capacity > 200) total *= 1.5;
    else if (capacity > 100) total *= 1.3;
    
    // Duration multiplier
    total *= duration;
    
    // Weekend premium
    if (isWeekend) total *= 1.3;
    
    // Season multiplier
    if (season === 'peak') total *= 1.4;
    else if (season === 'off') total *= 0.8;
    
    // Amenities
    Object.keys(amenities).forEach(key => {
      if (amenities[key]) total += 2000;
    });
    
    return Math.round(total);
  };

  const pricing = calculatePrice();
  const perHour = Math.round(pricing / duration);
  const perGuest = Math.round(pricing / capacity);

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cyan-600 via-purple-600 to-pink-600 text-white py-24 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl mb-6 shadow-2xl animate-scale-in">
              <FaCalculator className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">Pricing Calculator</h1>
            <p className="text-xl md:text-2xl text-white/95 leading-relaxed">
              Calculate your estimated earnings and set competitive prices for your event space with our <span className="font-bold">AI-powered</span> pricing tool.
            </p>
          </div>
        </div>

        {/* Decorative Bottom Wave */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg className="relative block w-full h-20" preserveAspectRatio="none" viewBox="0 0 1200 120">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#ffffff"></path>
          </svg>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12">
            {/* Left: Input Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Event Details</h2>
              
              {/* Event Type */}
              <div className="mb-6">
                <label className="text-gray-700 font-semibold mb-3 flex items-center gap-2">
                  <FaUsers className="text-primary-600" /> Event Type
                </label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-600 focus:ring-2 focus:ring-primary-200 outline-none"
                >
                  <option value="wedding">Wedding (2.0x multiplier)</option>
                  <option value="corporate">Corporate Event (1.5x)</option>
                  <option value="party">Party (1.3x)</option>
                  <option value="conference">Conference (1.4x)</option>
                  <option value="birthday">Birthday (1.2x)</option>
                </select>
              </div>

              {/* Capacity */}
              <div className="mb-6">
                <label className="text-gray-700 font-semibold mb-3 flex items-center gap-2 justify-between">
                  <span className="flex items-center gap-2"><FaUsers className="text-primary-600" /> Guest Capacity</span>
                  <span className="text-primary-600">{capacity} guests</span>
                </label>
                <input
                  type="range"
                  min="20"
                  max="500"
                  step="10"
                  value={capacity}
                  onChange={(e) => setCapacity(parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-gray-500 mt-1">
                  <span>20</span>
                  <span>500</span>
                </div>
              </div>

              {/* Duration */}
              <div className="mb-6">
                <label className="text-gray-700 font-semibold mb-3 flex items-center gap-2 justify-between">
                  <span className="flex items-center gap-2"><FaClock className="text-primary-600" /> Duration</span>
                  <span className="text-primary-600">{duration} hours</span>
                </label>
                <input
                  type="range"
                  min="2"
                  max="24"
                  step="1"
                  value={duration}
                  onChange={(e) => setDuration(parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-gray-500 mt-1">
                  <span>2h</span>
                  <span>24h</span>
                </div>
              </div>

              {/* Weekend/Weekday */}
              <div className="mb-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isWeekend}
                    onChange={(e) => setIsWeekend(e.target.checked)}
                    className="w-5 h-5 text-primary-600"
                  />
                  <span className="text-gray-700 font-semibold flex items-center gap-2">
                    <FaCalendarAlt className="text-primary-600" /> Weekend Event (+30%)
                  </span>
                </label>
              </div>

              {/* Season */}
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-3">Season</label>
                <div className="grid grid-cols-3 gap-4">
                  <button
                    onClick={() => setSeason('off')}
                    className={`px-4 py-3 rounded-lg font-semibold transition-all ${
                      season === 'off'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Off Season (-20%)
                  </button>
                  <button
                    onClick={() => setSeason('regular')}
                    className={`px-4 py-3 rounded-lg font-semibold transition-all ${
                      season === 'regular'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Regular
                  </button>
                  <button
                    onClick={() => setSeason('peak')}
                    className={`px-4 py-3 rounded-lg font-semibold transition-all ${
                      season === 'peak'
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Peak (+40%)
                  </button>
                </div>
              </div>

              {/* Amenities */}
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-3">Amenities (₹2,000 each)</label>
                <div className="space-y-2">
                  {Object.keys(amenities).map((amenity) => (
                    <label key={amenity} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={amenities[amenity]}
                        onChange={(e) => setAmenities({ ...amenities, [amenity]: e.target.checked })}
                        className="w-5 h-5 text-primary-600"
                      />
                      <span className="text-gray-700 capitalize">{amenity}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Price Display */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Estimated Pricing</h2>
              
              {/* Main Price Card */}
              <div className="bg-gradient-to-br from-primary-600 to-purple-600 rounded-2xl p-8 text-white shadow-2xl mb-8">
                <div className="text-center">
                  <div className="text-lg mb-2 opacity-90">Total Estimated Price</div>
                  <div className="text-6xl font-bold mb-4">₹{pricing.toLocaleString()}</div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="bg-white/20 rounded-lg p-3">
                      <div className="opacity-75 mb-1">Per Hour</div>
                      <div className="text-2xl font-bold">₹{perHour.toLocaleString()}</div>
                    </div>
                    <div className="bg-white/20 rounded-lg p-3">
                      <div className="opacity-75 mb-1">Per Guest</div>
                      <div className="text-2xl font-bold">₹{perGuest.toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 mb-8">
                <h3 className="font-bold text-gray-900 mb-4 text-xl">Price Breakdown</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                    <span className="text-gray-600">Base Price</span>
                    <span className="font-semibold">₹{basePrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                    <span className="text-gray-600">Event Type ({eventType})</span>
                    <span className="font-semibold text-primary-600">×{eventMultipliers[eventType]}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                    <span className="text-gray-600">Duration ({duration}h)</span>
                    <span className="font-semibold text-primary-600">×{duration}</span>
                  </div>
                  {capacity > 100 && (
                    <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                      <span className="text-gray-600">Capacity Premium</span>
                      <span className="font-semibold text-primary-600">+{capacity > 200 ? '50%' : '30%'}</span>
                    </div>
                  )}
                  {isWeekend && (
                    <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                      <span className="text-gray-600">Weekend Premium</span>
                      <span className="font-semibold text-primary-600">+30%</span>
                    </div>
                  )}
                  {season !== 'regular' && (
                    <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                      <span className="text-gray-600">Season Adjustment</span>
                      <span className={`font-semibold ${season === 'peak' ? 'text-red-600' : 'text-green-600'}`}>
                        {season === 'peak' ? '+40%' : '-20%'}
                      </span>
                    </div>
                  )}
                  {Object.values(amenities).some(v => v) && (
                    <div className="flex justify-between items-center pb-2 border-b border-gray-200">
                      <span className="text-gray-600">Amenities ({Object.values(amenities).filter(v => v).length})</span>
                      <span className="font-semibold text-primary-600">
                        +₹{(Object.values(amenities).filter(v => v).length * 2000).toLocaleString()}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Recommendation Card */}
              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6">
                <div className="flex items-start gap-3">
                  <FaChartLine className="text-green-600 text-2xl flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-green-900 mb-2">Pricing Recommendation</h4>
                    <p className="text-green-700 text-sm">
                      Based on market analysis, this price is competitive for your area. 
                      Consider offering 10% discount for early bookings to increase occupancy.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Pricing Tips for Hosts</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl mb-4">💡</div>
                <h3 className="font-bold text-gray-900 mb-2">Dynamic Pricing</h3>
                <p className="text-gray-600 text-sm">Adjust prices based on demand, season, and booking lead time.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="font-bold text-gray-900 mb-2">Competitive Analysis</h3>
                <p className="text-gray-600 text-sm">Research similar venues in your area to price competitively.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="text-4xl mb-4">📈</div>
                <h3 className="font-bold text-gray-900 mb-2">Value Add-Ons</h3>
                <p className="text-gray-600 text-sm">Offer packages with amenities to increase revenue per booking.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to List Your Space?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Create your listing now and start earning from your event space.
          </p>
          <a href="/become-host" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            List Your Space
          </a>
        </div>
      </section>
    </div>
  );
}
