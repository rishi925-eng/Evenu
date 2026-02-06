import { FaFileContract } from 'react-icons/fa';

export default function Terms() {
  const sections = [
    {
      title: '1. Acceptance of Terms',
      content: 'By accessing and using Evenuo, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our platform.',
    },
    {
      title: '2. User Accounts',
      content: 'You must be at least 18 years old to create an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.',
    },
    {
      title: '3. Booking and Payments',
      content: 'Guests agree to pay all fees associated with bookings. Hosts agree to honor confirmed reservations. All payments are processed securely through our payment partners.',
    },
    {
      title: '4. Cancellation Policy',
      content: 'Cancellations are subject to the specific cancellation policy set by each host. Refund amounts and timelines vary based on the policy selected.',
    },
    {
      title: '5. User Conduct',
      content: 'Users must not engage in fraudulent activities, provide false information, or violate any laws. Harassment, discrimination, or inappropriate behavior is strictly prohibited.',
    },
    {
      title: '6. Host Responsibilities',
      content: 'Hosts must provide accurate listings, maintain property standards, comply with local laws and regulations, and respond promptly to booking requests.',
    },
    {
      title: '7. Guest Responsibilities',
      content: 'Guests must treat properties with respect, follow house rules, report damages immediately, and conduct themselves appropriately.',
    },
    {
      title: '8. Intellectual Property',
      content: 'All content on Evenuo, including logos, designs, and AI-generated content, is protected by intellectual property rights and may not be used without permission.',
    },
    {
      title: '9. Limitation of Liability',
      content: 'Evenuo acts as a platform connecting hosts and guests. We are not responsible for property conditions, guest behavior, or disputes between parties.',
    },
    {
      title: '10. Dispute Resolution',
      content: 'Disputes should first be resolved through our support team. If unresolved, parties agree to binding arbitration in accordance with Indian law.',
    },
    {
      title: '11. Modifications',
      content: 'We reserve the right to modify these terms at any time. Continued use of the platform constitutes acceptance of updated terms.',
    },
    {
      title: '12. Termination',
      content: 'We may suspend or terminate accounts for violation of terms, fraudulent activity, or at our discretion. Users may close accounts at any time.',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <FaFileContract className="text-5xl mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Terms of Service</h1>
            <p className="text-xl text-white/90">Last updated: January 30, 2026</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <p className="text-gray-600 mb-12">
              These Terms of Service ("Terms") govern your use of the Evenuo platform and services. 
              Please read them carefully before using our platform.
            </p>

            <div className="space-y-8">
              {sections.map((section, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h2>
                  <p className="text-gray-700 leading-relaxed">{section.content}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
              <h3 className="font-bold text-blue-900 text-xl mb-3">Contact Us</h3>
              <p className="text-blue-800">
                If you have any questions about these Terms, please contact us at{' '}
                <a href="mailto:legal@evenuo.com" className="text-primary-600 hover:text-primary-700 font-semibold">
                  legal@evenuo.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
