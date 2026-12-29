import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { creatorData } from '@/lib/creator-data';
import { cn } from '@/lib/utils';
import { useAppPreferences } from './AppProviders';

interface NavbarProps {
  onWorkClick: () => void;
}

export default function Navbar({ onWorkClick }: NavbarProps) {
  const { theme, toggleTheme, language, setLanguage } = useAppPreferences();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const navItems = [
    { label: creatorData.nav.about[language], href: '#about' },
    { label: creatorData.nav.platforms[language], href: '#platforms' },
    { label: creatorData.nav.content[language], href: '#content' },
    { label: creatorData.nav.packages[language], href: '#packages' },
    { label: creatorData.nav.inquire[language], href: '#contact' },
  ];

  useEffect(() => {
    const sectionIds = ['about', 'platforms', 'content', 'packages', 'contact'];
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
      const scrollPos = window.scrollY + 150;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = `#${id}`;
        }
      }
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleMobileLink = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 h-16 border-b transition-colors duration-200',
          scrolled
            ? 'border-hairline-strong bg-canvas/95 backdrop-blur-md'
            : 'border-hairline bg-canvas'
        )}
      >
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8 lg:gap-8 lg:px-12">
          {/* Zone 1: Editorial Wordmark */}
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-w-0 shrink-0 items-center gap-2 font-display text-base font-bold tracking-[-0.03em] text-ink whitespace-nowrap transition-colors hover:text-cobalt-ink sm:gap-2.5 sm:text-lg"
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 shrink-0 bg-cobalt sm:h-3 sm:w-3"
            />
            <span>{creatorData.brand.name}</span>
          </a>

          {/* Zone 2: Clean Swiss-Editorial Nav Links (Desktop) */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-7 lg:flex xl:gap-8"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={cn(
                    'group relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors',
                    isActive
                      ? 'font-semibold text-cobalt-ink'
                      : 'text-ink-secondary hover:text-ink'
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      'absolute inset-x-0 bottom-0 h-[2px] origin-left bg-cobalt transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]',
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    )}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher, Theme Toggle, Cobalt Action & Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div
              role="group"
              aria-label={creatorData.nav.switchLangLabel[language]}
              className="inline-flex h-9 shrink-0 items-center border border-hairline bg-surface p-0.5 sm:h-10"
            >
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={cn(
                  'h-full px-2 text-[11px] font-semibold whitespace-nowrap transition-colors sm:px-2.5 sm:text-xs',
                  language === 'en'
                    ? 'bg-cobalt text-white'
                    : 'text-ink-muted hover:text-ink'
                )}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('am')}
                aria-pressed={language === 'am'}
                className={cn(
                  'h-full px-2 text-[11px] font-semibold whitespace-nowrap transition-colors sm:px-2.5 sm:text-xs',
                  language === 'am'
                    ? 'bg-cobalt text-white'
                    : 'text-ink-muted hover:text-ink'
                )}
              >
                አማ
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? creatorData.nav.toggleThemeLight[language]
                  : creatorData.nav.toggleThemeDark[language]
              }
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-hairline bg-surface text-ink transition-colors hover:border-cobalt hover:text-cobalt-ink sm:h-10 sm:w-10"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" strokeWidth={1.75} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.75} />
              )}
            </button>

            <button
              type="button"
              onClick={onWorkClick}
              className="hidden h-10 shrink-0 items-center justify-center bg-cobalt px-4 text-xs font-semibold tracking-wide text-white whitespace-nowrap transition-colors duration-200 hover:bg-navy sm:inline-flex"
            >
              {creatorData.nav.workWithMe[language]}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={
                menuOpen
                  ? creatorData.nav.closeMenu[language]
                  : creatorData.nav.openMenu[language]
              }
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center border border-hairline bg-surface text-ink transition-colors hover:border-cobalt sm:h-10 sm:w-10 lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <div
        className={cn(
          'fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-canvas px-5 pb-8 pt-24 transition-opacity duration-200 sm:px-8 lg:hidden',
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        )}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile" className="flex flex-col border-t border-hairline-strong">
          {navItems.map((item, idx) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleMobileLink(item.href)}
              className="flex min-h-[60px] items-baseline justify-between border-b border-hairline py-4 text-left transition-colors hover:text-cobalt-ink"
            >
              <span className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {item.label}
              </span>
              <span className="font-mono text-xs tabular-nums text-cobalt-ink">
                0{idx + 1}
              </span>
            </button>
          ))}
        </nav>

        <div className="mt-8 space-y-5">
          {/* Touch-Friendly Language & Theme Controls inside Mobile Drawer */}
          <div className="grid grid-cols-2 gap-3">
            <div
              role="group"
              aria-label={creatorData.nav.switchLangLabel[language]}
              className="grid h-12 grid-cols-2 border border-hairline bg-surface p-1"
            >
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={cn(
                  'h-full text-xs font-bold transition-colors',
                  language === 'en' ? 'bg-cobalt text-white' : 'text-ink-muted'
                )}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('am')}
                aria-pressed={language === 'am'}
                className={cn(
                  'h-full text-xs font-bold transition-colors',
                  language === 'am' ? 'bg-cobalt text-white' : 'text-ink-muted'
                )}
              >
                አማርኛ
              </button>
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-12 items-center justify-center gap-2 border border-hairline bg-surface px-3 text-xs font-bold text-ink transition-colors hover:border-cobalt"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-4 w-4 text-cobalt-ink" aria-hidden="true" />
                  <span>{creatorData.nav.toggleThemeLight[language]}</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4 text-cobalt-ink" aria-hidden="true" />
                  <span>{creatorData.nav.toggleThemeDark[language]}</span>
                </>
              )}
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onWorkClick();
            }}
            className="min-h-[50px] w-full bg-cobalt px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-navy"
          >
            {creatorData.hero.bookPromotion[language]}
          </button>

          <p className="text-center text-xs text-ink-muted">
            {creatorData.brand.roleLine[language]}
          </p>
        </div>
      </div>
    </>
  );
}
