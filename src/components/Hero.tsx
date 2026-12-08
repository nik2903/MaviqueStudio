import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onInquire: () => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

function HeroStudioIllustration() {
  return (
    <svg
      viewBox="0 0 280 260"
      role="img"
      aria-label="Mavique brand and web design studio illustration"
      className="w-full h-full block"
    >
      {/* Yellow offset backdrop shape */}
      <rect
        x="42"
        y="34"
        width="206"
        height="182"
        rx="24"
        transform="rotate(4 145 125)"
        fill="#FFD43B"
      />

      {/* Sky-blue artboard card */}
      <rect
        x="28"
        y="24"
        width="206"
        height="182"
        rx="22"
        transform="rotate(-2.5 131 115)"
        fill="#B7E3FF"
        stroke="#141414"
        strokeWidth="3"
      />

      {/* Minimal browser window inside artboard */}
      <g transform="rotate(-2.5 131 115)">
        <rect
          x="48"
          y="46"
          width="166"
          height="122"
          rx="14"
          fill="#FFFFFF"
          stroke="#141414"
          strokeWidth="2.5"
        />
        {/* Browser top bar */}
        <line x1="48" y1="68" x2="214" y2="68" stroke="#141414" strokeWidth="2" />
        <circle cx="62" cy="57" r="4" fill="#F85633" />
        <circle cx="75" cy="57" r="4" fill="#FFD43B" />
        <circle cx="88" cy="57" r="4" fill="#C2F4D6" />

        {/* Mini wireframe content */}
        <rect x="64" y="82" width="74" height="14" rx="7" fill="#141414" />
        <rect x="64" y="103" width="52" height="8" rx="4" fill="#D4D4D8" />
        <rect x="64" y="116" width="44" height="8" rx="4" fill="#D4D4D8" />
        <rect x="64" y="133" width="46" height="18" rx="9" fill="#F85633" />

        {/* Right mini visual card inside browser */}
        <rect
          x="148"
          y="82"
          width="50"
          height="68"
          rx="10"
          fill="#C2F4D6"
          stroke="#141414"
          strokeWidth="2"
        />
        <circle cx="173" cy="108" r="12" fill="#FFD43B" stroke="#141414" strokeWidth="2" />
        <path
          d="M158 136 Q173 124 188 136"
          fill="none"
          stroke="#141414"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>

      {/* Floating orange m. badge */}
      <g transform="translate(18, 152) rotate(-11)">
        <rect
          x="0"
          y="0"
          width="56"
          height="36"
          rx="11"
          fill="#F85633"
          stroke="#141414"
          strokeWidth="2.5"
        />
        <text
          x="28"
          y="24"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Cabinet Grotesk, sans-serif"
          fontWeight="800"
          fontSize="20"
          letterSpacing="-0.5"
        >
          m.
        </text>
      </g>

      {/* Floating 4-point sparkle star */}
      <path
        d="M236 16 L241 30 L255 35 L241 40 L236 54 L231 40 L217 35 L231 30 Z"
        fill="#F85633"
        stroke="#141414"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Playful cursor arrow */}
      <path
        d="M216 172 L224 206 L232 195 L245 198 Z"
        fill="#141414"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Hero({ onInquire }: HeroProps) {
  return (
    <section
      id="top"
      className="w-full bg-white dark:bg-[#0E0E11] transition-colors duration-200 min-h-0 md:min-h-[calc(100vh-92px)] flex flex-col justify-center"
    >
      <div className="max-w-[1260px] w-full mx-auto px-5 sm:px-10 lg:px-14 pt-6 pb-12 sm:pt-8 sm:pb-16 md:pt-10 md:pb-24 relative">
        {/* Right-hand editorial design studio illustration */}
        <motion.a
          href="#work"
          aria-label="Explore selected design work"
          initial={{ opacity: 0, scale: 0.84, y: 12 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -7, 0],
          }}
          transition={{
            opacity: { duration: 0.4, delay: 0.22, ease: EASE_OUT },
            scale: { type: 'spring', stiffness: 260, damping: 20, delay: 0.22 },
            y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 },
          }}
          whileHover={{ scale: 1.04, rotate: -1.5, transition: { duration: 0.18 } }}
          className="hidden md:block w-[210px] lg:w-[270px] aspect-[280/260] absolute right-8 lg:right-14 top-8 lg:top-10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F85633] rounded-2xl"
        >
          <HeroStudioIllustration />
        </motion.a>

        {/* Main Hero Typography */}
        <div className="max-w-[900px]">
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

          {/* Mobile-only compact studio illustration */}
          <div className="md:hidden mt-10 flex justify-center sm:justify-start">
            <a href="#work" aria-label="Explore selected design work" className="w-[215px] block">
              <HeroStudioIllustration />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
