import { useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { FaHome, FaUsers, FaDollarSign, FaChartLine, FaShieldAlt, FaCheckCircle, FaRocket, FaBolt, FaAward, FaHandshake, FaHeart, FaStar } from 'react-icons/fa';

export default function BecomeHost() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    propertyType: '',
    city: '',
    message: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for your interest! Our team will contact you within 24 hours.');
    router.push('/');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const benefits = [
    {
      icon: FaDollarSign,
      title: 'Earn Extra Income',
      description: 'Average hosts earn ₹50,000+ per month by listing their spaces',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: FaShieldAlt,
      title: 'Protected by AI',
      description: 'Our ML-powered risk detection ensures safe and secure bookings',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: FaUsers,
      title: 'Large Community',
      description: 'Connect with thousands of event organizers looking for venues',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: FaChartLine,
      title: 'Dynamic Pricing',
      description: 'AI-powered pricing helps you maximize revenue automatically',
      color: 'from-orange-500 to-amber-500'
    },
    {
      icon: FaHome,
      title: 'Full Control',
      description: 'Set your own availability, rules, and pricing preferences',
      color: 'from-cyan-500 to-blue-500'
    },
    {
      icon: FaCheckCircle,
      title: 'Easy Management',
      description: 'Simple dashboard to manage bookings, payments, and reviews',
      color: 'from-pink-500 to-rose-500'
    }
  ];

  const steps = [
    { step: 1, title: 'Sign Up', description: 'Create your host account in minutes', icon: FaRocket },
    { step: 2, title: 'List Your Space', description: 'Add photos, details, and amenities', icon: FaHome },
    { step: 3, title: 'Get Verified', description: 'Quick verification process for security', icon: FaShieldAlt },
    { step: 4, title: 'Start Earning', description: 'Receive bookings and get paid securely', icon: FaDollarSign }
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-cyan-600 via-purple-600 to-pink-600 text-white py-28 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-slide-down">
                <FaRocket />
                <span>Start Your Journey</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-scale-in">Become a Host</h1>
              <p className="text-xl md:text-2xl mb-10 text-white/95 leading-relaxed">
                Turn your unused space into a profitable venue. Join our community of <span className="font-bold">successful hosts</span>.
              </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {[
                { value: '₹50k+', label: 'Avg. Monthly Income', icon: FaDollarSign, color: 'from-green-400 to-emerald-500' },
                { value: '10k+', label: 'Active Hosts', icon: FaUsers, color:  'from-blue-400 to-cyan-500' },
                { value: '4.8★', label: 'Host Rating', icon: FaStar, color: 'from-amber-400 to-orange-500' },
                { value: '24/7', label: 'Support', icon: FaHeart, color: 'from-pink-400 to-rose-500' }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all group">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} mb-3 group-hover:scale-110 transition-transform shadow-lg`}>
                    <stat.icon className="text-white text-xl" />
                  </div>
                  <div className="text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-white/80">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Wave Decoration */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg className="relative block w-full h-20" preserveAspectRatio="none" viewBox="0 0 1200 120">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#ffffff"></path>
          </svg>
        </div>
      </div>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-100 to-purple-100 px-4 py-2 rounded-full text-sm font-semibold text-cyan-700 mb-4">
              <FaAward className="text-purple-600" />
              <span>Benefits</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Become a <span className="bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">Host?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of successful hosts and unlock amazing benefits
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border-2 border-gray-100 hover:border-purple-200 relative overflow-hidden">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
                
                <div className={`relative inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${benefit.color} rounded-2xl mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                  <benefit.icon className="text-3xl text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 relative group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed relative">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-100 to-purple-100 px-4 py-2 rounded-full text-sm font-semibold text-cyan-700 mb-4">
              <FaBolt className="text-purple-600" />
              <span>Simple Process</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              How It <span className="bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">Works</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Start earning in four simple steps
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {steps.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="relative group">
                  {/* Connection Line */}
                  {item.step < steps.length && (
                    <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-cyan-300 to-purple-300 z-0"></div>
                  )}
                  
                  <div className="text-center relative z-10">
                    {/* Step Badge */}
                    <div className="absolute -top-3 -right-2 w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg z-20">
                      {item.step}
                    </div>
                    
                    <div className="w-24 h-24 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-3xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all relative">
                      <Icon className="text-white" />
                      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-3xl blur-xl opacity-0 group-hover:opacity-60 transition-opacity"></div>
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 px-4">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Button */}
          <div className="text-center mt-16">
            <Link href="/signup" className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-600 to-purple-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-1 transition-all group">
              <FaRocket />
              <span>Get Started Now</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-8">Get Started Today</h2>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Property Type *</label>
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="">Select property type</option>
                    <option value="villa">Villa / Farmhouse</option>
                    <option value="hall">Banquet Hall</option>
                    <option value="rooftop">Rooftop</option>
                    <option value="lawn">Lawn / Garden</option>
                    <option value="resort">Resort</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">City *</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Mumbai"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Tell us about your space</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Capacity, amenities, unique features..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-primary-dark transition"
                >
                  Submit Application
                </button>

                <p className="text-sm text-gray-600 text-center">
                  By submitting, you agree to our Terms of Service and Privacy Policy
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-bold text-lg mb-2">How much can I earn as a host?</h3>
              <p className="text-gray-600">
                Average hosts earn ₹50,000+ per month. Your earnings depend on your property type,
                location, amenities, and pricing strategy. Our AI-powered dynamic pricing helps
                maximize your revenue.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-bold text-lg mb-2">Is there any commission?</h3>
              <p className="text-gray-600">
                Yes, we charge a 15% service fee on each booking to cover platform maintenance,
                payment processing, insurance, and support services.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-bold text-lg mb-2">How does the risk detection work?</h3>
              <p className="text-gray-600">
                Our AI analyzes booking patterns, user history, and event details to flag potential
                risks. You have full control to accept or decline bookings based on these insights.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="font-bold text-lg mb-2">When do I receive payments?</h3>
              <p className="text-gray-600">
                Payments are processed within 24-48 hours after the event is completed. You can
                track all transactions in your host dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
