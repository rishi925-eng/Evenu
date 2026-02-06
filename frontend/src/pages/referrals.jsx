import React, { useState } from 'react';
import { FiCopy, FiCheck, FiGift, FiUsers } from 'react-icons/fi';
import api from '../../services/api';
import toast from 'react-hot-toast';

const ReferralProgram = () => {
  const [referralCode, setReferralCode] = useState('');
  const [referrals, setReferrals] = useState([]);
  const [loyaltyPoints, setLoyaltyPoints] = useState(0);
  const [tier, setTier] = useState('bronze');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    loadReferralData();
  }, []);

  const loadReferralData = async () => {
    try {
      setLoading(true);
      const [codeRes, referralsRes, pointsRes] = await Promise.all([
        api.get('/api/referrals/code'),
        api.get('/api/referrals/my-referrals'),
        api.get('/api/loyalty/points')
      ]);

      setReferralCode(codeRes.data.code);
      setReferrals(referralsRes.data.referrals);
      setLoyaltyPoints(pointsRes.data.points);
      setTier(pointsRes.data.tier);
    } catch (error) {
      console.error('Load referral data error:', error);
    } finally {
      setLoading(false);
    }
  };

  const copyReferralCode = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    toast.success('Referral code copied!');
    setTimeout(() => setCopied(false), 2000);
  };

  const shareReferralLink = () => {
    const url = `${window.location.origin}/signup?ref=${referralCode}`;
    if (navigator.share) {
      navigator.share({
        title: 'Join Evenuo',
        text: 'Join me on Evenuo and get ₹500 credit!',
        url
      });
    } else {
      navigator.clipboard.writeText(url);
      toast.success('Referral link copied!');
    }
  };

  const tierColors = {
    bronze: 'bg-orange-100 text-orange-800',
    silver: 'bg-gray-100 text-gray-800',
    gold: 'bg-yellow-100 text-yellow-800',
    platinum: 'bg-purple-100 text-purple-800'
  };

  const tierIcons = {
    bronze: '🥉',
    silver: '🥈',
    gold: '🥇',
    platinum: '💎'
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Referral & Rewards</h1>

      {/* Points & Tier Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-8 rounded-xl shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-indigo-100 text-sm">Loyalty Points</p>
              <p className="text-4xl font-bold mt-2">{loyaltyPoints.toLocaleString()}</p>
            </div>
            <FiGift size={48} className="opacity-80" />
          </div>
          <div className="mt-6">
            <p className="text-sm text-indigo-100">Your Tier</p>
            <div className={`inline-flex items-center space-x-2 mt-2 px-4 py-2 rounded-full ${tierColors[tier]}`}>
              <span className="text-2xl">{tierIcons[tier]}</span>
              <span className="font-semibold capitalize">{tier}</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-indigo-100">
          <h3 className="text-xl font-semibold mb-4">Your Referral Code</h3>
          <div className="flex items-center space-x-2 mb-4">
            <div className="flex-1 bg-gray-100 px-4 py-3 rounded-lg font-mono text-lg text-center">
              {referralCode || 'Loading...'}
            </div>
            <button
              onClick={copyReferralCode}
              className="p-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              {copied ? <FiCheck size={20} /> : <FiCopy size={20} />}
            </button>
          </div>
          <button
            onClick={shareReferralLink}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition"
          >
            Share Referral Link
          </button>
          <p className="text-sm text-gray-600 mt-4">
            Share your code and earn ₹500 when your friend makes their first booking!
          </p>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-white p-8 rounded-xl shadow">
        <h3 className="text-2xl font-semibold mb-6">How It Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🔗</span>
            </div>
            <h4 className="font-semibold mb-2">1. Share Your Link</h4>
            <p className="text-sm text-gray-600">Send your referral code to friends and family</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎉</span>
            </div>
            <h4 className="font-semibold mb-2">2. They Sign Up</h4>
            <p className="text-sm text-gray-600">Your friend joins using your code and gets ₹500 credit</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">💰</span>
            </div>
            <h4 className="font-semibold mb-2">3. Earn Rewards</h4>
            <p className="text-sm text-gray-600">You both earn ₹500 when they complete their first booking</p>
          </div>
        </div>
      </div>

      {/* Referrals List */}
      <div className="bg-white p-8 rounded-xl shadow">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-semibold">Your Referrals</h3>
          <div className="flex items-center space-x-2 text-gray-600">
            <FiUsers />
            <span>{referrals.length} referred</span>
          </div>
        </div>

        {referrals.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <p>No referrals yet. Start sharing your code!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reward</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {referrals.map((referral, index) => (
                  <tr key={index}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {referral.referredUserEmail}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        referral.status === 'rewarded' ? 'bg-green-100 text-green-800' :
                        referral.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {referral.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ₹{referral.rewardAmount || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(referral.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Tier Benefits */}
      <div className="bg-white p-8 rounded-xl shadow">
        <h3 className="text-2xl font-semibold mb-6">Tier Benefits</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {['bronze', 'silver', 'gold', 'platinum'].map((t) => (
            <div key={t} className={`p-4 rounded-lg border-2 ${tier === t ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200'}`}>
              <div className="text-3xl mb-2">{tierIcons[t]}</div>
              <h4 className="font-semibold capitalize mb-2">{t}</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• {t === 'bronze' ? '5%' : t === 'silver' ? '10%' : t === 'gold' ? '15%' : '20%'} booking discount</li>
                <li>• {t === 'bronze' ? 'Standard' : t === 'silver' ? 'Priority' : 'Premium'} support</li>
                {t !== 'bronze' && <li>• Early access to features</li>}
                {(t === 'gold' || t === 'platinum') && <li>• Exclusive partner deals</li>}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReferralProgram;
