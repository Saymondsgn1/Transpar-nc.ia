import React from 'react';

type GrandeAreaCardProps = {
  titulo: string;
  hasImage?: boolean;
  imageSrc?: string;
  imageAlt?: string;
  onClick?: () => void;
};

export const GrandeAreaCard: React.FC<GrandeAreaCardProps> = ({
  titulo,
  hasImage = false,
  imageSrc = '/assets/268b2.png',
  imageAlt = '',
  onClick,
}) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      className="relative flex h-[292px] w-full sm:w-[300.848px] items-end justify-center px-[16px] pt-[180px] pb-[24px] rounded-[32px] shadow-[0px_11.716px_11.716px_0px_var(--elevation-1)] shrink-0 overflow-hidden cursor-pointer transition-transform hover:-translate-y-1"
      data-name="Grande área"
    >
      {hasImage ? (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[32px]">
          <img
            alt={imageAlt}
            src={imageSrc}
            loading="lazy"
            className="absolute inset-0 size-full object-cover rounded-[32px]"
          />
          <div className="absolute inset-0 rounded-[32px] bg-gradient-to-b from-50% from-[rgba(0,0,0,0)] to-[var(--gray-90)]" />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none rounded-[32px] bg-gradient-to-b from-50% from-[rgba(0,0,0,0)] to-[var(--gray-90)]"
        />
      )}
      <p className="relative z-10 flex-1 font-inter font-semibold leading-normal text-[28.119px] text-[var(--superfice)] text-center break-words">
        {titulo}
      </p>
    </div>
  );
};
