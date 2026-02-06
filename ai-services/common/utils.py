"""
Common utilities for AI services
"""

import os
from typing import Optional

def get_env_variable(key: str, default: Optional[str] = None) -> str:
    """Get environment variable with optional default"""
    value = os.getenv(key, default)
    if value is None:
        raise ValueError(f"Environment variable {key} is not set")
    return value

def format_currency(amount: float, currency: str = "INR") -> str:
    """Format amount as currency string"""
    if currency == "INR":
        return f"₹{amount:,.2f}"
    return f"{amount:,.2f}"

def validate_date(date_string: str) -> bool:
    """Validate date string format (YYYY-MM-DD)"""
    try:
        from datetime import datetime
        datetime.strptime(date_string, "%Y-%m-%d")
        return True
    except ValueError:
        return False
