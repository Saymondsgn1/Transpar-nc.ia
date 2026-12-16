import React from 'react';
import { motion } from 'motion/react';

type LogoAnimadoProps = {
  size?: 'lg' | 'md';
};

const SQUARE_PATH =
  'M28.586 0H67.6632C83.4509 0 96.2493 12.8197 96.2493 28.6337V67.6796C96.2493 83.4936 83.4509 96.3133 67.6632 96.3133H28.586C12.7984 96.3133 0 83.4936 0 67.6796V28.6337C0 12.8197 12.7984 0 28.586 0ZM67.7114 79.2488H28.4898C22.1109 79.2488 16.9399 74.0691 16.9399 67.6796V28.3927C16.9399 22.0032 22.1109 16.8235 28.4898 16.8235H67.7114C74.0902 16.8235 79.2613 22.0032 79.2613 28.3927V67.6796C79.2613 74.0691 74.0902 79.2488 67.7114 79.2488Z';

const TALL_PATH =
  'M96.153 28.6337V174.02C96.153 189.834 83.3546 202.653 67.567 202.653H28.586C12.7984 202.653 0 189.834 0 174.02V28.6337C0 12.8197 12.7984 0 28.586 0H67.567C83.3546 0 96.153 12.8197 96.153 28.6337ZM17.0361 174.068V28.5373C17.0361 22.1478 22.2072 16.9681 28.586 16.9681H67.8076C74.1865 16.9681 79.3575 22.1478 79.3575 28.5373V174.068C79.3575 180.457 74.1865 185.637 67.8076 185.637H28.586C22.2072 185.637 17.0361 180.457 17.0361 174.068Z';

const WIDE_PATH =
  'M28.586 0L173.73 0C189.518 0 202.316 12.8197 202.316 28.6337V67.6796C202.316 83.4936 189.518 96.3133 173.73 96.3133H28.586C12.7984 96.3133 0 83.4936 0 67.6796V28.6337C0 12.8197 12.7984 0 28.586 0ZM173.778 79.2488H28.4898C22.1109 79.2488 16.9399 74.0691 16.9399 67.6796V28.3927C16.9399 22.0032 22.1109 16.8235 28.4898 16.8235H173.778C180.157 16.8235 185.328 22.0032 185.328 28.3927V67.6796C185.328 74.0691 180.157 79.2488 173.778 79.2488Z';

const LOGO_BLOCKS = [
  {
    id: 'tall-left',
    className: 'absolute h-[202.653px] left-[111px] top-[216.96px] w-[96.153px]',
    viewBox: '0 0 96.153 202.653',
    d: TALL_PATH,
    order: 6,
  },
  {
    id: 'top-left',
    className: 'absolute h-[96.313px] left-[111px] top-[111px] w-[96.249px]',
    viewBox: '0 0 96.2493 96.3133',
    d: SQUARE_PATH,
    order: 5,
  },
  {
    id: 'top-right-wide',
    className: 'absolute h-[96.313px] left-[216.68px] top-[111px] w-[202.316px]',
    viewBox: '0 0 202.316 96.3133',
    d: WIDE_PATH,
    order: 4,
  },
  {
    id: 'center',
    className: 'absolute h-[96.313px] left-[216.68px] top-[217.15px] w-[96.249px]',
    viewBox: '0 0 96.2493 96.3133',
    d: SQUARE_PATH,
    order: 3,
  },
  {
    id: 'mid-right',
    className: 'absolute h-[96.313px] left-[322.75px] top-[217.15px] w-[96.249px]',
    viewBox: '0 0 96.2493 96.3133',
    d: SQUARE_PATH,
    order: 2,
  },
  {
    id: 'bottom-center',
    className: 'absolute h-[96.313px] left-[216.68px] top-[323.3px] w-[96.249px]',
    viewBox: '0 0 96.2493 96.3133',
    d: SQUARE_PATH,
    order: 1,
  },
  {
    id: 'bottom-right',
    className: 'absolute h-[96.313px] left-[322.46px] top-[323.3px] w-[96.249px]',
    viewBox: '0 0 96.2493 96.3133',
    d: SQUARE_PATH,
    order: 0,
  },
];

export const LogoAnimado: React.FC<LogoAnimadoProps> = ({ size = 'lg' }) => {
  const outerClass =
    size === 'md'
      ? 'relative shrink-0 size-[260px] sm:size-[355px] origin-center'
      : 'relative shrink-0 size-[300px] sm:size-[400px] lg:size-[530px] origin-center';

  const innerScaleClass =
    size === 'md'
      ? 'relative size-[530px] origin-top-left scale-[0.4906] sm:scale-[0.6698]'
      : 'relative size-[530px] origin-top-left scale-[0.566] sm:scale-[0.7547] lg:scale-100';

  return (
    <div className={outerClass} data-name="Logo animado">
      <div className={innerScaleClass}>
        {LOGO_BLOCKS.map((block) => (
          <motion.div
            key={block.id}
            className={block.className}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.45,
              delay: 0.15 + block.order * 0.14,
              ease: [0.5, 0, 0.5, 1],
            }}
          >
            <svg
              viewBox={block.viewBox}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="block size-full"
              aria-hidden="true"
            >
              <path
                d={block.d}
                fillRule="evenodd"
                clipRule="evenodd"
                fill="var(--text-dark)"
              />
            </svg>
          </motion.div>
        ))}

        {/* Outer circular ring (Ellipse 19) */}
        <motion.div
          className="absolute left-0 size-[530px] top-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.7,
            delay: 0.05,
            ease: [0.5, 0, 0.5, 1],
          }}
        >
          <svg
            viewBox="0 0 530 530"
            width="530"
            height="530"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="block size-full"
            aria-hidden="true"
          >
            <circle
              cx="265"
              cy="265"
              r="254"
              stroke="var(--text-dark)"
              strokeWidth="18"
            />
          </svg>
        </motion.div>
      </div>
    </div>
  );
};
