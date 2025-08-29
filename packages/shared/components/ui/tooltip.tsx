import * as React from 'react'
import * as TooltipPrimitive from '@radix-ui/react-tooltip'

export const TooltipProvider = TooltipPrimitive.Provider
export const TooltipRoot = TooltipPrimitive.Root
export const TooltipTrigger = TooltipPrimitive.Trigger
export const TooltipPortal = TooltipPrimitive.Portal
export const TooltipArrow = TooltipPrimitive.Arrow

export const TooltipContent: React.FC<
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>
> = ({ className, ...props }) => (
  <TooltipPrimitive.Content
    sideOffset={6}
    className={`z-50 overflow-hidden rounded-md bg-gray-900 px-2 py-1 text-xs text-white ${className || ''}`}
    {...props}
  />
)


