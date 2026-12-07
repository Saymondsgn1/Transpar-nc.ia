import React, { useState } from 'react';
import { Cta } from './Cta';

export const StarRating: React.FC = () => {
  const [rating, setRating] = useState<number>(3);
  const [submitted, setSubmitted] = useState<boolean>(false);

  return (
    <section
      className="bg-[#d6d5e8] w-full"
      aria-label="Avaliação de experiência"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 sm:px-8 xl:px-[64px] py-[40px]">
        <div className="flex flex-col lg:flex-row items-start lg:items-start justify-between gap-6 w-full">
          <div className="flex flex-col gap-[24px] items-start justify-center">
            <h2 className="font-inria font-normal leading-normal text-[28px] sm:text-[36px] text-[var(--cta-90)] text-left">
              Como foi sua experiência com essa tela?
            </h2>
            <p className="font-inter font-normal leading-[22px] text-[var(--text-dark)] text-[length:var(--size-body-md)] tracking-[0px] max-w-[520px]">
              A nota é sobre a busca e a navegação, não sobre as soluções listadas. Depois de escolher, você pode explicar o motivo, se quiser.
            </p>
          </div>

          <div className="flex gap-[12.316px] items-center shrink-0" role="radiogroup" aria-label="Nota de 1 a 5 estrelas">
            {[1, 2, 3, 4, 5].map((starIndex) => {
              const isFilled = starIndex <= rating;
              return (
                <button
                  key={starIndex}
                  type="button"
                  role="radio"
                  aria-checked={rating === starIndex}
                  aria-label={`${starIndex} ${starIndex === 1 ? 'estrela' : 'estrelas'}`}
                  onClick={() => {
                    setRating(starIndex);
                    setSubmitted(false);
                  }}
                  className="block cursor-pointer relative shrink-0 size-[40px] transition-transform hover:scale-105"
                >
                  <img
                    alt=""
                    src={isFilled ? '/assets/3f0d7.svg' : '/assets/b59c0.svg'}
                    width={40}
                    height={40}
                    className="block size-[40px]"
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-end gap-4 w-full">
          {submitted && (
            <span className="font-inter text-[14px] text-[var(--cta-90)]">
              Avaliação registrada ({rating}/5). Obrigado!
            </span>
          )}
          <Cta
            propriedade1="Preenchido (escuro)"
            texto="Enviar avaliação"
            onClick={() => setSubmitted(true)}
          />
        </div>
      </div>
    </section>
  );
};
