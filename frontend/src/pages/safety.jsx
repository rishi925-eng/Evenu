import { FaShieldAlt, FaCheckCircle, FaExclamationTriangle, FaUserShield } from 'react-icons/fa';

export default function Safety() {
  const guidelines = [
    {
      icon: '🏠',
      title: 'Property Verification',
      description: 'All listed spaces undergo thorough verification before going live.',
      rules: [
        'Valid property documentation required',
        'Physical verification by our team',
        'Safety compliance checks',
        'Regular property audits',
      ],
    },
    {
      icon: '👤',
      title: 'User Verification',
      description: 'We verify all users to ensure a trusted community.',
      rules: [
        'Government ID verification',
        'Email and phone verification',
        'Social profile verification',
        'Background checks for hosts',
      ],
    },
    {
      icon: '💳',
      title: 'Secure Payments',
      description: 'Your financial information is always protected.',
      rules: [
        'PCI-DSS compliant payment processing',
        'Encrypted transactions',
        'Secure escrow system',
        'Fraud detection algorithms',
      ],
    },
    {
      icon: '🤖',
      title: 'AI Risk Detection',
      description: 'Machine learning algorithms protect against fraud and damage.',
      rules: [
        'Real-time risk scoring',
        'Suspicious activity detection',
        'Automated flagging system',
        'Continuous monitoring',
      ],
    },
  ];

  const guestTips = [
    'Always communicate through platform messaging',
    'Verify property details before booking',
    'Read reviews from previous guests',
    'Report suspicious behavior immediately',
    'Follow house rules and guidelines',
    'Document property condition on arrival',
  ];

  const hostTips = [
    'Screen guests using AI risk detection',
    'Set clear house rules',
    'Maintain proper insurance coverage',
    'Install security cameras (disclosed)',
    'Keep emergency contacts handy',
    'Document property condition before each booking',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <FaShieldAlt className="text-5xl mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Safety Guidelines</h1>
            <p className="text-xl text-white/90">Your safety is our top priority. Learn how we keep you protected.</p>
          </div>
        </div>
      </section>

      {/* Guidelines */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto space-y-12">
            {guidelines.map((guideline, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                <div className="flex items-start gap-6">
                  <div className="text-6xl">{guideline.icon}</div>
                  <div className="flex-1">
                    <h2 className="text-3xl font-bold text-gray-900 mb-3">{guideline.title}</h2>
                    <p className="text-gray-600 mb-6">{guideline.description}</p>
                    <ul className="grid md:grid-cols-2 gap-3">
                      {guideline.rules.map((rule, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-gray-700">
                          <FaCheckCircle className="text-green-500 flex-shrink-0" />
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Sections */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
            {/* Guest Tips */}
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Safety Tips for Guests</h2>
              <ul className="space-y-3">
                {guestTips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <FaCheckCircle className="text-primary-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Host Tips */}
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Safety Tips for Hosts</h2>
              <ul className="space-y-3">
                {hostTips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <FaCheckCircle className="text-primary-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-red-50 border-2 border-red-200 rounded-xl p-8">
            <div className="flex items-center gap-4 mb-4">
              <FaExclamationTriangle className="text-4xl text-red-600" />
              <h2 className="text-3xl font-bold text-red-900">Emergency?</h2>
            </div>
            <p className="text-red-700 mb-6">
              If you're in immediate danger or experiencing an emergency, contact local authorities first (dial 100), 
              then contact our 24/7 safety hotline.
            </p>
            <div className="flex gap-4">
              <a href="tel:911" className="bg-red-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-700 transition-colors">
                Call Emergency Services
              </a>
              <a href="tel:+918001234567" className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors border-2 border-red-600">
                Call Safety Hotline
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Questions About Safety?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Our support team is available 24/7 to answer your safety concerns.
          </p>
          <a href="/contact" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Contact Support
          </a>
        </div>
      </section>
    </div>
  );
}
