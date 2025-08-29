# Data Display

Components for displaying data in organized, scannable formats.

## Tables

### Basic Table
```jsx
<div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
  <table className="min-w-full divide-y divide-gray-300">
    <thead className="bg-gray-50">
      <tr>
        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
          Name
        </th>
        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
          Title
        </th>
        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
          Email
        </th>
        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
          Role
        </th>
        <th className="relative px-6 py-3">
          <span className="sr-only">Edit</span>
        </th>
      </tr>
    </thead>
    <tbody className="bg-white divide-y divide-gray-200">
      <tr>
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
          Jane Cooper
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
          Regional Paradigm Technician
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
          jane.cooper@example.com
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
          Admin
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
          <a href="#" className="text-primary-600 hover:text-primary-900">Edit</a>
        </td>
      </tr>
      {/* More rows... */}
    </tbody>
  </table>
</div>
```

### Table with Selection
```jsx
<table className="min-w-full divide-y divide-gray-300">
  <thead className="bg-gray-50">
    <tr>
      <th className="relative px-6 py-3">
        <input
          type="checkbox"
          className="absolute left-4 top-1/2 -mt-2 h-4 w-4 text-primary-600 rounded border-gray-300"
        />
      </th>
      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
        Name
      </th>
      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
        Status
      </th>
    </tr>
  </thead>
  <tbody className="bg-white divide-y divide-gray-200">
    <tr className="hover:bg-gray-50">
      <td className="relative px-6 py-4">
        <input
          type="checkbox"
          className="absolute left-4 top-1/2 -mt-2 h-4 w-4 text-primary-600 rounded border-gray-300"
        />
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
        Project Alpha
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-success-100 text-success-800">
          Active
        </span>
      </td>
    </tr>
  </tbody>
</table>
```

### Responsive Table
```jsx
<div className="overflow-x-auto">
  <table className="min-w-full divide-y divide-gray-300">
    {/* Table content */}
  </table>
</div>

{/* Alternative: Stacked on mobile */}
<div className="sm:hidden">
  <div className="space-y-4">
    <div className="bg-white shadow rounded-lg p-4">
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm font-medium text-gray-900">Jane Cooper</div>
        <Badge variant="success">Active</Badge>
      </div>
      <div className="text-sm text-gray-500">jane.cooper@example.com</div>
      <div className="text-sm text-gray-500">Regional Paradigm Technician</div>
    </div>
  </div>
</div>
```

## Lists

### Simple List
```jsx
<ul className="divide-y divide-gray-200">
  <li className="py-4">
    <div className="flex space-x-3">
      <img className="h-6 w-6 rounded-full" src="/avatar.jpg" alt="" />
      <div className="flex-1 space-y-1">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-medium">Jane Cooper</h3>
          <p className="text-sm text-gray-500">1h ago</p>
        </div>
        <p className="text-sm text-gray-500">
          Commented on your post about design systems.
        </p>
      </div>
    </div>
  </li>
  {/* More items... */}
</ul>
```

### List with Actions
```jsx
<ul className="divide-y divide-gray-200">
  <li className="py-4 flex items-center justify-between">
    <div className="flex items-center">
      <input
        type="checkbox"
        className="h-4 w-4 text-primary-600 rounded border-gray-300"
      />
      <label className="ml-3 block text-sm font-medium text-gray-700">
        Complete project documentation
      </label>
    </div>
    <div className="flex items-center space-x-2">
      <button className="text-gray-400 hover:text-gray-500">
        <PencilIcon className="h-4 w-4" />
      </button>
      <button className="text-gray-400 hover:text-gray-500">
        <TrashIcon className="h-4 w-4" />
      </button>
    </div>
  </li>
</ul>
```

## Cards

### Basic Card
```jsx
<div className="bg-white overflow-hidden shadow rounded-lg">
  <div className="px-4 py-5 sm:p-6">
    <h3 className="text-lg leading-6 font-medium text-gray-900">
      Card Title
    </h3>
    <div className="mt-2 text-sm text-gray-500">
      <p>Card content goes here. This is a basic card component.</p>
    </div>
  </div>
</div>
```

### Card with Header
```jsx
<div className="bg-white overflow-hidden shadow rounded-lg divide-y divide-gray-200">
  <div className="px-4 py-5 sm:px-6">
    <h3 className="text-lg leading-6 font-medium text-gray-900">
      Application Information
    </h3>
    <p className="mt-1 text-sm text-gray-500">
      Personal details and application status.
    </p>
  </div>
  <div className="px-4 py-5 sm:p-6">
    {/* Card content */}
  </div>
</div>
```

### Stat Cards
```jsx
<div className="bg-white overflow-hidden shadow rounded-lg">
  <div className="px-4 py-5 sm:p-6">
    <dt className="text-sm font-medium text-gray-500 truncate">
      Total Revenue
    </dt>
    <dd className="mt-1 text-3xl font-semibold text-gray-900">
      $71,897
    </dd>
    <div className="mt-2 flex items-center text-sm">
      <ArrowUpIcon className="h-4 w-4 text-success-500" />
      <span className="text-success-600 font-medium ml-1">12%</span>
      <span className="text-gray-500 ml-2">from last month</span>
    </div>
  </div>
</div>
```

## Description Lists

### Basic Description List
```jsx
<dl className="divide-y divide-gray-200">
  <div className="px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
    <dt className="text-sm font-medium text-gray-500">
      Full name
    </dt>
    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
      Margot Foster
    </dd>
  </div>
  <div className="px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
    <dt className="text-sm font-medium text-gray-500">
      Email address
    </dt>
    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
      margotfoster@example.com
    </dd>
  </div>
  <div className="px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
    <dt className="text-sm font-medium text-gray-500">
      About
    </dt>
    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
      Fugiat ipsum ipsum deserunt culpa aute sint do nostrud anim incididunt cillum culpa consequat.
    </dd>
  </div>
</dl>
```

## Timeline

### Activity Timeline
```jsx
<div className="flow-root">
  <ul className="-mb-8">
    <li>
      <div className="relative pb-8">
        <span className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"></span>
        <div className="relative flex space-x-3">
          <div>
            <span className="h-8 w-8 rounded-full bg-gray-400 flex items-center justify-center ring-8 ring-white">
              <UserIcon className="h-5 w-5 text-white" />
            </span>
          </div>
          <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
            <div>
              <p className="text-sm text-gray-500">
                Applied to <a href="#" className="font-medium text-gray-900">Front End Developer</a>
              </p>
            </div>
            <div className="text-right text-sm whitespace-nowrap text-gray-500">
              Sep 20
            </div>
          </div>
        </div>
      </div>
    </li>
    {/* More items... */}
  </ul>
</div>
```

## Badges

### Status Badges
```jsx
// Success
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-success-100 text-success-800">
  Active
</span>

// Warning
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-warning-100 text-warning-800">
  Pending
</span>

// Danger
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-danger-100 text-danger-800">
  Declined
</span>

// With dot
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-success-100 text-success-800">
  <svg className="-ml-0.5 mr-1.5 h-2 w-2 text-success-400" fill="currentColor" viewBox="0 0 8 8">
    <circle cx="4" cy="4" r="3" />
  </svg>
  Active
</span>
```

### Badge with Remove
```jsx
<span className="inline-flex items-center py-0.5 pl-2 pr-0.5 rounded-full text-xs font-medium bg-primary-100 text-primary-700">
  Badge
  <button className="flex-shrink-0 ml-0.5 h-4 w-4 rounded-full inline-flex items-center justify-center text-primary-400 hover:bg-primary-200 hover:text-primary-500 focus:outline-none focus:bg-primary-500 focus:text-white">
    <XIcon className="h-2 w-2" />
  </button>
</span>
```

## Progress Indicators

### Circular Progress
```jsx
<div className="relative">
  <svg className="h-20 w-20">
    <circle
      className="text-gray-300"
      strokeWidth="5"
      stroke="currentColor"
      fill="transparent"
      r="30"
      cx="40"
      cy="40"
    />
    <circle
      className="text-primary-600"
      strokeWidth="5"
      strokeDasharray={30 * 2 * Math.PI}
      strokeDashoffset={30 * 2 * Math.PI * (1 - 0.75)}
      strokeLinecap="round"
      stroke="currentColor"
      fill="transparent"
      r="30"
      cx="40"
      cy="40"
    />
  </svg>
  <span className="absolute inset-0 flex items-center justify-center text-sm font-medium">
    75%
  </span>
</div>
```

## Best Practices

### Data Organization
- Use consistent formatting for similar data
- Group related information logically
- Provide clear labels and headers
- Show empty states when no data exists

### Performance
- Paginate large data sets
- Use virtual scrolling for long lists
- Lazy load images and heavy content
- Implement search and filtering

### Mobile Optimization
- Make tables horizontally scrollable
- Consider card layouts for mobile
- Stack information vertically on small screens
- Prioritize most important data

### Accessibility
- Use semantic HTML elements
- Provide table captions and summaries
- Ensure proper heading hierarchy
- Include alt text for images