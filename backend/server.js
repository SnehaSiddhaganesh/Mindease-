import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Import routes
import * as authRoutes from './routes/auth.js';
import * as scheduleRoutes from './routes/schedules.js';
import * as recommendationRoutes from './routes/recommendations.js';
import * as assessmentRoutes from './routes/assessments.js';
import * as chatRoutes from './routes/chat.js';

// Import middleware
import { verifyToken } from './middleware/auth.js';

dotenv.config();

const app = express();   // ✅ पहले app बनाओ

// Middleware
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || origin.includes('localhost') || origin.includes('127.0.0.1')) {
      callback(null, true);
    } else if (process.env.CORS_ORIGIN && origin === process.env.CORS_ORIGIN) {
      callback(null, true);
    } else {
      callback(new Error('CORS not allowed'));
    }
  },
  credentials: true,
}));

app.use(express.json());

// ================= ROUTES =================

// Auth routes
app.post('/api/auth/signup', authRoutes.signUp);
app.post('/api/auth/signin', authRoutes.signIn);
app.post('/api/auth/signout', verifyToken, authRoutes.signOut);
app.get('/api/auth/me', verifyToken, authRoutes.getCurrentUser);

// Schedule
app.get('/api/schedules', verifyToken, scheduleRoutes.getDailySchedule);
app.post('/api/schedules', verifyToken, scheduleRoutes.upsertDailySchedule);
app.put('/api/schedules', verifyToken, scheduleRoutes.upsertDailySchedule);

// Recommendations
app.get('/api/recommendations', verifyToken, recommendationRoutes.getRecommendations);
app.post('/api/recommendations', verifyToken, recommendationRoutes.createRecommendation);
app.put('/api/recommendations/:id', verifyToken, recommendationRoutes.updateRecommendation);
app.delete('/api/recommendations/:id', verifyToken, recommendationRoutes.deleteRecommendation);
app.delete('/api/recommendations', verifyToken, recommendationRoutes.deleteTodaysRecommendations);

// Assessment
app.get('/api/assessments', verifyToken, assessmentRoutes.getAssessments);
app.post('/api/assessments', verifyToken, assessmentRoutes.createAssessment);
app.get('/api/assessments/stats', verifyToken, assessmentRoutes.getAssessmentStats);

// ✅ Chat routes (ONLY THIS KEEP)
app.get('/api/chat/history', verifyToken, chatRoutes.getChatHistory);
app.post('/api/chat', verifyToken, chatRoutes.sendChatMessage);

// ==========================================

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`);
});