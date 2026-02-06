import Link from 'next/link';
import { useState, useEffect } from 'react';
import { 
  FaSearch, 
  FaRobot, 
  FaShieldAlt, 
  FaChartLine, 
  FaMagic, 
  FaCheckCircle, 
  FaStar,
  FaUsers,
  FaHome,
  FaCalendarAlt,
  FaArrowRight,
  FaQuoteLeft,
  FaBolt,
  FaHeart,
  FaGlobe,
  FaClock,
  FaDollarSign,
  FaLock,
  FaTrophy,
  FaRocket,
  FaFireAlt,
  FaCheck,
  FaPlay,
  FaAward,
  FaHandshake,
  FaLightbulb
} from 'react-icons/fa';

export default function Home() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [animatedStats, setAnimatedStats] = useState({
    venues: 0,
    events: 0,
    users: 0,
    rating: 0
  });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animated statistics counter
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setAnimatedStats({
        venues: Math.floor(10000 * progress),
        events: Math.floor(50000 * progress),
        users: Math.floor(25000 * progress),  
        rating: (4.9 * progress).toFixed(1)
      });

      if (currentStep >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, []);

  // Auto-rotate features
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 6);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { number: '10,000+', label: 'Venues Listed', icon: FaHome, color: 'from-blue-500 to-blue-600', bgColor: 'bg-blue-500/10' },
    { number: '50,000+', label: 'Events Hosted', icon: FaCalendarAlt, color: 'from-purple-500 to-purple-600', bgColor: 'bg-purple-500/10' },
    { number: '25,000+', label: 'Happy Users', icon: FaUsers, color: 'from-pink-500 to-pink-600', bgColor: 'bg-pink-500/10' },
    { number: '4.9/5', label: 'Average Rating', icon: FaStar, color: 'from-amber-500 to-amber-600', bgColor: 'bg-amber-500/10' },
  ];

  const features = [
    {
      icon: FaRobot,
      title: 'AI Space Matching',
      description: 'Smart NLP-based recommendations that understand your event needs, not just filter by keywords',
      color: 'text-blue-600',
      bgColor: 'bg-gradient-to-br from-blue-50 to-blue-100',
      iconBg: 'bg-gradient-to-br from-blue-500 to-blue-600',
    },
    {
      icon: FaMagic,
      title: 'Event Visualization',
      description: 'See how your event will look with AI-generated previews using DALL-E 3 before you book',
      color: 'text-purple-600',
      bgColor: 'bg-gradient-to-br from-purple-50 to-purple-100',
      iconBg: 'bg-gradient-to-br from-purple-500 to-purple-600',
    },
    {
      icon: FaChartLine,
      title: 'Dynamic Pricing',
      description: 'Fair, transparent pricing that adapts to demand, location, and event type in real-time',
      color: 'text-green-600',
      bgColor: 'bg-gradient-to-br from-green-50 to-green-100',
      iconBg: 'bg-gradient-to-br from-green-500 to-green-600',
    },
    {
      icon: FaShieldAlt,
      title: 'Risk Protection',
      description: 'ML-powered risk detection protects both hosts and guests from potential issues',
      color: 'text-red-600',
      bgColor: 'bg-gradient-to-br from-red-50 to-red-100',
      iconBg: 'bg-gradient-to-br from-red-500 to-red-600',
    },
    {
      icon: FaBolt,
      title: 'Instant Booking',
      description: 'Book instantly with real-time availability and automatic confirmation',
      color: 'text-yellow-600',
      bgColor: 'bg-gradient-to-br from-yellow-50 to-yellow-100',
      iconBg: 'bg-gradient-to-br from-yellow-500 to-yellow-600',
    },
    {
      icon: FaHeart,
      title: 'Smart Reviews',
      description: 'AI-powered sentiment analysis helps you make informed decisions',
      color: 'text-pink-600',
      bgColor: 'bg-gradient-to-br from-pink-50 to-pink-100',
      iconBg: 'bg-gradient-to-br from-pink-500 to-pink-600',
    },
  ];

  const howItWorks = [
    { 
      step: 1, 
      title: 'Tell Us Your Needs', 
      description: 'Share event type, date, location, and guest count',
      icon: FaSearch,
      color: 'from-blue-500 to-blue-600'
    },
    { 
      step: 2, 
      title: 'Get AI Matches', 
      description: 'Our AI analyzes and recommends perfect spaces',
      icon: FaRobot,
      color: 'from-purple-500 to-purple-600'
    },
    { 
      step: 3, 
      title: 'Visualize Your Event', 
      description: 'See AI-generated preview of your setup',
      icon: FaMagic,
      color: 'from-pink-500 to-pink-600'
    },
    { 
      step: 4, 
      title: 'Book & Enjoy', 
      description: 'Secure payment and hassle-free hosting',
      icon: FaCheckCircle,
      color: 'from-green-500 to-green-600'
    },
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Event Planner',
      image: '👩‍💼',
      quote: 'Evenuo saved me hours of searching! The AI recommendations were spot-on for my client\'s wedding.',
      rating: 5,
      company: 'Elite Events Co.'
    },
    {
      name: 'Rajesh Kumar',
      role: 'Property Owner',
      image: '👨‍💻',
      quote: 'As a host, I love the risk detection feature. It gives me peace of mind with every booking.',
      rating: 5,
      company: 'Kumar Properties'
    },
    {
      name: 'Anita Desai',
      role: 'Corporate Event Manager',
      image: '👩‍💼',
      quote: 'The event visualization feature is incredible! Helped convince our team before committing.',
      rating: 5,
      company: 'Tech Corp India'
    },
    {
      name: 'Vikram Singh',
      role: 'Wedding Planner',
      image: '🤵',
      quote: 'Best platform I\'ve used! The AI understands exactly what my clients need. Game changer!',
      rating: 5,
      company: 'Royal Weddings'
    },
    {
      name: 'Meera Patel',
      role: 'Startup Founder',
      image: '👩‍💻',
      quote: 'Found our perfect event space in minutes. The dynamic pricing is fair and transparent.',
      rating: 5,
      company: 'InnoTech Startups'
    },
    {
      name: 'Arjun Reddy',
      role: 'Venue Owner',
      image: '👨‍💼',
      quote: 'Increased my bookings by 200%! The platform handles everything automatically.',
      rating: 5,
      company: 'Reddy Venues'
    },
  ];

  const benefits = [
    { icon: FaClock, title: 'Save Time', desc: '10x faster than traditional search' },
    { icon: FaDollarSign, title: 'Best Prices', desc: 'AI-optimized dynamic pricing' },
    { icon: FaLock, title: 'Secure', desc: 'End-to-end encryption & protection' },
    { icon: FaGlobe, title: 'Global', desc: 'Venues in 100+ cities' },
  ];

  const pricingTiers = [
    {
      name: 'Explorer',
      price: 'Free',
      description: 'Perfect for occasional event organizers',
      features: ['Browse all venues', 'AI recommendations', 'Basic support', 'Standard booking'],
      icon: FaSearch,
      color: 'from-gray-500 to-gray-600',
      popular: false,
    },
    {
      name: 'Professional',
      price: '₹999/mo',
      description: 'For frequent event planners',
      features: ['Everything in Explorer', 'Priority booking', 'Event visualization', 'Advanced analytics', '24/7 support', 'No booking fees'],
      icon: FaStar,
      color: 'from-primary-500 to-purple-600',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large organizations',
      features: ['Everything in Professional', 'Dedicated account manager', 'Custom integrations', 'Bulk discounts', 'API access', 'White-label options'],
      icon: FaTrophy,
      color: 'from-amber-500 to-orange-600',
      popular: false,
    },
  ];

  return (
    <div className="bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cyan-50 via-white to-purple-50 pt-24 pb-32 overflow-hidden">
        {/* Animated Decorative Elements */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-40 left-1/4 w-32 h-32 bg-pink-400/10 rounded-full blur-2xl animate-float"></div>
        <div className="absolute bottom-40 right-1/4 w-40 h-40 bg-blue-400/10 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              {/* Left Content */}
              <div className="animate-fade-in">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-slide-down">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                  <FaFireAlt className="text-white" />
                  Trusted by 50,000+ Users Worldwide
                </div>
                
                <h1 className="text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                  <span className="text-gray-900">Discover</span>
                  <br />
                  <span className="bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                    Amazing Spaces
                  </span>
                  <br />
                  <span className="text-gray-900 text-5xl">With AI Power</span>
                </h1>
                
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Book unique venues for <span className="font-semibold text-cyan-600">weddings</span>, <span className="font-semibold text-purple-600">parties</span>, <span className="font-semibold text-pink-600">corporate events</span>, and celebrations. 
                  Find your perfect space in <span className="font-bold text-gray-900">minutes, not days</span>.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 mb-12">
                  <Link 
                    href="/search" 
                    className="group bg-gradient-to-r from-cyan-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-1 transition-all inline-flex items-center justify-center gap-2"
                  >
                    <FaSearch />
                    <span>Explore Venues</span>
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                  <Link 
                    href="/become-host" 
                    className="group bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold border-2 border-gray-200 hover:border-cyan-600 hover:text-cyan-600 hover:shadow-xl transition-all inline-flex items-center justify-center gap-2"
                  >
                    <FaHome />
                    <span>List Your Space</span>
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
                
                {/* Trust Badges with Icons */}
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600">
                  <div className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <FaCheck className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-medium">Verified Venues</span>
                  </div>
                  <div className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <FaBolt className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-medium">Instant Booking</span>
                  </div>
                  <div className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <FaDollarSign className="w-4 h-4 text-white" />
                    </div>
                    <span className="font-medium">Best Price Guarantee</span>
                  </div>
                </div>
              </div>
              
              {/* Right Stats Grid with Hover Effects */}
              <div className="hidden lg:block">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100 group animate-slide-up">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                      <FaHome className="text-white text-2xl" />
                    </div>
                    <div className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-cyan-800 bg-clip-text text-transparent mb-2">
                      {animatedStats.venues >= 10000 ? '10K+' : `${animatedStats.venues}+`}
                    </div>
                    <div className="text-gray-600 font-medium">Venues Available</div>
                  </div>
                  
                  <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100 group mt-8 animate-slide-up" style={{animationDelay: '0.1s'}}>
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                      <FaUsers className="text-white text-2xl" />
                    </div>
                    <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent mb-2">
                      {animatedStats.events >= 50000 ? '50K+' : `${animatedStats.events}+`}
                    </div>
                    <div className="text-gray-600 font-medium">Happy Users</div>
                  </div>
                  
                  <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100 group animate-slide-up" style={{animationDelay: '0.2s'}}>
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-500 to-pink-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                      <FaStar className="text-white text-2xl" />
                    </div>
                    <div className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-pink-800 bg-clip-text text-transparent mb-2">
                      {animatedStats.rating > 0 ? `${animatedStats.rating}★` : '4.9★'}
                    </div>
                    <div className="text-gray-600 font-medium">User Rating</div>
                  </div>
                  
                  <div className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-2 border border-gray-100 group mt-8 animate-slide-up" style={{animationDelay: '0.3s'}}>
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-lg">
                      <FaCalendarAlt className="text-white text-2xl" />
                    </div>
                    <div className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-orange-800 bg-clip-text text-transparent mb-2">
                      {animatedStats.users >= 25000 ? '25K+' : `${animatedStats.users}+`}
                    </div>
                    <div className="text-gray-600 font-medium">Events Hosted</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center text-gray-400">
            <span className="text-xs mb-2">Scroll to explore</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white relative">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-100 to-purple-100 px-4 py-2 rounded-full text-sm font-semibold text-cyan-700 mb-4">
              <FaRocket className="text-purple-600" />
              Powered by AI
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Why Choose <span className="bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">Evenuo</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the future of event space booking with our cutting-edge AI-powered features
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className={`group relative bg-gradient-to-br ${feature.bgColor} border-2 border-transparent hover:border-${feature.color.replace('text-', '')} rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer ${
                  activeFeature === index ? 'ring-4 ring-purple-300 scale-105' : ''
                }`}
                onMouseEnter={() => setActiveFeature(index)}
              >
                {/* Icon */}
                <div className={`relative w-16 h-16 ${feature.iconBg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                  <feature.icon className="text-3xl text-white" />
                  {/* Glow effect */}
                  <div className={`absolute inset-0 rounded-2xl ${feature.iconBg} blur-xl opacity-0 group-hover:opacity-50 transition-opacity`}></div>
                </div>
                
                <h3 className={`text-2xl font-bold mb-3 ${feature.color} group-hover:scale-105 transition-transform`}>
                  {feature.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Arrow */}
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Learn more</span>
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                </div>

                {/* Corner Accent */}
                <div className={`absolute top-4 right-4 w-2 h-2 ${feature.color.replace('text-', 'bg-')} rounded-full opacity-0 group-hover:opacity-100 transition-opacity`}></div>
              </div>
            ))}
          </div>

          {/* Feature Highlights Bar */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { icon: FaLightbulb, label: 'Smart AI', color: 'from-yellow-500 to-orange-500' },
              { icon: FaShieldAlt, label: 'Secure & Safe', color: 'from-green-500 to-emerald-500' },
              { icon: FaBolt, label: 'Lightning Fast', color: 'from-blue-500 to-cyan-500' },
              { icon: FaAward, label: 'Award Winning', color: 'from-purple-500 to-pink-500' }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center group cursor-pointer">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                  <item.icon className="text-white text-xl" />
                </div>
                <span className="text-sm font-semibold text-gray-700">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-cyan-300/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl animate-float" style={{animationDelay: '1.5s'}}></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-100 to-purple-100 px-4 py-2 rounded-full text-sm font-semibold text-cyan-700 mb-4">
              <FaRocket className="text-purple-600" />
              Simple Process
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              How It <span className="bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">Works</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Book your perfect venue in four simple steps - it's that easy!
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {howItWorks.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="relative group">
                    {/* Connection Line */}
                    {index < howItWorks.length - 1 && (
                      <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-cyan-300 to-purple-300 z-0"></div>
                    )}
                    
                    <div className="text-center relative z-10">
                      {/* Step Number Badge */}
                      <div className="absolute -top-4 -right-2 w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg z-20">
                        {step.step}
                      </div>
                      
                      {/* Icon Circle */}
                      <div className={`relative w-24 h-24 bg-gradient-to-br ${step.color} rounded-3xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                        <Icon className="text-white" />
                        {/* Glow Effect */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-3xl blur-xl opacity-0 group-hover:opacity-60 transition-opacity`}></div>
                      </div>
                      
                      <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed px-4">
                        {step.description}
                      </p>

                      {/* Interactive Hover Element */}
                      <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="inline-flex items-center gap-2 text-purple-600 text-sm font-semibold">
                          <span>Quick & Easy</span>
                          <FaBolt className="text-xs" />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Call to Action Button */}
          <div className="text-center mt-16">
            <Link href="/search" className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-600 to-purple-600 text-white px-10 py-5 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transform hover:-translate-y-1 transition-all group">
              <span>Start Your Journey</span>
              <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-200/30 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-100 to-purple-100 px-4 py-2 rounded-full text-sm font-semibold text-cyan-700 mb-4">
              <FaQuoteLeft className="text-purple-600" />
              Success Stories
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              What Our <span className="bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">Users Say</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Join thousands of satisfied event organizers and venue owners who trust Evenuo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="group bg-white border-2 border-gray-100 rounded-2xl p-8 hover:shadow-2xl hover:border-purple-200 transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden"
              >
                {/* Quote Icon Background */}
                <div className="absolute top-6 right-6 opacity-5 group-hover:opacity-10 transition-opacity">
                  <FaQuoteLeft className="text-8xl text-purple-600" />
                </div>
                
                {/* Rating Stars */}
                <div className="flex text-yellow-400 mb-5 relative z-10">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-xl" />
                  ))}
                </div>
                
                {/* Testimonial Text */}
                <p className="text-gray-700 mb-6 text-lg leading-relaxed relative z-10 font-medium">
                  &quot;{testimonial.quote}&quot;
                </p>
                
                {/* User Info */}
                <div className="flex items-center gap-4 pt-6 border-t border-gray-100 relative z-10">
                  <div className="text-4xl w-14 h-14 flex items-center justify-center bg-gradient-to-br from-cyan-100 to-purple-100 rounded-full group-hover:scale-110 transition-transform">
                    {testimonial.image}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-lg">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                    <div className="text-xs text-purple-600 font-semibold mt-1">
                      {testimonial.company}
                    </div>
                  </div>
                </div>

                {/* Verified Badge */}
                <div className="absolute top-4 right-4 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 z-10">
                  <FaCheckCircle />
                  <span>Verified</span>
                </div>
              </div>
            ))}
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 flex flex-wrap justify-center items-center gap-12 text-center">
            <div className="group">
              <div className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">
                98%
              </div>
              <div className="text-sm text-gray-600 font-medium">Customer Satisfaction</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">
                4.9/5
              </div>
              <div className="text-sm text-gray-600 font-medium">Average Rating</div>
            </div>
            <div className="group">
              <div className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform">
                24/7
              </div>
              <div className="text-sm text-gray-600 font-medium">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* For Hosts Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-purple-50 to-cyan-50 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-300/30 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-300/30 rounded-full blur-3xl animate-pulse-slow" style={{animationDelay: '1s'}}></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div>
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6">
                  <FaHome />
                  <span>For Property Owners</span>
                </div>
                
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                  List Your Space, <br />
                  <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    Earn Extra Income
                  </span>
                </h2>

                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Turn your unused space into a profitable venue and join our community of successful hosts
                </p>

                {/* Benefits List */}
                <div className="space-y-4 mb-8">
                  {[
                    { icon: FaDollarSign, text: 'Average hosts earn ₹50,000/month', color: 'from-green-500 to-emerald-500' },
                    { icon: FaShieldAlt, text: 'Full protection with insurance coverage', color: 'from-blue-500 to-cyan-500' },
                    { icon: FaChartLine, text: 'AI-powered pricing optimization', color: 'from-purple-500 to-pink-500' }
                  ].map((benefit, idx) => (
                    <div key={idx} className="flex items-center gap-4 group">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${benefit.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                        <benefit.icon className="text-white text-xl" />
                      </div>
                      <span className="text-gray-700 font-medium text-lg">{benefit.text}</span>
                    </div>
                  ))}
                </div>

                <Link 
                  href="/become-host" 
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-pink-500/50 transform hover:-translate-y-1 transition-all group"
                >
                  <FaRocket />
                  <span>Start Earning Today</span>
                  <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>

              {/* Right - Feature Cards */}
              <div className="grid grid-cols-2 gap-6">
                {[
                  { title: 'Easy Setup', desc: 'List your space in 10 minutes', icon: FaBolt, color: 'from-yellow-500 to-orange-500' },
                  { title: 'Full Control', desc: 'Set your own rules & pricing', icon: FaHandshake, color: 'from-blue-500 to-cyan-500' },
                  { title: 'Instant Payouts', desc: 'Get paid securely & quickly', icon: FaDollarSign, color: 'from-green-500 to-emerald-500' },
                  { title: '24/7 Support', desc: 'We\'re here to help anytime', icon: FaHeart, color: 'from-pink-500 to-rose-500' }
                ].map((card, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 transition-all group border-2 border-gray-100 hover:border-purple-200">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-lg`}>
                      <card.icon className="text-white text-2xl" />
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">{card.title}</h3>
                    <p className="text-gray-600 text-sm">{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-600 via-purple-600 to-pink-600 text-white relative overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }}></div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Icon Group */}
            <div className="flex justify-center gap-4 mb-8">
              {[FaRocket, FaStar, FaHeart].map((Icon, idx) => (
                <div key={idx} className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center transform hover:scale-110 hover:rotate-12 transition-all shadow-2xl" style={{animationDelay: `${idx * 0.2}s`}}>
                  <Icon className="text-3xl text-white" />
                </div>
              ))}
            </div>

            <h2 className="text-4xl md:text-6xl font-bold mb-6 animate-scale-in">
              Ready to Find Your Perfect Venue?
            </h2>

            <p className="text-xl md:text-2xl mb-10 opacity-95 leading-relaxed">
              Join thousands using our platform to discover amazing event spaces.<br />
              <span className="font-semibold">Start your journey today</span> - it's free!
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
              <Link 
                href="/search" 
                className="group bg-white text-purple-600 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-gray-50 hover:shadow-2xl transform hover:-translate-y-1 transition-all inline-flex items-center justify-center gap-3"
              >
                <FaSearch />
                <span>Browse Venues</span>
                <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
              </Link>
              <Link 
                href="/signup" 
                className="group bg-transparent border-3 border-white text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white hover:text-purple-600 transition-all inline-flex items-center justify-center gap-3 shadow-xl"
              >
                <FaRocket />
                <span>Sign Up Free</span>
                <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-white/90">
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-2xl" />
                <span className="font-medium">No Credit Card Required</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-2xl" />
                <span className="font-medium">Free to Sign Up</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCheckCircle className="text-2xl" />
                <span className="font-medium">Cancel Anytime</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
