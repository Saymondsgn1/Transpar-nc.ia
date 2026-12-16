import React from 'react';

type ValoresCardProps = {
  titulo?: string;
  descricao?: string;
  icon?: React.ReactNode;
};

export const ValoresCard: React.FC<ValoresCardProps> = ({
  titulo = 'Transparência',
  descricao = 'Dados claros sobre como cada IA funciona',
  icon,
}) => {
  return (
    <div
      className="drop-shadow-[0px_10px_5px_var(--elevation-1)] flex gap-[14px] items-center relative w-full"
      data-name="Valores"
    >
      <div
        className="bg-[var(--card)] overflow-hidden relative rounded-[72.035px] shrink-0 size-[72.035px] flex items-center justify-center"
        data-name="Home"
      >
        <div className="relative size-[36px]" data-name="akar-icons:search">
          {icon ?? (
            <img
              alt=""
              src="/assets/36cb5.svg"
              width={36}
              height={36}
              className="block size-[36px]"
            />
          )}
        </div>
      </div>

      <div className="bg-[var(--card)] flex flex-1 flex-col min-h-[70.868px] items-start justify-center px-5 sm:px-[28px] py-[10px] rounded-[12px] min-w-0">
        <div className="flex flex-col gap-[2px] items-start w-full min-w-0">
          <p className="font-inter font-bold leading-tight text-[var(--text-dark)] text-[20px] sm:text-[22px] w-full">
            {titulo}
          </p>
          <p className="font-inter font-normal leading-[1.3] text-[13px] text-[#030024] w-full break-words">
            {descricao}
          </p>
        </div>
      </div>
    </div>
  );
};
