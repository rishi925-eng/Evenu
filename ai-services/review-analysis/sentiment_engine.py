from transformers import pipeline, AutoTokenizer, AutoModelForSequenceClassification
from textblob import TextBlob
import nltk
from typing import Dict, List
import torch

# Download required NLTK data
try:
    nltk.download('punkt', quiet=True)
    nltk.download('stopwords', quiet=True)
    nltk.download('vader_lexicon', quiet=True)
except:
    pass

class SentimentAnalyzer:
    def __init__(self):
        # Initialize sentiment analysis model
        self.model_name = "distilbert-base-uncased-finetuned-sst-2-english"
        self.tokenizer = AutoTokenizer.from_pretrained(self.model_name)
        self.model = AutoModelForSequenceClassification.from_pretrained(self.model_name)
        self.sentiment_pipeline = pipeline(
            "sentiment-analysis",
            model=self.model,
            tokenizer=self.tokenizer
        )
        
    def analyze_sentiment(self, text: str) -> Dict:
        """Analyze sentiment of a single text"""
        if not text or len(text.strip()) == 0:
            return {
                'sentiment': 'neutral',
                'score': 0.5,
                'confidence': 0
            }
        
        try:
            # Use transformer model
            result = self.sentiment_pipeline(text[:512])[0]  # Limit to 512 tokens
            
            sentiment = result['label'].lower()
            score = result['score']
            
            # Also get TextBlob analysis for comparison
            blob = TextBlob(text)
            polarity = blob.sentiment.polarity
            
            # Combine scores
            if sentiment == 'positive':
                final_score = (score + (polarity + 1) / 2) / 2
            else:
                final_score = (1 - score + (1 - (polarity + 1) / 2)) / 2
                sentiment = 'negative'
            
            # Determine final sentiment
            if final_score > 0.6:
                final_sentiment = 'positive'
            elif final_score < 0.4:
                final_sentiment = 'negative'
            else:
                final_sentiment = 'neutral'
            
            return {
                'sentiment': final_sentiment,
                'score': float(final_score),
                'confidence': float(score),
                'polarity': float(polarity)
            }
            
        except Exception as e:
            print(f"Sentiment analysis error: {e}")
            return {
                'sentiment': 'neutral',
                'score': 0.5,
                'confidence': 0,
                'error': str(e)
            }
    
    def analyze_review(self, review_text: str) -> Dict:
        """Comprehensive review analysis"""
        sentiment = self.analyze_sentiment(review_text)
        
        # Extract key aspects
        aspects = self.extract_aspects(review_text)
        
        # Generate summary
        summary = self.generate_summary(review_text)
        
        # Detect issues
        issues = self.detect_issues(review_text)
        
        return {
            'sentiment': sentiment,
            'aspects': aspects,
            'summary': summary,
            'issues': issues,
            'word_count': len(review_text.split()),
            'is_detailed': len(review_text.split()) > 50
        }
    
    def extract_aspects(self, text: str) -> Dict[str, str]:
        """Extract aspect-based sentiments"""
        aspects = {
            'cleanliness': ['clean', 'dirty', 'spotless', 'messy', 'tidy', 'hygiene'],
            'location': ['location', 'convenient', 'accessible', 'remote', 'central'],
            'communication': ['responsive', 'communicate', 'contact', 'reply', 'available'],
            'value': ['value', 'price', 'expensive', 'affordable', 'worth'],
            'amenities': ['amenities', 'facilities', 'equipment', 'features'],
            'comfort': ['comfortable', 'cozy', 'spacious', 'cramped', 'relaxing']
        }
        
        text_lower = text.lower()
        aspect_sentiments = {}
        
        for aspect, keywords in aspects.items():
            # Check if aspect is mentioned
            mentioned = any(keyword in text_lower for keyword in keywords)
            if mentioned:
                # Extract sentences containing aspect keywords
                sentences = [s for s in text.split('.') if any(k in s.lower() for k in keywords)]
                if sentences:
                    aspect_text = ' '.join(sentences)
                    sentiment = self.analyze_sentiment(aspect_text)
                    aspect_sentiments[aspect] = {
                        'sentiment': sentiment['sentiment'],
                        'score': sentiment['score']
                    }
        
        return aspect_sentiments
    
    def generate_summary(self, text: str, max_length: int = 100) -> str:
        """Generate a brief summary of the review"""
        # Simple extractive summarization
        sentences = [s.strip() for s in text.split('.') if s.strip()]
        
        if len(sentences) <= 2:
            return text
        
        # Score sentences by position and length
        scored_sentences = []
        for i, sentence in enumerate(sentences):
            score = (len(sentences) - i) / len(sentences)  # Position score
            score += min(len(sentence.split()) / 20, 1)  # Length score (up to 20 words)
            scored_sentences.append((score, sentence))
        
        # Get top 2 sentences
        scored_sentences.sort(reverse=True)
        summary = '. '.join([s[1] for s in scored_sentences[:2]]) + '.'
        
        return summary[:max_length] + '...' if len(summary) > max_length else summary
    
    def detect_issues(self, text: str) -> List[str]:
        """Detect potential issues or complaints in review"""
        issue_keywords = {
            'cleanliness': ['dirty', 'filthy', 'unclean', 'messy', 'stained'],
            'safety': ['unsafe', 'dangerous', 'broken', 'security', 'theft'],
            'noise': ['noisy', 'loud', 'disturbing', 'noise'],
            'maintenance': ['broken', 'damaged', 'not working', 'malfunction'],
            'misleading': ['different', 'not as described', 'misleading', 'disappointed'],
            'communication': ['unresponsive', 'rude', 'unhelpful', 'no response']
        }
        
        text_lower = text.lower()
        detected_issues = []
        
        for issue_type, keywords in issue_keywords.items():
            if any(keyword in text_lower for keyword in keywords):
                detected_issues.append(issue_type)
        
        return detected_issues
    
    def analyze_multiple_reviews(self, reviews: List[str]) -> Dict:
        """Analyze multiple reviews and provide aggregate insights"""
        if not reviews:
            return {
                'overall_sentiment': 'neutral',
                'average_score': 0.5,
                'total_reviews': 0
            }
        
        sentiments = []
        all_aspects = {}
        all_issues = []
        
        for review in reviews:
            analysis = self.analyze_review(review)
            sentiments.append(analysis['sentiment'])
            
            # Aggregate aspects
            for aspect, data in analysis['aspects'].items():
                if aspect not in all_aspects:
                    all_aspects[aspect] = []
                all_aspects[aspect].append(data['score'])
            
            # Aggregate issues
            all_issues.extend(analysis['issues'])
        
        # Calculate averages
        avg_score = sum(s['score'] for s in sentiments) / len(sentiments)
        
        # Determine overall sentiment
        positive_count = sum(1 for s in sentiments if s['sentiment'] == 'positive')
        negative_count = sum(1 for s in sentiments if s['sentiment'] == 'negative')
        
        if positive_count > negative_count * 1.5:
            overall_sentiment = 'positive'
        elif negative_count > positive_count * 1.5:
            overall_sentiment = 'negative'
        else:
            overall_sentiment = 'mixed'
        
        # Average aspect scores
        aspect_averages = {
            aspect: sum(scores) / len(scores)
            for aspect, scores in all_aspects.items()
        }
        
        # Count issues
        issue_counts = {}
        for issue in all_issues:
            issue_counts[issue] = issue_counts.get(issue, 0) + 1
        
        return {
            'overall_sentiment': overall_sentiment,
            'average_score': float(avg_score),
            'total_reviews': len(reviews),
            'sentiment_distribution': {
                'positive': positive_count,
                'neutral': len(sentiments) - positive_count - negative_count,
                'negative': negative_count
            },
            'aspect_scores': aspect_averages,
            'common_issues': sorted(issue_counts.items(), key=lambda x: x[1], reverse=True)[:5]
        }
    
    def generate_response_suggestion(self, review_text: str, rating: int) -> str:
        """Generate a suggested response for hosts"""
        sentiment = self.analyze_sentiment(review_text)
        
        if sentiment['sentiment'] == 'positive' and rating >= 4:
            return f"Thank you so much for your wonderful review! We're thrilled that you enjoyed your stay. We'd love to host you again in the future!"
        
        elif sentiment['sentiment'] == 'negative' or rating <= 2:
            issues = self.detect_issues(review_text)
            issue_text = ', '.join(issues) if issues else 'your concerns'
            return f"We sincerely apologize for your experience. We take {issue_text} very seriously and are working to address these issues immediately. We'd appreciate the opportunity to make it right. Please feel free to contact us directly."
        
        else:  # neutral or mixed
            return f"Thank you for your feedback! We appreciate you taking the time to share your experience. We're always working to improve and hope to welcome you back soon!"


# Initialize analyzer
sentiment_analyzer = SentimentAnalyzer()
