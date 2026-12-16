import React, { useState } from 'react';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Modelos', path: '/modelos' },
  { label: 'Fontes', path: '/fontes' },
  { label: 'Dados', path: '/dados' },
  { label: 'Sobre', path: '/sobre' },
] as const;

type HeaderProps = {
  currentPath: string;
  onNavigate: (path: string) => void;
};

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMenuOpen(false);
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
          className="relative shrink-0 size-[45px] block"
          aria-label="Transparênc.IA"
        >
          <img
            alt="Transparênc.IA"
            src="/assets/c611d.svg"
            width={45}
            height={45}
            className="block size-[45px]"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-[30px]" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.path === '/modelos'
                ? currentPath === '/modelos' ||
                  currentPath.startsWith('/modelos/') ||
                  currentPath === '/modelo'
                : currentPath === item.path;
            return (
              <a
                key={item.label}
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
          <button
            type="button"
            aria-label="Selecionar idioma"
            className="relative shrink-0 size-[24px] flex items-center justify-center cursor-pointer hover:opacity-80 transition-opacity"
          >
            <img
              alt=""
              src="/assets/45fbd.svg"
              width={20}
              height={20}
              className="block size-[20px]"
            />
          </button>
          <a
            href="/comparar"
            onClick={(e) => handleLinkClick(e, '/comparar')}
            className="bg-[var(--text-light)] border border-[#030024] border-solid inline-flex items-center justify-center px-[20px] py-[10px] rounded-[12px] font-inter font-bold leading-normal text-[var(--cta-90)] text-[length:var(--size-p)] whitespace-nowrap hover:opacity-90 transition-opacity"
          >
            <span>Comparar modelo</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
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
          <nav className="flex flex-col gap-3" aria-label="Navegação mobile">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className="font-inter font-bold text-[var(--text-light)] text-[16px] py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center justify-between pt-2 border-t border-white/15">
            <button
              type="button"
              aria-label="Selecionar idioma"
              className="inline-flex items-center gap-2 text-[var(--text-light)] text-[14px]"
            >
              <img alt="" src="/assets/45fbd.svg" width={20} height={20} className="block size-[20px]" />
              <span>PT-BR</span>
            </button>
            <a
              href="/comparar"
              onClick={(e) => handleLinkClick(e, '/comparar')}
              className="bg-[var(--text-light)] border border-[#030024] border-solid inline-flex items-center justify-center px-[16px] py-[8px] rounded-[12px] font-inter font-bold text-[var(--cta-90)] text-[14px]"
            >
              Comparar modelo
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
