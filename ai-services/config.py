"""
Configuration for AI services
"""

import os
from dotenv import load_dotenv

load_dotenv()

# OpenAI Configuration
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "")
OPENAI_MODEL = os.getenv("MODEL_NAME", "gpt-4")
EMBEDDING_MODEL = os.getenv("EMBEDDING_MODEL", "text-embedding-ada-002")
IMAGE_MODEL = os.getenv("IMAGE_MODEL", "dall-e-3")

# Database Configuration
DB_CONFIG = {
    "host": os.getenv("DB_HOST", "localhost"),
    "port": int(os.getenv("DB_PORT", 5432)),
    "database": os.getenv("DB_NAME", "evenuo"),
    "user": os.getenv("DB_USER", "postgres"),
    "password": os.getenv("DB_PASSWORD", ""),
}

# Service Settings
DEBUG = os.getenv("DEBUG", "True").lower() == "true"
LOG_LEVEL = os.getenv("LOG_LEVEL", "INFO")

# Risk Thresholds
RISK_THRESHOLDS = {
    "low": 40,
    "medium": 70,
    "high": 100
}

# Pricing Weights
PRICING_WEIGHTS = {
    "demand": 0.3,
    "location": 0.2,
    "event": 0.15,
    "time": 0.15,
    "capacity": 0.2
}
