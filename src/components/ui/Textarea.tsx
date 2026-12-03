import React from "react";
import { cn } from "@/lib/utils/cn";
import { ShadcnTextarea } from "./shadcn/input";

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  variant?: "default" | "compact";
}

export const Textarea: React.FC<TextareaProps> = ({
  className,
  variant = "default",
  ...props
}) => (
  <ShadcnTextarea
    className={cn(
      "resize-y",
      variant === "compact" ? "min-h-[80px] px-2" : "min-h-[100px]",
      className,
    )}
    {...props}
  />
);
