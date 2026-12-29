import { Mail } from 'lucide-react';
import { creatorData } from '@/lib/creator-data';
import { useAppPreferences } from './AppProviders';
import PlatformIcon from './PlatformIcon';

export default function Footer() {
  const { language } = useAppPreferences();
  const year = new Date().getFullYear();

  const navItems = [
    { label: creatorData.nav.about[language], href: '#about' },
    { label: creatorData.nav.platforms[language], href: '#platforms' },
    { label: creatorData.nav.content[language], href: '#content' },
    { label: creatorData.nav.packages[language], href: '#packages' },
    { label: creatorData.nav.inquire[language], href: '#contact' },
  ];

  return (
    <footer className="border-t-2 border-hairline-strong bg-canvas-alt py-14 transition-colors">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-10 border-b border-hairline pb-12 lg:flex-row lg:items-end">
          <div>
            <a
              href="#top"
              className="inline-flex items-baseline gap-2.5 font-display text-[clamp(2.2rem,8vw,4.2rem)] font-bold leading-none tracking-[-0.045em] text-ink transition-colors hover:text-cobalt-ink sm:gap-3"
            >
              <span>{creatorData.brand.name}</span>
              <span aria-hidden="true" className="inline-block h-3 w-3 shrink-0 bg-cobalt sm:h-3.5 sm:w-3.5" />
            </a>
            <p className="mt-3 text-sm text-ink-secondary">
              {creatorData.brand.roleLine[language]}
            </p>
            <a
              href={`mailto:${creatorData.brand.email}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-cobalt-ink transition-colors hover:text-ink"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{creatorData.brand.email}</span>
            </a>
          </div>

          <div className="flex flex-col items-start gap-6 lg:items-end">
            <nav
              aria-label="Footer"
              className="flex flex-wrap items-center gap-x-7 gap-y-3"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-ink-secondary whitespace-nowrap transition-colors hover:text-cobalt-ink"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              {creatorData.platforms.list.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${creatorData.brand.name} ${platform.name}`}
                  className="inline-flex h-11 w-11 items-center justify-center border border-hairline bg-surface text-ink transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
                >
                  <PlatformIcon id={platform.id} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © {year} {creatorData.brand.name}. {creatorData.footer.rights[language]}
          </p>
          <p>{creatorData.footer.dataNote[language]}</p>
        </div>
      </div>
    </footer>
  );
}
