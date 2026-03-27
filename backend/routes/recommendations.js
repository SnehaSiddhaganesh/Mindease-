import pool from '../db.js';

// Get all recommendations for a user
export const getRecommendations = async (req, res) => {
  try {
    const userId = req.user.id;
    const { category } = req.query;

    const connection = await pool.getConnection();
    let query = 'SELECT * FROM recommendations WHERE user_id = ?';
    const params = [userId];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    query += ' ORDER BY created_at DESC';

    const [recommendations] = await connection.query(query, params);

    connection.release();

    res.json({ recommendations });
  } catch (error) {
    console.error('Get recommendations error:', error);
    res.status(500).json({ error: 'Failed to fetch recommendations' });
  }
};

// Create recommendation
export const createRecommendation = async (req, res) => {
  try {
    const userId = req.user.id;
    const {
      category,
      title,
      description,
      timeSlot,
      youtubeUrl,
      imageUrl,
    } = req.body;

    if (!category || !title) {
      return res
        .status(400)
        .json({ error: 'Category and title are required' });
    }

    const connection = await pool.getConnection();
    const [result] = await connection.query(
      `INSERT INTO recommendations 
       (user_id, category, title, description, time_slot, youtube_url, image_url)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [userId, category, title, description || null, timeSlot || null, youtubeUrl || null, imageUrl || null]
    );

    connection.release();

    res.status(201).json({
      message: 'Recommendation created successfully',
      recommendation: {
        id: result.insertId,
        userId,
        category,
        title,
        description,
        timeSlot,
        youtubeUrl,
        imageUrl,
        isCompleted: false,
      },
    });
  } catch (error) {
    console.error('Create recommendation error:', error);
    res.status(500).json({ error: 'Failed to create recommendation' });
  }
};

// Update recommendation completion status
export const updateRecommendation = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { isCompleted, feedback } = req.body;

    const connection = await pool.getConnection();

    // Check if recommendation belongs to user
    const [recommendations] = await connection.query(
      'SELECT id FROM recommendations WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (recommendations.length === 0) {
      connection.release();
      return res
        .status(404)
        .json({ error: 'Recommendation not found' });
    }

    // Update recommendation
    await connection.query(
      'UPDATE recommendations SET is_completed = ?, feedback = ? WHERE id = ?',
      [isCompleted || false, feedback || null, id]
    );

    connection.release();

    res.json({
      message: 'Recommendation updated successfully',
    });
  } catch (error) {
    console.error('Update recommendation error:', error);
    res.status(500).json({ error: 'Failed to update recommendation' });
  }
};

// Delete recommendation
export const deleteRecommendation = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    const connection = await pool.getConnection();

    // Check if recommendation belongs to user
    const [recommendations] = await connection.query(
      'SELECT id FROM recommendations WHERE id = ? AND user_id = ?',
      [id, userId]
    );

    if (recommendations.length === 0) {
      connection.release();
      return res
        .status(404)
        .json({ error: 'Recommendation not found' });
    }

    // Delete recommendation
    await connection.query('DELETE FROM recommendations WHERE id = ?', [
      id,
    ]);

    connection.release();

    res.json({
      message: 'Recommendation deleted successfully',
    });
  } catch (error) {
    console.error('Delete recommendation error:', error);
    res.status(500).json({ error: 'Failed to delete recommendation' });
  }
};

// Delete all recommendations for today
export const deleteTodaysRecommendations = async (req, res) => {
  try {
    const userId = req.user.id;
    const today = new Date().toISOString().split('T')[0];

    const connection = await pool.getConnection();

    // Delete all recommendations created today
    await connection.query(
      'DELETE FROM recommendations WHERE user_id = ? AND DATE(created_at) = ?',
      [userId, today]
    );

    connection.release();

    res.json({
      message: 'Today\'s recommendations cleared successfully',
    });
  } catch (error) {
    console.error('Delete today\'s recommendations error:', error);
    res.status(500).json({ error: 'Failed to delete recommendations' });
  }
};
