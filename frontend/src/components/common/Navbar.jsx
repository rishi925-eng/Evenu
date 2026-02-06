import Link from 'next/link';
import { FaBars, FaUser, FaSignOutAlt, FaTimes, FaSearch, FaHome, FaChartLine, FaBell, FaHeart, FaRocket } from 'react-icons/fa';
import { useAuth } from '@/context/AuthContext';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const { user, logout, isAuthenticated, isHost } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
      scrolled ? 'shadow-lg' : 'shadow-sm'
    }`}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow">
              <FaHome className="text-white text-lg" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">
              Evenuo
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link 
              href="/search" 
              className="text-gray-700 hover:text-cyan-600 font-medium transition-colors"
            >
              Search Spaces
            </Link>

            <Link 
              href="/become-host" 
              className="text-gray-700 hover:text-cyan-600 font-medium transition-colors"
            >
              Become a Host
            </Link>

            {isAuthenticated && isHost && (
              <>
                <Link 
                  href="/host-dashboard" 
                  className="text-gray-700 hover:text-primary-600 font-medium transition-colors px-3"
                >
                  Dashboard
                </Link>
                <Link 
                  href="/create-listing" 
                  className="text-gray-700 hover:text-primary-600 font-medium transition-colors px-3"
                >
                  List Space
                </Link>
              </>
            )}

            {isAuthenticated && !isHost && (
              <>
                <Link 
                  href="/guest-dashboard" 
                  className="text-gray-700 hover:text-primary-600 font-medium transition-colors px-3"
                >
                  Dashboard
                </Link>
                <Link 
                  href="/my-bookings" 
                  className="text-gray-700 hover:text-primary-600 font-medium transition-colors px-3"
                >
                  My Bookings
                </Link>
              </>
            )}

            {!isAuthenticated && (
              <Link 
                href="/become-host" 
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors px-3"
              >
                Become a Host
              </Link>
            )}
          </div>
          
          {/* Right Section */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <>
                {/* Notifications */}
                <button className="relative p-2 text-gray-600 hover:text-primary-600 transition-colors">
                  <FaBell size={20} />
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>

                {/* User Menu */}
                <div className="hidden md:flex items-center gap-3 px-4 py-2 rounded-xl bg-gradient-to-r from-primary-50 to-purple-50 border border-primary-200">
                  <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-semibold text-gray-900">{user?.name}</span>
                </div>

                <button
                  onClick={logout}
                  className="hidden md:flex items-center gap-2 bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-200"
                >
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link 
                href="/login" 
                className="hidden md:flex items-center gap-2 bg-gradient-to-r from-primary-500 via-primary-600 to-purple-600 text-white px-8 py-3 rounded-xl font-bold shadow-xl-colored hover:shadow-glow-lg hover:scale-105 transition-all duration-300"
              >
                <FaUser />
                <span>Login / Signup</span>
              </Link>
            )}

            {/* Mobile Menu Button */}
            <button 
              className="lg:hidden p-2 text-gray-700 hover:text-primary-600 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-6 pb-6 animate-slide-down">
            <div className="space-y-4 border-t-2 border-gray-100 pt-6">
              <Link 
                href="/search" 
                className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 hover:bg-primary-50 hover:text-primary-600 transition-all duration-200 font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                <FaSearch className="text-xl" />
                <span>Find Spaces</span>
              </Link>

              {isAuthenticated && isHost && (
                <>
                  <Link 
                    href="/host-dashboard" 
                    className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 hover:bg-primary-50 hover:text-primary-600 transition-all duration-200 font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <FaChartLine className="text-xl" />
                    <span>Host Dashboard</span>
                  </Link>
                  <Link 
                    href="/create-listing" 
                    className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 hover:bg-primary-50 hover:text-primary-600 transition-all duration-200 font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <FaRocket className="text-xl" />
                    <span>List Your Space</span>
                  </Link>
                </>
              )}

              {isAuthenticated && !isHost && (
                <>
                  <Link 
                    href="/guest-dashboard" 
                    className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 hover:bg-primary-50 hover:text-primary-600 transition-all duration-200 font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <FaChartLine className="text-xl" />
                    <span>My Dashboard</span>
                  </Link>
                  <Link 
                    href="/my-bookings" 
                    className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 hover:bg-primary-50 hover:text-primary-600 transition-all duration-200 font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <FaHeart className="text-xl" />
                    <span>My Bookings</span>
                  </Link>
                </>
              )}

              {!isAuthenticated && (
                <Link 
                  href="/become-host" 
                  className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 hover:bg-primary-50 hover:text-primary-600 transition-all duration-200 font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <FaRocket className="text-xl" />
                  <span>Become a Host</span>
                </Link>
              )}

              {/* Mobile Auth Buttons */}
              <div className="pt-4 border-t-2 border-gray-100">
                {isAuthenticated ? (
                  <>
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-primary-50 to-purple-50 border border-primary-200 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center text-white text-lg font-bold">
                        {user?.name?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-bold text-gray-900">{user?.name}</div>
                        <div className="text-sm text-gray-600">{user?.email}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-red-600 text-white p-4 rounded-xl font-bold hover:shadow-lg transition-all duration-200"
                    >
                      <FaSignOutAlt />
                      <span>Logout</span>
                    </button>
                  </>
                ) : (
                  <Link 
                    href="/login" 
                    className="flex items-center justify-center gap-2 bg-gradient-to-r from-primary-500 to-purple-600 text-white p-4 rounded-xl font-bold shadow-xl hover:scale-105 transition-all duration-200"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <FaUser />
                    <span>Login / Signup</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
