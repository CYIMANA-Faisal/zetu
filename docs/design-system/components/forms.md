# Forms

Forms are essential for collecting user input. They should be clear, accessible, and provide helpful feedback.

## Form Layout

### Basic Form Structure
```jsx
<form className="max-w-lg mx-auto space-y-6">
  <div>
    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
      Email
    </label>
    <input
      type="email"
      id="email"
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
    />
  </div>
  
  <div>
    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
      Password
    </label>
    <input
      type="password"
      id="password"
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
    />
  </div>
  
  <Button type="submit" className="w-full">
    Submit
  </Button>
</form>
```

## Input Fields

### Text Input
```jsx
<div>
  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
    Name
  </label>
  <input
    type="text"
    id="name"
    placeholder="Enter your name"
    className="w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
  />
</div>
```

### Input with Helper Text
```jsx
<div>
  <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
    Username
  </label>
  <input
    type="text"
    id="username"
    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
  />
  <p className="mt-1 text-sm text-gray-500">
    Must be 3-20 characters long
  </p>
</div>
```

### Input with Error State
```jsx
<div>
  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
    Email
  </label>
  <input
    type="email"
    id="email"
    aria-invalid="true"
    aria-describedby="email-error"
    className="w-full px-3 py-2 border border-danger-500 rounded-md focus:outline-none focus:ring-2 focus:ring-danger-500 focus:border-danger-500"
  />
  <p id="email-error" className="mt-1 text-sm text-danger-600">
    Please enter a valid email address
  </p>
</div>
```

### Input with Icon
```jsx
<div>
  <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
    Search
  </label>
  <div className="relative">
    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
      <SearchIcon className="h-5 w-5 text-gray-400" />
    </div>
    <input
      type="search"
      id="search"
      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
    />
  </div>
</div>
```

## Textarea
```jsx
<div>
  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
    Message
  </label>
  <textarea
    id="message"
    rows={4}
    className="w-full px-3 py-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
    placeholder="Enter your message..."
  />
  <p className="mt-1 text-sm text-gray-500">
    Maximum 500 characters
  </p>
</div>
```

## Select
```jsx
<div>
  <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">
    Country
  </label>
  <select
    id="country"
    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
  >
    <option value="">Select a country</option>
    <option value="us">United States</option>
    <option value="ca">Canada</option>
    <option value="uk">United Kingdom</option>
  </select>
</div>
```

## Checkboxes

### Single Checkbox
```jsx
<div className="flex items-center">
  <input
    id="terms"
    type="checkbox"
    className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
  />
  <label htmlFor="terms" className="ml-2 text-sm text-gray-700">
    I agree to the terms and conditions
  </label>
</div>
```

### Checkbox Group
```jsx
<fieldset>
  <legend className="text-sm font-medium text-gray-700 mb-3">
    Select your interests
  </legend>
  <div className="space-y-2">
    <div className="flex items-center">
      <input
        id="design"
        type="checkbox"
        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
      />
      <label htmlFor="design" className="ml-2 text-sm text-gray-700">
        Design
      </label>
    </div>
    <div className="flex items-center">
      <input
        id="development"
        type="checkbox"
        className="h-4 w-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
      />
      <label htmlFor="development" className="ml-2 text-sm text-gray-700">
        Development
      </label>
    </div>
  </div>
</fieldset>
```

## Radio Buttons
```jsx
<fieldset>
  <legend className="text-sm font-medium text-gray-700 mb-3">
    Select plan
  </legend>
  <div className="space-y-2">
    <div className="flex items-center">
      <input
        id="basic"
        name="plan"
        type="radio"
        className="h-4 w-4 text-primary-600 border-gray-300 focus:ring-primary-500"
      />
      <label htmlFor="basic" className="ml-2 text-sm text-gray-700">
        Basic ($9/month)
      </label>
    </div>
    <div className="flex items-center">
      <input
        id="pro"
        name="plan"
        type="radio"
        className="h-4 w-4 text-primary-600 border-gray-300 focus:ring-primary-500"
      />
      <label htmlFor="pro" className="ml-2 text-sm text-gray-700">
        Pro ($29/month)
      </label>
    </div>
  </div>
</fieldset>
```

## Toggle Switch
```jsx
<div className="flex items-center justify-between">
  <label htmlFor="notifications" className="text-sm font-medium text-gray-700">
    Enable notifications
  </label>
  <button
    type="button"
    role="switch"
    aria-checked="false"
    className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
  >
    <span className="translate-x-1 inline-block h-4 w-4 transform rounded-full bg-white transition-transform" />
  </button>
</div>
```

## Form Validation

### Client-side Validation
```jsx
<form onSubmit={handleSubmit} className="space-y-4">
  <div>
    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
      Email *
    </label>
    <input
      type="email"
      id="email"
      required
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 invalid:border-danger-500"
    />
  </div>
  
  <div>
    <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
      Password *
    </label>
    <input
      type="password"
      id="password"
      required
      minLength={8}
      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 invalid:border-danger-500"
    />
  </div>
</form>
```

### Error Summary
```jsx
<div className="bg-danger-50 border border-danger-200 rounded-md p-4 mb-6">
  <h3 className="text-sm font-medium text-danger-800 mb-2">
    Please fix the following errors:
  </h3>
  <ul className="list-disc list-inside text-sm text-danger-700 space-y-1">
    <li>Email is required</li>
    <li>Password must be at least 8 characters</li>
  </ul>
</div>
```

## Form Layouts

### Horizontal Form
```jsx
<form className="space-y-4">
  <div className="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start">
    <label htmlFor="name" className="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">
      Name
    </label>
    <div className="mt-1 sm:mt-0 sm:col-span-2">
      <input
        type="text"
        id="name"
        className="w-full px-3 py-2 border border-gray-300 rounded-md"
      />
    </div>
  </div>
</form>
```

### Two-Column Form
```jsx
<form className="space-y-6">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        First Name
      </label>
      <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Last Name
      </label>
      <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md" />
    </div>
  </div>
</form>
```

## Accessibility Guidelines

### Labels
- Always use labels for form inputs
- Use `htmlFor` to associate labels with inputs
- Mark required fields with * and aria-required

### Error Handling
- Use `aria-invalid` for fields with errors
- Connect error messages with `aria-describedby`
- Announce errors to screen readers

### Keyboard Navigation
- Ensure all form elements are keyboard accessible
- Use logical tab order
- Provide visible focus indicators

## Best Practices

### Do's
- Group related fields together
- Use clear, concise labels
- Provide helpful placeholder text
- Show validation feedback immediately
- Save user progress for long forms

### Don'ts
- Don't use placeholder text as labels
- Don't make all fields required
- Don't hide important helper text
- Don't validate while user is typing
- Don't reset form on errors