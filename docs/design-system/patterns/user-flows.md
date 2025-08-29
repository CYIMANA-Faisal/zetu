# User Flows

Common user interaction patterns and workflows for consistent user experiences.

## Onboarding Flows

### Multi-Step Onboarding
```jsx
const OnboardingFlow = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const totalSteps = 4

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4">
        {/* Progress indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    ${currentStep >= step 
                      ? 'bg-primary-600 text-white' 
                      : 'bg-gray-200 text-gray-500'}
                  `}
                >
                  {currentStep > step ? <CheckIcon className="h-6 w-6" /> : step}
                </div>
                {step < totalSteps && (
                  <div
                    className={`
                      w-full h-1 mx-2
                      ${currentStep > step ? 'bg-primary-600' : 'bg-gray-200'}
                    `}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step content */}
        <Card className="p-8">
          {currentStep === 1 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Welcome! Let's get started</h2>
              <p className="text-gray-600 mb-8">
                Tell us a bit about yourself so we can personalize your experience.
              </p>
              {/* Step 1 form fields */}
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Set up your workspace</h2>
              {/* Step 2 content */}
            </div>
          )}

          {/* Navigation buttons */}
          <div className="flex justify-between mt-8">
            <Button
              variant="ghost"
              onClick={() => setCurrentStep(currentStep - 1)}
              disabled={currentStep === 1}
            >
              Back
            </Button>
            <Button
              onClick={() => setCurrentStep(currentStep + 1)}
            >
              {currentStep === totalSteps ? 'Complete' : 'Continue'}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
```

### Welcome Tour
```jsx
const WelcomeTour = () => {
  const [tourStep, setTourStep] = useState(0)
  const [showTour, setShowTour] = useState(true)

  const tourSteps = [
    {
      target: '.dashboard-nav',
      title: 'Navigation',
      content: 'Access all your tools and features from the main navigation.',
      placement: 'bottom'
    },
    {
      target: '.quick-actions',
      title: 'Quick Actions',
      content: 'Perform common tasks quickly with these shortcuts.',
      placement: 'left'
    },
    // More steps...
  ]

  if (!showTour) return null

  const currentStepData = tourSteps[tourStep]

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      {/* Backdrop with spotlight */}
      <div className="absolute inset-0 bg-black bg-opacity-50 pointer-events-auto" />
      
      {/* Tooltip */}
      <div
        className="absolute bg-white rounded-lg shadow-xl p-6 max-w-sm pointer-events-auto"
        style={{
          // Position based on target element
        }}
      >
        <h3 className="text-lg font-semibold mb-2">{currentStepData.title}</h3>
        <p className="text-gray-600 mb-4">{currentStepData.content}</p>
        
        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowTour(false)}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Skip tour
          </button>
          <div className="flex gap-2">
            {tourStep > 0 && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setTourStep(tourStep - 1)}
              >
                Previous
              </Button>
            )}
            <Button
              size="sm"
              onClick={() => {
                if (tourStep < tourSteps.length - 1) {
                  setTourStep(tourStep + 1)
                } else {
                  setShowTour(false)
                }
              }}
            >
              {tourStep === tourSteps.length - 1 ? 'Finish' : 'Next'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
```

## Form Workflows

### Multi-Step Form
```jsx
const MultiStepForm = () => {
  const [formData, setFormData] = useState({})
  const [currentStep, setCurrentStep] = useState(1)
  const [errors, setErrors] = useState({})

  const validateStep = (step) => {
    // Validation logic for each step
    return true
  }

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleSubmit = async () => {
    // Submit form data
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Step indicator */}
      <nav aria-label="Progress">
        <ol className="flex items-center space-x-4 mb-8">
          <li className={currentStep >= 1 ? 'text-primary-600' : 'text-gray-500'}>
            <span className="font-medium">Personal Info</span>
          </li>
          <ChevronRightIcon className="h-5 w-5 text-gray-400" />
          <li className={currentStep >= 2 ? 'text-primary-600' : 'text-gray-500'}>
            <span className="font-medium">Account Details</span>
          </li>
          <ChevronRightIcon className="h-5 w-5 text-gray-400" />
          <li className={currentStep >= 3 ? 'text-primary-600' : 'text-gray-500'}>
            <span className="font-medium">Confirmation</span>
          </li>
        </ol>
      </nav>

      <form>
        {currentStep === 1 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Personal Information</h2>
            {/* Personal info fields */}
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Account Details</h2>
            {/* Account fields */}
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Review & Confirm</h2>
            {/* Summary of all data */}
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          {currentStep > 1 && (
            <Button
              type="button"
              variant="ghost"
              onClick={() => setCurrentStep(currentStep - 1)}
            >
              Previous
            </Button>
          )}
          {currentStep < 3 ? (
            <Button type="button" onClick={handleNext} className="ml-auto">
              Next
            </Button>
          ) : (
            <Button type="button" onClick={handleSubmit} className="ml-auto">
              Submit
            </Button>
          )}
        </div>
      </form>
    </div>
  )
}
```

### Inline Editing
```jsx
const InlineEdit = ({ value, onSave }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editValue, setEditValue] = useState(value)
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    try {
      await onSave(editValue)
      setIsEditing(false)
    } finally {
      setIsSaving(false)
    }
  }

  const handleCancel = () => {
    setEditValue(value)
    setIsEditing(false)
  }

  if (!isEditing) {
    return (
      <div className="group flex items-center">
        <span>{value}</span>
        <button
          onClick={() => setIsEditing(true)}
          className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <PencilIcon className="h-4 w-4 text-gray-400 hover:text-gray-600" />
        </button>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <input
        type="text"
        value={editValue}
        onChange={(e) => setEditValue(e.target.value)}
        className="px-2 py-1 border border-gray-300 rounded"
        autoFocus
      />
      <div className="flex gap-1">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="p-1 text-success-600 hover:bg-success-50 rounded"
        >
          {isSaving ? <Spinner className="h-4 w-4" /> : <CheckIcon className="h-4 w-4" />}
        </button>
        <button
          onClick={handleCancel}
          disabled={isSaving}
          className="p-1 text-gray-600 hover:bg-gray-50 rounded"
        >
          <XIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
```

## Search & Filter Patterns

### Advanced Search
```jsx
const AdvancedSearch = () => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [filters, setFilters] = useState({
    query: '',
    category: 'all',
    dateRange: 'all',
    status: 'all'
  })

  return (
    <div className="bg-white rounded-lg shadow p-4">
      {/* Basic search */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="search"
            placeholder="Search..."
            value={filters.query}
            onChange={(e) => setFilters({ ...filters, query: e.target.value })}
            className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <Button
          variant="ghost"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <FilterIcon className="h-5 w-5 mr-2" />
          Filters
          {Object.values(filters).filter(v => v !== 'all' && v !== '').length > 0 && (
            <Badge className="ml-2">{Object.values(filters).filter(v => v !== 'all' && v !== '').length}</Badge>
          )}
        </Button>
      </div>

      {/* Advanced filters */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              className="w-full border-gray-300 rounded-md"
            >
              <option value="all">All Categories</option>
              <option value="product">Product</option>
              <option value="marketing">Marketing</option>
              <option value="engineering">Engineering</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date Range
            </label>
            <select
              value={filters.dateRange}
              onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
              className="w-full border-gray-300 rounded-md"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="w-full border-gray-300 rounded-md"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>
      )}

      {/* Active filters */}
      {Object.entries(filters).some(([key, value]) => value !== 'all' && value !== '') && (
        <div className="mt-4 flex flex-wrap gap-2">
          {Object.entries(filters).map(([key, value]) => {
            if (value === 'all' || value === '') return null
            return (
              <Badge key={key} variant="secondary" className="flex items-center gap-1">
                {key}: {value}
                <button
                  onClick={() => setFilters({ ...filters, [key]: key === 'query' ? '' : 'all' })}
                  className="ml-1 hover:text-gray-700"
                >
                  <XIcon className="h-3 w-3" />
                </button>
              </Badge>
            )
          })}
          <button
            onClick={() => setFilters({
              query: '',
              category: 'all',
              dateRange: 'all',
              status: 'all'
            })}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  )
}
```

## Data Management Patterns

### Bulk Actions
```jsx
const BulkActions = ({ items, onAction }) => {
  const [selectedItems, setSelectedItems] = useState([])
  const [showActions, setShowActions] = useState(false)

  const handleSelectAll = (checked) => {
    if (checked) {
      setSelectedItems(items.map(item => item.id))
    } else {
      setSelectedItems([])
    }
  }

  const handleSelectItem = (itemId, checked) => {
    if (checked) {
      setSelectedItems([...selectedItems, itemId])
    } else {
      setSelectedItems(selectedItems.filter(id => id !== itemId))
    }
  }

  useEffect(() => {
    setShowActions(selectedItems.length > 0)
  }, [selectedItems])

  return (
    <div>
      {/* Bulk action bar */}
      {showActions && (
        <div className="bg-gray-50 px-4 py-3 mb-4 rounded-lg flex items-center justify-between">
          <span className="text-sm text-gray-700">
            {selectedItems.length} item{selectedItems.length > 1 ? 's' : ''} selected
          </span>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onAction('archive', selectedItems)}
            >
              Archive
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => onAction('delete', selectedItems)}
              className="text-danger-600 hover:text-danger-700"
            >
              Delete
            </Button>
          </div>
        </div>
      )}

      {/* Table with checkboxes */}
      <table className="min-w-full">
        <thead>
          <tr>
            <th className="w-12">
              <input
                type="checkbox"
                checked={selectedItems.length === items.length}
                onChange={(e) => handleSelectAll(e.target.checked)}
                className="rounded border-gray-300"
              />
            </th>
            <th className="text-left">Name</th>
            <th className="text-left">Status</th>
            <th className="text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className={selectedItems.includes(item.id) ? 'bg-primary-50' : ''}>
              <td>
                <input
                  type="checkbox"
                  checked={selectedItems.includes(item.id)}
                  onChange={(e) => handleSelectItem(item.id, e.target.checked)}
                  className="rounded border-gray-300"
                />
              </td>
              <td>{item.name}</td>
              <td>{item.status}</td>
              <td>
                <button className="text-primary-600 hover:text-primary-700">
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
```