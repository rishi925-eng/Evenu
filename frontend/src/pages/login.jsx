import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Link from 'next/link';
import { FaEnvelope, FaLock, FaSpinner, FaCheckCircle, FaUserShield, FaUserFriends, FaHome } from 'react-icons/fa';

export default function Login() {
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      setLoading(false);
      return;
    }

    try {
      await login(formData.email, formData.password);
    } catch (err) {
      setError(err.message || 'Login failed. Please check your credentials.');
      setLoading(false);
    }
  };

  const handleDemoLogin = async (email, password) => {
    setFormData({ email, password });
    setLoading(true);
    setError('');
    try {
      await login(email, password);
    } catch (err) {
      setError(err.message || 'Demo login failed');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-50 via-white to-purple-50 py-12 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 mb-4 shadow-lg">
            <FaHome className="text-white text-2xl" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Evenuo
          </h1>
          <p className="text-gray-600 text-lg">Welcome back! Sign in to continue</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent transition-colors"
                  placeholder="you@example.com"
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <a href="#" className="text-sm text-primary-600 hover:text-primary-700">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent transition-colors"
                  placeholder="••••••••"
                  disabled={loading}
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm animate-slideIn">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Logging in...
                </>
              ) : (
                'Login'
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don&apos;t have an account?{' '}
              <Link href="/signup" className="text-primary font-semibold hover:underline">
                Sign up
              </Link>
            </p>
          </div>
        </div>

        {/* Demo Accounts */}
        <div className="mt-8">
          <div className="text-center mb-4">
            <span className="text-sm text-gray-500 bg-white px-4 py-1 rounded-full shadow-sm">
              Quick Demo Logins
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => handleDemoLogin('host@test.com', 'password123')}
              disabled={loading}
              className="card bg-gradient-to-br from-blue-50 to-purple-50 hover:shadow-xl transition-all duration-300 p-5 text-left border-2 border-transparent hover:border-primary"
            >
              <div className="flex items-center gap-3 mb-2">
                <FaUserShield className="text-3xl text-primary" />
                <div>
                  <h3 className="font-bold text-lg">Host Account</h3>
                  <p className="text-xs text-gray-500">Manage listings</p>
                </div>
              </div>
              <div className="text-sm space-y-1 text-gray-600">
                <p className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500" />
                  host@test.com
                </p>
                <p className="text-xs opacity-75">password123</p>
              </div>
            </button>

            <button
              onClick={() => handleDemoLogin('guest@test.com', 'password123')}
              disabled={loading}
              className="card bg-gradient-to-br from-pink-50 to-purple-50 hover:shadow-xl transition-all duration-300 p-5 text-left border-2 border-transparent hover:border-secondary"
            >
              <div className="flex items-center gap-3 mb-2">
                <FaUserFriends className="text-3xl text-secondary" />
                <div>
                  <h3 className="font-bold text-lg">Guest Account</h3>
                  <p className="text-xs text-gray-500">Book spaces</p>
                </div>
              </div>
              <div className="text-sm space-y-1 text-gray-600">
                <p className="flex items-center gap-2">
                  <FaCheckCircle className="text-green-500" />
                  guest@test.com
                </p>
                <p className="text-xs opacity-75">password123</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
