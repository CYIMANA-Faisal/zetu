import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from './store'
import { increment, decrement, incrementByAmount } from './store/slices/counterSlice'
import { useGetPostsQuery } from './store/api'
import { useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import * as Progress from '@radix-ui/react-progress'
import * as Tooltip from '@radix-ui/react-tooltip'
import * as Separator from '@radix-ui/react-separator'

function App() {
  const count = useSelector((state: RootState) => state.counter.value)
  const dispatch = useDispatch()
  const { data: posts, error, isLoading } = useGetPostsQuery()
  const [showPosts, setShowPosts] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)

  return (
    <Tooltip.Provider>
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
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-4">
              Modern Stack ✨
            </span>
          </header>

          <Separator.Root className="my-8 h-px bg-gray-200" />

          {/* Redux Counter Demo */}
          <section className="bg-white rounded-xl shadow-lg p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">
                Redux Toolkit Counter
              </h2>
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-md">
                    Redux Demo
                  </span>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content 
                    className="bg-gray-900 text-white px-2 py-1 rounded text-xs"
                    sideOffset={5}
                  >
                    Interactive counter using Redux Toolkit state management
                    <Tooltip.Arrow className="fill-gray-900" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            </div>

            <div className="flex items-center justify-center gap-4 mb-6">
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <button
                    onClick={() => dispatch(decrement())}
                    className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                  >
                    −
                  </button>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content 
                    className="bg-gray-900 text-white px-2 py-1 rounded text-xs"
                    sideOffset={5}
                  >
                    Decrement counter
                    <Tooltip.Arrow className="fill-gray-900" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
              
              <div className="flex flex-col items-center">
                <span className="text-4xl font-bold text-gray-800 min-w-[120px] text-center">
                  {count}
                </span>
                <Progress.Root 
                  value={Math.abs(count)} 
                  max={50} 
                  className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden mt-2"
                >
                  <Progress.Indicator 
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300"
                    style={{ transform: `translateX(-${100 - Math.min((Math.abs(count) / 50) * 100, 100)}%)` }}
                  />
                </Progress.Root>
              </div>

              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <button
                    onClick={() => dispatch(increment())}
                    className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-200 font-medium shadow-sm hover:shadow-md"
                  >
                    +
                  </button>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content 
                    className="bg-gray-900 text-white px-2 py-1 rounded text-xs"
                    sideOffset={5}
                  >
                    Increment counter
                    <Tooltip.Arrow className="fill-gray-900" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            </div>

            <div className="flex justify-center gap-3">
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <button
                    onClick={() => dispatch(incrementByAmount(5))}
                    className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
                  >
                    +5
                  </button>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content 
                    className="bg-gray-900 text-white px-2 py-1 rounded text-xs"
                    sideOffset={5}
                  >
                    Add 5 to counter
                    <Tooltip.Arrow className="fill-gray-900" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <button
                    onClick={() => dispatch(incrementByAmount(-5))}
                    className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors text-sm font-medium"
                  >
                    -5
                  </button>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content 
                    className="bg-gray-900 text-white px-2 py-1 rounded text-xs"
                    sideOffset={5}
                  >
                    Subtract 5 from counter
                    <Tooltip.Arrow className="fill-gray-900" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <button
                    onClick={() => dispatch(incrementByAmount(-count))}
                    className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm font-medium"
                  >
                    Reset
                  </button>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content 
                    className="bg-gray-900 text-white px-2 py-1 rounded text-xs"
                    sideOffset={5}
                  >
                    Reset counter to zero
                    <Tooltip.Arrow className="fill-gray-900" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            </div>
          </section>

          <Separator.Root className="my-8 h-px bg-gray-200" />

          {/* RTK Query Demo */}
          <section className="bg-white rounded-xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">
                RTK Query Data Fetching
              </h2>
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 text-xs bg-indigo-100 text-indigo-800 rounded-md">
                  API Demo
                </span>
                <Tooltip.Root>
                  <Tooltip.Trigger asChild>
                    <button
                      onClick={() => setDialogOpen(true)}
                      className="px-3 py-1 text-xs bg-gray-100 text-gray-600 rounded-md hover:bg-gray-200 transition-colors"
                    >
                      Info
                    </button>
                  </Tooltip.Trigger>
                  <Tooltip.Portal>
                    <Tooltip.Content 
                      className="bg-gray-900 text-white px-2 py-1 rounded text-xs"
                      sideOffset={5}
                    >
                      Learn more about RTK Query
                      <Tooltip.Arrow className="fill-gray-900" />
                    </Tooltip.Content>
                  </Tooltip.Portal>
                </Tooltip.Root>
              </div>
            </div>
            
            <button
              onClick={() => setShowPosts(!showPosts)}
              className="px-6 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-all duration-200 mb-6 font-medium shadow-sm hover:shadow-md"
            >
              {showPosts ? 'Hide Posts' : 'Load Posts'}
            </button>

            {showPosts && (
              <div>
                {isLoading && (
                  <div className="flex flex-col items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500 mb-4"></div>
                    <Progress.Root className="w-48 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <Progress.Indicator className="h-full bg-indigo-500 rounded-full animate-pulse w-full" />
                    </Progress.Root>
                    <p className="text-sm text-gray-500 mt-2">Loading posts...</p>
                  </div>
                )}
                
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                    <strong>Error:</strong> Failed to load posts. Please try again.
                  </div>
                )}
                
                {posts && (
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {posts.slice(0, 6).map((post) => (
                      <Tooltip.Root key={post.id}>
                        <Tooltip.Trigger asChild>
                          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-gray-300 transition-colors cursor-pointer group">
                            <div className="flex items-start justify-between mb-2">
                              <span className="px-2 py-1 text-xs bg-gray-200 text-gray-700 rounded-sm">
                                #{post.id}
                              </span>
                              <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded-sm">
                                User {post.userId}
                              </span>
                            </div>
                            <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                              {post.title}
                            </h3>
                            <p className="text-sm text-gray-600 line-clamp-3">
                              {post.body}
                            </p>
                          </div>
                        </Tooltip.Trigger>
                        <Tooltip.Portal>
                          <Tooltip.Content 
                            className="bg-gray-900 text-white px-2 py-1 rounded text-xs"
                            sideOffset={5}
                          >
                            Post #{post.id} by User {post.userId}
                            <Tooltip.Arrow className="fill-gray-900" />
                          </Tooltip.Content>
                        </Tooltip.Portal>
                      </Tooltip.Root>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Info Dialog */}
          <Dialog.Root open={dialogOpen} onOpenChange={setDialogOpen}>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 bg-black bg-opacity-50" />
              <Dialog.Content className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-2xl p-6 w-96 max-w-[90vw]">
                <Dialog.Title className="text-xl font-semibold text-gray-900 mb-4">
                  RTK Query Information
                </Dialog.Title>
                <div className="space-y-3 text-sm text-gray-600">
                  <p>RTK Query is a powerful data fetching and caching solution built on top of Redux Toolkit.</p>
                  <Separator.Root className="h-px bg-gray-200" />
                  <p><strong>Features:</strong></p>
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>Automatic caching</li>
                    <li>Background updates</li>
                    <li>Optimistic updates</li>
                    <li>Error handling</li>
                  </ul>
                </div>
                <div className="flex justify-end mt-6">
                  <button
                    onClick={() => setDialogOpen(false)}
                    className="px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>

          <Separator.Root className="my-12 h-px bg-gray-200" />

          {/* Tech Stack Info */}
          <footer className="text-center text-gray-600">
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Redux Toolkit', 'Radix UI'].map((tech) => (
                <span key={tech} className="px-3 py-1 text-xs bg-gray-100 text-gray-700 rounded-full">
                  {tech}
                </span>
              ))}
            </div>
            <p className="text-sm">
              Built with modern web technologies for optimal developer experience
            </p>
          </footer>
        </div>
      </div>
    </Tooltip.Provider>
  )
}

export default App
