const express = require('express');
const router = express.Router();
const axios = require('axios');

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

// Get AI Space Suggestions
router.post('/suggestions', async (req, res) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/match/suggest`, req.body);
    res.json({
      success: true,
      suggestions: response.data,
    });
  } catch (error) {
    console.error('AI suggestions error:', error);
    res.status(500).json({ error: 'Failed to get AI suggestions' });
  }
});

// Generate Event Visualization
router.post('/visualize', async (req, res) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/visualize/generate`, req.body);
    res.json({
      success: true,
      visualization: response.data,
    });
  } catch (error) {
    console.error('AI visualization error:', error);
    res.status(500).json({ error: 'Failed to generate visualization' });
  }
});

// Get Dynamic Pricing
router.post('/pricing', async (req, res) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/pricing/calculate`, req.body);
    res.json({
      success: true,
      pricing: response.data,
    });
  } catch (error) {
    console.error('AI pricing error:', error);
    res.status(500).json({ error: 'Failed to calculate pricing' });
  }
});

// Risk Detection
router.post('/risk', async (req, res) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/risk/detect`, req.body);
    res.json({
      success: true,
      risk: response.data,
    });
  } catch (error) {
    console.error('AI risk detection error:', error);
    res.status(500).json({ error: 'Failed to detect risk' });
  }
});

// Sentiment Analysis for Reviews
router.post('/sentiment', async (req, res) => {
  try {
    const { text } = req.body;
    
    // Simple sentiment analysis fallback
    const positiveWords = ['great', 'excellent', 'amazing', 'wonderful', 'fantastic', 'good', 'love', 'best', 'perfect'];
    const negativeWords = ['bad', 'terrible', 'poor', 'worst', 'horrible', 'disappointing', 'awful', 'hate'];
    
    const textLower = text.toLowerCase();
    let score = 0;
    
    positiveWords.forEach(word => {
      if (textLower.includes(word)) score += 0.2;
    });
    
    negativeWords.forEach(word => {
      if (textLower.includes(word)) score -= 0.2;
    });
    
    score = Math.max(-1, Math.min(1, score));
    
    let sentiment = 'neutral';
    if (score > 0.2) sentiment = 'positive';
    if (score < -0.2) sentiment = 'negative';
    
    res.json({
      success: true,
      sentiment,
      score,
    });
  } catch (error) {
    console.error('Sentiment analysis error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze sentiment',
      sentiment: 'neutral',
      score: 0
    });
  }
});

module.exports = router;
