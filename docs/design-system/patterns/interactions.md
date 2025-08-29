# Interactions

Guidelines for interactive elements, animations, and micro-interactions that enhance user experience.

## Hover States

### Basic Hover Effects
```jsx
// Button hover
<button className="px-4 py-2 bg-primary-500 text-white rounded-md hover:bg-primary-600 transition-colors duration-200">
  Hover me
</button>

// Card hover with shadow
<div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer">
  <div className="p-6">
    <h3 className="font-semibold">Interactive Card</h3>
    <p className="text-gray-600">This card elevates on hover</p>
  </div>
</div>

// Link with underline animation
<a href="#" className="relative text-primary-600 hover:text-primary-700">
  <span>Animated Link</span>
  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 transition-all duration-300 hover:w-full"></span>
</a>

// Icon hover with rotation
<button className="p-2 text-gray-400 hover:text-gray-600 transition-all duration-200 hover:rotate-90">
  <SettingsIcon className="h-5 w-5" />
</button>
```

### Advanced Hover Patterns
```jsx
// Image overlay on hover
<div className="relative overflow-hidden rounded-lg group">
  <img src="/image.jpg" className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110" />
  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity duration-300">
    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <Button variant="primary">View Details</Button>
    </div>
  </div>
</div>

// Menu item with sliding indicator
<nav className="flex space-x-8">
  <a href="#" className="relative px-1 py-2 text-gray-600 hover:text-gray-900 group">
    <span>Home</span>
    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
  </a>
</nav>
```

## Focus States

### Accessible Focus Indicators
```jsx
// Visible focus ring
<button className="px-4 py-2 bg-primary-500 text-white rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
  Accessible Button
</button>

// Focus within form group
<div className="border border-gray-300 rounded-md focus-within:border-primary-500 focus-within:ring-1 focus-within:ring-primary-500">
  <label className="sr-only">Search</label>
  <input
    type="search"
    className="w-full px-4 py-2 focus:outline-none"
    placeholder="Search..."
  />
</div>

// Skip to content link
<a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary-600 text-white px-4 py-2 rounded-md">
  Skip to main content
</a>
```

## Loading & Progress Animations

### Skeleton Loading
```jsx
const SkeletonLoader = () => (
  <div className="animate-pulse">
    <div className="flex space-x-4">
      <div className="rounded-full bg-gray-200 h-12 w-12"></div>
      <div className="flex-1 space-y-2 py-1">
        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      </div>
    </div>
  </div>
)

// Progressive content loading
const ProgressiveLoad = () => {
  const [loadingStage, setLoadingStage] = useState(0)

  useEffect(() => {
    const stages = [1, 2, 3]
    stages.forEach((stage, index) => {
      setTimeout(() => setLoadingStage(stage), (index + 1) * 500)
    })
  }, [])

  return (
    <div className="space-y-4">
      <div className={`transition-opacity duration-500 ${loadingStage >= 1 ? 'opacity-100' : 'opacity-0'}`}>
        <Card>First content block</Card>
      </div>
      <div className={`transition-opacity duration-500 ${loadingStage >= 2 ? 'opacity-100' : 'opacity-0'}`}>
        <Card>Second content block</Card>
      </div>
      <div className={`transition-opacity duration-500 ${loadingStage >= 3 ? 'opacity-100' : 'opacity-0'}`}>
        <Card>Third content block</Card>
      </div>
    </div>
  )
}
```

### Progress Indicators
```jsx
// Animated progress bar
<div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
  <div 
    className="bg-primary-600 h-full rounded-full transition-all duration-500 ease-out"
    style={{ width: `${progress}%` }}
  >
    <div className="h-full bg-white bg-opacity-30 animate-shimmer"></div>
  </div>
</div>

// Step progress with animation
<div className="flex items-center">
  {steps.map((step, index) => (
    <React.Fragment key={step.id}>
      <div className={`
        flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300
        ${currentStep > index ? 'bg-primary-600 text-white scale-100' : 'bg-gray-200 text-gray-500 scale-90'}
      `}>
        {currentStep > index + 1 ? <CheckIcon className="h-5 w-5" /> : index + 1}
      </div>
      {index < steps.length - 1 && (
        <div className="flex-1 mx-2">
          <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className={`h-full bg-primary-600 transition-all duration-500 ${currentStep > index + 1 ? 'w-full' : 'w-0'}`}
            />
          </div>
        </div>
      )}
    </React.Fragment>
  ))}
</div>
```

## Transitions & Animations

### Page Transitions
```jsx
// Fade in/out transition
const FadeTransition = ({ isVisible, children }) => (
  <div className={`
    transition-opacity duration-300
    ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}
  `}>
    {children}
  </div>
)

// Slide transition
const SlideTransition = ({ isVisible, children, direction = 'left' }) => {
  const transforms = {
    left: isVisible ? 'translateX(0)' : 'translateX(-100%)',
    right: isVisible ? 'translateX(0)' : 'translateX(100%)',
    up: isVisible ? 'translateY(0)' : 'translateY(-100%)',
    down: isVisible ? 'translateY(0)' : 'translateY(100%)',
  }

  return (
    <div 
      className="transition-transform duration-300 ease-out"
      style={{ transform: transforms[direction] }}
    >
      {children}
    </div>
  )
}

// Scale transition
const ScaleTransition = ({ isVisible, children }) => (
  <div className={`
    transition-all duration-300 ease-out transform-gpu
    ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}
  `}>
    {children}
  </div>
)
```

### Micro-interactions
```jsx
// Button press effect
<button className="px-4 py-2 bg-primary-500 text-white rounded-md transform transition-transform duration-100 active:scale-95">
  Click me
</button>

// Checkbox animation
<label className="flex items-center cursor-pointer">
  <input type="checkbox" className="sr-only peer" />
  <div className="relative w-5 h-5 border-2 border-gray-300 rounded peer-checked:border-primary-500 peer-checked:bg-primary-500 transition-all duration-200">
    <CheckIcon className="absolute inset-0 w-3 h-3 m-auto text-white opacity-0 peer-checked:opacity-100 transition-opacity duration-200" />
  </div>
  <span className="ml-2">Animated checkbox</span>
</label>

// Toggle switch animation
<button
  role="switch"
  aria-checked={isEnabled}
  onClick={() => setIsEnabled(!isEnabled)}
  className={`
    relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200
    ${isEnabled ? 'bg-primary-600' : 'bg-gray-200'}
  `}
>
  <span className={`
    inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200
    ${isEnabled ? 'translate-x-6' : 'translate-x-1'}
  `} />
</button>
```

## Gesture Interactions

### Drag and Drop
```jsx
const DraggableItem = ({ item, onDrop }) => {
  const [isDragging, setIsDragging] = useState(false)

  return (
    <div
      draggable
      onDragStart={(e) => {
        setIsDragging(true)
        e.dataTransfer.setData('itemId', item.id)
      }}
      onDragEnd={() => setIsDragging(false)}
      className={`
        p-4 bg-white rounded-lg cursor-move transition-all duration-200
        ${isDragging ? 'opacity-50 scale-95' : 'opacity-100 scale-100'}
        hover:shadow-md
      `}
    >
      <div className="flex items-center">
        <GripVerticalIcon className="h-5 w-5 text-gray-400 mr-3" />
        <span>{item.name}</span>
      </div>
    </div>
  )
}

const DropZone = ({ onDrop }) => {
  const [isOver, setIsOver] = useState(false)

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault()
        setIsOver(true)
      }}
      onDragLeave={() => setIsOver(false)}
      onDrop={(e) => {
        e.preventDefault()
        setIsOver(false)
        const itemId = e.dataTransfer.getData('itemId')
        onDrop(itemId)
      }}
      className={`
        border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200
        ${isOver ? 'border-primary-500 bg-primary-50' : 'border-gray-300'}
      `}
    >
      <p className="text-gray-500">Drop items here</p>
    </div>
  )
}
```

### Swipe Gestures
```jsx
const SwipeableCard = ({ onSwipeLeft, onSwipeRight }) => {
  const [touchStart, setTouchStart] = useState(null)
  const [touchEnd, setTouchEnd] = useState(null)
  const [swiping, setSwiping] = useState(false)

  const minSwipeDistance = 50

  const onTouchStart = (e) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
    setSwiping(true)
  }

  const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX)

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    
    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance

    if (isLeftSwipe && onSwipeLeft) onSwipeLeft()
    if (isRightSwipe && onSwipeRight) onSwipeRight()
    
    setSwiping(false)
  }

  return (
    <div
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      className={`
        bg-white rounded-lg shadow-md p-6 transition-transform duration-200
        ${swiping ? 'scale-95' : 'scale-100'}
      `}
    >
      <h3 className="text-lg font-semibold">Swipeable Card</h3>
      <p className="text-gray-600">Swipe left or right</p>
    </div>
  )
}
```

## Animation Utilities

### CSS Animation Classes
```css
/* Pulse animation */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
.animate-pulse { animation: pulse 2s infinite; }

/* Bounce animation */
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-25%); }
}
.animate-bounce { animation: bounce 1s infinite; }

/* Spin animation */
@keyframes spin {
  to { transform: rotate(360deg); }
}
.animate-spin { animation: spin 1s linear infinite; }

/* Shimmer effect */
@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
.animate-shimmer { animation: shimmer 2s infinite; }

/* Fade in animation */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fadeIn { animation: fadeIn 0.5s ease-out; }
```

## Best Practices

### Performance
- Use CSS transforms instead of position changes
- Leverage GPU acceleration with `transform-gpu`
- Avoid animating expensive properties (width, height)
- Use `will-change` sparingly for critical animations

### Accessibility
- Respect `prefers-reduced-motion` settings
- Provide pause controls for auto-playing animations
- Ensure animations don't cause seizures
- Keep essential content accessible without animation

### Timing
- Use consistent timing functions (ease-out for enter, ease-in for exit)
- Keep animations short (200-300ms for micro-interactions)
- Avoid animation delays unless necessary
- Stagger animations for multiple elements

### Mobile Considerations
- Test animations on real devices
- Consider battery impact of continuous animations
- Simplify or remove complex animations on mobile
- Ensure touch targets remain accessible during animations