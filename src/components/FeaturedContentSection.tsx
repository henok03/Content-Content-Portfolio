import {
  useCallback,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent,
  type TouchEvent,
} from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Play } from 'lucide-react';
import {
  creatorData,
  type ContentCategoryKey,
  type VideoItem,
} from '@/lib/creator-data';
import { cn } from '@/lib/utils';
import { useAppPreferences } from './AppProviders';
import EditorialImage from './EditorialImage';
import PlatformIcon from './PlatformIcon';

const DESKTOP_MQ = '(min-width: 1024px)';
const TABLET_MQ = '(min-width: 640px)';

function subscribeViewport(callback: () => void) {
  const desktop = window.matchMedia(DESKTOP_MQ);
  const tablet = window.matchMedia(TABLET_MQ);
  desktop.addEventListener('change', callback);
  tablet.addEventListener('change', callback);
  return () => {
    desktop.removeEventListener('change', callback);
    tablet.removeEventListener('change', callback);
  };
}

function getVisiblePerViewSnapshot(): number {
  if (window.matchMedia(DESKTOP_MQ).matches) return 3;
  if (window.matchMedia(TABLET_MQ).matches) return 2;
  return 1;
}

function getServerSnapshot(): number {
  return 3;
}

function getPlatformIconId(platform: VideoItem['platform']) {
  if (platform === 'YouTube') return 'youtube' as const;
  if (platform === 'Instagram') return 'instagram' as const;
  return 'tiktok' as const;
}

export default function FeaturedContentSection() {
  const { language } = useAppPreferences();
  const [activeCategory, setActiveCategory] = useState<ContentCategoryKey>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const dragLockedHorizontal = useRef<boolean>(false);
  const didSwipeRef = useRef<boolean>(false);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  const visiblePerView = useSyncExternalStore(
    subscribeViewport,
    getVisiblePerViewSnapshot,
    getServerSnapshot
  );

  const filteredVideos = useMemo(() => {
    const allVideos: readonly VideoItem[] = creatorData.content.videos;
    if (activeCategory === 'all') return allVideos;
    return allVideos.filter(
      (video) =>
        video.seriesKey === activeCategory || video.tagKeys.includes(activeCategory)
    );
  }, [activeCategory]);

  const totalVideos = filteredVideos.length;
  const maxIndex = Math.max(0, totalVideos - visiblePerView);
  const safeIndex = Math.min(currentIndex, maxIndex);
  const totalStops = maxIndex + 1;

  const canGoPrev = safeIndex > 0;
  const canGoNext = safeIndex < maxIndex;

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => Math.max(0, Math.min(prev, maxIndex) - 1));
  }, [maxIndex]);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => Math.min(maxIndex, Math.min(prev, maxIndex) + 1));
  }, [maxIndex]);

  const goToIndex = useCallback(
    (index: number) => {
      setCurrentIndex(Math.max(0, Math.min(index, maxIndex)));
    },
    [maxIndex]
  );

  const handleCategoryChange = (category: ContentCategoryKey) => {
    setActiveCategory(category);
    setCurrentIndex(0);
    setDragOffsetPx(0);
    setIsDragging(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1 || maxIndex === 0) return;
    touchStartX.current = event.touches[0].clientX;
    touchStartY.current = event.touches[0].clientY;
    dragLockedHorizontal.current = false;
    didSwipeRef.current = false;
  };

  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = event.touches[0].clientX - touchStartX.current;
    const dy = event.touches[0].clientY - touchStartY.current;

    if (!dragLockedHorizontal.current) {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        dragLockedHorizontal.current = true;
        setIsDragging(true);
      } else if (Math.abs(dy) > 10) {
        touchStartX.current = null;
        touchStartY.current = null;
        return;
      } else {
        return;
      }
    }

    // Apply light resistance past carousel edges
    let clampedDx = dx;
    if ((safeIndex === 0 && dx > 0) || (safeIndex === maxIndex && dx < 0)) {
      clampedDx = dx * 0.28;
    }
    setDragOffsetPx(clampedDx);
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null) return;
    const width = viewportRef.current?.offsetWidth ?? 360;
    const threshold = Math.min(60, width * 0.16);

    if (dragLockedHorizontal.current) {
      if (dragOffsetPx <= -threshold && canGoNext) {
        didSwipeRef.current = true;
        goNext();
      } else if (dragOffsetPx >= threshold && canGoPrev) {
        didSwipeRef.current = true;
        goPrev();
      } else if (Math.abs(dragOffsetPx) > 12) {
        didSwipeRef.current = true;
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
    dragLockedHorizontal.current = false;
    setIsDragging(false);
    setDragOffsetPx(0);
  };

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (didSwipeRef.current) {
      event.preventDefault();
      didSwipeRef.current = false;
    }
  };

  const rangeStart = totalVideos === 0 ? 0 : safeIndex + 1;
  const rangeEnd = Math.min(totalVideos, safeIndex + visiblePerView);

  return (
    <section
      id="content"
      className="scroll-mt-20 border-t border-hairline bg-canvas py-16 transition-colors sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        {/* Section Header + Category Filters + Desktop Navigation Arrows */}
        <div className="flex flex-col gap-6 border-b-2 border-hairline-strong pb-7 sm:pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 bg-cobalt" />
              <p className="text-xs font-semibold tracking-wide text-cobalt-ink sm:text-sm">
                {creatorData.content.eyebrow[language]}
              </p>
            </div>
            <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.5rem)] font-bold leading-[1.03] tracking-[-0.035em] text-ink [text-wrap:balance] sm:mt-4">
              {creatorData.content.heading[language]}
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 lg:flex-nowrap lg:justify-end">
            <div
              role="tablist"
              aria-label={creatorData.content.eyebrow[language]}
              className="flex flex-wrap items-center gap-1.5"
            >
              {creatorData.content.categories.map((category) => {
                const isActive = activeCategory === category.key;
                return (
                  <button
                    key={category.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(category.key)}
                    className={cn(
                      'min-h-[38px] px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-200',
                      isActive
                        ? 'bg-cobalt text-white'
                        : 'border border-hairline bg-surface text-ink-secondary hover:border-cobalt hover:text-ink'
                    )}
                  >
                    {category.label[language]}
                  </button>
                );
              })}
            </div>

            {/* Header Left/Right Arrows (Desktop & Tablet) */}
            {totalVideos > 0 && (
              <div className="hidden shrink-0 items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={!canGoPrev}
                  aria-label={creatorData.content.prevSlide[language]}
                  className={cn(
                    'inline-flex h-11 w-11 items-center justify-center border transition-colors duration-200',
                    canGoPrev
                      ? 'border-hairline-strong bg-surface text-ink hover:border-cobalt hover:bg-cobalt hover:text-white'
                      : 'cursor-not-allowed border-hairline bg-transparent text-ink-muted/45'
                  )}
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={2} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={!canGoNext}
                  aria-label={creatorData.content.nextSlide[language]}
                  className={cn(
                    'inline-flex h-11 w-11 items-center justify-center border transition-colors duration-200',
                    canGoNext
                      ? 'border-hairline-strong bg-surface text-ink hover:border-cobalt hover:bg-cobalt hover:text-white'
                      : 'cursor-not-allowed border-hairline bg-transparent text-ink-muted/45'
                  )}
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={2} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Horizontal Carousel Track (1 mobile · 2 tablet · 3 desktop) */}
        {totalVideos === 0 ? (
          <div className="mt-10 border border-hairline bg-surface px-6 py-14 text-center">
            <p className="text-sm text-ink-secondary">
              {creatorData.content.emptyState[language]}
            </p>
          </div>
        ) : (
          <div className="mt-8 sm:mt-10">
            <div
              ref={viewportRef}
              role="region"
              aria-roledescription="carousel"
              aria-label={creatorData.content.eyebrow[language]}
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={handleTouchEnd}
              className="overflow-hidden touch-pan-y focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <div className="-mx-2.5 sm:-mx-3">
                <div
                  className={cn(
                    'flex will-change-transform',
                    !isDragging &&
                      'transition-transform duration-[460ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
                  )}
                  style={{
                    transform: `translate3d(calc(-${(safeIndex * 100) / visiblePerView}% + ${dragOffsetPx}px), 0, 0)`,
                  }}
                >
                  {filteredVideos.map((video, idx) => (
                    <article
                      key={video.id}
                      aria-hidden={
                        idx < safeIndex || idx >= safeIndex + visiblePerView
                      }
                      className="w-full shrink-0 px-2.5 sm:w-1/2 sm:px-3 lg:w-1/3"
                    >
                      <div className="group flex h-full flex-col border border-hairline bg-surface transition-colors duration-200 hover:border-cobalt">
                        {/* Uniform 16:9 Video Thumbnail Link */}
                        <a
                          href={video.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={handleLinkClick}
                          tabIndex={
                            idx < safeIndex || idx >= safeIndex + visiblePerView
                              ? -1
                              : 0
                          }
                          aria-label={`${creatorData.content.watchOn[language]} ${video.platform}: ${video.title[language]}`}
                          className="relative block aspect-[16/9] w-full overflow-hidden bg-navy focus-visible:outline-offset-[-3px]"
                        >
                          <EditorialImage
                            src={video.thumbnail}
                            alt={video.thumbnailAlt}
                            fallbackTitle={video.title[language]}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="h-full w-full"
                            imgClassName="object-[50%_22%] transition-transform duration-500 group-hover:scale-[1.04]"
                          />

                          {/* Measured Contrast Scrim */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a1438]/80 via-[#0a1438]/10 to-transparent transition-opacity duration-200 group-hover:from-[#0a1438]/90"
                          />

                          {/* Optional Sponsored Label */}
                          {video.sponsored && (
                            <span className="absolute left-3 top-3 bg-cobalt px-2.5 py-1 text-[11px] font-bold tracking-wide text-white">
                              {creatorData.content.sponsoredLabel[language]}
                            </span>
                          )}

                          {/* Centered Cobalt Geometric Play Icon */}
                          <span className="absolute left-1/2 top-1/2 inline-flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-cobalt text-white transition-transform duration-200 group-hover:scale-110">
                            <Play
                              className="ml-0.5 h-5 w-5 fill-current"
                              aria-hidden="true"
                            />
                          </span>

                          {/* Bottom Overlay: Platform Label + Duration */}
                          <div className="absolute inset-x-3.5 bottom-3 flex items-center justify-between gap-2 text-xs font-semibold text-white">
                            <span className="inline-flex items-center gap-1.5">
                              <PlatformIcon
                                id={getPlatformIconId(video.platform)}
                                className="h-3.5 w-3.5"
                              />
                              <span>{video.platform}</span>
                            </span>
                            {video.duration !== '00:00' && (
                              <span className="font-mono text-[11px] tabular-nums text-white/95">
                                {video.duration}
                              </span>
                            )}
                          </div>
                        </a>

                        {/* Clean Compact Card Metadata */}
                        <div className="flex flex-1 flex-col justify-between p-5">
                          <div>
                            <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                              <span className="inline-flex items-center gap-2">
                                <span className="font-mono font-semibold tabular-nums text-cobalt-ink">
                                  {String(idx + 1).padStart(2, '0')}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="font-medium text-ink-secondary">
                                  {video.platform}
                                </span>
                              </span>
                              <span className="truncate text-ink-muted">
                                {video.seriesLabel[language]}
                              </span>
                            </div>

                            <h3 className="mt-2.5 font-display text-lg font-bold leading-snug tracking-tight text-ink">
                              <a
                                href={video.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={handleLinkClick}
                                tabIndex={
                                  idx < safeIndex ||
                                  idx >= safeIndex + visiblePerView
                                    ? -1
                                    : 0
                                }
                                className="line-clamp-2 transition-colors hover:text-cobalt-ink"
                              >
                                {video.title[language]}
                              </a>
                            </h3>
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-3 border-t border-hairline pt-3.5">
                            <a
                              href={video.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={handleLinkClick}
                              tabIndex={
                                idx < safeIndex ||
                                idx >= safeIndex + visiblePerView
                                  ? -1
                                  : 0
                              }
                              className="inline-flex min-h-[34px] items-center gap-1.5 text-xs font-semibold text-cobalt-ink transition-colors hover:text-ink"
                            >
                              <span>
                                {creatorData.content.watchOn[language]}{' '}
                                {video.platform}
                              </span>
                              <ArrowUpRight
                                className="h-3.5 w-3.5 shrink-0"
                                aria-hidden="true"
                              />
                            </a>

                            {video.sponsored && (
                              <span className="text-[11px] font-semibold text-cobalt-ink">
                                {creatorData.content.sponsoredLabel[language]}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Controls: Mobile Arrows + Pagination Indicators + Slide Counter */}
            <div className="mt-7 flex items-center justify-between gap-4 border-t border-hairline pt-5">
              {/* Mobile Left Arrow */}
              <button
                type="button"
                onClick={goPrev}
                disabled={!canGoPrev}
                aria-label={creatorData.content.prevSlide[language]}
                className={cn(
                  'inline-flex h-10 w-10 shrink-0 items-center justify-center border transition-colors sm:hidden',
                  canGoPrev
                    ? 'border-hairline-strong bg-surface text-ink active:bg-cobalt active:text-white'
                    : 'cursor-not-allowed border-hairline bg-transparent text-ink-muted/45'
                )}
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={2} />
              </button>

              {/* Editorial Sharp Pagination Bar Indicators */}
              <div
                className="flex flex-1 flex-wrap items-center justify-center gap-1 sm:justify-start sm:gap-2"
                role="tablist"
                aria-label={creatorData.content.eyebrow[language]}
              >
                {Array.from({ length: totalStops }).map((_, stopIdx) => {
                  const isCurrent = stopIdx === safeIndex;
                  return (
                    <button
                      key={stopIdx}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`${creatorData.content.goToSlide[language]} ${stopIdx + 1}`}
                      onClick={() => goToIndex(stopIdx)}
                      className="inline-flex h-6 items-center justify-center px-0.5 focus-visible:outline-offset-2"
                    >
                      <span
                        className={cn(
                          'block h-1.5 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
                          isCurrent
                            ? 'w-6 bg-cobalt sm:w-8'
                            : 'w-2 bg-hairline-strong/35 hover:bg-cobalt/70 sm:w-2.5'
                        )}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Compact Position Counter (Desktop/Tablet) */}
              <p className="hidden font-mono text-xs tabular-nums text-ink-muted sm:block">
                {rangeStart}–{rangeEnd} {creatorData.content.ofLabel[language]}{' '}
                {totalVideos} {creatorData.content.videosLabel[language]}
              </p>

              {/* Mobile Right Arrow */}
              <button
                type="button"
                onClick={goNext}
                disabled={!canGoNext}
                aria-label={creatorData.content.nextSlide[language]}
                className={cn(
                  'inline-flex h-10 w-10 shrink-0 items-center justify-center border transition-colors sm:hidden',
                  canGoNext
                    ? 'border-hairline-strong bg-surface text-ink active:bg-cobalt active:text-white'
                    : 'cursor-not-allowed border-hairline bg-transparent text-ink-muted/45'
                )}
              >
                <ChevronRight className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
