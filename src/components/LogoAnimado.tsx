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

  return (
    <div
      className="relative shrink-0 size-[300px] sm:size-[400px] lg:size-[530px] origin-center"
      data-name="Logo animado"
    >
      <div className="relative size-[530px] origin-top-left scale-[0.566] sm:scale-[0.7547] lg:scale-100">
        {/* Vector 346:2333 */}
        <motion.div
          className="absolute h-[202.653px] left-[111px] top-[216.96px] w-[96.153px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 1, 1] }}
          transition={{
            opacity: {
              duration: 180,
              times: [0, 0.0131, 0.0151, 1],
              ease: ['linear', [0.5, 0, 0.5, 1], 'linear'],
              repeat: Infinity,
            },
          }}
        >
          <img alt="" src="/assets/8b4ea.svg" width={96} height={203} className="block size-full" />
        </motion.div>

        {/* Vector 346:2344 */}
        <motion.div
          className="absolute h-[96.313px] left-[111px] top-[111px] w-[96.249px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 1, 1] }}
          transition={{
            opacity: {
              duration: 180,
              times: [0, 0.0122, 0.0143, 1],
              ease: ['linear', [0.5, 0, 0.5, 1], 'linear'],
              repeat: Infinity,
            },
          }}
        >
          <img alt="" src="/assets/982e5.svg" width={96} height={96} className="block size-full" />
        </motion.div>

        {/* Vector 346:2355 */}
        <motion.div
          className="absolute h-[96.313px] left-[216.68px] top-[111px] w-[202.316px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 1, 1] }}
          transition={{
            opacity: {
              duration: 180,
              times: [0, 0.011, 0.0131, 1],
              ease: ['linear', [0.5, 0, 0.5, 1], 'linear'],
              repeat: Infinity,
            },
          }}
        >
          <img alt="" src="/assets/f21a9.svg" width={202} height={96} className="block size-full" />
        </motion.div>

        {/* Vector 346:2366 */}
        <motion.div
          className="absolute h-[96.313px] left-[216.68px] top-[217.15px] w-[96.249px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 1, 1] }}
          transition={{
            opacity: {
              duration: 180,
              times: [0, 0.01, 0.012, 1],
              ease: ['linear', [0.5, 0, 0.5, 1], 'linear'],
              repeat: Infinity,
            },
          }}
        >
          <img alt="" src="/assets/247f7.svg" width={96} height={96} className="block size-full" />
        </motion.div>

        {/* Vector 346:2377 */}
        <motion.div
          className="absolute h-[96.313px] left-[322.75px] top-[217.15px] w-[96.249px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 1, 1] }}
          transition={{
            opacity: {
              duration: 180,
              times: [0, 0.009, 0.011, 1],
              ease: ['linear', [0.5, 0, 0.5, 1], 'linear'],
              repeat: Infinity,
            },
          }}
        >
          <img alt="" src="/assets/62090.svg" width={96} height={96} className="block size-full" />
        </motion.div>

        {/* Vector 346:2388 */}
        <motion.div
          className="absolute h-[96.313px] left-[216.68px] top-[323.3px] w-[96.249px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 1, 1] }}
          transition={{
            opacity: {
              duration: 180,
              times: [0, 0.0079, 0.01, 1],
              ease: ['linear', [0.5, 0, 0.5, 1], 'linear'],
              repeat: Infinity,
            },
          }}
        >
          <img alt="" src="/assets/6444d.svg" width={96} height={96} className="block size-full" />
        </motion.div>

        {/* Vector 346:2399 */}
        <motion.div
          className="absolute h-[96.313px] left-[322.46px] top-[323.3px] w-[96.249px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0, 1, 1] }}
          transition={{
            opacity: {
              duration: 180,
              times: [0, 0.0068, 0.0088, 1],
              ease: ['linear', [0.5, 0, 0.5, 1], 'linear'],
              repeat: Infinity,
            },
          }}
        >
          <img alt="" src="/assets/fc0d4.svg" width={96} height={96} className="block size-full" />
        </motion.div>

        {/* Ellipse 19 (346:2409) */}
        <motion.div className="absolute left-0 size-[530px] top-0" initial={{ opacity: 1 }}>
          <img alt="" src="/assets/c84a6.svg" width={530} height={530} className="block size-full" />
        </motion.div>
      </div>
    </div>
  );
};
