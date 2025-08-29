import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import type { RootState } from '../store'
import { Card, CardHeader, CardTitle, Badge, Button } from '@shared'

const Dashboard = () => {
  const navigate = useNavigate()
  const count = useSelector((state: RootState) => state.counter.value)

  const handleLogout = () => {
    localStorage.removeItem('productPortalAuth')
    window.dispatchEvent(new Event('storage'))
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center gap-4">
              <h1 className="text-3xl font-bold text-gray-900">Product Dashboard</h1>
              <Badge variant="primary">Admin Portal</Badge>
            </div>
            <Button variant="secondary" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Welcome to Product Portal</CardTitle>
          </CardHeader>
          <div className="p-6">
            <p className="text-gray-600">
              This is your product management dashboard. Counter value: {count}
            </p>
          </div>
        </Card>
      </main>
    </div>
  )
}

export default Dashboard