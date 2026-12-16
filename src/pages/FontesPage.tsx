import React, { useMemo, useState } from 'react';
import { CardDeModelo } from '../components/CardDeModelo';
import {
  FONTES_PESQUISA,
  type FontePesquisa,
  type TemaFonte,
  type TipoFonte,
} from '../data/fontes';
import { useLanguage } from '../i18n/LanguageContext';
import { FONTES_I18N } from '../i18n/dataTranslations';

type TemaFilterKey = '' | 'all' | TemaFonte;
type OrderOrTypeKey = '' | 'recent' | 'reports' | 'articles' | 'portals' | 'alpha';

const TIPO_TONE: Record<TipoFonte, 'blue' | 'green' | 'amber'> = {
  Relatório: 'blue',
  Artigo: 'green',
  Portal: 'amber',
};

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

function applyFontesSortAndType(
  list: FontePesquisa[],
  filter2: OrderOrTypeKey
): FontePesquisa[] {
  let result = [...list];
  if (filter2 === 'reports') {
    result = result.filter((f) => f.tipo === 'Relatório');
  } else if (filter2 === 'articles') {
    result = result.filter((f) => f.tipo === 'Artigo');
  } else if (filter2 === 'portals') {
    result = result.filter((f) => f.tipo === 'Portal');
  }

  if (filter2 === 'alpha') {
    return result.sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'));
  }
  return result.sort((a, b) => b.isoDate.localeCompare(a.isoDate));
}

export const FontesPage: React.FC = () => {
  const { locale, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTema, setSelectedTema] = useState<TemaFilterKey>('');
  const [selectedOrderOrType, setSelectedOrderOrType] = useState<OrderOrTypeKey>('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const themeOptions: DropdownOption<TemaFilterKey>[] = [
    { key: 'all', label: t.fontes.allThemes },
    { key: 'Transparência', label: t.fontes.themes.Transparência },
    { key: 'Sustentabilidade', label: t.fontes.themes.Sustentabilidade },
    { key: 'Governança', label: t.fontes.themes.Governança },
    { key: 'Dados', label: t.fontes.themes.Dados },
    { key: 'Educação', label: t.fontes.themes.Educação },
  ];

  const orderOptions: DropdownOption<OrderOrTypeKey>[] = [
    { key: 'recent', label: t.fontes.orderOptions.recent },
    { key: 'reports', label: t.fontes.orderOptions.reports },
    { key: 'articles', label: t.fontes.orderOptions.articles },
    { key: 'portals', label: t.fontes.orderOptions.portals },
    { key: 'alpha', label: t.fontes.orderOptions.alpha },
  ];

  const getLocalizedFonte = (fonte: FontePesquisa) => {
    if (locale === 'pt') {
      return { titulo: fonte.titulo, descricao: fonte.descricao };
    }
    const entry = FONTES_I18N[locale][fonte.id];
    return {
      titulo: entry?.titulo ?? fonte.titulo,
      descricao: entry?.descricao ?? fonte.descricao,
    };
  };

  const filteredAll = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = FONTES_PESQUISA.filter((fonte) => {
      const matchesTema =
        !selectedTema || selectedTema === 'all' || fonte.tema === selectedTema;
      const loc =
        locale === 'pt'
          ? { titulo: fonte.titulo, descricao: fonte.descricao }
          : {
              titulo: FONTES_I18N[locale][fonte.id]?.titulo ?? fonte.titulo,
              descricao: FONTES_I18N[locale][fonte.id]?.descricao ?? fonte.descricao,
            };
      const localizedTema = t.fontes.themes[fonte.tema];
      const localizedTipo = t.fontes.typeBadges[fonte.tipo];
      const matchesQuery =
        !q ||
        loc.titulo.toLowerCase().includes(q) ||
        localizedTema.toLowerCase().includes(q) ||
        localizedTipo.toLowerCase().includes(q) ||
        loc.descricao.toLowerCase().includes(q);
      return matchesTema && matchesQuery;
    });
    return applyFontesSortAndType(filtered, selectedOrderOrType);
  }, [locale, searchQuery, selectedTema, selectedOrderOrType, t.fontes.themes, t.fontes.typeBadges]);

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
          {t.fontes.title}
        </h1>

        <p className="font-inter font-normal leading-normal text-[var(--text-dark)] text-[18px] lg:text-[length:var(--size-p)] w-full whitespace-pre-wrap break-words">
          {t.fontes.intro}
        </p>

        {/* Search Input */}
        <div className="bg-[var(--card)] drop-shadow-[0px_10px_5px_var(--elevation-1)] flex items-center justify-between px-6 sm:px-[48px] py-[12px] rounded-[80px] w-full gap-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.fontes.searchPlaceholder}
            aria-label={t.fontes.searchPlaceholder}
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
                {t.fontes.filtersLabel}
              </span>
            </div>

            <FiltroDropdown
              label={t.fontes.themePlaceholder}
              value={selectedTema}
              options={themeOptions}
              onChange={setSelectedTema}
            />
            <FiltroDropdown
              label={t.fontes.typeOrderPlaceholder}
              value={selectedOrderOrType}
              options={orderOptions}
              onChange={setSelectedOrderOrType}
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
          {t.fontes.recentTitle}
        </h2>
        <div
          className={
            viewMode === 'grid'
              ? 'flex flex-wrap gap-[24px] lg:gap-[36px] items-stretch justify-center sm:justify-start w-full'
              : 'flex flex-col gap-[20px] w-full'
          }
        >
          {recentFontes.map((fonte) => {
            const loc = getLocalizedFonte(fonte);
            return (
              <CardDeModelo
                key={`recent-${fonte.id}`}
                viewMode={viewMode}
                nome={loc.titulo}
                datePrefix={t.fontes.publishedOn}
                dataLancamento={fonte.publicadoEm}
                setor={t.fontes.themes[fonte.tema]}
                descricao={loc.descricao}
                badgeLabel={t.fontes.typeBadges[fonte.tipo]}
                badgeTone={TIPO_TONE[fonte.tipo]}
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
          {t.fontes.allTitle}
        </h2>
        <div
          className={
            viewMode === 'grid'
              ? 'flex flex-wrap gap-[24px] lg:gap-[36px] items-stretch justify-center sm:justify-start w-full'
              : 'flex flex-col gap-[20px] w-full'
          }
        >
          {filteredAll.map((fonte) => {
            const loc = getLocalizedFonte(fonte);
            return (
              <CardDeModelo
                key={fonte.id}
                viewMode={viewMode}
                nome={loc.titulo}
                datePrefix={t.fontes.publishedOn}
                dataLancamento={fonte.publicadoEm}
                setor={t.fontes.themes[fonte.tema]}
                descricao={loc.descricao}
                badgeLabel={t.fontes.typeBadges[fonte.tipo]}
                badgeTone={TIPO_TONE[fonte.tipo]}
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
