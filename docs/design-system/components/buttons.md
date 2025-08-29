# Buttons

Buttons trigger actions throughout the application. They should be clear, consistent, and communicate their purpose effectively.

## Button Variants

### Primary Button
Used for primary actions like save, submit, or continue.

```jsx
<Button variant="primary">
  Primary Action
</Button>

// Tailwind implementation
<button className="px-4 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
  Primary Action
</button>
```

### Secondary Button
Used for secondary actions that are important but not primary.

```jsx
<Button variant="secondary">
  Secondary Action
</Button>

// Tailwind implementation
<button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2">
  Secondary Action
</button>
```

### Ghost Button
Used for tertiary actions or when you need a subtle button.

```jsx
<Button variant="ghost">
  Ghost Action
</Button>

// Tailwind implementation
<button className="px-4 py-2 text-gray-700 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2">
  Ghost Action
</button>
```

### Danger Button
Used for destructive actions like delete or remove.

```jsx
<Button variant="danger">
  Delete
</Button>

// Tailwind implementation
<button className="px-4 py-2 bg-danger-500 text-white rounded-md hover:bg-danger-600 focus:outline-none focus:ring-2 focus:ring-danger-500 focus:ring-offset-2">
  Delete
</button>
```

## Button Sizes

### Small
```jsx
<Button size="sm">Small Button</Button>

// Tailwind
<button className="px-3 py-1.5 text-sm">Small Button</button>
```

### Medium (Default)
```jsx
<Button size="md">Medium Button</Button>

// Tailwind
<button className="px-4 py-2 text-base">Medium Button</button>
```

### Large
```jsx
<Button size="lg">Large Button</Button>

// Tailwind
<button className="px-6 py-3 text-lg">Large Button</button>
```

## Button States

### Loading State
```jsx
<Button loading>
  <Spinner className="mr-2" />
  Loading...
</Button>

// Tailwind implementation
<button disabled className="px-4 py-2 bg-primary-500 text-white rounded-md opacity-75 cursor-not-allowed">
  <svg className="animate-spin h-4 w-4 mr-2 inline" viewBox="0 0 24 24">
    {/* Spinner SVG */}
  </svg>
  Loading...
</button>
```

### Disabled State
```jsx
<Button disabled>
  Disabled
</Button>

// Tailwind implementation
<button disabled className="px-4 py-2 bg-gray-300 text-gray-500 rounded-md cursor-not-allowed">
  Disabled
</button>
```

## Button Groups

### Basic Button Group
```jsx
<div className="flex gap-2">
  <Button variant="secondary">Cancel</Button>
  <Button variant="primary">Save</Button>
</div>
```

### Segmented Control
```jsx
<div className="inline-flex rounded-md shadow-sm" role="group">
  <button className="px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-l-lg hover:bg-gray-100">
    Left
  </button>
  <button className="px-4 py-2 text-sm font-medium text-gray-900 bg-white border-t border-b border-gray-200 hover:bg-gray-100">
    Center
  </button>
  <button className="px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-200 rounded-r-lg hover:bg-gray-100">
    Right
  </button>
</div>
```

## Icon Buttons

### With Icon and Text
```jsx
<Button>
  <Icon className="mr-2 h-4 w-4" />
  Button with Icon
</Button>

// Tailwind
<button className="flex items-center px-4 py-2 bg-primary-500 text-white rounded-md">
  <svg className="mr-2 h-4 w-4">...</svg>
  Button with Icon
</button>
```

### Icon Only
```jsx
<Button variant="ghost" size="icon">
  <Icon className="h-4 w-4" />
</Button>

// Tailwind
<button className="p-2 text-gray-700 rounded-md hover:bg-gray-100">
  <svg className="h-4 w-4">...</svg>
</button>
```

## Full Width Button
```jsx
<Button className="w-full">
  Full Width Button
</Button>

// Tailwind
<button className="w-full px-4 py-2 bg-primary-500 text-white rounded-md">
  Full Width Button
</button>
```

## Best Practices

### Do's
- Use clear, action-oriented labels (e.g., "Save Changes" not just "Save")
- Place primary actions on the right, secondary on the left
- Use loading states for async actions
- Ensure buttons have adequate touch targets (min 44px)
- Use consistent button styles throughout the app

### Don'ts
- Don't use too many primary buttons on one screen
- Don't make buttons too small on mobile
- Don't use vague labels like "Click Here"
- Don't disable buttons without clear indication why
- Don't use buttons for navigation (use links instead)

## Accessibility

### Keyboard Navigation
- All buttons should be keyboard accessible
- Use `tabindex="0"` for custom button elements
- Provide focus states with visible outlines

### Screen Readers
```jsx
// Descriptive button with context
<button aria-label="Delete user John Doe">
  Delete
</button>

// Button with loading state
<button aria-busy="true" aria-label="Saving changes">
  <Spinner /> Saving...
</button>

// Disabled button with reason
<button disabled aria-describedby="save-disabled-reason">
  Save
</button>
<span id="save-disabled-reason" className="sr-only">
  Save is disabled because no changes were made
</span>
```

### Focus Management
```jsx
// Custom focus styles
<button className="focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2">
  Accessible Button
</button>
```

## Component Implementation

Here's a complete Button component example:

```jsx
import { cn } from '@shared/utils'

const Button = ({ 
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50'
  
  const variants = {
    primary: 'bg-primary-500 text-white hover:bg-primary-600 focus-visible:ring-primary-500',
    secondary: 'bg-gray-200 text-gray-700 hover:bg-gray-300 focus-visible:ring-gray-500',
    ghost: 'text-gray-700 hover:bg-gray-100 focus-visible:ring-gray-500',
    danger: 'bg-danger-500 text-white hover:bg-danger-600 focus-visible:ring-danger-500'
  }
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg',
    icon: 'h-9 w-9'
  }
  
  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}