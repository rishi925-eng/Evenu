import { FaShieldAlt, FaCheckCircle, FaUserShield } from 'react-icons/fa';

export default function Trust() {
  const commitments = [
    {
      icon: '🔒',
      title: 'Data Privacy',
      points: ['GDPR compliant', 'Encrypted data storage', 'No data selling', 'Regular security audits'],
    },
    {
      icon: '✅',
      title: 'Verified Users',
      points: ['ID verification', 'Background checks', 'Review system', 'Community standards'],
    },
    {
      icon: '💳',
      title: 'Secure Payments',
      points: ['PCI-DSS certified', 'Escrow protection', 'Fraud prevention', 'Dispute resolution'],
    },
    {
      icon: '🛡️',
      title: 'Insurance Coverage',
      points: ['Property damage protection', 'Liability coverage', 'Host guarantee program', '24/7 support'],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <FaShieldAlt className="text-5xl mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Trust & Safety</h1>
            <p className="text-xl text-white/90">Building a trusted community through verification and protection.</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {commitments.map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                <div className="text-6xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-gray-900 text-2xl mb-4">{item.title}</h3>
                <ul className="space-y-2">
                  {item.points.map((point, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-gray-700">
                      <FaCheckCircle className="text-green-500" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Your Safety is Our Priority</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            We're committed to maintaining the highest standards of trust and safety.
          </p>
          <a href="/safety" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            View Safety Guidelines
          </a>
        </div>
      </section>
    </div>
  );
}
