import { useState, useEffect } from 'react';
import { FaShieldAlt, FaCheckCircle, FaExclamationTriangle, FaTimesCircle } from 'react-icons/fa';
import { checkRiskScore } from '@/services/api';

export default function RiskScore({ bookingData, showDetails = false }) {
  const [riskInfo, setRiskInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRiskScore = async () => {
      try {
        const result = await checkRiskScore(bookingData);
        
        if (result && result.score !== undefined) {
          setRiskInfo(result);
        } else {
          // Fallback risk calculation
          let score = 50; // Base score
          
          // Adjust based on various factors
          if (bookingData.isNewUser) score += 20;
          if (bookingData.hasReviews && bookingData.avgRating > 4) score -= 15;
          if (bookingData.eventType === 'party') score += 10;
          if (bookingData.guestCount > 100) score += 15;
          if (bookingData.hasDeposit) score -= 10;
          
          score = Math.max(0, Math.min(100, score));
          
          let level = 'low';
          if (score > 60) level = 'medium';
          if (score > 80) level = 'high';
          
          setRiskInfo({
            score,
            level,
            factors: [
              { name: 'User History', impact: bookingData.isNewUser ? 'high' : 'low' },
              { name: 'Event Type', impact: 'medium' },
              { name: 'Guest Count', impact: bookingData.guestCount > 100 ? 'high' : 'low' },
            ]
          });
        }
      } catch (error) {
        console.error('Risk score error:', error);
        setRiskInfo({ score: 50, level: 'medium', factors: [] });
      } finally {
        setLoading(false);
      }
    };

    if (bookingData) {
      fetchRiskScore();
    }
  }, [bookingData]);

  if (loading) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
          <div className="h-8 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  if (!riskInfo) return null;

  const getRiskColor = () => {
    switch (riskInfo.level) {
      case 'low':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'medium':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'high':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getRiskIcon = () => {
    switch (riskInfo.level) {
      case 'low':
        return <FaCheckCircle className="text-2xl" />;
      case 'medium':
        return <FaExclamationTriangle className="text-2xl" />;
      case 'high':
        return <FaTimesCircle className="text-2xl" />;
      default:
        return <FaShieldAlt className="text-2xl" />;
    }
  };

  const getRiskMessage = () => {
    switch (riskInfo.level) {
      case 'low':
        return 'This booking has a low risk profile. Recommended for approval.';
      case 'medium':
        return 'This booking has moderate risk. Review details before confirming.';
      case 'high':
        return 'This booking has elevated risk factors. Additional verification recommended.';
      default:
        return 'Risk assessment completed.';
    }
  };

  return (
    <div className={`border-2 rounded-xl p-6 ${getRiskColor()}`}>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          {getRiskIcon()}
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-bold">Risk Assessment</h3>
            <span className="text-2xl font-extrabold">{riskInfo.score}/100</span>
          </div>
          
          <div className="mb-4">
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div 
                className={`h-3 rounded-full transition-all duration-500 ${
                  riskInfo.level === 'low' ? 'bg-green-500' :
                  riskInfo.level === 'medium' ? 'bg-yellow-500' :
                  'bg-red-500'
                }`}
                style={{ width: `${riskInfo.score}%` }}
              ></div>
            </div>
          </div>
          
          <p className="text-sm font-medium mb-4">
            {getRiskMessage()}
          </p>
          
          {showDetails && riskInfo.factors && riskInfo.factors.length > 0 && (
            <div className="bg-white/50 rounded-lg p-4 mt-4">
              <h4 className="text-sm font-bold mb-3">Risk Factors Analyzed:</h4>
              <div className="space-y-2">
                {riskInfo.factors.map((factor, index) => (
                  <div key={index} className="flex justify-between items-center text-sm">
                    <span className="text-gray-700">{factor.name}</span>
                    <span className={`font-semibold px-2 py-1 rounded ${
                      factor.impact === 'high' ? 'bg-red-100 text-red-700' :
                      factor.impact === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {factor.impact}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          <div className="mt-4 flex items-center gap-2 text-xs opacity-75">
            <FaShieldAlt />
            <span>Protected by ML-powered risk detection</span>
          </div>
        </div>
      </div>
    </div>
  );
}
