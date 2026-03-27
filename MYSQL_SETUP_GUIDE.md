# Mindease - MySQL Setup Guide

This guide will help you set up the MySQL database and Node.js backend for the Mindease application.

## Prerequisites

- **MySQL Server** (version 5.7 or higher) - Download from [mysql.com](https://www.mysql.com/downloads/)
- **Node.js** (version 16 or higher) - Download from [nodejs.org](https://nodejs.org/)
- **npm** or **bun** package manager

## Setup Steps

### 1. Create MySQL Database

1. Open MySQL command line or MySQL Workbench
2. Run the SQL schema file to create the database and tables:

```bash
# Using MySQL CLI
mysql -u root -p < mysql_schema.sql
```

Or copy the entire content of `mysql_schema.sql` and paste it into your MySQL client.

**Database Credentials:**
- Host: `localhost`
- Port: `3306`
- Username: `root`
- Password: `9763845234`

### 2. Setup Backend

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
# or
bun install
```

### 3. Configure Backend Environment

The `.env` file is already configured with the correct credentials:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=9763845234
DB_NAME=mindease
DB_PORT=3306
PORT=5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_with_long_random_string_12345
CORS_ORIGIN=http://localhost:5173
```

**IMPORTANT:** In production, change the `JWT_SECRET` to a long, random string.

### 4. Start the Backend Server

```bash
cd backend
npm start
# or
bun run start
```

You should see:
```
✓ Server running on http://localhost:5000
✓ CORS enabled for: http://localhost:5173
```

### 5. Configure Frontend

The frontend is already configured to use the MySQL backend. The `.env.local` file contains:

```env
VITE_API_URL=http://localhost:5000/api
```

### 6. Start the Frontend

In a new terminal (keep the backend running):

```bash
# In the root project directory
npm run dev
# or
bun dev
```

## Database Schema

### Tables Created:

1. **users** - Authentication and user information
2. **user_profiles** - Extended user profile data
3. **daily_schedules** - Daily schedule information (wake time, sleep time, work hours, meal times, exercise)
4. **stress_assessments** - Stress and mood tracking
5. **recommendations** - Movie, music, exercise, and food recommendations
6. **user_feedback** - User feedback on recommendations
7. **sessions** - JWT token management

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new account
- `POST /api/auth/signin` - Login
- `POST /api/auth/signout` - Logout (requires token)
- `GET /api/auth/me` - Get current user info (requires token)

### Daily Schedules
- `GET /api/schedules` - Get user's schedule (requires token)
- `POST /api/schedules` - Create/Update schedule (requires token)

### Recommendations
- `GET /api/recommendations` - Get all recommendations (requires token)
- `POST /api/recommendations` - Create recommendation (requires token)
- `PUT /api/recommendations/:id` - Update recommendation (requires token)
- `DELETE /api/recommendations/:id` - Delete recommendation (requires token)

### Stress Assessments
- `GET /api/assessments` - Get all assessments (requires token)
- `POST /api/assessments` - Create assessment (requires token)
- `GET /api/assessments/stats` - Get assessment statistics (requires token)

## Testing the API

### 1. Sign Up
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "fullName": "Test User"
  }'
```

### 2. Sign In
```bash
curl -X POST http://localhost:5000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

Save the returned `token` for the next request.

### 3. Create Daily Schedule (use token from signin)
```bash
curl -X POST http://localhost:5000/api/schedules \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "wakeUpTime": "06:00:00",
    "sleepTime": "22:00:00",
    "workStart": "09:00:00",
    "workEnd": "17:00:00",
    "breakfastTime": "07:00:00",
    "lunchTime": "12:00:00",
    "dinnerTime": "19:00:00",
    "exerciseTime": "18:00:00"
  }'
```

## Troubleshooting

### MySQL Connection Error
- Ensure MySQL is running
- Check host, user, and password in `.env` match your MySQL setup
- Verify database name is created: `mindease`

### Backend Won't Start
- Check if port 5000 is already in use
- Run `npm install` in the backend directory
- Check Node.js version: `node --version` (should be 16+)

### Frontend Can't Connect to Backend
- Ensure backend is running on `localhost:5000`
- Check `VITE_API_URL` in `.env.local`
- Clear browser cache and hard refresh

## Production Deployment Notes

1. **Change JWT_SECRET** to a long, random 32+ character string
2. **Update CORS_ORIGIN** to your production frontend URL
3. **Use environment variables** for database credentials
4. **Enable SSL** for database connections in production
5. **Setup database backups**
6. **Use a process manager** like PM2 to keep the backend running

## Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [MySQL Node.js Driver](https://github.com/mysqljs/mysql)
- [JWT Authentication](https://jwt.io/)
- [Backend Deployment Guide](./DEPLOYMENT.md)
