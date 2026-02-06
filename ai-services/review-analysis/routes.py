from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from .sentiment_engine import sentiment_analyzer

router = APIRouter(prefix="/reviews", tags=["review-analysis"])

class ReviewAnalysisRequest(BaseModel):
    review_text: str
    rating: Optional[int] = None

class MultipleReviewsRequest(BaseModel):
    reviews: List[str]

class ResponseSuggestionRequest(BaseModel):
    review_text: str
    rating: int

@router.post("/analyze")
async def analyze_review(request: ReviewAnalysisRequest):
    """Analyze a single review"""
    try:
        analysis = sentiment_analyzer.analyze_review(request.review_text)
        return {
            "success": True,
            "analysis": analysis
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/sentiment")
async def get_sentiment(request: ReviewAnalysisRequest):
    """Get sentiment of a review"""
    try:
        sentiment = sentiment_analyzer.analyze_sentiment(request.review_text)
        return {
            "success": True,
            "sentiment": sentiment
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/analyze-multiple")
async def analyze_multiple_reviews(request: MultipleReviewsRequest):
    """Analyze multiple reviews and get aggregate insights"""
    try:
        analysis = sentiment_analyzer.analyze_multiple_reviews(request.reviews)
        return {
            "success": True,
            "aggregate_analysis": analysis
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/suggest-response")
async def suggest_response(request: ResponseSuggestionRequest):
    """Generate a suggested response for a review"""
    try:
        suggestion = sentiment_analyzer.generate_response_suggestion(
            request.review_text,
            request.rating
        )
        return {
            "success": True,
            "suggested_response": suggestion
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
