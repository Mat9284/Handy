import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  CheckIcon,
  ChevronsUpDownIcon,
  Loader2,
  PlusIcon,
  XIcon,
} from "lucide-react";
import { cn } from "@/lib/utils/cn";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./shadcn/command";
import { Popover, PopoverContent, PopoverTrigger } from "./shadcn/popover";

export type SelectOption = {
  value: string;
  label: string;
  isDisabled?: boolean;
};

type BaseProps = {
  value: string | null;
  options: SelectOption[];
  placeholder?: string;
  disabled?: boolean;
  isLoading?: boolean;
  isClearable?: boolean;
  onChange: (value: string | null) => void;
  onBlur?: () => void;
  className?: string;
  formatCreateLabel?: (input: string) => string;
};

type CreatableProps = {
  isCreatable: true;
  onCreateOption: (value: string) => void;
};

type NonCreatableProps = {
  isCreatable?: false;
  onCreateOption?: never;
};

export type SelectProps = BaseProps & (CreatableProps | NonCreatableProps);

/** A searchable shadcn combobox; with `isCreatable`, typing a value that isn't listed offers to use it. */
export const Select: React.FC<SelectProps> = React.memo(
  ({
    value,
    options,
    placeholder,
    disabled,
    isLoading,
    isClearable = true,
    onChange,
    onBlur,
    className,
    isCreatable,
    formatCreateLabel = (input: string) => input,
    onCreateOption,
  }) => {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");

    const selected = value
      ? (options.find((option) => option.value === value) ?? {
          value,
          label: value,
        })
      : null;
    const query = search.trim();
    const canCreate =
      isCreatable &&
      query.length > 0 &&
      !options.some(
        (option) => option.label.toLowerCase() === query.toLowerCase(),
      );

    const close = () => {
      setOpen(false);
      setSearch("");
      onBlur?.();
    };
    const pick = (next: string) => {
      onChange(next);
      close();
    };

    return (
      <Popover
        open={open}
        onOpenChange={(next) => (next ? setOpen(true) : close())}
      >
        <div className={cn("relative flex", className)}>
          <PopoverTrigger asChild disabled={disabled}>
            <button
              type="button"
              role="combobox"
              aria-expanded={open}
              className="flex h-9 w-full min-w-0 cursor-pointer items-center justify-between gap-2 rounded-md border border-input bg-background px-3 text-sm shadow-xs transition-[color,box-shadow] outline-none hover:bg-accent/60 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span
                className={cn("truncate", !selected && "text-muted-foreground")}
              >
                {selected?.label ?? placeholder}
              </span>
              <span className="flex shrink-0 items-center gap-1 text-muted-foreground">
                {isLoading && <Loader2 className="size-4 animate-spin" />}
                <ChevronsUpDownIcon className="size-4 opacity-60" />
              </span>
            </button>
          </PopoverTrigger>
          {isClearable && selected && !disabled && (
            <button
              type="button"
              aria-label={t("common.clear")}
              onClick={() => onChange(null)}
              className="absolute end-8 top-1/2 grid size-5 -translate-y-1/2 cursor-pointer place-items-center rounded-sm text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <XIcon className="size-3.5" />
            </button>
          )}
        </div>
        <PopoverContent
          align="start"
          className="w-(--radix-popover-trigger-width) min-w-[240px] p-0"
        >
          <Command>
            <CommandInput
              value={search}
              onValueChange={setSearch}
              placeholder={placeholder}
            />
            <CommandList>
              {!canCreate && (
                <CommandEmpty>{t("common.noOptionsFound")}</CommandEmpty>
              )}
              <CommandGroup>
                {canCreate && (
                  <CommandItem
                    value={`__create__${query}`}
                    onSelect={() => {
                      onCreateOption?.(query);
                      close();
                    }}
                  >
                    <PlusIcon />
                    <span className="truncate">{formatCreateLabel(query)}</span>
                  </CommandItem>
                )}
                {options.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={option.label}
                    disabled={option.isDisabled}
                    onSelect={() => pick(option.value)}
                  >
                    <span className="flex-1 truncate">{option.label}</span>
                    {option.value === value && <CheckIcon />}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    );
  },
);

Select.displayName = "Select";
