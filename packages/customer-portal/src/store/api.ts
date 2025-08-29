import { createAppApi } from '@shared/store/api-template'

interface Post {
  id: number
  title: string
  body: string
  userId: number
}

// Customer-specific API with customer endpoints
export const api = createAppApi({
  baseUrl: 'https://jsonplaceholder.typicode.com/',
  tagTypes: ['CustomerPost', 'CustomerProfile'],
}).injectEndpoints({
  endpoints: (builder) => ({
    // Customer-specific endpoints
    getCustomerPosts: builder.query<Post[], void>({
      query: () => 'posts',
      providesTags: ['CustomerPost'],
    }),
    getCustomerPost: builder.query<Post, number>({
      query: (id) => `posts/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'CustomerPost', id }],
    }),
    // Example customer profile endpoint
    getCustomerProfile: builder.query<{ id: number; name: string; email: string }, number>({
      query: (id) => `users/${id}`,
      providesTags: ['CustomerProfile'],
    }),
  }),
})

export const { 
  useGetCustomerPostsQuery, 
  useGetCustomerPostQuery, 
  useGetCustomerProfileQuery 
} = api