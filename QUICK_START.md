# Mindease - Quick Start Guide (MySQL Setup)

## ⚡ Quick Setup (5 minutes)

### Step 1: Install MySQL
1. Download from [mysql.com](https://www.mysql.com/downloads/)
2. Install with password: `9763845234` for root user
3. Start MySQL Service

### Step 2: Initialize Database

```bash
cd backend
npm install
npm run init-db
```

### Step 3: Start Backend Server

```bash
# Terminal 1 - Backend
cd backend
npm run dev
# or for production: npm start
```

### Step 4: Start Frontend

```bash
# Terminal 2 - Frontend (in root directory)
npm run dev
# or
bun dev
```

## ✅ Verification

- Backend running? → Visit http://localhost:5000/health
- Frontend running? → Visit http://localhost:5173/
- Can login? → Try signing up with new account

## 📱 Features Working

✅ User Registration (Sign Up)
✅ User Login (Sign In)
✅ Daily Schedule Input (Wake time, Sleep time, Work hours, Meal times, Exercise)
✅ Stress Assessment Tracking
✅ Recommendations (Movies, Music, Exercise, Food)
✅ User Feedback

## 🔧 Database Details

- **Database Name:** mindease
- **Host:** localhost
- **Port:** 3306
- **Username:** root
- **Password:** 9763845234

## 📊 Tables

| Table | Purpose |
|-------|---------|
| users | Authentication credentials |
| user_profiles | User profile information |
| daily_schedules | Daily schedule data |
| stress_assessments | Stress and mood tracking |
| recommendations | Recommendations for users |
| user_feedback | Feedback on recommendations |
| sessions | JWT token management |

## 🆘 Troubleshooting

**Backend won't start?**
- Is MySQL running? Start MySQL service
- Is port 5000 free? Check: `netstat -an | findstr 5000`
- Did you run `npm install`?

**Can't connect to database?**
- Verify MySQL is running
- Check password is `9763845234`
- Run `npm run init-db` again

**Frontend can't reach backend?**
- Check backend is running on port 5000
- Check VITE_API_URL in .env.local
- Clear browser cache

## 🚀 Production Notes

Before deploying:
1. Change JWT_SECRET in backend/.env
2. Update CORS_ORIGIN to your domain
3. Use environment-specific .env files
4. Setup database backups
5. Enable SSL for database connections

## 📚 Full Documentation

See [MYSQL_SETUP_GUIDE.md](./MYSQL_SETUP_GUIDE.md) for detailed instructions.
