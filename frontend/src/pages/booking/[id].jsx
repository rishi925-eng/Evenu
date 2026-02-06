import { useState } from 'react';
import { useRouter } from 'next/router';
import DatePicker from 'react-datepicker';
import { toast } from 'react-toastify';
import { createBooking, processPayment } from '@/services/api';
import RiskScore from '@/components/ai/RiskScore';

export default function Booking() {
  const router = useRouter();
  const { id } = router.query;
  
  const [date, setDate] = useState(null);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [eventType, setEventType] = useState('');
  const [guests, setGuests] = useState('');
  const [loading, setLoading] = useState(false);

  const handleBooking = async () => {
    if (!date || !startTime || !endTime || !eventType) {
      toast.error('Please fill all required fields');
      return;
    }
    
    setLoading(true);
    try {
      const bookingData = {
        home_id: id,
        date,
        start_time: startTime,
        end_time: endTime,
        event_type: eventType,
        guests
      };
      
      const result = await createBooking(bookingData);
      
      // Process payment
      await processPayment(result.booking_id, result.total_price);
      
      toast.success('Booking confirmed!');
      router.push('/dashboard');
    } catch (error) {
      toast.error('Booking failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-4xl font-bold mb-8">Complete Your Booking</h1>
      
      <div className="card">
        <div className="space-y-6">
          <div>
            <label className="block font-semibold mb-2">Event Date *</label>
            <DatePicker
              selected={date}
              onChange={setDate}
              minDate={new Date()}
              className="w-full px-4 py-2 border rounded-lg"
              placeholderText="Select date"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-2">Start Time *</label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block font-semibold mb-2">End Time *</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
          </div>
          
          <div>
            <label className="block font-semibold mb-2">Event Type *</label>
            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
            >
              <option value="">Select event type</option>
              <option value="birthday">Birthday Party</option>
              <option value="wedding">Wedding</option>
              <option value="corporate">Corporate Event</option>
              <option value="workshop">Workshop</option>
            </select>
          </div>
          
          <div>
            <label className="block font-semibold mb-2">Number of Guests</label>
            <input
              type="number"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              placeholder="Expected guests"
              className="w-full px-4 py-2 border rounded-lg"
            />
          </div>
          
          {/* AI Risk Score */}
          {eventType && guests && (
            <RiskScore 
              bookingData={{
                eventType,
                guestCount: parseInt(guests),
                isNewUser: false,
                hasDeposit: true,
                avgRating: 4.5
              }}
              showDetails={true}
            />
          )}
          
          <div className="bg-blue-50 p-4 rounded-lg">\n            <h3 className="font-bold mb-2">Booking Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Base Price</span>
                <span>₹5,000/hr</span>
              </div>
              <div className="flex justify-between">
                <span>Service Fee</span>
                <span>₹500</span>
              </div>
              <div className="flex justify-between font-bold text-lg border-t pt-2">
                <span>Total</span>
                <span>₹5,500</span>
              </div>
            </div>
          </div>
          
          <button
            onClick={handleBooking}
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? 'Processing...' : 'Confirm & Pay'}
          </button>
        </div>
      </div>
    </div>
  );
}
