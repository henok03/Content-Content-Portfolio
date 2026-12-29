import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { creatorData } from '@/lib/creator-data';
import { useAppPreferences } from './AppProviders';
import EditorialImage from './EditorialImage';
import PlatformIcon from './PlatformIcon';

interface HeroSectionProps {
  onWorkClick: () => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

export default function HeroSection({ onWorkClick }: HeroSectionProps) {
  const { language } = useAppPreferences();

  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b-[3px] border-cobalt bg-[#0e1b46] pt-16 text-white dark:bg-[#08102e]"
    >
      {/* Subtle Broadcast-Studio Lighting Depth (Cobalt Glow Behind Portrait) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_42%,rgba(36,71,232,0.34),transparent_56%)] lg:bg-[radial-gradient(circle_at_74%_48%,rgba(36,71,232,0.38),transparent_52%)]"
      />

      {/* Subtle Architectural Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      <div className="relative mx-auto max-w-[1440px] lg:min-h-[610px] xl:min-h-[650px]">
        <div className="flex flex-col lg:min-h-[610px] lg:flex-row lg:items-stretch xl:min-h-[650px]">
          {/* Integrated Portrait — Top focal stage on mobile, seamless right stage on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="relative order-1 h-[330px] w-full overflow-hidden sm:h-[400px] lg:order-2 lg:h-auto lg:w-[48%]"
          >
            <EditorialImage
              src={creatorData.brand.heroPortrait}
              alt={creatorData.brand.heroPortraitAlt}
              fallbackTitle={creatorData.brand.name}
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="h-full w-full bg-transparent"
              imgClassName="object-[50%_18%] object-cover"
            />

            {/* Bottom Dissolve into Navy Canvas (Seamless Integration on Mobile & Tablet) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0e1b46] via-[#0e1b46]/55 to-transparent dark:from-[#08102e] dark:via-[#08102e]/55 lg:h-28"
            />

            {/* Left Edge Dissolve into Navy Canvas on Desktop (Text & Portrait Unite Seamlessly) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-44 bg-gradient-to-r from-[#0e1b46] via-[#0e1b46]/65 to-transparent dark:from-[#08102e] dark:via-[#08102e]/65 lg:block"
            />

            {/* Subtle Top Edge Shadow for Clean Separation Beneath Navbar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0e1b46]/50 to-transparent dark:from-[#08102e]/50"
            />
          </motion.div>

          {/* Editorial Content Column — Balanced, Refined Hierarchy */}
          <div className="relative z-10 order-2 -mt-6 flex flex-1 flex-col justify-center px-5 pb-12 pt-2 sm:px-8 sm:pb-14 lg:order-1 lg:mt-0 lg:w-[52%] lg:px-12 lg:py-16 xl:pr-8">
            {/* Identity Kicker */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
              className="flex items-center gap-2.5"
            >
              <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-cobalt sm:h-2.5 sm:w-2.5" />
              <p className="text-xs font-semibold tracking-[0.04em] text-[#9db6ff] sm:text-sm">
                {creatorData.brand.originLabel[language]}
              </p>
            </motion.div>

            {/* Refined, Proportional Headline (Never Overwhelms Mobile) */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: EASE_EDITORIAL }}
              className="mt-3 font-display text-[2.35rem] font-bold leading-[1.02] tracking-[-0.035em] text-white sm:mt-4 sm:text-[3.4rem] lg:text-[4.25rem] xl:text-[4.9rem]"
            >
              {creatorData.brand.name}
            </motion.h1>

            {/* Professional Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: EASE_EDITORIAL }}
              className="mt-2.5 text-sm font-semibold tracking-wide text-white/90 sm:mt-3 sm:text-base"
            >
              {creatorData.brand.roleLine[language]}
            </motion.p>

            {/* Royal Blue Rule */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.45, delay: 0.18, ease: EASE_EDITORIAL }}
              className="mt-5 h-[2px] w-14 origin-left bg-cobalt sm:mt-6 sm:w-16"
            />

            {/* Short Compelling Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: EASE_EDITORIAL }}
              className="mt-5 max-w-[46ch] text-sm leading-[1.7] text-white/78 sm:text-base sm:leading-[1.72] lg:text-[17px]"
            >
              {creatorData.brand.shortIntro[language]}
            </motion.p>

            {/* Two Clear, Mobile-Friendly CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28, ease: EASE_EDITORIAL }}
              className="mt-7 flex w-full flex-col gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
            >
              <a
                href="#content"
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-cobalt px-7 py-3 text-sm font-bold text-white whitespace-nowrap transition-colors duration-200 hover:bg-white hover:text-[#0e1b46] sm:w-auto sm:px-8"
              >
                <span>{creatorData.hero.viewMyWork[language]}</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  strokeWidth={2.25}
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={onWorkClick}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border border-white/35 bg-transparent px-7 py-3 text-sm font-bold text-white whitespace-nowrap transition-colors duration-200 hover:border-white hover:bg-white hover:text-[#0e1b46] sm:w-auto sm:px-8"
              >
                <span>{creatorData.hero.bookPromotion[language]}</span>
              </button>
            </motion.div>

            {/* Quiet Official Channel Links (No Follower Statistics) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.36, ease: EASE_EDITORIAL }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-5 sm:mt-10 sm:pt-6"
            >
              {creatorData.platforms.list.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 transition-colors hover:text-white sm:text-[13px]"
                >
                  <PlatformIcon
                    id={platform.id}
                    className="h-3.5 w-3.5 text-[#9db6ff] transition-colors group-hover:text-white"
                  />
                  <span>{platform.name}</span>
                  <ArrowUpRight
                    className="h-3 w-3 text-white/50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
