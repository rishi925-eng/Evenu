import { FaBook, FaVideo, FaDownload, FaChartLine, FaLightbulb, FaShieldAlt } from 'react-icons/fa';

export default function HostResources() {
  const guides = [
    {
      icon: '📚',
      title: 'Getting Started Guide',
      description: 'Complete handbook for new hosts to list and manage their first space.',
      type: 'PDF',
      size: '2.5 MB',
    },
    {
      icon: '📸',
      title: 'Photography Tips',
      description: 'How to take professional-quality photos of your event space.',
      type: 'PDF',
      size: '1.8 MB',
    },
    {
      icon: '💰',
      title: 'Pricing Strategy Guide',
      description: 'Optimize your pricing to maximize bookings and revenue.',
      type: 'PDF',
      size: '1.2 MB',
    },
    {
      icon: '⭐',
      title: 'Getting 5-Star Reviews',
      description: 'Best practices to ensure guests have amazing experiences.',
      type: 'PDF',
      size: '900 KB',
    },
  ];

  const videos = [
    { title: 'Platform Tutorial: Complete Walkthrough', duration: '15 min' },
    { title: 'Creating Your First Listing', duration: '8 min' },
    { title: 'Managing Bookings & Calendars', duration: '10 min' },
    { title: 'Host Dashboard Deep Dive', duration: '12 min' },
    { title: 'Handling Guest Communications', duration: '7 min' },
    { title: 'Understanding AI Features', duration: '9 min' },
  ];

  const templates = [
    '✉️ Welcome Message Template',
    '📋 House Rules Template',
    '🔑 Check-in Instructions Template',
    '📝 Booking Confirmation Template',
    '🎉 Post-Event Thank You Template',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <FaBook className="text-5xl mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Host Resources</h1>
            <p className="text-xl text-white/90">Everything you need to succeed as an Evenuo host.</p>
          </div>
        </div>
      </section>

      {/* Guides */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Downloadable Guides</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {guides.map((guide, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow border border-gray-100 flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="text-5xl">{guide.icon}</div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">{guide.title}</h3>
                    <p className="text-gray-600 text-sm mb-2">{guide.description}</p>
                    <span className="text-xs text-gray-500">{guide.type} • {guide.size}</span>
                  </div>
                </div>
                <button className="bg-primary-600 text-white p-3 rounded-lg hover:bg-primary-700 transition-colors">
                  <FaDownload />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Videos */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Video Tutorials</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {videos.map((video, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow overflow-hidden">
                <div className="bg-gradient-to-br from-primary-400 to-purple-500 h-40 flex items-center justify-center text-white text-6xl">
                  ▶️
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 mb-2">{video.title}</h3>
                  <p className="text-sm text-gray-500">{video.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Templates */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Message Templates</h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {templates.map((template, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex items-center justify-between">
                <span className="font-semibold text-gray-900">{template}</span>
                <button className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                  Download
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Need More Help?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join our host community or contact our support team.
          </p>
          <div className="flex gap-4 justify-center">
            <a href="/community" className="bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Join Community
            </a>
            <a href="/contact" className="bg-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
              Contact Support
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
