import React, { useMemo, useState } from 'react';
import { CardDeModelo } from '../components/CardDeModelo';
import { MODELOS_CATALOGO, type ModeloCatalogo } from '../data/modelos';

const FILTER_OPTIONS_1 = ['Todos os setores', 'Geral', 'Saúde', 'Educação', 'Justiça', 'Finanças'];
const FILTER_OPTIONS_2 = ['Mais recentes', 'Mais transparentes', 'Ordem alfabética'];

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

function sortModelos(list: ModeloCatalogo[], sortBy: string): ModeloCatalogo[] {
  const copy = [...list];
  if (sortBy === 'Mais transparentes') {
    return copy.sort((a, b) => b.transparenciaScore - a.transparenciaScore);
  }
  if (sortBy === 'Ordem alfabética') {
    return copy.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  }
  return copy.sort((a, b) => b.isoDate.localeCompare(a.isoDate));
}

type ModelosPageProps = {
  onNavigate?: (path: string) => void;
};

export const ModelosPage: React.FC<ModelosPageProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSetor, setSelectedSetor] = useState('');
  const [selectedSort, setSelectedSort] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredAll = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = MODELOS_CATALOGO.filter((m) => {
      const matchesSetor =
        !selectedSetor || selectedSetor === 'Todos os setores' || m.setor === selectedSetor;
      const matchesQuery =
        !q ||
        m.nome.toLowerCase().includes(q) ||
        m.empresa.toLowerCase().includes(q) ||
        m.setor.toLowerCase().includes(q) ||
        m.descricao.toLowerCase().includes(q);
      return matchesSetor && matchesQuery;
    });
    return sortModelos(filtered, selectedSort);
  }, [searchQuery, selectedSetor, selectedSort]);

  const recentModelos = useMemo(
    () => filteredAll.filter((m) => m.recente),
    [filteredAll]
  );

  return (
    <div
      className="mx-auto flex w-full max-w-[1440px] flex-col gap-[64px] lg:gap-[96px] items-center px-4 sm:px-8 xl:px-[60px] py-[48px] lg:py-[80px]"
      data-name="Modelos"
    >
      {/* Header + Search + Filters */}
      <section className="flex flex-col gap-[24px] items-start w-full">
        <h1 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[28px] lg:text-[length:var(--size-h5)] w-full">
          Modelos
        </h1>

        <p className="font-inter font-normal leading-normal text-[var(--text-dark)] text-[18px] lg:text-[length:var(--size-p)] w-full whitespace-pre-wrap break-words">
          O site contém um banco de modelos de IA, em que é possível acessar as suas informações. Acesse os modelos e descubra os dados que deseja sobre as inteligências artificiais.
        </p>

        {/* Search Input */}
        <div className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex items-center justify-between px-6 sm:px-[48px] py-[12px] rounded-[80px] w-full gap-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Pesquise por modelo"
            aria-label="Pesquise por modelo"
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
              label="Setor"
              value={selectedSetor}
              options={FILTER_OPTIONS_1}
              onChange={setSelectedSetor}
            />
            <FiltroDropdown
              label="Ordenar por"
              value={selectedSort}
              options={FILTER_OPTIONS_2}
              onChange={setSelectedSort}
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
          {recentModelos.map((modelo) => (
            <CardDeModelo
              key={`recent-${modelo.id}`}
              viewMode={viewMode}
              nome={modelo.nome}
              dataLancamento={modelo.dataLancamento}
              setor={modelo.setor}
              descricao={modelo.descricao}
              transparencia={modelo.transparencia}
              imagem={modelo.logo}
              imagemAlt={modelo.logoAlt}
              isLogo
              onClick={() => onNavigate?.(modelo.route)}
            />
          ))}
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
          {filteredAll.map((modelo) => (
            <CardDeModelo
              key={modelo.id}
              viewMode={viewMode}
              nome={modelo.nome}
              dataLancamento={modelo.dataLancamento}
              setor={modelo.setor}
              descricao={modelo.descricao}
              transparencia={modelo.transparencia}
              imagem={modelo.logo}
              imagemAlt={modelo.logoAlt}
              isLogo
              onClick={() => onNavigate?.(modelo.route)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};
