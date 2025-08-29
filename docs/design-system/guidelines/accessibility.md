# Accessibility

Guidelines for building inclusive interfaces that work for everyone, regardless of ability.

## WCAG Compliance

### Understanding WCAG Levels
- **Level A**: Minimum accessibility features
- **Level AA**: Recommended target for most applications
- **Level AAA**: Enhanced accessibility (not required for all content)

We target **WCAG 2.1 Level AA** compliance as our standard.

## Color & Contrast

### Contrast Requirements
```jsx
// Text contrast ratios
// Normal text: 4.5:1 minimum
// Large text (18pt+): 3:1 minimum
// UI components: 3:1 minimum

// Good contrast examples
<p className="text-gray-900 bg-white">Regular text (ratio: 21:1)</p>
<p className="text-gray-600 bg-white">Secondary text (ratio: 4.5:1)</p>

// Poor contrast - avoid
<p className="text-gray-400 bg-white">Low contrast text (ratio: 2.8:1)</p>

// Check contrast in components
<Button className="bg-primary-600 text-white hover:bg-primary-700">
  Good Contrast Button (ratio: 4.6:1)
</Button>
```

### Color Independence
```jsx
// Don't rely only on color
// Bad: Only color indicates status
<span className="text-red-600">Error</span>

// Good: Color + icon + text
<span className="text-red-600 flex items-center">
  <XCircleIcon className="h-4 w-4 mr-1" />
  Error: Invalid input
</span>

// Form validation with multiple indicators
<div>
  <input
    className="border-red-500" // Color
    aria-invalid="true"         // Screen reader
    aria-describedby="error-message"
  />
  <p id="error-message" className="text-red-600 text-sm mt-1">
    <XCircleIcon className="inline h-4 w-4 mr-1" />
    This field is required
  </p>
</div>
```

## Keyboard Navigation

### Focus Management
```jsx
// Visible focus indicators
<button className="focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2">
  Keyboard Accessible Button
</button>

// Skip links
<a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-primary-600 text-white p-2 rounded">
  Skip to main content
</a>

// Focus trap for modals
const Modal = ({ isOpen, onClose, children }) => {
  const modalRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      const focusableElements = modalRef.current.querySelectorAll(
        'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )
      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      firstElement?.focus()

      const handleTab = (e) => {
        if (e.key === 'Tab') {
          if (e.shiftKey && document.activeElement === firstElement) {
            e.preventDefault()
            lastElement.focus()
          } else if (!e.shiftKey && document.activeElement === lastElement) {
            e.preventDefault()
            firstElement.focus()
          }
        }

        if (e.key === 'Escape') {
          onClose()
        }
      }

      document.addEventListener('keydown', handleTab)
      return () => document.removeEventListener('keydown', handleTab)
    }
  }, [isOpen, onClose])

  return (
    <div ref={modalRef} role="dialog" aria-modal="true">
      {children}
    </div>
  )
}
```

### Keyboard Shortcuts
```jsx
// Document keyboard shortcuts
const KeyboardShortcuts = () => {
  useEffect(() => {
    const handleKeyPress = (e) => {
      // Cmd/Ctrl + K for search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        openSearch()
      }
      // Cmd/Ctrl + / for help
      if ((e.metaKey || e.ctrlKey) && e.key === '/') {
        e.preventDefault()
        openHelp()
      }
    }

    document.addEventListener('keydown', handleKeyPress)
    return () => document.removeEventListener('keydown', handleKeyPress)
  }, [])

  return (
    <div className="text-sm text-gray-600">
      <h3 className="font-medium mb-2">Keyboard Shortcuts</h3>
      <dl className="space-y-1">
        <div className="flex">
          <dt className="w-32"><kbd>⌘K</kbd></dt>
          <dd>Open search</dd>
        </div>
        <div className="flex">
          <dt className="w-32"><kbd>⌘/</kbd></dt>
          <dd>Show help</dd>
        </div>
      </dl>
    </div>
  )
}
```

## Screen Reader Support

### ARIA Labels and Descriptions
```jsx
// Button with context
<button aria-label="Delete item: Project Alpha">
  <TrashIcon className="h-4 w-4" />
</button>

// Form field with description
<div>
  <label htmlFor="password">Password</label>
  <input
    id="password"
    type="password"
    aria-describedby="password-help"
    aria-required="true"
  />
  <p id="password-help" className="text-sm text-gray-600">
    Must be at least 8 characters
  </p>
</div>

// Loading state
<button aria-busy="true" aria-label="Saving changes">
  <Spinner className="mr-2" />
  Saving...
</button>

// Live regions for updates
<div aria-live="polite" aria-atomic="true" className="sr-only">
  {notification && <p>{notification}</p>}
</div>
```

### Semantic HTML
```jsx
// Use semantic elements
// Good: Semantic structure
<nav aria-label="Main navigation">
  <ul>
    <li><a href="/home">Home</a></li>
    <li><a href="/about">About</a></li>
  </ul>
</nav>

<main id="main-content">
  <article>
    <header>
      <h1>Article Title</h1>
      <time dateTime="2024-01-20">January 20, 2024</time>
    </header>
    <section>
      <h2>Section Heading</h2>
      <p>Content...</p>
    </section>
  </article>
</main>

// Bad: Non-semantic divs
<div className="navigation">
  <div className="nav-item">Home</div>
  <div className="nav-item">About</div>
</div>
```

### Screen Reader Only Content
```jsx
// Utility class for screen reader only content
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

// Usage
<span className="sr-only">Loading...</span>
<table>
  <caption className="sr-only">
    Monthly revenue data for 2024
  </caption>
  {/* Table content */}
</table>
```

## Forms Accessibility

### Accessible Form Patterns
```jsx
// Grouped form fields
<fieldset>
  <legend className="text-lg font-medium mb-4">
    Shipping Address
  </legend>
  <div className="space-y-4">
    <div>
      <label htmlFor="street">Street Address</label>
      <input id="street" type="text" required />
    </div>
    <div>
      <label htmlFor="city">City</label>
      <input id="city" type="text" required />
    </div>
  </div>
</fieldset>

// Error announcement
<form onSubmit={handleSubmit}>
  {errors.length > 0 && (
    <div role="alert" aria-live="assertive" className="bg-red-50 p-4 rounded mb-4">
      <h3 className="font-medium text-red-800">
        Please fix the following errors:
      </h3>
      <ul className="list-disc list-inside text-red-700">
        {errors.map((error, index) => (
          <li key={index}>{error}</li>
        ))}
      </ul>
    </div>
  )}
  {/* Form fields */}
</form>

// Accessible checkbox group
<fieldset>
  <legend className="text-sm font-medium text-gray-700 mb-3">
    Select features
  </legend>
  <div role="group" aria-required="true" aria-describedby="features-error">
    {features.map((feature) => (
      <label key={feature.id} className="flex items-center mb-2">
        <input
          type="checkbox"
          value={feature.id}
          aria-describedby={`${feature.id}-desc`}
        />
        <span className="ml-2">{feature.name}</span>
      </label>
    ))}
  </div>
  {error && (
    <p id="features-error" className="text-red-600 text-sm mt-1">
      Please select at least one feature
    </p>
  )}
</fieldset>
```

## Images & Media

### Alternative Text
```jsx
// Informative images
<img 
  src="/chart.png" 
  alt="Bar chart showing 40% increase in sales from Q1 to Q2 2024"
/>

// Decorative images
<img 
  src="/decorative-pattern.svg" 
  alt=""
  role="presentation"
/>

// Complex images with description
<figure>
  <img 
    src="/complex-diagram.png" 
    alt="System architecture diagram"
    aria-describedby="diagram-desc"
  />
  <figcaption id="diagram-desc">
    <details>
      <summary>Detailed description</summary>
      <p>The diagram shows three layers: presentation layer with React components,
      business logic layer with Node.js services, and data layer with PostgreSQL...</p>
    </details>
  </figcaption>
</figure>

// Icons with meaning
<button>
  <SaveIcon className="h-4 w-4" aria-hidden="true" />
  <span>Save document</span>
</button>
```

### Video & Audio
```jsx
// Accessible video player
<video controls>
  <source src="video.mp4" type="video/mp4" />
  <track
    kind="captions"
    src="captions-en.vtt"
    srclang="en"
    label="English"
    default
  />
  <track
    kind="descriptions"
    src="descriptions-en.vtt"
    srclang="en"
    label="English"
  />
  <p>Your browser doesn't support HTML5 video.</p>
</video>

// Audio with transcript
<div>
  <audio controls>
    <source src="podcast.mp3" type="audio/mpeg" />
    <p>Your browser doesn't support HTML5 audio.</p>
  </audio>
  <details className="mt-4">
    <summary>View transcript</summary>
    <div className="mt-2 p-4 bg-gray-50 rounded">
      {/* Transcript content */}
    </div>
  </details>
</div>
```

## Motion & Animations

### Respecting User Preferences
```jsx
// Check for reduced motion preference
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Conditional animation
<div className={`
  transition-transform
  ${!prefersReducedMotion ? 'duration-300 hover:scale-105' : ''}
`}>
  Content
</div>

// CSS approach
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

// Auto-playing content controls
const AutoPlayVideo = () => {
  const [isPlaying, setIsPlaying] = useState(!prefersReducedMotion)

  return (
    <div className="relative">
      <video
        autoPlay={isPlaying}
        muted
        loop
        aria-label="Background video"
      >
        <source src="background.mp4" type="video/mp4" />
      </video>
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="absolute bottom-4 right-4 bg-black bg-opacity-50 text-white p-2 rounded"
        aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
      >
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </button>
    </div>
  )
}
```

## Testing for Accessibility

### Tools and Techniques
1. **Automated Testing**
   - axe DevTools browser extension
   - Lighthouse in Chrome DevTools
   - Jest-axe for unit tests

2. **Manual Testing**
   - Navigate using only keyboard
   - Test with screen readers (NVDA, JAWS, VoiceOver)
   - Check color contrast ratios
   - Verify focus indicators

3. **User Testing**
   - Include users with disabilities
   - Test with assistive technologies
   - Gather feedback on pain points

### Common Issues to Check
- Missing alt text
- Poor color contrast
- Missing focus indicators
- Inaccessible form labels
- Missing ARIA labels
- Keyboard traps
- Auto-playing media without controls

## Resources

### References
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM Resources](https://webaim.org/resources/)
- [A11y Project Checklist](https://www.a11yproject.com/checklist/)

### Testing Tools
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [WAVE](https://wave.webaim.org/)
- [Contrast Checker](https://www.webcontrastchecker.com/)
- [Screen Reader Testing Guide](https://webaim.org/articles/screenreader_testing/)