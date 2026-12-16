import React from 'react';
import { Cta } from '../components/Cta';
import { FontesCardPlaceholder } from '../components/FontesSectionPlaceholder';
import { GraficoPizza, type GraficoPizzaSlice } from '../components/GraficoPizza';
import { GrandeAreaCard } from '../components/GrandeAreaCard';
import { GrandeNumero } from '../components/GrandeNumero';
import { LogoAnimado } from '../components/LogoAnimado';
import { StarRating } from '../components/StarRating';
import { ValoresCard } from '../components/ValoresCard';

const GRANDES_AREAS = [
  {
    titulo: 'Impacto ambiental e sustentabilidade',
    hasImage: true,
    imageSrc:
      'https://images.unsplash.com/photo-1508791290064-c27cc1ef7a9a?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Turbinas eólicas gerando energia limpa em campo verde',
  },
  {
    titulo: 'Recursos e infraestrutura',
    hasImage: true,
    imageSrc:
      'https://images.pexels.com/photos/37730211/pexels-photo-37730211/free-photo-of-close-up-of-a-blue-server-rack-in-datacenter.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Rack de servidores moderno com iluminação azul em data center',
  },
  {
    titulo: 'Resultados e desempenho',
    hasImage: true,
    imageSrc:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Gráficos e métricas de análise de desempenho em tela de laptop',
  },
  {
    titulo: 'Impacto social e humano',
    hasImage: true,
    imageSrc:
      'https://images.pexels.com/photos/8344741/pexels-photo-8344741.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Equipe diversa colaborando com tecnologia digital em escritório moderno',
  },
  {
    titulo: 'Desenvolvimento e funcionamento',
    hasImage: true,
    imageSrc:
      'https://images.unsplash.com/photo-1550439062-609e1531270e?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Desenvolvedor programando código-fonte em monitores escuros',
  },
  {
    titulo: 'Acesso e distribuição',
    hasImage: true,
    imageSrc:
      'https://images.pexels.com/photos/5725466/pexels-photo-5725466.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Pessoa utilizando notebook para acesso digital conectado',
  },
  {
    titulo: 'Dados e propriedade intelectual',
    hasImage: true,
    imageSrc:
      'https://images.unsplash.com/photo-1529148482759-b35b25c5f217?auto=format&fit=crop&w=900&q=80',
    imageAlt: 'Biblioteca moderna organizada representando conhecimento estruturado e arquivos',
  },
  {
    titulo: 'Privacidade e segurança',
    hasImage: true,
    imageSrc:
      'https://images.pexels.com/photos/4973899/pexels-photo-4973899.jpeg?auto=compress&cs=tinysrgb&w=900',
    imageAlt: 'Notebook exibindo ícone de cadeado digital de segurança e privacidade',
  },
];

const GRAFICOS_HOME: { titulo: string; slices: GraficoPizzaSlice[] }[] = [
  {
    titulo: 'Emissão de carbono',
    slices: [
      { label: 'Energia', percent: 34, color: 'var(--cta-60)', legendBgClass: 'bg-[var(--cta-60)]' },
      { label: 'Indústria', percent: 27, color: 'var(--cta-40)', legendBgClass: 'bg-[var(--cta-40)]' },
      { label: 'Agropecuária', percent: 24, color: 'var(--cta-20)', legendBgClass: 'bg-[var(--cta-20)]', darkText: true },
      { label: 'Transportes', percent: 15, color: 'var(--cta-05)', legendBgClass: 'bg-[var(--cta-05)]', darkText: true },
    ],
  },
  {
    titulo: 'Consumo de energia',
    slices: [
      { label: 'Indústria', percent: 42, color: 'var(--cta-60)', legendBgClass: 'bg-[var(--cta-60)]' },
      { label: 'Residencial', percent: 27, color: 'var(--cta-40)', legendBgClass: 'bg-[var(--cta-40)]' },
      { label: 'Comercial', percent: 21, color: 'var(--cta-20)', legendBgClass: 'bg-[var(--cta-20)]', darkText: true },
      { label: 'TI e outros', percent: 10, color: 'var(--cta-05)', legendBgClass: 'bg-[var(--cta-05)]', darkText: true },
    ],
  },
  {
    titulo: 'Consumo de água',
    slices: [
      { label: 'Agricultura', percent: 72, color: 'var(--cta-60)', legendBgClass: 'bg-[var(--cta-60)]' },
      { label: 'Indústria', percent: 16, color: 'var(--cta-40)', legendBgClass: 'bg-[var(--cta-40)]' },
      { label: 'Uso urbano', percent: 12, color: 'var(--cta-20)', legendBgClass: 'bg-[var(--cta-20)]', darkText: true },
    ],
  },
];

const VALORES_HOME = [
  {
    titulo: 'Transparência',
    descricao: 'Dados claros sobre como cada IA funciona',
    icon: (
      <svg viewBox="0 0 36 36" width="36" height="36" fill="none" className="block size-[36px]" aria-hidden="true">
        <path
          d="M4.5 18C7.5 12 12.2 9 18 9C23.8 9 28.5 12 31.5 18C28.5 24 23.8 27 18 27C12.2 27 7.5 24 4.5 18Z"
          stroke="#030024"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="18" r="4.5" stroke="#030024" strokeWidth="3.5" />
      </svg>
    ),
  },
  {
    titulo: 'Responsabilidade',
    descricao: 'Análise crítica de impactos sociais e ambientais',
    icon: (
      <svg viewBox="0 0 36 36" width="36" height="36" fill="none" className="block size-[36px]" aria-hidden="true">
        <path
          d="M18 5L30 10V18C30 25 24.8 29.8 18 32C11.2 29.8 6 25 6 18V10L18 5Z"
          stroke="#030024"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M13 18.5L16.5 22L23.5 14.5" stroke="#030024" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    titulo: 'Privacidade',
    descricao: 'Clareza sobre coleta e uso de dados pessoais',
    icon: (
      <svg viewBox="0 0 36 36" width="36" height="36" fill="none" className="block size-[36px]" aria-hidden="true">
        <rect x="7" y="16" width="22" height="15" rx="3.5" stroke="#030024" strokeWidth="3.5" />
        <path d="M12.5 16V12C12.5 8.96 14.96 6.5 18 6.5C21.04 6.5 23.5 8.96 23.5 12V16" stroke="#030024" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    titulo: 'Equidade',
    descricao: 'Acesso democrático à informação sobre IA',
    icon: (
      <svg viewBox="0 0 36 36" width="36" height="36" fill="none" className="block size-[36px]" aria-hidden="true">
        <path d="M18 6V30M9 30H27M7 12H29" stroke="#030024" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7 12L4.5 20.5C5.5 22 8.5 22 9.5 20.5L7 12ZM29 12L26.5 20.5C27.5 22 30.5 22 31.5 20.5L29 12Z" stroke="#030024" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    titulo: 'Segurança',
    descricao: 'Foco em práticas confiáveis e auditáveis',
    icon: (
      <svg viewBox="0 0 36 36" width="36" height="36" fill="none" className="block size-[36px]" aria-hidden="true">
        <circle cx="18" cy="18" r="12.5" stroke="#030024" strokeWidth="3.5" />
        <path d="M18 11.5V18.5L22.5 21" stroke="#030024" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    titulo: 'Colaboração',
    descricao: 'Pesquisa aberta com comunidade e academia',
    icon: (
      <svg viewBox="0 0 36 36" width="36" height="36" fill="none" className="block size-[36px]" aria-hidden="true">
        <circle cx="13" cy="13" r="4.5" stroke="#030024" strokeWidth="3.5" />
        <circle cx="24" cy="14" r="3.5" stroke="#030024" strokeWidth="3.5" />
        <path d="M5.5 28.5C6.5 23.8 9.4 21.5 13 21.5C16.6 21.5 19.5 23.8 20.5 28.5" stroke="#030024" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M22 22C25.2 22 28.2 23.8 29.5 28.5" stroke="#030024" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    ),
  },
];

const CURADORIA_ETAPAS = [
  {
    titulo: 'Origem',
    descricao: 'Artigos científicos, relatórios oficiais e bases públicas',
    icon: (
      <svg viewBox="0 0 77 77" width="77" height="77" fill="none" className="block size-full" aria-hidden="true">
        <path
          d="M16 14H45L59 28V63H16V14Z"
          stroke="#030024"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M44 14V29H59M26 40H49M26 51H43" stroke="#030024" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    titulo: 'Atualidade',
    descricao: 'Priorização de dados recentes e histórico anual',
    icon: (
      <svg viewBox="0 0 77 77" width="77" height="77" fill="none" className="block size-full" aria-hidden="true">
        <circle cx="38.5" cy="38.5" r="27" stroke="#030024" strokeWidth="6.5" />
        <path d="M38.5 22V39L50 46" stroke="#030024" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    titulo: 'Relevância',
    descricao: 'Métricas de impacto ambiental, social e governança',
    icon: (
      <svg viewBox="0 0 77 77" width="77" height="77" fill="none" className="block size-full" aria-hidden="true">
        <path d="M16 58V40M31 58V28M46 58V34M61 58V19" stroke="#030024" strokeWidth="7" strokeLinecap="round" />
        <path d="M12 63H65" stroke="#030024" strokeWidth="6.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    titulo: 'Verificação',
    descricao: 'Checagem cruzada e sinalização de dados omitidos',
    icon: (
      <svg viewBox="0 0 77 77" width="77" height="77" fill="none" className="block size-full" aria-hidden="true">
        <path
          d="M38.5 11L62 21V37C62 51.5 52 61.2 38.5 66C25 61.2 15 51.5 15 37V21L38.5 11Z"
          stroke="#030024"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M27.5 39L35.5 47L50.5 31" stroke="#030024" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

type HomePageProps = {
  onNavigate: (path: string) => void;
};

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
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
                    <p className="mb-0">
                      Portal de transparência de informações sobre modelos de inteligências artificiais,
                    </p>
                    <p>
                      focado na disponibilização de dados precisos sobre as tecnologias.
                    </p>
                  </div>
                </div>
                <p className="font-inter font-normal text-[24px] sm:text-[28px] lg:text-[length:var(--size-h5)] max-w-[782px]">
                  No portal você poderá navegar por entre os modelos de inteligências artificiais, podendo analisar os seus dados e compará-las.
                </p>
              </div>

              <div className="flex flex-wrap gap-[16px] sm:gap-[24px] items-start">
                <a
                  href="/comparar"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/comparar');
                  }}
                  className="bg-[var(--cta-70)] inline-flex items-center justify-center gap-[10px] px-[20px] py-[10px] rounded-[12px] font-inter font-bold leading-normal text-[length:var(--size-p)] text-white whitespace-nowrap hover:opacity-90 transition-opacity"
                  data-name="CTA"
                >
                  <span>Comparar modelos</span>
                </a>
                <a
                  href="/modelos"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/modelos');
                  }}
                  className="border-2 border-[var(--cta-70)] border-solid inline-flex items-center justify-center gap-[10px] px-[20px] py-[10px] rounded-[12px] font-inter font-bold leading-normal text-[var(--cta-90)] text-[length:var(--size-p)] whitespace-nowrap hover:bg-[var(--cta-05)] transition-colors"
                  data-name="CTA"
                >
                  <span>Ver todos os modelos</span>
                </a>
              </div>
            </div>

            <div className="flex items-center justify-center shrink-0">
              <LogoAnimado />
            </div>
          </div>

          <a
            href="#modelos"
            aria-label="Rolar para Grandes Áreas"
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
        aria-label="Grandes áreas"
        className="w-full max-w-[1440px] px-4 sm:px-8 xl:px-[64px]"
      >
        <div className="flex flex-wrap gap-[24px] lg:gap-[36px] items-center justify-center w-full">
          {GRANDES_AREAS.map((area, idx) => (
            <GrandeAreaCard
              key={idx}
              titulo={area.titulo}
              hasImage={area.hasImage}
              imageSrc={area.imageSrc}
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
            Dados globais
          </h2>
        </div>

        <div className="flex flex-col gap-[36px] items-start w-full">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[24px] lg:gap-[36px] w-full justify-items-center">
            <GrandeNumero
              numero="R$ 195 bi"
              legenda="Custo de operação e manutenção"
              legendaSize="p"
            />
            <GrandeNumero
              numero="R$ 2,2 tri"
              legenda="Custo de hardware e infraestrutura"
              legendaSize="p"
            />
            <GrandeNumero
              numero="R$ 550 mi"
              legenda="Custo de treinamento"
              legendaSize="p"
            />
            <GrandeNumero
              numero="R$ 1,4 tri"
              legenda="Investimento privado global em IA"
              legendaSize="p"
            />
          </div>

          <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 lg:gap-4 w-full">
            {GRAFICOS_HOME.map((grafico) => (
              <GraficoPizza
                key={grafico.titulo}
                titulo={grafico.titulo}
                slices={grafico.slices}
              />
            ))}
          </div>

          <div className="flex flex-col items-end w-full">
            <Cta
              propriedade1="Texto"
              texto="Ver todos os dados"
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
            Fontes
          </h2>
        </div>

        <FontesCardPlaceholder />

        <div className="flex flex-col items-end w-full">
          <Cta
            propriedade1="Texto"
            texto="Ver todas as fontes"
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
              alt="Jovem equipe de design e pesquisa colaborando com notebooks e documentos"
              src="https://images.pexels.com/photos/4623107/pexels-photo-4623107.jpeg?auto=compress&cs=tinysrgb&w=900"
              loading="lazy"
              className="absolute inset-0 size-full object-cover pointer-events-none rounded-[20px]"
            />
          </div>

          <div className="flex flex-1 flex-col gap-[28px] lg:gap-[36px] items-start min-w-0 w-full">
            <h2 className="font-inter font-bold leading-normal text-[length:var(--size-h6)] text-[var(--cta-90)]">
              A iniciativa
            </h2>
            <div className="font-inter font-normal leading-normal text-[18px] lg:text-[length:var(--size-p)] text-[var(--text-dark)] w-full">
              <p>
                O Transparênc.IA é um portal de acesso às informações sobre as inteligências artificiais. A organização tem como propósito oferecer a transparência de dados importantes relacionados a essas ferramentas, para que os usuários possam fazer o balanço crítico das IAs que utilizam. Por meio de pesquisas intensas, a iniciativa busca apresentar as informações de maneira coerente e com clareza.
              </p>
            </div>
            <div className="flex flex-col items-end justify-center w-full">
              <Cta
                propriedade1="Texto"
                texto="Sobre a iniciativa"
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
            Valores
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] lg:gap-[36px] w-full max-w-[1338px]">
          {VALORES_HOME.map((valor) => (
            <ValoresCard
              key={valor.titulo}
              titulo={valor.titulo}
              descricao={valor.descricao}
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
              De onde vem os dados
            </h2>
            <div className="font-inter font-normal leading-normal text-[18px] lg:text-[length:var(--size-p)] text-[var(--text-dark)] w-full">
              <p>
                Como um dos principais objetivos da iniciativa é oferecer dados claros e totalmente transparentes, as informações contidas no site são originárias de pesquisas intensas e confiáveis. Assim, os dados obtidos vêm de portais focados em assuntos de tecnologias, artigos científicos e de descrições dadas pelas empresas de IA.
              </p>
            </div>
          </div>

          <div className="relative rounded-full shrink-0 size-[200px] sm:size-[238.842px] overflow-hidden">
            <img
              alt="Visualização de grafo de rede com linhas e nós luminosos em azul índigo"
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
            Curadoria
          </h2>
        </div>

        <div className="flex flex-col xl:flex-row items-center justify-between gap-4 xl:gap-0 w-full">
          {CURADORIA_ETAPAS.map((etapa, idx) => (
            <React.Fragment key={etapa.titulo}>
              <GrandeNumero
                propriedade1="Variante 2"
                icon={etapa.icon}
                legenda={
                  <>
                    <strong className="font-bold">{etapa.titulo}</strong>
                    <br />
                    {etapa.descricao}
                  </>
                }
              />
              {idx < CURADORIA_ETAPAS.length - 1 && (
                <div className="flex items-center justify-center shrink-0 xl:h-[22.268px] xl:w-[8.229px]">
                  <div className="xl:-rotate-90">
                    <img
                      alt=""
                      src="/assets/cff57.svg"
                      width={22}
                      height={8}
                      className="block w-[22.268px] h-[8.229px]"
                    />
                  </div>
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
