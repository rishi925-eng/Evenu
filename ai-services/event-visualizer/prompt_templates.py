"""
Prompt templates for event visualization
"""

VISUALIZATION_PROMPTS = {
    'birthday': {
        'base': 'A festive birthday party setup with balloons, decorations, cake table, and colorful lights',
        'formal': 'An elegant birthday celebration with sophisticated decor and ambient lighting',
        'kids': 'A fun, colorful kids birthday party with playful decorations and vibrant colors',
    },
    'wedding': {
        'base': 'A beautiful wedding venue with elegant floral arrangements, romantic lighting, and decorated chairs',
        'traditional': 'A traditional wedding setup with classic decorations and ceremonial elements',
        'modern': 'A contemporary wedding venue with minimalist design and modern aesthetics',
    },
    'corporate': {
        'base': 'A professional corporate event space with presentation screen, modern furniture, and business setup',
        'conference': 'A corporate conference room with rows of seating, stage, and projection setup',
        'networking': 'A professional networking event space with cocktail tables and ambient lighting',
    },
    'workshop': {
        'base': 'An interactive workshop space with whiteboard, seating arrangements, and collaborative workspace',
        'creative': 'A creative workshop environment with art supplies and inspiring decor',
        'tech': 'A tech workshop space with computers, screens, and modern equipment',
    }
}

def get_prompt_template(event_type, theme=None):
    """Get appropriate prompt template for event visualization"""
    event_type = event_type.lower()
    
    if event_type not in VISUALIZATION_PROMPTS:
        event_type = 'birthday'  # Default fallback
    
    templates = VISUALIZATION_PROMPTS[event_type]
    
    if theme and theme.lower() in templates:
        return templates[theme.lower()]
    
    return templates['base']
