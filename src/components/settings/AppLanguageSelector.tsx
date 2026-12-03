import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";
import { SettingContainer } from "../ui/SettingContainer";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "../ui/shadcn/command";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/shadcn/popover";
import {
  SUPPORTED_LANGUAGES,
  getSupportedLanguage,
  type SupportedLanguageCode,
} from "../../i18n";
import { useSettings } from "@/hooks/useSettings";
import { cjkSubsetFont } from "@/lib/utils/cjkFont";
import { LanguageFlag } from "@/components/shared/LanguageFlag";

interface AppLanguageSelectorProps {
  descriptionMode?: "inline" | "tooltip";
  grouped?: boolean;
}

/** The app's interface language, as a searchable list with flags. */
export const AppLanguageSelector: React.FC<AppLanguageSelectorProps> =
  React.memo(({ descriptionMode = "tooltip", grouped = false }) => {
    const { t, i18n } = useTranslation();
    const { settings, updateSetting } = useSettings();
    const [open, setOpen] = useState(false);

    const currentLanguage = (getSupportedLanguage(settings?.app_language) ||
      i18n.language) as SupportedLanguageCode;
    const current =
      SUPPORTED_LANGUAGES.find((lang) => lang.code === currentLanguage) ??
      SUPPORTED_LANGUAGES[0];

    const handleLanguageChange = (langCode: string) => {
      i18n.changeLanguage(langCode);
      updateSetting("app_language", langCode);
      setOpen(false);
    };

    return (
      <SettingContainer
        title={t("appLanguage.title")}
        description={t("appLanguage.description")}
        descriptionMode={descriptionMode}
        grouped={grouped}
      >
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              role="combobox"
              aria-expanded={open}
              aria-label={t("appLanguage.title")}
              className="flex h-9 w-full min-w-[200px] cursor-pointer items-center justify-between gap-2 rounded-md border border-input bg-background px-3 text-sm shadow-xs transition-[color,box-shadow] outline-none hover:bg-accent/60 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <span className="flex min-w-0 items-center gap-2">
                <LanguageFlag code={current.code} />
                <span
                  lang={current.code}
                  className={`truncate ${cjkSubsetFont(current.nativeName) ?? ""}`}
                >
                  {current.nativeName}
                </span>
              </span>
              <ChevronsUpDownIcon className="size-4 shrink-0 text-muted-foreground opacity-60" />
            </button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-[280px] p-0">
            <Command>
              <CommandInput placeholder={t("languagePicker.search")} />
              <CommandList>
                <CommandEmpty>{t("common.noOptionsFound")}</CommandEmpty>
                <CommandGroup>
                  {SUPPORTED_LANGUAGES.map((lang) => (
                    <CommandItem
                      key={lang.code}
                      value={lang.code}
                      keywords={[lang.nativeName, lang.name]}
                      onSelect={() => handleLanguageChange(lang.code)}
                    >
                      <LanguageFlag code={lang.code} />
                      <span className="flex min-w-0 flex-1 items-baseline gap-1.5">
                        <span
                          lang={lang.code}
                          className={`truncate ${cjkSubsetFont(lang.nativeName) ?? ""}`}
                        >
                          {lang.nativeName}
                        </span>
                        {lang.name !== lang.nativeName && (
                          <span className="truncate text-xs text-muted-foreground">
                            {lang.name}
                          </span>
                        )}
                      </span>
                      {lang.code === currentLanguage && <CheckIcon />}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </SettingContainer>
    );
  });

AppLanguageSelector.displayName = "AppLanguageSelector";
