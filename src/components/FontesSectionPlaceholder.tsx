import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { FonteCard } from './FonteCard';

export const FontesCardPlaceholder: React.FC = () => {
  const { t } = useLanguage();
  const [f1, f2, f3] = t.home.fontesPreview;

  return (
    <div
      className="flex flex-col lg:flex-row gap-[36px] lg:h-[490px] items-stretch lg:items-start overflow-hidden rounded-[20px] w-full"
      data-name="Fontes"
    >
      <FonteCard
        propriedade1="Destaque"
        titulo={f1.titulo}
        imagem="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80"
        imagemAlt={f1.imageAlt}
        href="https://hai.stanford.edu/ai-index/2025-ai-index-report"
      />
      <div className="flex flex-1 flex-col gap-[20px] items-start justify-center min-w-0">
        <FonteCard
          propriedade1="Secundário"
          titulo={f2.titulo}
          imagem="https://images.pexels.com/photos/38126749/pexels-photo-38126749/free-photo-of-aerial-view-of-floating-solar-panels-in-malaysia.jpeg?auto=compress&cs=tinysrgb&w=900"
          imagemAlt={f2.imageAlt}
          href="https://www.iea.org/reports/energy-and-ai"
        />
        <FonteCard
          propriedade1="Secundário"
          titulo={f3.titulo}
          imagem="https://images.unsplash.com/photo-1543286386-2e659306cd6c?auto=format&fit=crop&w=900&q=80"
          imagemAlt={f3.imageAlt}
          href="https://crfm.stanford.edu/fmti/"
        />
      </div>
    </div>
  );
};
