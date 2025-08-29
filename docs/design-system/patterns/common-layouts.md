# Common Layouts

Reusable layout patterns for consistent page structures across the application.

## Authentication Layouts

### Login Page
```jsx
<div className="min-h-screen flex">
  {/* Left Panel - Branding */}
  <div className="hidden lg:flex lg:w-1/2 bg-primary-600 items-center justify-center">
    <div className="max-w-md text-center">
      <Logo className="h-12 w-auto mx-auto text-white mb-8" />
      <h1 className="text-3xl font-bold text-white mb-4">
        Welcome Back
      </h1>
      <p className="text-primary-100">
        Sign in to access your dashboard and manage your projects.
      </p>
    </div>
  </div>

  {/* Right Panel - Form */}
  <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8">
    <div className="max-w-md w-full space-y-8">
      <div className="text-center lg:hidden">
        <Logo className="h-12 w-auto mx-auto" />
        <h2 className="mt-6 text-3xl font-bold text-gray-900">
          Sign in to your account
        </h2>
      </div>
      
      <form className="mt-8 space-y-6">
        <div className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
          
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md"
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <input
              id="remember-me"
              name="remember-me"
              type="checkbox"
              className="h-4 w-4 text-primary-600 border-gray-300 rounded"
            />
            <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">
              Remember me
            </label>
          </div>

          <a href="#" className="text-sm text-primary-600 hover:text-primary-500">
            Forgot password?
          </a>
        </div>

        <Button type="submit" className="w-full">
          Sign in
        </Button>

        <p className="text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <a href="#" className="font-medium text-primary-600 hover:text-primary-500">
            Sign up
          </a>
        </p>
      </form>
    </div>
  </div>
</div>
```

### Centered Auth Layout
```jsx
<div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
  <div className="sm:mx-auto sm:w-full sm:max-w-md">
    <Logo className="mx-auto h-12 w-auto" />
    <h2 className="mt-6 text-center text-3xl font-bold text-gray-900">
      Create your account
    </h2>
    <p className="mt-2 text-center text-sm text-gray-600">
      Or{' '}
      <a href="#" className="font-medium text-primary-600 hover:text-primary-500">
        sign in to existing account
      </a>
    </p>
  </div>

  <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
    <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
      <form className="space-y-6">
        {/* Form fields */}
      </form>

      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or continue with</span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3">
          <button className="w-full inline-flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
            <span className="sr-only">Sign in with Google</span>
            <GoogleIcon className="h-5 w-5" />
          </button>
          {/* More social buttons */}
        </div>
      </div>
    </div>
  </div>
</div>
```

## Dashboard Layouts

### Analytics Dashboard
```jsx
<div className="min-h-screen bg-gray-100">
  {/* Header */}
  <header className="bg-white shadow">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center py-6">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="flex items-center space-x-4">
          <Button variant="secondary" size="sm">Export</Button>
          <select className="border-gray-300 rounded-md text-sm">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>
        </div>
      </div>
    </div>
  </header>

  {/* Main content */}
  <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    {/* Stats overview */}
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
      <Card>
        <div className="p-6">
          <dt className="text-sm font-medium text-gray-500 truncate">
            Total Revenue
          </dt>
          <dd className="mt-1 text-3xl font-semibold text-gray-900">
            $45,231
          </dd>
        </div>
      </Card>
      {/* More stat cards */}
    </div>

    {/* Charts and tables */}
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <h3 className="text-lg font-medium">Revenue Overview</h3>
        </CardHeader>
        <div className="p-6">
          {/* Chart component */}
        </div>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="text-lg font-medium">Recent Transactions</h3>
        </CardHeader>
        <div className="p-6">
          {/* Table component */}
        </div>
      </Card>
    </div>
  </main>
</div>
```

### Admin Dashboard
```jsx
<div className="h-screen flex overflow-hidden bg-gray-100">
  {/* Static sidebar for desktop */}
  <div className="hidden md:flex md:flex-shrink-0">
    <div className="flex flex-col w-64">
      <Sidebar />
    </div>
  </div>

  {/* Main content */}
  <div className="flex flex-col w-0 flex-1 overflow-hidden">
    {/* Top navigation */}
    <header className="bg-white shadow-sm">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <button className="md:hidden px-4 text-gray-500">
              <MenuIcon className="h-6 w-6" />
            </button>
            <div className="flex items-center">
              <h1 className="text-xl font-semibold">Page Title</h1>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-gray-400 hover:text-gray-500">
              <BellIcon className="h-6 w-6" />
            </button>
            <UserMenu />
          </div>
        </div>
      </div>
    </header>

    {/* Page content */}
    <main className="flex-1 relative overflow-y-auto focus:outline-none">
      <div className="py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
          {/* Dashboard content */}
        </div>
      </div>
    </main>
  </div>
</div>
```

## Content Layouts

### Article/Blog Layout
```jsx
<article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
  {/* Article header */}
  <header className="mb-8">
    <div className="text-center">
      <div className="flex items-center justify-center space-x-2 text-sm text-gray-500 mb-4">
        <time dateTime="2024-01-20">January 20, 2024</time>
        <span>·</span>
        <span>5 min read</span>
      </div>
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        Building Scalable Design Systems
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Learn how to create and maintain a design system that grows with your product.
      </p>
      <div className="flex items-center justify-center">
        <img className="h-10 w-10 rounded-full" src="/author.jpg" alt="Author" />
        <div className="ml-3 text-left">
          <p className="text-sm font-medium text-gray-900">Jane Cooper</p>
          <p className="text-sm text-gray-500">Senior Designer</p>
        </div>
      </div>
    </div>
  </header>

  {/* Featured image */}
  <div className="mb-8">
    <img
      className="w-full h-96 object-cover rounded-lg"
      src="/article-hero.jpg"
      alt="Article hero"
    />
  </div>

  {/* Article content */}
  <div className="prose prose-lg max-w-none">
    {/* Article content with proper typography */}
  </div>

  {/* Article footer */}
  <footer className="mt-12 pt-8 border-t border-gray-200">
    <div className="flex flex-wrap gap-2">
      <Badge variant="secondary">Design Systems</Badge>
      <Badge variant="secondary">UI/UX</Badge>
      <Badge variant="secondary">Best Practices</Badge>
    </div>
  </footer>
</article>
```

### Documentation Layout
```jsx
<div className="min-h-screen bg-white">
  <div className="flex">
    {/* Fixed sidebar */}
    <aside className="hidden md:block w-64 bg-gray-50 min-h-screen overflow-y-auto">
      <nav className="px-4 py-8">
        <h5 className="px-3 mb-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Getting Started
        </h5>
        <ul className="space-y-1">
          <li>
            <a href="#" className="bg-primary-50 text-primary-700 group flex items-center px-3 py-2 text-sm font-medium rounded-md">
              Introduction
            </a>
          </li>
          <li>
            <a href="#" className="text-gray-700 hover:bg-gray-100 group flex items-center px-3 py-2 text-sm font-medium rounded-md">
              Installation
            </a>
          </li>
        </ul>

        <h5 className="px-3 mb-3 mt-8 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          Components
        </h5>
        <ul className="space-y-1">
          {/* Component links */}
        </ul>
      </nav>
    </aside>

    {/* Main content */}
    <main className="flex-1">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Breadcrumb />
        </nav>

        {/* Page content */}
        <div className="prose prose-lg max-w-none">
          <h1>Introduction</h1>
          {/* Documentation content */}
        </div>

        {/* Page navigation */}
        <nav className="flex items-center justify-between mt-12 pt-8 border-t border-gray-200">
          <a href="#" className="flex items-center text-gray-500 hover:text-gray-700">
            <ChevronLeftIcon className="h-5 w-5 mr-1" />
            Previous: Getting Started
          </a>
          <a href="#" className="flex items-center text-gray-500 hover:text-gray-700">
            Next: Installation
            <ChevronRightIcon className="h-5 w-5 ml-1" />
          </a>
        </nav>
      </div>
    </main>

    {/* Table of contents (right sidebar) */}
    <aside className="hidden xl:block w-64">
      <div className="sticky top-8 px-4 py-8">
        <h5 className="text-sm font-semibold text-gray-900 mb-4">On this page</h5>
        <ul className="space-y-2 text-sm">
          <li>
            <a href="#overview" className="text-gray-600 hover:text-gray-900">
              Overview
            </a>
          </li>
          <li>
            <a href="#features" className="text-gray-600 hover:text-gray-900">
              Features
            </a>
          </li>
          {/* More TOC items */}
        </ul>
      </div>
    </aside>
  </div>
</div>
```

## Settings Layouts

### Account Settings
```jsx
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
  <div className="md:grid md:grid-cols-3 md:gap-6">
    {/* Sidebar navigation */}
    <div className="md:col-span-1">
      <nav className="space-y-1">
        <a href="#" className="bg-primary-50 text-primary-700 group rounded-md px-3 py-2 flex items-center text-sm font-medium">
          <UserIcon className="text-primary-500 flex-shrink-0 -ml-1 mr-3 h-6 w-6" />
          <span className="truncate">Profile</span>
        </a>
        <a href="#" className="text-gray-900 hover:bg-gray-50 group rounded-md px-3 py-2 flex items-center text-sm font-medium">
          <KeyIcon className="text-gray-400 flex-shrink-0 -ml-1 mr-3 h-6 w-6" />
          <span className="truncate">Security</span>
        </a>
        {/* More nav items */}
      </nav>
    </div>

    {/* Form sections */}
    <div className="mt-5 md:mt-0 md:col-span-2">
      <form>
        <Card>
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
              Profile Information
            </h3>
            <div className="grid grid-cols-6 gap-6">
              {/* Form fields */}
            </div>
          </div>
          <div className="px-4 py-3 bg-gray-50 text-right sm:px-6">
            <Button type="submit">Save changes</Button>
          </div>
        </Card>
      </form>
    </div>
  </div>
</div>
```