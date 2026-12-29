import { ArrowDownRight } from 'lucide-react';
import { creatorData } from '@/lib/creator-data';
import { cn } from '@/lib/utils';
import { useAppPreferences } from './AppProviders';
import PlatformIcon from './PlatformIcon';

export interface BrandPartner {
  id: string;
  name: string;
  /** Optional logo URL (PNG/SVG) */
  logo?: string;
  /** Optional website or campaign link */
  url?: string;
  /** Optional short industry/category tag */
  category?: {
    en: string;
    am: string;
  };
}

interface SponsoredTikTokSectionProps {
  onBookClick?: () => void;
  brands?: BrandPartner[];
}

// Replace with your real brand data or import from '@/lib/brands'
const DEFAULT_BRANDS: BrandPartner[] = [
  { id: 'brand-1', name: 'Brand One', category: { en: 'Tech', am: 'ቴክኖሎጂ' } },
  { id: 'brand-2', name: 'Brand Two', category: { en: 'Telecom', am: 'ቴሌኮም' } },
  { id: 'brand-3', name: 'Brand Three', category: { en: 'Fintech', am: 'ፊንቴክ' } },
  { id: 'brand-4', name: 'Brand Four', category: { en: 'Lifestyle', am: 'ላይፍስታይል' } },
  { id: 'brand-5', name: 'Brand Five', category: { en: 'Beverage', am: 'መጠጥ' } },
  { id: 'brand-6', name: 'Brand Six', category: { en: 'E-Commerce', am: 'ኢ-ኮሜርስ' } },
];

export default function SponsoredTikTokSection({
  onBookClick,
  brands = DEFAULT_BRANDS,
}: SponsoredTikTokSectionProps) {
  const { language } = useAppPreferences();

  if (brands.length === 0) {
    return null;
  }

  // Duplicate the list once so the CSS marquee loops seamlessly
  const marqueeItems = [...brands, ...brands];

  return (
    <section
      id="sponsored"
      className="scroll-mt-20 overflow-hidden border-t border-hairline bg-canvas py-14 transition-colors sm:py-24 lg:py-28"
    >
      {/* Clean Editorial Header */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 border-b-2 border-hairline-strong pb-6 sm:flex-row sm:items-end sm:justify-between sm:pb-8">
          <div className="max-w-xl">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 bg-cobalt" />
              <PlatformIcon
                id="tiktok"
                className="h-3.5 w-3.5 shrink-0 text-cobalt-ink"
              />
              <p className="text-xs font-semibold tracking-wide text-cobalt-ink sm:text-sm">
                {creatorData.sponsoredTikTok.eyebrow[language]}
              </p>
            </div>
            <h2 className="mt-2.5 font-display text-[1.9rem] font-bold leading-[1.06] tracking-[-0.03em] text-ink sm:mt-3 sm:text-[2.6rem] lg:text-[3.2rem]">
              {language === 'am' ? 'አብረውን የሰሩ ብራንዶች' : 'Brands I’ve Worked With'}
            </h2>
            <p className="mt-2.5 max-w-[46ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
              {creatorData.sponsoredTikTok.lead[language]}
            </p>
          </div>

          {onBookClick && (
            <button
              type="button"
              onClick={onBookClick}
              className="group inline-flex min-h-[40px] shrink-0 items-center gap-1.5 self-start text-xs font-bold text-cobalt-ink whitespace-nowrap transition-colors hover:text-ink sm:self-auto"
            >
              <span>{creatorData.sponsoredTikTok.emptyCta[language]}</span>
              <ArrowDownRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          )}
        </div>
      </div>

      {/* Infinite Brand Marquee */}
      <div
        className="group relative mt-10 w-full overflow-hidden py-4 sm:mt-14"
        aria-label={language === 'am' ? 'የብራንድ አጋሮች' : 'Brand partners'}
      >
        {/* Subtle edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-canvas to-transparent sm:w-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-canvas to-transparent sm:w-28"
        />

        <div className="flex w-max animate-marquee items-center gap-4 hover:[animation-play-state:paused] sm:gap-6">
          {marqueeItems.map((brand, idx) => {
            const isDuplicate = idx >= brands.length;

            const content = (
              <div
                className={cn(
                  'flex h-20 min-w-[180px] items-center justify-center gap-3 border border-hairline bg-surface px-7 transition-colors duration-200 sm:h-24 sm:min-w-[220px] sm:px-9',
                  'hover:border-cobalt'
                )}
              >
                {brand.logo ? (
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    className="max-h-9 w-auto object-contain grayscale opacity-80 transition-all duration-200 hover:grayscale-0 hover:opacity-100 sm:max-h-11"
                  />
                ) : (
                  <div className="flex flex-col items-center text-center">
                    <span className="font-display text-lg font-bold tracking-tight text-ink sm:text-xl">
                      {brand.name}
                    </span>
                    {brand.category && (
                      <span className="mt-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-ink-muted">
                        {brand.category[language]}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );

            if (brand.url) {
              return (
                <a
                  key={`${brand.id}-${idx}`}
                  href={brand.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-hidden={isDuplicate}
                  tabIndex={isDuplicate ? -1 : 0}
                  className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt"
                >
                  {content}
                </a>
              );
            }

            return (
              <div
                key={`${brand.id}-${idx}`}
                aria-hidden={isDuplicate}
                className="shrink-0"
              >
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}