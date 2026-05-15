"use client";

import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-sans font-medium tracking-wide transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed",
          {
            // variants
            "bg-primary text-white hover:bg-primary/90 active:scale-[0.98]":
              variant === "primary",
            "border border-ink text-ink hover:bg-ink hover:text-background active:scale-[0.98]":
              variant === "outline",
            "text-ink hover:bg-ink/5 active:scale-[0.98]": variant === "ghost",
            "bg-accent text-white hover:bg-accent/90 active:scale-[0.98]":
              variant === "accent",
          },
          {
            // sizes
            "text-xs px-3 py-1.5 rounded": size === "sm",
            "text-sm px-5 py-2.5 rounded": size === "md",
            "text-base px-7 py-3.5 rounded": size === "lg",
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
