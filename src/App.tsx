import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from './store'
import { increment, decrement, incrementByAmount } from './store/slices/counterSlice'
import { useGetPostsQuery } from './store/api'
import { useState } from 'react'

function App() {
  const count = useSelector((state: RootState) => state.counter.value)
  const dispatch = useDispatch()
  const { data: posts, error, isLoading } = useGetPostsQuery()
  const [showPosts, setShowPosts] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            React + TypeScript + Vite Stack
          </h1>
          <p className="text-lg text-gray-600">
            Featuring Tailwind CSS, Redux Toolkit + RTK Query, and Radix UI
          </p>
        </header>

        {/* Redux Counter Demo */}
        <section className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Redux Toolkit Counter
          </h2>
          <div className="flex items-center justify-center gap-4 mb-6">
            <button
              onClick={() => dispatch(decrement())}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              -
            </button>
            <span className="text-3xl font-bold text-gray-800 min-w-[100px] text-center">
              {count}
            </span>
            <button
              onClick={() => dispatch(increment())}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              +
            </button>
          </div>
          <div className="flex justify-center gap-2">
            <button
              onClick={() => dispatch(incrementByAmount(5))}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              +5
            </button>
            <button
              onClick={() => dispatch(incrementByAmount(-5))}
              className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors"
            >
              -5
            </button>
          </div>
        </section>

        {/* RTK Query Demo */}
        <section className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            RTK Query Data Fetching
          </h2>
          
          <button
            onClick={() => setShowPosts(!showPosts)}
            className="px-6 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors mb-6"
          >
            {showPosts ? 'Hide Posts' : 'Load Posts'}
          </button>

          {showPosts && (
            <div>
              {isLoading && (
                <div className="flex justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
                </div>
              )}
              
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                  Error loading posts
                </div>
              )}
              
              {posts && (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {posts.slice(0, 6).map((post) => (
                    <div
                      key={post.id}
                      className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                    >
                      <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-3">
                        {post.body}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>

        {/* Tech Stack Info */}
        <footer className="mt-12 text-center text-gray-600">
          <p className="text-sm">
            Built with React 19, TypeScript, Vite, Tailwind CSS, Redux Toolkit, and Radix UI
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App
