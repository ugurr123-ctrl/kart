import { Bookmark, Compass, Home } from 'lucide-react';
import type { TranslationBundle } from '../i18n/translations';
import { translate, type Language } from '../i18n/locales';

export type MainTab = 'home' | 'explore' | 'saved';

interface BottomNavProps {
  language: Language;
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
  savedCount: number;
  t: TranslationBundle;
}

export function BottomNav({ language, activeTab, onSelectTab, savedCount, t }: BottomNavProps) {
  const items: Array<{
    id: MainTab;
    label: string;
    Icon: typeof Home;
    count?: number;
  }> = [
    { id: 'home', label: t.nav.home, Icon: Home },
    { id: 'explore', label: t.nav.explore, Icon: Compass },
    { id: 'saved', label: t.nav.saved, Icon: Bookmark, count: savedCount },
  ];

  return (
    <nav
      aria-label={translate(language, 'Ana menü', 'Main menu')}
      className="z-30 shrink-0 border-t border-hairline bg-cream px-2 pb-[max(0.25rem,env(safe-area-inset-bottom))]"
    >
      <div className="grid h-14 grid-cols-3 items-center">
        {items.map(({ id, label, Icon, count }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex h-full min-h-[48px] flex-col items-center justify-center gap-1 px-1 transition-colors duration-150 ${
                isActive ? 'text-cherry' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {isActive ? (
                <span
                  aria-hidden="true"
                  className="absolute top-0 h-[2.5px] w-8 rounded-b-full bg-cherry"
                />
              ) : null}
              <span className="relative inline-flex items-center justify-center">
                <Icon
                  className="h-[21px] w-[21px]"
                  strokeWidth={isActive ? 2.25 : 1.85}
                  fill={id === 'saved' && isActive ? 'currentColor' : 'none'}
                />
              </span>
              <span className="flex items-center gap-1 whitespace-nowrap text-[11px] font-semibold tracking-tight">
                <span>{label}</span>
                {typeof count === 'number' && count > 0 ? (
                  <span className="tabular-nums opacity-75">({count})</span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
