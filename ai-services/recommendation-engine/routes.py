from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from .recommendation_model import recommendation_engine

router = APIRouter(prefix="/recommendations", tags=["recommendations"])

class RecommendationRequest(BaseModel):
    user_id: str
    limit: Optional[int] = 20

class SimilarListingsRequest(BaseModel):
    listing_id: str
    limit: Optional[int] = 10

@router.post("/personalized")
async def get_personalized_recommendations(request: RecommendationRequest):
    """Get personalized recommendations for a user"""
    try:
        recommendations = recommendation_engine.get_personalized_recommendations(
            request.user_id,
            request.limit
        )
        return {
            "success": True,
            "user_id": request.user_id,
            "recommendations": recommendations,
            "count": len(recommendations)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/similar")
async def get_similar_listings(request: SimilarListingsRequest):
    """Get similar listings to a given listing"""
    try:
        similar = recommendation_engine.get_similar_listings(
            request.listing_id,
            request.limit
        )
        return {
            "success": True,
            "listing_id": request.listing_id,
            "similar_listings": similar,
            "count": len(similar)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/popular")
async def get_popular_listings(limit: int = 20):
    """Get popular listings"""
    try:
        popular = recommendation_engine.get_popular_listings(limit)
        return {
            "success": True,
            "listings": popular,
            "count": len(popular)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/collaborative")
async def get_collaborative_recommendations(request: RecommendationRequest):
    """Get collaborative filtering recommendations"""
    try:
        recommendations = recommendation_engine.get_collaborative_recommendations(
            request.user_id,
            request.limit
        )
        return {
            "success": True,
            "user_id": request.user_id,
            "recommendations": recommendations,
            "count": len(recommendations)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/preferences/{user_id}")
async def get_user_preferences(user_id: str):
    """Get user preferences based on history"""
    try:
        preferences = recommendation_engine.get_user_preferences(user_id)
        return {
            "success": True,
            "user_id": user_id,
            "preferences": preferences
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
