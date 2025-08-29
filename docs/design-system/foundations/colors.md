# Colors

Our color system is designed to create a cohesive, accessible, and scalable visual language across all Zetu applications.

## Color Palette

### Primary Colors
Used for primary actions, links, and brand elements.

```css
/* Primary Blue */
--color-primary-50: #f0f9ff;
--color-primary-100: #e0f2fe;
--color-primary-200: #bae6fd;
--color-primary-300: #7dd3fc;
--color-primary-400: #38bdf8;
--color-primary-500: #0ea5e9; /* Main Primary */
--color-primary-600: #0284c7;
--color-primary-700: #0369a1;
--color-primary-800: #075985;
--color-primary-900: #0c4a6e;
```

### Neutral Colors
Used for text, backgrounds, and borders.

```css
/* Gray Scale */
--color-gray-50: #f9fafb;
--color-gray-100: #f3f4f6;
--color-gray-200: #e5e7eb;
--color-gray-300: #d1d5db;
--color-gray-400: #9ca3af;
--color-gray-500: #6b7280;
--color-gray-600: #4b5563;
--color-gray-700: #374151;
--color-gray-800: #1f2937;
--color-gray-900: #111827;
```

### Semantic Colors
Used for user feedback and status indication.

```css
/* Success (Green) */
--color-success-50: #f0fdf4;
--color-success-500: #10b981;
--color-success-600: #059669;
--color-success-700: #047857;

/* Warning (Amber) */
--color-warning-50: #fffbeb;
--color-warning-500: #f59e0b;
--color-warning-600: #d97706;
--color-warning-700: #b45309;

/* Danger (Red) */
--color-danger-50: #fef2f2;
--color-danger-500: #ef4444;
--color-danger-600: #dc2626;
--color-danger-700: #b91c1c;

/* Info (Blue) */
--color-info-50: #eff6ff;
--color-info-500: #3b82f6;
--color-info-600: #2563eb;
--color-info-700: #1d4ed8;
```

## Usage Guidelines

### Text Colors

```jsx
// Primary text (high emphasis)
<p className="text-gray-900">Primary text content</p>

// Secondary text (medium emphasis)
<p className="text-gray-600">Secondary information</p>

// Disabled text (low emphasis)
<p className="text-gray-400">Disabled or placeholder text</p>
```

### Background Colors

```jsx
// Page background
<div className="bg-gray-50">...</div>

// Card/Surface background
<div className="bg-white">...</div>

// Interactive hover states
<button className="bg-primary-500 hover:bg-primary-600">...</button>
```

### Border Colors

```jsx
// Default borders
<div className="border border-gray-200">...</div>

// Focus states
<input className="focus:border-primary-500" />

// Error states
<input className="border-danger-500" />
```

## Accessibility Considerations

### Color Contrast
- Ensure text has a contrast ratio of at least 4.5:1 for normal text
- Large text (18pt+) should have at least 3:1 contrast ratio
- Interactive elements should have at least 3:1 contrast with their background

### Color Blind Friendly
- Don't rely solely on color to convey information
- Use icons, patterns, or text labels alongside color indicators
- Test designs with color blindness simulators

## Implementation with Tailwind

Our color system is integrated with Tailwind CSS. Use these utility classes:

### Text Colors
- `text-primary-500`, `text-gray-900`, `text-success-600`, etc.

### Background Colors
- `bg-primary-50`, `bg-gray-100`, `bg-danger-500`, etc.

### Border Colors
- `border-gray-300`, `border-primary-500`, `border-warning-500`, etc.

## Dark Mode Considerations

When implementing dark mode:
- Invert the gray scale (light backgrounds become dark)
- Reduce saturation and brightness of colors
- Maintain sufficient contrast ratios
- Test thoroughly in both light and dark modes

## Examples

### Status Badges
```jsx
// Success
<Badge className="bg-success-100 text-success-700">Active</Badge>

// Warning
<Badge className="bg-warning-100 text-warning-700">Pending</Badge>

// Danger
<Badge className="bg-danger-100 text-danger-700">Failed</Badge>
```

### Call-to-Action Buttons
```jsx
// Primary CTA
<Button className="bg-primary-500 text-white hover:bg-primary-600">
  Get Started
</Button>

// Secondary CTA
<Button className="bg-gray-200 text-gray-700 hover:bg-gray-300">
  Learn More
</Button>
```