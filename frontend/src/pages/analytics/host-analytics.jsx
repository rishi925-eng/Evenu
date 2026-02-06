import React, { useEffect, useState } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { FiTrendingUp, FiDollarSign, FiCalendar, FiStar, FiUsers } from 'react-icons/fi';
import api from '../../services/api';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement);

const HostAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [period, setPeriod] = useState('month');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAnalytics();
  }, [period]);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/api/analytics/host?period=${period}`);
      setAnalytics(response.data.analytics);
    } catch (error) {
      console.error('Load analytics error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!analytics) return null;

  const { overview, listings, guests, timelines } = analytics;

  // Revenue timeline chart
  const revenueChartData = {
    labels: timelines.revenue.map(t => new Date(t.date).toLocaleDateString()),
    datasets: [
      {
        label: 'Revenue',
        data: timelines.revenue.map(t => t.revenue),
        borderColor: 'rgb(79, 70, 229)',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        tension: 0.4
      }
    ]
  };

  // Bookings timeline chart
  const bookingsChartData = {
    labels: timelines.bookings.map(t => new Date(t.date).toLocaleDateString()),
    datasets: [
      {
        label: 'Total Bookings',
        data: timelines.bookings.map(t => t.count),
        backgroundColor: 'rgba(79, 70, 229, 0.8)'
      },
      {
        label: 'Confirmed',
        data: timelines.bookings.map(t => t.confirmed),
        backgroundColor: 'rgba(16, 185, 129, 0.8)'
      }
    ]
  };

  // Booking status doughnut
  const bookingStatusData = {
    labels: ['Confirmed', 'Cancelled', 'Completed'],
    datasets: [
      {
        data: [overview.confirmedBookings, overview.cancelledBookings, overview.completedBookings],
        backgroundColor: ['#10B981', '#EF4444', '#6366F1']
      }
    ]
  };

  return (
    <div className="space-y-6 p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="week">Last Week</option>
          <option value="month">Last Month</option>
          <option value="year">Last Year</option>
          <option value="all">All Time</option>
        </select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <StatCard
          icon={<FiDollarSign />}
          title="Total Revenue"
          value={`₹${overview.totalRevenue.toLocaleString()}`}
          color="bg-green-500"
        />
        <StatCard
          icon={<FiCalendar />}
          title="Total Bookings"
          value={overview.totalBookings}
          color="bg-blue-500"
        />
        <StatCard
          icon={<FiTrendingUp />}
          title="Occupancy Rate"
          value={`${overview.occupancyRate}%`}
          color="bg-purple-500"
        />
        <StatCard
          icon={<FiStar />}
          title="Average Rating"
          value={overview.avgRating}
          color="bg-yellow-500"
        />
        <StatCard
          icon={<FiUsers />}
          title="Total Guests"
          value={guests.total}
          color="bg-indigo-500"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Revenue Trend</h2>
          <Line data={revenueChartData} options={{ responsive: true, maintainAspectRatio: true }} />
        </div>

        {/* Bookings Chart */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Bookings Trend</h2>
          <Bar data={bookingsChartData} options={{ responsive: true, maintainAspectRatio: true }} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Booking Status */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Booking Status</h2>
          <Doughnut data={bookingStatusData} options={{ responsive: true, maintainAspectRatio: true }} />
        </div>

        {/* Guest Demographics */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Guest Demographics</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Guests</span>
              <span className="font-semibold">{guests.total}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">New Guests</span>
              <span className="font-semibold text-green-600">{guests.newGuests}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Returning Guests</span>
              <span className="font-semibold text-blue-600">{guests.returningGuests}</span>
            </div>
          </div>
        </div>

        {/* Listings Overview */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4">Listings Overview</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Total Listings</span>
              <span className="font-semibold">{listings.total}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Active Listings</span>
              <span className="font-semibold text-green-600">{listings.active}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Avg. Booking Value</span>
              <span className="font-semibold">₹{overview.avgBookingValue.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Listing Performance */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Listing Performance</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Listing</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Bookings</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Revenue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Avg. Rating</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {listings.performance.map((listing, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {listing.title}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {listing.bookings}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    ₹{listing.revenue.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {listing.avgRating.toFixed(1)} ⭐
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, title, value, color }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
      <div className="flex items-center space-x-4">
        <div className={`p-3 rounded-full ${color} text-white`}>
          {icon}
        </div>
        <div>
          <p className="text-sm text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  );
};

export default HostAnalytics;
