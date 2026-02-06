import { FaChartLine, FaHome, FaCalendarCheck, FaRupeeSign } from 'react-icons/fa';

export default function HostStats({ stats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
        <FaHome className="text-3xl mb-2" />
        <div className="text-2xl font-bold">{stats.total_listings || 0}</div>
        <div className="text-sm opacity-90">Total Listings</div>
      </div>
      
      <div className="card bg-gradient-to-br from-green-500 to-green-600 text-white">
        <FaCalendarCheck className="text-3xl mb-2" />
        <div className="text-2xl font-bold">{stats.total_bookings || 0}</div>
        <div className="text-sm opacity-90">Total Bookings</div>
      </div>
      
      <div className="card bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
        <FaChartLine className="text-3xl mb-2" />
        <div className="text-2xl font-bold">{stats.pending_bookings || 0}</div>
        <div className="text-sm opacity-90">Pending Requests</div>
      </div>
      
      <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
        <FaRupeeSign className="text-3xl mb-2" />
        <div className="text-2xl font-bold">₹{stats.total_earnings || 0}</div>
        <div className="text-sm opacity-90">Total Earnings</div>
      </div>
    </div>
  );
}
