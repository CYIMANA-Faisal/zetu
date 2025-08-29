# Best Practices

General guidelines and recommendations for implementing the design system effectively.

## Component Development

### Component Structure
```jsx
// Well-structured component example
import { forwardRef } from 'react'
import { cn } from '@shared/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  children: React.ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    variant = 'primary', 
    size = 'md', 
    loading = false,
    className,
    disabled,
    children,
    ...props 
  }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          // Base styles
          'inline-flex items-center justify-center rounded-md font-medium',
          'transition-colors focus-visible:outline-none focus-visible:ring-2',
          'focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
          
          // Variant styles
          variants[variant],
          
          // Size styles
          sizes[size],
          
          // Custom classes
          className
        )}
        {...props}
      >
        {loading && <Spinner className="mr-2 h-4 w-4" />}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
```

### Composition Over Configuration
```jsx
// Good: Composable components
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    {/* Content */}
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>

// Avoid: Over-configured components
<Card
  title="Title"
  description="Description"
  content={content}
  footerButtons={[{ text: 'Action', onClick: handleClick }]}
  showHeader={true}
  headerStyle="default"
/>
```

## State Management

### Local State Best Practices
```jsx
// Group related state
const [formData, setFormData] = useState({
  name: '',
  email: '',
  message: ''
})

// Update state immutably
const updateField = (field, value) => {
  setFormData(prev => ({
    ...prev,
    [field]: value
  }))
}

// Use state reducers for complex state
const [state, dispatch] = useReducer(formReducer, initialState)

// Derive state when possible
const isFormValid = formData.name && formData.email && formData.message
const filteredItems = items.filter(item => item.name.includes(searchTerm))
```

### Global State Patterns
```jsx
// Use Redux Toolkit for global state
import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    sidebarOpen: true,
    theme: 'light',
    notifications: []
  },
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },
    setTheme: (state, action) => {
      state.theme = action.payload
    },
    addNotification: (state, action) => {
      state.notifications.push(action.payload)
    }
  }
})

// Use RTK Query for data fetching
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const api = createApi({
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }),
  tagTypes: ['User', 'Post'],
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => 'users',
      providesTags: ['User']
    }),
    updateUser: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `users/${id}`,
        method: 'PATCH',
        body: patch
      }),
      invalidatesTags: ['User']
    })
  })
})
```

## Performance Optimization

### Code Splitting
```jsx
// Lazy load routes
import { lazy, Suspense } from 'react'

const Dashboard = lazy(() => import('./pages/Dashboard'))
const Settings = lazy(() => import('./pages/Settings'))

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Suspense>
  )
}

// Lazy load heavy components
const HeavyComponent = lazy(() => 
  import('./components/HeavyComponent')
)

function MyComponent() {
  const [showHeavy, setShowHeavy] = useState(false)

  return (
    <div>
      {showHeavy && (
        <Suspense fallback={<Skeleton />}>
          <HeavyComponent />
        </Suspense>
      )}
    </div>
  )
}
```

### Memoization
```jsx
// Memoize expensive computations
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data)
}, [data])

// Memoize callbacks
const handleClick = useCallback((id) => {
  dispatch(selectItem(id))
}, [dispatch])

// Memoize components
const MemoizedComponent = React.memo(({ data }) => {
  return <ExpensiveRender data={data} />
}, (prevProps, nextProps) => {
  // Custom comparison
  return prevProps.data.id === nextProps.data.id
})
```

### Virtualization
```jsx
// Use virtualization for long lists
import { FixedSizeList } from 'react-window'

const VirtualList = ({ items }) => {
  const Row = ({ index, style }) => (
    <div style={style}>
      {items[index].name}
    </div>
  )

  return (
    <FixedSizeList
      height={600}
      itemCount={items.length}
      itemSize={50}
      width="100%"
    >
      {Row}
    </FixedSizeList>
  )
}
```

## Error Handling

### Error Boundaries
```jsx
class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo)
    // Log to error reporting service
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
              Something went wrong
            </h1>
            <p className="text-gray-600 mb-4">
              We're sorry for the inconvenience. Please try refreshing the page.
            </p>
            <Button onClick={() => window.location.reload()}>
              Refresh Page
            </Button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
```

### Form Error Handling
```jsx
const FormWithValidation = () => {
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})

  const validate = (name, value) => {
    switch (name) {
      case 'email':
        if (!value) return 'Email is required'
        if (!/\S+@\S+\.\S+/.test(value)) return 'Email is invalid'
        return null
      case 'password':
        if (!value) return 'Password is required'
        if (value.length < 8) return 'Password must be at least 8 characters'
        return null
      default:
        return null
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
    setErrors(prev => ({ ...prev, [name]: validate(name, value) }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Validate all fields
    const newErrors = {}
    Object.keys(formData).forEach(key => {
      const error = validate(key, formData[key])
      if (error) newErrors[key] = error
    })

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setTouched(Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {}))
      return
    }

    try {
      await submitForm(formData)
    } catch (error) {
      // Handle API errors
      if (error.response?.data?.errors) {
        setErrors(error.response.data.errors)
      } else {
        // Show generic error message
        showNotification({
          type: 'error',
          message: 'An error occurred. Please try again.'
        })
      }
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields with error display */}
    </form>
  )
}
```

## Testing

### Component Testing
```jsx
// Test component behavior
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

describe('Button', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByRole('button')).toHaveTextContent('Click me')
  })

  it('calls onClick when clicked', async () => {
    const handleClick = jest.fn()
    render(<Button onClick={handleClick}>Click me</Button>)
    
    await userEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('shows loading state', () => {
    render(<Button loading>Submit</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true')
  })
})

// Test accessibility
import { axe, toHaveNoViolations } from 'jest-axe'
expect.extend(toHaveNoViolations)

it('has no accessibility violations', async () => {
  const { container } = render(<Button>Accessible button</Button>)
  const results = await axe(container)
  expect(results).toHaveNoViolations()
})
```

### Integration Testing
```jsx
// Test user flows
describe('Login Flow', () => {
  it('successfully logs in user', async () => {
    render(<App />)
    
    // Navigate to login
    await userEvent.click(screen.getByText('Sign In'))
    
    // Fill form
    await userEvent.type(screen.getByLabelText('Email'), 'user@example.com')
    await userEvent.type(screen.getByLabelText('Password'), 'password123')
    
    // Submit
    await userEvent.click(screen.getByRole('button', { name: 'Sign In' }))
    
    // Verify redirect
    await waitFor(() => {
      expect(screen.getByText('Dashboard')).toBeInTheDocument()
    })
  })
})
```

## Security

### Input Sanitization
```jsx
// Sanitize user input
import DOMPurify from 'dompurify'

const SafeHTML = ({ html }) => {
  const sanitized = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p', 'br'],
    ALLOWED_ATTR: ['href', 'target', 'rel']
  })

  return (
    <div dangerouslySetInnerHTML={{ __html: sanitized }} />
  )
}

// Validate and sanitize form input
const sanitizeInput = (input) => {
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML
    .slice(0, 255) // Limit length
}
```

### Authentication Patterns
```jsx
// Protect routes
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return <LoadingSpinner />
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}

// Secure API calls
const secureApi = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  withCredentials: true
})

secureApi.interceptors.request.use((config) => {
  const token = getAuthToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

secureApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Token expired, try to refresh
      try {
        await refreshToken()
        return secureApi.request(error.config)
      } catch {
        // Refresh failed, redirect to login
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)
```

## Documentation

### Component Documentation
```jsx
/**
 * Button component for triggering actions
 * 
 * @example
 * <Button variant="primary" size="lg" onClick={handleClick}>
 *   Click me
 * </Button>
 */
interface ButtonProps {
  /** Visual style variant */
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  
  /** Size of the button */
  size?: 'sm' | 'md' | 'lg'
  
  /** Loading state */
  loading?: boolean
  
  /** Button content */
  children: React.ReactNode
  
  /** Click handler */
  onClick?: () => void
}
```

### README Template
```markdown
# Component Name

Brief description of what the component does.

## Installation

\`\`\`bash
npm install @shared/components
\`\`\`

## Usage

\`\`\`jsx
import { Button } from '@shared/components'

function MyComponent() {
  return (
    <Button variant="primary" onClick={() => console.log('clicked')}>
      Click me
    </Button>
  )
}
\`\`\`

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | string | 'primary' | Visual style variant |
| size | string | 'md' | Size of the button |
| loading | boolean | false | Shows loading state |

## Examples

### Primary Button
\`\`\`jsx
<Button variant="primary">Primary</Button>
\`\`\`

### Loading State
\`\`\`jsx
<Button loading>Loading...</Button>
\`\`\`

## Accessibility

- Supports keyboard navigation
- Includes ARIA attributes
- Meets WCAG 2.1 AA standards
```

## Maintenance

### Dependency Management
- Keep dependencies up to date
- Use exact versions for critical dependencies
- Audit for security vulnerabilities regularly
- Document breaking changes

### Code Reviews
- Review for accessibility compliance
- Check responsive behavior
- Verify error handling
- Ensure consistent styling
- Test cross-browser compatibility

### Refactoring Guidelines
- Refactor in small, testable increments
- Maintain backward compatibility
- Update documentation immediately
- Add deprecation warnings before removing features
- Provide migration guides for breaking changes