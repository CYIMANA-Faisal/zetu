# Feedback

Feedback components communicate system status, errors, and success states to users.

## Alerts

### Basic Alerts
```jsx
// Success Alert
<div className="rounded-md bg-success-50 p-4">
  <div className="flex">
    <div className="flex-shrink-0">
      <CheckCircleIcon className="h-5 w-5 text-success-400" />
    </div>
    <div className="ml-3">
      <p className="text-sm font-medium text-success-800">
        Successfully uploaded
      </p>
    </div>
  </div>
</div>

// Error Alert
<div className="rounded-md bg-danger-50 p-4">
  <div className="flex">
    <div className="flex-shrink-0">
      <XCircleIcon className="h-5 w-5 text-danger-400" />
    </div>
    <div className="ml-3">
      <p className="text-sm font-medium text-danger-800">
        There was an error processing your request
      </p>
    </div>
  </div>
</div>

// Warning Alert
<div className="rounded-md bg-warning-50 p-4">
  <div className="flex">
    <div className="flex-shrink-0">
      <ExclamationIcon className="h-5 w-5 text-warning-400" />
    </div>
    <div className="ml-3">
      <p className="text-sm font-medium text-warning-800">
        Your session will expire in 5 minutes
      </p>
    </div>
  </div>
</div>

// Info Alert
<div className="rounded-md bg-info-50 p-4">
  <div className="flex">
    <div className="flex-shrink-0">
      <InformationCircleIcon className="h-5 w-5 text-info-400" />
    </div>
    <div className="ml-3">
      <p className="text-sm font-medium text-info-800">
        A new version is available
      </p>
    </div>
  </div>
</div>
```

### Alert with Actions
```jsx
<div className="rounded-md bg-info-50 p-4">
  <div className="flex">
    <div className="flex-shrink-0">
      <InformationCircleIcon className="h-5 w-5 text-info-400" />
    </div>
    <div className="ml-3 flex-1">
      <p className="text-sm font-medium text-info-800">
        A new software update is available
      </p>
      <div className="mt-2">
        <Button size="sm" variant="primary">
          Update now
        </Button>
        <Button size="sm" variant="ghost" className="ml-2">
          Remind me later
        </Button>
      </div>
    </div>
    <div className="ml-auto pl-3">
      <button className="text-info-400 hover:text-info-500">
        <XIcon className="h-5 w-5" />
      </button>
    </div>
  </div>
</div>
```

### Alert with List
```jsx
<div className="rounded-md bg-danger-50 p-4">
  <div className="flex">
    <div className="flex-shrink-0">
      <XCircleIcon className="h-5 w-5 text-danger-400" />
    </div>
    <div className="ml-3">
      <h3 className="text-sm font-medium text-danger-800">
        There were errors with your submission
      </h3>
      <div className="mt-2 text-sm text-danger-700">
        <ul className="list-disc pl-5 space-y-1">
          <li>Email field is required</li>
          <li>Password must be at least 8 characters</li>
          <li>Terms must be accepted</li>
        </ul>
      </div>
    </div>
  </div>
</div>
```

## Toast Notifications

### Basic Toast
```jsx
// Toast Container (place at app root)
<div className="fixed bottom-0 right-0 p-6 space-y-4 pointer-events-none z-50">
  {/* Success Toast */}
  <div className="max-w-sm w-full bg-white shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5">
    <div className="p-4">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <CheckCircleIcon className="h-6 w-6 text-success-400" />
        </div>
        <div className="ml-3 w-0 flex-1">
          <p className="text-sm font-medium text-gray-900">
            Successfully saved!
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Your changes have been saved.
          </p>
        </div>
        <div className="ml-4 flex-shrink-0 flex">
          <button className="rounded-md text-gray-400 hover:text-gray-500">
            <XIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  </div>
</div>
```

### Toast with Action
```jsx
<div className="max-w-sm w-full bg-white shadow-lg rounded-lg pointer-events-auto ring-1 ring-black ring-opacity-5">
  <div className="p-4">
    <div className="flex items-center">
      <div className="w-0 flex-1 flex justify-between">
        <p className="w-0 flex-1 text-sm font-medium text-gray-900">
          Email sent to john@example.com
        </p>
        <button className="ml-3 flex-shrink-0 text-sm font-medium text-primary-600 hover:text-primary-500">
          Undo
        </button>
      </div>
      <div className="ml-4 flex-shrink-0 flex">
        <button className="text-gray-400 hover:text-gray-500">
          <XIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  </div>
</div>
```

## Loading States

### Spinner
```jsx
// Small Spinner
<svg className="animate-spin h-5 w-5 text-primary-600" fill="none" viewBox="0 0 24 24">
  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
</svg>

// Loading Button
<Button disabled>
  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
  Processing...
</Button>
```

### Skeleton Loading
```jsx
// Text Skeleton
<div className="animate-pulse">
  <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
  <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
  <div className="h-4 bg-gray-200 rounded w-5/6"></div>
</div>

// Card Skeleton
<div className="border border-gray-200 rounded-lg p-4 animate-pulse">
  <div className="flex space-x-4">
    <div className="rounded-full bg-gray-200 h-10 w-10"></div>
    <div className="flex-1 space-y-2 py-1">
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
    </div>
  </div>
</div>
```

### Progress Bar
```jsx
// Determinate Progress
<div className="w-full">
  <div className="flex justify-between mb-1">
    <span className="text-sm font-medium text-gray-700">Uploading...</span>
    <span className="text-sm font-medium text-gray-700">45%</span>
  </div>
  <div className="w-full bg-gray-200 rounded-full h-2.5">
    <div className="bg-primary-600 h-2.5 rounded-full" style={{ width: '45%' }}></div>
  </div>
</div>

// Indeterminate Progress
<div className="w-full">
  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
    <div className="h-full bg-primary-600 rounded-full animate-progress"></div>
  </div>
</div>

// CSS for indeterminate animation
<style>
  @keyframes progress {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(400%); }
  }
  .animate-progress {
    width: 25%;
    animation: progress 1.5s ease-in-out infinite;
  }
</style>
```

## Empty States

### Basic Empty State
```jsx
<div className="text-center py-12">
  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
  </svg>
  <h3 className="mt-2 text-sm font-medium text-gray-900">No projects</h3>
  <p className="mt-1 text-sm text-gray-500">Get started by creating a new project.</p>
  <div className="mt-6">
    <Button>
      <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
      New Project
    </Button>
  </div>
</div>
```

### Search Empty State
```jsx
<div className="text-center py-12">
  <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
  <h3 className="mt-2 text-sm font-medium text-gray-900">No results found</h3>
  <p className="mt-1 text-sm text-gray-500">
    Try adjusting your search or filter to find what you're looking for.
  </p>
</div>
```

## Modals/Dialogs

### Confirmation Dialog
```jsx
<div className="fixed z-50 inset-0 overflow-y-auto">
  <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
    {/* Background overlay */}
    <div className="fixed inset-0 transition-opacity">
      <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
    </div>

    {/* Modal panel */}
    <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
      <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
        <div className="sm:flex sm:items-start">
          <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-danger-100 sm:mx-0 sm:h-10 sm:w-10">
            <ExclamationIcon className="h-6 w-6 text-danger-600" />
          </div>
          <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
            <h3 className="text-lg leading-6 font-medium text-gray-900">
              Delete account
            </h3>
            <div className="mt-2">
              <p className="text-sm text-gray-500">
                Are you sure you want to delete your account? This action cannot be undone.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
        <Button variant="danger" className="w-full sm:w-auto sm:ml-3">
          Delete
        </Button>
        <Button variant="secondary" className="mt-3 w-full sm:mt-0 sm:w-auto">
          Cancel
        </Button>
      </div>
    </div>
  </div>
</div>
```

## Tooltips

### Basic Tooltip
```jsx
<div className="relative inline-block">
  <button className="text-gray-400 hover:text-gray-500">
    <InformationCircleIcon className="h-5 w-5" />
  </button>
  
  {/* Tooltip */}
  <div className="absolute z-10 w-64 px-4 py-2 text-sm text-white bg-gray-900 rounded-lg shadow-lg -top-2 left-full ml-3">
    <p>This is helpful information about this feature.</p>
    {/* Arrow */}
    <div className="absolute top-1/2 -left-2 transform -translate-y-1/2">
      <div className="w-0 h-0 border-t-8 border-t-transparent border-b-8 border-b-transparent border-r-8 border-r-gray-900"></div>
    </div>
  </div>
</div>
```

## Best Practices

### Timing
- Show feedback immediately after user actions
- Auto-dismiss success toasts after 3-5 seconds
- Keep error messages visible until resolved
- Show loading states for operations > 1 second

### Placement
- Toasts: Bottom-right or top-right corner
- Alerts: Top of content area or inline
- Modals: Center of screen with overlay
- Tooltips: Near the triggering element

### Accessibility
- Use ARIA live regions for dynamic content
- Ensure sufficient color contrast
- Don't rely solely on color to convey meaning
- Make dismissible elements keyboard accessible

### Content
- Keep messages concise and actionable
- Use clear, non-technical language
- Provide next steps when appropriate
- Include relevant context in error messages