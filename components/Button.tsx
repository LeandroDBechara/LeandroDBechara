import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

/*
 * Every button-like control shares these states:
 * hover (lighter surface / accent tint), pressed (active: darker + scale down)
 * and keyboard focus (accent ring).
 */
const base =
  "inline-flex select-none items-center justify-center gap-2 rounded-full border font-medium whitespace-nowrap transition-[background-color,border-color,color,transform,box-shadow] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary:
    "border-[var(--accent)] bg-[var(--accent)] text-[var(--bg-primary)] shadow-[0_8px_24px_-8px_var(--accent-soft)] hover:border-[var(--accent-hover)] hover:bg-[var(--accent-hover)] active:border-[var(--accent-pressed)] active:bg-[var(--accent-pressed)]",
  secondary:
    "border-[var(--border-strong)] bg-[var(--bg-tertiary)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] active:bg-[var(--accent-softer)]",
  ghost:
    "border-transparent bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)] active:bg-[var(--border)]",
} as const;

const sizes = {
  md: "h-12 px-6 text-sm",
  sm: "h-10 px-4 text-sm",
  icon: "size-10",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

/** Class names for anything that should look and behave like a button (links included). */
export function buttonClass(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string
) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({ className, variant = "primary", size = "md", ...props }: ButtonProps) {
  return <button className={buttonClass(variant, size, className)} {...props} />;
}
