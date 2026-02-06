const db = require('../config/db');

module.exports = async (req, res, next) => {
  try {
    const { booking_id } = req.body;

    // Get risk assessment
    const result = await db.query(
      'SELECT * FROM ai_risk_log WHERE booking_id = $1 ORDER BY created_at DESC LIMIT 1',
      [booking_id]
    );

    if (result.rows.length > 0) {
      const risk = result.rows[0];
      
      if (risk.flagged && risk.risk_level === 'high') {
        return res.status(403).json({
          error: 'Booking flagged for high risk',
          risk_details: risk,
        });
      }

      req.riskAssessment = risk;
    }

    next();
  } catch (error) {
    console.error('Risk check error:', error);
    next(); // Continue even if risk check fails
  }
};
