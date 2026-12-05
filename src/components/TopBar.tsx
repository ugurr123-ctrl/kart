import { ArrowLeft, Globe2 } from 'lucide-react';
import { LANGUAGES, isLanguage, translate } from '../i18n/locales';
import type { Language } from '../data/cards';
import { BrandLogo } from './BrandLogo';

interface LanguageToggleProps {
  language: Language;
  onChange: (lang: Language) => void;
}

export function LanguageToggle({ language, onChange }: LanguageToggleProps) {
  return (
    <label className="inline-flex h-11 shrink-0 items-center gap-1 rounded-xl border border-hairline bg-cream-card px-2 text-ink">
      <Globe2 className="h-4 w-4" aria-hidden="true" />
      <select
        aria-label={translate(language, 'Dil', 'Language')}
        className="h-full max-w-[92px] bg-transparent text-xs font-bold text-cherry"
        value={language}
        onChange={(event) => { if (isLanguage(event.target.value)) onChange(event.target.value); }}
      >
        {LANGUAGES.map(({ code, name }) => <option key={code} value={code}>{name}</option>)}
      </select>
    </label>
  );
}

interface TopBarProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onBrandClick?: () => void;
  backButton?: {
    label: string;
    onClick: () => void;
  };
  centerContent?: React.ReactNode;
}

export function TopBar({
  language,
  onChangeLanguage,
  onBrandClick,
  backButton,
  centerContent,
}: TopBarProps) {
  return (
    <header className="z-30 flex h-14 shrink-0 items-center justify-between gap-2 bg-cream px-5">
      <div className="flex min-w-[44px] items-center">
        {backButton ? (
          <button
            type="button"
            onClick={backButton.onClick}
            aria-label={backButton.label}
            className="-ml-2 inline-flex h-11 min-w-[44px] items-center justify-center rounded-xl text-ink transition-colors duration-150 hover:bg-powder-soft active:scale-[0.97]"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={2} />
          </button>
        ) : (
          <button
            type="button"
            onClick={onBrandClick}
            aria-label="33 DEEP."
            className="inline-flex h-11 items-center whitespace-nowrap text-left transition-opacity duration-150 hover:opacity-85 active:scale-[0.98]"
          >
            <BrandLogo />
          </button>
        )}
      </div>

      {centerContent ? (
        <div className="flex min-w-0 flex-1 items-center justify-center px-1">
          {centerContent}
        </div>
      ) : null}

      <div className="flex shrink-0 items-center">
        <LanguageToggle language={language} onChange={onChangeLanguage} />
      </div>
    </header>
  );
}
