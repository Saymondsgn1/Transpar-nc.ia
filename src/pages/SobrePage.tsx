import React from 'react';
import { GrandeNumero } from '../components/GrandeNumero';
import { LogoAnimado } from '../components/LogoAnimado';
import { ValoresCard } from '../components/ValoresCard';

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
            {`Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum Donec tortor. lacus, ex Morbi elit. `}
          </p>
        </div>
      </section>

      {/* Nossos valores (cards) */}
      <section className="flex flex-col gap-[48px] items-center w-full">
        <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[32px] lg:text-[length:var(--size-h4)] text-center">
          Nossos valores
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-[36px] gap-y-[32px] lg:gap-y-[49px] w-full">
          <ValoresCard />
          <ValoresCard />
          <ValoresCard />
          <ValoresCard />
          <ValoresCard />
          <ValoresCard />
        </div>
      </section>

      {/* História */}
      <section className="flex flex-col lg:flex-row gap-[40px] lg:gap-[80px] items-center w-full">
        <div className="flex flex-1 flex-col gap-[24px] items-start leading-normal min-w-0 text-[var(--text-dark)] w-full">
          <h2 className="font-inter font-bold text-[32px] lg:text-[length:var(--size-h4)] w-full">
            História
          </h2>
          <p className="font-inter font-normal text-[18px] lg:text-[length:var(--size-h6)] w-full whitespace-pre-wrap break-words">
            {`Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum Donec tortor. lacus, ex Morbi elit. varius ultrices nisl.`}
          </p>
        </div>

        <div className="relative rounded-[36px] shrink-0 size-[260px] sm:size-[314px] overflow-hidden">
          <img
            alt=""
            src="/assets/268b2.png"
            className="absolute inset-0 size-full object-cover pointer-events-none rounded-[36px]"
          />
        </div>
      </section>

      {/* Bloco secundário de texto */}
      <section className="flex flex-col-reverse lg:flex-row gap-[40px] lg:gap-[80px] items-center w-full">
        <div className="relative rounded-[36px] shrink-0 size-[260px] sm:size-[314px] overflow-hidden">
          <img
            alt=""
            src="/assets/268b2.png"
            className="absolute inset-0 size-full object-cover pointer-events-none rounded-[36px]"
          />
        </div>

        <div className="flex flex-1 flex-col items-start min-w-0 w-full">
          <p className="font-inter font-normal leading-normal text-[var(--text-dark)] text-[18px] lg:text-[length:var(--size-h6)] w-full whitespace-pre-wrap break-words">
            {`Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum  Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum Donec tortor. lacus, ex Morbi elit. varius ultrices nisl. amet, tincidunt eu nec tincidunt hendrerit Vestibulum Donec tortor. lacus, ex Morbi elit. `}
          </p>
        </div>
      </section>

      {/* Nossos valores (KPIs) — literal ao Figma */}
      <section className="flex flex-col gap-[48px] items-center w-full">
        <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[32px] lg:text-[length:var(--size-h4)] text-center">
          Nossos valores
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-[24px] lg:gap-[40px] w-full">
          <GrandeNumero
            numero="R$ 00000"
            legenda="Custo de operação e manutenção"
            legendaSize="p"
            className="w-full"
          />
          <GrandeNumero
            numero="R$ 00000"
            legenda="Custo de operação e manutenção"
            legendaSize="p"
            className="w-full"
          />
          <GrandeNumero
            numero="R$ 00000"
            legenda="Custo de operação e manutenção"
            legendaSize="p"
            className="w-full"
          />
          <GrandeNumero
            numero="R$ 00000"
            legenda="Custo de operação e manutenção"
            legendaSize="p"
            className="w-full"
          />
          <GrandeNumero
            numero="R$ 00000"
            legenda="Custo de operação e manutenção"
            legendaSize="p"
            className="w-full"
          />
          <GrandeNumero
            numero="R$ 00000"
            legenda="Custo de operação e manutenção"
            legendaSize="p"
            className="w-full"
          />
        </div>
      </section>

      {/* Parceiros */}
      <section className="flex flex-col gap-[48px] items-center justify-center w-full">
        <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[32px] lg:text-[length:var(--size-h4)] text-center">
          Parceiros
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px] lg:gap-[48px] w-full">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div
              key={idx}
              className="h-[230px] relative rounded-[36px] w-full overflow-hidden"
            >
              <img
                alt=""
                src="/assets/268b2.png"
                className="absolute inset-0 size-full object-cover pointer-events-none rounded-[36px]"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
