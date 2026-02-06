from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import uvicorn
import sys
import os

# Load environment variables
load_dotenv()

# Add current directory and subdirectories to Python path
current_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, current_dir)

# Add subdirectories to path
for subdir in ['space-matcher', 'event-visualizer', 'pricing-engine', 'risk-detection', 'recommendation-engine', 'review-analysis']:
    sys.path.insert(0, os.path.join(current_dir, subdir))

# Try importing route modules
try:
    import space_matcher.routes as matcher_routes
    matcher_router = matcher_routes.router
    print("✅ Space matcher routes loaded")
except Exception as e:
    print(f"⚠️  Space matcher routes not loaded: {e}")
    matcher_router = None

try:
    import event_visualizer.routes as visualizer_routes
    visualizer_router = visualizer_routes.router
    print("✅ Event visualizer routes loaded")
except Exception as e:
    print(f"⚠️  Event visualizer routes not loaded: {e}")
    visualizer_router = None

try:
    import pricing_engine.routes as pricing_routes
    pricing_router = pricing_routes.router
    print("✅ Pricing engine routes loaded")
except Exception as e:
    print(f"⚠️  Pricing engine routes not loaded: {e}")
    pricing_router = None

try:
    import risk_detection.routes as risk_routes
    risk_router = risk_routes.router
    print("✅ Risk detection routes loaded")
except Exception as e:
    print(f"⚠️  Risk detection routes not loaded: {e}")
    risk_router = None

try:
    from recommendation_engine.routes import router as recommendation_router
    print("✅ Recommendation engine routes loaded")
except Exception as e:
    print(f"⚠️  Recommendation engine routes not loaded: {e}")
    recommendation_router = None

try:
    from review_analysis.routes import router as review_router
    print("✅ Review analysis routes loaded")
except Exception as e:
    print(f"⚠️  Review analysis routes not loaded: {e}")
    review_router = None


app = FastAPI(
    title="Evenuo AI Services",
    description="AI-powered microservices for event space marketplace",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
if matcher_router:
    app.include_router(matcher_router, prefix="/match", tags=["Space Matcher"])
if visualizer_router:
    app.include_router(visualizer_router, prefix="/visualize", tags=["Event Visualizer"])
if pricing_router:
    app.include_router(pricing_router, prefix="/pricing", tags=["Pricing Engine"])
if risk_router:
    app.include_router(risk_router, prefix="/risk", tags=["Risk Detection"])
if recommendation_router:
    app.include_router(recommendation_router, tags=["Recommendations"])
if review_router:
    app.include_router(review_router, tags=["Review Analysis"])

@app.get("/")
def read_root():
    return {
        "message": "Evenuo AI Services",
        "version": "1.0.0",
        "services": ["matcher", "visualizer", "pricing", "risk"]
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}

if __name__ == "__main__":
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)
