import React from "react";
import { cn } from "@/lib/utils/cn";
import { ShadcnInput } from "./shadcn/input";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: "default" | "compact";
}

export const Input: React.FC<InputProps> = ({
  className,
  variant = "default",
  ...props
}) => (
  <ShadcnInput
    className={cn(variant === "compact" && "h-8 px-2", className)}
    {...props}
  />
);
