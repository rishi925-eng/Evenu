import { FaCalendarTimes, FaDollarSign, FaShieldAlt, FaInfoCircle } from 'react-icons/fa';

export default function Cancellation() {
  const policies = [
    {
      name: 'Flexible',
      refund: '100%',
      timeframe: '24 hours before',
      description: 'Full refund if cancelled 24 hours before event start time.',
      bestFor: 'Last-minute planners',
      color: 'green',
    },
    {
      name: 'Moderate',
      refund: '50%',
      timeframe: '7 days before',
      description: 'Full refund if cancelled 7+ days before. 50% refund for 3-6 days before.',
      bestFor: 'Balanced protection',
      color: 'blue',
    },
    {
      name: 'Strict',
      refund: '50%',
      timeframe: '14 days before',
      description: 'Full refund if cancelled 14+ days before. 50% refund for 7-13 days before.',
      bestFor: 'Firm commitments',
      color: 'red',
    },
  ];

  const guestRefunds = [
    {
      scenario: 'Host Cancellation',
      refund: '100% + ₹2,000 credit',
      notes: 'Full refund plus compensation credit',
    },
    {
      scenario: 'Major Property Issues',
      refund: '100%',
      notes: 'If property doesn\'t match listing',
    },
    {
      scenario: 'Emergency Situations',
      refund: 'Case by case',
      notes: 'Medical emergencies, natural disasters, etc.',
    },
  ];

  const hostProtection = [
    'Retain fees for justified cancellations',
    'Automatic rescheduling options',
    'Calendar blocking for maintenance',
    'Emergency cancellation support',
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <FaCalendarTimes className="text-5xl mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Cancellation Policy</h1>
            <p className="text-xl text-white/90">Understand your options if plans change.</p>
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Cancellation Policies</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {policies.map((policy, index) => (
              <div key={index} className="bg-white rounded-xl shadow-xl border-2 border-gray-100 overflow-hidden">
                <div className={`bg-${policy.color}-500 text-white p-6 text-center`}>
                  <h3 className="text-2xl font-bold mb-2">{policy.name}</h3>
                  <div className="text-4xl font-bold mb-2">{policy.refund}</div>
                  <div className="text-sm opacity-90">refund available</div>
                </div>
                <div className="p-6">
                  <div className="mb-4">
                    <div className="text-sm text-gray-500 mb-1">Cancellation Window</div>
                    <div className="font-semibold text-gray-900">{policy.timeframe}</div>
                  </div>
                  <p className="text-gray-600 mb-4">{policy.description}</p>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <div className="text-xs text-gray-500 mb-1">Best For</div>
                    <div className="font-semibold text-gray-700">{policy.bestFor}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guest Refunds */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Guest Refund Scenarios</h2>
            <div className="space-y-4">
              {guestRefunds.map((item, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">{item.scenario}</h3>
                    <p className="text-gray-600 text-sm">{item.notes}</p>
                  </div>
                  <div className="text-2xl font-bold text-primary-600">{item.refund}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Host Protection */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Host Protection</h2>
            <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <FaShieldAlt className="text-4xl text-primary-600" />
                <div>
                  <h3 className="font-bold text-gray-900 text-xl">Protected Revenue</h3>
                  <p className="text-gray-600">Hosts are protected against unjustified cancellations</p>
                </div>
              </div>
              <ul className="space-y-3">
                {hostProtection.map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-700">
                    <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">How to Cancel</h2>
          <div className="max-w-4xl mx-auto grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="font-bold text-gray-900 mb-2">Go to Bookings</h3>
              <p className="text-gray-600 text-sm">Access your booking dashboard</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="font-bold text-gray-900 mb-2">Select Booking</h3>
              <p className="text-gray-600 text-sm">Choose booking to cancel</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="font-bold text-gray-900 mb-2">Review Policy</h3>
              <p className="text-gray-600 text-sm">Check refund amount</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
              <h3 className="font-bold text-gray-900 mb-2">Confirm</h3>
              <p className="text-gray-600 text-sm">Complete cancellation</p>
            </div>
          </div>
        </div>
      </section>

      {/* Important Note */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-blue-50 border-2 border-blue-200 rounded-xl p-8">
            <div className="flex items-start gap-4">
              <FaInfoCircle className="text-3xl text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-blue-900 text-xl mb-3">Important Information</h3>
                <ul className="space-y-2 text-blue-800">
                  <li>• Cancellation policy is set by each individual host</li>
                  <li>• Policy is clearly displayed before booking</li>
                  <li>• Refunds are processed within 5-7 business days</li>
                  <li>• Service fees may be non-refundable</li>
                  <li>• Contact support for special circumstances</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Have Questions?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Our support team can help you understand cancellation policies and process refunds.
          </p>
          <a href="/help" className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Visit Help Center
          </a>
        </div>
      </section>
    </div>
  );
}
