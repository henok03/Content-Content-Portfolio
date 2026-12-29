import { creatorData } from '@/lib/creator-data';
import { useAppPreferences } from './AppProviders';

export default function MarqueeDivider() {
  const { language } = useAppPreferences();
  const repeated = [
    ...creatorData.brand.marqueeItems,
    ...creatorData.brand.marqueeItems,
  ];

  return (
    <div
      className="relative overflow-hidden bg-navy py-4 text-navy-fg transition-colors"
      aria-hidden="true"
    >
      <div className="editorial-marquee items-center">
        {[0, 1].map((groupIdx) => (
          <div
            key={groupIdx}
            className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
          >
            {repeated.map((item, idx) => (
              <div
                key={`${groupIdx}-${idx}`}
                className="flex items-center gap-8 sm:gap-12"
              >
                <span className="font-display text-sm font-bold tracking-[0.04em] text-white whitespace-nowrap sm:text-base">
                  {item[language]}
                </span>
                <span className="h-2 w-2 shrink-0 bg-cobalt" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
