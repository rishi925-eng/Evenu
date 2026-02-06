import { useState } from 'react';
import { FaGift, FaCreditCard, FaEnvelope, FaCheck, FaStar, FaHeart } from 'react-icons/fa';

export default function GiftCards() {
  const [selectedAmount, setSelectedAmount] = useState(5000);
  const [customAmount, setCustomAmount] = useState('');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [selectedDesign, setSelectedDesign] = useState('wedding');

  const amounts = [2000, 5000, 10000, 15000, 25000, 50000];

  const designs = [
    { id: 'wedding', name: 'Wedding Celebration', emoji: '💒', color: 'from-pink-400 to-purple-500' },
    { id: 'birthday', name: 'Birthday Party', emoji: '🎂', color: 'from-blue-400 to-purple-500' },
    { id: 'corporate', name: 'Corporate Event', emoji: '🏢', color: 'from-gray-400 to-blue-500' },
    { id: 'celebration', name: 'General Celebration', emoji: '🎉', color: 'from-yellow-400 to-red-500' },
  ];

  const features = [
    { icon: FaGift, title: 'Perfect Gift', description: 'Give the gift of unforgettable events' },
    { icon: FaCreditCard, title: 'Easy to Use', description: 'Redeem instantly on any booking' },
    { icon: FaEnvelope, title: 'Instant Delivery', description: 'Sent directly to recipient\'s email' },
    { icon: FaCheck, title: 'No Expiry', description: 'Valid for 2 years from purchase' },
  ];

  const handlePurchase = (e) => {
    e.preventDefault();
    alert(`Gift card purchased successfully!\nAmount: ₹${customAmount || selectedAmount}\nSent to: ${recipientEmail}`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6">
              <FaGift className="text-4xl" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Gift Cards</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Give the gift of memorable events. Perfect for any celebration!
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-4">
                  <feature.icon className="text-2xl" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Purchase Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12">
            {/* Left: Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Purchase Gift Card</h2>
              <form onSubmit={handlePurchase} className="space-y-6">
                {/* Amount Selection */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-3">Select Amount</label>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    {amounts.map((amount) => (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => {
                          setSelectedAmount(amount);
                          setCustomAmount('');
                        }}
                        className={`p-4 rounded-lg border-2 font-semibold transition-all ${
                          selectedAmount === amount && !customAmount
                            ? 'border-primary-600 bg-primary-50 text-primary-600'
                            : 'border-gray-200 bg-white text-gray-700 hover:border-primary-300'
                        }`}
                      >
                        ₹{amount.toLocaleString()}
                      </button>
                    ))}
                  </div>
                  <input
                    type="number"
                    placeholder="Custom amount (min ₹1000)"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-600 focus:ring-2 focus:ring-primary-200 outline-none"
                  />
                </div>

                {/* Design Selection */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-3">Choose Design</label>
                  <div className="grid grid-cols-2 gap-4">
                    {designs.map((design) => (
                      <button
                        key={design.id}
                        type="button"
                        onClick={() => setSelectedDesign(design.id)}
                        className={`p-4 rounded-lg border-2 transition-all ${
                          selectedDesign === design.id
                            ? 'border-primary-600 bg-primary-50'
                            : 'border-gray-200 bg-white hover:border-primary-300'
                        }`}
                      >
                        <div className={`text-4xl mb-2 bg-gradient-to-br ${design.color} w-16 h-16 rounded-lg flex items-center justify-center mx-auto`}>
                          {design.emoji}
                        </div>
                        <div className="font-semibold text-gray-900 text-sm">{design.name}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recipient Details */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Recipient Email *</label>
                  <input
                    type="email"
                    required
                    value={recipientEmail}
                    onChange={(e) => setRecipientEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-600 focus:ring-2 focus:ring-primary-200 outline-none"
                    placeholder="recipient@email.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-600 focus:ring-2 focus:ring-primary-200 outline-none"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Personal Message (Optional)</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-600 focus:ring-2 focus:ring-primary-200 outline-none resize-none"
                    placeholder="Write a personal message..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors flex items-center justify-center gap-2"
                >
                  <FaGift /> Purchase Gift Card - ₹{(customAmount || selectedAmount).toLocaleString()}
                </button>
              </form>
            </div>

            {/* Right: Preview */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Preview</h2>
              <div className="bg-white rounded-2xl shadow-2xl p-8 border-4 border-gray-100">
                <div className={`bg-gradient-to-br ${designs.find(d => d.id === selectedDesign)?.color} rounded-xl p-8 text-white mb-6`}>
                  <div className="text-center mb-6">
                    <div className="text-6xl mb-4">{designs.find(d => d.id === selectedDesign)?.emoji}</div>
                    <div className="text-sm font-semibold mb-2 opacity-90">EVENUO GIFT CARD</div>
                    <div className="text-5xl font-bold mb-2">₹{(customAmount || selectedAmount).toLocaleString()}</div>
                    <div className="text-sm opacity-75">{designs.find(d => d.id === selectedDesign)?.name}</div>
                  </div>
                </div>
                
                <div className="space-y-4 mb-6">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-500 mb-1">To:</div>
                    <div className="font-semibold text-gray-900">{recipientEmail || 'recipient@email.com'}</div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-500 mb-1">From:</div>
                    <div className="font-semibold text-gray-900">{senderName || 'Your Name'}</div>
                  </div>
                  {message && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="text-sm text-gray-500 mb-1">Message:</div>
                      <div className="text-gray-700 italic">"{message}"</div>
                    </div>
                  )}
                </div>

                <div className="bg-primary-50 p-4 rounded-lg text-sm">
                  <div className="flex items-center gap-2 text-primary-700 mb-2">
                    <FaCheck className="text-green-500" />
                    <span className="font-semibold">Valid for 2 years</span>
                  </div>
                  <div className="flex items-center gap-2 text-primary-700">
                    <FaCheck className="text-green-500" />
                    <span className="font-semibold">Redeemable on any booking</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
                <h3 className="font-bold text-gray-900 mb-2">Purchase</h3>
                <p className="text-gray-600 text-sm">Choose amount and design, then checkout securely</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
                <h3 className="font-bold text-gray-900 mb-2">Deliver</h3>
                <p className="text-gray-600 text-sm">Recipient gets email instantly with gift card code</p>
              </div>
              <div>
                <div className="w-16 h-16 bg-primary-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
                <h3 className="font-bold text-gray-900 mb-2">Redeem</h3>
                <p className="text-gray-600 text-sm">Use code at checkout on any event space booking</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Frequently Asked Questions</h2>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-2">How long are gift cards valid?</h3>
                <p className="text-gray-600">All gift cards are valid for 2 years from the date of purchase.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-2">Can I use multiple gift cards on one booking?</h3>
                <p className="text-gray-600">Yes! You can combine multiple gift cards to pay for a single booking.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-2">Are gift cards refundable?</h3>
                <p className="text-gray-600">Gift cards are non-refundable once purchased, but can be transferred to others.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-2">What happens if my booking costs less than the gift card value?</h3>
                <p className="text-gray-600">The remaining balance stays on your gift card for future bookings.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Perfect for Any Occasion</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Weddings, birthdays, corporate events - give the gift of unforgettable experiences.
          </p>
          <div className="flex justify-center gap-4">
            <div className="bg-white/20 px-6 py-3 rounded-lg backdrop-blur-sm">💒 Weddings</div>
            <div className="bg-white/20 px-6 py-3 rounded-lg backdrop-blur-sm">🎂 Birthdays</div>
            <div className="bg-white/20 px-6 py-3 rounded-lg backdrop-blur-sm">🏢 Corporate</div>
            <div className="bg-white/20 px-6 py-3 rounded-lg backdrop-blur-sm">🎉 Parties</div>
          </div>
        </div>
      </section>
    </div>
  );
}
