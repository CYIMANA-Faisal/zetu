# Spacing

A consistent spacing system creates visual rhythm and helps establish relationships between elements. Our spacing system is based on an 8px grid.

## Base Unit

Our spacing system uses 8px as the base unit, with a scale that covers common use cases:

```css
--spacing-0: 0;       /* 0px */
--spacing-1: 0.25rem; /* 4px */
--spacing-2: 0.5rem;  /* 8px - Base unit */
--spacing-3: 0.75rem; /* 12px */
--spacing-4: 1rem;    /* 16px */
--spacing-5: 1.25rem; /* 20px */
--spacing-6: 1.5rem;  /* 24px */
--spacing-8: 2rem;    /* 32px */
--spacing-10: 2.5rem; /* 40px */
--spacing-12: 3rem;   /* 48px */
--spacing-16: 4rem;   /* 64px */
--spacing-20: 5rem;   /* 80px */
--spacing-24: 6rem;   /* 96px */
--spacing-32: 8rem;   /* 128px */
```

## Spacing Scale Usage

### Micro Spacing (4px - 16px)
Used for spacing between related elements within a component.

```jsx
// Icon and text
<button className="flex items-center gap-2">
  <Icon /> <span>Button Text</span>
</button>

// Form elements
<div className="space-y-1">
  <label>Label</label>
  <input />
  <p className="text-sm">Helper text</p>
</div>
```

### Small Spacing (20px - 32px)
Used for spacing between components or sections within a container.

```jsx
// Card sections
<Card>
  <CardHeader className="pb-4">...</CardHeader>
  <CardContent className="space-y-4">...</CardContent>
</Card>

// Form groups
<form className="space-y-6">
  <div>...</div>
  <div>...</div>
</form>
```

### Medium Spacing (40px - 64px)
Used for major section breaks and layout spacing.

```jsx
// Page sections
<main className="space-y-12">
  <section>...</section>
  <section>...</section>
</main>

// Grid gaps
<div className="grid grid-cols-3 gap-8">
  ...
</div>
```

### Large Spacing (80px+)
Used for major layout divisions and hero sections.

```jsx
// Hero padding
<section className="py-20">
  ...
</section>

// Major sections
<div className="mt-24">
  ...
</div>
```

## Padding Patterns

### Component Padding

```jsx
// Small components (badges, chips)
<Badge className="px-2 py-1">...</Badge>

// Medium components (buttons)
<Button className="px-4 py-2">...</Button>

// Large components (cards)
<Card className="p-6">...</Card>

// Extra large (modals, page sections)
<Modal className="p-8">...</Modal>
```

### Container Padding

```jsx
// Mobile responsive padding
<div className="px-4 md:px-6 lg:px-8">
  ...
</div>

// Full-width sections with contained content
<section className="py-12 md:py-16 lg:py-20">
  <div className="container mx-auto px-4">
    ...
  </div>
</section>
```

## Margin Patterns

### Stack Spacing
Vertical spacing between stacked elements.

```jsx
// Heading and content
<h2 className="mb-4">Section Title</h2>
<p className="mb-6">Paragraph text...</p>

// Using space utilities
<div className="space-y-4">
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</div>
```

### Inline Spacing
Horizontal spacing between inline elements.

```jsx
// Button group
<div className="flex gap-3">
  <Button>Primary</Button>
  <Button variant="secondary">Secondary</Button>
</div>

// Inline elements
<div className="flex items-center space-x-2">
  <Icon />
  <span>Text</span>
</div>
```

## Common Spacing Patterns

### Form Layout
```jsx
<form className="max-w-md">
  <div className="mb-6">
    <label className="block mb-2 text-sm font-medium">
      Email
    </label>
    <input className="w-full px-3 py-2" />
  </div>
  
  <div className="mb-6">
    <label className="block mb-2 text-sm font-medium">
      Password
    </label>
    <input className="w-full px-3 py-2" />
  </div>
  
  <Button className="w-full">Submit</Button>
</form>
```

### Card Grid
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <Card className="p-6">...</Card>
  <Card className="p-6">...</Card>
  <Card className="p-6">...</Card>
</div>
```

### List Items
```jsx
<ul className="divide-y divide-gray-200">
  <li className="py-4">Item 1</li>
  <li className="py-4">Item 2</li>
  <li className="py-4">Item 3</li>
</ul>
```

### Section Layout
```jsx
<div className="min-h-screen">
  <header className="h-16 px-6">...</header>
  
  <main className="py-8">
    <div className="container mx-auto px-4 space-y-12">
      <section>...</section>
      <section>...</section>
    </div>
  </main>
  
  <footer className="mt-auto py-8">...</footer>
</div>
```

## Responsive Spacing

Use responsive utilities to adjust spacing at different breakpoints:

```jsx
// Responsive padding
<div className="p-4 md:p-6 lg:p-8">...</div>

// Responsive margins
<h1 className="mb-4 md:mb-6 lg:mb-8">...</h1>

// Responsive gaps
<div className="grid gap-4 md:gap-6 lg:gap-8">...</div>
```

## Best Practices

### Consistency
- Use the spacing scale consistently throughout the application
- Don't use arbitrary values unless absolutely necessary
- Maintain consistent spacing relationships

### Hierarchy
- Use larger spacing to separate major sections
- Use smaller spacing for related elements
- Create visual groupings through spacing

### Breathing Room
- Ensure interactive elements have adequate touch targets (min 44px)
- Don't crowd elements - when in doubt, add more space
- Use whitespace to improve readability and focus

### Alignment
- Align elements to the spacing grid
- Maintain consistent alignment across similar components
- Use spacing to create visual alignment even when elements have different sizes

## Debug Mode

During development, you can visualize the spacing grid:

```jsx
// Add this class to visualize element boundaries
<div className="debug-spacing">
  ...
</div>

// CSS for debug mode
.debug-spacing * {
  outline: 1px solid rgba(255, 0, 0, 0.2);
}
```