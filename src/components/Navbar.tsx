import { useState, useEffect, type MouseEvent } from 'react';
import { Moon, Sun, Globe, Menu, X, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useTranslation } from 'react-i18next';
import { NAV_ITEMS, onSectionLinkClick, sectionHref } from '@/lib/sections';
import { currentPagePath } from '@/lib/route';
import { LANGS, LANG_STORAGE_KEY, langPath, type Lang } from '@/lib/seo';

import logo from '@/assets/logo_white.svg';
import logoDark from '@/assets/logo_blue.svg';

const Navbar = () => {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const [theme, setTheme] = useState<'light' | 'dark'>(prefersDark ? 'dark' : 'light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { i18n, t } = useTranslation();

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  // Cada idioma té la seva URL: canviar d'idioma és navegar-hi (i recordar l'elecció)
  const currentLang = i18n.language as Lang;
  const rememberLanguage = (lang: Lang) => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // localStorage no disponible
    }
  };

  const handleNavClick = (id: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    onSectionLinkClick(id)(e);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/85 backdrop-blur-xl border-b border-border/70 shadow-sm py-2.5'
          : 'bg-background/70 backdrop-blur-lg border-b border-border/40 py-3.5'
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between gap-4">
        {/* Logo */}
        <a
          href={langPath(currentLang)}
          onClick={handleNavClick('home')}
          className="flex items-center gap-2 shrink-0"
          aria-label={`NDXai – ${t('nav.home')}`}
        >
          <img
            src={theme === 'dark' ? logo : logoDark}
            alt="NDXai – Neural Dynamics AI"
            className="h-10 sm:h-11 w-auto transition-transform hover:scale-105 duration-300"
          />
        </a>

        {/* Desktop Menu: mateix ordre que les seccions de la pàgina */}
        <nav aria-label={t('nav.label')} className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map(({ key, id }) => (
              <li key={key}>
                <a
                  href={sectionHref(id)}
                  onClick={handleNavClick(id)}
                  className="relative py-1 text-sm font-medium text-foreground/85 hover:text-primary transition-colors duration-200 group"
                >
                  <span>{t(`nav.${key}`)}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-primary transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Language Dropdown */}
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="rounded-full gap-1.5 px-2.5 h-9">
                <Globe className="h-4 w-4" />
                <span className="text-xs font-mono font-medium">
                  {currentLang.toUpperCase()}
                </span>
                <span className="sr-only">{t('seo.switchLabel')}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {LANGS.map((lang) => (
                <DropdownMenuItem key={lang} asChild>
                  <a
                    href={currentPagePath(lang) + window.location.hash}
                    hrefLang={lang}
                    lang={lang}
                    onClick={() => rememberLanguage(lang)}
                    aria-current={lang === currentLang ? 'true' : undefined}
                  >
                    {t('seo.languageName', { lng: lang })} {lang === currentLang && '✓'}
                  </a>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme Toggle */}
          <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full h-9 w-9">
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            <span className="sr-only">Toggle theme</span>
          </Button>

          {/* Direct Demo CTA (desktop) */}
          <Button asChild size="sm" variant="hero" className="hidden md:inline-flex rounded-full px-4 h-9">
            <a href={sectionHref('contact')} onClick={handleNavClick('contact')}>
              {t('nav.demo')}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Button>

          {/* Hamburger for mobile */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden rounded-full h-9 w-9"
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">Menu</span>
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <nav id="mobile-menu" aria-label={t('nav.label')} className="lg:hidden bg-background/95 backdrop-blur-xl border-t border-border px-4 py-4">
          <ul className="flex flex-col space-y-1">
            {NAV_ITEMS.map(({ key, id }) => (
              <li key={key}>
                <a
                  href={sectionHref(id)}
                  onClick={handleNavClick(id)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-muted hover:text-primary transition-colors"
                >
                  {t(`nav.${key}`)}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <Button asChild variant="hero" className="w-full rounded-xl">
                <a href={sectionHref('contact')} onClick={handleNavClick('contact')}>
                  {t('nav.demo')}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
