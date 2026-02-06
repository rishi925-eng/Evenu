import { useState, useEffect } from 'react';
import { FaChartLine, FaCalendar, FaClock, FaInfoCircle } from 'react-icons/fa';
import { getDynamicPricing } from '@/services/api';

export default function DynamicPricing({ spaceId, basePrice = 5000 }) {
  const [selectedDate, setSelectedDate] = useState('');
  const [duration, setDuration] = useState(4);
  const [eventType, setEventType] = useState('');
  const [dynamicPrice, setDynamicPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [priceFactors, setPriceFactors] = useState({
    demand: 0,
    season: 0,
    dayOfWeek: 0,
    duration: 0
  });

  const calculatePricing = async () => {
    if (!selectedDate || !eventType) return;
    
    setLoading(true);
    try {
      const result = await getDynamicPricing(spaceId, selectedDate, duration, eventType);
      
      if (result && result.finalPrice) {
        setDynamicPrice(result.finalPrice);
        setPriceFactors(result.factors || priceFactors);
      } else {
        // Fallback calculation
        const date = new Date(selectedDate);
        const dayOfWeek = date.getDay();
        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
        
        let multiplier = 1;
        if (isWeekend) multiplier += 0.3;
        if (duration > 6) multiplier += 0.15;
        if (eventType === 'wedding') multiplier += 0.2;
        
        const calculatedPrice = Math.round(basePrice * multiplier * duration);
        setDynamicPrice(calculatedPrice);
        
        setPriceFactors({
          demand: isWeekend ? 30 : 0,
          season: 0,
          dayOfWeek: isWeekend ? 30 : -10,
          duration: duration > 6 ? 15 : 0
        });
      }
    } catch (error) {
      console.error('Pricing error:', error);
      setDynamicPrice(basePrice * duration);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedDate && eventType) {
      calculatePricing();
    }
  }, [selectedDate, duration, eventType]);

  const totalAdjustment = Object.values(priceFactors).reduce((a, b) => a + b, 0);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <FaChartLine className="text-green-600 text-xl" />
        <h3 className="text-xl font-bold text-gray-900">Dynamic Pricing</h3>
      </div>
      
      <p className="text-sm text-gray-600 mb-6">
        Get real-time pricing based on demand, date, and event type
      </p>
      
      <div className="space-y-4 mb-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            <FaCalendar className="inline mr-2" />
            Event Date
          </label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            <FaClock className="inline mr-2" />
            Duration: {duration} hours
          </label>
          <input
            type="range"
            min="2"
            max="12"
            value={duration}
            onChange={(e) => setDuration(parseInt(e.target.value))}
            className="w-full"
          />
        </div>
        
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Event Type
          </label>
          <select
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select event type</option>
            <option value="birthday">Birthday Party</option>
            <option value="wedding">Wedding</option>
            <option value="corporate">Corporate Event</option>
            <option value="social">Social Gathering</option>
            <option value="workshop">Workshop</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-sm text-gray-600">Calculating best price...</p>
        </div>
      ) : dynamicPrice ? (
        <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-xl p-6 border-2 border-blue-200">
          <div className="text-center mb-4">
            <div className="text-sm text-gray-600 mb-1">Estimated Total Cost</div>
            <div className="text-4xl font-extrabold text-gray-900">
              ₹{dynamicPrice.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Base: ₹{basePrice}/hr × {duration} hrs
            </div>
          </div>
          
          <div className="border-t border-blue-200 pt-4 mt-4">
            <div className="flex items-center gap-2 mb-3">
              <FaInfoCircle className="text-blue-600" />
              <span className="text-sm font-semibold text-gray-700">Price Factors</span>
            </div>
            
            <div className="space-y-2">
              {priceFactors.demand !== 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Demand Adjustment</span>
                  <span className={`font-semibold ${priceFactors.demand > 0 ? 'text-orange-600' : 'text-green-600'}`}>
                    {priceFactors.demand > 0 ? '+' : ''}{priceFactors.demand}%
                  </span>
                </div>
              )}
              
              {priceFactors.dayOfWeek !== 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Day of Week</span>
                  <span className={`font-semibold ${priceFactors.dayOfWeek > 0 ? 'text-orange-600' : 'text-green-600'}`}>
                    {priceFactors.dayOfWeek > 0 ? '+' : ''}{priceFactors.dayOfWeek}%
                  </span>
                </div>
              )}
              
              {priceFactors.duration !== 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Duration Bonus</span>
                  <span className={`font-semibold ${priceFactors.duration > 0 ? 'text-orange-600' : 'text-green-600'}`}>
                    {priceFactors.duration > 0 ? '+' : ''}{priceFactors.duration}%
                  </span>
                </div>
              )}
              
              <div className="flex justify-between text-sm font-bold pt-2 border-t border-blue-200">
                <span className="text-gray-700">Total Adjustment</span>
                <span className={`${totalAdjustment > 0 ? 'text-orange-600' : totalAdjustment < 0 ? 'text-green-600' : 'text-gray-600'}`}>
                  {totalAdjustment > 0 ? '+' : ''}{totalAdjustment}%
                </span>
              </div>
            </div>
          </div>
          
          <div className="mt-4 bg-blue-100 rounded-lg p-3 text-center">
            <p className="text-xs text-blue-800">
              💡 Prices update in real-time based on demand and availability
            </p>
          </div>
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          <FaChartLine className="text-4xl mx-auto mb-2 opacity-30" />
          <p className="text-sm">Select date and event type to see pricing</p>
        </div>
      )}
    </div>
  );
}
