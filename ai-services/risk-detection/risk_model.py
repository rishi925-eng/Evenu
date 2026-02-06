import numpy as np
from typing import Dict

class RiskDetector:
    def __init__(self):
        self.risk_weights = {
            'event_history': 0.3,
            'event_type': 0.25,
            'guest_count': 0.2,
            'booking_time': 0.15,
            'user_verification': 0.1
        }
    
    def detect_risk(
        self,
        booking_id: int,
        event_type: str,
        guest_id: int,
        guest_count: int = 50,
        user_verified: bool = False,
        user_booking_history: int = 0,
        booking_lead_time_days: int = 7
    ) -> Dict:
        """
        Detect potential risks for a booking
        
        Args:
            booking_id: ID of the booking
            event_type: Type of event
            guest_id: User ID
            guest_count: Number of expected guests
            user_verified: Whether user is ID verified
            user_booking_history: Number of previous bookings
            booking_lead_time_days: Days between booking and event
        
        Returns:
            Dict with risk assessment
        """
        try:
            risk_factors = {}
            
            # 1. Event Type Risk
            event_risk = self._assess_event_type_risk(event_type)
            risk_factors['event_type'] = event_risk
            
            # 2. User History Risk
            history_risk = self._assess_user_history_risk(user_booking_history, user_verified)
            risk_factors['user_history'] = history_risk
            
            # 3. Guest Count Risk
            capacity_risk = self._assess_capacity_risk(guest_count)
            risk_factors['guest_count'] = capacity_risk
            
            # 4. Booking Lead Time Risk
            timing_risk = self._assess_timing_risk(booking_lead_time_days)
            risk_factors['booking_timing'] = timing_risk
            
            # Calculate overall risk score (0-100)
            risk_score = (
                event_risk * self.risk_weights['event_type'] +
                history_risk * self.risk_weights['event_history'] +
                capacity_risk * self.risk_weights['guest_count'] +
                timing_risk * self.risk_weights['booking_time'] +
                (50 if not user_verified else 0) * self.risk_weights['user_verification']
            )
            
            risk_score = min(100, max(0, risk_score))
            
            # Determine risk level
            if risk_score >= 70:
                risk_level = 'high'
                flagged = True
            elif risk_score >= 40:
                risk_level = 'medium'
                flagged = False
            else:
                risk_level = 'low'
                flagged = False
            
            # Generate recommendations
            recommendations = self._generate_recommendations(risk_factors, risk_level)
            
            return {
                "booking_id": booking_id,
                "risk_score": round(risk_score, 2),
                "risk_level": risk_level,
                "flagged": flagged,
                "risk_factors": {k: round(v, 2) for k, v in risk_factors.items()},
                "recommendations": recommendations
            }
        
        except Exception as e:
            print(f"Risk detection error: {e}")
            return {
                "booking_id": booking_id,
                "risk_score": 50,
                "risk_level": "medium",
                "flagged": False,
                "error": str(e)
            }
    
    def _assess_event_type_risk(self, event_type: str) -> float:
        """Assess risk based on event type"""
        high_risk_events = ['party', 'concert', 'rave']
        medium_risk_events = ['birthday', 'celebration']
        low_risk_events = ['corporate', 'workshop', 'wedding', 'meetup']
        
        event_lower = event_type.lower()
        
        if any(risk in event_lower for risk in high_risk_events):
            return 70
        elif any(risk in event_lower for risk in medium_risk_events):
            return 40
        else:
            return 20
    
    def _assess_user_history_risk(self, booking_history: int, verified: bool) -> float:
        """Assess risk based on user history"""
        if not verified:
            base_risk = 60
        else:
            base_risk = 30
        
        # More bookings = lower risk
        if booking_history > 10:
            return max(0, base_risk - 30)
        elif booking_history > 5:
            return max(0, base_risk - 20)
        elif booking_history > 0:
            return max(0, base_risk - 10)
        else:
            return base_risk
    
    def _assess_capacity_risk(self, guest_count: int) -> float:
        """Larger events have higher risk"""
        if guest_count > 200:
            return 60
        elif guest_count > 100:
            return 40
        elif guest_count > 50:
            return 25
        else:
            return 15
    
    def _assess_timing_risk(self, lead_time_days: int) -> float:
        """Last-minute bookings are riskier"""
        if lead_time_days < 2:
            return 70
        elif lead_time_days < 7:
            return 40
        elif lead_time_days < 14:
            return 20
        else:
            return 10
    
    def _generate_recommendations(self, risk_factors: Dict, risk_level: str) -> list:
        """Generate actionable recommendations"""
        recommendations = []
        
        if risk_level == 'high':
            recommendations.append("Require additional security deposit")
            recommendations.append("Request ID verification")
            recommendations.append("Consider on-site supervision")
        
        if risk_factors.get('user_history', 0) > 50:
            recommendations.append("First-time user - verify contact details")
        
        if risk_factors.get('guest_count', 0) > 50:
            recommendations.append("Large event - ensure adequate insurance coverage")
        
        if risk_factors.get('booking_timing', 0) > 50:
            recommendations.append("Last-minute booking - confirm payment upfront")
        
        if not recommendations:
            recommendations.append("Standard booking procedures apply")
        
        return recommendations

risk_detector = RiskDetector()
