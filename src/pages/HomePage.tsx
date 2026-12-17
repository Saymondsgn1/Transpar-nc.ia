import React from 'react';
import { Cta } from '../components/Cta';
import { FontesCardPlaceholder } from '../components/FontesSectionPlaceholder';
import { GraficoPizza, type GraficoPizzaSlice } from '../components/GraficoPizza';
import { GrandeAreaCard } from '../components/GrandeAreaCard';
import { GrandeNumero } from '../components/GrandeNumero';
import { LogoAnimado } from '../components/LogoAnimado';
import { StarRating } from '../components/StarRating';
import { ValoresCard } from '../components/ValoresCard';
import { VALORES_DATA } from '../data/valores';
import { useLanguage } from '../i18n/LanguageContext';

const GRANDES_AREAS_IMAGES = [
  'https://images.unsplash.com/photo-1508791290064-c27cc1ef7a9a?auto=format&fit=crop&w=900&q=80',
  'https://images.pexels.com/photos/37730211/pexels-photo-37730211/free-photo-of-close-up-of-a-blue-server-rack-in-datacenter.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
  'https://images.pexels.com/photos/8344741/pexels-photo-8344741.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.unsplash.com/photo-1550439062-609e1531270e?auto=format&fit=crop&w=900&q=80',
  'https://images.pexels.com/photos/5725466/pexels-photo-5725466.jpeg?auto=compress&cs=tinysrgb&w=900',
  'https://images.unsplash.com/photo-1529148482759-b35b25c5f217?auto=format&fit=crop&w=900&q=80',
  'https://images.pexels.com/photos/4973899/pexels-photo-4973899.jpeg?auto=compress&cs=tinysrgb&w=900',
];

const DONUT_META: { percent: number; color: string; legendBgClass: string; darkText?: boolean }[][] = [
  [
    { percent: 34, color: 'var(--cta-60)', legendBgClass: 'bg-[var(--cta-60)]' },
    { percent: 27, color: 'var(--cta-40)', legendBgClass: 'bg-[var(--cta-40)]' },
    { percent: 24, color: 'var(--cta-20)', legendBgClass: 'bg-[var(--cta-20)]', darkText: true },
    { percent: 15, color: 'var(--cta-05)', legendBgClass: 'bg-[var(--cta-05)]', darkText: true },
  ],
  [
    { percent: 42, color: 'var(--cta-60)', legendBgClass: 'bg-[var(--cta-60)]' },
    { percent: 27, color: 'var(--cta-40)', legendBgClass: 'bg-[var(--cta-40)]' },
    { percent: 21, color: 'var(--cta-20)', legendBgClass: 'bg-[var(--cta-20)]', darkText: true },
    { percent: 10, color: 'var(--cta-05)', legendBgClass: 'bg-[var(--cta-05)]', darkText: true },
  ],
  [
    { percent: 72, color: 'var(--cta-60)', legendBgClass: 'bg-[var(--cta-60)]' },
    { percent: 16, color: 'var(--cta-40)', legendBgClass: 'bg-[var(--cta-40)]' },
    { percent: 12, color: 'var(--cta-20)', legendBgClass: 'bg-[var(--cta-20)]', darkText: true },
  ],
];

const CURADORIA_ICONS = [
  <svg key="origem" viewBox="0 0 77 77" width="77" height="77" fill="none" className="block size-full" aria-hidden="true">
    <path
      d="M16 14H45L59 28V63H16V14Z"
      stroke="#030024"
      strokeWidth="6.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M44 14V29H59M26 40H49M26 51H43" stroke="#030024" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="atualidade" viewBox="0 0 77 77" width="77" height="77" fill="none" className="block size-full" aria-hidden="true">
    <circle cx="38.5" cy="38.5" r="27" stroke="#030024" strokeWidth="6.5" />
    <path d="M38.5 22V39L50 46" stroke="#030024" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="relevancia" viewBox="0 0 77 77" width="77" height="77" fill="none" className="block size-full" aria-hidden="true">
    <path d="M16 58V40M31 58V28M46 58V34M61 58V19" stroke="#030024" strokeWidth="7" strokeLinecap="round" />
    <path d="M12 63H65" stroke="#030024" strokeWidth="6.5" strokeLinecap="round" />
  </svg>,
  <svg key="verificacao" viewBox="0 0 77 77" width="77" height="77" fill="none" className="block size-full" aria-hidden="true">
    <path
      d="M38.5 11L62 21V37C62 51.5 52 61.2 38.5 66C25 61.2 15 51.5 15 37V21L38.5 11Z"
      stroke="#030024"
      strokeWidth="6.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M27.5 39L35.5 47L50.5 31" stroke="#030024" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
];

type HomePageProps = {
  onNavigate: (path: string) => void;
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  const graficosHome: { titulo: string; slices: GraficoPizzaSlice[] }[] = t.home.donuts.map(
    (donut, dIdx) => ({
      titulo: donut.titulo,
      slices: DONUT_META[dIdx].map((meta, sIdx) => ({
        ...meta,
        label: donut.slices[sIdx],
      })),
    })
  );

  return (
    <div className="flex flex-col gap-[64px] items-center w-full overflow-x-hidden">
      {/* Hero Section */}
      <section
        id="home"
        className="relative w-full max-w-[1440px] min-h-[642px] flex flex-col justify-between"
        data-name="Hero"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 lg:left-[18px] top-0 lg:top-[15px] h-[578px] w-full max-w-[724px] opacity-30"
          data-name="Animação hero - transparênc.IA 1"
        >
          <img
            alt=""
            src="/assets/cba8b.png"
            className="absolute inset-0 size-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(145.81759379815506deg, rgba(238, 238, 238, 0) 19.881%, var(--superfice, rgb(246, 246, 246)) 63.246%)',
            }}
          />
        </div>

        <div className="relative z-10 flex flex-col items-center px-4 sm:px-8 xl:px-[64px] pt-[40px] lg:pt-[64px] pb-6 gap-8 lg:gap-0">
          <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-10 lg:gap-0">
            <div className="flex flex-col gap-[36px] lg:gap-[64px] items-start w-full lg:w-auto">
              <div className="flex flex-col gap-[32px] lg:gap-[64px] items-start leading-normal text-[var(--text-dark)]">
                <div className="flex flex-col gap-[12px] items-start">
                  <h1 className="font-inter font-bold text-[clamp(42px,10.5vw,64px)] lg:text-[length:var(--size-h1)] leading-normal">
                    Transparênc.IA
                  </h1>
                  <div className="font-inter font-normal text-[length:var(--size-small)] leading-normal">
                    <p className="mb-0">{t.home.subtitleLine1}</p>
                    <p>{t.home.subtitleLine2}</p>
                  </div>
                </div>
                <p className="font-inter font-normal text-[24px] sm:text-[28px] lg:text-[length:var(--size-h5)] max-w-[782px]">
                  {t.home.heroLead}
                </p>
              </div>

              <div className="flex flex-wrap gap-[16px] sm:gap-[24px] items-start">
                <a
                  href="/comparar"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/comparar');
                  }}
                  className="box-border h-[44px] lg:min-w-[227px] bg-[var(--cta-70)] border-2 border-[var(--cta-70)] border-solid inline-flex items-center justify-center gap-[10px] px-[18px] rounded-[12px] font-inter font-bold leading-[normal] text-[length:var(--size-p)] text-white whitespace-nowrap hover:opacity-90 transition-opacity"
                  data-name="CTA"
                >
                  <span>{t.home.ctaCompare}</span>
                </a>
                <a
                  href="/modelos"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/modelos');
                  }}
                  className="box-border h-[44px] lg:min-w-[252px] border-2 border-[var(--cta-70)] border-solid inline-flex items-center justify-center gap-[10px] px-[18px] rounded-[12px] font-inter font-bold leading-[normal] text-[var(--cta-90)] text-[length:var(--size-p)] whitespace-nowrap hover:bg-[var(--cta-05)] transition-colors"
                  data-name="CTA"
                >
                  <span>{t.home.ctaAllModels}</span>
                </a>
              </div>
            </div>

            <div className="flex items-center justify-center shrink-0">
              <LogoAnimado />
            </div>
          </div>

          <a
            href="#modelos"
            aria-label={t.home.scrollToAreas}
            className="flex items-center justify-center size-[48px] mt-2 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="rotate-90">
              <img
                alt=""
                src="/assets/52e26.svg"
                width={48}
                height={48}
                className="block size-[48px]"
              />
            </div>
          </a>
        </div>
      </section>

      {/* Grandes Áreas Grid */}
      <section
        id="modelos"
        aria-label={t.home.grandesAreasLabel}
        className="w-full max-w-[1440px] px-4 sm:px-8 xl:px-[64px]"
      >
        <div className="flex flex-wrap gap-[24px] lg:gap-[36px] items-center justify-center w-full">
          {t.home.grandesAreas.map((area, idx) => (
            <GrandeAreaCard
              key={idx}
              titulo={area.titulo}
              hasImage
              imageSrc={GRANDES_AREAS_IMAGES[idx]}
              imageAlt={area.imageAlt}
              onClick={() => onNavigate('/modelos')}
            />
          ))}
        </div>
      </section>

      {/* Dados Globais */}
      <section
        id="dados"
        className="flex flex-col gap-[48px] items-center justify-center w-full max-w-[1440px] px-4 sm:px-8 xl:px-[64px]"
        data-name="Dados globais"
      >
        <div className="flex items-center w-full">
          <h2 className="font-inter font-bold leading-normal text-[length:var(--size-h6)] text-[var(--cta-90)]">
            {t.home.dadosGlobaisTitle}
          </h2>
        </div>

        <div className="flex flex-col gap-[36px] items-start w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[24px] lg:gap-[36px] w-full justify-items-center">
            {t.home.kpis.map((kpi, idx) => (
              <GrandeNumero
                key={idx}
                numero={kpi.numero}
                legenda={kpi.legenda}
                legendaSize="p"
              />
            ))}
          </div>

          <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 lg:gap-4 w-full">
            {graficosHome.map((grafico, idx) => (
              <GraficoPizza
                key={idx}
                titulo={grafico.titulo}
                slices={grafico.slices}
              />
            ))}
          </div>

          <div className="flex flex-col items-end w-full">
            <Cta
              propriedade1="Texto"
              texto={t.home.ctaAllData}
              onClick={() => onNavigate('/dados')}
            />
          </div>
        </div>
      </section>

      {/* Fontes */}
      <section
        id="fontes"
        className="flex flex-col gap-[48px] items-start w-full max-w-[1440px] px-4 sm:px-8 xl:px-[64px]"
        data-name="Fontes"
      >
        <div className="flex items-center w-full">
          <h2 className="font-inter font-bold leading-normal text-[length:var(--size-h6)] text-[var(--cta-90)]">
            {t.home.fontesTitle}
          </h2>
        </div>

        <FontesCardPlaceholder />

        <div className="flex flex-col items-end w-full">
          <Cta
            propriedade1="Texto"
            texto={t.home.ctaAllSources}
            onClick={() => onNavigate('/fontes')}
          />
        </div>
      </section>

      {/* A iniciativa */}
      <section
        id="sobre"
        className="flex flex-col items-start w-full max-w-[1440px] px-4 sm:px-8 xl:px-[64px]"
      >
        <div className="flex flex-col lg:flex-row gap-[36px] items-start w-full">
          <div className="relative rounded-[20px] shrink-0 size-[260px] sm:size-[319px] overflow-hidden">
            <img
              alt={t.home.iniciativaImgAlt}
              src="https://images.pexels.com/photos/4623107/pexels-photo-4623107.jpeg?auto=compress&cs=tinysrgb&w=900"
              loading="lazy"
              className="absolute inset-0 size-full object-cover pointer-events-none rounded-[20px]"
            />
          </div>

          <div className="flex flex-1 flex-col gap-[28px] lg:gap-[36px] items-start min-w-0 w-full">
            <h2 className="font-inter font-bold leading-normal text-[length:var(--size-h6)] text-[var(--cta-90)]">
              {t.home.iniciativaTitle}
            </h2>
            <div className="font-inter font-normal leading-normal text-[18px] lg:text-[length:var(--size-p)] text-[var(--text-dark)] w-full">
              <p>{t.home.iniciativaBody}</p>
            </div>
            <div className="flex flex-col items-end justify-center w-full">
              <Cta
                propriedade1="Texto"
                texto={t.home.ctaAbout}
                onClick={() => onNavigate('/sobre')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="flex flex-col gap-[48px] items-center w-full max-w-[1440px] px-4 sm:px-8 xl:px-[64px]">
        <div className="flex items-center w-full">
          <h2 className="font-inter font-bold leading-normal text-[length:var(--size-h6)] text-[var(--cta-90)]">
            {t.home.valoresTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] lg:gap-[36px] w-full max-w-[1338px]">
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

      {/* De onde vem os dados */}
      <section className="flex flex-col items-start w-full max-w-[1440px] px-4 sm:px-8 xl:px-[64px]">
        <div className="flex flex-col-reverse lg:flex-row gap-[36px] items-center lg:items-start w-full">
          <div className="flex flex-1 flex-col gap-[28px] lg:gap-[36px] items-start min-w-0 w-full">
            <h2 className="font-inter font-bold leading-normal text-[length:var(--size-h6)] text-[var(--cta-90)]">
              {t.home.origemDadosTitle}
            </h2>
            <div className="font-inter font-normal leading-normal text-[18px] lg:text-[length:var(--size-p)] text-[var(--text-dark)] w-full">
              <p>{t.home.origemDadosBody}</p>
            </div>
          </div>

          <div className="relative rounded-full shrink-0 size-[200px] sm:size-[238.842px] overflow-hidden">
            <img
              alt={t.home.origemDadosImgAlt}
              src="https://images.unsplash.com/photo-1644088379091-d574269d422f?auto=format&fit=crop&w=900&q=80"
              loading="lazy"
              className="absolute inset-0 size-full object-cover pointer-events-none rounded-full"
            />
          </div>
        </div>
      </section>

      {/* Curadoria */}
      <section className="flex flex-col gap-[48px] items-start w-full max-w-[1440px] px-4 sm:px-8 xl:px-[64px]">
        <div className="flex items-center w-full">
          <h2 className="font-inter font-bold leading-normal text-[length:var(--size-h6)] text-[var(--cta-90)]">
            {t.home.curadoriaTitle}
          </h2>
        </div>

        <div className="flex flex-col xl:flex-row items-center justify-between gap-4 xl:gap-0 w-full">
          {t.home.curadoria.map((etapa, idx) => (
            <React.Fragment key={idx}>
              <GrandeNumero
                propriedade1="Variante 2"
                icon={CURADORIA_ICONS[idx]}
                legenda={
                  <>
                    <strong className="font-bold">{etapa.titulo}</strong>
                    <br />
                    {etapa.descricao}
                  </>
                }
              />
              {idx < t.home.curadoria.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center shrink-0 size-[36px] xl:w-[24px] xl:h-[36px]"
                >
                  <svg
                    viewBox="0 0 24 36"
                    width="24"
                    height="36"
                    fill="none"
                    className="block w-[24px] h-[36px] rotate-90 xl:rotate-0"
                  >
                    <path
                      d="M6 5L18 18L6 31"
                      stroke="var(--cta-90)"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </section>

      <StarRating />
    </div>
  );
};
