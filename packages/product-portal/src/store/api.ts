import { createAppApi } from '@shared/store/api-template'

interface User {
  id: number
  name: string
  email: string
  phone: string
}

interface Analytics {
  userId: number
  id: number
  title: string
  body: string
}

interface Product {
  userId: number
  id: number
  title: string
}

// Product team-specific API with admin endpoints
export const api = createAppApi({
  baseUrl: 'https://jsonplaceholder.typicode.com/',
  tagTypes: ['Product', 'User', 'Analytics'],
}).injectEndpoints({
  endpoints: (builder) => ({
    // Product management endpoints
    getAllUsers: builder.query<User[], void>({
      query: () => 'users',
      providesTags: ['User'],
    }),
    getUser: builder.query<User, number>({
      query: (id) => `users/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'User', id }],
    }),
    // Analytics endpoints (mocked with posts data)
    getAnalytics: builder.query<Analytics[], void>({
      query: () => 'posts',
      providesTags: ['Analytics'],
    }),
    // Product endpoints (mocked with albums data)
    getProducts: builder.query<Product[], void>({
      query: () => 'albums',
      providesTags: ['Product'],
    }),
  }),
})

export const { 
  useGetAllUsersQuery, 
  useGetUserQuery, 
  useGetAnalyticsQuery,
  useGetProductsQuery 
} = api