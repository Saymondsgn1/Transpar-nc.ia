import React, { useEffect, useRef, useState } from 'react';
import { LOCALE_OPTIONS, useLanguage } from '../i18n/LanguageContext';

type HeaderProps = {
  currentPath: string;
  onNavigate: (path: string) => void;
};

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const { locale, setLocale, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  const navItems = [
    { label: t.nav.home, path: '/' },
    { label: t.nav.modelos, path: '/modelos' },
    { label: t.nav.fontes, path: '/fontes' },
    { label: t.nav.dados, path: '/dados' },
    { label: t.nav.sobre, path: '/sobre' },
  ] as const;

  const currentLocaleOption =
    LOCALE_OPTIONS.find((opt) => opt.code === locale) ?? LOCALE_OPTIONS[0];

  useEffect(() => {
    if (!langOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [langOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMenuOpen(false);
    setLangOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-[var(--cta-70)] border-b-2 border-[#6c6c6c] border-solid"
      data-name="Header"
    >
      <div className="mx-auto flex h-[67px] w-full max-w-[1440px] items-center justify-between px-4 sm:px-8 xl:px-[64px] py-[10px]">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="relative shrink-0 size-[45px] flex items-center justify-center"
          aria-label="Transparênc.IA"
        >
          <img
            alt="Transparênc.IA"
            src="/assets/logo-header-solid.svg"
            width={36}
            height={36}
            className="block size-[36px]"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-[30px]" aria-label={t.nav.mainNavLabel}>
          {navItems.map((item) => {
            const isActive =
              item.path === '/modelos'
                ? currentPath === '/modelos' ||
                  currentPath.startsWith('/modelos/') ||
                  currentPath === '/modelo'
                : currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-inter font-bold leading-normal text-[var(--text-light)] text-[length:var(--size-small)] whitespace-nowrap hover:opacity-80 transition-opacity ${
                  isActive ? 'underline underline-offset-4' : ''
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-[20px]">
          <div ref={langMenuRef} className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-label={t.nav.selectLanguage}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              className="relative shrink-0 h-[32px] px-1.5 rounded-[8px] flex items-center gap-1.5 cursor-pointer hover:bg-white/10 transition-colors"
            >
              <img
                alt=""
                src="/assets/45fbd.svg"
                width={20}
                height={20}
                className="block size-[20px]"
              />
              <span className="font-inter font-bold text-[12px] text-[var(--text-light)] tracking-wide">
                {currentLocaleOption.short}
              </span>
            </button>

            {langOpen && (
              <ul
                role="listbox"
                aria-label={t.nav.selectLanguage}
                className="absolute right-0 top-[42px] z-50 min-w-[164px] bg-[var(--superfice)] border border-[#030024]/15 rounded-[12px] py-1.5 shadow-xl"
              >
                {LOCALE_OPTIONS.map((opt) => {
                  const selected = opt.code === locale;
                  return (
                    <li key={opt.code}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          setLocale(opt.code);
                          setLangOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-2 font-inter text-[13px] flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                          selected
                            ? 'bg-[var(--card)] font-bold text-[var(--cta-70)]'
                            : 'font-medium text-[var(--text-dark)] hover:bg-[var(--card)]/70'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span className="text-[11px] font-bold opacity-70">{opt.short}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <a
            href="/comparar"
            onClick={(e) => handleLinkClick(e, '/comparar')}
            className="bg-[var(--text-light)] border border-[#030024] border-solid inline-flex items-center justify-center px-[20px] py-[10px] rounded-[12px] font-inter font-bold leading-normal text-[var(--cta-90)] text-[length:var(--size-p)] whitespace-nowrap hover:opacity-90 transition-opacity"
          >
            <span>{t.nav.compararModelo}</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={menuOpen}
          className="lg:hidden inline-flex items-center justify-center p-2 text-[var(--text-light)] rounded-md cursor-pointer"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" strokeLinejoin="round" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="lg:hidden bg-[var(--cta-70)] border-t border-[#6c6c6c] px-4 py-4 flex flex-col gap-4">
          <nav className="flex flex-col gap-3" aria-label={t.nav.mobileNavLabel}>
            {navItems.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className="font-inter font-bold text-[var(--text-light)] text-[16px] py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/15">
            <div className="inline-flex items-center gap-1.5 flex-wrap" role="group" aria-label={t.nav.selectLanguage}>
              <img alt="" src="/assets/45fbd.svg" width={18} height={18} className="block size-[18px] mr-1" />
              {LOCALE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLocale(opt.code)}
                  aria-pressed={locale === opt.code}
                  className={`px-2 py-1 rounded-[6px] font-inter text-[12px] font-bold cursor-pointer transition-colors ${
                    locale === opt.code
                      ? 'bg-[var(--text-light)] text-[var(--cta-90)]'
                      : 'text-[var(--text-light)]/85 hover:bg-white/10'
                  }`}
                >
                  {opt.short}
                </button>
              ))}
            </div>
            <a
              href="/comparar"
              onClick={(e) => handleLinkClick(e, '/comparar')}
              className="bg-[var(--text-light)] border border-[#030024] border-solid inline-flex items-center justify-center px-[16px] py-[8px] rounded-[12px] font-inter font-bold text-[var(--cta-90)] text-[14px]"
            >
              {t.nav.compararModelo}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
