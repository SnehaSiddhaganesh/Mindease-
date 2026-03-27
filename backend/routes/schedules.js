import pool from '../db.js';

// Get Daily Schedule
export const getDailySchedule = async (req, res) => {
  try {
    const userId = req.user.id;

    const connection = await pool.getConnection();
    const [schedules] = await connection.query(
      'SELECT * FROM daily_schedules WHERE user_id = ? LIMIT 1',
      [userId]
    );

    connection.release();

    if (schedules.length === 0) {
      return res.status(404).json({ error: 'Schedule not found' });
    }

    res.json({ schedule: schedules[0] });
  } catch (error) {
    console.error('Get daily schedule error:', error);
    res.status(500).json({ error: 'Failed to fetch schedule' });
  }
};

// Create or Update Daily Schedule
export const upsertDailySchedule = async (req, res) => {
  try {
    const userId = req.user.id;
    const {
      wakeUpTime,
      sleepTime,
      workStart,
      workEnd,
      breakfastTime,
      lunchTime,
      dinnerTime,
      exerciseTime,
    } = req.body;

    // Validation
    if (
      !wakeUpTime ||
      !sleepTime ||
      !workStart ||
      !workEnd ||
      !breakfastTime ||
      !lunchTime ||
      !dinnerTime ||
      !exerciseTime
    ) {
      return res.status(400).json({ error: 'All schedule fields are required' });
    }

    const connection = await pool.getConnection();

    // Check if schedule exists
    const [existing] = await connection.query(
      'SELECT id FROM daily_schedules WHERE user_id = ?',
      [userId]
    );

    if (existing.length > 0) {
      // Update
      await connection.query(
        `UPDATE daily_schedules SET 
         wake_up_time = ?, sleep_time = ?, work_start = ?, work_end = ?,
         breakfast_time = ?, lunch_time = ?, dinner_time = ?, exercise_time = ?
         WHERE user_id = ?`,
        [
          wakeUpTime,
          sleepTime,
          workStart,
          workEnd,
          breakfastTime,
          lunchTime,
          dinnerTime,
          exerciseTime,
          userId,
        ]
      );
    } else {
      // Insert
      await connection.query(
        `INSERT INTO daily_schedules 
         (user_id, wake_up_time, sleep_time, work_start, work_end, 
          breakfast_time, lunch_time, dinner_time, exercise_time)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          userId,
          wakeUpTime,
          sleepTime,
          workStart,
          workEnd,
          breakfastTime,
          lunchTime,
          dinnerTime,
          exerciseTime,
        ]
      );
    }

    connection.release();

    res.json({
      message: 'Schedule saved successfully',
      schedule: {
        userId,
        wakeUpTime,
        sleepTime,
        workStart,
        workEnd,
        breakfastTime,
        lunchTime,
        dinnerTime,
        exerciseTime,
      },
    });
  } catch (error) {
    console.error('Upsert daily schedule error:', error);
    res.status(500).json({ error: 'Failed to save schedule' });
  }
};
