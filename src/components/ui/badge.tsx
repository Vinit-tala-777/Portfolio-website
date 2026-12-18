import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide transition-colors",
  {
    variants: {
      variant: {
        default:
          "border border-purple-500/30 bg-purple-950/40 text-purple-200 shadow-sm",
        secondary:
          "border border-zinc-800 bg-zinc-900/60 text-zinc-300",
        outline:
          "border border-purple-500/40 text-purple-300",
        glow:
          "border border-purple-400/50 bg-purple-900/40 text-purple-100 shadow-[0_0_12px_rgba(168,85,247,0.3)]",
        demo:
          "border border-amber-500/30 bg-amber-950/40 text-amber-300 font-mono tracking-wider text-[10px] uppercase",
        accent:
          "border border-indigo-500/30 bg-indigo-950/40 text-indigo-200",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

/* eslint-disable react-refresh/only-export-components */
export { Badge, badgeVariants }
