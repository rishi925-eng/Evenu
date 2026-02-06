import numpy as np
from datetime import datetime, timedelta
from typing import Dict

class PricingEngine:
    def __init__(self):
        self.base_multiplier = 1.0
        self.demand_weight = 0.3
        self.location_weight = 0.2
        self.event_weight = 0.15
        self.time_weight = 0.15
    
    def calculate_dynamic_price(
        self,
        base_price: float,
        date: str,
        event_type: str,
        city: str,
        capacity: int,
        historical_bookings: int = 0
    ) -> Dict:
        """
        Calculate dynamic pricing based on multiple factors
        
        Args:
            base_price: Original price per hour
            date: Event date (YYYY-MM-DD)
            event_type: Type of event
            city: City location
            capacity: Space capacity
            historical_bookings: Number of historical bookings
        
        Returns:
            Dict with calculated price and breakdown
        """
        try:
            multipliers = {}
            
            # 1. Demand Multiplier (based on historical bookings)
            demand_multiplier = self._calculate_demand_multiplier(historical_bookings)
            multipliers['demand'] = demand_multiplier
            
            # 2. Date/Time Multiplier (weekends, holidays cost more)
            time_multiplier = self._calculate_time_multiplier(date)
            multipliers['time'] = time_multiplier
            
            # 3. Event Type Multiplier (weddings > birthday > corporate)
            event_multiplier = self._calculate_event_multiplier(event_type)
            multipliers['event'] = event_multiplier
            
            # 4. Location Multiplier (metro cities cost more)
            location_multiplier = self._calculate_location_multiplier(city)
            multipliers['location'] = location_multiplier
            
            # 5. Capacity Multiplier
            capacity_multiplier = self._calculate_capacity_multiplier(capacity)
            multipliers['capacity'] = capacity_multiplier
            
            # Calculate final price
            total_multiplier = (
                demand_multiplier * self.demand_weight +
                time_multiplier * self.time_weight +
                event_multiplier * self.event_weight +
                location_multiplier * self.location_weight +
                capacity_multiplier * 0.2
            )
            
            # Ensure multiplier is reasonable (0.8 to 2.0)
            total_multiplier = max(0.8, min(2.0, 1 + total_multiplier))
            
            final_price = round(base_price * total_multiplier, 2)
            
            return {
                "base_price": base_price,
                "final_price": final_price,
                "multiplier": round(total_multiplier, 2),
                "breakdown": {
                    "demand": round(demand_multiplier, 2),
                    "time": round(time_multiplier, 2),
                    "event_type": round(event_multiplier, 2),
                    "location": round(location_multiplier, 2),
                    "capacity": round(capacity_multiplier, 2)
                },
                "savings": base_price - final_price if final_price < base_price else 0,
                "premium": final_price - base_price if final_price > base_price else 0
            }
        
        except Exception as e:
            print(f"Pricing calculation error: {e}")
            return {
                "base_price": base_price,
                "final_price": base_price,
                "multiplier": 1.0,
                "error": str(e)
            }
    
    def _calculate_demand_multiplier(self, bookings: int) -> float:
        """Higher demand = higher price"""
        if bookings > 20:
            return 0.3
        elif bookings > 10:
            return 0.2
        elif bookings > 5:
            return 0.1
        else:
            return -0.1  # Discount for low demand
    
    def _calculate_time_multiplier(self, date_str: str) -> float:
        """Weekends and holidays cost more"""
        try:
            event_date = datetime.strptime(date_str, "%Y-%m-%d")
            
            # Weekend (Fri, Sat, Sun)
            if event_date.weekday() >= 4:
                return 0.25
            
            # Weekday
            return 0.0
        except:
            return 0.0
    
    def _calculate_event_multiplier(self, event_type: str) -> float:
        """Different event types have different pricing"""
        event_pricing = {
            'wedding': 0.3,
            'corporate': 0.2,
            'birthday': 0.1,
            'workshop': 0.0,
            'meetup': -0.1
        }
        return event_pricing.get(event_type.lower(), 0.1)
    
    def _calculate_location_multiplier(self, city: str) -> float:
        """Metro cities have higher pricing"""
        metro_cities = ['mumbai', 'delhi', 'bangalore', 'pune', 'hyderabad', 'chennai']
        
        if city.lower() in metro_cities:
            return 0.2
        return 0.0
    
    def _calculate_capacity_multiplier(self, capacity: int) -> float:
        """Larger spaces cost more"""
        if capacity > 200:
            return 0.2
        elif capacity > 100:
            return 0.1
        return 0.0

pricing_engine = PricingEngine()
