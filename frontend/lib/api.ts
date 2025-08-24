import axios from 'axios'
import { AppIdea } from '@/app/page'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface ApiResponse<T> {
  data: T
  message?: string
}

export const appIdeasApi = {
  // Get all app ideas
  getAll: async (): Promise<AppIdea[]> => {
    const response = await api.get('/app-ideas')
    return response.data
  },

  // Get single app idea by ID
  getById: async (id: string): Promise<AppIdea> => {
    const response = await api.get(`/app-ideas/${id}`)
    return response.data
  },

  // Create new app idea
  create: async (appIdea: Omit<AppIdea, 'id'>): Promise<AppIdea> => {
    const response = await api.post('/app-ideas', appIdea)
    return response.data
  },

  // Update app idea
  update: async (id: string, appIdea: Partial<AppIdea>): Promise<AppIdea> => {
    const response = await api.put(`/app-ideas/${id}`, appIdea)
    return response.data
  },

  // Delete app idea
  delete: async (id: string): Promise<void> => {
    await api.delete(`/app-ideas/${id}`)
  },

  // Health check
  health: async (): Promise<{ status: string; message: string }> => {
    const response = await api.get('/health')
    return response.data
  },
}

export default api
