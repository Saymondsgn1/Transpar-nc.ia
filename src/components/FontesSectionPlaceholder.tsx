import React from 'react';
import { FonteCard } from './FonteCard';

export const FontesCardPlaceholder: React.FC = () => {
  return (
    <div
      className="flex flex-col lg:flex-row gap-[36px] lg:h-[490px] items-stretch lg:items-start overflow-hidden rounded-[20px] w-full"
      data-name="Fontes"
    >
      <FonteCard propriedade1="Destaque" />
      <div className="flex flex-1 flex-col gap-[20px] items-start justify-center min-w-0">
        <FonteCard propriedade1="Secundário" />
        <FonteCard propriedade1="Secundário" />
      </div>
    </div>
  );
};
