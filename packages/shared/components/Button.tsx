import { forwardRef } from 'react'
import { TooltipRoot, TooltipTrigger, TooltipPortal, TooltipContent, TooltipArrow } from './ui/tooltip'
import { cn } from '../utils/cn'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  tooltip?: string
}

const variants = {
  primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
  secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/90',
  success: 'bg-green-500 hover:bg-green-600 text-white',
  danger: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
  warning: 'bg-yellow-500 hover:bg-yellow-600 text-white',
  outline: 'border-2 border-border bg-transparent text-foreground hover:bg-muted/50',
}

const sizes = {
  sm: 'px-3 py-1 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', tooltip, children, ...props }, ref) => {
    const button = (
      <button
        className={cn(
          'rounded-md font-medium transition-all duration-200 shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed',
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </button>
    )

    if (tooltip) {
      return (
        <TooltipRoot>
          <TooltipTrigger asChild>
            {button}
          </TooltipTrigger>
          <TooltipPortal>
            <TooltipContent className="bg-gray-900 text-white px-2 py-1 rounded text-xs">
              {tooltip}
              <TooltipArrow className="fill-gray-900" />
            </TooltipContent>
          </TooltipPortal>
        </TooltipRoot>
      )
    }

    return button
  }
)

Button.displayName = 'Button'