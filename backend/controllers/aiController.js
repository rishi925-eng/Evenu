const axios = require('axios');
require('dotenv').config();

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

// Get AI Space Suggestions
exports.getAISuggestions = async (req, res) => {
  try {
    const { eventType, city, capacity, budget } = req.body;

    const response = await axios.post(`${AI_SERVICE_URL}/match/suggestions`, {
      event_type: eventType,
      city,
      capacity,
      budget,
    });

    res.json({
      success: true,
      suggestions: response.data.matches || [],
    });
  } catch (error) {
    console.error('AI suggestions error:', error.message);
    res.status(500).json({ 
      error: 'Failed to get AI suggestions',
      fallback: []
    });
  }
};

// Generate Event Visualization
exports.generateVisualization = async (req, res) => {
  try {
    const { spaceId, eventType, theme } = req.body;

    const response = await axios.post(`${AI_SERVICE_URL}/visualize/generate`, {
      space_id: spaceId,
      event_type: eventType,
      theme: theme || 'modern',
    });

    res.json({
      success: true,
      visualization: response.data,
    });
  } catch (error) {
    console.error('Visualization error:', error.message);
    res.status(500).json({ error: 'Failed to generate visualization' });
  }
};

// Get Dynamic Pricing
exports.getDynamicPricing = async (req, res) => {
  try {
    const { spaceId, date, eventType, duration } = req.body;

    const response = await axios.post(`${AI_SERVICE_URL}/pricing/calculate`, {
      space_id: spaceId,
      date,
      event_type: eventType,
      duration,
    });

    res.json({
      success: true,
      pricing: response.data,
    });
  } catch (error) {
    console.error('Pricing error:', error.message);
    res.status(500).json({ error: 'Failed to calculate pricing' });
  }
};

// Get Risk Assessment
exports.getRiskAssessment = async (req, res) => {
  try {
    const { userId, spaceId, eventType, guests } = req.body;

    const response = await axios.post(`${AI_SERVICE_URL}/risk/assess`, {
      user_id: userId,
      space_id: spaceId,
      event_type: eventType,
      guests,
    });

    res.json({
      success: true,
      assessment: response.data,
    });
  } catch (error) {
    console.error('Risk assessment error:', error.message);
    res.status(500).json({ error: 'Failed to assess risk' });
  }
};

module.exports = exports;
