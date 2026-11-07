"use client"

import React from "react"

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger"
type ButtonSize = "sm" | "md" | "lg"

interface ButtonProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "onToggle" | "onBeforeToggle" | "type"
  > {
  asChild?: boolean
  href?: string
  variant?: ButtonVariant
  size?: ButtonSize
  type?: "button" | "submit" | "reset"
}

const baseStyles =
  "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-cyan focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-electric-cyan text-navy hover:bg-electric-cyan/90 shadow-lg shadow-electric-cyan/25",
  secondary:
    "border border-white/20 text-white hover:bg-white/10 hover:border-white/30",
  outline:
    "border border-electric-cyan/50 text-electric-cyan hover:bg-electric-cyan/10",
  ghost: "text-white/70 hover:text-white hover:bg-white/5",
  danger: "border border-red-500/50 text-red-400 hover:bg-red-500/10",
}

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs",
  md: "h-10 px-4",
  lg: "h-12 px-6 text-base",
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      asChild = false,
      href,
      ...props
    },
    ref
  ) => {
    const classes = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className ?? ""}`.trim()

    if (href) {
      const anchorProps: Record<string, unknown> = {}
      for (const key of Object.keys(props) as Array<keyof typeof props>) {
        const val = props[key]
        if (
          key === "disabled" ||
          key === "form" ||
          key === "formAction" ||
          key === "formEncType" ||
          key === "formMethod" ||
          key === "formNoValidate" ||
          key === "formTarget" ||
          key === "name" ||
          key === "type" ||
          key === "value"
        ) {
          continue
        }
        anchorProps[key] = val
      }
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          className={classes}
          href={href}
          {...(anchorProps as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        />
      )
    }

    // `asChild` renders a Fragment (children-only wrapper). Typing it as a
    // generic element keeps React 19's stricter ref checks satisfied.
    const Tag = (asChild ? React.Fragment : "button") as React.ElementType

    return (
      <Tag
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        {...props}
      />
    )
  }
)

Button.displayName = "Button"

export default Button
