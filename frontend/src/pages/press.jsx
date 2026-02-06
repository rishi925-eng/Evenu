import { FaNewspaper, FaDownload, FaEnvelope, FaPhone, FaCalendar } from 'react-icons/fa';

export default function Press() {
  const pressReleases = [
    {
      date: 'January 15, 2026',
      title: 'Evenuo Raises $10M Series A to Revolutionize Event Space Booking',
      excerpt: 'AI-powered marketplace secures funding from leading venture capital firms to expand operations across India.',
      category: 'Funding',
    },
    {
      date: 'December 10, 2025',
      title: 'Evenuo Launches DALL-E 3 Event Visualization Feature',
      excerpt: 'Platform introduces groundbreaking AI technology allowing users to preview their events before booking.',
      category: 'Product',
    },
    {
      date: 'November 5, 2025',
      title: 'Evenuo Surpasses 50,000 Active Users Milestone',
      excerpt: 'Event space marketplace achieves significant growth, connecting thousands of hosts and guests nationwide.',
      category: 'Growth',
    },
    {
      date: 'October 20, 2025',
      title: 'Evenuo Wins "Best AI Innovation" Award at Tech Summit 2025',
      excerpt: 'Dynamic pricing and risk detection systems recognized for outstanding innovation in hospitality tech.',
      category: 'Awards',
    },
  ];

  const mediaKit = [
    { name: 'Brand Guidelines', size: '2.5 MB', format: 'PDF' },
    { name: 'Logo Pack (PNG, SVG)', size: '1.8 MB', format: 'ZIP' },
    { name: 'Product Screenshots', size: '5.2 MB', format: 'ZIP' },
    { name: 'Company Fact Sheet', size: '850 KB', format: 'PDF' },
  ];

  const coverage = [
    {
      outlet: 'TechCrunch',
      title: 'Evenuo Uses AI to Transform Event Space Discovery',
      date: 'Jan 2026',
      link: '#',
    },
    {
      outlet: 'YourStory',
      title: 'How This Mumbai Startup is Disrupting Event Booking',
      date: 'Dec 2025',
      link: '#',
    },
    {
      outlet: 'Economic Times',
      title: 'AI-Powered Platforms Reshape Hospitality Industry',
      date: 'Nov 2025',
      link: '#',
    },
    {
      outlet: 'Forbes India',
      title: 'Top 10 Startups to Watch in 2026',
      date: 'Oct 2025',
      link: '#',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Press & Media</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Latest news, press releases, and media resources about Evenuo.
            </p>
          </div>
        </div>
      </section>

      {/* Press Releases Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12">Press Releases</h2>
            <div className="space-y-6">
              {pressReleases.map((release, index) => (
                <div key={index} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <span className="inline-block px-3 py-1 bg-primary-100 text-primary-600 rounded-full text-sm font-semibold">
                        {release.category}
                      </span>
                      <span className="text-gray-500 text-sm flex items-center gap-2">
                        <FaCalendar /> {release.date}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{release.title}</h3>
                  <p className="text-gray-600 mb-4">{release.excerpt}</p>
                  <a href="#" className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                    Read Full Release →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Media Coverage Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12">In the News</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {coverage.map((article, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow">
                  <div className="text-primary-600 font-bold mb-2">{article.outlet}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{article.title}</h3>
                  <p className="text-gray-500 text-sm mb-4">{article.date}</p>
                  <a href={article.link} className="text-primary-600 font-semibold hover:text-primary-700 transition-colors">
                    Read Article →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Media Kit Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-12">Media Kit</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {mediaKit.map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.name}</h3>
                    <p className="text-gray-600 text-sm">{item.format} • {item.size}</p>
                  </div>
                  <a href="#" className="inline-flex items-center justify-center w-12 h-12 bg-primary-600 text-white rounded-full hover:bg-primary-700 transition-colors">
                    <FaDownload />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-8">Media Inquiries</h2>
            <p className="text-xl text-gray-600 mb-12">
              For press inquiries, interviews, or media requests, please contact our PR team.
            </p>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <div className="space-y-6">
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center">
                    <FaEnvelope className="text-xl" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Email</div>
                    <a href="mailto:press@evenuo.com" className="text-primary-600 hover:text-primary-700">
                      press@evenuo.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center">
                    <FaPhone className="text-xl" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-gray-900">Phone</div>
                    <a href="tel:+918001234567" className="text-primary-600 hover:text-primary-700">
                      +91 (800) 123-4567
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Stay Updated</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Subscribe to our press newsletter for the latest company news and announcements.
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
