import React, { useState } from 'react';
import { GraficoPizza } from '../components/GraficoPizza';

const MODEL_OPTIONS = ['GPT - 6 Astra', 'Gemini', 'Claude', 'ChatGPT'];

const COMPARE_YEARS = ['2020', '2021', '2022', '2023', '2024', '2025', '2026'];
const COMPARE_BAR_HEIGHTS = [138.143, 159.234, 101.235, 24.606, 110.374, 170.834, 78.387];
const Y_LABELS = Array.from({ length: 8 }, () => '1 bi');

const COMPARISON_AREAS = [
  { id: 0, title: 'Impacto ambiental e sustentabilidade social' },
  { id: 1, title: 'Impacto ambiental e sustentabilidade social' },
  { id: 2, title: 'Impacto ambiental e sustentabilidade social' },
  { id: 3, title: 'Impacto ambiental e sustentabilidade social' },
  { id: 4, title: 'Impacto ambiental e sustentabilidade social' },
];

type ModelSelectorProps = {
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
};

const ModelSelector: React.FC<ModelSelectorProps> = ({ value, onChange, ariaLabel }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative z-20">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={ariaLabel}
        className="border-[0.5px] border-black border-solid flex items-center justify-between px-[17px] py-[8px] rounded-[8px] w-[213px] cursor-pointer hover:bg-black/5 transition-colors bg-transparent"
        data-name="Seleção de modelo"
      >
        <span className="font-inter font-semibold leading-normal text-[length:var(--size-p)] text-black whitespace-nowrap">
          {value}
        </span>
        <span className="relative shrink-0 size-[8px] inline-flex items-center justify-center">
          <img
            alt=""
            src="/assets/64e1548f8e9dede4.svg"
            width={8}
            height={8}
            className={`block size-[8px] transition-transform ${open ? 'rotate-180' : ''}`}
          />
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute left-0 top-[46px] z-30 w-[213px] bg-[var(--superfice)] border border-black/20 rounded-[8px] py-1 shadow-lg"
        >
          {MODEL_OPTIONS.map((option) => (
            <li key={option}>
              <button
                type="button"
                role="option"
                aria-selected={value === option}
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
                className="w-full text-left px-4 py-2 font-inter font-medium text-[16px] text-[var(--text-dark)] hover:bg-[var(--card)] cursor-pointer"
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const MacarraoBarCard: React.FC = () => {
  return (
    <div className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex flex-col gap-[10px] items-start justify-center p-5 sm:p-[24px] rounded-[32px] w-full min-h-[340px]">
      <div className="flex items-center justify-center p-[10px]">
        <h3 className="font-inter font-semibold leading-normal text-[26px] sm:text-[length:var(--size-h5)] text-black text-center whitespace-nowrap">
          Macarrão
        </h3>
      </div>

      <div className="w-full overflow-x-auto pb-2">
        <div className="h-[210.906px] relative w-[335.341px]" data-name="Gráfico de barra/Ano">
          <div className="absolute h-[149.743px] left-[24.78px] top-[6.68px] w-[308.626px]">
            <img alt="" src="/assets/8730e2a807b1b87f.svg" className="block max-w-none size-full" />
          </div>

          <div className="absolute flex gap-[16.521px] h-[170.834px] items-end justify-center left-[46.75px] top-[6.68px]">
            {COMPARE_BAR_HEIGHTS.map((h, idx) => (
              <div
                key={idx}
                style={{ height: `${h}px` }}
                className={`bg-[var(--cta-70)] shrink-0 ${
                  idx === 2 || idx === 3 ? 'w-[27.066px]' : 'w-[26.715px]'
                }`}
              />
            ))}
          </div>

          <div className="absolute h-[171.01px] left-[18.81px] top-[6.5px] w-[314.074px]">
            <img alt="" src="/assets/e8243d5fc4a38d1c.svg" className="block max-w-none size-full" />
          </div>

          <div className="absolute flex flex-col font-inter font-bold gap-[8.315px] items-start leading-normal left-0 text-[10.905px] text-[var(--text-dark)] text-center top-[-0.87px] w-[22.901px]">
            {Y_LABELS.map((label, idx) => (
              <p key={idx} className="w-full">
                {label}
              </p>
            ))}
          </div>

          <div className="absolute flex font-inter font-bold items-center justify-between leading-normal left-[46.75px] text-[10.905px] text-[var(--text-dark)] text-center top-[189.82px] w-[288.238px] whitespace-nowrap">
            {COMPARE_YEARS.map((yr) => (
              <span key={yr}>{yr}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export const CompararModelosPage: React.FC = () => {
  const [modelLeft, setModelLeft] = useState('GPT - 6 Astra');
  const [modelRight, setModelRight] = useState('GPT - 6 Astra');
  const [openAccordions, setOpenAccordions] = useState<Record<number, boolean>>({
    0: true,
    1: false,
    2: false,
    3: false,
    4: false,
  });

  const toggleAccordion = (id: number) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div
      className="mx-auto flex w-full max-w-[1440px] flex-col gap-[64px] lg:gap-[96px] items-center px-4 sm:px-8 xl:px-[60px] py-[48px] lg:py-[80px]"
      data-name="Comparação de modelos"
    >
      {/* Título e introdução */}
      <section className="flex flex-col gap-[24px] items-start leading-normal text-[var(--text-dark)] w-full">
        <h1 className="font-inter font-bold text-[28px] lg:text-[length:var(--size-h5)] w-full">
          Comparação de modelos
        </h1>
        <p className="font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] w-full break-words">
          Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum
        </p>
      </section>

      {/* Seletores VS + Veredito */}
      <section className="flex flex-col gap-[24px] items-center w-full">
        <div className="flex flex-col lg:flex-row gap-[36px] items-center justify-center w-full">
          {/* Modelo 1 */}
          <div className="drop-shadow-[0px_10px_5px_var(--elevation-1)] flex flex-col gap-[32px] items-center justify-center px-4 sm:px-[64px] py-[32px] rounded-[12px]">
            <ModelSelector
              value={modelLeft}
              onChange={setModelLeft}
              ariaLabel="Selecionar primeiro modelo"
            />
            <div className="flex flex-col gap-[18px] items-center">
              <div className="border border-[#afafaf] border-solid relative rounded-[500px] shrink-0 size-[220px] sm:size-[259px] overflow-hidden">
                <img
                  alt={modelLeft}
                  src="/assets/57585ffd080e42ae.png"
                  className="absolute h-[100.11%] left-[-7.09%] max-w-none top-[0.01%] w-[156.06%]"
                />
              </div>
              <div className="flex flex-col gap-[18px] items-center w-full">
                <div className="flex flex-col gap-[8px] items-center w-full">
                  <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[26px] sm:text-[length:var(--size-h5)] text-center whitespace-nowrap">
                    {modelLeft}
                  </h2>
                  <div className="flex gap-[24px] items-center justify-center">
                    <span className="font-inter font-semibold text-[12px] text-[#afafaf] whitespace-nowrap">
                      Lançado em 12/12/12
                    </span>
                    <span
                      className="border-[1.5px] border-[var(--cta-40)] border-solid flex items-center justify-center px-[8px] py-[4px] rounded-[8px] font-inter font-semibold text-[12px] text-[var(--cta-40)] whitespace-nowrap"
                      data-name="Chip - área"
                    >
                      Chatbot
                    </span>
                  </div>
                </div>
                <p className="font-inter font-normal leading-normal text-[length:var(--size-small)] text-black text-center max-w-[373px]">
                  Donec tortor. lacus, tortor. lacus, ex Morbi elit. varius varius Donec tortor. lacus, tortor. lacus, ex Morbi elit. varius varius
                </p>
              </div>
            </div>
          </div>

          {/* VS */}
          <div className="drop-shadow-[0px_10px_5px_var(--elevation-1)] flex items-center justify-center rounded-full shrink-0 size-[72px] lg:size-[100px]">
            <span className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[28px] lg:text-[length:var(--size-h5)] text-center whitespace-nowrap">
              VS
            </span>
          </div>

          {/* Modelo 2 */}
          <div className="drop-shadow-[0px_10px_5px_var(--elevation-1)] flex flex-col gap-[32px] items-center justify-center px-4 sm:px-[64px] py-[32px] rounded-[12px]">
            <ModelSelector
              value={modelRight}
              onChange={setModelRight}
              ariaLabel="Selecionar segundo modelo"
            />
            <div className="flex flex-col gap-[18px] items-center">
              <div className="border border-[#afafaf] border-solid relative rounded-[500px] shrink-0 size-[220px] sm:size-[259px] overflow-hidden">
                <img
                  alt={modelRight}
                  src="/assets/57585ffd080e42ae.png"
                  className="absolute h-[100.11%] left-[-7.09%] max-w-none top-[0.01%] w-[156.06%]"
                />
              </div>
              <div className="flex flex-col gap-[18px] items-center w-full">
                <div className="flex flex-col gap-[8px] items-center w-full">
                  <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[26px] sm:text-[length:var(--size-h5)] text-center whitespace-nowrap">
                    {modelRight}
                  </h2>
                  <div className="flex gap-[24px] items-center justify-center">
                    <span className="font-inter font-semibold text-[12px] text-[#afafaf] whitespace-nowrap">
                      Lançado em 12/12/12
                    </span>
                    <span
                      className="border-[1.5px] border-[var(--cta-40)] border-solid flex items-center justify-center px-[8px] py-[4px] rounded-[8px] font-inter font-semibold text-[12px] text-[var(--cta-40)] whitespace-nowrap"
                      data-name="Chip - área"
                    >
                      Chatbot
                    </span>
                  </div>
                </div>
                <p className="font-inter font-normal leading-normal text-[length:var(--size-small)] text-black text-center max-w-[373px]">
                  Donec tortor. lacus, tortor. lacus, ex Morbi elit. varius varius Donec tortor. lacus, tortor. lacus, ex Morbi elit. varius varius
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Veredito */}
        <div className="flex flex-col font-inter font-normal gap-[12px] items-center leading-normal text-[var(--text-dark)] text-[length:var(--size-p)] text-center w-full">
          <p>Veredito:</p>
          <div
            className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex flex-col gap-[12px] items-center justify-center px-[18px] py-[24px] rounded-[24px] w-full max-w-[375px]"
            data-name="Grande número"
          >
            <p className="w-full">{modelLeft} é mais transparente</p>
            <p className="w-full">Gemini é mais sustentável</p>
          </div>
        </div>
      </section>

      {/* Comparação de transparência */}
      <section className="flex flex-col gap-[48px] items-start w-full">
        <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[length:var(--size-h6)]">
          Comparação de transparência
        </h2>

        <div className="flex flex-col gap-[32px] items-start w-full">
          <div className="flex flex-col gap-[12px] items-start w-full">
            <p className="font-inter font-semibold leading-normal text-[var(--text-dark)] text-[length:var(--size-small)]">
              Modelo 1
            </p>
            <div className="h-[20px] w-full overflow-hidden rounded-full bg-[var(--cta-10)]">
              <img
                alt="4 de 12 critérios atendidos"
                src="/assets/bd9d8f27093bd1e9.svg"
                className="block size-full object-cover"
              />
            </div>
            <div className="flex items-center justify-end w-full">
              <span className="font-inter font-semibold text-[12px] text-[var(--text-dark)]">
                4/12 critérios atendidos
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-[12px] items-start w-full">
            <p className="font-inter font-semibold leading-normal text-[var(--text-dark)] text-[length:var(--size-small)]">
              Modelo 2
            </p>
            <div className="h-[20px] w-full overflow-hidden rounded-full bg-[var(--cta-10)]">
              <img
                alt="7 de 12 critérios atendidos"
                src="/assets/f4c5b3e481ea40bb.svg"
                className="block size-full object-cover"
              />
            </div>
            <div className="flex items-center justify-end w-full">
              <span className="font-inter font-semibold text-[12px] text-[var(--text-dark)]">
                7/12 critérios atendidos
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Comparação de dados */}
      <section className="flex flex-col gap-[40px] items-start w-full">
        <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[length:var(--size-h6)]">
          Comparação de dados
        </h2>

        <div className="flex flex-col gap-[18px] items-start w-full">
          {COMPARISON_AREAS.map((area, idx) => {
            const isOpen = openAccordions[area.id];
            return (
              <div key={area.id} className="flex flex-col gap-[32px] w-full">
                <button
                  type="button"
                  onClick={() => toggleAccordion(area.id)}
                  aria-expanded={isOpen}
                  className={`flex items-center justify-between gap-4 w-full text-left cursor-pointer group ${
                    idx > 0 ? 'border-t border-[#afafaf] pt-[18px]' : ''
                  }`}
                >
                  <div className="flex gap-[18px] items-center min-w-0">
                    <div className="bg-[#d9d9d9] rounded-full shrink-0 size-[56px] sm:size-[73px]" />
                    <div className="flex flex-col gap-[8px] items-start justify-center min-w-0">
                      <span className="font-inter font-semibold leading-normal text-[var(--text-dark)] text-[20px] sm:text-[length:var(--size-h6)] break-words group-hover:text-[var(--cta-70)] transition-colors">
                        {area.title}
                      </span>
                      <div className="flex flex-wrap gap-[10px] items-start">
                        {[0, 1, 2].map((chipIdx) => (
                          <span
                            key={chipIdx}
                            className="border-[1.5px] border-[var(--cta-40)] border-solid flex items-center justify-center px-[8px] py-[4px] rounded-[8px] font-inter font-semibold text-[12px] text-[var(--cta-40)] whitespace-nowrap"
                            data-name="Chip - área"
                          >
                            Lorem ipsum
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <span className="relative shrink-0 size-[24px] inline-flex items-center justify-center">
                    <img
                      alt=""
                      src="/assets/7c70e5eb943ed2f2.svg"
                      width={24}
                      height={24}
                      className={`block size-[24px] transition-transform duration-200 ${
                        isOpen ? '' : 'rotate-180'
                      }`}
                    />
                  </span>
                </button>

                {isOpen && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-[18px] w-full">
                    <MacarraoBarCard />
                    <MacarraoBarCard />
                    <MacarraoBarCard />
                    <div className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex min-h-[486px] items-center justify-center p-[24px] rounded-[32px] w-full">
                      <GraficoPizza titulo="Consumo de água" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
