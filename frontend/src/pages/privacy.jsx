import { FaShieldAlt, FaLock } from 'react-icons/fa';

export default function Privacy() {
  const sections = [
    {
      title: 'Information We Collect',
      items: [
        'Personal information (name, email, phone, address)',
        'Payment information (processed securely by partners)',
        'Property information (for hosts)',
        'Usage data and analytics',
        'Device and location information',
        'Communications with support',
      ],
    },
    {
      title: 'How We Use Your Information',
      items: [
        'Facilitate bookings and transactions',
        'Verify user identities',
        'Improve platform features and AI algorithms',
        'Send booking confirmations and updates',
        'Provide customer support',
        'Detect and prevent fraud',
        'Comply with legal obligations',
      ],
    },
    {
      title: 'Information Sharing',
      items: [
        'With hosts/guests for confirmed bookings',
        'With payment processors (encrypted)',
        'With AI/ML service providers',
        'With law enforcement when required',
        'We never sell your data to third parties',
      ],
    },
    {
      title: 'Your Rights',
      items: [
        'Access your personal data',
        'Request data correction',
        'Delete your account and data',
        'Opt-out of marketing communications',
        'Export your data',
        'Lodge complaints with authorities',
      ],
    },
    {
      title: 'Data Security',
      items: [
        '256-bit SSL encryption',
        'PCI-DSS compliance',
        'Regular security audits',
        'Access controls and monitoring',
        'Secure data centers',
        'Employee confidentiality agreements',
      ],
    },
    {
      title: 'Cookies & Tracking',
      items: [
        'Essential cookies for platform functionality',
        'Analytics cookies for usage insights',
        'Marketing cookies (with consent)',
        'You can manage cookie preferences',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <FaLock className="text-5xl mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Privacy Policy</h1>
            <p className="text-xl text-white/90">Last updated: January 30, 2026</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <p className="text-gray-600 mb-12 text-lg">
              At Evenuo, we take your privacy seriously. This Privacy Policy explains how we collect, use, 
              and protect your personal information in compliance with GDPR and Indian data protection laws.
            </p>

            <div className="space-y-8">
              {sections.map((section, index) => (
                <div key={index} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">{section.title}</h2>
                  <ul className="space-y-3">
                    {section.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-gray-700">
                        <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-12 grid md:grid-cols-2 gap-6">
              <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6">
                <FaShieldAlt className="text-3xl text-green-600 mb-3" />
                <h3 className="font-bold text-green-900 text-lg mb-2">GDPR Compliant</h3>
                <p className="text-green-800 text-sm">
                  We comply with EU General Data Protection Regulation standards.
                </p>
              </div>
              <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
                <FaLock className="text-3xl text-blue-600 mb-3" />
                <h3 className="font-bold text-blue-900 text-lg mb-2">Secure by Design</h3>
                <p className="text-blue-800 text-sm">
                  Privacy and security are built into every aspect of our platform.
                </p>
              </div>
            </div>

            <div className="mt-12 bg-gray-50 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 text-xl mb-3">Contact Data Protection Officer</h3>
              <p className="text-gray-700 mb-2">
                For privacy concerns or data requests, contact our Data Protection Officer:
              </p>
              <a href="mailto:privacy@evenuo.com" className="text-primary-600 hover:text-primary-700 font-semibold">
                privacy@evenuo.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
