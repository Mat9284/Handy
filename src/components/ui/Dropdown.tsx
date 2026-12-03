import React from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils/cn";
import {
  SelectContent,
  SelectItem,
  SelectRoot,
  SelectTrigger,
  SelectValue,
} from "./shadcn/select";

export interface DropdownOption {
  value: string;
  label: React.ReactNode;
  description?: string;
  disabled?: boolean;
  /** Shown before the label, in the menu and on the button (e.g. a flag). */
  icon?: React.ReactNode;
}

interface DropdownProps {
  options: DropdownOption[];
  className?: string;
  menuClassName?: string;
  selectedValue: string | null;
  onSelect: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  onOpen?: () => void;
  /** Where the menu opens: below the button (default), or above it. */
  placement?: "below" | "above";
  /** Kept for callers; shadcn's Select uses one neutral highlight. */
  tone?: "brand" | "neutral";
}

// Radix Select reserves "" for "nothing picked", so every value is prefixed
// to let an option use any string, including the empty one.
const encode = (value: string) => `v:${value}`;
const decode = (value: string) => value.slice(2);

/** A shadcn Select with Handy's Dropdown props. */
export const Dropdown: React.FC<DropdownProps> = ({
  options,
  selectedValue,
  onSelect,
  className,
  menuClassName,
  placeholder = "Select an option...",
  disabled = false,
  onOpen,
  placement = "below",
}) => {
  const { t } = useTranslation();
  const hasSelection =
    selectedValue !== null &&
    options.some((option) => option.value === selectedValue);

  return (
    <SelectRoot
      value={hasSelection ? encode(selectedValue) : ""}
      onValueChange={(value) => onSelect(decode(value))}
      onOpenChange={(open) => open && onOpen?.()}
      disabled={disabled}
    >
      <SelectTrigger
        className={cn("w-full min-w-[200px] bg-background", className)}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent
        side={placement === "above" ? "top" : "bottom"}
        className={cn(menuClassName?.replace(/\b(left|right)-0\b/g, ""))}
      >
        {options.length === 0 ? (
          <div className="px-2 py-1.5 text-sm text-muted-foreground">
            {t("common.noOptionsFound")}
          </div>
        ) : (
          options.map((option) => (
            <SelectItem
              key={option.value}
              value={encode(option.value)}
              disabled={option.disabled}
              description={option.description}
            >
              {option.icon}
              <span className="whitespace-normal break-words">
                {option.label}
              </span>
            </SelectItem>
          ))
        )}
      </SelectContent>
    </SelectRoot>
  );
};
