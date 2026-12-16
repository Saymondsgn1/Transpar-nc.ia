import React, { useMemo, useState } from 'react';
import { CardDeModelo } from '../components/CardDeModelo';
import { MODELOS_CATALOGO, type ModeloCatalogo, type SetorModelo } from '../data/modelos';
import { useLanguage } from '../i18n/LanguageContext';
import { MODEL_SHORT_DESC_I18N } from '../i18n/dataTranslations';

type SetorFilterKey = '' | 'all' | SetorModelo;
type SortKey = '' | 'recent' | 'transparent' | 'alpha';

type DropdownOption<T extends string> = {
  key: T;
  label: string;
};

type FiltroProps<T extends string> = {
  label: string;
  value: T;
  options: DropdownOption<T>[];
  onChange: (value: T) => void;
};

function FiltroDropdown<T extends string>({
  label,
  value,
  options,
  onChange,
}: FiltroProps<T>) {
  const [open, setOpen] = useState(false);
  const selectedLabel = options.find((o) => o.key === value)?.label ?? label;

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
          {selectedLabel}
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
            <li key={opt.key}>
              <button
                type="button"
                role="option"
                aria-selected={value === opt.key}
                onClick={() => {
                  onChange(opt.key);
                  setOpen(false);
                }}
                className="w-full text-left px-3 py-1.5 font-inter text-[12px] text-[var(--text-dark)] hover:bg-[var(--card)] cursor-pointer"
              >
                {opt.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function sortModelos(list: ModeloCatalogo[], sortBy: SortKey): ModeloCatalogo[] {
  const copy = [...list];
  if (sortBy === 'transparent') {
    return copy.sort((a, b) => b.transparenciaScore - a.transparenciaScore);
  }
  if (sortBy === 'alpha') {
    return copy.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  }
  return copy.sort((a, b) => b.isoDate.localeCompare(a.isoDate));
}

type ModelosPageProps = {
  onNavigate?: (path: string) => void;
};

export const ModelosPage: React.FC<ModelosPageProps> = ({ onNavigate }) => {
  const { locale, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSetor, setSelectedSetor] = useState<SetorFilterKey>('');
  const [selectedSort, setSelectedSort] = useState<SortKey>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const sectorOptions: DropdownOption<SetorFilterKey>[] = [
    { key: 'all', label: t.modelos.allSectors },
    { key: 'Geral', label: t.modelos.sectors.Geral },
    { key: 'Saúde', label: t.modelos.sectors.Saúde },
    { key: 'Educação', label: t.modelos.sectors.Educação },
    { key: 'Justiça', label: t.modelos.sectors.Justiça },
    { key: 'Finanças', label: t.modelos.sectors.Finanças },
  ];

  const sortOptions: DropdownOption<SortKey>[] = [
    { key: 'recent', label: t.modelos.sortOptions.recent },
    { key: 'transparent', label: t.modelos.sortOptions.transparent },
    { key: 'alpha', label: t.modelos.sortOptions.alpha },
  ];

  const getLocalizedDesc = (modelo: ModeloCatalogo) =>
    locale === 'pt'
      ? modelo.descricao
      : (MODEL_SHORT_DESC_I18N[locale][modelo.id] ?? modelo.descricao);

  const filteredAll = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = MODELOS_CATALOGO.filter((m) => {
      const matchesSetor =
        !selectedSetor || selectedSetor === 'all' || m.setor === selectedSetor;
      const localizedDesc =
        locale === 'pt'
          ? m.descricao
          : (MODEL_SHORT_DESC_I18N[locale][m.id] ?? m.descricao);
      const localizedSector = t.modelos.sectors[m.setor];
      const matchesQuery =
        !q ||
        m.nome.toLowerCase().includes(q) ||
        m.empresa.toLowerCase().includes(q) ||
        m.setor.toLowerCase().includes(q) ||
        localizedSector.toLowerCase().includes(q) ||
        localizedDesc.toLowerCase().includes(q);
      return matchesSetor && matchesQuery;
    });
    return sortModelos(filtered, selectedSort);
  }, [locale, searchQuery, selectedSetor, selectedSort, t.modelos.sectors]);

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
          {t.modelos.title}
        </h1>

        <p className="font-inter font-normal leading-normal text-[var(--text-dark)] text-[18px] lg:text-[length:var(--size-p)] w-full whitespace-pre-wrap break-words">
          {t.modelos.intro}
        </p>

        {/* Search Input */}
        <div className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex items-center justify-between px-6 sm:px-[48px] py-[12px] rounded-[80px] w-full gap-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.modelos.searchPlaceholder}
            aria-label={t.modelos.searchPlaceholder}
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
                {t.modelos.filtersLabel}
              </span>
            </div>

            <FiltroDropdown
              label={t.modelos.sectorPlaceholder}
              value={selectedSetor}
              options={sectorOptions}
              onChange={setSelectedSetor}
            />
            <FiltroDropdown
              label={t.modelos.sortPlaceholder}
              value={selectedSort}
              options={sortOptions}
              onChange={setSelectedSort}
            />
          </div>

          <div className="flex gap-[12px] items-center shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label={t.modelos.gridViewLabel}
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
              aria-label={t.modelos.listViewLabel}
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
          {t.modelos.recentTitle}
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
              datePrefix={t.modelos.launchedOn}
              dataLancamento={modelo.dataLancamento}
              setor={t.modelos.sectors[modelo.setor]}
              descricao={getLocalizedDesc(modelo)}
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
          {t.modelos.allTitle}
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
              datePrefix={t.modelos.launchedOn}
              dataLancamento={modelo.dataLancamento}
              setor={t.modelos.sectors[modelo.setor]}
              descricao={getLocalizedDesc(modelo)}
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
