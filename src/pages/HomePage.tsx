import React from 'react';
import { Cta } from '../components/Cta';
import { FontesCardPlaceholder } from '../components/FontesSectionPlaceholder';
import { GraficoPizza } from '../components/GraficoPizza';
import { GrandeAreaCard } from '../components/GrandeAreaCard';
import { GrandeNumero } from '../components/GrandeNumero';
import { LogoAnimado } from '../components/LogoAnimado';
import { StarRating } from '../components/StarRating';
import { ValoresCard } from '../components/ValoresCard';

const GRANDES_AREAS = [
  { titulo: 'Impacto ambiental e sustentabilidade', hasImage: true },
  { titulo: 'Recursos e infraestrutura', hasImage: true },
  { titulo: 'Resultados e desempenho', hasImage: true },
  { titulo: 'Impacto e humano', hasImage: true },
  { titulo: 'Desenvolvimento e funcionamento', hasImage: true },
  { titulo: 'Acesso e distribuição', hasImage: true },
  { titulo: 'Dados e propriedade intelectual', hasImage: true },
  { titulo: 'Privacidade e segurança', hasImage: true },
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
          className="pointer-events-none absolute left-0 lg:left-[18px] top-0 lg:top-[15px] h-[642px] w-full max-w-[804.166px] opacity-30"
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
              numero="R$ 00000"
              legenda="Custo de operação e manutenção"
              legendaSize="p"
            />
            <GrandeNumero
              numero="R$ 00000"
              legenda="Custo de hardware e infraestrutura"
              legendaSize="p"
            />
            <GrandeNumero
              numero="R$ 00000"
              legenda="Custo de treinamento"
              legendaSize="p"
            />
            <GrandeNumero
              numero="R$ 00000"
              legenda={
                <>
                  Lorem ipsum
                  <br />
                  Lorem ipsum
                </>
              }
              legendaSize="p"
            />
          </div>

          <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 lg:gap-4 w-full">
            <GraficoPizza titulo="Consumo de água" />
            <GraficoPizza titulo="Consumo de água" />
            <GraficoPizza titulo="Consumo de água" />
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
              alt=""
              src="/assets/268b2.png"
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
          <ValoresCard />
          <ValoresCard />
          <ValoresCard />
          <ValoresCard />
          <ValoresCard />
          <ValoresCard />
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
              alt=""
              src="/assets/268b2.png"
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
          <GrandeNumero
            propriedade1="Variante 2"
            legenda="Custo de hardware e infraestrutura"
          />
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
          <GrandeNumero
            propriedade1="Variante 2"
            legenda="Custo de hardware e infraestrutura"
          />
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
          <GrandeNumero
            propriedade1="Variante 2"
            legenda="Custo de hardware e infraestrutura"
          />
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
          <GrandeNumero
            propriedade1="Variante 2"
            legenda="Custo de hardware e infraestrutura"
          />
        </div>
      </section>

      <StarRating />
    </div>
  );
};
