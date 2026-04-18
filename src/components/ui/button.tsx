"use client";

import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors",
        variant === "primary" && "bg-violet-600 text-white hover:bg-violet-500",
        variant === "secondary" &&
          "border border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:bg-zinc-900",
        variant === "ghost" && "text-zinc-400 hover:text-zinc-200",
        size === "sm" && "h-9 px-4 text-sm",
        size === "md" && "h-11 px-6 text-sm",
        size === "lg" && "h-12 px-8 text-base",
        className,
      )}
      {...props}
    />
  );
}
