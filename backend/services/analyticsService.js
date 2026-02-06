const Booking = require('../models/Booking');
const Home = require('../models/Home');
const User = require('../models/User');
const Review = require('../models/Review');
const Payout = require('../models/Payout');
const { cacheService } = require('./cacheService');

// Get host analytics
const getHostAnalytics = async (hostId, period = 'month') => {
  try {
    const cacheKey = `analytics:host:${hostId}:${period}`;
    
    // Try cache first
    const cached = await cacheService.get(cacheKey);
    if (cached) return cached;

    const now = new Date();
    let startDate;

    switch (period) {
      case 'week':
        startDate = new Date(now.setDate(now.getDate() - 7));
        break;
      case 'month':
        startDate = new Date(now.setMonth(now.getMonth() - 1));
        break;
      case 'year':
        startDate = new Date(now.setFullYear(now.getFullYear() - 1));
        break;
      case 'all':
        startDate = new Date(0);
        break;
      default:
        startDate = new Date(now.setMonth(now.getMonth() - 1));
    }

    // Get all listings for this host
    const listings = await Home.find({ hostId });
    const listingIds = listings.map(l => l._id);

    // Booking statistics
    const bookings = await Booking.find({
      listingId: { $in: listingIds },
      createdAt: { $gte: startDate }
    });

    const totalBookings = bookings.length;
    const confirmedBookings = bookings.filter(b => b.status === 'confirmed').length;
    const cancelledBookings = bookings.filter(b => b.status === 'cancelled').length;
    const completedBookings = bookings.filter(b => b.status === 'completed').length;

    // Revenue statistics
    const totalRevenue = bookings
      .filter(b => ['confirmed', 'completed'].includes(b.status))
      .reduce((sum, b) => sum + (b.totalPrice || 0), 0);

    const avgBookingValue = totalBookings > 0 ? totalRevenue / totalBookings : 0;

    // Occupancy rate
    const totalDays = Math.ceil((new Date() - startDate) / (1000 * 60 * 60 * 24));
    const bookedDays = bookings
      .filter(b => b.status === 'confirmed' || b.status === 'completed')
      .reduce((sum, b) => {
        const days = Math.ceil(
          (new Date(b.checkOutDate) - new Date(b.checkInDate)) / (1000 * 60 * 60 * 24)
        );
        return sum + days;
      }, 0);

    const occupancyRate = ((bookedDays / (totalDays * listings.length)) * 100).toFixed(2);

    // Reviews statistics
    const reviews = await Review.find({
      listingId: { $in: listingIds },
      createdAt: { $gte: startDate }
    });

    const avgRating = reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(2)
      : 0;

    // Listing performance
    const listingPerformance = await Promise.all(
      listings.map(async (listing) => {
        const listingBookings = bookings.filter(
          b => b.listingId.toString() === listing._id.toString()
        );
        const listingRevenue = listingBookings
          .filter(b => ['confirmed', 'completed'].includes(b.status))
          .reduce((sum, b) => sum + (b.totalPrice || 0), 0);

        return {
          listingId: listing._id,
          title: listing.title,
          bookings: listingBookings.length,
          revenue: listingRevenue,
          avgRating: listing.rating || 0
        };
      })
    );

    // Guest demographics
    const guestIds = [...new Set(bookings.map(b => b.guestId))];
    const guests = await User.find({ _id: { $in: guestIds } });
    
    const guestDemographics = {
      total: guests.length,
      newGuests: guests.filter(g => g.createdAt >= startDate).length,
      returningGuests: guests.filter(g => g.createdAt < startDate).length
    };

    // Booking timeline data
    const bookingTimeline = await generateBookingTimeline(bookings, startDate, period);

    // Revenue timeline
    const revenueTimeline = await generateRevenueTimeline(bookings, startDate, period);

    const analytics = {
      period,
      overview: {
        totalBookings,
        confirmedBookings,
        cancelledBookings,
        completedBookings,
        totalRevenue,
        avgBookingValue,
        occupancyRate,
        avgRating,
        totalReviews: reviews.length
      },
      listings: {
        total: listings.length,
        active: listings.filter(l => l.isAvailable).length,
        performance: listingPerformance
      },
      guests: guestDemographics,
      timelines: {
        bookings: bookingTimeline,
        revenue: revenueTimeline
      }
    };

    // Cache for 1 hour
    await cacheService.set(cacheKey, analytics, 3600);

    return analytics;
  } catch (error) {
    console.error('Get host analytics error:', error);
    throw error;
  }
};

// Generate booking timeline
const generateBookingTimeline = async (bookings, startDate, period) => {
  const timeline = [];
  const now = new Date();

  let interval, format;
  switch (period) {
    case 'week':
      interval = 1; // days
      format = 'day';
      break;
    case 'month':
      interval = 1; // days
      format = 'day';
      break;
    case 'year':
      interval = 30; // months
      format = 'month';
      break;
    default:
      interval = 1;
      format = 'day';
  }

  const current = new Date(startDate);
  while (current <= now) {
    const nextDate = new Date(current);
    if (format === 'month') {
      nextDate.setMonth(nextDate.getMonth() + 1);
    } else {
      nextDate.setDate(nextDate.getDate() + interval);
    }

    const periodBookings = bookings.filter(
      b => new Date(b.createdAt) >= current && new Date(b.createdAt) < nextDate
    );

    timeline.push({
      date: current.toISOString().split('T')[0],
      count: periodBookings.length,
      confirmed: periodBookings.filter(b => b.status === 'confirmed').length
    });

    current.setTime(nextDate.getTime());
  }

  return timeline;
};

// Generate revenue timeline
const generateRevenueTimeline = async (bookings, startDate, period) => {
  const timeline = [];
  const now = new Date();

  let interval, format;
  switch (period) {
    case 'week':
    case 'month':
      interval = 1;
      format = 'day';
      break;
    case 'year':
      interval = 30;
      format = 'month';
      break;
    default:
      interval = 1;
      format = 'day';
  }

  const current = new Date(startDate);
  while (current <= now) {
    const nextDate = new Date(current);
    if (format === 'month') {
      nextDate.setMonth(nextDate.getMonth() + 1);
    } else {
      nextDate.setDate(nextDate.getDate() + interval);
    }

    const periodBookings = bookings.filter(
      b => new Date(b.createdAt) >= current && new Date(b.createdAt) < nextDate
    );

    const revenue = periodBookings
      .filter(b => ['confirmed', 'completed'].includes(b.status))
      .reduce((sum, b) => sum + (b.totalPrice || 0), 0);

    timeline.push({
      date: current.toISOString().split('T')[0],
      revenue
    });

    current.setTime(nextDate.getTime());
  }

  return timeline;
};

// Get platform analytics (admin)
const getPlatformAnalytics = async (period = 'month') => {
  try {
    const cacheKey = `analytics:platform:${period}`;
    
    const cached = await cacheService.get(cacheKey);
    if (cached) return cached;

    const now = new Date();
    let startDate;

    switch (period) {
      case 'week':
        startDate = new Date(now.setDate(now.getDate() - 7));
        break;
      case 'month':
        startDate = new Date(now.setMonth(now.getMonth() - 1));
        break;
      case 'year':
        startDate = new Date(now.setFullYear(now.getFullYear() - 1));
        break;
      default:
        startDate = new Date(now.setMonth(now.getMonth() - 1));
    }

    // User statistics
    const totalUsers = await User.countDocuments();
    const newUsers = await User.countDocuments({ createdAt: { $gte: startDate } });
    const hosts = await User.countDocuments({ isHost: true });
    const guests = totalUsers - hosts;

    // Listing statistics
    const totalListings = await Home.countDocuments();
    const activeListings = await Home.countDocuments({ isAvailable: true });
    const newListings = await Home.countDocuments({ createdAt: { $gte: startDate } });

    // Booking statistics
    const totalBookings = await Booking.countDocuments({ createdAt: { $gte: startDate } });
    const confirmedBookings = await Booking.countDocuments({
      createdAt: { $gte: startDate },
      status: 'confirmed'
    });

    // Revenue statistics
    const bookings = await Booking.find({
      createdAt: { $gte: startDate },
      status: { $in: ['confirmed', 'completed'] }
    });

    const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);
    const platformFee = totalRevenue * 0.15; // 15% platform fee

    // Payout statistics
    const payouts = await Payout.find({ createdAt: { $gte: startDate } });
    const totalPayouts = payouts.reduce((sum, p) => sum + p.netAmount, 0);

    const analytics = {
      period,
      users: {
        total: totalUsers,
        new: newUsers,
        hosts,
        guests
      },
      listings: {
        total: totalListings,
        active: activeListings,
        new: newListings
      },
      bookings: {
        total: totalBookings,
        confirmed: confirmedBookings,
        conversionRate: ((confirmedBookings / totalBookings) * 100).toFixed(2)
      },
      revenue: {
        total: totalRevenue,
        platformFee,
        payouts: totalPayouts,
        netRevenue: platformFee
      }
    };

    await cacheService.set(cacheKey, analytics, 3600);

    return analytics;
  } catch (error) {
    console.error('Get platform analytics error:', error);
    throw error;
  }
};

module.exports = {
  getHostAnalytics,
  getPlatformAnalytics,
  generateBookingTimeline,
  generateRevenueTimeline
};
