# Layout

Our layout system provides flexible, responsive structures for organizing content across different screen sizes.

## Grid System

### Container
The container centers content and provides responsive padding.

```jsx
// Fixed container
<div className="container mx-auto px-4">
  Content is centered with responsive padding
</div>

// Fluid container
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  Maximum width with responsive padding
</div>
```

### Grid Layouts

```jsx
// Basic grid
<div className="grid grid-cols-12 gap-6">
  <div className="col-span-8">Main content</div>
  <div className="col-span-4">Sidebar</div>
</div>

// Responsive grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div>Card 1</div>
  <div>Card 2</div>
  <div>Card 3</div>
</div>

// Auto-fit grid
<div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6">
  <div>Auto-sized card</div>
  <div>Auto-sized card</div>
  <div>Auto-sized card</div>
</div>
```

## Breakpoints

Our responsive system uses these breakpoints:

```css
/* Small (sm) - 640px */
@media (min-width: 640px) { }

/* Medium (md) - 768px */
@media (min-width: 768px) { }

/* Large (lg) - 1024px */
@media (min-width: 1024px) { }

/* Extra Large (xl) - 1280px */
@media (min-width: 1280px) { }

/* 2X Large (2xl) - 1536px */
@media (min-width: 1536px) { }
```

## Common Layout Patterns

### App Shell
```jsx
<div className="min-h-screen flex flex-col">
  {/* Header */}
  <header className="flex-shrink-0 h-16 bg-white border-b">
    <div className="container mx-auto px-4 h-full flex items-center">
      {/* Header content */}
    </div>
  </header>

  {/* Main content */}
  <main className="flex-1 flex">
    {/* Sidebar - hidden on mobile */}
    <aside className="hidden md:block w-64 bg-gray-50 border-r">
      {/* Sidebar content */}
    </aside>

    {/* Content area */}
    <div className="flex-1 overflow-auto">
      <div className="container mx-auto px-4 py-8">
        {/* Page content */}
      </div>
    </div>
  </main>

  {/* Footer */}
  <footer className="flex-shrink-0 bg-gray-100">
    <div className="container mx-auto px-4 py-6">
      {/* Footer content */}
    </div>
  </footer>
</div>
```

### Dashboard Layout
```jsx
<div className="min-h-screen bg-gray-50">
  {/* Top navigation */}
  <nav className="bg-white shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="h-16 flex items-center justify-between">
        {/* Nav content */}
      </div>
    </div>
  </nav>

  {/* Dashboard content */}
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
    {/* Stats cards */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <Card>Stat 1</Card>
      <Card>Stat 2</Card>
      <Card>Stat 3</Card>
    </div>

    {/* Main content grid */}
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2">
        <Card>Main content</Card>
      </div>
      <div>
        <Card>Side content</Card>
      </div>
    </div>
  </div>
</div>
```

### Two-Column Layout
```jsx
<div className="min-h-screen">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main content */}
      <div className="lg:col-span-2">
        <article className="prose max-w-none">
          {/* Article content */}
        </article>
      </div>

      {/* Sidebar */}
      <aside className="space-y-6">
        <Card>Related content</Card>
        <Card>Additional info</Card>
      </aside>
    </div>
  </div>
</div>
```

### Centered Content
```jsx
<div className="min-h-screen flex items-center justify-center px-4">
  <div className="max-w-md w-full">
    <Card className="p-8">
      {/* Form or content */}
    </Card>
  </div>
</div>
```

## Flexbox Patterns

### Navigation Bar
```jsx
<nav className="flex items-center justify-between h-16 px-6">
  <div className="flex items-center gap-8">
    <Logo />
    <div className="hidden md:flex items-center gap-6">
      <a href="#">Home</a>
      <a href="#">About</a>
      <a href="#">Contact</a>
    </div>
  </div>
  <div className="flex items-center gap-4">
    <Button variant="ghost">Sign In</Button>
    <Button>Sign Up</Button>
  </div>
</nav>
```

### Card with Actions
```jsx
<Card className="p-6">
  <div className="flex items-start justify-between mb-4">
    <div>
      <h3 className="text-lg font-semibold">Card Title</h3>
      <p className="text-gray-600">Card description</p>
    </div>
    <Button size="sm">Action</Button>
  </div>
  <div>
    {/* Card content */}
  </div>
</Card>
```

## Responsive Utilities

### Show/Hide by Breakpoint
```jsx
// Hidden on mobile, shown on desktop
<div className="hidden md:block">
  Desktop only content
</div>

// Shown on mobile, hidden on desktop
<div className="block md:hidden">
  Mobile only content
</div>
```

### Responsive Columns
```jsx
// Stack on mobile, side-by-side on desktop
<div className="flex flex-col md:flex-row gap-6">
  <div className="flex-1">Column 1</div>
  <div className="flex-1">Column 2</div>
</div>
```

### Responsive Text Alignment
```jsx
<div className="text-center md:text-left">
  Centered on mobile, left-aligned on desktop
</div>
```

## Z-Index Scale

Manage stacking order consistently:

```css
--z-negative: -1;
--z-0: 0;
--z-10: 10;    /* Dropdowns */
--z-20: 20;    /* Sticky elements */
--z-30: 30;    /* Fixed headers */
--z-40: 40;    /* Overlays */
--z-50: 50;    /* Modals */
```

Usage:
```jsx
<div className="relative z-0">Base content</div>
<div className="absolute z-10">Dropdown</div>
<div className="fixed z-30">Header</div>
<div className="fixed z-50">Modal</div>
```

## Aspect Ratios

Maintain consistent aspect ratios for media:

```jsx
// 16:9 video container
<div className="aspect-w-16 aspect-h-9">
  <iframe src="..."></iframe>
</div>

// Square image
<div className="aspect-w-1 aspect-h-1">
  <img src="..." className="object-cover" />
</div>

// Using Tailwind's built-in aspect ratios
<div className="aspect-video">
  <video>...</video>
</div>

<div className="aspect-square">
  <img src="..." />
</div>
```

## Best Practices

### Mobile-First
- Design for mobile screens first
- Progressively enhance for larger screens
- Test on real devices, not just browser DevTools

### Consistency
- Use consistent spacing and alignment
- Maintain visual rhythm with the grid
- Keep similar components aligned across pages

### Performance
- Avoid deeply nested flexbox/grid layouts
- Use CSS Grid for 2D layouts, Flexbox for 1D
- Minimize layout shifts during loading

### Accessibility
- Ensure layouts work with keyboard navigation
- Test with screen readers
- Maintain logical document order regardless of visual layout