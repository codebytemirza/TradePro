import * as React from "react"
import { cn } from "@/src/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex h-9 w-full rounded-md border border-[#474d57] bg-[#181a20] px-3 py-1 text-sm shadow-sm transition-colors text-[#eaecef] file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-[#848e9c] focus-visible:outline-none focus-visible:border-[#f0b90b] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Input.displayName = "Input"

const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => {
  return (
    <textarea
      className={cn(
        "flex min-h-[60px] w-full rounded-md border border-[#474d57] bg-[#181a20] text-[#eaecef] px-3 py-2 text-sm shadow-sm placeholder:text-[#848e9c] focus-visible:outline-none focus-visible:border-[#f0b90b] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Textarea.displayName = "Textarea"

export { Input, Textarea }
