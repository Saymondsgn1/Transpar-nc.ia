import React, { useState } from 'react';
import { Cta } from '../components/Cta';
import { GraficoPizza } from '../components/GraficoPizza';
import { GrandeNumero } from '../components/GrandeNumero';
import { StarRating } from '../components/StarRating';

const Y_LABELS = Array.from({ length: 8 }, () => '1 bi');
const YEARS = ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'];

const BAR_HEIGHTS = [
  224.513, 142.248, 258.789, 164.528, 39.99, 179.382, 277.642, 121.682,
];

const BAR_ICONS = [
  '/assets/88600c2c740caea5.png',
  '/assets/9b880e2928bd9808.png',
  '/assets/88600c2c740caea5.png',
  '/assets/88600c2c740caea5.png',
  '/assets/88600c2c740caea5.png',
  '/assets/88600c2c740caea5.png',
  '/assets/88600c2c740caea5.png',
  '/assets/88600c2c740caea5.png',
];

const INVESTIMENTOS_BARS = [
  { value: '7.3 bi', label: 'I.A.', widthPx: 897 },
  { value: '7.3 bi', label: 'Educação', widthPx: 340 },
  { value: '7.3 bi', label: 'Educação', widthPx: 711 },
  { value: '7.3 bi', label: 'Educação', widthPx: 396 },
  { value: '7.3 bi', label: 'Educação', widthPx: 602 },
  { value: '7.3 bi', label: 'Educação', widthPx: 78 },
  { value: '7.3 bi', label: 'Educação', widthPx: 395 },
  { value: '7.3 bi', label: 'Educação', widthPx: 826 },
  { value: '7.3 bi', label: 'Educação', widthPx: 269 },
];

const DATA_CENTER_OPTIONS = [
  'Todos os data centers',
  'América do Norte',
  'Europa',
  'Ásia-Pacífico',
  'América Latina',
];

const GraficoDeSeta: React.FC = () => {
  return (
    <div className="w-full overflow-x-auto pb-2" data-name="Gráfico de seta">
      <div className="flex flex-col gap-[18.281px] items-start w-[545px]">
        <div className="h-[315.346px] relative shrink-0 w-full">
          <div className="absolute h-[277.927px] left-[30.56px] top-[10.57px] w-[501.197px]">
            <div className="absolute inset-[-0.16%_0]">
              <img alt="" src="/assets/77bf8aeba20acd07.svg" className="block max-w-none size-full" />
            </div>
          </div>
          <div className="absolute h-[281.355px] left-[31.42px] top-[7.43px] w-[507.296px]">
            <div className="absolute inset-[-0.71%_-0.39%]">
              <img alt="" src="/assets/c57d27cdbc3c2b7c.svg" className="block max-w-none size-full" />
            </div>
          </div>
          <div className="absolute h-[189.379px] left-[31.42px] top-[99.4px] w-[506.439px]">
            <div className="absolute inset-[-1.28%_-0.39%_-1.06%_-0.39%]">
              <img alt="" src="/assets/d10f8d595ed8b344.svg" className="block max-w-none size-full" />
            </div>
          </div>
          <div className="absolute h-[243.65px] left-[31.42px] top-[45.13px] w-[500.726px]">
            <div className="absolute inset-[-0.86%_-0.4%_-0.82%_-0.4%]">
              <img alt="" src="/assets/fe0979c2c07922ee.svg" className="block max-w-none size-full" />
            </div>
          </div>

          <div className="absolute flex flex-col font-inter font-semibold gap-[18.281px] items-start leading-normal left-0 text-[14.179px] text-[#afafaf] text-center top-0 w-[28.358px]">
            {Y_LABELS.map((label, idx) => (
              <p key={idx} className="w-full">
                {label}
              </p>
            ))}
          </div>

          <div className="absolute flex font-inter font-semibold gap-[26.585px] items-center leading-normal left-[75.98px] text-[14.179px] text-[#afafaf] text-center top-[298.21px] whitespace-nowrap">
            {YEARS.map((yr) => (
              <p key={yr}>{yr}</p>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between w-full">
          <div className="flex gap-[5.713px] items-center justify-center">
            <div className="bg-[var(--cta-60)] shrink-0 size-[18.657px]" />
            <p className="font-inter font-semibold leading-normal text-[14.179px] text-[var(--cta-90)] text-center whitespace-nowrap">
              Lorem ipsum
            </p>
          </div>
          <div className="flex gap-[5.713px] items-center justify-center">
            <div className="bg-[var(--orange-60)] shrink-0 size-[18.657px]" />
            <p className="font-inter font-semibold leading-normal text-[14.179px] text-[var(--cta-90)] text-center whitespace-nowrap">
              Lorem ipsum
            </p>
          </div>
          <div className="flex gap-[5.713px] items-center justify-center">
            <div className="bg-[var(--yellow-20)] shrink-0 size-[18.657px]" />
            <p className="font-inter font-semibold leading-normal text-[14.179px] text-[var(--cta-90)] text-center whitespace-nowrap">
              Lorem ipsum
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const GraficoDeBarra: React.FC = () => {
  return (
    <div className="w-full overflow-x-auto pb-2" data-name="Gráfico de barra">
      <div className="h-[342px] relative w-[555px]">
        <div className="flex gap-[26.85px] h-[277.642px] items-end justify-center left-[65.48px] top-[9.46px] absolute">
          {BAR_HEIGHTS.map((h, idx) => (
            <div
              key={idx}
              style={{ height: `${h}px` }}
              className="bg-[var(--cta-70)] shrink-0 w-[34.848px]"
            />
          ))}
        </div>

        <div className="absolute h-[277.927px] left-[40.06px] top-[10.17px] w-[511.14px]">
          <div className="absolute inset-[-0.36%_-0.2%]">
            <img alt="" src="/assets/bdd2d23096a02cc8.svg" className="block max-w-none size-full" />
          </div>
        </div>

        <div className="absolute flex flex-col font-inter font-semibold gap-[16px] items-end justify-center leading-normal left-0 text-[length:var(--size-small)] text-[#afafaf] text-right top-[-2px] w-[34px]">
          {Y_LABELS.map((label, idx) => (
            <p key={idx} className="w-full">
              {label}
            </p>
          ))}
        </div>

        <div className="absolute flex gap-[17.138px] items-center left-[60.34px] top-[297.81px]">
          {BAR_ICONS.map((iconSrc, idx) => (
            <div key={idx} className="relative shrink-0 size-[44.56px]">
              <img
                alt=""
                src={iconSrc}
                width={45}
                height={45}
                className="block size-[44.56px]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

type DadosGlobaisPageProps = {
  onNavigate?: (path: string) => void;
};

export const DadosGlobaisPage: React.FC<DadosGlobaisPageProps> = ({ onNavigate }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('Lorem ipsum');

  return (
    <div className="flex flex-col w-full" data-name="Dados globais">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[64px] lg:gap-[96px] items-center px-4 sm:px-8 xl:px-[60px] py-[48px] lg:py-[80px]">
        {/* Dados globais header + 6 KPIs */}
        <section className="flex flex-col gap-[32px] items-start w-full">
          <div className="flex flex-col gap-[24px] items-start leading-normal text-[var(--text-dark)] w-full">
            <h1 className="font-inter font-bold text-[28px] lg:text-[length:var(--size-h5)] w-full">
              Dados globais
            </h1>
            <p className="font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] w-full break-words">
              Os dados a respeito das inteligências artificiais no site correspondem a valores de todo o mundo. Com as fontes mais recentes, sobre diferentes países, o Transparênc.IA reúne as informações de um contexto global, prezando pela atualização dos números e pelo registro de anos anteriores. Por meio desses comparativos, é possível fazer um balanço crítico dos impactos que essas tecnologias geram.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-[24px] lg:gap-[40px] w-full">
            {Array.from({ length: 6 }).map((_, idx) => (
              <GrandeNumero
                key={idx}
                labelFirst
                numero="R$ 00000"
                legenda="Custo de operação e manutenção"
                className="w-full"
              />
            ))}
          </div>
        </section>

        {/* Investimento — 2 colunas */}
        <section className="flex flex-col xl:flex-row gap-[24px] items-stretch justify-center w-full">
          <div className="bg-[var(--card)] drop-shadow-[0px_6.607px_3.304px_var(--elevation-1)] flex flex-col gap-[18.161px] items-start p-6 sm:p-[34.323px] rounded-[15.858px] shrink-0 w-full xl:w-[615.15px] max-w-full overflow-hidden">
            <h2 className="font-inter font-bold leading-normal text-[length:var(--size-p)] text-[var(--text-dark)]">
              Investimentos totais
            </h2>
            <GraficoDeSeta />
          </div>

          <div className="flex flex-1 flex-col gap-6 items-start justify-between min-w-0 text-[var(--text-dark)] w-full">
            <div className="flex flex-col gap-[24px] items-start w-full">
              <h2 className="font-inter font-bold leading-normal text-[28px] lg:text-[length:var(--size-h5)] w-full">
                Investimento
              </h2>
              <div className="font-inter font-normal leading-normal text-[18px] lg:text-[length:var(--size-p)] w-full flex flex-col gap-5 break-words">
                <p>
                  O investimento para construir uma inteligência artificial é separado para diferentes etapas. A maior parcela de custos para a empresa se refere às pesquisas da IA, seus testes de arquitetura e treinamentos preliminares para o funcionamento. Uma parte significativamente menor é destinada para o treino final de lançamento da ferramenta.
                </p>
                <p>
                  Para garantir o investimento, as empresas responsáveis se aliam a acionistas que investem na pesquisa. No entanto, nem sempre o investimento em modelos mais avançados traz um retorno aos custos.
                </p>
              </div>
            </div>
            <Cta
              propriedade1="Preenchido (escuro)"
              booleano={false}
              texto="Ver todos os modelos"
              className="font-bold [&_span]:font-bold [&_span]:text-[length:var(--size-p)]"
              onClick={() => onNavigate?.('/modelos')}
            />
          </div>
        </section>

        {/* Consumo hídrico dos maiores modelos (3 cards de Gráfico Pizza) */}
        <section className="flex flex-col gap-[32px] items-start w-full">
          <div className="flex flex-col gap-[12px] items-start leading-normal text-[var(--text-dark)] w-full">
            <h2 className="font-inter font-bold text-[28px] lg:text-[length:var(--size-h5)] w-full">
              Consumo hídrico dos maiores modelos
            </h2>
            <p className="font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] w-full break-words">
              Para o funcionamento de seus Datasets, as empresas de inteligências artificiais precisam realizar um grande consumo hídrico. Os dados dos seguintes gráficos são referentes ao consumo de dois dos maiores modelos de IAs: ChatGPT e Gemini.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-[24px] lg:gap-[40px] w-full justify-items-center">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-[var(--card)] drop-shadow-[0px_8.802px_4.401px_var(--elevation-1)] flex min-h-[428px] items-center justify-center p-[21.126px] rounded-[28.168px] w-full max-w-[409px]"
              >
                <GraficoPizza titulo="Consumo de água" />
              </div>
            ))}
          </div>
        </section>

        {/* Consumo dos maiores modelos (Barras) — 2 colunas */}
        <section className="flex flex-col-reverse xl:flex-row gap-[24px] items-stretch justify-center w-full">
          <div className="flex flex-1 flex-col gap-6 items-start justify-between min-w-0 text-[var(--text-dark)] w-full">
            <div className="flex flex-col gap-[24px] items-start w-full">
              <h2 className="font-inter font-bold leading-normal text-[28px] lg:text-[length:var(--size-h5)] w-full">
                Consumo dos maiores modelos
              </h2>
              <div className="font-inter font-normal leading-normal text-[18px] lg:text-[length:var(--size-p)] w-full flex flex-col gap-5 break-words">
                <p>
                  Os dados referentes aos maiores modelos de IA mostram um alto consumo de recursos. Os dados hídricos descrevem uma grande utilização de água durante os seus funcionamentos, em que uma conversa simples de 20 a 50 perguntas usa o equivalente a uma garrafa de 500 ml.
                </p>
                <p>
                  O mesmo valor para uma escala global de usuários mostra uma pegada hídrica significativa. Os valores de consumo de energia também relatam grande consumo, em que uma pergunta corresponde a cerca de 0.05 Wh. O mesmo número para os usuários de todo mundo soma a um consumo diário de 6kWh, energia capaz de acender 7,5 milhões de casas. Com futuros modelos que exigem ainda mais recursos, a projeção é que o consumo das IAs aumente.
                </p>
              </div>
            </div>
            <Cta
              propriedade1="Preenchido (escuro)"
              booleano={false}
              texto="Ver todos os modelos"
              className="font-bold [&_span]:font-bold [&_span]:text-[length:var(--size-p)]"
              onClick={() => onNavigate?.('/modelos')}
            />
          </div>

          <div className="bg-[var(--card)] drop-shadow-[0px_6.607px_3.304px_var(--elevation-1)] flex flex-col gap-[18.161px] items-start p-6 sm:p-[34.323px] rounded-[15.858px] shrink-0 w-full xl:w-[615.15px] max-w-full overflow-hidden">
            <h2 className="font-inter font-bold leading-normal text-[length:var(--size-p)] text-[var(--text-dark)]">
              Gasto em reais das soluções com mais usuários
            </h2>
            <GraficoDeBarra />
          </div>
        </section>

        {/* Mapa de calor */}
        <section className="flex flex-col gap-[48px] items-center w-full">
          <div className="flex flex-col gap-[33px] items-start w-full">
            <div className="flex flex-col gap-[12px] items-start leading-normal text-[var(--text-dark)] w-full">
              <h2 className="font-inter font-bold text-[28px] lg:text-[length:var(--size-h5)] w-full">
                Mapa de calor
              </h2>
              <p className="font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] w-full break-words">
                O recurso do Mapa de Calor descreve o consumo realizado pelos principais Datacenters do globo. Por meio do comparativo, é possível analisar quais empresas estão com maiores pegadas ecológicas.
              </p>
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-expanded={dropdownOpen}
                aria-haspopup="listbox"
                className="border-[0.5px] border-black border-solid flex gap-[16px] items-center justify-center px-[12px] py-[8px] rounded-[8px] shrink-0 cursor-pointer hover:bg-black/5 transition-colors"
                data-name="Filtro"
              >
                <span className="font-inter font-semibold leading-normal text-[12px] text-black whitespace-nowrap">
                  {selectedFilter}
                </span>
                <span className="relative shrink-0 size-[8px] inline-flex items-center justify-center">
                  <img
                    alt=""
                    src="/assets/64e1548f8e9dede4.svg"
                    width={8}
                    height={8}
                    className={`block size-[8px] transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
                  />
                </span>
              </button>

              {dropdownOpen && (
                <ul
                  role="listbox"
                  className="absolute left-0 top-[38px] z-20 min-w-[190px] bg-[var(--superfice)] border border-black/20 rounded-[8px] py-1 shadow-lg"
                >
                  {DATA_CENTER_OPTIONS.map((option) => (
                    <li key={option}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={selectedFilter === option}
                        onClick={() => {
                          setSelectedFilter(option);
                          setDropdownOpen(false);
                        }}
                        className="w-full text-left px-3 py-1.5 font-inter text-[12px] text-[var(--text-dark)] hover:bg-[var(--card)] cursor-pointer"
                      >
                        {option}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="w-full max-w-[1009.115px] aspect-[1009/665] relative">
            <img
              alt="Mapa de calor de data centers"
              src="/assets/8543771a991497e7.svg"
              className="block size-full object-contain"
            />
          </div>
        </section>

        {/* Investimentos globais */}
        <section className="flex flex-col gap-[48px] items-start w-full">
          <div className="flex flex-col gap-[12px] items-start leading-normal text-[var(--text-dark)] w-full">
            <h2 className="font-inter font-bold text-[length:var(--size-h6)] w-full">
              Investimentos globais
            </h2>
            <p className="font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] w-full break-words">
              As empresas de IAs realizam altos investimentos sobre suas tecnologias, desde seu funcionamento até seus impactos. Por meio dos gráficos é possível comparar os seus gastos para operação das inteligências artificiais e suas contribuições para reduzir os seus consumos ambientais e efeitos sociais.
            </p>
          </div>

          <div className="flex flex-col gap-[18px] items-start w-full">
            {INVESTIMENTOS_BARS.map((bar, idx) => (
              <div
                key={idx}
                className="flex flex-wrap sm:flex-nowrap gap-3 sm:gap-[40px] items-center w-full"
              >
                <div className="flex gap-[18px] h-[39px] items-center shrink-0">
                  <div className="bg-[var(--cta-70)] h-full rounded-[8px] shrink-0 w-[23px]" />
                  <p className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[22px] lg:text-[length:var(--size-h5)] whitespace-nowrap">
                    {bar.value}
                  </p>
                </div>
                <p className="font-inter font-medium leading-normal text-[var(--text-dark)] text-[22px] lg:text-[length:var(--size-h5)] w-[140px] sm:w-[220px] shrink-0">
                  {bar.label}
                </p>
                <div className="flex-1 min-w-[120px]">
                  <div
                    style={{ width: `${(bar.widthPx / 897) * 100}%`, maxWidth: `${bar.widthPx}px` }}
                    className="bg-[var(--cta-70)] h-[39px]"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <StarRating />
    </div>
  );
};
