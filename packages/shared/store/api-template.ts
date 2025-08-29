import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export interface ApiConfig {
  baseUrl: string
  tagTypes?: string[]
  credentials?: 'include' | 'omit' | 'same-origin'
}

export const createAppApi = (config: ApiConfig) => {
  return createApi({
    reducerPath: 'api',
    baseQuery: fetchBaseQuery({
      baseUrl: config.baseUrl,
      credentials: config.credentials || 'include',
      prepareHeaders: (headers) => {
        // Add common headers here
        headers.set('Content-Type', 'application/json')
        
        // Add authentication headers if available
        // const token = (getState() as any).auth?.token
        // if (token) {
        //   headers.set('authorization', `Bearer ${token}`)
        // }
        
        return headers
      },
    }),
    tagTypes: config.tagTypes || ['Post', 'User'],
    endpoints: () => ({}),
  })
}

export type BaseApiType = ReturnType<typeof createAppApi>