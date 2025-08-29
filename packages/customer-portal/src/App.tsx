import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from './store'
import { increment, decrement, incrementByAmount, reset } from './store/slices/counterSlice'
import { useGetCustomerPostsQuery } from './store/api'
import { useState } from 'react'
import { 
  Button, 
  Badge, 
  Card, 
  CardHeader, 
  CardTitle, 
  Dialog,
  DialogContent,
  DialogTitle,
  Progress,
  TooltipProvider,
  Separator,
  ThemeToggle
} from '@shared'

function App() {
  const count = useSelector((state: RootState) => state.counter.value)
  const dispatch = useDispatch()
  const { data: posts, error, isLoading } = useGetCustomerPostsQuery()
  const [showPosts, setShowPosts] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <header className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Customer Portal
            </h1>
            <p className="text-lg text-gray-600">
              Welcome to your customer dashboard
            </p>
            <Badge variant="success" size="md" className="mt-4">
              Customer Experience ✨
            </Badge>
            <div className="mt-4 flex justify-center">
              <ThemeToggle />
            </div>
          </header>

          <Separator className="my-8" />

          {/* Customer Counter Demo */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Personal Counter</CardTitle>
              <Badge variant="primary">Customer Feature</Badge>
            </CardHeader>

            <div className="flex items-center justify-center gap-4 mb-6">
              <Button
                variant="danger"
                onClick={() => dispatch(decrement())}
                tooltip="Decrease your counter"
              >
                −
              </Button>
              
              <div className="flex flex-col items-center">
                <span className="text-4xl font-bold text-gray-800 min-w-[120px] text-center">
                  {count}
                </span>
                <Progress 
                  value={Math.min((Math.abs(count) / 50) * 100, 100)}
                  className="w-24 mt-2"
                />
              </div>

              <Button
                variant="success"
                onClick={() => dispatch(increment())}
                tooltip="Increase your counter"
              >
                +
              </Button>
            </div>

            <div className="flex justify-center gap-3">
              <Button size="sm" onClick={() => dispatch(incrementByAmount(5))} tooltip="Add 5">
                +5
              </Button>
              <Button size="sm" variant="warning" onClick={() => dispatch(incrementByAmount(-5))} tooltip="Subtract 5">
                -5
              </Button>
              <Button size="sm" variant="secondary" onClick={() => dispatch(reset())} tooltip="Reset to zero">
                Reset
              </Button>
            </div>
          </Card>

          <Separator className="my-8" />

          {/* Customer Posts */}
          <Card>
            <CardHeader>
              <CardTitle>Your Posts</CardTitle>
              <div className="flex items-center gap-2">
                <Badge variant="primary">Customer Data</Badge>
                <Button size="sm" variant="secondary" onClick={() => setDialogOpen(true)}>
                  Info
                </Button>
              </div>
            </CardHeader>
            
            <Button onClick={() => setShowPosts(!showPosts)} className="mb-6">
              {showPosts ? 'Hide Posts' : 'Load Posts'}
            </Button>

            {showPosts && (
              <div>
                {isLoading && (
                  <div className="flex flex-col items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 mb-4"></div>
                    <Progress value={100} className="w-48" />
                    <p className="text-sm text-gray-500 mt-2">Loading your posts...</p>
                  </div>
                )}
                
                {error && (
                  <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                    <strong>Error:</strong> Failed to load your posts. Please try again.
                  </div>
                )}
                
                {posts && (
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {posts.slice(0, 6).map((post) => (
                      <div
                        key={post.id}
                        className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-purple-300 transition-colors cursor-pointer group"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <Badge variant="secondary">#{post.id}</Badge>
                          <Badge variant="primary">User {post.userId}</Badge>
                        </div>
                        <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors">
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
          </Card>

          {/* Info Dialog */}
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogContent>
                <DialogTitle>
                  Customer Portal Features
                </DialogTitle>
                <div className="space-y-3 text-sm text-gray-600">
                  <p>This is your personalized customer portal with access to:</p>
                  <Separator />
                  <ul className="list-disc list-inside space-y-1 ml-2">
                    <li>Personal dashboard</li>
                    <li>Your posts and content</li>
                    <li>Customer-specific features</li>
                    <li>Account management</li>
                  </ul>
                </div>
                <div className="flex justify-end mt-6">
                  <Button onClick={() => setDialogOpen(false)}>
                    Close
                  </Button>
                </div>
            </DialogContent>
          </Dialog>

          <Separator className="my-12" />

          {/* Footer */}
          <footer className="text-center text-gray-600">
            <div className="flex flex-wrap justify-center gap-2 mb-4">
              {['React 19', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS', 'shadcn/ui'].map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
            <p className="text-sm">
              Customer Portal - Built with modern web technologies
            </p>
          </footer>
        </div>
      </div>
    </TooltipProvider>
  )
}

export default App