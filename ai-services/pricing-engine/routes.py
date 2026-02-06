from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from .pricing_model import PricingEngine

router = APIRouter()
pricing_engine = PricingEngine()

class PricingRequest(BaseModel):
    base_price: float
    date: str
    event_type: str
    city: str
    capacity: int
    historical_bookings: Optional[int] = 0

@router.post("/calculate")
async def calculate_pricing(request: PricingRequest):
    """
    Calculate dynamic pricing for a space
    """
    try:
        result = pricing_engine.calculate_dynamic_price(
            base_price=request.base_price,
            date=request.date,
            event_type=request.event_type,
            city=request.city,
            capacity=request.capacity,
            historical_bookings=request.historical_bookings
        )
        
        return {
            "success": True,
            "pricing": result
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Pricing calculation failed: {str(e)}")
