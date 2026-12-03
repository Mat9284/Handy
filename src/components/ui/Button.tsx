import React from "react";
import { cn } from "@/lib/utils/cn";
import { ShadcnButton, type ShadcnButtonProps } from "./shadcn/button";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "primary"
    | "primary-soft"
    | "secondary"
    | "outline"
    | "warning"
    | "danger"
    | "danger-ghost"
    | "ghost";
  size?: "sm" | "md" | "lg";
}

// Handy's variant names on top of shadcn's. The extra ones are shadcn variants
// with a tint: a soft brand fill, and hovers in the warning or error colour.
const VARIANTS: Record<
  NonNullable<ButtonProps["variant"]>,
  { variant: ShadcnButtonProps["variant"]; className?: string }
> = {
  primary: { variant: "default" },
  "primary-soft": {
    variant: "ghost",
    className: "bg-primary/15 text-foreground hover:bg-primary/25",
  },
  secondary: { variant: "secondary" },
  outline: { variant: "outline" },
  warning: {
    variant: "outline",
    className:
      "hover:border-warning hover:bg-warning-wash focus-visible:ring-warning/40",
  },
  danger: { variant: "destructive" },
  "danger-ghost": {
    variant: "ghost",
    className: "text-destructive hover:bg-error-wash hover:text-destructive",
  },
  ghost: { variant: "ghost" },
};

const SIZES: Record<
  NonNullable<ButtonProps["size"]>,
  ShadcnButtonProps["size"]
> = {
  sm: "xs",
  md: "sm",
  lg: "default",
};

export const Button: React.FC<ButtonProps> = ({
  className,
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}) => {
  const mapped = VARIANTS[variant];
  return (
    <ShadcnButton
      type={type}
      variant={mapped.variant}
      size={SIZES[size]}
      className={cn(mapped.className, className)}
      {...props}
    />
  );
};
