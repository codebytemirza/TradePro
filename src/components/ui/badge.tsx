import * as React from "react"
import { cn } from "@/src/lib/utils"

const Badge = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { variant?: 'default' | 'secondary' | 'destructive' | 'outline' }>(
  ({ className, variant = "default", ...props }, ref) => {
    const variants = {
      default: "border-transparent bg-[#f0b90b] text-[#0b0e11] hover:bg-[#d8a60a]",
      secondary: "border-transparent bg-[#2b3139] text-[#eaecef] hover:bg-[#323a45]",
      destructive: "border-transparent bg-[#f6465d] text-[#ffffff] hover:bg-[#d63a4e]",
      outline: "border-[#474d57] text-[#eaecef]",
    }
    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2",
          variants[variant],
          className
        )}
        {...props}
      />
    )
  }
)
Badge.displayName = "Badge"

export { Badge }
