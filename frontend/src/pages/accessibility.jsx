import { FaUniversalAccess, FaKeyboard, FaEye, FaMobileAlt } from 'react-icons/fa';

export default function Accessibility() {
  const features = [
    {
      icon: FaKeyboard,
      title: 'Keyboard Navigation',
      description: 'Full keyboard support for all interactive elements.',
      items: ['Tab navigation', 'Skip to content links', 'Keyboard shortcuts', 'Focus indicators'],
    },
    {
      icon: FaEye,
      title: 'Screen Reader Support',
      description: 'Optimized for screen readers with proper ARIA labels.',
      items: ['Alt text for images', 'Semantic HTML', 'ARIA landmarks', 'Form labels'],
    },
    {
      icon: FaMobileAlt,
      title: 'Responsive Design',
      description: 'Works seamlessly on all devices and screen sizes.',
      items: ['Mobile-friendly', 'Touch-friendly targets', 'Flexible layouts', 'Zoom support'],
    },
    {
      icon: FaUniversalAccess,
      title: 'Customization',
      description: 'Adjust settings to match your needs.',
      items: ['Text size controls', 'High contrast mode', 'Reduced motion', 'Color adjustments'],
    },
  ];

  const standards = [
    'WCAG 2.1 Level AA compliant',
    'Section 508 compliant',
    'EN 301 549 compliant',
    'Regularly audited for accessibility',
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <FaUniversalAccess className="text-5xl mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Accessibility</h1>
            <p className="text-xl text-white/90">We're committed to making Evenuo accessible to everyone.</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Accessibility Features</h2>
              <p className="text-gray-600 text-lg">
                Our platform is designed to be usable by people of all abilities.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {features.map((feature, index) => (
                <div key={index} className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
                  <feature.icon className="text-4xl text-primary-600 mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 mb-6">{feature.description}</p>
                  <ul className="space-y-2">
                    {feature.items.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-gray-700">
                        <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="bg-green-50 border-2 border-green-200 rounded-xl p-8 mb-12">
              <h3 className="font-bold text-green-900 text-2xl mb-6">Compliance Standards</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {standards.map((standard, index) => (
                  <div key={index} className="flex items-center gap-3 text-green-800">
                    <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {standard}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-8">
              <h3 className="font-bold text-gray-900 text-2xl mb-6">Feedback & Support</h3>
              <p className="text-gray-700 mb-6">
                We're continuously working to improve accessibility. If you encounter any barriers or have 
                suggestions, please let us know.
              </p>
              <div className="space-y-4">
                <div>
                  <div className="font-semibold text-gray-900 mb-1">Email</div>
                  <a href="mailto:accessibility@evenuo.com" className="text-primary-600 hover:text-primary-700">
                    accessibility@evenuo.com
                  </a>
                </div>
                <div>
                  <div className="font-semibold text-gray-900 mb-1">Phone</div>
                  <a href="tel:+918001234567" className="text-primary-600 hover:text-primary-700">
                    +91 (800) 123-4567
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Inclusive by Design</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Accessibility is not just a feature—it's a fundamental part of how we build Evenuo.
          </p>
        </div>
      </section>
    </div>
  );
}
