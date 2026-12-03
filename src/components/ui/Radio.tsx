import React from "react";
import { cn } from "@/lib/utils/cn";

interface RadioProps {
  checked: boolean;
  className?: string;
}

/** Decorative radio mark in shadcn's RadioGroup style; the surrounding row owns the role and click. */
export const Radio: React.FC<RadioProps> = ({ checked, className }) => (
  <span
    aria-hidden="true"
    className={cn(
      "grid size-[18px] shrink-0 place-items-center rounded-full border shadow-xs transition-colors",
      checked ? "border-primary" : "border-input",
      className,
    )}
  >
    {checked && <span className="size-2 rounded-full bg-primary" />}
  </span>
);
