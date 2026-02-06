import { FaCookie } from 'react-icons/fa';

export default function Cookies() {
  const cookieTypes = [
    {
      type: 'Essential Cookies',
      required: true,
      description: 'Necessary for platform functionality and cannot be disabled.',
      examples: [
        'Authentication and session management',
        'Security and fraud prevention',
        'Load balancing',
        'Payment processing',
      ],
    },
    {
      type: 'Analytics Cookies',
      required: false,
      description: 'Help us understand how users interact with our platform.',
      examples: [
        'Google Analytics',
        'Page view tracking',
        'User behavior analysis',
        'Performance monitoring',
      ],
    },
    {
      type: 'Marketing Cookies',
      required: false,
      description: 'Used to deliver relevant advertisements and measure campaign effectiveness.',
      examples: [
        'Facebook Pixel',
        'Google Ads',
        'Retargeting campaigns',
        'Ad performance tracking',
      ],
    },
    {
      type: 'Preference Cookies',
      required: false,
      description: 'Remember your preferences and settings.',
      examples: [
        'Language preference',
        'Currency selection',
        'Display preferences',
        'Saved filters',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <FaCookie className="text-5xl mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Cookie Policy</h1>
            <p className="text-xl text-white/90">Understanding how we use cookies to improve your experience.</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6 mb-12">
              <h2 className="font-bold text-blue-900 text-xl mb-3">What Are Cookies?</h2>
              <p className="text-blue-800">
                Cookies are small text files stored on your device when you visit our website. They help us 
                provide you with a better experience by remembering your preferences and improving platform functionality.
              </p>
            </div>

            <div className="space-y-8">
              {cookieTypes.map((cookie, index) => (
                <div key={index} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">{cookie.type}</h3>
                    <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                      cookie.required 
                        ? 'bg-red-100 text-red-700' 
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {cookie.required ? 'Required' : 'Optional'}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-6">{cookie.description}</p>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Examples:</h4>
                    <ul className="space-y-2">
                      {cookie.examples.map((example, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-gray-700">
                          <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                          {example}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-gray-50 rounded-xl p-8">
              <h3 className="font-bold text-gray-900 text-2xl mb-6">Managing Cookies</h3>
              <div className="space-y-4 text-gray-700">
                <p>You can control and manage cookies in several ways:</p>
                <ul className="space-y-3 ml-6">
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-primary-600">1.</span>
                    <span>Use our cookie preference center to enable/disable optional cookies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-primary-600">2.</span>
                    <span>Configure your browser settings to block or delete cookies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-primary-600">3.</span>
                    <span>Use browser extensions to manage cookies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-bold text-primary-600">4.</span>
                    <span>Clear cookies regularly from your browser</span>
                  </li>
                </ul>
                <p className="mt-6 text-sm text-gray-600">
                  Note: Blocking essential cookies may affect platform functionality and prevent you from using certain features.
                </p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <button className="bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                Manage Cookie Preferences
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
