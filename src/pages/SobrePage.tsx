import React from 'react';
import { GrandeNumero } from '../components/GrandeNumero';
import { LogoAnimado } from '../components/LogoAnimado';
import { ValoresCard } from '../components/ValoresCard';
import { VALORES_DATA } from '../data/valores';

const IMPACTO_KPIS = [
  { numero: '24+', legenda: 'Modelos analisados' },
  { numero: '85+', legenda: 'Fontes verificadas' },
  { numero: '420+', legenda: 'Dados publicados' },
  { numero: '12 mil', legenda: 'Pessoas alcançadas' },
  { numero: '1', legenda: 'Parceiro institucional' },
  { numero: '14', legenda: 'Países mapeados' },
];

export const SobrePage: React.FC = () => {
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
            Sobre a iniciativa
          </h1>
          <p className="font-inter font-normal text-[18px] lg:text-[length:var(--size-h6)] w-full whitespace-pre-wrap break-words">
            O Transparênc.IA é um portal de acesso às informações sobre as inteligências artificiais. A organização tem como propósito oferecer a transparência de dados importantes relacionados a essas ferramentas, para que os usuários possam fazer o balanço crítico das IAs que utilizam. Por meio de pesquisas intensas, a iniciativa busca apresentar as informações de maneira coerente e com clareza.
          </p>
        </div>
      </section>

      {/* Nossos valores (cards) */}
      <section className="flex flex-col gap-[48px] items-center w-full">
        <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[32px] lg:text-[length:var(--size-h4)] text-center">
          Nossos valores
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-[36px] gap-y-[32px] lg:gap-y-[49px] w-full">
          {VALORES_DATA.map((valor) => (
            <ValoresCard
              key={valor.titulo}
              titulo={valor.titulo}
              descricao={valor.descricao}
              icon={valor.icon}
            />
          ))}
        </div>
      </section>

      {/* História */}
      <section className="flex flex-col lg:flex-row gap-[40px] lg:gap-[80px] items-center w-full">
        <div className="flex flex-1 flex-col gap-[24px] items-start leading-normal min-w-0 text-[var(--text-dark)] w-full">
          <h2 className="font-inter font-bold text-[32px] lg:text-[length:var(--size-h4)] w-full">
            História
          </h2>
          <div className="font-inter font-normal text-[18px] lg:text-[length:var(--size-h6)] w-full flex flex-col gap-6 break-words">
            <p>
              O projeto se originou da intenção de proporcionar uma fonte confiável de informações sobre inteligências artificiais. O grupo fundador da iniciativa compõe estudantes de design, e comumente em seus trabalhos e estudos o assunto da inteligência artificial é debatido: Será que realmente é uma boa ideia se aliar a essa ferramenta?
            </p>
            <p>
              Por meio de pesquisas sobre as diversas áreas do Design, foi percebido que a integração da IA nesses meios já não era evitável. Softwares contam com cada vez mais funções generativas, portais de pesquisa utilizam IAs para suas informações e até mesmo a ferramenta passou a auxiliar aspectos de trabalho dos designers, assim como em diferentes profissões. Então, tendo em vista atividades cada vez mais integradas com a inteligência artificial, as incertezas a respeito de seus impactos também aumentaram.
            </p>
          </div>
        </div>

        <div className="relative rounded-[36px] shrink-0 size-[260px] sm:size-[314px] overflow-hidden">
          <img
            alt="Estudantes e designers colaborando ao redor de notebooks em um estúdio moderno"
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
            alt="Pesquisadores e profissionais analisando gráficos e dados em equipe ao redor de uma mesa"
            src="https://images.unsplash.com/photo-1758873271761-6cfe9b4f000c?auto=format&fit=crop&w=900&q=80"
            loading="lazy"
            className="absolute inset-0 size-full object-cover pointer-events-none rounded-[36px]"
          />
        </div>

        <div className="flex flex-1 flex-col items-start min-w-0 w-full">
          <p className="font-inter font-normal leading-normal text-[var(--text-dark)] text-[18px] lg:text-[length:var(--size-h6)] w-full whitespace-pre-wrap break-words">
            Assim, a ideia do Transparênc.IA veio como uma solução para sanar as dúvidas frequentes sobre as IAs. Como um portal de transparência, o seu objetivo é oferecer o maior número de dados a respeito da IA, desde suas fontes de composição e datasets até os seus impactos sociais e ambientais. Sempre objetivando pela clareza dos dados, as informações obtidas são colocadas nas páginas, e as não divulgadas são classificadas como tal. Assim, o Transparênc.IA tem a intenção de que cada vez mais corporações, profissionais, e indivíduos em geral que utilizam as IAs possam ter as respostas que procuram sobre as ferramentas.
          </p>
        </div>
      </section>

      {/* Nosso impacto (KPIs) */}
      <section className="flex flex-col gap-[48px] items-center w-full">
        <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[32px] lg:text-[length:var(--size-h4)] text-center">
          Nosso impacto
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-[24px] lg:gap-[40px] w-full">
          {IMPACTO_KPIS.map((kpi) => (
            <GrandeNumero
              key={kpi.legenda}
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
          Parceiros
        </h2>
        <div className="flex flex-wrap items-center justify-center gap-[24px] lg:gap-[48px] w-full">
          <div className="h-[230px] relative rounded-[36px] w-full sm:w-[294px] overflow-hidden bg-white shadow-[0px_10px_10px_0px_var(--elevation-1)] flex items-center justify-center p-8">
            <img
              alt="Logotipo oficial da Universidade Tecnológica Federal do Paraná (UTFPR)"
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
