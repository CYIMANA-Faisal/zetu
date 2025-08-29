# Navigation

Navigation components help users move through your application and understand where they are.

## Navigation Bar

### Basic Navigation
```jsx
<nav className="bg-white border-b border-gray-200">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between h-16">
      <div className="flex">
        {/* Logo */}
        <div className="flex-shrink-0 flex items-center">
          <Logo className="h-8 w-auto" />
        </div>
        
        {/* Navigation Links */}
        <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
          <a href="#" className="border-primary-500 text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
            Dashboard
          </a>
          <a href="#" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
            Projects
          </a>
          <a href="#" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
            Team
          </a>
        </div>
      </div>
      
      {/* Right side */}
      <div className="flex items-center">
        <Button variant="ghost" size="sm">Sign in</Button>
        <Button size="sm" className="ml-3">Sign up</Button>
      </div>
    </div>
  </div>
</nav>
```

### Mobile Navigation
```jsx
<nav className="bg-white border-b border-gray-200">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between h-16">
      <div className="flex items-center">
        <Logo className="h-8 w-auto" />
      </div>
      
      {/* Mobile menu button */}
      <div className="flex items-center sm:hidden">
        <button
          type="button"
          className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
          aria-controls="mobile-menu"
          aria-expanded="false"
        >
          <span className="sr-only">Open main menu</span>
          <MenuIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  </div>

  {/* Mobile menu */}
  <div className="sm:hidden" id="mobile-menu">
    <div className="pt-2 pb-3 space-y-1">
      <a href="#" className="bg-primary-50 border-primary-500 text-primary-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium">
        Dashboard
      </a>
      <a href="#" className="border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800 block pl-3 pr-4 py-2 border-l-4 text-base font-medium">
        Projects
      </a>
    </div>
  </div>
</nav>
```

## Sidebar Navigation

### Vertical Sidebar
```jsx
<aside className="w-64 bg-white border-r border-gray-200 pt-5 pb-4 overflow-y-auto">
  <div className="px-3">
    <nav className="space-y-1">
      <a href="#" className="bg-primary-50 text-primary-700 group flex items-center px-2 py-2 text-sm font-medium rounded-md">
        <HomeIcon className="text-primary-500 mr-3 h-5 w-5" />
        Dashboard
      </a>
      
      <a href="#" className="text-gray-700 hover:bg-gray-50 group flex items-center px-2 py-2 text-sm font-medium rounded-md">
        <FolderIcon className="text-gray-400 mr-3 h-5 w-5" />
        Projects
      </a>
      
      <a href="#" className="text-gray-700 hover:bg-gray-50 group flex items-center px-2 py-2 text-sm font-medium rounded-md">
        <CalendarIcon className="text-gray-400 mr-3 h-5 w-5" />
        Calendar
      </a>
    </nav>
  </div>
</aside>
```

### Collapsible Sidebar
```jsx
<aside className="relative bg-white border-r border-gray-200 transition-all duration-300" 
       style={{ width: isCollapsed ? '64px' : '256px' }}>
  <nav className="mt-5 px-2">
    <a href="#" className="group flex items-center px-2 py-2 text-sm font-medium rounded-md hover:bg-gray-50">
      <HomeIcon className="h-5 w-5 flex-shrink-0" />
      {!isCollapsed && <span className="ml-3">Dashboard</span>}
    </a>
  </nav>
  
  <button
    onClick={() => setIsCollapsed(!isCollapsed)}
    className="absolute -right-3 top-16 bg-white border border-gray-200 rounded-full p-1 hover:bg-gray-50"
  >
    <ChevronIcon className={`h-4 w-4 transform ${isCollapsed ? 'rotate-180' : ''}`} />
  </button>
</aside>
```

## Breadcrumbs

### Basic Breadcrumbs
```jsx
<nav aria-label="Breadcrumb">
  <ol className="flex items-center space-x-2 text-sm">
    <li>
      <a href="#" className="text-gray-500 hover:text-gray-700">Home</a>
    </li>
    <li>
      <span className="mx-2 text-gray-400">/</span>
      <a href="#" className="text-gray-500 hover:text-gray-700">Projects</a>
    </li>
    <li>
      <span className="mx-2 text-gray-400">/</span>
      <span className="text-gray-900 font-medium">Website Redesign</span>
    </li>
  </ol>
</nav>
```

### Breadcrumbs with Icons
```jsx
<nav className="flex" aria-label="Breadcrumb">
  <ol className="flex items-center space-x-4">
    <li>
      <a href="#" className="text-gray-400 hover:text-gray-500">
        <HomeIcon className="h-5 w-5" />
        <span className="sr-only">Home</span>
      </a>
    </li>
    <li>
      <div className="flex items-center">
        <ChevronRightIcon className="h-5 w-5 text-gray-400" />
        <a href="#" className="ml-4 text-sm font-medium text-gray-500 hover:text-gray-700">
          Projects
        </a>
      </div>
    </li>
    <li>
      <div className="flex items-center">
        <ChevronRightIcon className="h-5 w-5 text-gray-400" />
        <span className="ml-4 text-sm font-medium text-gray-700">
          Website Redesign
        </span>
      </div>
    </li>
  </ol>
</nav>
```

## Tabs

### Basic Tabs
```jsx
<div>
  <nav className="flex space-x-8 border-b border-gray-200">
    <button className="border-primary-500 text-primary-600 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm">
      Overview
    </button>
    <button className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm">
      Activity
    </button>
    <button className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm">
      Settings
    </button>
  </nav>
</div>
```

### Pills/Segmented Tabs
```jsx
<nav className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
  <button className="bg-white text-gray-700 px-3 py-2 font-medium text-sm rounded-md">
    Daily
  </button>
  <button className="text-gray-500 hover:text-gray-700 px-3 py-2 font-medium text-sm rounded-md">
    Weekly
  </button>
  <button className="text-gray-500 hover:text-gray-700 px-3 py-2 font-medium text-sm rounded-md">
    Monthly
  </button>
</nav>
```

## Pagination

### Basic Pagination
```jsx
<nav className="flex items-center justify-between">
  <div className="flex-1 flex justify-between sm:hidden">
    <Button variant="secondary" size="sm">Previous</Button>
    <Button variant="secondary" size="sm">Next</Button>
  </div>
  
  <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
    <div>
      <p className="text-sm text-gray-700">
        Showing <span className="font-medium">1</span> to <span className="font-medium">10</span> of{' '}
        <span className="font-medium">97</span> results
      </p>
    </div>
    <div>
      <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
        <button className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
          <ChevronLeftIcon className="h-5 w-5" />
        </button>
        <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
          1
        </button>
        <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-primary-50 text-sm font-medium text-primary-600">
          2
        </button>
        <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50">
          3
        </button>
        <button className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </nav>
    </div>
  </div>
</nav>
```

## Progress Indicators

### Step Progress
```jsx
<nav aria-label="Progress">
  <ol className="flex items-center">
    <li className="relative pr-8">
      <div className="absolute inset-0 flex items-center">
        <div className="h-0.5 w-full bg-primary-600"></div>
      </div>
      <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-primary-600">
        <CheckIcon className="h-5 w-5 text-white" />
      </div>
      <span className="absolute -bottom-6 text-xs">Step 1</span>
    </li>
    
    <li className="relative pr-8">
      <div className="absolute inset-0 flex items-center">
        <div className="h-0.5 w-full bg-gray-200"></div>
      </div>
      <div className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary-600 bg-white">
        <span className="h-2.5 w-2.5 rounded-full bg-primary-600"></span>
      </div>
      <span className="absolute -bottom-6 text-xs">Step 2</span>
    </li>
    
    <li className="relative">
      <div className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-300 bg-white">
        <span className="h-2.5 w-2.5 rounded-full bg-transparent"></span>
      </div>
      <span className="absolute -bottom-6 text-xs">Step 3</span>
    </li>
  </ol>
</nav>
```

## Dropdown Menus

### User Menu
```jsx
<div className="relative">
  <button className="flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
    <img className="h-8 w-8 rounded-full" src="/avatar.jpg" alt="User" />
  </button>
  
  {/* Dropdown */}
  <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5">
    <div className="py-1">
      <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
        Your Profile
      </a>
      <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
        Settings
      </a>
      <hr className="my-1" />
      <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
        Sign out
      </a>
    </div>
  </div>
</div>
```

## Accessibility Guidelines

### Keyboard Navigation
- All navigation items must be keyboard accessible
- Use proper focus management for dropdowns
- Support arrow keys for menu navigation

### Screen Readers
- Use semantic HTML (`<nav>`, `<ul>`, `<li>`)
- Add `aria-current="page"` for current page
- Use `aria-expanded` for collapsible menus
- Provide screen reader only labels when needed

### Mobile Considerations
- Ensure touch targets are at least 44x44px
- Test navigation on actual mobile devices
- Consider thumb reach for mobile navigation

## Best Practices

### Do's
- Keep navigation consistent across pages
- Highlight the current page/section
- Use clear, concise labels
- Group related navigation items
- Provide search for complex sites

### Don'ts
- Don't have too many top-level items
- Don't use ambiguous labels
- Don't hide important navigation
- Don't change navigation patterns between pages
- Don't rely only on icons without labels