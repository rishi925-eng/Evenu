#!/usr/bin/env python3
"""
Setup script for Evenuo AI Services
Run this before starting the application
"""

import os
import sys

def check_python_version():
    """Ensure Python 3.8+"""
    if sys.version_info < (3, 8):
        print("❌ Python 3.8 or higher is required")
        sys.exit(1)
    print("✅ Python version OK")

def check_env_file():
    """Check if .env file exists"""
    if not os.path.exists('.env'):
        print("⚠️  .env file not found")
        print("📝 Creating .env from .env.example...")
        if os.path.exists('.env.example'):
            import shutil
            shutil.copy('.env.example', '.env')
            print("✅ Created .env file - Please edit it with your API keys")
        else:
            print("❌ .env.example not found")
            return False
    else:
        print("✅ .env file exists")
    return True

def check_openai_key():
    """Check if OpenAI key is set"""
    from dotenv import load_dotenv
    load_dotenv()
    
    api_key = os.getenv('OPENAI_API_KEY', '')
    if not api_key or api_key.startswith('sk-xxxx'):
        print("⚠️  OpenAI API key not configured")
        print("📝 Get your key from: https://platform.openai.com/api-keys")
        print("   Add it to your .env file")
        return False
    print("✅ OpenAI API key configured")
    return True

def install_dependencies():
    """Check if dependencies are installed"""
    try:
        import fastapi
        import openai
        import uvicorn
        print("✅ Required packages installed")
        return True
    except ImportError as e:
        print(f"❌ Missing dependency: {e.name}")
        print("📦 Run: pip install -r requirements.txt")
        return False

def main():
    print("\n🚀 Evenuo AI Services Setup\n")
    
    check_python_version()
    
    if not install_dependencies():
        print("\n❌ Setup incomplete - install dependencies first")
        return
    
    check_env_file()
    has_key = check_openai_key()
    
    print("\n" + "="*50)
    if has_key:
        print("✅ Setup complete! You can start the server:")
        print("   python app.py")
    else:
        print("⚠️  Setup incomplete - configure OpenAI API key")
        print("   The server will start but AI features won't work")
    print("="*50 + "\n")

if __name__ == "__main__":
    main()
