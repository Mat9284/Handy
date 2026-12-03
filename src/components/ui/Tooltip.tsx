import React, { useState } from "react";
import { cn } from "@/lib/utils/cn";
import {
  TooltipContent,
  TooltipProvider,
  TooltipRoot,
  TooltipTrigger,
} from "./shadcn/tooltip";

interface TooltipProps {
  /** A name over the line, for an icon with no words of its own. */
  title?: React.ReactNode;
  text: React.ReactNode;
  /** One element; it's described by the tooltip while the tooltip shows. */
  children: React.ReactElement;
  /** Where it goes when there's room; it flips when there isn't. */
  placement?: "above" | "below";
  /** Pressing shows it at once, for an element that only explains; otherwise a press hides it. */
  showOnPress?: boolean;
  className?: string;
}

/** A shadcn tooltip: shows after a short delay on hover, at once on keyboard focus, and flips when there's no room. */
export const Tooltip: React.FC<TooltipProps> = ({
  title,
  text,
  children,
  placement = "above",
  showOnPress = false,
  className,
}) => {
  const [open, setOpen] = useState(false);
  return (
    <TooltipProvider>
      <TooltipRoot open={open} onOpenChange={setOpen}>
        <TooltipTrigger
          asChild
          onClick={showOnPress ? () => setOpen(true) : undefined}
        >
          <span className={cn("inline-grid", className)}>{children}</span>
        </TooltipTrigger>
        <TooltipContent side={placement === "below" ? "bottom" : "top"}>
          {title && <b className="block font-semibold">{title}</b>}
          <span className={cn("block", title && "opacity-75")}>{text}</span>
        </TooltipContent>
      </TooltipRoot>
    </TooltipProvider>
  );
};
