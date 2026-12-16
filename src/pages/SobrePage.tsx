import React from 'react';
import { GrandeNumero } from '../components/GrandeNumero';
import { LogoAnimado } from '../components/LogoAnimado';
import { ValoresCard } from '../components/ValoresCard';
import { VALORES_DATA } from '../data/valores';
import { useLanguage } from '../i18n/LanguageContext';

export const SobrePage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div
      className="mx-auto flex w-full max-w-[1440px] flex-col gap-[64px] lg:gap-[96px] items-center px-4 sm:px-8 xl:px-[60px] py-[48px] lg:py-[80px]"
      data-name="Sobre"
    >
      {/* Sobre a iniciativa */}
      <section className="flex flex-col lg:flex-row gap-[40px] lg:gap-[80px] items-center w-full">
        <LogoAnimado size="md" />

        <div className="flex flex-1 flex-col gap-[24px] items-start leading-normal min-w-0 text-[var(--text-dark)] w-full">
          <h1 className="font-inter font-bold text-[32px] lg:text-[length:var(--size-h4)] w-full">
            {t.sobre.title}
          </h1>
          <p className="font-inter font-normal text-[18px] lg:text-[length:var(--size-h6)] w-full whitespace-pre-wrap break-words">
            {t.sobre.intro}
          </p>
        </div>
      </section>

      {/* Nossos valores (cards) */}
      <section className="flex flex-col gap-[48px] items-center w-full">
        <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[32px] lg:text-[length:var(--size-h4)] text-center">
          {t.sobre.valoresTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-[36px] gap-y-[32px] lg:gap-y-[49px] w-full">
          {VALORES_DATA.map((valor, idx) => (
            <ValoresCard
              key={idx}
              titulo={t.home.valores[idx]?.titulo ?? valor.titulo}
              descricao={t.home.valores[idx]?.descricao ?? valor.descricao}
              icon={valor.icon}
            />
          ))}
        </div>
      </section>

      {/* História */}
      <section className="flex flex-col lg:flex-row gap-[40px] lg:gap-[80px] items-center w-full">
        <div className="flex flex-1 flex-col gap-[24px] items-start leading-normal min-w-0 text-[var(--text-dark)] w-full">
          <h2 className="font-inter font-bold text-[32px] lg:text-[length:var(--size-h4)] w-full">
            {t.sobre.historiaTitle}
          </h2>
          <div className="font-inter font-normal text-[18px] lg:text-[length:var(--size-h6)] w-full flex flex-col gap-6 break-words">
            <p>{t.sobre.historiaP1}</p>
            <p>{t.sobre.historiaP2}</p>
          </div>
        </div>

        <div className="relative rounded-[36px] shrink-0 size-[260px] sm:size-[314px] overflow-hidden">
          <img
            alt={t.sobre.historiaImg1Alt}
            src="https://images.unsplash.com/photo-1603201667230-bd139210db18?auto=format&fit=crop&w=900&q=80"
            loading="lazy"
            className="absolute inset-0 size-full object-cover pointer-events-none rounded-[36px]"
          />
        </div>
      </section>

      {/* Bloco secundário de texto */}
      <section className="flex flex-col-reverse lg:flex-row gap-[40px] lg:gap-[80px] items-center w-full">
        <div className="relative rounded-[36px] shrink-0 size-[260px] sm:size-[314px] overflow-hidden">
          <img
            alt={t.sobre.historiaImg2Alt}
            src="https://images.unsplash.com/photo-1758873271761-6cfe9b4f000c?auto=format&fit=crop&w=900&q=80"
            loading="lazy"
            className="absolute inset-0 size-full object-cover pointer-events-none rounded-[36px]"
          />
        </div>

        <div className="flex flex-1 flex-col items-start min-w-0 w-full">
          <p className="font-inter font-normal leading-normal text-[var(--text-dark)] text-[18px] lg:text-[length:var(--size-h6)] w-full whitespace-pre-wrap break-words">
            {t.sobre.historiaP3}
          </p>
        </div>
      </section>

      {/* Nosso impacto (KPIs) */}
      <section className="flex flex-col gap-[48px] items-center w-full">
        <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[32px] lg:text-[length:var(--size-h4)] text-center">
          {t.sobre.impactoTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-[24px] lg:gap-[40px] w-full">
          {t.sobre.impactoKpis.map((kpi, idx) => (
            <GrandeNumero
              key={idx}
              numero={kpi.numero}
              legenda={kpi.legenda}
              legendaSize="p"
              className="w-full"
            />
          ))}
        </div>
      </section>

      {/* Parceiros */}
      <section className="flex flex-col gap-[48px] items-center justify-center w-full">
        <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[32px] lg:text-[length:var(--size-h4)] text-center">
          {t.sobre.parceirosTitle}
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-[24px] lg:gap-[48px] w-full">
          <div className="h-[230px] relative rounded-[36px] w-full sm:w-[294px] overflow-hidden bg-white shadow-[0px_10px_10px_0px_var(--elevation-1)] flex items-center justify-center p-8">
            <img
              alt={t.sobre.utfprAlt}
              src="https://upload.wikimedia.org/wikipedia/commons/0/06/UTFPR_logo.svg"
              loading="lazy"
              className="max-h-full max-w-full object-contain pointer-events-none"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
