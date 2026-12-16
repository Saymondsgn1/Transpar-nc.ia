import React from 'react';
import { motion } from 'motion/react';

type LogoAnimadoProps = {
  size?: 'lg' | 'md';
};

export const LogoAnimado: React.FC<LogoAnimadoProps> = ({ size = 'lg' }) => {
  if (size === 'md') {
    return (
      <div
        className="relative shrink-0 size-[260px] sm:size-[355px] origin-center"
        data-name="Logo animado"
      >
        <div className="relative size-[355px] origin-top-left scale-[0.7324] sm:scale-100">
          <motion.div
            className="absolute h-[135.739px] left-[74.35px] top-[145.32px] w-[64.404px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 1, 1] }}
            transition={{
              opacity: {
                duration: 180,
                times: [0, 0.0131, 0.0151, 1],
                ease: ['linear', [0.5, 0, 0.5, 1], 'linear'],
              },
            }}
          >
            <img alt="" src="/assets/0d848.svg" width={64} height={136} className="block size-full" />
          </motion.div>

          <motion.div
            className="absolute h-[64.512px] left-[74.35px] top-[74.35px] w-[64.469px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 1, 1] }}
            transition={{
              opacity: {
                duration: 180,
                times: [0, 0.0122, 0.0143, 1],
                ease: ['linear', [0.5, 0, 0.5, 1], 'linear'],
              },
            }}
          >
            <img alt="" src="/assets/5b667.svg" width={64} height={65} className="block size-full" />
          </motion.div>

          <motion.div
            className="absolute h-[64.512px] left-[145.14px] top-[74.35px] w-[135.514px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 1, 1] }}
            transition={{
              opacity: {
                duration: 180,
                times: [0, 0.011, 0.0131, 1],
                ease: ['linear', [0.5, 0, 0.5, 1], 'linear'],
              },
            }}
          >
            <img alt="" src="/assets/461df.svg" width={136} height={65} className="block size-full" />
          </motion.div>

          <motion.div
            className="absolute h-[64.512px] left-[145.14px] top-[145.45px] w-[64.469px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 1, 1] }}
            transition={{
              opacity: {
                duration: 180,
                times: [0, 0.01, 0.012, 1],
                ease: ['linear', [0.5, 0, 0.5, 1], 'linear'],
              },
            }}
          >
            <img alt="" src="/assets/c55bb.svg" width={64} height={65} className="block size-full" />
          </motion.div>

          <motion.div
            className="absolute h-[64.512px] left-[216.18px] top-[145.45px] w-[64.469px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 1, 1] }}
            transition={{
              opacity: {
                duration: 180,
                times: [0, 0.009, 0.011, 1],
                ease: ['linear', [0.5, 0, 0.5, 1], 'linear'],
              },
            }}
          >
            <img alt="" src="/assets/ac4e9.svg" width={64} height={65} className="block size-full" />
          </motion.div>

          <motion.div
            className="absolute h-[64.512px] left-[145.14px] top-[216.55px] w-[64.469px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 1, 1] }}
            transition={{
              opacity: {
                duration: 180,
                times: [0, 0.0079, 0.01, 1],
                ease: ['linear', [0.5, 0, 0.5, 1], 'linear'],
              },
            }}
          >
            <img alt="" src="/assets/45b95.svg" width={64} height={65} className="block size-full" />
          </motion.div>

          <motion.div
            className="absolute h-[64.512px] left-[215.99px] top-[216.55px] w-[64.469px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 1, 1] }}
            transition={{
              opacity: {
                duration: 180,
                times: [0, 0.0068, 0.0088, 1],
                ease: ['linear', [0.5, 0, 0.5, 1], 'linear'],
              },
            }}
          >
            <img alt="" src="/assets/0718e.svg" width={64} height={65} className="block size-full" />
          </motion.div>

          <motion.div className="absolute left-0 size-[355px] top-0" initial={{ opacity: 1 }}>
            <img alt="" src="/assets/381db.svg" width={355} height={355} className="block size-full" />
          </motion.div>
        </div>
      </div>
    );
  }

  // Hero (lg) animated blocks — exact Figma coordinates in 530×530 canvas,
  // using var(--text-dark) (#030024) so the animation is clearly visible on light surface
  // and loops smoothly every 5.6s instead of freezing for 180s.
  const SQUARE_PATH =
    'M28.586 0H67.6632C83.4509 0 96.2493 12.8197 96.2493 28.6337V67.6796C96.2493 83.4936 83.4509 96.3133 67.6632 96.3133H28.586C12.7984 96.3133 0 83.4936 0 67.6796V28.6337C0 12.8197 12.7984 0 28.586 0ZM67.7114 79.2488H28.4898C22.1109 79.2488 16.9399 74.0691 16.9399 67.6796V28.3927C16.9399 22.0032 22.1109 16.8235 28.4898 16.8235H67.7114C74.0902 16.8235 79.2613 22.0032 79.2613 28.3927V67.6796C79.2613 74.0691 74.0902 79.2488 67.7114 79.2488Z';
  const TALL_PATH =
    'M96.153 28.6337V174.02C96.153 189.834 83.3546 202.653 67.567 202.653H28.586C12.7984 202.653 0 189.834 0 174.02V28.6337C0 12.8197 12.7984 0 28.586 0H67.567C83.3546 0 96.153 12.8197 96.153 28.6337ZM17.0361 174.068V28.5373C17.0361 22.1478 22.2072 16.9681 28.586 16.9681H67.8076C74.1865 16.9681 79.3575 22.1478 79.3575 28.5373V174.068C79.3575 180.457 74.1865 185.637 67.8076 185.637H28.586C22.2072 185.637 17.0361 180.457 17.0361 174.068Z';
  const WIDE_PATH =
    'M28.586 0L173.73 0C189.518 0 202.316 12.8197 202.316 28.6337V67.6796C202.316 83.4936 189.518 96.3133 173.73 96.3133H28.586C12.7984 96.3133 0 83.4936 0 67.6796V28.6337C0 12.8197 12.7984 0 28.586 0ZM173.778 79.2488H28.4898C22.1109 79.2488 16.9399 74.0691 16.9399 67.6796V28.3927C16.9399 22.0032 22.1109 16.8235 28.4898 16.8235H173.778C180.157 16.8235 185.328 22.0032 185.328 28.3927V67.6796C185.328 74.0691 180.157 79.2488 173.778 79.2488Z';

  const heroBlocks = [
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

  return (
    <div
      className="relative shrink-0 size-[300px] sm:size-[400px] lg:size-[530px] origin-center"
      data-name="Logo animado"
    >
      <div className="relative size-[530px] origin-top-left scale-[0.566] sm:scale-[0.7547] lg:scale-100">
        {heroBlocks.map((block) => {
          const inStart = 0.04 + block.order * 0.045;
          const inEnd = inStart + 0.08;
          const outStart = 0.72 + block.order * 0.03;
          const outEnd = Math.min(0.98, outStart + 0.07);
          return (
            <motion.div
              key={block.id}
              className={block.className}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{
                opacity: [0, 0, 1, 1, 0, 0],
                scale: [0.92, 0.92, 1, 1, 0.94, 0.92],
              }}
              transition={{
                duration: 5.6,
                times: [0, inStart, inEnd, outStart, outEnd, 1],
                ease: 'easeInOut',
                repeat: Infinity,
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
          );
        })}

        {/* Outer circular ring (Ellipse 19) */}
        <motion.div
          className="absolute left-0 size-[530px] top-0 pointer-events-none"
          initial={{ opacity: 0.25 }}
          animate={{ opacity: [0.25, 1, 1, 0.25] }}
          transition={{
            duration: 5.6,
            times: [0, 0.25, 0.75, 1],
            ease: 'easeInOut',
            repeat: Infinity,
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
