import * as React from "react"
import { cn } from "@/lib/utils"

interface ShinyTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode
  speed?: number
  disabled?: boolean
}

export function ShinyText({
  children,
  className,
  speed = 4,
  disabled = false,
  ...props
}: ShinyTextProps) {
  return (
    <span
      className={cn(
        "inline-block bg-clip-text text-transparent bg-gradient-to-r from-zinc-300 via-white to-zinc-400 font-semibold",
        !disabled && "animate-shine bg-[length:200%_100%]",
        className
      )}
      style={{
        animationDuration: `${speed}s`,
        backgroundImage:
          "linear-gradient(120deg, rgba(255,255,255,0.7) 0%, rgba(216,180,254,1) 40%, rgba(255,255,255,1) 50%, rgba(192,132,252,0.9) 60%, rgba(255,255,255,0.7) 100%)",
        backgroundSize: "200% auto",
      }}
      {...props}
    >
      {children}
    </span>
  )
}
