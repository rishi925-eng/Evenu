import { FaCreditCard, FaMobile, FaUniversity, FaShieldAlt, FaLock } from 'react-icons/fa';

export default function Payments() {
  const methods = [
    { icon: FaCreditCard, name: 'Credit/Debit Cards', supported: 'Visa, Mastercard, RuPay, Amex' },
    { icon: FaMobile, name: 'UPI & Wallets', supported: 'GPay, PhonePe, Paytm, Amazon Pay' },
    { icon: FaUniversity, name: 'Net Banking', supported: 'All major Indian banks' },
    { icon: FaCreditCard, name: 'EMI Options', supported: '3, 6, 9, 12 months (for orders above ₹10,000)' },
  ];

  const security = [
    'PCI-DSS Level 1 compliant',
    '256-bit SSL encryption',
    'Two-factor authentication',
    'Fraud detection algorithms',
    'Secure escrow system',
    'No card details stored',
  ];

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <FaCreditCard className="text-5xl mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Payment Options</h1>
            <p className="text-xl text-white/90">Secure, fast, and convenient payment methods.</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Accepted Payment Methods</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {methods.map((method, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <method.icon className="text-4xl text-primary-600 mb-4" />
                <h3 className="font-bold text-gray-900 text-xl mb-2">{method.name}</h3>
                <p className="text-gray-600">{method.supported}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center flex items-center justify-center gap-3">
              <FaShieldAlt className="text-primary-600" /> Payment Security
            </h2>
            <div className="bg-white p-8 rounded-xl shadow-lg">
              <ul className="grid md:grid-cols-2 gap-4">
                {security.map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-gray-700">
                    <FaLock className="text-green-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Safe & Secure Payments</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Your payment information is always protected with industry-leading security.
          </p>
        </div>
      </section>
    </div>
  );
}
