import React from 'react';

type CtaVariant =
  | 'Preenchido (Claro)'
  | 'Preenchido (escuro)'
  | 'Contornado (Escuro)'
  | 'Contornado (Claro)'
  | 'Texto';

type CtaProps = {
  className?: string;
  booleano?: boolean;
  propriedade1?: CtaVariant;
  texto?: string;
  onClick?: () => void;
};

export const Cta: React.FC<CtaProps> = ({
  className,
  booleano = true,
  propriedade1 = 'Preenchido (Claro)',
  texto = 'Lorem ispum',
  onClick,
}) => {
  const isPreenchidoEscuro = propriedade1 === 'Preenchido (escuro)';
  const isContornadoEscuro = propriedade1 === 'Contornado (Escuro)';
  const isContornadoClaro = propriedade1 === 'Contornado (Claro)';
  const isTexto = propriedade1 === 'Texto';

  const containerClasses = [
    'inline-flex items-center justify-center gap-[10px] py-[10px] rounded-[12px] cursor-pointer transition-opacity hover:opacity-90',
    isPreenchidoEscuro
      ? 'bg-[var(--cta-70)] px-[20px] text-[var(--text-light)]'
      : isContornadoEscuro
        ? 'border-2 border-[var(--cta-70)] border-solid px-[20px] text-[var(--cta-90)]'
        : isContornadoClaro
          ? 'border-2 border-[var(--cta-05)] border-solid px-[20px] text-[var(--cta-05)]'
          : isTexto
            ? 'text-[var(--cta-90)]'
            : 'bg-[var(--cta-05)] px-[20px] text-[var(--cta-90)]',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const arrowSrc =
    isPreenchidoEscuro || isContornadoClaro
      ? '/assets/95dba.svg'
      : '/assets/6ef6d.svg';

  const textStyleClass = isTexto
    ? 'font-inter font-bold leading-normal text-[length:var(--size-p)] whitespace-nowrap'
    : 'font-inter font-semibold leading-normal text-[length:var(--size-small)] whitespace-nowrap';

  return (
    <button type="button" onClick={onClick} className={containerClasses}>
      <span className={textStyleClass}>{texto}</span>
      {booleano && (
        <span className="relative shrink-0 size-[24px] inline-flex items-center justify-center">
          <img
            alt=""
            src={arrowSrc}
            width={24}
            height={24}
            className="block size-[24px]"
          />
        </span>
      )}
    </button>
  );
};
