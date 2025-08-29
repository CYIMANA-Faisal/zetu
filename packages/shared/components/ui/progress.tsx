import * as React from 'react'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import { cn } from '../../utils/cn'

export interface ProgressProps extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> {
  value?: number
}

export const Progress = React.forwardRef<
  HTMLDivElement,
  ProgressProps
>(function Progress({ className, value = 0, children, ...props }, ref) {
  const clamped = Math.max(0, Math.min(100, Number(value)))
  return (
    <ProgressPrimitive.Root
      ref={ref}
      className={cn('relative h-2 w-full overflow-hidden rounded-full bg-gray-200', className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className="h-full w-full flex-1 rounded-full bg-indigo-500 transition-transform"
        style={{ transform: `translateX(-${100 - clamped}%)` }}
      >
        {children}
      </ProgressPrimitive.Indicator>
    </ProgressPrimitive.Root>
  )
})


