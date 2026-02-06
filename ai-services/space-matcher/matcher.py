import openai
import numpy as np
from typing import List, Dict
import os

openai.api_key = os.getenv("OPENAI_API_KEY")

class SpaceMatcher:
    def __init__(self):
        self.embedding_model = "text-embedding-ada-002"
    
    def get_embedding(self, text: str) -> List[float]:
        """Generate embedding for text using OpenAI"""
        try:
            response = openai.embeddings.create(
                model=self.embedding_model,
                input=text
            )
            return response.data[0].embedding
        except Exception as e:
            print(f"Embedding error: {e}")
            return []
    
    def calculate_similarity(self, embedding1: List[float], embedding2: List[float]) -> float:
        """Calculate cosine similarity between two embeddings"""
        try:
            vec1 = np.array(embedding1)
            vec2 = np.array(embedding2)
            
            dot_product = np.dot(vec1, vec2)
            norm1 = np.linalg.norm(vec1)
            norm2 = np.linalg.norm(vec2)
            
            if norm1 == 0 or norm2 == 0:
                return 0.0
            
            return float(dot_product / (norm1 * norm2))
        except Exception as e:
            print(f"Similarity calculation error: {e}")
            return 0.0
    
    def match_spaces(self, user_requirements: Dict, available_spaces: List[Dict]) -> List[Dict]:
        """
        Match user requirements with available spaces using NLP embeddings
        
        Args:
            user_requirements: Dict with event_type, capacity, city, budget, etc.
            available_spaces: List of space dictionaries
        
        Returns:
            List of matched spaces with match scores
        """
        try:
            # Create user requirement text
            user_text = f"""
            Event type: {user_requirements.get('event_type', '')}
            Capacity needed: {user_requirements.get('capacity', '')} people
            Location: {user_requirements.get('city', '')}
            Budget: {user_requirements.get('budget', '')}
            Preferences: {user_requirements.get('preferences', '')}
            """
            
            user_embedding = self.get_embedding(user_text)
            
            if not user_embedding:
                return available_spaces[:5]  # Return top 5 if embedding fails
            
            results = []
            
            for space in available_spaces:
                # Create space description text
                space_text = f"""
                Space: {space.get('title', '')}
                Location: {space.get('city', '')}
                Capacity: {space.get('capacity', '')} people
                Price: {space.get('price_per_hr', '')} per hour
                Allowed events: {space.get('allowed_events', '')}
                Amenities: {space.get('amenities', '')}
                """
                
                space_embedding = self.get_embedding(space_text)
                
                if space_embedding:
                    similarity_score = self.calculate_similarity(user_embedding, space_embedding)
                    match_percentage = int(similarity_score * 100)
                    
                    results.append({
                        **space,
                        'match_score': match_percentage,
                        'similarity': similarity_score
                    })
            
            # Sort by similarity score
            results.sort(key=lambda x: x['similarity'], reverse=True)
            
            return results[:10]  # Return top 10 matches
            
        except Exception as e:
            print(f"Matching error: {e}")
            return available_spaces[:5]
    
    def generate_recommendations(self, user_requirements: Dict, matched_spaces: List[Dict]) -> List[Dict]:
        """Generate AI-powered recommendations with reasoning"""
        recommendations = []
        
        try:
            for space in matched_spaces[:3]:  # Top 3 matches
                prompt = f"""
                Based on these requirements:
                - Event: {user_requirements.get('event_type')}
                - Capacity: {user_requirements.get('capacity')} people
                - Location: {user_requirements.get('city')}
                
                Why is "{space['title']}" a great match? 
                Provide a brief, compelling reason (2-3 sentences).
                """
                
                response = openai.chat.completions.create(
                    model="gpt-4",
                    messages=[
                        {"role": "system", "content": "You are an expert event space consultant."},
                        {"role": "user", "content": prompt}
                    ],
                    max_tokens=100
                )
                
                recommendation_text = response.choices[0].message.content.strip()
                
                recommendations.append({
                    'title': f"Perfect for your {user_requirements.get('event_type', 'event')}",
                    'description': recommendation_text,
                    'space_id': space.get('home_id') or space.get('id'),
                    'match_score': space.get('match_score', 0)
                })
        
        except Exception as e:
            print(f"Recommendation generation error: {e}")
            # Fallback recommendations
            for space in matched_spaces[:3]:
                recommendations.append({
                    'title': f"Recommended: {space['title']}",
                    'description': f"This space matches your requirements with a {space.get('match_score', 0)}% match score.",
                    'space_id': space.get('home_id') or space.get('id'),
                    'match_score': space.get('match_score', 0)
                })
        
        return recommendations

matcher = SpaceMatcher()
