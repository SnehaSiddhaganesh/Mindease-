import pool from '../db.js';

// Get stress assessments
export const getAssessments = async (req, res) => {
  try {
    const userId = req.user.id;

    const connection = await pool.getConnection();
    const [assessments] = await connection.query(
      'SELECT * FROM stress_assessments WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );

    connection.release();

    res.json({ assessments });
  } catch (error) {
    console.error('Get assessments error:', error);
    res.status(500).json({ error: 'Failed to fetch assessments' });
  }
};

// Create stress assessment
export const createAssessment = async (req, res) => {
  try {
    const userId = req.user.id;
    const {
      stressLevel,
      moodScore,
      energyScore,
      focusScore,
      totalScore,
      assessmentData,
    } = req.body;

    // Validation
    if (!stressLevel || !totalScore) {
      return res.status(400).json({ error: 'Stress level and total score are required' });
    }

    const validStressLevels = ['low', 'moderate', 'high'];
    if (!validStressLevels.includes(stressLevel)) {
      return res.status(400).json({ error: 'Invalid stress level' });
    }

    const connection = await pool.getConnection();
    const [result] = await connection.query(
      `INSERT INTO stress_assessments 
       (user_id, stress_level, mood_score, energy_score, focus_score, total_score, assessment_data)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        stressLevel,
        moodScore || null,
        energyScore || null,
        focusScore || null,
        totalScore,
        assessmentData ? JSON.stringify(assessmentData) : null,
      ]
    );

    connection.release();

    res.status(201).json({
      message: 'Assessment created successfully',
      assessment: {
        id: result.insertId,
        userId,
        stressLevel,
        moodScore,
        energyScore,
        focusScore,
        totalScore,
        assessmentData,
      },
    });
  } catch (error) {
    console.error('Create assessment error:', error);
    res.status(500).json({ error: 'Failed to create assessment' });
  }
};

// Get assessment statistics
export const getAssessmentStats = async (req, res) => {
  try {
    const userId = req.user.id;
    const { days = 30 } = req.query;

    const connection = await pool.getConnection();

    // Get recent assessments
    const [assessments] = await connection.query(
      `SELECT * FROM stress_assessments 
       WHERE user_id = ? AND created_at >= DATE_SUB(NOW(), INTERVAL ? DAY)
       ORDER BY created_at DESC`,
      [userId, days]
    );

    // Calculate statistics
    const totalCount = assessments.length;
    const avgMoodScore = assessments.length > 0
      ? (assessments.reduce((sum, a) => sum + (a.mood_score || 0), 0) / assessments.length).toFixed(2)
      : 0;
    const avgEnergyScore = assessments.length > 0
      ? (assessments.reduce((sum, a) => sum + (a.energy_score || 0), 0) / assessments.length).toFixed(2)
      : 0;
    const avgFocusScore = assessments.length > 0
      ? (assessments.reduce((sum, a) => sum + (a.focus_score || 0), 0) / assessments.length).toFixed(2)
      : 0;

    const stressLevelCounts = {
      low: assessments.filter((a) => a.stress_level === 'low').length,
      moderate: assessments.filter((a) => a.stress_level === 'moderate').length,
      high: assessments.filter((a) => a.stress_level === 'high').length,
    };

    connection.release();

    res.json({
      statistics: {
        totalCount,
        avgMoodScore: parseFloat(avgMoodScore),
        avgEnergyScore: parseFloat(avgEnergyScore),
        avgFocusScore: parseFloat(avgFocusScore),
        stressLevelCounts,
      },
    });
  } catch (error) {
    console.error('Get assessment stats error:', error);
    res.status(500).json({ error: 'Failed to fetch assessment statistics' });
  }
};
