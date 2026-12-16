"use client"

import React from "react"
import { cn } from "@/lib/utils"

interface ShinyButtonProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode
  className?: string
  href?: string
  target?: string
  rel?: string
}

export const ShinyButton = React.forwardRef<
  HTMLAnchorElement | HTMLButtonElement,
  ShinyButtonProps
>(({ children, className, href, target, rel, ...props }, ref) => {
  const baseClass = cn(
    "group relative inline-flex items-center justify-center overflow-hidden cursor-pointer rounded-lg border border-primary/25 bg-primary/5 px-6 py-3 font-semibold transition-[transform,box-shadow,background-color] duration-300 ease-out hover:bg-primary/10 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.97]",
    className
  )

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      <span className="relative flex items-center justify-center w-full h-full text-sm tracking-wide text-primary uppercase">
        {children}
      </span>
    </>
  )

  if (href) {
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        className={baseClass}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type="button"
      className={baseClass}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  )
})

ShinyButton.displayName = "ShinyButton"
