import React, { useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { Check, ChevronDown } from "lucide-react";
import { SUPPORTED_LANGUAGES } from "@/i18n";
import { cjkSubsetFont } from "@/lib/utils/cjkFont";
import { LanguageFlag } from "@/components/shared/LanguageFlag";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/shadcn/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/shadcn/popover";

interface AppLanguageMenuProps {
  /** The language the menus are in. */
  value: string;
  onChange: (code: string) => void;
}

/** Onboarding's app-language menu: a searchable list with flags. */
export const AppLanguageMenu: React.FC<AppLanguageMenuProps> = ({
  value,
  onChange,
}) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  const current =
    SUPPORTED_LANGUAGES.find((l) => l.code === value) ?? SUPPORTED_LANGUAGES[0];

  const pick = (code: string) => {
    if (code !== value) onChange(code);
    setOpen(false);
  };

  return (
    <div className="relative -me-[8px] shrink-0">
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            title={t("onboarding.welcome.appLanguage")}
            aria-label={t("onboarding.welcome.appLanguage")}
            className={`flex cursor-pointer items-center gap-[6px] rounded-lg px-[8px] py-[4px] text-small transition-colors hover:bg-wash hover:text-text focus:outline-none focus-visible:bg-wash focus-visible:text-text ${
              open ? "bg-wash text-text" : "text-ink-2"
            }`}
          >
            <LanguageFlag code={current.code} />
            <span>
              <Trans
                i18nKey="onboarding.welcome.menusIn"
                values={{ language: current.nativeName }}
                components={{
                  b: (
                    <b
                      lang={current.code}
                      className={`font-semibold text-text ${cjkSubsetFont(current.nativeName) ?? ""}`}
                    />
                  ),
                }}
              />
            </span>
            <ChevronDown
              size={14}
              aria-hidden="true"
              className={`transition-transform duration-200 ease-glide ${open ? "rotate-180" : ""}`}
            />
          </button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-[240px] p-0">
          <Command>
            <CommandInput placeholder={t("languagePicker.search")} />
            <CommandList className="max-h-[320px]">
              <CommandEmpty>{t("common.noOptionsFound")}</CommandEmpty>
              <CommandGroup>
                {SUPPORTED_LANGUAGES.map((l) => (
                  <CommandItem
                    key={l.code}
                    value={l.code}
                    keywords={[l.nativeName, l.name]}
                    onSelect={() => pick(l.code)}
                  >
                    <LanguageFlag code={l.code} />
                    <bdi
                      lang={l.code}
                      className={`flex-1 truncate ${l.code === value ? "font-semibold" : "font-medium"} ${cjkSubsetFont(l.nativeName) ?? ""}`}
                    >
                      {l.nativeName}
                    </bdi>
                    {l.code === value && (
                      <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
};
