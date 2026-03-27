import pool from '../db.js';

// Get user by ID
export const getUserById = async (userId) => {
  const connection = await pool.getConnection();
  const [users] = await connection.query(
    'SELECT id, email, full_name FROM users WHERE id = ?',
    [userId]
  );
  connection.release();
  return users[0] || null;
};

// Get user by email
export const getUserByEmail = async (email) => {
  const connection = await pool.getConnection();
  const [users] = await connection.query(
    'SELECT id, email, password_hash, full_name FROM users WHERE email = ?',
    [email]
  );
  connection.release();
  return users[0] || null;
};

// Delete expired sessions
export const cleanExpiredSessions = async () => {
  const connection = await pool.getConnection();
  await connection.query(
    'DELETE FROM sessions WHERE token_expires_at < NOW()'
  );
  connection.release();
};

// Get user's latest assessment
export const getUserLatestAssessment = async (userId) => {
  const connection = await pool.getConnection();
  const [assessments] = await connection.query(
    'SELECT * FROM stress_assessments WHERE user_id = ? ORDER BY created_at DESC LIMIT 1',
    [userId]
  );
  connection.release();
  return assessments[0] || null;
};

// Count user's recommendations by category
export const countRecommendationsByCategory = async (userId) => {
  const connection = await pool.getConnection();
  const [results] = await connection.query(
    `SELECT category, COUNT(*) as count FROM recommendations 
     WHERE user_id = ? GROUP BY category`,
    [userId]
  );
  connection.release();
  
  return results.reduce((acc, row) => {
    acc[row.category] = row.count;
    return acc;
  }, {});
};

// Get user's schedule
export const getUserSchedule = async (userId) => {
  const connection = await pool.getConnection();
  const [schedules] = await connection.query(
    'SELECT * FROM daily_schedules WHERE user_id = ?',
    [userId]
  );
  connection.release();
  return schedules[0] || null;
};

// Get user's profile
export const getUserProfile = async (userId) => {
  const connection = await pool.getConnection();
  const [profiles] = await connection.query(
    'SELECT * FROM user_profiles WHERE user_id = ?',
    [userId]
  );
  connection.release();
  return profiles[0] || null;
};
