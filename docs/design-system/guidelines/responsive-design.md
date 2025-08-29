# Responsive Design

Guidelines for creating layouts that adapt seamlessly across all device sizes and orientations.

## Breakpoints

### Standard Breakpoints
```css
/* Tailwind CSS default breakpoints */
sm: 640px   /* Small devices (landscape phones) */
md: 768px   /* Medium devices (tablets) */
lg: 1024px  /* Large devices (desktops) */
xl: 1280px  /* Extra large devices (large desktops) */
2xl: 1536px /* 2X large devices (larger desktops) */
```

### Using Breakpoints
```jsx
// Mobile-first approach (recommended)
<div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4">
  Content scales from full width on mobile to 1/4 on desktop
</div>

// Responsive padding
<div className="p-4 sm:p-6 md:p-8 lg:p-10">
  Padding increases with screen size
</div>

// Hide/show elements
<nav className="hidden md:block">Desktop navigation</nav>
<button className="md:hidden">Mobile menu</button>

// Responsive grid
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
  {/* Grid items */}
</div>
```

## Mobile-First Design

### Progressive Enhancement
```jsx
// Start with mobile layout, enhance for larger screens
const Card = () => (
  <div className="
    /* Mobile styles (default) */
    flex flex-col space-y-4 p-4
    
    /* Tablet styles */
    sm:flex-row sm:space-y-0 sm:space-x-6 sm:p-6
    
    /* Desktop styles */
    lg:p-8
  ">
    <img className="
      w-full h-48 object-cover rounded-lg
      sm:w-48 sm:h-32
      lg:w-64 lg:h-40
    " src="/image.jpg" alt="Card image" />
    
    <div className="flex-1">
      <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold">
        Responsive Card Title
      </h3>
      <p className="mt-2 text-sm sm:text-base text-gray-600">
        Card content that adapts to screen size
      </p>
    </div>
  </div>
)
```

### Touch-Friendly Interfaces
```jsx
// Adequate touch targets (minimum 44x44px)
<button className="px-4 py-3 min-w-[44px] min-h-[44px]">
  Touch-friendly button
</button>

// Spacing between interactive elements
<div className="flex flex-wrap gap-3">
  <Button>Action 1</Button>
  <Button>Action 2</Button>
  <Button>Action 3</Button>
</div>

// Mobile-friendly form inputs
<input
  type="email"
  inputMode="email"
  autoComplete="email"
  className="w-full px-4 py-3 text-base rounded-md"
  placeholder="Enter your email"
/>

// Touch gestures support
<div
  className="touch-pan-x overflow-x-auto"
  onTouchStart={handleTouchStart}
  onTouchMove={handleTouchMove}
  onTouchEnd={handleTouchEnd}
>
  {/* Swipeable content */}
</div>
```

## Responsive Typography

### Fluid Typography
```jsx
// Responsive font sizes
<h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
  Responsive Heading
</h1>

<p className="text-sm sm:text-base lg:text-lg">
  Body text that scales with viewport
</p>

// Using clamp for fluid sizing
<h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}>
  Fluid Typography
</h1>

// Responsive line length
<article className="max-w-prose mx-auto px-4">
  <p className="leading-relaxed">
    Content with optimal line length for readability
  </p>
</article>
```

### Responsive Text Alignment
```jsx
// Center on mobile, left-align on desktop
<div className="text-center sm:text-left">
  <h2 className="text-2xl font-bold">Section Title</h2>
  <p className="mt-2">Section description</p>
</div>

// Responsive text columns
<div className="columns-1 sm:columns-2 lg:columns-3 gap-8">
  <p>Long content that flows into columns on larger screens...</p>
</div>
```

## Responsive Images

### Responsive Image Techniques
```jsx
// Basic responsive image
<img
  src="/hero.jpg"
  alt="Hero image"
  className="w-full h-auto"
/>

// Object-fit for different aspect ratios
<div className="relative w-full h-64 sm:h-96 lg:h-[500px]">
  <img
    src="/banner.jpg"
    alt="Banner"
    className="absolute inset-0 w-full h-full object-cover"
  />
</div>

// Picture element for art direction
<picture>
  <source
    media="(min-width: 1024px)"
    srcSet="/hero-desktop.jpg"
  />
  <source
    media="(min-width: 768px)"
    srcSet="/hero-tablet.jpg"
  />
  <img
    src="/hero-mobile.jpg"
    alt="Responsive hero"
    className="w-full h-auto"
  />
</picture>

// Responsive background images
<div className="
  bg-cover bg-center h-64
  bg-[url('/bg-mobile.jpg')]
  sm:bg-[url('/bg-tablet.jpg')]
  lg:bg-[url('/bg-desktop.jpg')]
  lg:h-96
">
  {/* Content */}
</div>
```

### Lazy Loading
```jsx
// Native lazy loading
<img
  src="/image.jpg"
  alt="Lazy loaded image"
  loading="lazy"
  className="w-full h-auto"
/>

// Responsive images with lazy loading
const ResponsiveImage = ({ src, alt, sizes }) => (
  <img
    src={src}
    srcSet={`
      ${src}?w=640 640w,
      ${src}?w=768 768w,
      ${src}?w=1024 1024w,
      ${src}?w=1280 1280w
    `}
    sizes={sizes || "(max-width: 640px) 100vw, (max-width: 768px) 100vw, 50vw"}
    alt={alt}
    loading="lazy"
    className="w-full h-auto"
  />
)
```

## Responsive Navigation

### Mobile Navigation Pattern
```jsx
const ResponsiveNav = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Logo className="h-8 w-auto" />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-gray-900">Home</a>
            <a href="#" className="text-gray-700 hover:text-gray-900">About</a>
            <a href="#" className="text-gray-700 hover:text-gray-900">Services</a>
            <a href="#" className="text-gray-700 hover:text-gray-900">Contact</a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-gray-700 hover:bg-gray-100"
            >
              {mobileMenuOpen ? (
                <XIcon className="h-6 w-6" />
              ) : (
                <MenuIcon className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1">
            <a href="#" className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100">
              Home
            </a>
            <a href="#" className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100">
              About
            </a>
            <a href="#" className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100">
              Services
            </a>
            <a href="#" className="block px-3 py-2 rounded-md text-gray-700 hover:bg-gray-100">
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
```

## Responsive Tables

### Scrollable Table
```jsx
// Horizontal scroll on mobile
<div className="overflow-x-auto">
  <table className="min-w-full">
    <thead>
      <tr>
        <th className="px-6 py-3 text-left">Name</th>
        <th className="px-6 py-3 text-left">Email</th>
        <th className="px-6 py-3 text-left">Role</th>
        <th className="px-6 py-3 text-left">Status</th>
      </tr>
    </thead>
    <tbody>
      {/* Table rows */}
    </tbody>
  </table>
</div>
```

### Stacked Table Layout
```jsx
// Convert table to cards on mobile
const ResponsiveTable = ({ data }) => (
  <>
    {/* Desktop table */}
    <div className="hidden md:block overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
      <table className="min-w-full">
        {/* Table content */}
      </table>
    </div>

    {/* Mobile cards */}
    <div className="md:hidden space-y-4">
      {data.map((item) => (
        <div key={item.id} className="bg-white shadow rounded-lg p-4">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-sm font-medium text-gray-900">{item.name}</h3>
              <p className="text-sm text-gray-500">{item.email}</p>
            </div>
            <Badge variant={item.status}>{item.status}</Badge>
          </div>
          <p className="text-sm text-gray-600">Role: {item.role}</p>
        </div>
      ))}
    </div>
  </>
)
```

## Responsive Forms

### Adaptive Form Layouts
```jsx
// Single column on mobile, two columns on desktop
<form className="space-y-6">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <div>
      <label className="block text-sm font-medium text-gray-700">
        First Name
      </label>
      <input type="text" className="mt-1 w-full rounded-md border-gray-300" />
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700">
        Last Name
      </label>
      <input type="text" className="mt-1 w-full rounded-md border-gray-300" />
    </div>
  </div>

  <div>
    <label className="block text-sm font-medium text-gray-700">
      Email
    </label>
    <input type="email" className="mt-1 w-full rounded-md border-gray-300" />
  </div>

  {/* Full width button on mobile, auto width on desktop */}
  <Button type="submit" className="w-full md:w-auto">
    Submit
  </Button>
</form>
```

## Performance Considerations

### Responsive Loading
```jsx
// Load different components based on screen size
const ResponsiveComponent = () => {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkDevice = () => {
      setIsMobile(window.innerWidth < 768)
    }

    checkDevice()
    window.addEventListener('resize', checkDevice)
    return () => window.removeEventListener('resize', checkDevice)
  }, [])

  return isMobile ? <MobileComponent /> : <DesktopComponent />
}

// Conditional rendering for performance
<div>
  {/* Heavy desktop feature */}
  <div className="hidden lg:block">
    <ExpensiveDesktopComponent />
  </div>

  {/* Lightweight mobile alternative */}
  <div className="lg:hidden">
    <SimpleMobileComponent />
  </div>
</div>
```

## Testing Responsive Designs

### Device Testing Checklist
1. **Mobile Devices** (320px - 768px)
   - iPhone SE (375px)
   - iPhone 12/13 (390px)
   - Android phones (360px - 412px)

2. **Tablets** (768px - 1024px)
   - iPad (768px)
   - iPad Pro (1024px)

3. **Desktop** (1024px+)
   - Laptop (1366px)
   - Desktop (1920px)
   - Large displays (2560px+)

### Common Issues to Check
- Text readability at all sizes
- Touch target sizes on mobile
- Image loading and quality
- Navigation accessibility
- Form usability
- Performance on mobile networks
- Landscape/portrait orientation changes

## Best Practices

### Do's
- Design mobile-first
- Use relative units (rem, %, vw/vh)
- Test on real devices
- Optimize images for different screens
- Consider thumb reach on mobile
- Use CSS Grid and Flexbox for layouts

### Don'ts
- Don't hide critical content on mobile
- Don't use fixed widths
- Don't rely on hover states for mobile
- Don't make text too small
- Don't forget landscape orientation
- Don't assume fast connections