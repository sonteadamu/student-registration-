import axios from 'axios'

const API_BASE_URL = '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('adminToken')
      localStorage.removeItem('adminUser')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Course API
export const courseAPI = {
  getAll: () => api.get('/course/getcourses'),
  create: (data) => api.post('/course/createcourse', data),
  update: (id, data) => api.put(`/course/updatecourse/${id}`, data),
  delete: (id) => api.delete(`/course/deletecourse/${id}`),
  getById: (id) => api.get(`/course/getcourse/${id}`),
}

// Registration API
export const registrationAPI = {
  getAll: () => api.get('/registration/getregistrations'),
  getById: (id) => api.get(`/registration/getregistration/${id}`),
  update: (id, data) => api.put(`/registration/updateregistration/${id}`, data),
  delete: (id) => api.delete(`/registration/deleteregistration/${id}`),
  getByCourse: (courseId) => api.get(`/registration/getregistrationsbycourse/${courseId}`),
}

// Dashboard API
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
  getRecentRegistrations: () => api.get('/dashboard/recent-registrations'),
  getCourseStats: () => api.get('/dashboard/course-stats'),
}

export default api
