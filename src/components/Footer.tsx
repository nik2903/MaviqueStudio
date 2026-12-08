import { motion } from 'motion/react';
import { MaviqueLogoMark } from './MaviqueLogoMark';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenContact: (presetNote?: string) => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;
const WORDMARK_LETTERS = ['M', 'a', 'v', 'i', 'q', 'u', 'e'];

export function Footer({ onNavigateSection, onOpenContact }: FooterProps) {
  return (
    <footer className="w-full bg-white dark:bg-[#0E0E11] border-t border-black/8 dark:border-white/10 pt-12 sm:pt-20 pb-8 sm:pb-10 overflow-hidden transition-colors duration-200">
      <div className="max-w-[1260px] mx-auto px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-y-10 gap-x-6 md:gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-5">
            <motion.a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('top');
              }}
              whileHover="hover"
              className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F85633] rounded-lg"
            >
              <MaviqueLogoMark size="md" />
              <span className="font-display font-extrabold text-[25px] tracking-[-0.03em] text-[#141414] dark:text-[#F5F5F7]">
                Mavique
              </span>
            </motion.a>

            <p className="mt-5 text-[17px] leading-[1.58] text-[#5B626B] dark:text-[#9CA3AF] max-w-[290px]">
              Brand and web designer helping ambitious businesses worldwide.
            </p>
          </div>

          {/* Pages Column */}
          <div className="col-span-1 md:col-span-3">
            <h3 className="text-[15px] font-medium text-[#6B7280] dark:text-[#9CA3AF] mb-4">
              Pages
            </h3>
            <ul className="space-y-3 text-[17px] font-semibold text-[#141414] dark:text-[#F5F5F7]">
              <li>
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('work');
                  }}
                  className="hover:text-[#F85633] transition-colors duration-150"
                >
                  Work
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('services');
                  }}
                  className="hover:text-[#F85633] transition-colors duration-150"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateSection('about');
                  }}
                  className="hover:text-[#F85633] transition-colors duration-150"
                >
                  About
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenContact()}
                  className="hover:text-[#F85633] transition-colors duration-150 cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Say hello Column */}
          <div className="col-span-1 md:col-span-4">
            <h3 className="text-[15px] font-medium text-[#6B7280] dark:text-[#9CA3AF] mb-4">
              Say hello
            </h3>
            <ul className="space-y-3 text-[17px] font-semibold text-[#141414] dark:text-[#F5F5F7]">
              <li>
                <a
                  href="mailto:xyz@gmail.com"
                  className="hover:text-[#F85633] transition-colors duration-150"
                >
                  xyz@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F85633] transition-colors duration-150"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F85633] transition-colors duration-150"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized Animated Brand Wordmark */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          className="mt-12 sm:mt-16 pt-6 pb-3"
        >
          <p
            aria-label="Mavique"
            className="font-display font-extrabold text-[#F85633] tracking-[-0.04em] leading-[0.9] text-[clamp(3.6rem,18.6vw,15rem)] select-none flex flex-nowrap whitespace-nowrap"
          >
            {WORDMARK_LETTERS.map((letter, index) => (
              <motion.span
                key={`${letter}-${index}`}
                aria-hidden="true"
                initial={{ opacity: 0, y: 42, rotate: -6 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 18,
                  delay: index * 0.055,
                }}
                className="inline-block"
              >
                <motion.span
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: index * 0.16,
                  }}
                  whileHover={{
                    y: -18,
                    scale: 1.06,
                    rotate: index % 2 === 0 ? -5 : 5,
                    transition: { type: 'spring', stiffness: 420, damping: 14 },
                  }}
                  className="inline-block cursor-default"
                >
                  {letter}
                </motion.span>
              </motion.span>
            ))}
          </p>
        </motion.div>

        {/* Bottom Copyright Strip */}
        <div className="mt-6 pt-6 border-t border-black/8 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[16px] text-[#5B626B] dark:text-[#9CA3AF]">
          <div className="inline-flex items-center gap-2 flex-wrap">
            <MaviqueLogoMark size="sm" />
            <span className="font-display font-bold text-[#141414] dark:text-[#F5F5F7]">
              Mavique
            </span>
            <span aria-hidden="true">·</span>
            <span>© 2026 Mavique Studio</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigateSection('top')}
            className="text-[16px] font-medium text-[#5B626B] dark:text-[#9CA3AF] hover:text-[#141414] dark:hover:text-[#F5F5F7] transition-colors duration-150 cursor-pointer"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
