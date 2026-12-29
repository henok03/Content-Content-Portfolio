import { motion } from 'motion/react';
import { creatorData } from '@/lib/creator-data';
import { useAppPreferences } from './AppProviders';
import EditorialImage from './EditorialImage';

export default function AboutSection() {
  const { language } = useAppPreferences();

  return (
    <section
      id="about"
      className="scroll-mt-20 bg-canvas py-16 transition-colors sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Top Asymmetric Magazine Headline Spread */}
        <div className="grid grid-cols-1 gap-8 border-b-2 border-hairline-strong pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-2.5 w-2.5 bg-cobalt" />
              <p className="text-sm font-semibold tracking-wide text-cobalt-ink">
                {creatorData.about.eyebrow[language]}
              </p>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.3rem,4.6vw,4.1rem)] font-bold leading-[1.0] tracking-[-0.035em] text-ink [text-wrap:balance]">
              {creatorData.about.heading[language]}
            </h2>
          </div>

          <p className="max-w-[42ch] text-base leading-[1.68] text-ink-secondary lg:col-span-4 lg:pb-1">
            {creatorData.about.lead[language]}
          </p>
        </div>

        {/* Full-Width Horizontal Feature Photo + Geometric Caption */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="relative overflow-hidden bg-navy lg:col-span-7">
            <EditorialImage
              src={creatorData.brand.aboutPhoto}
              alt={creatorData.brand.aboutPhotoAlt}
              fallbackTitle="The Lofty Show Studio"
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="aspect-[16/10] w-full"
              imgClassName="hover:scale-[1.02]"
            />
            <div className="flex items-center justify-between gap-4 border-t border-hairline bg-surface px-5 py-3 text-xs text-ink-muted">
              <span className="truncate">
                {creatorData.brand.aboutPhotoCaption[language]}
              </span>
              <span aria-hidden="true" className="font-mono text-cobalt-ink">
                01 / 04
              </span>
            </div>
          </div>

          {/* Right Highlight Stat / Role Callout Column */}
          <div className="flex flex-col justify-between border-t-2 border-cobalt bg-surface p-6 sm:p-9 lg:col-span-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-cobalt-ink">
                {creatorData.brand.quickHighlights[1].label[language]}
              </p>
              <p className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
                {creatorData.brand.quickHighlights[1].value}
              </p>
              <p className="mt-3 text-base leading-relaxed text-ink-secondary">
                {creatorData.about.chapters[0].body[language]}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-hairline pt-6 sm:grid-cols-2 sm:gap-6">
              <div>
                <p className="text-xs text-ink-muted">
                  {creatorData.brand.quickHighlights[2].label[language]}
                </p>
                <p className="mt-1 font-display text-sm font-bold text-ink">
                  {creatorData.brand.quickHighlights[2].value}
                </p>
              </div>
              <div className="min-w-0">
                <p className="text-xs text-ink-muted">
                  {creatorData.brand.quickHighlights[3].label[language]}
                </p>
                <p className="mt-1 break-all font-mono text-xs font-medium text-cobalt-ink sm:truncate">
                  {creatorData.brand.email}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 2×2 Editorial Column Grid for All 4 Chapters */}
        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
          {creatorData.about.chapters.map((chapter, idx) => (
            <motion.article
              key={chapter.index}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="border-t-2 border-hairline-strong pt-5 transition-colors hover:border-cobalt"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-xs font-medium tabular-nums text-cobalt-ink">
                  {chapter.index}
                </span>
                <span className="text-xs text-ink-muted">
                  {chapter.statusNote[language]}
                </span>
              </div>
              <h3 className="mt-3 font-display text-xl font-bold leading-snug tracking-tight text-ink">
                {chapter.title[language]}
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-ink-secondary">
                {chapter.body[language]}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
