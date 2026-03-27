// API client for MySQL backend
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const apiClient = {
  async request(method: string, endpoint: string, data: any = null) {
    const token = localStorage.getItem('authToken');
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const config: RequestInit & { body?: string } = {
      method,
      headers,
    };

    if (data && (method === 'POST' || method === 'PUT')) {
      config.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Request failed');
      }

      return await response.json();
    } catch (error) {
      console.error('API request error:', error);
      throw error;
    }
  },

  // Auth endpoints
  auth: {
    signUp: (email, password, fullName) =>
      apiClient.request('POST', '/auth/signup', {
        email,
        password,
        fullName,
      }),
    
    signIn: (email, password) =>
      apiClient.request('POST', '/auth/signin', {
        email,
        password,
      }),
    
    signOut: () =>
      apiClient.request('POST', '/auth/signout'),
    
    getCurrentUser: () =>
      apiClient.request('GET', '/auth/me'),
  },

  // Schedule endpoints
  schedules: {
    get: () =>
      apiClient.request('GET', '/schedules'),
    
    upsert: (wakeUpTime, sleepTime, workStart, workEnd, breakfastTime, lunchTime, dinnerTime, exerciseTime) =>
      apiClient.request('POST', '/schedules', {
        wakeUpTime,
        sleepTime,
        workStart,
        workEnd,
        breakfastTime,
        lunchTime,
        dinnerTime,
        exerciseTime,
      }),
  },

  // Recommendations endpoints
  recommendations: {
    getAll: (category = null) => {
      const endpoint = category 
        ? `/recommendations?category=${category}` 
        : '/recommendations';
      return apiClient.request('GET', endpoint);
    },
    
    create: (category, title, description, timeSlot, youtubeUrl, imageUrl) =>
      apiClient.request('POST', '/recommendations', {
        category,
        title,
        description,
        timeSlot,
        youtubeUrl,
        imageUrl,
      }),
    
    update: (id, data) =>
      apiClient.request('PUT', `/recommendations/${id}`, data),
    
    delete: (id) =>
      apiClient.request('DELETE', `/recommendations/${id}`),

    clearToday: () =>
      apiClient.request('DELETE', '/recommendations'),
  },

  // Assessment endpoints
  assessments: {
    getAll: () =>
      apiClient.request('GET', '/assessments'),
    
    create: (data) =>
      apiClient.request('POST', '/assessments', data),
    
    getStats: (days = 30) =>
      apiClient.request('GET', `/assessments/stats?days=${days}`),
  },

  // Chat endpoints
  chat: {
    getHistory: (limit = 50) =>
      apiClient.request('GET', `/chat/history?limit=${limit}`),
    
    sendMessage: (message) =>
      apiClient.request('POST', '/chat', { message }),
  },
};

export default apiClient;
