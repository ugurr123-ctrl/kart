import { ArrowLeft } from 'lucide-react';
import type { Language } from '../data/cards';

interface LanguageToggleProps {
  language: Language;
  onChange: (lang: Language) => void;
}

export function LanguageToggle({ language, onChange }: LanguageToggleProps) {
  return (
    <div
      className="inline-flex h-11 shrink-0 items-center rounded-xl border border-hairline bg-cream-card p-1"
      role="group"
      aria-label="Language"
    >
      <button
        type="button"
        onClick={() => onChange('tr')}
        aria-pressed={language === 'tr'}
        className={`flex h-9 min-w-[40px] items-center justify-center rounded-lg px-2.5 text-xs font-bold tracking-wide whitespace-nowrap transition-colors duration-150 ${
          language === 'tr'
            ? 'bg-cherry text-cream'
            : 'text-ink-muted hover:text-ink'
        }`}
      >
        TR
      </button>
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={language === 'en'}
        className={`flex h-9 min-w-[40px] items-center justify-center rounded-lg px-2.5 text-xs font-bold tracking-wide whitespace-nowrap transition-colors duration-150 ${
          language === 'en'
            ? 'bg-cherry text-cream'
            : 'text-ink-muted hover:text-ink'
        }`}
      >
        EN
      </button>
    </div>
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
            className="inline-flex h-11 items-center whitespace-nowrap text-left text-[19px] font-extrabold tracking-[-0.03em] text-ink transition-opacity duration-150 hover:opacity-80"
          >
            <span>33 DEEP</span>
            <span className="text-cherry">.</span>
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
