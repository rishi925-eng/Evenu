import Link from 'next/link';
import { FaStar, FaQuoteLeft, FaHeart, FaRocket, FaTrophy, FaCheckCircle, FaUsers, FaChartLine } from 'react-icons/fa';

const stories = [
  {
    id: 1,
    name: 'Priya Sharma',
    role: 'Wedding Planner',
    company: 'Elite Events Co.',
    image: '👰',
    story: 'Evenuo transformed my business! I used to spend days searching for the perfect venue. Now, the AI recommendations are so accurate that I find ideal spaces in minutes. The event visualization feature helped convince my clients instantly.',
    results: ['200% increase in bookings', 'Saved 40 hours/month', '100% client satisfaction'],
    rating: 5,
    color: 'from-pink-500 to-rose-600',
    venue: 'Garden Paradise, Mumbai'
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    role: 'Property Owner', 
    company: 'Kumar Properties',
    image: '👨‍💼',
    story: 'As a venue owner, I was skeptical about AI pricing. But Evenuo\'s dynamic pricing increased my revenue by 150%! The risk detection feature gives me complete peace of mind. I\'ve had zero problematic bookings.',
    results: ['₹2.5L monthly revenue', '150% revenue growth', 'Zero cancellations'],
    rating: 5,
    color: 'from-blue-500 to-cyan-600',
    venue: 'Skyline Terrace, Bangalore'
  },
  {
    id: 3,
    name: 'Anita Desai',
    role: 'Corporate Event Manager',
    company: 'Tech Corp India',
    image: '👩‍💼',
    story: 'Booking corporate venues was always a headache. Evenuo made it effortless! The platform handles everything - from instant quotes to contracts. Our team now books 10+ events monthly with zero hassle.',
    results: ['10+ events/month', 'Saved ₹5L annually', 'Zero admin work'],
    rating: 5,
    color: 'from-purple-500 to-indigo-600',
    venue: 'Tech Hub, Hyderabad'
  },
  {
    id: 4,
    name: 'Vikram Singh',
    role: 'Event Entrepreneur',
    company: 'Royal Weddings',
    image: '🤵',
    story: 'Started with one venue, now managing 15! Evenuo\'s dashboard makes multi-property management a breeze. The analytics help me optimize pricing across all locations. Best platform decision ever!',
    results: ['15 venues managed', '₹12L monthly revenue', '400+ events hosted'],
    rating: 5,
    color: 'from-amber-500 to-orange-600',
    venue: 'Multiple Venues'
  },
  {
    id: 5,
    name: 'Meera Patel',
    role: 'Startup Founder',
    company: 'InnoTech Startups',
    image: '👩‍💻',
    story: 'As a startup, budget matters. Evenuo\'s transparent pricing and no hidden fees saved us thousands. Found our perfect office party venue in under 10 minutes. The team loves the booking experience!',
    results: ['Saved ₹50K annually', '10min booking time', 'Team satisfaction 100%'],
    rating: 5,
    color: 'from-green-500 to-emerald-600',
    venue: 'Innovation Hub, Pune'
  },
  {
    id: 6,
    name: 'Arjun Reddy',
    role: 'Venue Owner',
    company: 'Reddy Venues',
    image: '👨‍💼',
    story: 'Increased my bookings by 300% in 6 months! The AI recommendations bring the right clients. Automated payment collection and contracts save me hours. Evenuo is a game-changer for venue owners.',
    results: ['300% booking increase', '₹8L monthly income', 'Automated operations'],
    rating: 5,
    color: 'from-red-500 to-pink-600',
    venue: 'Heritage Palace, Delhi'
  },
];

export default function SuccessStories() {
  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cyan-600 via-purple-600 to-pink-600 text-white py-28 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-slide-down">
              <FaTrophy className="text-amber-300" />
              <span>Real Stories, Real Results</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-scale-in">Success Stories</h1>
            <p className="text-xl md:text-2xl text-white/95 leading-relaxed">
              Discover how Evenuo has transformed businesses and events for <span className="font-bold">thousands of users</span> worldwide
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {[
                { icon: FaUsers, value: '50K+', label: 'Happy Users' },
                { icon: FaRocket, value: '25K+', label: 'Events Hosted' },
                { icon: FaTrophy, value: '4.9★', label: 'Average Rating' },
                { icon: FaHeart, value: '98%', label: 'Satisfaction' }
              ].map((stat, idx) => (
                <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <stat.icon className="text-3xl mb-2 mx-auto" />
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
      </section>

      {/* Success Stories Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto space-y-16">
            {stories.map((story, index) => (
              <div key={story.id} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Story Card */}
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="bg-white rounded-3xl p-10 shadow-2xl border-2 border-gray-100 hover:border-purple-200 transition-all group">
                    {/* Quote Icon Background */}
                    <div className="absolute top-8 right-8 opacity-5 group-hover:opacity-10 transition-opacity">
                      <FaQuoteLeft className="text-8xl text-purple-600" />
                    </div>

                    {/* Rating */}
                    <div className="flex text-yellow-400 mb-6">
                      {[...Array(story.rating)].map((_, i) => (
                        <FaStar key={i} className="text-2xl" />
                      ))}
                    </div>

                    {/* Story */}
                    <p className="text-gray-700 text-lg leading-relaxed mb-8 relative italic">
                      &quot;{story.story}&quot;
                    </p>

                    {/* Author Info */}
                    <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-200">
                      <div className="text-5xl w-16 h-16 flex items-center justify-center bg-gradient-to-br from-cyan-100 to-purple-100 rounded-full group-hover:scale-110 transition-transform">
                        {story.image}
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-xl">{story.name}</div>
                        <div className="text-sm text-gray-600">{story.role}</div>
                        <div className="text-xs text-purple-600 font-semibold">{story.company}</div>
                      </div>
                    </div>

                    {/* Venue */}
                    <div className="text-sm text-gray-500 mb-2">Venue:</div>
                    <div className="font-semibold text-gray-900">{story.venue}</div>

                    {/* Verified Badge */}
                    <div className="absolute top-6 right-6 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                      <FaCheckCircle />
                      <span>Verified</span>
                    </div>
                  </div>
                </div>

                {/* Results Card */}
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className={`bg-gradient-to-br ${story.color} rounded-3xl p-10 shadow-2xl text-white relative overflow-hidden`}>
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
                    </div>

                    <h3 className="text-3xl font-bold mb-8 relative">Results Achieved</h3>

                    <div className="space-y-6 relative">
                      {story.results.map((result, idx) => (
                        <div key={idx} className="flex items-start gap-4 bg-white/20 backdrop-blur-sm p-5 rounded-2xl hover:bg-white/30 transition-all">
                          <div className="w-10 h-10 rounded-full bg-white/30 flex items-center justify-center flex-shrink-0 mt-1">
                            <FaCheckCircle className="text-xl" />
                          </div>
                          <div className="flex-1">
                            <div className="text-lg font-semibold">{result}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Achievement Badge */}
                    <div className="mt-8 pt-8 border-t border-white/30 relative">
                      <div className="flex items-center gap-3">
                        <FaTrophy className="text-4xl text-amber-300" />
                        <div>
                          <div className="text-sm opacity-75">Success Rating</div>
                          <div className="text-2xl font-bold">Outstanding</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-cyan-600 via-purple-600 to-pink-600 text-white relative overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-96 h-96 bg-white rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-float" style={{animationDelay: '1.5s'}}></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <FaRocket className="text-6xl mx-auto mb-6" />
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Ready to Write Your Success Story?</h2>
            <p className="text-xl md:text-2xl text-white/95 mb-10 leading-relaxed">
              Join thousands of successful hosts and event planners who trust Evenuo
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/become-host" className="group bg-white text-purple-600 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-gray-50 hover:shadow-2xl transform hover:-translate-y-1 transition-all inline-flex items-center justify-center gap-3">
                <FaRocket />
                <span>Become a Host</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link href="/search" className="group bg-transparent border-3 border-white text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white hover:text-purple-600 transition-all inline-flex items-center justify-center gap-3 shadow-xl">
                <FaUsers />
                <span>Find a Venue</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
