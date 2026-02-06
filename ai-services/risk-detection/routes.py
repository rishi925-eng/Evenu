from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from .risk_model import RiskDetector

router = APIRouter()
risk_detector = RiskDetector()

class RiskRequest(BaseModel):
    booking_id: int
    event_type: str
    guest_id: int
    guest_count: Optional[int] = 50
    user_verified: Optional[bool] = False
    user_booking_history: Optional[int] = 0
    booking_lead_time_days: Optional[int] = 7

@router.post("/detect")
async def detect_risk(request: RiskRequest):
    """
    Detect and assess booking risk
    """
    try:
        result = risk_detector.detect_risk(
            booking_id=request.booking_id,
            event_type=request.event_type,
            guest_id=request.guest_id,
            guest_count=request.guest_count,
            user_verified=request.user_verified,
            user_booking_history=request.user_booking_history,
            booking_lead_time_days=request.booking_lead_time_days
        )
        
        return {
            "success": True,
            "risk_assessment": result
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Risk detection failed: {str(e)}")
