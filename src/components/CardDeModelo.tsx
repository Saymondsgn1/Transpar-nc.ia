import React from 'react';

type CardDeModeloProps = {
  viewMode?: 'grid' | 'list';
  onClick?: () => void;
};

export const CardDeModelo: React.FC<CardDeModeloProps> = ({ viewMode = 'grid', onClick }) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  if (viewMode === 'list') {
    return (
      <article
        onClick={onClick}
        onKeyDown={handleKeyDown}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        className="bg-[var(--card)] flex flex-col sm:flex-row gap-[16px] items-start sm:items-center overflow-hidden px-[16px] py-[20px] relative rounded-[12px] shadow-[0px_10px_10px_0px_var(--elevation-1)] w-full cursor-pointer transition-transform hover:-translate-y-0.5"
        data-name="Card de modelo"
      >
        <div className="h-[140px] w-full sm:w-[200px] relative shrink-0 overflow-hidden rounded-[8px]">
          <img
            alt=""
            src="/assets/268b2.png"
            className="absolute inset-0 size-full object-cover pointer-events-none"
          />
        </div>

        <div className="flex flex-1 flex-col gap-[12px] items-start min-w-0 w-full">
          <div className="flex items-center justify-between w-full gap-2">
            <p className="font-inter font-semibold leading-normal text-[12px] text-[#afafaf]">
              Lançado em 12/12/12
            </p>
            <div
              className="border-[0.5px] border-[var(--cta-40)] border-solid flex items-center justify-center px-[8px] py-[4px] rounded-[8px] shrink-0"
              data-name="Chip - área"
            >
              <span className="font-inter font-semibold leading-normal text-[12px] text-[var(--cta-40)] whitespace-nowrap">
                Saúde
              </span>
            </div>
          </div>

          <h3 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[length:var(--size-h6)]">
            Transparência
          </h3>

          <p className="font-inter font-normal leading-normal text-[length:var(--size-small)] text-black">
            Donec tortor. lacus, tortor. lacus, ex Morbi elit. varius varius
          </p>

          <div className="flex items-end justify-between w-full pt-1">
            <div className="bg-[rgba(35,174,0,0.6)] border border-[#197f00] border-solid flex items-center justify-center px-[8px] py-[4px] rounded-[8px]">
              <span className="font-inter font-semibold leading-normal text-[12px] text-white whitespace-nowrap">
                Muito transparente
              </span>
            </div>
            <div className="relative shrink-0 size-[24px]">
              <img
                alt=""
                src="/assets/2206b.svg"
                width={24}
                height={24}
                className="block size-[24px]"
              />
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      className="bg-[var(--card)] flex flex-col gap-[16px] items-center overflow-hidden px-[16px] py-[24px] relative rounded-[12px] shadow-[0px_10px_10px_0px_var(--elevation-1)] w-full sm:w-[303px] shrink-0 cursor-pointer transition-transform hover:-translate-y-1"
      data-name="Card de modelo"
    >
      <div className="h-[237px] relative shrink-0 w-full sm:w-[271px]">
        <img
          alt=""
          src="/assets/268b2.png"
          className="absolute inset-0 size-full object-cover pointer-events-none"
        />
      </div>

      <div className="flex flex-col gap-[16px] items-start relative shrink-0 w-full sm:w-[271px]">
        <div className="flex flex-col items-start relative shrink-0 w-full">
          <div className="flex items-start justify-between relative shrink-0 w-full gap-2">
            <p className="flex-1 font-inter font-semibold h-[21.868px] leading-normal text-[12px] text-[#afafaf]">
              Lançado em 12/12/12
            </p>
            <div
              className="border-[0.5px] border-[var(--cta-40)] border-solid flex items-center justify-center px-[8px] py-[4px] rounded-[8px] shrink-0"
              data-name="Chip - área"
            >
              <span className="font-inter font-semibold leading-normal text-[12px] text-[var(--cta-40)] whitespace-nowrap">
                Saúde
              </span>
            </div>
          </div>

          <h3 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[length:var(--size-h6)] whitespace-nowrap">
            Transparência
          </h3>

          <p className="font-inter font-normal leading-normal text-[length:var(--size-small)] text-black w-full break-words">
            Donec tortor. lacus, tortor. lacus, ex Morbi elit. varius varius
          </p>
        </div>

        <div className="flex items-end justify-between relative shrink-0 w-full">
          <div className="bg-[rgba(35,174,0,0.6)] border border-[#197f00] border-solid flex items-center justify-center px-[8px] py-[4px] rounded-[8px] shrink-0">
            <span className="font-inter font-semibold leading-normal text-[12px] text-white whitespace-nowrap">
              Muito transparente
            </span>
          </div>
          <div className="relative shrink-0 size-[24px]">
            <img
              alt=""
              src="/assets/2206b.svg"
              width={24}
              height={24}
              className="block size-[24px]"
            />
          </div>
        </div>
      </div>
    </article>
  );
};
