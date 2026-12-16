import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';

type FooterProps = {
  onNavigate: (path: string) => void;
};

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  const footerLinks = [
    { label: t.nav.home, path: '/' },
    { label: t.nav.modelos, path: '/modelos' },
    { label: t.nav.fontes, path: '/fontes' },
    { label: t.nav.dados, path: '/dados' },
    { label: t.nav.sobre, path: '/sobre' },
    { label: t.nav.compararModelo, path: '/comparar' },
  ] as const;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer
      className="bg-[var(--cta-90)] w-full overflow-hidden"
      data-name="Footer"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col sm:flex-row items-start sm:items-end justify-between gap-10 px-4 sm:px-8 xl:px-[64px] py-[60px]">
        <div className="flex flex-col gap-[48px] lg:gap-[80px] items-start">
          <div className="flex flex-col gap-[20px] items-start justify-center leading-normal text-[var(--superfice)] w-full">
            <p className="font-inter font-bold text-[length:var(--size-h5)]">
              Transparênc.IA
            </p>
            <p className="font-inter font-normal text-[length:var(--size-small)] max-w-[425px]">
              {t.footer.description}
            </p>
          </div>

          <nav className="flex flex-col gap-[30px] items-start" aria-label={t.footer.navLabel}>
            {footerLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleLinkClick(e, link.path)}
                className="font-inter font-bold leading-normal text-[var(--superfice)] text-[length:var(--size-small)] whitespace-nowrap hover:opacity-80 transition-opacity"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="font-pt font-normal leading-normal text-[20px] text-[var(--superfice)] max-w-[425px]">
            {t.footer.copyright}{' '}
          </p>
        </div>

        <div className="relative shrink-0 size-[90px]">
          <img
            alt="Transparênc.IA"
            src="/assets/2ea25.svg"
            width={90}
            height={90}
            className="block size-[90px]"
          />
        </div>
      </div>
    </footer>
  );
};
