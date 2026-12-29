import { useState } from 'react';
import { ArrowDownRight, Check,  } from 'lucide-react';
import {  motion } from 'motion/react';
import { creatorData, type PromotionPackage } from '@/lib/creator-data';
import { cn } from '@/lib/utils';
import { useAppPreferences } from './AppProviders';

interface PromotionPackagesSectionProps {
  onBookPackage: (pkg: PromotionPackage) => void;
}

function PackageCard({
  pkg,
  language,
  onBookPackage,
  indexLabel,
  delay = 0,
}: {
  pkg: PromotionPackage;
  language: 'en' | 'am';
  onBookPackage: (pkg: PromotionPackage) => void;
  indexLabel: string;
  delay?: number;
}) {
  const isRecommended = Boolean(pkg.recommended);

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.38, delay, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        'relative flex h-full flex-col justify-between p-6 transition-colors duration-200 sm:p-8',
        isRecommended
          ? 'bg-cobalt text-white'
          : 'border border-hairline bg-surface text-ink hover:border-cobalt'
      )}
    >
      <div>
        <div
          className={cn(
            'flex items-center justify-between gap-3 border-b pb-4',
            isRecommended ? 'border-white/25' : 'border-hairline'
          )}
        >
          <span
            className={cn(
              'font-mono text-xs font-medium tabular-nums',
              isRecommended ? 'text-white/85' : 'text-cobalt-ink'
            )}
          >
            {indexLabel} · {pkg.platformLabel}
          </span>
          {isRecommended && (
            <span className="text-xs font-bold text-white whitespace-nowrap shrink-0">
              {creatorData.packages.recommendedLabel[language]}
            </span>
          )}
        </div>

        <h3 className="mt-6 font-display text-2xl font-bold leading-tight tracking-[-0.02em] sm:text-[26px]">
          {pkg.name[language]}
        </h3>

        <p
          className={cn(
            'mt-2.5 font-mono text-xs tabular-nums',
            isRecommended ? 'text-white/85' : 'text-ink-muted'
          )}
        >
          {pkg.priceVisible
            ? pkg.priceLabel[language]
            : creatorData.packages.priceHiddenLabel[language]}
        </p>

        <p
          className={cn(
            'mt-5 text-sm leading-relaxed',
            isRecommended ? 'text-white/90' : 'text-ink-secondary'
          )}
        >
          {pkg.description[language]}
        </p>

        <div
          className={cn(
            'mt-7 border-t pt-5',
            isRecommended ? 'border-white/25' : 'border-hairline'
          )}
        >
          <p
            className={cn(
              'text-xs font-semibold',
              isRecommended ? 'text-white/80' : 'text-ink-muted'
            )}
          >
            {creatorData.packages.includesLabel[language]}
          </p>
          <ul className="mt-4 space-y-3">
            {pkg.includes.map((item) => (
              <li
                key={item.en}
                className={cn(
                  'flex items-start gap-2.5 text-sm leading-snug',
                  isRecommended ? 'text-white' : 'text-ink'
                )}
              >
                <Check
                  className={cn(
                    'mt-0.5 h-4 w-4 shrink-0',
                    isRecommended ? 'text-white' : 'text-cobalt-ink'
                  )}
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
                <span>{item[language]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onBookPackage(pkg)}
        className={cn(
          'mt-9 inline-flex min-h-[48px] w-full items-center justify-center gap-2 px-5 py-3 text-sm font-bold whitespace-nowrap transition-colors duration-200',
          isRecommended
            ? 'bg-white text-cobalt hover:bg-navy hover:text-white'
            : 'bg-cobalt text-white hover:bg-navy'
        )}
      >
        <span>{creatorData.packages.bookButton[language]}</span>
        <ArrowDownRight className="h-4 w-4" strokeWidth={2} />
      </button>
    </motion.article>
  );
}

export default function PromotionPackagesSection({
  onBookPackage,
}: PromotionPackagesSectionProps) {
  const { language } = useAppPreferences();
 

  const primaryPackages = creatorData.packages.list.slice(0, 3);
 

  return (
    <section
      id="packages"
      className="scroll-mt-20 border-t border-hairline bg-canvas-alt py-16 transition-colors sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="grid grid-cols-1 gap-6 border-b-2 border-hairline-strong pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-2.5 w-2.5 bg-cobalt" />
              <p className="text-sm font-semibold tracking-wide text-cobalt-ink">
                {creatorData.packages.eyebrow[language]}
              </p>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.4vw,3.9rem)] font-bold leading-[1.0] tracking-[-0.035em] text-ink [text-wrap:balance]">
              {creatorData.packages.heading[language]}
            </h2>
          </div>
          <p className="max-w-[46ch] text-base leading-[1.68] text-ink-secondary lg:col-span-5 lg:justify-self-end">
            {creatorData.packages.lead[language]}
          </p>
        </div>

        {/* 3 Primary Flagship Packages */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {primaryPackages.map((pkg, idx) => (
            <div
              key={pkg.id}
              className={cn(idx === 2 && 'md:col-span-2 lg:col-span-1')}
            >
              <PackageCard
                pkg={pkg}
                language={language}
                onBookPackage={onBookPackage}
                indexLabel={`0${idx + 1}`}
                delay={idx * 0.05}
              />
            </div>
          ))}
        </div>

        {/* Expandable 3 Secondary Packages */}
       
      </div>
    </section>
  );
}
