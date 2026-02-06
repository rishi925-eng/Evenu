import { useState } from 'react';
import { FaFlag, FaExclamationTriangle } from 'react-icons/fa';

export default function Report() {
  const [formData, setFormData] = useState({
    type: 'safety',
    subject: '',
    description: '',
    urgency: 'medium',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Report submitted successfully. Our team will review it within 24 hours.');
  };

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-primary-600 to-purple-600 text-white py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <FaFlag className="text-5xl mx-auto mb-6" />
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Report an Issue</h1>
            <p className="text-xl text-white/90">Help us maintain a safe community by reporting concerns.</p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-lg">
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">Issue Type *</label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-600 outline-none"
                >
                  <option value="safety">Safety Concern</option>
                  <option value="property">Property Issue</option>
                  <option value="payment">Payment Problem</option>
                  <option value="behavior">Inappropriate Behavior</option>
                  <option value="fraud">Suspected Fraud</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">Subject *</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-600 outline-none"
                  placeholder="Brief description"
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">Description *</label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary-600 outline-none resize-none"
                  placeholder="Provide details about the issue..."
                />
              </div>

              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">Urgency Level</label>
                <div className="flex gap-4">
                  {['low', 'medium', 'high', 'urgent'].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setFormData({ ...formData, urgency: level })}
                      className={`flex-1 px-4 py-3 rounded-lg font-semibold capitalize ${
                        formData.urgency === level
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
              >
                Submit Report
              </button>
            </form>

            <div className="mt-8 bg-yellow-50 border-2 border-yellow-200 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <FaExclamationTriangle className="text-2xl text-yellow-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-yellow-900 mb-2">Emergency?</h3>
                  <p className="text-yellow-800 text-sm">
                    If you're in immediate danger, please contact local authorities first (dial 100), 
                    then contact our 24/7 safety hotline at +91 (800) 123-4567.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
