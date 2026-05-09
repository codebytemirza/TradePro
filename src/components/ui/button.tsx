import * as React from "react"
import { cn } from "@/src/lib/utils"

const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'default' | 'outline' | 'ghost' | 'destructive', size?: 'default' | 'sm' | 'lg' | 'icon' }>(({ className, variant = "default", size = "default", ...props }, ref) => {
  const variants = {
    default: "bg-[#f0b90b] text-[#0b0e11] hover:bg-[#d8a60a] bg-opacity-100 font-bold shadow-sm",
    destructive: "bg-[#f6465d] text-[#ffffff] hover:bg-[#d63a4e] shadow-sm font-bold",
    outline: "border border-[#2b3139] bg-transparent hover:bg-[#323a45] text-[#eaecef]",
    ghost: "hover:bg-[#2b3139] hover:text-[#eaecef] text-[#848e9c]",
  };
  const sizes = {
    default: "h-9 px-4 py-2",
    sm: "h-8 rounded-md px-3 text-xs",
    lg: "h-10 rounded-md px-8",
    icon: "h-9 w-9",
  };

  return (
    <button
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  )
})
Button.displayName = "Button"

export { Button }
