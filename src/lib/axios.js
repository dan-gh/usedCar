import axios from 'axios'

const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:18080'

const instance = axios.create({
  baseURL: baseUrl,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

instance.interceptors.response.use(
  (response) => {
    const { data } = response
    if (data.status !== 200) {
      ElMessage.error(data.message || data.errorMessage || '操作失败')
    }
    return response
  },
  (error) => {
    const message = error.response?.data?.message || error.message || '网络请求失败'
    ElMessage.error(message)
    return Promise.reject(error)
  },
)

export const getRequest = (url) => {
  return instance.request({ url, method: 'get' })
}

export const postRequest = (url, data) => {
  return instance.request({ url, method: 'post', data })
}

export const API_BASE_URL = baseUrl
