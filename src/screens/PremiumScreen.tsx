import { useEffect, useState } from 'react';
import { Cherry, Heart, Sparkles } from 'lucide-react';
import type { Language } from '../data/cards';
import { premiumPlans, store, usesAppleStore, type PremiumProduct } from '../game/premium';
import { translate } from '../i18n/locales';

const plans = [
  { id: premiumPlans.monthly, tr: 'Aylık', en: 'Monthly', targetPrice: '₺29' },
  { id: premiumPlans.yearly, tr: 'Yıllık', en: 'Yearly', targetPrice: '₺199' },
];

export function PremiumScreen({ language, active, onEntitlement }: {
  language: Language;
  active: boolean;
  onEntitlement: (expiresAt: number) => void;
}) {
  const [products, setProducts] = useState<PremiumProduct[]>([]);
  const [loading, setLoading] = useState(usesAppleStore);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<'error' | 'pending' | 'empty'>();
  const l = (tr: string, en: string) => translate(language, tr, en);

  useEffect(() => {
    if (!usesAppleStore) return;
    let mounted = true;
    void store.products().then(result => {
      if (mounted) setProducts(result.products);
    }).catch(() => {}).finally(() => {
      if (mounted) setLoading(false);
    });
    return () => { mounted = false; };
  }, []);

  const handleStoreAction = async (id?: string) => {
    setBusy(true);
    setMessage(undefined);
    try {
      if (id) {
        const result = await store.purchase({ id });
        onEntitlement(result.expiresAt);
        if (result.pending) setMessage('pending');
      } else {
        const result = await store.restore();
        onEntitlement(result.expiresAt);
        if (result.expiresAt <= Date.now()) setMessage('empty');
      }
    } catch {
      setMessage('error');
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="min-h-0 flex-1 overflow-y-auto px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
      <section className="relative isolate overflow-hidden rounded-[30px] bg-gradient-to-br from-[#f9d5df] via-[#ffe6e8] to-[#fff1d4] px-6 py-6 text-center text-[#64213c]">
        <div aria-hidden="true" className="mx-auto mb-4 grid size-[68px] -rotate-6 place-items-center rounded-[24px] border-2 border-white bg-[#fff8ee] shadow-[0_8px_20px_#9c36582a]">
          <Cherry className="size-9 text-[#a32853]" strokeWidth={1.55} />
        </div>
        <Sparkles aria-hidden="true" className="absolute top-9 right-[23%] size-6 text-[#a32853]" strokeWidth={1.5} />
        <h1 className="text-[27px] leading-tight font-extrabold tracking-tight">33 DEEP Premium</h1>
        <p className="mx-auto mt-2 max-w-[29ch] text-sm leading-relaxed">
          {l('Bütün desteleri aç, sohbetin nereye gideceğine birlikte karar verin.', 'Unlock every deck and see where the conversation takes you.')}
        </p>
      </section>

      <p className="mt-4 flex items-start gap-2 px-1 text-sm leading-relaxed text-ink">
        <Heart aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-cherry" />
        {l('Klasik ve İlk Tanışma tamamen ücretsiz. Diğer destelerde ilk 6 kart ücretsiz.', 'Classic and First Impressions are completely free. Try the first 6 cards of every other deck for free.')}
      </p>
      {active ? (
        <div className="mt-4 rounded-2xl bg-powder-soft p-4 text-center text-sm font-bold text-cherry" role="status">
          {l('Premium üyeliğin aktif', 'Your Premium subscription is active')}
        </div>
      ) : (
        <div className="mt-4 grid gap-2">
          {plans.map(plan => {
            const product = products.find(item => item.id === plan.id);
            const price = product?.price ?? (!usesAppleStore ? plan.targetPrice : '');
            return (
              <button key={plan.id} type="button" disabled={busy || !product}
                onClick={() => void handleStoreAction(plan.id)}
                className={`flex min-h-[58px] items-center justify-between gap-2 rounded-2xl border px-4 text-left font-bold disabled:cursor-default ${plan.id === premiumPlans.yearly ? 'border-[#9b2b50] bg-[#9b2b50] text-white' : 'border-hairline bg-cream-card text-cherry'}`}>
                <span>{l(plan.tr, plan.en)}</span>
                <span className="tabular-nums">{price}</span>
              </button>
            );
          })}
        </div>
      )}
      {!active && (
        <p className="mt-3 text-center text-xs leading-relaxed text-ink-muted">
          {!usesAppleStore ? l('Türkiye için planlanan fiyatlar. Satın alma iOS mağazasında sunulur.', 'Planned prices for Türkiye. Purchases are available through the iOS App Store.')
            : loading ? l('App Store fiyatları yükleniyor…', 'Loading App Store prices…')
            : products.length === 0 ? l('Abonelikler şu anda App Store’da kullanılamıyor.', 'Subscriptions are currently unavailable in the App Store.')
            : l('Abonelik otomatik yenilenir. App Store hesabından iptal edebilirsin.', 'Subscriptions renew automatically. Cancel in your App Store account.')}
        </p>
      )}
      {message && <p role="status" className="mt-2 text-center text-xs font-semibold text-cherry">
        {message === 'pending' ? l('Satın alma Apple onayı bekliyor.', 'Your purchase is awaiting Apple approval.')
          : message === 'empty' ? l('Aktif abonelik bulunamadı.', 'No active subscription was found.')
          : l('İşlem tamamlanamadı. Tekrar deneyebilirsin.', 'The request could not be completed. Please try again.')}
      </p>}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 text-xs font-semibold text-cherry">
        {usesAppleStore && <button type="button" disabled={busy} onClick={() => void handleStoreAction()} className="min-h-11 underline disabled:opacity-60">{l('Satın alımları geri yükle', 'Restore purchases')}</button>}
        {active && <a className="inline-flex min-h-11 items-center underline" href="https://apps.apple.com/account/subscriptions" target="_blank" rel="noreferrer">{l('Aboneliği yönet', 'Manage subscription')}</a>}
        <a className="inline-flex min-h-11 items-center underline" href="https://ugurr123-ctrl.github.io/kart/privacy.html" target="_blank" rel="noreferrer">{l('Gizlilik', 'Privacy')}</a>
        <a className="inline-flex min-h-11 items-center underline" href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" target="_blank" rel="noreferrer">{l('Kullanım koşulları', 'Terms of use')}</a>
      </div>
    </main>
  );
}
