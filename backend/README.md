# Mindease Backend API

Node.js/Express backend for Mindease application with MySQL database.

## Overview

This backend provides RESTful API endpoints for:
- User authentication (signup, signin, signout)
- Daily schedule management
- Stress assessment tracking
- Recommendations management
- User feedback tracking

## Getting Started

### Prerequisites

- Node.js 16+
- MySQL 5.7+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Initialize database (creates tables and schema)
npm run init-db

# Start development server
npm run dev

# Or start production server
npm start
```

## Environment Variables

Create a `.env` file in the backend directory:

```env
# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=9763845234
DB_NAME=mindease
DB_PORT=3306

# Server
PORT=5000
NODE_ENV=development

# JWT
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRE=7d

# CORS
CORS_ORIGIN=http://localhost:5173
```

## API Documentation

### Authentication

#### POST /api/auth/signup
Create a new user account.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "fullName": "John Doe"
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "fullName": "John Doe"
  },
  "token": "jwt-token-here"
}
```

#### POST /api/auth/signin
Login to existing account.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Signed in successfully",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "fullName": "John Doe"
  },
  "token": "jwt-token-here"
}
```

#### POST /api/auth/signout
Logout current user. (Requires token)

#### GET /api/auth/me
Get current user information. (Requires token)

### Daily Schedules

#### GET /api/schedules
Get user's daily schedule. (Requires token)

**Response:**
```json
{
  "schedule": {
    "id": 1,
    "user_id": 1,
    "wake_up_time": "06:00:00",
    "sleep_time": "22:00:00",
    "work_start": "09:00:00",
    "work_end": "17:00:00",
    "breakfast_time": "07:00:00",
    "lunch_time": "12:00:00",
    "dinner_time": "19:00:00",
    "exercise_time": "18:00:00",
    "created_at": "2025-03-15T10:00:00Z"
  }
}
```

#### POST /api/schedules
Create or update daily schedule. (Requires token)

**Request:**
```json
{
  "wakeUpTime": "06:00:00",
  "sleepTime": "22:00:00",
  "workStart": "09:00:00",
  "workEnd": "17:00:00",
  "breakfastTime": "07:00:00",
  "lunchTime": "12:00:00",
  "dinnerTime": "19:00:00",
  "exerciseTime": "18:00:00"
}
```

### Stress Assessments

#### GET /api/assessments
Get all assessments for user. (Requires token)

#### POST /api/assessments
Create new stress assessment. (Requires token)

**Request:**
```json
{
  "stressLevel": "moderate",
  "moodScore": 7,
  "energyScore": 6,
  "focusScore": 8,
  "totalScore": 21,
  "assessmentData": {
    "timestamp": "2025-03-15T10:00:00Z"
  }
}
```

#### GET /api/assessments/stats
Get assessment statistics. (Requires token)

**Query Parameters:**
- `days` (optional, default: 30) - Number of days to include in stats

### Recommendations

#### GET /api/recommendations
Get all recommendations for user. (Requires token)

**Query Parameters:**
- `category` (optional) - Filter by: movie, music, exercise, or food

#### POST /api/recommendations
Create new recommendation. (Requires token)

**Request:**
```json
{
  "category": "music",
  "title": "Relaxing Playlist",
  "description": "Calm music for meditation",
  "timeSlot": "18:00:00",
  "youtubeUrl": "https://youtube.com/...",
  "imageUrl": "https://example.com/image.jpg"
}
```

#### PUT /api/recommendations/:id
Update recommendation. (Requires token)

**Request:**
```json
{
  "isCompleted": true,
  "feedback": "helpful"
}
```

#### DELETE /api/recommendations/:id
Delete recommendation. (Requires token)

## Database Schema

### users
```sql
id INT PRIMARY KEY AUTO_INCREMENT
email VARCHAR(255) UNIQUE NOT NULL
password_hash VARCHAR(255) NOT NULL
full_name VARCHAR(255) NOT NULL
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
```

### user_profiles
```sql
id INT PRIMARY KEY AUTO_INCREMENT
user_id INT (FOREIGN KEY) UNIQUE
full_name VARCHAR(255) NOT NULL
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
```

### daily_schedules
```sql
id INT PRIMARY KEY AUTO_INCREMENT
user_id INT (FOREIGN KEY)
wake_up_time TIME NOT NULL
sleep_time TIME NOT NULL
work_start TIME NOT NULL
work_end TIME NOT NULL
breakfast_time TIME NOT NULL
lunch_time TIME NOT NULL
dinner_time TIME NOT NULL
exercise_time TIME NOT NULL
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
```

### stress_assessments
```sql
id INT PRIMARY KEY AUTO_INCREMENT
user_id INT (FOREIGN KEY)
stress_level ENUM('low', 'moderate', 'high') NOT NULL
mood_score INT CHECK (1-10)
energy_score INT CHECK (1-10)
focus_score INT CHECK (1-10)
total_score INT NOT NULL
assessment_data JSON
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
```

### recommendations
```sql
id INT PRIMARY KEY AUTO_INCREMENT
user_id INT (FOREIGN KEY)
category ENUM('movie', 'music', 'exercise', 'food')
title VARCHAR(255) NOT NULL
description TEXT
time_slot TIME
youtube_url VARCHAR(500)
image_url VARCHAR(500)
is_completed BOOLEAN DEFAULT FALSE
feedback ENUM('helpful', 'not_helpful')
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
```

### user_feedback
```sql
id INT PRIMARY KEY AUTO_INCREMENT
user_id INT (FOREIGN KEY)
recommendation_id INT (FOREIGN KEY)
feedback_type ENUM('helpful', 'not_helpful') NOT NULL
comment TEXT
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
```

### sessions
```sql
id INT PRIMARY KEY AUTO_INCREMENT
user_id INT (FOREIGN KEY)
token VARCHAR(500) UNIQUE NOT NULL
token_expires_at TIMESTAMP NOT NULL
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
```

## Testing

### Test API Endpoints

```bash
npm run test-api
```

This script will:
1. Check server health
2. Create a new user (signup)
3. Login (signin)
4. Get current user
5. Create daily schedule
6. Get schedule
7. Create stress assessment
8. Get assessments
9. Create recommendation
10. Update recommendation
11. Logout

## Development

### File Structure

```
backend/
├── server.js              # Main server file
├── db.js                  # Database connection
├── package.json
├── .env                   # Environment variables
├── middleware/
│   └── auth.js            # JWT verification middleware
├── routes/
│   ├── auth.js            # Authentication routes
│   ├── schedules.js       # Schedule routes
│   ├── recommendations.js # Recommendation routes
│   └── assessments.js     # Assessment routes
├── lib/
│   └── db-helpers.js      # Database utility functions
└── scripts/
    ├── init-db.js         # Database initialization
    └── test-api.js        # API testing script
```

### Adding New Routes

1. Create route file in `routes/` directory
2. Implement route handlers
3. Import in `server.js`
4. Mount routes with `app.use()`

Example:

```javascript
// routes/example.js
export const getExample = async (req, res) => {
  try {
    // Handle request
    res.json({ data: 'example' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
```

## Security

### Best Practices Implemented

✅ Password hashing with bcryptjs
✅ JWT authentication tokens
✅ CORS configuration
✅ Prepared statements (SQL injection prevention)
✅ Token expiration
✅ Input validation

### Production Security Checklist

- [ ] Change JWT_SECRET to long random string
- [ ] Enable HTTPS/SSL
- [ ] Set secure CORS_ORIGIN
- [ ] Use environment-specific configs
- [ ] Enable database SSL connections
- [ ] Setup rate limiting
- [ ] Enable request logging
- [ ] Setup error tracking (Sentry, etc.)
- [ ] Regular security audits
- [ ] Database backups

## Troubleshooting

### Database Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```
- Check MySQL is running
- Verify credentials in .env
- Ensure mindease database exists

### Server Won't Start
```
Error: listen EADDRINUSE :::5000
```
- Port 5000 is in use
- Change PORT in .env
- Or kill process using port 5000

### Database Initialization Failed
```
npm run init-db
```
- Ensure MySQL user 'root' exists
- Verify password is correct
- Check MySQL permissions

## Performance Tips

1. Add database indexes for frequently queried fields
2. Implement pagination for list endpoints
3. Use connection pooling (already configured)
4. Cache assessment statistics
5. Archive old assessment data

## Deployment

### Using PM2
```bash
npm install -g pm2
pm2 start server.js --name "mindease-api"
pm2 save
pm2 startup
```

### Using Docker
See DOCKERFILE for containerization

### Environment Variables (Production)
- Set NODE_ENV=production
- Use database connection pooling
- Enable HTTPS
- Configure logging
- Setup monitoring

## Contributing

1. Follow existing code style
2. Add error handling for all endpoints
3. Test API endpoints with test-api.js
4. Update documentation
5. Commit with clear messages

## License

MIT
