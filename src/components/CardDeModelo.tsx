import React from 'react';
import type { TransparenciaNivel } from '../data/modelos';
import { useLanguage } from '../i18n/LanguageContext';

type CardDeModeloProps = {
  viewMode?: 'grid' | 'list';
  nome?: string;
  datePrefix?: string;
  dataLancamento?: string;
  setor?: string;
  descricao?: string;
  transparencia?: TransparenciaNivel;
  badgeLabel?: string;
  badgeTone?: 'green' | 'amber' | 'red' | 'blue';
  imagem?: string;
  imagemAlt?: string;
  isLogo?: boolean;
  onClick?: () => void;
};

const BADGE_CLASSES: Record<TransparenciaNivel, string> = {
  'Muito transparente': 'bg-[rgba(25,127,0,0.16)] text-[#115900]',
  Transparente: 'bg-[rgba(15,118,110,0.16)] text-[#0c544e]',
  'Transparência média': 'bg-[rgba(222,185,50,0.25)] text-[#5c4600]',
  'Pouco transparente': 'bg-[rgba(202,60,30,0.16)] text-[#8c1d0a]',
};

const TONE_CLASSES: Record<'green' | 'amber' | 'red' | 'blue', string> = {
  green: 'bg-[rgba(25,127,0,0.16)] text-[#115900]',
  amber: 'bg-[rgba(222,185,50,0.25)] text-[#5c4600]',
  red: 'bg-[rgba(202,60,30,0.16)] text-[#8c1d0a]',
  blue: 'bg-[rgba(9,0,107,0.14)] text-[#09006b]',
};

export const CardDeModelo: React.FC<CardDeModeloProps> = ({
  viewMode = 'grid',
  nome = 'Transparência',
  datePrefix,
  dataLancamento = '12/12/12',
  setor = 'Saúde',
  descricao = 'Donec tortor. lacus, tortor. lacus, ex Morbi elit. varius varius',
  transparencia = 'Muito transparente',
  badgeLabel,
  badgeTone,
  imagem = '/assets/268b2.png',
  imagemAlt = '',
  isLogo = false,
  onClick,
}) => {
  const { t } = useLanguage();
  const badgeClass = badgeTone ? TONE_CLASSES[badgeTone] : BADGE_CLASSES[transparencia];
  const resolvedDatePrefix = datePrefix ?? t.modelos.launchedOn;
  const resolvedBadgeText = badgeLabel ?? t.modelos.transparency[transparencia];

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  if (viewMode === 'list') {
    return (
      <article
        onClick={onClick}
        onKeyDown={handleKeyDown}
        role={onClick ? 'button' : undefined}
        tabIndex={onClick ? 0 : undefined}
        className="bg-[var(--card)] flex flex-col sm:flex-row gap-[16px] items-start sm:items-center overflow-hidden px-[16px] py-[20px] relative rounded-[12px] shadow-[0px_10px_10px_0px_var(--elevation-1)] w-full sm:min-h-[184px] cursor-pointer transition-transform hover:-translate-y-0.5"
        data-name="Card de modelo"
      >
        <div
          className={`h-[140px] w-full sm:w-[200px] relative shrink-0 overflow-hidden rounded-[8px] ${
            isLogo ? 'bg-white flex items-center justify-center p-5' : ''
          }`}
        >
          <img
            alt={imagemAlt}
            src={imagem}
            loading="lazy"
            className={
              isLogo
                ? 'max-h-full max-w-full object-contain pointer-events-none'
                : 'absolute inset-0 size-full object-cover pointer-events-none'
            }
          />
        </div>

        <div className="flex flex-1 flex-col gap-[12px] items-start min-w-0 w-full">
          <div className="flex items-center justify-between w-full gap-2">
            <p className="font-inter font-semibold leading-normal text-[12px] text-[#afafaf]">
              {resolvedDatePrefix} {dataLancamento}
            </p>
            <div
              className="border-[0.5px] border-[var(--cta-40)] border-solid flex items-center justify-center px-[8px] py-[4px] rounded-[8px] shrink-0"
              data-name="Chip - área"
            >
              <span className="font-inter font-semibold leading-normal text-[12px] text-[var(--cta-40)] whitespace-nowrap">
                {setor}
              </span>
            </div>
          </div>

          <h3 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[length:var(--size-h6)]">
            {nome}
          </h3>

          <p className="font-inter font-normal leading-normal text-[length:var(--size-small)] text-[#030024]">
            {descricao}
          </p>

          <div className="flex items-end justify-between w-full pt-1">
            <div className={`${badgeClass} flex items-center justify-center px-[8px] py-[4px] rounded-[8px]`}>
              <span className="font-inter font-semibold leading-normal text-[12px] whitespace-nowrap">
                {resolvedBadgeText}
              </span>
            </div>
            <div className="relative shrink-0 size-[24px]">
              <img
                alt=""
                src="/assets/2206b.svg"
                width={24}
                height={24}
                className="block size-[24px]"
              />
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      className="bg-[var(--card)] flex flex-col gap-[16px] items-center overflow-hidden px-[16px] py-[24px] relative rounded-[12px] shadow-[0px_10px_10px_0px_var(--elevation-1)] w-full sm:w-[303px] h-[504px] shrink-0 cursor-pointer transition-transform hover:-translate-y-1"
      data-name="Card de modelo"
    >
      <div
        className={`h-[237px] relative shrink-0 w-full sm:w-[271px] ${
          isLogo ? 'bg-white rounded-[8px] flex items-center justify-center p-8 overflow-hidden' : 'rounded-[8px] overflow-hidden'
        }`}
      >
        <img
          alt={imagemAlt}
          src={imagem}
          loading="lazy"
          className={
            isLogo
              ? 'max-h-[116px] max-w-[200px] object-contain pointer-events-none'
              : 'absolute inset-0 size-full object-cover pointer-events-none'
          }
        />
      </div>

      <div className="flex flex-1 flex-col gap-[12px] items-start justify-between relative w-full sm:w-[271px] min-h-0">
        <div className="flex flex-col gap-[4px] items-start relative w-full min-h-0">
          <div className="flex items-center justify-between relative shrink-0 w-full gap-2">
            <p className="flex-1 font-inter font-semibold leading-normal text-[12px] text-[#afafaf] truncate">
              {resolvedDatePrefix} {dataLancamento}
            </p>
            <div
              className="border-[0.5px] border-[var(--cta-40)] border-solid flex items-center justify-center px-[8px] py-[4px] rounded-[8px] shrink-0"
              data-name="Chip - área"
            >
              <span className="font-inter font-semibold leading-normal text-[12px] text-[var(--cta-40)] whitespace-nowrap">
                {setor}
              </span>
            </div>
          </div>

          <h3 className="font-inter font-bold leading-normal text-[var(--text-dark)] text-[length:var(--size-h6)] truncate w-full">
            {nome}
          </h3>

          <p className="font-inter font-normal leading-[1.35] text-[length:var(--size-small)] text-[#030024] w-full break-words">
            {descricao}
          </p>
        </div>

        <div className="flex items-end justify-between relative shrink-0 w-full pt-1">
          <div className={`${badgeClass} flex items-center justify-center px-[8px] py-[4px] rounded-[8px] shrink-0`}>
            <span className="font-inter font-semibold leading-normal text-[12px] whitespace-nowrap">
              {resolvedBadgeText}
            </span>
          </div>
          <div className="relative shrink-0 size-[24px]">
            <img
              alt=""
              src="/assets/2206b.svg"
              width={24}
              height={24}
              className="block size-[24px]"
            />
          </div>
        </div>
      </div>
    </article>
  );
};
