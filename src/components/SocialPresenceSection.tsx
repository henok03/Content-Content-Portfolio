import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { creatorData } from '@/lib/creator-data';
import { useAppPreferences } from './AppProviders';
import EditorialImage from './EditorialImage';
import PlatformIcon from './PlatformIcon';

export default function SocialPresenceSection() {
  const { language } = useAppPreferences();

  return (
    <section
      id="platforms"
      className="scroll-mt-20 border-t border-hairline bg-canvas-alt py-16 transition-colors sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-2.5 w-2.5 bg-cobalt" />
              <p className="text-sm font-semibold tracking-wide text-cobalt-ink">
                {creatorData.platforms.eyebrow[language]}
              </p>
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,4.2vw,3.8rem)] font-bold leading-[1.02] tracking-[-0.035em] text-ink [text-wrap:balance]">
              {creatorData.platforms.heading[language]}
            </h2>
          </div>

          <p className="max-w-[44ch] text-xs leading-relaxed text-ink-muted lg:col-span-5 lg:justify-self-end lg:text-right">
            {creatorData.platforms.disclaimer[language]}
          </p>
        </div>

        {/* Full-Width Horizontal Editorial Roster Rows */}
        <div className="border-t-2 border-hairline-strong">
          {creatorData.platforms.list.map((platform, idx) => (
            <motion.article
              key={platform.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group grid grid-cols-1 items-center gap-5 border-b border-hairline py-7 transition-colors hover:bg-surface sm:px-6 sm:py-8 lg:grid-cols-12 lg:gap-8"
            >
              {/* Index + Avatar + Platform Name */}
              <div className="flex items-center gap-5 lg:col-span-4">
                <span className="hidden font-mono text-xs tabular-nums text-cobalt-ink sm:inline">
                  0{idx + 1}
                </span>
                <div className="h-16 w-16 shrink-0 overflow-hidden bg-navy">
                  <EditorialImage
                    src={platform.avatar}
                    alt={`${creatorData.brand.name} ${platform.name}`}
                    fallbackTitle={platform.name}
                    sizes="64px"
                    className="h-full w-full"
                    imgClassName="object-[50%_20%] group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-ink">
                    <PlatformIcon
                      id={platform.id}
                      className="h-4 w-4 text-cobalt-ink"
                    />
                    <h3 className="font-display text-2xl font-bold tracking-tight">
                      {platform.name}
                    </h3>
                  </div>
                  <p className="mt-0.5 truncate font-mono text-xs text-ink-muted">
                    {platform.handle}
                  </p>
                </div>
              </div>

              {/* Oversized Reference Follower Count */}
              <div className="lg:col-span-3">
                <p className="font-display text-4xl font-bold leading-none tracking-[-0.04em] tabular-nums text-ink sm:text-5xl">
                  {platform.referenceCount}
                </p>
                <p className="mt-1.5 text-xs text-ink-muted">
                  {platform.metricLabel[language]} ·{' '}
                  {platform.verificationNote[language]}
                </p>
              </div>

              {/* Editorial Summary */}
              <div className="lg:col-span-3">
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {platform.contentFocus[language]}
                </p>
                <p className="mt-1.5 text-xs font-medium text-ink">
                  {platform.secondaryValue[language]}
                </p>
              </div>

              {/* Sharp Editorial Action Button */}
              <div className="lg:col-span-2 lg:flex lg:justify-end">
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 border border-hairline-strong bg-transparent px-5 py-2.5 text-sm font-semibold text-ink whitespace-nowrap transition-colors duration-200 hover:border-cobalt hover:bg-cobalt hover:text-white sm:w-auto"
                >
                  <span>{creatorData.platforms.visitButton[language]}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
