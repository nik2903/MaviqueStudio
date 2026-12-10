import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onInquire: () => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function Hero({ onInquire }: HeroProps) {
  return (
    <section
      id="top"
      className="w-full bg-white dark:bg-[#0E0E11] transition-colors duration-200 min-h-0 md:min-h-[calc(100vh-92px)] flex flex-col justify-center"
    >
      <div className="max-w-[1260px] w-full mx-auto px-5 sm:px-10 lg:px-14 pt-6 pb-12 sm:pt-8 sm:pb-16 md:pt-10 md:pb-24 relative">
        {/* Main Hero Typography */}
        <div className="max-w-[960px]">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="font-display font-extrabold text-[#141414] dark:text-[#F5F5F7] text-[42px] sm:text-[72px] md:text-[84px] lg:text-[94px] leading-[1.14] tracking-[-0.03em] [text-wrap:balance]"
          >
            <span>I </span>
            <motion.span
              initial={{ scale: 0.86, rotate: -2 }}
              animate={{ scale: 1, rotate: 2.5 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.12 }}
              whileHover={{ scale: 1.04, rotate: 0.5, transition: { duration: 0.15 } }}
              className="inline-flex items-center justify-center bg-[#F85633] text-white px-[0.38em] pt-[0.02em] pb-[0.1em] rounded-full mx-[0.06em] align-baseline leading-[1.02] cursor-default"
            >
              design
            </motion.span>
            <span> and build</span>
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            <motion.span
              initial={{ scale: 0.86, rotate: 2 }}
              animate={{ scale: 1, rotate: -1.5 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.2 }}
              whileHover={{ scale: 1.04, rotate: 0.5, transition: { duration: 0.15 } }}
              className="inline-flex items-center justify-center bg-[#B7E3FF] text-[#141414] px-[0.38em] pt-[0.02em] pb-[0.1em] rounded-full sm:-ml-[0.08em] mr-[0.12em] align-baseline leading-[1.02] mt-1 sm:mt-0 cursor-default"
            >
              websites
            </motion.span>
            <span> for ambitious</span>
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            <span>businesses.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.18, ease: EASE_OUT }}
            className="mt-7 md:mt-8 max-w-[580px] font-sans text-[19px] sm:text-[22px] leading-[1.55] text-[#4A5058] dark:text-[#A8B0BA] font-normal"
          >
            I&apos;m Naitik, a freelance designer. I help cafés, shops, and
            start-ups look as good online as they really are—friendly, fast,
            and easy to work with.
          </motion.p>

          {/* Primary & Secondary Action Row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.26, ease: EASE_OUT }}
            className="mt-9 md:mt-10 flex flex-wrap items-center gap-7 sm:gap-8"
          >
            <motion.button
              type="button"
              onClick={onInquire}
              whileHover="hover"
              className="bg-[#181818] dark:bg-[#F5F5F7] text-white dark:text-[#141414] font-semibold text-[17px] px-7 py-3.5 rounded-[12px] shadow-[4px_4px_0px_#F85633] inline-flex items-center gap-3 hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[2.5px_2.5px_0px_#F85633] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F85633] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0E0E11]"
            >
              <span>Inquire</span>
              <motion.span
                variants={{ hover: { x: 3 } }}
                transition={{ duration: 0.15 }}
                className="inline-flex"
              >
                <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
              </motion.span>
            </motion.button>

            <a
              href="#work"
              className="group inline-flex items-center gap-2 text-[17px] font-semibold text-[#141414] dark:text-[#F5F5F7] whitespace-nowrap shrink-0 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F85633] rounded"
            >
              <span className="border-b-2 border-[#F85633] pb-0.5 group-hover:border-[#141414] dark:group-hover:border-[#F5F5F7] transition-colors duration-150">
                See my work
              </span>
              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex"
              >
                <ArrowDown
                  className="w-4 h-4 text-[#141414] dark:text-[#F5F5F7]"
                  strokeWidth={2.2}
                />
              </motion.span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
