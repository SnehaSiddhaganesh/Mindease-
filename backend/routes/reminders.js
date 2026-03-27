import pool from '../db.js';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// Configure email service
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'your-email@gmail.com',
    pass: process.env.EMAIL_PASSWORD || 'your-app-password',
  },
});

// Enable email reminders for 7 days
export const enableReminders = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const connection = await pool.getConnection();

    // Check if reminder already exists for this user
    const [existing] = await connection.query(
      'SELECT id FROM email_reminders WHERE user_id = ? AND enabled = TRUE',
      [userId]
    );

    if (existing && existing.length > 0) {
      connection.release();
      return res.status(400).json({ error: 'Reminders already enabled' });
    }

    // Calculate 7-day reminder period
    const startDate = new Date();
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);

    // Create reminder record
    await connection.query(
      'INSERT INTO email_reminders (user_id, enabled, start_date, end_date) VALUES (?, ?, ?, ?)',
      [userId, true, startDate.toISOString().split('T')[0], endDate.toISOString().split('T')[0]]
    );

    // Get user email
    const [users] = await connection.query(
      'SELECT email FROM users WHERE id = ?',
      [userId]
    );

    connection.release();

    if (users && users.length > 0) {
      const userEmail = users[0].email;
      
      // Send confirmation email
      await sendReminderConfirmationEmail(userEmail);
    }

    res.json({
      success: true,
      message: 'Email reminders enabled for 7 days',
      reminderDetails: {
        startDate: startDate.toDateString(),
        endDate: endDate.toDateString(),
        frequency: 'Daily at 9:00 AM',
      },
    });
  } catch (error) {
    console.error('Enable reminders error:', error);
    res.status(500).json({ error: 'Failed to enable reminders' });
  }
};

// Disable email reminders
export const disableReminders = async (req, res) => {
  try {
    const userId = req.user.id;

    const connection = await pool.getConnection();

    await connection.query(
      'UPDATE email_reminders SET enabled = FALSE WHERE user_id = ?',
      [userId]
    );

    connection.release();

    res.json({
      success: true,
      message: 'Email reminders disabled',
    });
  } catch (error) {
    console.error('Disable reminders error:', error);
    res.status(500).json({ error: 'Failed to disable reminders' });
  }
};

// Get reminder status
export const getReminderStatus = async (req, res) => {
  try {
    const userId = req.user.id;

    const connection = await pool.getConnection();

    const [reminders] = await connection.query(
      'SELECT id, enabled, start_date, end_date, email_sent_count, last_sent_at FROM email_reminders WHERE user_id = ? ORDER BY created_at DESC LIMIT 1',
      [userId]
    );

    connection.release();

    if (!reminders || reminders.length === 0) {
      return res.json({
        enabled: false,
        message: 'No active reminders',
      });
    }

    const reminder = reminders[0];

    res.json({
      enabled: reminder.enabled,
      startDate: reminder.start_date,
      endDate: reminder.end_date,
      emailsSent: reminder.email_sent_count,
      lastSent: reminder.last_sent_at,
    });
  } catch (error) {
    console.error('Get reminder status error:', error);
    res.status(500).json({ error: 'Failed to get reminder status' });
  }
};

// Send daily reminder emails (to be called by a scheduler/cron job)
export const sendDailyReminders = async () => {
  try {
    console.log('📧 Sending daily reminder emails...');
    
    const connection = await pool.getConnection();

    // Get all active reminders that need to be sent today
    const today = new Date().toISOString().split('T')[0];
    
    const [activeReminders] = await connection.query(
      `SELECT r.id, r.user_id, u.email, u.full_name, r.end_date
       FROM email_reminders r
       JOIN users u ON r.user_id = u.id
       WHERE r.enabled = TRUE 
       AND DATE(r.start_date) <= DATE(?)
       AND DATE(r.end_date) >= DATE(?)
       AND (r.last_sent_at IS NULL OR DATE(r.last_sent_at) < DATE(?))`,
      [today, today, today]
    );

    console.log(`Found ${activeReminders?.length || 0} reminders to send`);

    if (!activeReminders || activeReminders.length === 0) {
      connection.release();
      return { success: true, emailsSent: 0 };
    }

    let emailsSent = 0;

    for (const reminder of activeReminders) {
      try {
        // Get user's recent chat messages for context
        const [messages] = await connection.query(
          `SELECT content FROM chat_messages 
           WHERE user_id = ? AND role = 'assistant'
           ORDER BY created_at DESC LIMIT 3`,
          [reminder.user_id]
        );

        // Send personalized email
        await sendMindfulnessReminder(
          reminder.email,
          reminder.full_name,
          messages || []
        );

        // Update reminder record
        await connection.query(
          `UPDATE email_reminders 
           SET email_sent_count = email_sent_count + 1, last_sent_at = NOW()
           WHERE id = ?`,
          [reminder.id]
        );

        emailsSent++;
      } catch (error) {
        console.error(`Error sending email to ${reminder.email}:`, error.message);
      }
    }

    connection.release();

    console.log(`✅ Successfully sent ${emailsSent} reminder emails`);
    return { success: true, emailsSent };
  } catch (error) {
    console.error('Send daily reminders error:', error);
    return { success: false, error: error.message };
  }
};

// Helper function to send confirmation email
async function sendReminderConfirmationEmail(userEmail) {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: userEmail,
    subject: '🎉 MindEase Daily Reminder Enabled',
    html: `
      <h2>Daily Reminder Enabled!</h2>
      <p>You'll receive daily wellness reminders for the next 7 days.</p>
      <p>Each morning at 9:00 AM, you'll get:</p>
      <ul>
        <li>✨ Personalized wellness tip</li>
        <li>💪 Motivation from your conversations</li>
        <li>🎯 Daily focus recommendations</li>
      </ul>
      <p><strong>This helps you:</strong></p>
      <ul>
        <li>Stay consistent with your wellness routine</li>
        <li>Remember your mental health goals</li>
        <li>Maintain positive habits</li>
      </ul>
      <p>If you want to disable reminders, just let us know!</p>
      <p>Take care! 💙<br/>The MindEase Team</p>
    `,
  };

  return transporter.sendMail(mailOptions);
}

// Helper function to send mindfulness reminder
async function sendMindfulnessReminder(userEmail, userName, recentMessages) {
  const tips = [
    '🌅 Start your day with 5 minutes of meditation to set a positive tone.',
    '🚶 Take a 10-minute walk. Movement is great for mental health!',
    '💧 Remember to drink water throughout the day. Hydration affects mood!',
    '🎵 Listen to your favorite calming music for 15 minutes.',
    '📝 Write down 3 things you\'re grateful for today.',
    '🧘 Try a quick breathing exercise: 4-in, hold 4, breathe out 4.',
    '🤝 Reach out to someone you care about. Connection matters!',
    '🌿 Spend 5 minutes in nature, even if it\'s just looking out a window.',
    '👥 Practice self-compassion. You\'re doing better than you think!',
    '⏸️ Take a break. Rest is productive too!',
  ];

  const randomTip = tips[Math.floor(Math.random() * tips.length)];

  let messageContext = '';
  if (recentMessages && recentMessages.length > 0) {
    messageContext = `<p><strong>Based on our recent conversations, remember:</strong> Keep working on what you're doing. You're making progress! 💪</p>`;
  }

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: userEmail,
    subject: `☀️ Your Daily MindEase Wellness Reminder`,
    html: `
      <h2>Good Morning, ${userName}! 🌟</h2>
      <p>Here's your daily wellness tip:</p>
      <div style="background-color: #f0f4ff; padding: 15px; border-radius: 8px; margin: 15px 0;">
        <h3>${randomTip}</h3>
      </div>
      ${messageContext}
      <p><strong>Remember:</strong> You deserve to take care of yourself. Small actions lead to big changes! 🌱</p>
      <p>Visit your dashboard to:</p>
      <ul>
        <li>✨ Chat with MindEase AI</li>
        <li>📅 Review your daily timeline</li>
        <li>💭 Share your feelings</li>
      </ul>
      <p>Take care! 💙<br/>The MindEase Team</p>
      <hr/>
      <p style="font-size: 12px; color: #999;">
        Want to change your reminder preferences? Visit your settings to disable or adjust reminders.
      </p>
    `,
  };

  return transporter.sendMail(mailOptions);
}

export default {
  enableReminders,
  disableReminders,
  getReminderStatus,
  sendDailyReminders,
};
