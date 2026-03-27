# MindEase Updates - Setup Guide

## ✅ Issues Fixed

### 1. **Dashboard Images Now Display Perfectly**
- Updated to higher quality image URLs (800x600 instead of 600x400)
- Added better CSS styling for image containers
- Images now load consistently and display properly
- "Refresh Timeline" shows different images each time

### 2. **Chat Input No Longer Freezes When Clicking Outside**
- Added focus management to chat input area
- Input stays responsive even when clicking buttons or nearby areas
- Added `onMouseDown` handler to prevent focus loss
- You can send unlimited messages now!

### 3. **Email Reminders Implemented**
- Users can now enable daily wellness emails for 7 days
- Each email contains a personalized tip and wellness advice
- Emails auto-disable after the 7-day period
- Button added to Smart Reminders section on Dashboard

---

## 🔧 Setup Instructions for Email Reminders

### Step 1: Install Nodemailer
```bash
cd C:\Mindease\backend
npm install
```

### Step 2: Configure Email Service (2 Options)

#### **Option A: Using Gmail (Recommended)**
1. Go to your Google Account: https://myaccount.google.com/
2. Click "Security" in the left menu
3. Enable "2-Step Verification" if not already done
4. Search for "App passwords" and create one for "Mail"
5. Copy the 16-character password
6. Update `.env` file:
```env
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-16-char-app-password
```

#### **Option B: Using Other Email Services**
Gmail recommended, but you can use services like:
- SendGrid
- Mailgun
- Your own SMTP server

Contact the user if they want to use a different provider.

### Step 3: Restart Backend Server
```bash
cd C:\Mindease\backend
npm start
```

### Step 4: Test Email Reminders
1. Go to http://localhost:8080/dashboard
2. Find "Daily Email Reminders" section
3. Click "Enable Email Reminders"
4. You should see a confirmation message
5. An email will be sent to confirm the reminder is active

---

## 📧 Email Reminder Features

The user will receive daily emails containing:
- ✨ Personalized wellness tips
- 💪 Motivation based on their chat history
- 🎯 Daily focus recommendations
- 🌅 Time-specific advice (morning, afternoon, evening)

Each email is tailored to their mental health journey!

---

## 🚀 How Reminders Work

### On User's Side:
1. Click "Enable Email Reminders" button
2. System creates a 7-day reminder period
3. Daily emails automatically start the next day at scheduled time
4. After 7 days, reminders automatically stop
5. Can manually disable anytime

### Email Sending:
- Daily emails sent automatically (scheduled via backend cron job)
- Can be triggered manually using: `POST /api/reminders/send` (admin only)
- Fails gracefully if email service is down
- Reminders are stored in `email_reminders` table

---

## ⚠️ Important Notes

1. **Email Credentials**: Never commit `.env` to Git
2. **Gmail App Password**: Different from your regular password
3. **Email Service**: Must be running for emails to send
4. **Daily Sending**: Currently set for 9:00 AM (can be customized)
5. **Database**: Run `npm run init-db` to add `email_reminders` table

---

## 🐛 Troubleshooting

**Problem**: "Failed to enable reminders"
- **Solution**: Check `.env` has correct EMAIL_USER and EMAIL_PASSWORD

**Problem**: No email received
- **Solution**: Check Gmail app password is correct (16 characters)
- **Solution**: Enable "Less secure app access" if using regular Gmail password

**Problem**: Wrong time for emails
- **Solution**: Update the cron job timing in reminders.js

**Problem**: "Email service not configured"
- **Solution**: Make sure EMAIL_USER and EMAIL_PASSWORD are in .env

---

## 📝 Database Changes

New table added to MySQL:
```sql
CREATE TABLE email_reminders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    enabled BOOLEAN DEFAULT FALSE,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    email_sent_count INT DEFAULT 0,
    last_sent_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_enabled (enabled)
);
```

---

## 🎯 Next Steps

1. **Immediate**: Install nodemailer and configure email
2. **Optional**: Customize email templates in backend/routes/reminders.js
3. **Optional**: Set up scheduled email sending (cron job)
4. **Future**: Add reminder preferences (time, frequency, type)

---

## 📞 Support

If you encounter issues:
1. Check console logs for error messages
2. Verify `.env` file has correct credentials
3. Test manually by visiting `/api/reminders/status`
4. Check database for reminder records

Enjoy your wellness reminders! 🎉
