from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
from .image_gen import EventVisualizer

router = APIRouter()
visualizer = EventVisualizer()

class VisualizationRequest(BaseModel):
    space_id: int
    space_title: str
    capacity: int
    event_type: str
    theme: Optional[str] = ""
    guests: Optional[int] = 50

@router.post("/generate")
async def generate_visualization(request: VisualizationRequest):
    """
    Generate AI visualization of event setup
    """
    try:
        space_info = {
            "id": request.space_id,
            "title": request.space_title,
            "capacity": request.capacity
        }
        
        result = visualizer.generate_visualization(
            space_info,
            request.event_type,
            request.theme
        )
        
        # Get layout suggestions
        layout_suggestions = visualizer.generate_layout_suggestions(
            space_info,
            request.event_type,
            request.guests or 50
        )
        
        return {
            "success": True,
            "visualization": result,
            "layout_suggestions": layout_suggestions
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Visualization failed: {str(e)}")
