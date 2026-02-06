import { FaRocket, FaUsers, FaLightbulb, FaChartLine, FaCalendar } from 'react-icons/fa';

export default function Blog() {
  const featuredPost = {
    title: 'The Future of Event Spaces: How AI is Transforming the Industry',
    excerpt: 'Discover how artificial intelligence is revolutionizing the way people discover, book, and manage event spaces in 2026.',
    author: 'Priya Sharma',
    date: 'January 28, 2026',
    readTime: '8 min read',
    image: '/blog/featured.jpg',
    category: 'Industry Trends',
  };

  const posts = [
    {
      title: '10 Tips for First-Time Event Hosts',
      excerpt: 'Everything you need to know to successfully host your first event and create memorable experiences.',
      author: 'Rahul Verma',
      date: 'January 25, 2026',
      readTime: '5 min read',
      category: 'Hosting Tips',
      image: '/blog/hosting-tips.jpg',
    },
    {
      title: 'How Dynamic Pricing Benefits Both Hosts and Guests',
      excerpt: 'Understanding the AI-powered pricing system that ensures fair rates and maximizes bookings.',
      author: 'Ananya Singh',
      date: 'January 22, 2026',
      readTime: '6 min read',
      category: 'Technology',
      image: '/blog/pricing.jpg',
    },
    {
      title: 'Top 10 Event Spaces in Mumbai for Corporate Events',
      excerpt: 'A curated list of the best professional venues for your next business event or conference.',
      author: 'Vikram Patel',
      date: 'January 20, 2026',
      readTime: '7 min read',
      category: 'City Guides',
      image: '/blog/mumbai-venues.jpg',
    },
    {
      title: 'The Psychology Behind Event Space Design',
      excerpt: 'How the right space design can influence guest experience and event success.',
      author: 'Neha Kapoor',
      date: 'January 18, 2026',
      readTime: '5 min read',
      category: 'Design',
      image: '/blog/design.jpg',
    },
    {
      title: 'Maximizing Your Earnings as an Event Space Host',
      excerpt: 'Proven strategies to increase your booking rate and revenue on Evenuo.',
      author: 'Arjun Malhotra',
      date: 'January 15, 2026',
      readTime: '6 min read',
      category: 'Hosting Tips',
      image: '/blog/earnings.jpg',
    },
    {
      title: 'Understanding Risk Protection: Host Safety Guide',
      excerpt: 'How our ML-powered risk detection keeps your property safe and secure.',
      author: 'Priya Sharma',
      date: 'January 12, 2026',
      readTime: '4 min read',
      category: 'Safety',
      image: '/blog/safety.jpg',
    },
  ];

  const categories = [
    { name: 'All Posts', count: 24, icon: FaRocket },
    { name: 'Hosting Tips', count: 12, icon: FaLightbulb },
    { name: 'Technology', count: 8, icon: FaChartLine },
    { name: 'City Guides', count: 6, icon: FaUsers },
    { name: 'Industry Trends', count: 5, icon: FaCalendar },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Evenuo Blog</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Insights, tips, and stories from the event space industry.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/2 bg-gradient-to-br from-primary-400 to-purple-500 flex items-center justify-center p-12">
                  <div className="text-white text-center">
                    <div className="text-7xl mb-4">📱</div>
                    <p className="text-xl font-semibold">Featured Article</p>
                  </div>
                </div>
                <div className="md:w-1/2 p-8 md:p-12">
                  <span className="inline-block px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm font-semibold mb-4">
                    {featuredPost.category}
                  </span>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{featuredPost.title}</h2>
                  <p className="text-gray-600 mb-6">{featuredPost.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                    <span>{featuredPost.author}</span>
                    <span>{featuredPost.date}</span>
                    <span>{featuredPost.readTime}</span>
                  </div>
                  <a href="#" className="inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                    Read Article
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap gap-4 justify-center">
              {categories.map((category, index) => (
                <button key={index} className="flex items-center gap-2 px-6 py-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200 hover:border-primary-600">
                  <category.icon className="text-primary-600" />
                  <span className="font-semibold text-gray-900">{category.name}</span>
                  <span className="text-gray-500 text-sm">({category.count})</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">Latest Articles</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, index) => (
                <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-gray-100">
                  <div className="bg-gradient-to-br from-primary-400 to-purple-500 h-48 flex items-center justify-center text-white text-6xl">
                    {index === 0 ? '🎯' : index === 1 ? '💰' : index === 2 ? '🏢' : index === 3 ? '🎨' : index === 4 ? '📈' : '🛡️'}
                  </div>
                  <div className="p-6">
                    <span className="inline-block px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-xs font-semibold mb-3">
                      {post.category}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">{post.title}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                      <span>{post.author}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <a href="#" className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                      Read More →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Subscribe to Our Newsletter</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Get the latest articles, tips, and industry insights delivered to your inbox weekly.
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-6 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
