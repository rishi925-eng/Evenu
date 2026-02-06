import { FaRocket, FaUsers, FaGlobe, FaHeart, FaShieldAlt, FaStar, FaAward, FaLightbulb, FaBolt, FaHandshake, FaChartLine } from 'react-icons/fa';

export default function About() {
  const stats = [
    { icon: FaUsers, value: '50,000+', label: 'Active Users', color: 'from-blue-500 to-cyan-500' },
    { icon: FaGlobe, value: '100+', label: 'Cities', color: 'from-purple-500 to-pink-500' },
    { icon: FaStar, value: '4.9/5', label: 'Average Rating', color: 'from-amber-500 to-orange-500' },
    { icon: FaHeart, value: '95%', label: 'Customer Satisfaction', color: 'from-rose-500 to-red-500' },
  ];

  const values = [
    {
      icon: FaRocket,
      title: 'Innovation',
      description: 'We leverage cutting-edge AI technology to revolutionize event space booking and create seamless experiences.',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: FaShieldAlt,
      title: 'Trust & Safety',
      description: 'Advanced risk detection and verification for secure transactions that protect everyone.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: FaHeart,
      title: 'Customer-Centric',
      description: 'Your success is our priority. We build features based on real feedback from hosts and guests.',
      color: 'from-pink-500 to-rose-500',
    },
    {
      icon: FaUsers,
      title: 'Community',
      description: 'Building a vibrant community of hosts and event organizers who support each other.',
      color: 'from-purple-500 to-indigo-500',
    },
  ];

  const team = [
    { name: 'Priya Sharma', role: 'CEO & Founder', image: '/team/ceo.jpg', color: 'from-cyan-500 to-blue-600' },
    { name: 'Rahul Verma', role: 'CTO', image: '/team/cto.jpg', color: 'from-purple-500 to-pink-600' },
    { name: 'Ananya Singh', role: 'Head of Design', image: '/team/design.jpg', color: 'from-pink-500 to-rose-600' },
    { name: 'Vikram Patel', role: 'Head of AI', image: '/team/ai.jpg', color: 'from-orange-500 to-amber-600' },
  ];

  const milestones = [
    { year: '2024', title: 'Founded', desc: 'Evenuo was born with a vision to transform event booking' },
    { year: '2024', title: '1K Users', desc: 'Reached our first thousand happy users' },
    { year: '2025', title: '10K Venues', desc: 'Expanded to over 10,000 listed venues' },
    { year: '2026', title: '50K+ Users', desc: 'Growing community of satisfied customers' },
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cyan-600 via-purple-600 to-pink-600 text-white py-32 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-white rounded-full blur-3xl animate-pulse-slow"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-slide-down">
              <FaRocket />
              <span>Our Story</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-scale-in">About Evenuo</h1>
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed animate-fade-in">
              We're on a mission to transform how people discover and book event spaces using <span className="font-bold">AI-powered technology</span>.
            </p>
          </div>
        </div>

        {/* Decorative Bottom Wave */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg className="relative block w-full h-24" preserveAspectRatio="none" viewBox="0 0 1200 120">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#ffffff"></path>
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${stat.color} rounded-2xl mb-4 shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                  <stat.icon className="text-3xl text-white" />
                </div>
                <div className={`text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-cyan-200/30 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-100 to-purple-100 px-4 py-2 rounded-full text-sm font-semibold text-cyan-700 mb-4">
                <FaLightbulb className="text-purple-600" />
                <span>Our Journey</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our <span className="bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">Story</span>
              </h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p className="font-semibold text-xl text-gray-900">
                  Founded in 2024, Evenuo was born from a simple observation: finding the perfect event space shouldn't be complicated.
                </p>
                <p>
                  Traditional booking methods are time-consuming, lack transparency, and often lead to disappointment. We knew there had to be a better way.
                </p>
                <p>
                  We combined our passion for technology with our love for events to create something revolutionary. By integrating artificial intelligence, machine learning, and real-time data analytics, we've built a platform that makes event space discovery intuitive, visual, and efficient.
                </p>
                <p className="text-purple-600 font-semibold">
                  Today, Evenuo serves thousands of hosts and guests across India, from intimate gatherings to grand celebrations.
                </p>
              </div>
              
              {/* Timeline */}
              <div className="space-y-6">
                {milestones.map((milestone, idx) => (
                  <div key={idx} className="flex gap-4 group">
                    <div className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-110 transition-transform">
                        {milestone.year.slice(-2)}
                      </div>
                      {idx < milestones.length - 1 && (
                        <div className="w-0.5 h-12 bg-gradient-to-b from-cyan-300 to-purple-300"></div>
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <h3 className="font-bold text-gray-900 text-lg mb-1">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-100 to-purple-100 px-4 py-2 rounded-full text-sm font-semibold text-cyan-700 mb-4">
              <FaAward className="text-purple-600" />
              <span>What We Stand For</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {values.map((value, index) => (
              <div key={index} className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2 border-2 border-gray-100 hover:border-purple-200 relative overflow-hidden">
                {/* Background Gradient on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
                
                <div className={`relative inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all`}>
                  <value.icon className="text-3xl text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 relative group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed relative">{value.description}</p>
                
                {/* Corner Accent */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-purple-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-100 to-purple-100 px-4 py-2 rounded-full text-sm font-semibold text-cyan-700 mb-4">
              <FaUsers className="text-purple-600" />
              <span>Leadership</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Meet Our <span className="bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">Team</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Passionate individuals dedicated to revolutionizing event booking
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="text-center group">
                <div className={`relative w-48 h-48 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white text-6xl font-bold shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all overflow-hidden`}>
                  <span className="relative z-10">{member.name.charAt(0)}</span>
                  {/* Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all">
                  {member.name}
                </h3>
                <p className="text-gray-600 font-medium">{member.role}</p>
                
                {/* Social Links Placeholder */}
                <div className="mt-4 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-8 h-8 rounded-full bg-gray-200 hover:bg-cyan-500 transition-colors cursor-pointer"></div>
                  <div className="w-8 h-8 rounded-full bg-gray-200 hover:bg-purple-500 transition-colors cursor-pointer"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-cyan-600 via-purple-600 to-pink-600 text-white relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-float" style={{animationDelay: '1.5s'}}></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            {/* Icon Group */}
            <div className="flex justify-center gap-4 mb-8">
              {[FaRocket, FaHandshake, FaHeart].map((Icon, idx) => (
                <div key={idx} className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center transform hover:scale-110 hover:rotate-12 transition-all shadow-2xl">
                  <Icon className="text-3xl text-white" />
                </div>
              ))}
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Join Our Journey</h2>
            <p className="text-xl md:text-2xl text-white/95 mb-10 leading-relaxed">
              Be part of the revolution in event space booking. Whether you're a host or a guest, we're here to make your experience extraordinary.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="/become-host" className="group bg-white text-purple-600 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-gray-50 hover:shadow-2xl transform hover:-translate-y-1 transition-all inline-flex items-center justify-center gap-3">
                <FaBolt />
                <span>Become a Host</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="/search" className="group bg-transparent border-3 border-white text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white hover:text-purple-600 transition-all inline-flex items-center justify-center gap-3 shadow-xl">
                <FaGlobe />
                <span>Find a Space</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
