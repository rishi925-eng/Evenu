import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { getMyListings, updateListing, deleteListing } from '@/services/api';
import { FaPlus, FaEdit, FaTrash, FaEye, FaToggleOn, FaToggleOff } from 'react-icons/fa';

export default function HostDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [listings, setListings] = useState([]);
  const [stats, setStats] = useState({
    total_listings: 0,
    active_listings: 0,
    total_bookings: 0,
    pending_bookings: 0,
    total_earnings: 0,
    this_month_earnings: 0
  });

  useEffect(() => {
    fetchHostData();
  }, []);

  const fetchHostData = async () => {
    setLoading(true);
    try {
      // Fetch listings
      const listingsData = await getMyListings();
      setListings(listingsData || []);
      
      // Calculate stats
      const activeListings = listingsData?.filter(l => l.status === 'active').length || 0;
      setStats({
        total_listings: listingsData?.length || 0,
        active_listings: activeListings,
        total_bookings: 23,
        pending_bookings: 3,
        total_earnings: 125000,
        this_month_earnings: 45000
      });
    } catch (error) {
      console.error('Error fetching host data:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleListingStatus = async (id, currentStatus) => {
    try {
      const newStatus = currentStatus === 'active' ? 'inactive' : 'active';
      await updateListing(id, { status: newStatus });
      fetchHostData();
    } catch (error) {
      console.error('Error updating listing:', error);
      alert('Failed to update listing status');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this listing?')) return;
    
    try {
      await deleteListing(id);
      fetchHostData();
    } catch (error) {
      console.error('Error deleting listing:', error);
      alert('Failed to delete listing');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold">Host Dashboard</h1>
            <p className="text-gray-600 mt-2">Manage your listings and track performance</p>
          </div>
          <button
            onClick={() => router.push('/create-listing')}
            className="btn-primary flex items-center gap-2"
          >
            <FaPlus />
            Add New Listing
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-gray-600 text-sm mb-2">Total Listings</div>
            <div className="text-3xl font-bold text-primary">{stats.total_listings}</div>
            <div className="text-sm text-gray-500 mt-1">{stats.active_listings} active</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-gray-600 text-sm mb-2">Total Bookings</div>
            <div className="text-3xl font-bold text-green-600">{stats.total_bookings}</div>
            <div className="text-sm text-gray-500 mt-1">{stats.pending_bookings} pending</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-gray-600 text-sm mb-2">Total Earnings</div>
            <div className="text-3xl font-bold text-purple-600">₹{stats.total_earnings.toLocaleString()}</div>
            <div className="text-sm text-gray-500 mt-1">All time</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-gray-600 text-sm mb-2">This Month</div>
            <div className="text-3xl font-bold text-blue-600">₹{stats.this_month_earnings.toLocaleString()}</div>
            <div className="text-sm text-green-500 mt-1">+28% from last month</div>
          </div>
        </div>

        {/* Listings Table */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b">
            <h2 className="text-2xl font-bold">My Listings</h2>
          </div>

          {listings.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-gray-400 mb-4">
                <FaPlus className="text-6xl mx-auto mb-4" />
              </div>
              <h3 className="text-xl font-bold mb-2">No listings yet</h3>
              <p className="text-gray-600 mb-6">Create your first listing to start earning</p>
              <button
                onClick={() => router.push('/create-listing')}
                className="btn-primary"
              >
                Create Listing
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Property</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">City</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Capacity</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price/Hr</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {listings.map((listing) => (
                    <tr key={listing.home_id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="font-medium">{listing.title}</div>
                        <div className="text-sm text-gray-500">{listing.address}</div>
                      </td>
                      <td className="px-6 py-4 text-sm">{listing.city}</td>
                      <td className="px-6 py-4 text-sm">{listing.capacity} guests</td>
                      <td className="px-6 py-4 text-sm font-medium">₹{listing.price_per_hr}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          listing.status === 'active' 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {listing.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => router.push(`/listing/${listing.home_id}`)}
                            className="p-2 hover:bg-blue-100 rounded transition"
                            title="View"
                          >
                            <FaEye className="text-blue-600" />
                          </button>
                          <button
                            onClick={() => router.push(`/edit-listing/${listing.home_id}`)}
                            className="p-2 hover:bg-purple-100 rounded transition"
                            title="Edit"
                          >
                            <FaEdit className="text-purple-600" />
                          </button>
                          <button
                            onClick={() => toggleListingStatus(listing.home_id, listing.status)}
                            className="p-2 hover:bg-yellow-100 rounded transition"
                            title="Toggle Status"
                          >
                            {listing.status === 'active' ? (
                              <FaToggleOn className="text-green-600" />
                            ) : (
                              <FaToggleOff className="text-gray-600" />
                            )}
                          </button>
                          <button
                            onClick={() => handleDelete(listing.home_id)}
                            className="p-2 hover:bg-red-100 rounded transition"
                            title="Delete"
                          >
                            <FaTrash className="text-red-600" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
