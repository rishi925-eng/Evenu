import openai
import os
from typing import Dict, List

openai.api_key = os.getenv("OPENAI_API_KEY")

class EventVisualizer:
    def __init__(self):
        self.image_model = "dall-e-3"
    
    def generate_visualization(self, space_info: Dict, event_type: str, theme: str = "") -> Dict:
        """
        Generate AI visualization of event setup
        
        Args:
            space_info: Information about the space
            event_type: Type of event (birthday, wedding, etc.)
            theme: Optional theme (bohemian, modern, etc.)
        
        Returns:
            Dict with image_url and description
        """
        try:
            # Create detailed prompt
            prompt = self.create_prompt(space_info, event_type, theme)
            
            # Generate image using DALL-E
            response = openai.images.generate(
                model=self.image_model,
                prompt=prompt,
                size="1024x1024",
                quality="standard",
                n=1
            )
            
            image_url = response.data[0].url
            
            return {
                "success": True,
                "image_url": image_url,
                "description": f"{theme} {event_type} setup at {space_info.get('title', 'this space')}",
                "prompt_used": prompt
            }
        
        except Exception as e:
            print(f"Visualization error: {e}")
            return {
                "success": False,
                "error": str(e),
                "message": "Failed to generate visualization"
            }
    
    def create_prompt(self, space_info: Dict, event_type: str, theme: str) -> str:
        """Create detailed prompt for image generation"""
        
        base_prompt = f"A beautifully decorated indoor event space for a {event_type}"
        
        if theme:
            base_prompt += f" with {theme} theme"
        
        # Add space details
        capacity = space_info.get('capacity', 100)
        if capacity > 100:
            base_prompt += ", large spacious venue"
        elif capacity > 50:
            base_prompt += ", medium-sized intimate venue"
        else:
            base_prompt += ", cozy intimate venue"
        
        # Add event-specific details
        event_details = {
            'birthday': 'with balloons, birthday decorations, cake table, colorful lights',
            'wedding': 'with elegant floral arrangements, romantic lighting, decorated chairs',
            'corporate': 'with professional setup, presentation screen, modern furniture',
            'workshop': 'with whiteboard, seating arrangements, collaborative workspace'
        }
        
        base_prompt += f", {event_details.get(event_type.lower(), 'with elegant decorations')}"
        base_prompt += ", photorealistic, high quality, well-lit, professional photography"
        
        return base_prompt
    
    def generate_layout_suggestions(self, space_info: Dict, event_type: str, guests: int) -> List[str]:
        """Generate layout arrangement suggestions using AI"""
        try:
            prompt = f"""
            Suggest 3 layout arrangements for a {event_type} with {guests} guests 
            in a {space_info.get('capacity', 100)}-capacity venue.
            
            Consider:
            - Guest comfort and flow
            - Event-specific needs
            - Space optimization
            
            Provide brief, practical suggestions (2-3 sentences each).
            """
            
            response = openai.chat.completions.create(
                model="gpt-4",
                messages=[
                    {"role": "system", "content": "You are an expert event planner."},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=200
            )
            
            suggestions = response.choices[0].message.content.strip().split('\n\n')
            return [s.strip() for s in suggestions if s.strip()]
        
        except Exception as e:
            print(f"Layout suggestion error: {e}")
            return [
                "Theater-style seating for presentations",
                "Round tables for dining and networking",
                "Cocktail setup with standing tables"
            ]

visualizer = EventVisualizer()
