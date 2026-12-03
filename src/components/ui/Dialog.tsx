import React from "react";
import { cn } from "@/lib/utils/cn";
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogRoot,
  DialogTitle,
} from "./shadcn/dialog";

interface DialogProps {
  open: boolean;
  title: React.ReactNode;
  children: React.ReactNode;
  onOpenChange: (open: boolean) => void;
  description?: React.ReactNode;
  footer?: React.ReactNode;
  closeLabel: string;
  dismissible?: boolean;
  closeOnBackdrop?: boolean;
  showCloseButton?: boolean;
  initialFocusRef?: React.RefObject<HTMLElement>;
  className?: string;
  contentClassName?: string;
  contentFades?: boolean;
}

const FADE =
  "linear-gradient(to bottom, transparent 0, black 10px, black calc(100% - 20px), transparent 100%)";

/** A shadcn Dialog with Handy's Dialog props (focus trap, Escape and backdrop come from Radix). */
export const Dialog: React.FC<DialogProps> = ({
  open,
  title,
  children,
  onOpenChange,
  description,
  footer,
  closeLabel,
  dismissible = true,
  closeOnBackdrop = true,
  showCloseButton = true,
  initialFocusRef,
  className,
  contentClassName,
  contentFades = true,
}) => (
  <DialogRoot
    open={open}
    onOpenChange={(next) => (next || dismissible) && onOpenChange(next)}
  >
    <DialogContent
      closeLabel={closeLabel}
      showCloseButton={dismissible && showCloseButton}
      className={cn("gap-0 p-0", className)}
      onEscapeKeyDown={(e) => !dismissible && e.preventDefault()}
      onPointerDownOutside={(e) =>
        (!dismissible || !closeOnBackdrop) && e.preventDefault()
      }
      onInteractOutside={(e) =>
        (!dismissible || !closeOnBackdrop) && e.preventDefault()
      }
      onOpenAutoFocus={(e) => {
        if (initialFocusRef?.current) {
          e.preventDefault();
          initialFocusRef.current.focus();
        }
      }}
      {...(description ? {} : { "aria-describedby": undefined })}
    >
      <DialogHeader className="border-b border-border px-5 pt-4 pb-3 pe-12">
        <DialogTitle className="text-base">{title}</DialogTitle>
        {description && <DialogDescription>{description}</DialogDescription>}
      </DialogHeader>
      <div
        className={cn(
          "min-h-0 overflow-y-auto px-5 pt-3 pb-4",
          contentClassName,
        )}
        style={
          contentFades ? { maskImage: FADE, WebkitMaskImage: FADE } : undefined
        }
      >
        {children}
      </div>
      {footer && (
        <DialogFooter className="border-t border-border px-5 py-3">
          {footer}
        </DialogFooter>
      )}
    </DialogContent>
  </DialogRoot>
);
