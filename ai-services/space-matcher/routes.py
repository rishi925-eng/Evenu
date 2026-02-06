from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Optional
from .matcher import SpaceMatcher

router = APIRouter()
matcher = SpaceMatcher()

class MatchRequest(BaseModel):
    event_type: str
    capacity: int
    city: str
    budget: Optional[int] = None
    preferences: Optional[str] = ""

class SpaceData(BaseModel):
    id: int
    title: str
    city: str
    capacity: int
    price_per_hr: int
    allowed_events: str
    amenities: Optional[str] = ""

@router.post("/suggest")
async def get_suggestions(request: MatchRequest, spaces: List[SpaceData] = []):
    """
    Get AI-powered space suggestions based on user requirements
    """
    try:
        user_requirements = request.dict()
        available_spaces = [space.dict() for space in spaces]
        
        # If no spaces provided, return mock data for demo
        if not available_spaces:
            available_spaces = [
                {
                    "id": 1,
                    "title": "Garden Villa",
                    "city": request.city,
                    "capacity": 150,
                    "price_per_hr": 5000,
                    "allowed_events": "birthday, wedding, corporate",
                    "amenities": "parking, wifi, catering"
                },
                {
                    "id": 2,
                    "title": "Rooftop Terrace",
                    "city": request.city,
                    "capacity": 80,
                    "price_per_hr": 3500,
                    "allowed_events": "birthday, corporate, workshop",
                    "amenities": "wifi, sound system, projector"
                }
            ]
        
        # Get matched spaces with scores
        matched_spaces = matcher.match_spaces(user_requirements, available_spaces)
        
        # Generate recommendations
        recommendations = matcher.generate_recommendations(user_requirements, matched_spaces)
        
        return {
            "success": True,
            "recommendations": recommendations,
            "matched_spaces": matched_spaces
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Matching failed: {str(e)}")
