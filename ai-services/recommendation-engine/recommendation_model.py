import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from sentence_transformers import SentenceTransformer
import psycopg2
from typing import List, Dict
import json

# Initialize sentence transformer model
model = SentenceTransformer('all-MiniLM-L6-v2')

class RecommendationEngine:
    def __init__(self):
        self.vectorizer = TfidfVectorizer(max_features=1000, stop_words='english')
        self.model = model
        
    def get_db_connection(self):
        """Get database connection"""
        import os
        return psycopg2.connect(
            host=os.getenv('DB_HOST', 'localhost'),
            database=os.getenv('DB_NAME', 'evenuo'),
            user=os.getenv('DB_USER', 'postgres'),
            password=os.getenv('DB_PASSWORD', '')
        )
    
    def get_user_preferences(self, user_id: str) -> Dict:
        """Extract user preferences from booking history"""
        conn = self.get_db_connection()
        cursor = conn.cursor()
        
        try:
            # Get user's past bookings
            cursor.execute("""
                SELECT b.*, h.space_type, h.amenities, h.city, h.capacity, h.price_per_day
                FROM bookings b
                JOIN homes h ON b.listing_id = h.id
                WHERE b.guest_id = %s AND b.status IN ('confirmed', 'completed')
                ORDER BY b.created_at DESC
                LIMIT 10
            """, (user_id,))
            
            bookings = cursor.fetchall()
            
            if not bookings:
                return {}
            
            # Extract patterns
            space_types = {}
            cities = {}
            amenities_list = []
            capacities = []
            prices = []
            
            for booking in bookings:
                space_type = booking[10]  # space_type column
                city = booking[12]  # city column
                amenities = booking[11]  # amenities column
                capacity = booking[13]  # capacity column
                price = booking[14]  # price_per_day column
                
                space_types[space_type] = space_types.get(space_type, 0) + 1
                cities[city] = cities.get(city, 0) + 1
                
                if amenities:
                    amenities_list.extend(amenities)
                
                capacities.append(capacity)
                prices.append(price)
            
            preferences = {
                'preferred_space_types': sorted(space_types.items(), key=lambda x: x[1], reverse=True),
                'preferred_cities': sorted(cities.items(), key=lambda x: x[1], reverse=True),
                'common_amenities': list(set(amenities_list)),
                'avg_capacity': sum(capacities) / len(capacities) if capacities else 0,
                'avg_price_range': sum(prices) / len(prices) if prices else 0
            }
            
            return preferences
            
        finally:
            cursor.close()
            conn.close()
    
    def get_similar_listings(self, listing_id: str, limit: int = 10) -> List[Dict]:
        """Find similar listings using content-based filtering"""
        conn = self.get_db_connection()
        cursor = conn.cursor()
        
        try:
            # Get target listing
            cursor.execute("""
                SELECT id, title, description, space_type, amenities, capacity, price_per_day
                FROM homes
                WHERE id = %s
            """, (listing_id,))
            
            target = cursor.fetchone()
            if not target:
                return []
            
            # Get all active listings
            cursor.execute("""
                SELECT id, title, description, space_type, amenities, capacity, price_per_day
                FROM homes
                WHERE is_available = true AND id != %s
                LIMIT 100
            """, (listing_id,))
            
            candidates = cursor.fetchall()
            
            # Create text representations
            target_text = f"{target[1]} {target[2]} {target[3]} {' '.join(target[4] or [])}"
            target_embedding = self.model.encode(target_text)
            
            similarities = []
            for candidate in candidates:
                cand_text = f"{candidate[1]} {candidate[2]} {candidate[3]} {' '.join(candidate[4] or [])}"
                cand_embedding = self.model.encode(cand_text)
                
                similarity = cosine_similarity(
                    target_embedding.reshape(1, -1),
                    cand_embedding.reshape(1, -1)
                )[0][0]
                
                # Adjust score based on numerical features
                capacity_diff = abs(target[5] - candidate[5]) / max(target[5], candidate[5], 1)
                price_diff = abs(target[6] - candidate[6]) / max(target[6], candidate[6], 1)
                
                adjusted_score = similarity * (1 - 0.1 * capacity_diff - 0.1 * price_diff)
                
                similarities.append({
                    'listing_id': candidate[0],
                    'title': candidate[1],
                    'similarity_score': float(adjusted_score),
                    'space_type': candidate[3],
                    'capacity': candidate[5],
                    'price_per_day': candidate[6]
                })
            
            # Sort by similarity and return top results
            similarities.sort(key=lambda x: x['similarity_score'], reverse=True)
            return similarities[:limit]
            
        finally:
            cursor.close()
            conn.close()
    
    def get_personalized_recommendations(self, user_id: str, limit: int = 20) -> List[Dict]:
        """Get personalized recommendations based on user history"""
        conn = self.get_db_connection()
        cursor = conn.cursor()
        
        try:
            # Get user preferences
            preferences = self.get_user_preferences(user_id)
            
            if not preferences:
                # Return popular listings for new users
                return self.get_popular_listings(limit)
            
            # Build query based on preferences
            query = """
                SELECT id, title, description, space_type, amenities, city, 
                       capacity, price_per_day, rating, review_count
                FROM homes
                WHERE is_available = true
            """
            
            conditions = []
            params = []
            
            # Filter by preferred space types
            if preferences.get('preferred_space_types'):
                top_types = [t[0] for t in preferences['preferred_space_types'][:3]]
                conditions.append(f"space_type = ANY(%s)")
                params.append(top_types)
            
            # Filter by price range (±30%)
            if preferences.get('avg_price_range'):
                avg_price = preferences['avg_price_range']
                conditions.append("price_per_day BETWEEN %s AND %s")
                params.extend([avg_price * 0.7, avg_price * 1.3])
            
            if conditions:
                query += " AND " + " AND ".join(conditions)
            
            query += " ORDER BY rating DESC, review_count DESC LIMIT %s"
            params.append(limit)
            
            cursor.execute(query, params)
            results = cursor.fetchall()
            
            recommendations = []
            for row in results:
                recommendations.append({
                    'listing_id': row[0],
                    'title': row[1],
                    'description': row[2],
                    'space_type': row[3],
                    'amenities': row[4],
                    'city': row[5],
                    'capacity': row[6],
                    'price_per_day': row[7],
                    'rating': float(row[8]) if row[8] else 0,
                    'review_count': row[9],
                    'recommendation_reason': 'Based on your booking history'
                })
            
            return recommendations
            
        finally:
            cursor.close()
            conn.close()
    
    def get_popular_listings(self, limit: int = 20) -> List[Dict]:
        """Get popular listings for new users"""
        conn = self.get_db_connection()
        cursor = conn.cursor()
        
        try:
            cursor.execute("""
                SELECT id, title, description, space_type, amenities, city,
                       capacity, price_per_day, rating, review_count
                FROM homes
                WHERE is_available = true
                ORDER BY rating DESC, review_count DESC
                LIMIT %s
            """, (limit,))
            
            results = cursor.fetchall()
            
            popular = []
            for row in results:
                popular.append({
                    'listing_id': row[0],
                    'title': row[1],
                    'description': row[2],
                    'space_type': row[3],
                    'amenities': row[4],
                    'city': row[5],
                    'capacity': row[6],
                    'price_per_day': row[7],
                    'rating': float(row[8]) if row[8] else 0,
                    'review_count': row[9],
                    'recommendation_reason': 'Popular on Evenuo'
                })
            
            return popular
            
        finally:
            cursor.close()
            conn.close()
    
    def get_collaborative_recommendations(self, user_id: str, limit: int = 20) -> List[Dict]:
        """Collaborative filtering based on similar users"""
        conn = self.get_db_connection()
        cursor = conn.cursor()
        
        try:
            # Find users with similar booking patterns
            cursor.execute("""
                WITH user_bookings AS (
                    SELECT guest_id, listing_id
                    FROM bookings
                    WHERE status IN ('confirmed', 'completed')
                ),
                similar_users AS (
                    SELECT ub2.guest_id, COUNT(*) as common_bookings
                    FROM user_bookings ub1
                    JOIN user_bookings ub2 ON ub1.listing_id = ub2.listing_id
                    WHERE ub1.guest_id = %s AND ub2.guest_id != %s
                    GROUP BY ub2.guest_id
                    ORDER BY common_bookings DESC
                    LIMIT 10
                )
                SELECT DISTINCT h.id, h.title, h.space_type, h.price_per_day, 
                       h.rating, h.review_count
                FROM similar_users su
                JOIN bookings b ON su.guest_id = b.guest_id
                JOIN homes h ON b.listing_id = h.id
                WHERE h.is_available = true
                  AND h.id NOT IN (
                      SELECT listing_id FROM bookings WHERE guest_id = %s
                  )
                ORDER BY h.rating DESC, su.common_bookings DESC
                LIMIT %s
            """, (user_id, user_id, user_id, limit))
            
            results = cursor.fetchall()
            
            recommendations = []
            for row in results:
                recommendations.append({
                    'listing_id': row[0],
                    'title': row[1],
                    'space_type': row[2],
                    'price_per_day': row[3],
                    'rating': float(row[4]) if row[4] else 0,
                    'review_count': row[5],
                    'recommendation_reason': 'Users like you also booked this'
                })
            
            return recommendations
            
        finally:
            cursor.close()
            conn.close()


# Initialize recommendation engine
recommendation_engine = RecommendationEngine()
