import React from "react";
import { cn } from "@/lib/utils/cn";
import { ShadcnBadge } from "./shadcn/badge";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "primary",
  className,
}) => (
  <ShadcnBadge
    variant={variant === "primary" ? "default" : "secondary"}
    className={cn("rounded-full px-2.5", className)}
  >
    {children}
  </ShadcnBadge>
);

export default Badge;
