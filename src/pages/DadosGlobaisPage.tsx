import React, { useState } from 'react';
import { GraficoPizza } from '../components/GraficoPizza';
import { GrandeNumero } from '../components/GrandeNumero';
import { StarRating } from '../components/StarRating';

const Y_LABELS = Array.from({ length: 8 }, () => '1 bi');
const YEARS = ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'];
const BAR_HEIGHTS = [341.384, 216.297, 393.504, 250.174, 60.806, 272.76, 422.169, 185.025];
const BAR_ICONS = [
  '/assets/9ff41.png',
  '/assets/c4b6d.png',
  '/assets/9ff41.png',
  '/assets/9ff41.png',
  '/assets/9ff41.png',
  '/assets/9ff41.png',
  '/assets/9ff41.png',
  '/assets/9ff41.png',
];

const INVESTIMENTOS_BARS = [
  { color: 'bg-[var(--cta-70)]', value: '7.3 bi', label: 'I.A.', widthPx: 897 },
  { color: 'bg-[var(--yellow-20)]', value: '7.3 bi', label: 'Educação', widthPx: 340 },
  { color: 'bg-[#de3238]', value: '7.3 bi', label: 'Educação', widthPx: 711 },
  { color: 'bg-[var(--orange-50)]', value: '7.3 bi', label: 'Educação', widthPx: 396 },
  { color: 'bg-[#399b00]', value: '7.3 bi', label: 'Educação', widthPx: 602 },
  { color: 'bg-[#2691a6]', value: '7.3 bi', label: 'Educação', widthPx: 78 },
  { color: 'bg-[var(--yellow-20)]', value: '7.3 bi', label: 'Educação', widthPx: 395 },
  { color: 'bg-[#de3238]', value: '7.3 bi', label: 'Educação', widthPx: 826 },
  { color: 'bg-[var(--cta-70)]', value: '7.3 bi', label: 'Educação', widthPx: 269 },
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
      <div className="flex flex-col gap-[27.797px] items-start w-[828.702px]">
        <div className="h-[479.501px] relative shrink-0 w-full">
          <div className="absolute h-[370.05px] left-[61.24px] top-[16.5px] w-[744.008px]">
            <div className="absolute inset-[-0.12%_0]">
              <img alt="" src="/assets/b0360.svg" className="block max-w-none size-full" />
            </div>
          </div>
          <div className="absolute h-[427.816px] left-[47.78px] top-[11.29px] w-[771.371px]">
            <div className="absolute inset-[-0.71%_-0.39%]">
              <img alt="" src="/assets/33797.svg" className="block max-w-none size-full" />
            </div>
          </div>
          <div className="absolute h-[287.961px] left-[47.78px] top-[151.15px] w-[770.068px]">
            <div className="absolute inset-[-1.28%_-0.39%_-1.06%_-0.39%]">
              <img alt="" src="/assets/9f093.svg" className="block max-w-none size-full" />
            </div>
          </div>
          <div className="absolute h-[370.484px] left-[47.78px] top-[68.62px] w-[761.382px]">
            <div className="absolute inset-[-0.86%_-0.4%_-0.82%_-0.4%]">
              <img alt="" src="/assets/72fbd.svg" className="block max-w-none size-full" />
            </div>
          </div>
          <div className="absolute h-[422.604px] left-[46.47px] top-[16.07px] w-[761.382px]">
            <div className="absolute inset-[-0.72%_-0.4%]">
              <img alt="" src="/assets/d4918.svg" className="block max-w-none size-full" />
            </div>
          </div>

          <div className="absolute flex flex-col font-inter font-bold gap-[27.797px] items-start leading-normal left-0 text-[21.257px] text-[var(--text-dark)] text-center top-0 w-[34.746px]">
            {Y_LABELS.map((label, idx) => (
              <p key={idx} className="w-full">
                {label}
              </p>
            ))}
          </div>

          <div className="absolute flex font-inter font-bold gap-[39.09px] items-center leading-normal left-[115.53px] text-[21.257px] text-[var(--text-dark)] text-center top-[453.44px] whitespace-nowrap">
            {YEARS.map((yr) => (
              <p key={yr}>{yr}</p>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pl-[42.986px] w-full">
          <div className="flex gap-[8.687px] items-center justify-center">
            <div className="bg-[#001eff] border-[1.737px] border-[var(--cta-90)] border-solid rounded-[3.475px] shrink-0 size-[20.848px]" />
            <p className="font-inter font-bold leading-normal text-[17.373px] text-[var(--cta-90)] text-center whitespace-nowrap">
              Memória RAM
            </p>
          </div>
          <div className="flex gap-[8.687px] items-center justify-center">
            <div className="bg-[red] border-[1.737px] border-[var(--cta-90)] border-solid rounded-[3.475px] shrink-0 size-[20.848px]" />
            <p className="font-inter font-bold leading-normal text-[17.373px] text-[var(--cta-90)] text-center whitespace-nowrap">
              GPU’S
            </p>
          </div>
          <div className="flex gap-[8.687px] items-center justify-center">
            <div className="bg-[#1eff00] border-[1.737px] border-[var(--cta-90)] border-solid rounded-[3.475px] shrink-0 size-[20.848px]" />
            <p className="font-inter font-bold leading-normal text-[17.373px] text-[var(--cta-90)] text-center whitespace-nowrap">
              Terrenos para data centers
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
      <div className="h-[526.409px] relative w-[828.703px]">
        <div className="absolute h-[370.05px] left-[61.24px] top-[16.5px] w-[763.553px]">
          <div className="absolute inset-[-0.12%_0]">
            <img alt="" src="/assets/90c99.svg" className="block max-w-none size-full" />
          </div>
        </div>

        <div className="absolute flex gap-[40.827px] h-[422.169px] items-end justify-center left-[115.53px] top-[16.5px]">
          {BAR_HEIGHTS.map((h, idx) => (
            <div
              key={idx}
              style={{ height: `${h}px` }}
              className="bg-[var(--yellow-20)] rounded-tl-[6.949px] rounded-tr-[6.949px] shrink-0 w-[52.988px]"
            />
          ))}
        </div>

        <div className="absolute h-[422.604px] left-[46.47px] top-[16.07px] w-[776.149px]">
          <div className="absolute inset-[-0.72%_-0.39%]">
            <img alt="" src="/assets/f10d2.svg" className="block max-w-none size-full" />
          </div>
        </div>

        <div className="absolute flex flex-col font-inter font-bold gap-[27.797px] items-start leading-normal left-0 text-[21.257px] text-[var(--text-dark)] text-center top-0 w-[34.746px]">
          {Y_LABELS.map((label, idx) => (
            <p key={idx} className="w-full">
              {label}
            </p>
          ))}
        </div>

        <div className="absolute flex gap-[26.06px] items-center left-[107.71px] top-[453.44px]">
          {BAR_ICONS.map((iconSrc, idx) => (
            <div key={idx} className="relative shrink-0 size-[67.756px]">
              <img
                alt=""
                src={iconSrc}
                width={68}
                height={68}
                className="block size-[67.756px]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const DadosGlobaisPage: React.FC = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);

  return (
    <div className="flex flex-col w-full" data-name="Dados globais">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[64px] items-center px-4 sm:px-8 xl:px-[60px] py-[48px] lg:py-[80px]">
        {/* Dados globais header + 6 KPIs */}
        <section className="flex flex-col gap-[48px] items-start w-full">
          <div className="flex flex-col gap-[24px] items-start leading-normal text-[var(--text-dark)] w-full">
            <h1 className="font-inter font-bold text-[28px] lg:text-[length:var(--size-h5)] w-full">
              Dados globais
            </h1>
            <p className="font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] w-full whitespace-pre-wrap break-words">
              {`Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum Donec tortor. lacus, ex Morbi elit. `}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-[24px] lg:gap-[40px] w-full">
            {Array.from({ length: 6 }).map((_, idx) => (
              <GrandeNumero
                key={idx}
                numero="R$ 00000"
                legenda="Custo de operação e manutenção"
                legendaSize="p"
                className="w-full"
              />
            ))}
          </div>
        </section>

        {/* Investimento — 2 colunas */}
        <section className="flex flex-col xl:flex-row gap-[36px] xl:gap-[48px] items-start justify-center w-full">
          <div className="bg-[var(--card)] flex flex-col gap-[27.149px] items-start p-5 sm:p-[27.149px] rounded-[23.705px] shrink-0 w-full xl:w-auto max-w-full overflow-hidden">
            <h2 className="font-inter font-bold leading-normal text-[24px] sm:text-[31.607px] text-[var(--text-dark)]">
              Gastos com soluções no geral
            </h2>
            <GraficoDeSeta />
          </div>

          <div className="flex flex-1 flex-col gap-[12px] items-start min-w-0 text-[var(--text-dark)] w-full">
            <h2 className="font-inter font-bold leading-normal text-[28px] lg:text-[length:var(--size-h5)] w-full">
              Investimento
            </h2>
            <p className="font-inter font-normal leading-normal text-[18px] lg:text-[length:var(--size-p)] w-full whitespace-pre-wrap break-words">
              {`Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. `}
            </p>
          </div>
        </section>

        {/* Consumo hídrico dos maiores modelos (3 cards de Gráfico Pizza) */}
        <section className="flex flex-col gap-[48px] items-start w-full">
          <div className="flex flex-col gap-[12px] items-start leading-normal text-[var(--text-dark)] w-full">
            <h2 className="font-inter font-bold text-[28px] lg:text-[length:var(--size-h5)] w-full">
              Consumo hídrico dos maiores modelos
            </h2>
            <p className="font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] w-full whitespace-pre-wrap break-words">
              {`Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. `}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-[24px] lg:gap-[48px] w-full justify-items-center">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex min-h-[486px] items-center justify-center p-[24px] rounded-[32px] w-full max-w-[408px]"
              >
                <GraficoPizza titulo="Consumo de água" />
              </div>
            ))}
          </div>
        </section>

        {/* Consumo dos maiores modelos (Barras) — 2 colunas */}
        <section className="flex flex-col-reverse xl:flex-row gap-[36px] xl:gap-[48px] items-start justify-center w-full">
          <div className="flex flex-1 flex-col gap-[12px] items-start min-w-0 text-[var(--text-dark)] w-full">
            <h2 className="font-inter font-bold leading-normal text-[28px] lg:text-[length:var(--size-h5)] w-full">
              Consumo dos maiores modelos
            </h2>
            <p className="font-inter font-normal leading-normal text-[18px] lg:text-[length:var(--size-p)] w-full whitespace-pre-wrap break-words">
              {`Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. `}
            </p>
          </div>

          <div className="bg-[var(--card)] drop-shadow-[0px_9.877px_4.939px_var(--elevation-1)] flex flex-col gap-[27.149px] items-start p-5 sm:p-[27.149px] rounded-[23.705px] shrink-0 w-full xl:w-auto max-w-full overflow-hidden">
            <h2 className="font-inter font-bold leading-normal text-[24px] sm:text-[31.607px] text-[var(--text-dark)]">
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
              <p className="font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] w-full whitespace-pre-wrap break-words">
                {`Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. `}
              </p>
            </div>

            <div className="relative flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-0 w-full max-w-[736px]">
              <p className="font-inter font-bold leading-normal text-[24px] lg:text-[length:var(--size-h5)] text-black whitespace-nowrap sm:mr-[-65px] z-10 pointer-events-none">
                Data centers
              </p>

              <div className="relative w-full sm:w-[550px]">
                <button
                  type="button"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  aria-expanded={dropdownOpen}
                  aria-haspopup="listbox"
                  className="bg-[#d9d9d9] h-[59px] rounded-[99px] w-full flex items-center justify-between pl-6 sm:pl-[85px] pr-6 cursor-pointer hover:brightness-95 transition"
                >
                  <span className="font-inter text-[16px] text-black/70 truncate">
                    {selectedFilter ?? ''}
                  </span>
                  <span className="h-[19px] w-[30px] shrink-0 flex items-center justify-center">
                    <img
                      alt=""
                      src="/assets/cefe1.svg"
                      width={30}
                      height={19}
                      className={`block transition-transform ${dropdownOpen ? 'rotate-180' : ''}`}
                    />
                  </span>
                </button>

                {dropdownOpen && (
                  <ul
                    role="listbox"
                    className="absolute left-0 right-0 top-[66px] z-20 bg-[#d9d9d9] rounded-[24px] py-2 shadow-lg border border-black/10"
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
                          className="w-full text-left px-6 py-2.5 font-inter text-[16px] text-[var(--text-dark)] hover:bg-black/5 cursor-pointer"
                        >
                          {option}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>

          <div className="w-full max-w-[1009.115px] aspect-[1009/665] relative">
            <img
              alt="Mapa de calor de data centers"
              src="/assets/de85d.svg"
              className="block size-full object-contain"
            />
          </div>
        </section>

        {/* Investimentos globais */}
        <section className="flex flex-col gap-[48px] items-start w-full">
          <div className="flex flex-col gap-[12px] items-start leading-normal text-[var(--text-dark)] w-full">
            <h2 className="font-inter font-bold text-[28px] lg:text-[length:var(--size-h5)] w-full">
              Investimentos globais
            </h2>
            <p className="font-inter font-normal text-[18px] lg:text-[length:var(--size-p)] w-full whitespace-pre-wrap break-words">
              {`Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. `}
            </p>
          </div>

          <div className="flex flex-col gap-[18px] items-start w-full">
            {INVESTIMENTOS_BARS.map((bar, idx) => (
              <div
                key={idx}
                className="flex flex-wrap sm:flex-nowrap gap-3 sm:gap-[40px] items-center w-full"
              >
                <div className="flex gap-[18px] h-[39px] items-center shrink-0">
                  <div className={`${bar.color} h-full rounded-[8px] shrink-0 w-[23px]`} />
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
                    className={`${bar.color} h-[39px] rounded-[8px]`}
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
