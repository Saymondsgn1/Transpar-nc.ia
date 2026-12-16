import React from 'react';
import { FonteCard } from './FonteCard';

export const FontesCardPlaceholder: React.FC = () => {
  return (
    <div
      className="flex flex-col lg:flex-row gap-[36px] lg:h-[490px] items-stretch lg:items-start overflow-hidden rounded-[20px] w-full"
      data-name="Fontes"
    >
      <FonteCard
        propriedade1="Destaque"
        titulo="Stanford AI Index Report 2025: panorama global de investimentos, custos e transparência em IA"
        imagem="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80"
        imagemAlt="Infraestrutura de servidores e cabos de rede iluminados em azul índigo"
        href="https://hai.stanford.edu/ai-index/2025-ai-index-report"
      />
      <div className="flex flex-1 flex-col gap-[20px] items-start justify-center min-w-0">
        <FonteCard
          propriedade1="Secundário"
          titulo="IEA — Energy and AI: consumo elétrico e hídrico de data centers até 2030"
          imagem="https://images.pexels.com/photos/38126749/pexels-photo-38126749/free-photo-of-aerial-view-of-floating-solar-panels-in-malaysia.jpeg?auto=compress&cs=tinysrgb&w=900"
          imagemAlt="Vista aérea de painéis solares flutuantes sobre a água para energia sustentável"
          href="https://www.iea.org/reports/energy-and-ai"
        />
        <FonteCard
          propriedade1="Secundário"
          titulo="Stanford CRFM — Foundation Model Transparency Index (FMTI)"
          imagem="https://images.unsplash.com/photo-1543286386-2e659306cd6c?auto=format&fit=crop&w=900&q=80"
          imagemAlt="Documentos científicos, gráficos e relatórios de governança sobre mesa de pesquisa"
          href="https://crfm.stanford.edu/fmti/"
        />
      </div>
    </div>
  );
};
