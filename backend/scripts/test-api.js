#!/usr/bin/env node

/**
 * API Test Script
 * Tests the Mindease MySQL backend API
 * Run: node scripts/test-api.js
 */

const BASE_URL = 'http://localhost:5000/api';

let authToken = '';
let userId = '';

async function makeRequest(method, endpoint, data = null) {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }

  const config = {
    method,
    headers,
  };

  if (data && (method === 'POST' || method === 'PUT')) {
    config.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, config);
    const result = await response.json();

    if (!response.ok) {
      console.error(`❌ ${method} ${endpoint}`, result);
      throw new Error(result.error || 'Request failed');
    }

    console.log(`✅ ${method} ${endpoint}`, {
      status: response.status,
      ...result,
    });

    return result;
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    throw error;
  }
}

async function runTests() {
  console.log('🧪 Testing Mindease MySQL API\n');

  try {
    // 1. Health Check
    console.log('1️⃣ Health Check');
    await fetch(`http://localhost:5000/health`)
      .then((r) => r.json())
      .then((d) => console.log('✅ Server is running\n'));

    // 2. Sign Up
    console.log('2️⃣ Sign Up');
    const signUpResult = await makeRequest('POST', '/auth/signup', {
      email: `test-${Date.now()}@example.com`,
      password: 'TestPassword123',
      fullName: 'Test User',
    });
    authToken = signUpResult.token;
    userId = signUpResult.user.id;
    console.log(`User ID: ${userId}\n`);

    // 3. Sign In
    console.log('3️⃣ Sign In');
    const signInResult = await makeRequest('POST', '/auth/signin', {
      email: signUpResult.user.email,
      password: 'TestPassword123',
    });
    authToken = signInResult.token;
    console.log('');

    // 4. Get Current User
    console.log('4️⃣ Get Current User');
    await makeRequest('GET', '/auth/me');
    console.log('');

    // 5. Create Daily Schedule
    console.log('5️⃣ Create Daily Schedule');
    await makeRequest('POST', '/schedules', {
      wakeUpTime: '06:00:00',
      sleepTime: '22:00:00',
      workStart: '09:00:00',
      workEnd: '17:00:00',
      breakfastTime: '07:00:00',
      lunchTime: '12:00:00',
      dinnerTime: '19:00:00',
      exerciseTime: '18:00:00',
    });
    console.log('');

    // 6. Get Daily Schedule
    console.log('6️⃣ Get Daily Schedule');
    await makeRequest('GET', '/schedules');
    console.log('');

    // 7. Create Stress Assessment
    console.log('7️⃣ Create Stress Assessment');
    const assessmentResult = await makeRequest('POST', '/assessments', {
      stressLevel: 'moderate',
      moodScore: 7,
      energyScore: 6,
      focusScore: 8,
      totalScore: 21,
      assessmentData: {
        timestamp: new Date().toISOString(),
      },
    });
    console.log('');

    // 8. Get Assessments
    console.log('8️⃣ Get Assessments');
    await makeRequest('GET', '/assessments');
    console.log('');

    // 9. Get Assessment Stats
    console.log('9️⃣ Get Assessment Stats');
    await makeRequest('GET', '/assessments/stats?days=30');
    console.log('');

    // 10. Create Recommendation
    console.log('🔟 Create Recommendation');
    const recResult = await makeRequest('POST', '/recommendations', {
      category: 'music',
      title: 'Relaxing meditation music',
      description: 'Calm background music for relaxation',
      timeSlot: '18:00:00',
      youtubeUrl: 'https://www.youtube.com/watch?v=example',
      imageUrl: 'https://via.placeholder.com/300x200',
    });
    console.log('');

    // 11. Get Recommendations
    console.log('1️⃣1️⃣ Get Recommendations');
    await makeRequest('GET', '/recommendations');
    console.log('');

    // 12. Update Recommendation
    console.log('1️⃣2️⃣ Update Recommendation');
    const recId = recResult.recommendation.id;
    await makeRequest('PUT', `/recommendations/${recId}`, {
      isCompleted: true,
      feedback: 'helpful',
    });
    console.log('');

    // 13. Sign Out
    console.log('1️⃣3️⃣ Sign Out');
    await makeRequest('POST', '/auth/signout');
    console.log('');

    console.log('✅ All tests passed!\n');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Test failed');
    process.exit(1);
  }
}

runTests();
