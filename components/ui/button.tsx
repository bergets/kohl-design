"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { Loader as Loader2 } from "reicon-react"

import { cn } from "@/lib/utils"
import { playTactileClick } from "@/lib/tactile-sound"

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-[var(--radius)] font-sans font-medium text-sm transition-all duration-150 ease-out outline-none select-none cursor-pointer disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] disabled:active:scale-100 shrink-0 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[0_1px_2px_rgba(0,0,0,0.08),0_2px_5px_rgba(0,32,26,0.22)] hover:bg-primary-hover active:opacity-95",
        accent:
          "bg-accent text-accent-foreground shadow-xs hover:bg-accent-hover active:opacity-95",
        editorial:
          "bg-crimson-50 text-crimson-600 border border-crimson-200/70 shadow-2xs hover:bg-crimson-100 hover:border-crimson-300 active:bg-crimson-200/60 dark:bg-crimson-900/30 dark:text-crimson-100 dark:border-crimson-700/40 dark:hover:bg-crimson-900/50",
        secondary:
          "bg-secondary text-secondary-foreground border border-border/70 shadow-2xs hover:bg-neutral-200 active:bg-neutral-300 dark:hover:bg-neutral-700 dark:active:bg-neutral-600",
        outline:
          "border border-border bg-transparent text-foreground shadow-2xs hover:bg-neutral-50 dark:hover:bg-neutral-800/60 active:bg-neutral-100 dark:active:bg-neutral-800",
        ghost:
          "text-foreground hover:bg-neutral-100 hover:text-foreground dark:hover:bg-neutral-800/60 active:bg-neutral-200 dark:active:bg-neutral-700",
        destructive:
          "bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90 active:bg-destructive/80",
        link:
          "text-[var(--link,var(--primary))] hover:text-[var(--link-hover,var(--primary-hover))] underline-offset-4 hover:underline decoration-[var(--link-decoration,currentColor)] p-0 h-auto font-medium active:scale-100 shadow-none",
        tactile:
          "bg-secondary/90 dark:bg-card text-foreground border border-border/80 dark:border-pine-400/30 [box-shadow:var(--shadow-bezel)] hover:bg-secondary dark:hover:bg-secondary/80 hover:-translate-y-0.5 active:translate-y-px active:scale-[0.97] active:shadow-xs",
      },
      size: {
        xs: "h-7 px-2.5 text-xs gap-1.5 rounded-[var(--radius-sm)] [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 px-3 text-xs gap-1.5 rounded-[var(--radius-sm)] [&_svg:not([class*='size-'])]:size-3.5",
        default: "h-9 px-4 text-sm gap-2 rounded-[var(--radius)] [&_svg:not([class*='size-'])]:size-4",
        lg: "h-10 px-5 text-sm gap-2 rounded-[var(--radius)] [&_svg:not([class*='size-'])]:size-4",
        xl: "h-12 px-6 text-base gap-2.5 rounded-[var(--radius-lg)] [&_svg:not([class*='size-'])]:size-5",
        "icon-xs": "size-7 p-0 rounded-[var(--radius-sm)] [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8 p-0 rounded-[var(--radius-sm)] [&_svg:not([class*='size-'])]:size-3.5",
        icon: "size-9 p-0 rounded-[var(--radius)] [&_svg:not([class*='size-'])]:size-4",
        "icon-lg": "size-10 p-0 rounded-[var(--radius)] [&_svg:not([class*='size-'])]:size-4",
        "icon-xl": "size-12 p-0 rounded-[var(--radius-lg)] [&_svg:not([class*='size-'])]:size-5",
      },
      shape: {
        default: "",
        pill: "rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      shape: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  loading?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "default",
      size = "default",
      shape = "default",
      asChild = false,
      loading = false,
      disabled,
      onClick,
      children,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button"
    const isDisabled = disabled || loading

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (variant === "tactile" && !isDisabled) {
        playTactileClick()
      }
      onClick?.(e)
    }

    return (
      <Comp
        ref={ref}
        data-slot="button"
        data-variant={variant}
        data-size={size}
        data-shape={shape}
        disabled={isDisabled}
        onClick={handleClick}
        className={cn(buttonVariants({ variant, size, shape, className }))}
        {...props}
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" />
            <span>{children}</span>
          </>
        ) : (
          children
        )}
      </Comp>
    )
  }
)

Button.displayName = "Button"

export { Button, buttonVariants }
