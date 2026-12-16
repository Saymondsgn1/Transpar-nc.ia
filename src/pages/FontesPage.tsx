import React, { useMemo, useState } from 'react';
import { CardDeModelo } from '../components/CardDeModelo';
import { FONTES_PESQUISA, type FontePesquisa, type TipoFonte } from '../data/fontes';

const FILTER_OPTIONS_1 = [
  'Todos os temas',
  'Transparência',
  'Sustentabilidade',
  'Governança',
  'Dados',
  'Educação',
];
const FILTER_OPTIONS_2 = ['Mais recentes', 'Relatórios', 'Artigos', 'Portais', 'Ordem alfabética'];

const TIPO_BADGE: Record<TipoFonte, { label: string; tone: 'blue' | 'green' | 'amber' }> = {
  Relatório: { label: 'Relatório oficial', tone: 'blue' },
  Artigo: { label: 'Artigo científico', tone: 'green' },
  Portal: { label: 'Portal técnico', tone: 'amber' },
};

type FiltroProps = {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
};

const FiltroDropdown: React.FC<FiltroProps> = ({ label, value, options, onChange }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="border-[0.5px] border-[#030024] border-solid flex gap-[16px] items-center justify-center px-[12px] py-[8px] rounded-[8px] shrink-0 cursor-pointer hover:bg-[#030024]/5 transition-colors"
        data-name="Filtro"
      >
        <span className="font-inter font-semibold leading-normal text-[12px] text-[#030024] whitespace-nowrap">
          {value || label}
        </span>
        <span className="relative shrink-0 size-[8px] inline-flex items-center justify-center">
          <img
            alt=""
            src="/assets/76500.svg"
            width={8}
            height={8}
            className={`block size-[8px] transition-transform ${open ? 'rotate-180' : ''}`}
          />
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute left-0 top-[38px] z-20 min-w-[170px] bg-[var(--superfice)] border border-[#030024]/20 rounded-[8px] py-1 shadow-lg"
        >
          {options.map((opt) => (
            <li key={opt}>
              <button
                type="button"
                role="option"
                aria-selected={value === opt}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className="w-full text-left px-3 py-1.5 font-inter text-[12px] text-[var(--text-dark)] hover:bg-[var(--card)] cursor-pointer"
              >
                {opt}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

function applyFontesSortAndType(list: FontePesquisa[], filter2: string): FontePesquisa[] {
  let result = [...list];
  if (filter2 === 'Relatórios') {
    result = result.filter((f) => f.tipo === 'Relatório');
  } else if (filter2 === 'Artigos') {
    result = result.filter((f) => f.tipo === 'Artigo');
  } else if (filter2 === 'Portais') {
    result = result.filter((f) => f.tipo === 'Portal');
  }

  if (filter2 === 'Ordem alfabética') {
    return result.sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'));
  }
  return result.sort((a, b) => b.isoDate.localeCompare(a.isoDate));
}

export const FontesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTema, setSelectedTema] = useState('');
  const [selectedOrderOrType, setSelectedOrderOrType] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredAll = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = FONTES_PESQUISA.filter((fonte) => {
      const matchesTema =
        !selectedTema || selectedTema === 'Todos os temas' || fonte.tema === selectedTema;
      const matchesQuery =
        !q ||
        fonte.titulo.toLowerCase().includes(q) ||
        fonte.tema.toLowerCase().includes(q) ||
        fonte.tipo.toLowerCase().includes(q) ||
        fonte.descricao.toLowerCase().includes(q);
      return matchesTema && matchesQuery;
    });
    return applyFontesSortAndType(filtered, selectedOrderOrType);
  }, [searchQuery, selectedTema, selectedOrderOrType]);

  const recentFontes = useMemo(
    () => filteredAll.filter((f) => f.recente),
    [filteredAll]
  );

  const openExternal = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="mx-auto flex w-full max-w-[1440px] flex-col gap-[64px] lg:gap-[96px] items-center px-4 sm:px-8 xl:px-[60px] py-[48px] lg:py-[80px]"
      data-name="Fontes de pesquisa"
    >
      {/* Header + Search + Filters */}
      <section className="flex flex-col gap-[24px] items-start w-full">
        <h1 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[28px] lg:text-[length:var(--size-h5)] w-full">
          Fonte de pesquisa
        </h1>

        <p className="font-inter font-normal leading-normal text-[var(--text-dark)] text-[18px] lg:text-[length:var(--size-p)] w-full whitespace-pre-wrap break-words">
          Na Transparênc.IA você tem acesso às fontes de dados sobre diversos assuntos que dizem respeito às inteligências artificiais. Contendo artigos científicos e portais sobre tecnologia, é possível encontrar as informações mais precisas sobre as ferramentas.
        </p>

        {/* Search Input */}
        <div className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex items-center justify-between px-6 sm:px-[48px] py-[12px] rounded-[80px] w-full gap-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Pesquise por fonte"
            aria-label="Pesquise por fonte"
            className="w-full bg-transparent outline-none font-inter font-normal italic leading-normal text-[16px] sm:text-[20px] text-[var(--text-dark)] placeholder:italic placeholder:text-[var(--text-muted)]"
          />
          <div className="relative shrink-0 size-[28px] sm:size-[36px]" data-name="akar-icons:search">
            <img
              alt=""
              src="/assets/3423a.svg"
              width={36}
              height={36}
              className="block size-full"
            />
          </div>
        </div>

        {/* Filters & View Mode Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 w-full">
          <div className="flex flex-wrap items-center gap-[16px] sm:gap-[20px]">
            <div className="flex gap-[8px] items-center">
              <div className="h-[20px] relative shrink-0 w-[21.25px]">
                <img
                  alt=""
                  src="/assets/7ae8b.svg"
                  width={21}
                  height={20}
                  className="block size-full"
                />
              </div>
              <span className="font-inter font-bold leading-normal text-[#030024] text-[length:var(--size-small)] whitespace-nowrap">
                Filtros:
              </span>
            </div>

            <FiltroDropdown
              label="Tema"
              value={selectedTema}
              options={FILTER_OPTIONS_1}
              onChange={setSelectedTema}
            />
            <FiltroDropdown
              label="Tipo / Ordem"
              value={selectedOrderOrType}
              options={FILTER_OPTIONS_2}
              onChange={setSelectedOrderOrType}
            />
          </div>

          <div className="flex gap-[12px] items-center shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Visualização em grade"
              aria-pressed={viewMode === 'grid'}
              className={`relative shrink-0 size-[24px] cursor-pointer transition-opacity ${
                viewMode === 'grid' ? 'opacity-100' : 'opacity-45 hover:opacity-75'
              }`}
            >
              <img
                alt=""
                src="/assets/bfef4.svg"
                width={24}
                height={24}
                className="block size-[24px]"
              />
            </button>

            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="Visualização em lista"
              aria-pressed={viewMode === 'list'}
              className={`relative shrink-0 size-[24px] cursor-pointer transition-opacity ${
                viewMode === 'list' ? 'opacity-100' : 'opacity-45 hover:opacity-75'
              }`}
            >
              <div className="-scale-y-100 rotate-180 size-[24px]">
                <img
                  alt=""
                  src="/assets/c2f7e.svg"
                  width={24}
                  height={24}
                  className="block size-[24px]"
                />
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Recentes (8 cards) */}
      <section className="flex flex-col gap-[48px] items-start w-full">
        <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[length:var(--size-h6)]">
          Recentes
        </h2>
        <div
          className={
            viewMode === 'grid'
              ? 'flex flex-wrap gap-[24px] lg:gap-[36px] items-stretch justify-center sm:justify-start w-full'
              : 'flex flex-col gap-[20px] w-full'
          }
        >
          {recentFontes.map((fonte) => {
            const badge = TIPO_BADGE[fonte.tipo];
            return (
              <CardDeModelo
                key={`recent-${fonte.id}`}
                viewMode={viewMode}
                nome={fonte.titulo}
                datePrefix="Publicado em"
                dataLancamento={fonte.publicadoEm}
                setor={fonte.tema}
                descricao={fonte.descricao}
                badgeLabel={badge.label}
                badgeTone={badge.tone}
                imagem={fonte.imagem}
                imagemAlt={fonte.imagemAlt}
                onClick={() => openExternal(fonte.url)}
              />
            );
          })}
        </div>
      </section>

      {/* Todos (16 cards) */}
      <section className="flex flex-col gap-[48px] items-start w-full">
        <h2 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[length:var(--size-h6)]">
          Todos
        </h2>
        <div
          className={
            viewMode === 'grid'
              ? 'flex flex-wrap gap-[24px] lg:gap-[36px] items-stretch justify-center sm:justify-start w-full'
              : 'flex flex-col gap-[20px] w-full'
          }
        >
          {filteredAll.map((fonte) => {
            const badge = TIPO_BADGE[fonte.tipo];
            return (
              <CardDeModelo
                key={fonte.id}
                viewMode={viewMode}
                nome={fonte.titulo}
                datePrefix="Publicado em"
                dataLancamento={fonte.publicadoEm}
                setor={fonte.tema}
                descricao={fonte.descricao}
                badgeLabel={badge.label}
                badgeTone={badge.tone}
                imagem={fonte.imagem}
                imagemAlt={fonte.imagemAlt}
                onClick={() => openExternal(fonte.url)}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
};
