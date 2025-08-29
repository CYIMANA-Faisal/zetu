# Typography

Typography establishes hierarchy, improves readability, and creates a consistent visual rhythm throughout the application.

## Font Stack

### Primary Font
```css
--font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
```

### Monospace Font
```css
--font-mono: "SF Mono", Monaco, "Cascadia Code", "Roboto Mono", Consolas, "Courier New", monospace;
```

## Type Scale

Our type scale follows a modular scale with a ratio of 1.25 (Major Third).

### Heading Styles

```jsx
// Display (Hero headings)
<h1 className="text-5xl font-bold tracking-tight">
  Display Heading
</h1>

// H1 - Page titles
<h1 className="text-4xl font-semibold">
  Page Title
</h1>

// H2 - Section headings
<h2 className="text-3xl font-semibold">
  Section Heading
</h2>

// H3 - Subsection headings
<h3 className="text-2xl font-semibold">
  Subsection Heading
</h3>

// H4 - Card titles
<h4 className="text-xl font-semibold">
  Card Title
</h4>

// H5 - Small headings
<h5 className="text-lg font-semibold">
  Small Heading
</h5>

// H6 - Overline text
<h6 className="text-sm font-semibold uppercase tracking-wider">
  Overline
</h6>
```

### Body Text

```jsx
// Large body text
<p className="text-lg leading-relaxed">
  Large paragraph text for introductions or emphasis.
</p>

// Regular body text
<p className="text-base leading-normal">
  Regular paragraph text for most content.
</p>

// Small text
<p className="text-sm leading-normal">
  Small text for secondary information.
</p>

// Extra small text
<p className="text-xs leading-normal">
  Extra small text for captions or labels.
</p>
```

## Font Weights

```jsx
// Thin
<span className="font-thin">100</span>

// Light
<span className="font-light">300</span>

// Regular (default)
<span className="font-normal">400</span>

// Medium
<span className="font-medium">500</span>

// Semibold
<span className="font-semibold">600</span>

// Bold
<span className="font-bold">700</span>

// Black
<span className="font-black">900</span>
```

## Line Height

```jsx
// Tight (1.25)
<p className="leading-tight">For headings and short text</p>

// Snug (1.375)
<p className="leading-snug">For compact layouts</p>

// Normal (1.5)
<p className="leading-normal">Default for body text</p>

// Relaxed (1.625)
<p className="leading-relaxed">For improved readability</p>

// Loose (2)
<p className="leading-loose">For very relaxed spacing</p>
```

## Letter Spacing

```jsx
// Tighter (-0.05em)
<h1 className="tracking-tighter">Display Text</h1>

// Tight (-0.025em)
<h2 className="tracking-tight">Heading Text</h2>

// Normal (0)
<p className="tracking-normal">Body Text</p>

// Wide (0.025em)
<p className="tracking-wide">Slightly spaced text</p>

// Wider (0.05em)
<h6 className="tracking-wider">UPPERCASE TEXT</h6>

// Widest (0.1em)
<span className="tracking-widest">VERY SPACED</span>
```

## Text Alignment

```jsx
// Left aligned (default)
<p className="text-left">Left aligned text</p>

// Center aligned
<p className="text-center">Center aligned text</p>

// Right aligned
<p className="text-right">Right aligned text</p>

// Justified
<p className="text-justify">Justified text alignment</p>
```

## Common Typography Patterns

### Page Header
```jsx
<header className="mb-8">
  <h1 className="text-4xl font-semibold text-gray-900 mb-2">
    Page Title
  </h1>
  <p className="text-lg text-gray-600">
    A brief description of what this page contains.
  </p>
</header>
```

### Card Header
```jsx
<div className="mb-4">
  <h3 className="text-xl font-semibold text-gray-900">
    Card Title
  </h3>
  <p className="text-sm text-gray-500">
    Supporting text
  </p>
</div>
```

### Form Labels
```jsx
<label className="block text-sm font-medium text-gray-700 mb-1">
  Field Label
</label>
<input type="text" className="..." />
<p className="mt-1 text-xs text-gray-500">
  Helper text for this field.
</p>
```

### Data Display
```jsx
// Table headers
<th className="text-xs font-medium text-gray-500 uppercase tracking-wider">
  Column Name
</th>

// Table cells
<td className="text-sm text-gray-900">
  Cell content
</td>
```

## Accessibility Guidelines

### Readability
- Body text should be at least 16px (1rem)
- Line height should be at least 1.5 for body text
- Paragraph width should not exceed 65-75 characters

### Hierarchy
- Use semantic HTML heading tags (h1-h6)
- Maintain logical heading order (don't skip levels)
- Each page should have one and only one h1

### Contrast
- Ensure text meets WCAG contrast requirements
- Regular text: 4.5:1 contrast ratio
- Large text (18pt+): 3:1 contrast ratio

## Responsive Typography

```jsx
// Responsive heading
<h1 className="text-3xl md:text-4xl lg:text-5xl">
  Responsive Heading
</h1>

// Responsive body text
<p className="text-base md:text-lg">
  Responsive paragraph text
</p>
```

## Special Text Styles

### Links
```jsx
<a className="text-primary-600 hover:text-primary-700 underline">
  Link text
</a>
```

### Code
```jsx
// Inline code
<code className="text-sm font-mono bg-gray-100 px-1 py-0.5 rounded">
  inline code
</code>

// Code blocks
<pre className="text-sm font-mono bg-gray-100 p-4 rounded-lg overflow-x-auto">
  <code>multi-line code block</code>
</pre>
```

### Emphasis
```jsx
// Strong emphasis
<strong className="font-semibold">Important text</strong>

// Italic emphasis
<em className="italic">Emphasized text</em>

// Muted text
<span className="text-gray-500">Secondary information</span>
```