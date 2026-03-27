# Mindease Migration Checklist

## Pre-Setup Verification

- [ ] MySQL Server installed and running
- [ ] MySQL credentials: root / 9763845234
- [ ] Node.js 16+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] Project directory: c:\Mindease

## Backend Setup

### Installation
- [ ] Navigate to `backend` directory
- [ ] Run `npm install` successfully
- [ ] All dependencies installed (express, mysql2, bcryptjs, etc.)

### Database Initialization
- [ ] Run `npm run init-db`
- [ ] No connection errors
- [ ] Database `mindease` created successfully
- [ ] All 7 tables created:
  - [ ] users
  - [ ] user_profiles
  - [ ] daily_schedules
  - [ ] stress_assessments
  - [ ] recommendations
  - [ ] user_feedback
  - [ ] sessions

### Environment Configuration
- [ ] `.env` file exists in `backend/` directory
- [ ] `DB_HOST=localhost`
- [ ] `DB_USER=root`
- [ ] `DB_PASSWORD=9763845234`
- [ ] `DB_NAME=mindease`
- [ ] `PORT=5000`
- [ ] `JWT_SECRET` is set

### Backend Server
- [ ] Run `npm run dev` or `npm start`
- [ ] Server starts without errors
- [ ] Message shows: "✓ Server running on http://localhost:5000"
- [ ] Health check works: `curl http://localhost:5000/health`

## Frontend Setup

### Environment Configuration
- [ ] `.env.local` exists in root directory
- [ ] Contains: `VITE_API_URL=http://localhost:5000/api`
- [ ] `.env` in root updated (Supabase vars removed)

### Frontend Dependencies
- [ ] All existing dependencies are present
- [ ] No missing dependencies

### Frontend Server
- [ ] Run `npm run dev` or `bun dev`
- [ ] Frontend starts without errors
- [ ] Frontend accessible at `http://localhost:5173/`

## API Testing

### Using Test Script
- [ ] Backend is running on port 5000
- [ ] Run `cd backend && npm run test-api`
- [ ] All 13 tests pass:
  - [ ] 1. Health Check
  - [ ] 2. Sign Up
  - [ ] 3. Sign In
  - [ ] 4. Get Current User
  - [ ] 5. Create Daily Schedule
  - [ ] 6. Get Daily Schedule
  - [ ] 7. Create Stress Assessment
  - [ ] 8. Get Assessments
  - [ ] 9. Get Assessment Stats
  - [ ] 10. Create Recommendation
  - [ ] 11. Get Recommendations
  - [ ] 12. Update Recommendation
  - [ ] 13. Sign Out

### Manual Testing
- [ ] Can access `http://localhost:5173/`
- [ ] Can navigate to sign up page
- [ ] Can create new account
- [ ] Can sign in with created account
- [ ] Can fill in daily schedule
- [ ] Can create stress assessment
- [ ] Can view assessment history
- [ ] Can create recommendations
- [ ] Can update recommendation feedback
- [ ] Can sign out

## Frontend Components Verification

### Pages Working
- [ ] Index/Home page loads
- [ ] Auth page (sign up/sign in) works
- [ ] Onboarding page works
- [ ] Dashboard page loads
- [ ] Schedule page accepts input
- [ ] Exercise page loads
- [ ] Support page loads

### Components Working
- [ ] MoodTracker component works
- [ ] BreathingExercise component accessible
- [ ] ChatInterface functional
- [ ] DailyTimeline displays
- [ ] StressAnalyzer functional
- [ ] ExercisePlayer works
- [ ] MovieRecommendations load
- [ ] MusicRecommendations load

## Database Verification

### Direct Database Checks
- [ ] Connect to MySQL: `mysql -u root -p` (password: 9763845234)
- [ ] Select database: `USE mindease;`
- [ ] Show tables: `SHOW TABLES;` (shows 7 tables)
- [ ] Check users table: `SELECT COUNT(*) FROM users;` (shows at least 1 user created during testing)
- [ ] Check schedule: `SELECT * FROM daily_schedules;`
- [ ] Check assessments: `SELECT * FROM stress_assessments;`
- [ ] Check recommendations: `SELECT * FROM recommendations;`

## File Structure Verification

```
Mindease/
├── backend/                       ✓ New backend directory
│   ├── server.js                 ✓ Main server file
│   ├── db.js                     ✓ Database connection
│   ├── package.json              ✓ Backend dependencies
│   ├── .env                      ✓ Environment config
│   ├── .gitignore                ✓ Git ignore
│   ├── README.md                 ✓ Backend docs
│   ├── middleware/
│   │   └── auth.js               ✓ JWT middleware
│   ├── routes/
│   │   ├── auth.js               ✓ Auth routes
│   │   ├── schedules.js          ✓ Schedule routes
│   │   ├── recommendations.js    ✓ Recommendation routes
│   │   └── assessments.js        ✓ Assessment routes
│   ├── lib/
│   │   └── db-helpers.js         ✓ DB utilities
│   └── scripts/
│       ├── init-db.js            ✓ DB init script
│       └── test-api.js           ✓ API test script
├── src/
│   ├── lib/
│   │   └── apiClient.ts          ✓ Updated API client
│   └── contexts/
│       └── AuthContext.tsx       ✓ Updated auth context
├── mysql_schema.sql              ✓ Database schema
├── .env                          ✓ Updated (.env)
├── .env.local                    ✓ New (.env.local)
├── MYSQL_SETUP_GUIDE.md          ✓ Setup guide
├── QUICK_START.md                ✓ Quick start
└── MIGRATION_COMPLETE.md         ✓ Migration summary
```

## Performance & Security

### Security Checks
- [ ] Passwords are hashed (bcryptjs)
- [ ] JWT tokens used for authentication
- [ ] CORS configured for frontend only
- [ ] API requires token for protected routes
- [ ] SQL injection prevented (prepared statements)
- [ ] Expired sessions cleaned up

### Performance Checks
- [ ] Backend responds quickly (< 500ms for most requests)
- [ ] Database queries are optimized
- [ ] Connection pooling is active
- [ ] No console errors in browser
- [ ] No console errors in backend

## Production Readiness

- [ ] ⚠️ **NOT READY** - JWT Secret needs to be changed
- [ ] ⚠️ **NOT READY** - Database password should be more secure
- [ ] ⚠️ **NOT READY** - CORS_ORIGIN needs actual domain
- [ ] ⚠️ **NOT READY** - No HTTPS configured
- [ ] ⚠️ **NOT READY** - No production database setup

## Common Issues & Solutions

### Issue: "MySQL Connection refused"
- [ ] MySQL server is running
- [ ] Credentials match your MySQL setup
- [ ] Port 3306 is accessible

### Issue: "Port 5000 already in use"
- [ ] Change PORT in `.env`
- [ ] Or kill process: `netstat -ano | findstr :5000`

### Issue: "Cannot find module"
- [ ] Run `npm install` in backend directory
- [ ] Delete node_modules and reinstall

### Issue: "CORS error in frontend"
- [ ] Backend is running
- [ ] CORS_ORIGIN is correct
- [ ] API URL in .env.local is correct

## Sign-Off

**Setup Date:** [Date]
**Verified By:** [Your Name]
**Backend Version:** 1.0.0
**Database:** MySQL (mindease)

All items checked? ✅ Ready for development!

---

## Next Steps

1. **Start Development**
   - Keep backend running: `npm run dev` (in backend/)
   - Keep frontend running: `npm run dev` (in root)

2. **Update Components**
   - Frontend pages now use `apiClient` instead of `supabase`
   - All data flows through backend API
   - Authentication tokens stored in localStorage

3. **Add New Features**
   - Create new API endpoints in backend/routes/
   - Add frontend pages/components
   - Update database schema if needed

4. **Before Production**
   - Change all credentials
   - Configure HTTPS
   - Setup monitoring and logging
   - Plan database backup strategy
   - Load testing

---

**Checklist Last Updated:** March 15, 2025
