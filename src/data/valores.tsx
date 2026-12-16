import React from 'react';

export type ValorItem = {
  titulo: string;
  descricao: string;
  icon: React.ReactNode;
};

export const VALORES_DATA: ValorItem[] = [
  {
    titulo: 'Transparência',
    descricao: 'Dados claros sobre como cada IA funciona',
    icon: (
      <svg viewBox="0 0 36 36" width="36" height="36" fill="none" className="block size-[36px]" aria-hidden="true">
        <path
          d="M4.5 18C7.5 12 12.2 9 18 9C23.8 9 28.5 12 31.5 18C28.5 24 23.8 27 18 27C12.2 27 7.5 24 4.5 18Z"
          stroke="#030024"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="18" r="4.5" stroke="#030024" strokeWidth="3.5" />
      </svg>
    ),
  },
  {
    titulo: 'Responsabilidade',
    descricao: 'Análise crítica de impactos sociais e ambientais',
    icon: (
      <svg viewBox="0 0 36 36" width="36" height="36" fill="none" className="block size-[36px]" aria-hidden="true">
        <path
          d="M18 5L30 10V18C30 25 24.8 29.8 18 32C11.2 29.8 6 25 6 18V10L18 5Z"
          stroke="#030024"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M13 18.5L16.5 22L23.5 14.5" stroke="#030024" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    titulo: 'Privacidade',
    descricao: 'Clareza sobre coleta e uso de dados pessoais',
    icon: (
      <svg viewBox="0 0 36 36" width="36" height="36" fill="none" className="block size-[36px]" aria-hidden="true">
        <rect x="7" y="16" width="22" height="15" rx="3.5" stroke="#030024" strokeWidth="3.5" />
        <path d="M12.5 16V12C12.5 8.96 14.96 6.5 18 6.5C21.04 6.5 23.5 8.96 23.5 12V16" stroke="#030024" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    titulo: 'Equidade',
    descricao: 'Acesso democrático à informação sobre IA',
    icon: (
      <svg viewBox="0 0 36 36" width="36" height="36" fill="none" className="block size-[36px]" aria-hidden="true">
        <path d="M18 6V30M9 30H27M7 12H29" stroke="#030024" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7 12L4.5 20.5C5.5 22 8.5 22 9.5 20.5L7 12ZM29 12L26.5 20.5C27.5 22 30.5 22 31.5 20.5L29 12Z" stroke="#030024" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    titulo: 'Segurança',
    descricao: 'Foco em práticas confiáveis e auditáveis',
    icon: (
      <svg viewBox="0 0 36 36" width="36" height="36" fill="none" className="block size-[36px]" aria-hidden="true">
        <circle cx="18" cy="18" r="12.5" stroke="#030024" strokeWidth="3.5" />
        <path d="M18 11.5V18.5L22.5 21" stroke="#030024" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    titulo: 'Colaboração',
    descricao: 'Pesquisa aberta com comunidade e academia',
    icon: (
      <svg viewBox="0 0 36 36" width="36" height="36" fill="none" className="block size-[36px]" aria-hidden="true">
        <circle cx="13" cy="13" r="4.5" stroke="#030024" strokeWidth="3.5" />
        <circle cx="24" cy="14" r="3.5" stroke="#030024" strokeWidth="3.5" />
        <path d="M5.5 28.5C6.5 23.8 9.4 21.5 13 21.5C16.6 21.5 19.5 23.8 20.5 28.5" stroke="#030024" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M22 22C25.2 22 28.2 23.8 29.5 28.5" stroke="#030024" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    ),
  },
];
