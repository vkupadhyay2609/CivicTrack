import axios from 'axios'

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request Interceptor
API.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem('access')

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`
    }

    // Handle image uploads
    if (config.data instanceof FormData) {
      config.headers.delete('Content-Type')
    }

    return config
  },
  (error) => Promise.reject(error)
)

// Response Interceptor
API.interceptors.response.use(
  (response) => response,

  async (error) => {

    const originalRequest = error.config

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url.includes('auth/login/') &&
      !originalRequest.url.includes('auth/token/refresh/')
    ) {

      originalRequest._retry = true

      const refreshToken = localStorage.getItem('refresh')

      if (!refreshToken) {
        localStorage.clear()
        window.location.href = '/login'
        return Promise.reject(error)
      }

      try {

        const response = await axios.post(
          'http://127.0.0.1:8000/api/auth/token/refresh/',
          {
            refresh: refreshToken,
          }
        )

        const newAccessToken = response.data.access

        localStorage.setItem('access', newAccessToken)

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`

        return API(originalRequest)

      } catch (refreshError) {

        localStorage.removeItem('user')
        localStorage.removeItem('access')
        localStorage.removeItem('refresh')

        window.location.href = '/login'

        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  }
)

export default API