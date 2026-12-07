import React from 'react';

type FonteCardProps = {
  propriedade1?: 'Destaque' | 'Secundário';
};

export const FonteCard: React.FC<FonteCardProps> = ({
  propriedade1 = 'Destaque',
}) => {
  if (propriedade1 === 'Secundário') {
    return (
      <article
        className="bg-[var(--card)] flex flex-col items-start overflow-hidden pb-[20px] relative rounded-[21.789px] shadow-[0px_10px_10px_0px_var(--elevation-1)] shrink-0 w-full lg:w-[540.508px]"
        data-name="Fonte"
      >
        <div className="flex flex-col gap-[21.789px] items-center justify-center relative shrink-0 w-full">
          <div className="h-[149.251px] relative shrink-0 w-full">
            <img
              alt=""
              src="/assets/268b2.png"
              className="absolute inset-0 size-full object-cover pointer-events-none"
            />
          </div>
          <p className="font-inria font-normal leading-normal overflow-hidden text-[24px] text-[var(--text-dark)] text-ellipsis w-full px-4 lg:px-0 lg:w-[504px] whitespace-nowrap">
            MC ratão declara que que é novo aliado do comando
            {' '}vermelho e é assasinado por inimigos da facção no interior de pindamonhangaba
          </p>
        </div>
      </article>
    );
  }

  return (
    <article
      className="drop-shadow-[0px_10px_5px_var(--elevation-1)] h-[400px] lg:h-[475.422px] overflow-hidden relative rounded-[32px] lg:rounded-[48px] shrink-0 w-full lg:w-[735.492px]"
      data-name="Fonte"
    >
      <div className="absolute inset-0 shadow-[0px_10px_10px_0px_var(--elevation-1)]">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img
            alt=""
            src="/assets/268b2.png"
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[64.159%] from-[rgba(3,0,36,0)] to-[var(--text-dark)]" />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 bg-[var(--card)] flex flex-col items-center justify-center overflow-hidden px-6 sm:px-[48px] py-[20px]">
        <p className="font-inter font-normal leading-normal text-[var(--text-dark)] text-[18px] sm:text-[length:var(--size-h6)] w-full lg:w-[641.349px] break-words">
          MC ratão declara que que é novo aliado do comando <br aria-hidden="true" className="hidden lg:inline" />
          vermelho e é assasinado por inimigos da facção no interior de pindamonhangaba
        </p>
      </div>
    </article>
  );
};
