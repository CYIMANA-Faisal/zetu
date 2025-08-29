import { useEffect, useState } from 'react'
import { Button } from './Button'

export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const stored = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const shouldDark = stored ? stored === 'dark' : prefersDark
    root.classList.toggle('dark', shouldDark)
    setIsDark(shouldDark)
  }, [])

  const toggle = () => {
    const next = !isDark
    setIsDark(next)
    const root = document.documentElement
    root.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  return (
    <Button onClick={toggle} variant="secondary" size="sm">
      {isDark ? 'Light mode' : 'Dark mode'}
    </Button>
  )
}


