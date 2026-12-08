import { Menu, Moon, Sun, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { MaviqueLogoMark } from './MaviqueLogoMark';

interface NavbarProps {
  activePage: 'home' | 'about';
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigateSection: (sectionId: string) => void;
  onOpenContact: (presetNote?: string) => void;
}

export function Navbar({
  activePage,
  isDark,
  onToggleTheme,
  onNavigateSection,
  onOpenContact,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Work', id: 'work', href: '#work' },
    { label: 'Services', id: 'services', href: '#services' },
    { label: 'About', id: 'about', href: '#about' },
    { label: 'Reviews', id: 'reviews', href: '#reviews' },
  ];

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="w-full bg-white dark:bg-[#0E0E11] transition-colors duration-200"
    >
      <div className="max-w-[1260px] mx-auto px-6 sm:px-10 lg:px-14 py-6 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand mark & wordmark */}
        <motion.a
          href="#top"
          onClick={(e) => handleLinkClick(e, 'top')}
          whileHover="hover"
          className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F85633] rounded-lg"
        >
          <MaviqueLogoMark size="md" />
          <span className="font-display font-extrabold text-[25px] tracking-[-0.03em] text-[#141414] dark:text-[#F5F5F7]">
            Mavique
          </span>
        </motion.a>

        {/* Desktop Right Cluster: Nav links + Theme Toggle + Primary CTA */}
        <div className="hidden md:flex items-center gap-8 shrink-0">
          {/* Zone 2: 4 concise single-line text nav links */}
          <nav aria-label="Primary navigation" className="flex items-center gap-8">
            {navLinks.map((link) => {
              const isAboutActive = activePage === 'about' && link.id === 'about';
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`text-[17px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#F85633] after:transition-all after:duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F85633] rounded ${
                    isAboutActive
                      ? 'text-[#F85633] after:w-full'
                      : 'text-[#181818] dark:text-[#E4E4EA] hover:text-[#F85633] dark:hover:text-[#F85633] after:w-0 hover:after:w-full'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme toggle + Primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-pressed={isDark}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-[10px] border border-black/10 dark:border-white/15 bg-white dark:bg-[#17181E] text-[#141414] dark:text-[#FFD43B] hover:border-[#F85633] dark:hover:border-[#F85633] hover:bg-black/[0.03] dark:hover:bg-white/[0.06] transition-all duration-150 inline-flex items-center justify-center cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F85633]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.span
                    key="sun"
                    initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex"
                  >
                    <Sun className="w-[18px] h-[18px]" strokeWidth={2.2} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ opacity: 0, rotate: 45, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -45, scale: 0.7 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex"
                  >
                    <Moon className="w-[18px] h-[18px]" strokeWidth={2.2} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => onOpenContact()}
              className="bg-[#181818] dark:bg-[#F5F5F7] text-white dark:text-[#141414] font-semibold text-[16px] px-6 py-2.5 rounded-[10px] shadow-[3px_3px_0px_#F85633] hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[1.5px_1.5px_0px_#F85633] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F85633] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0E0E11]"
            >
              Contact
            </button>
          </div>
        </div>

        {/* Mobile Actions: Theme Toggle + Menu Trigger */}
        <div className="md:hidden flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#141414] dark:text-[#FFD43B] hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
          >
            {isDark ? <Sun className="w-5 h-5" strokeWidth={2.1} /> : <Moon className="w-5 h-5" strokeWidth={2.1} />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#141414] dark:text-[#F5F5F7] hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 transition-all cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" strokeWidth={2.1} /> : <Menu className="w-5 h-5" strokeWidth={2.1} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-black/8 dark:border-white/10 bg-white dark:bg-[#131418] px-6 py-5"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className="text-[18px] font-medium text-[#181818] dark:text-[#E4E4EA] hover:text-[#F85633] py-2"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenContact();
                }}
                className="mt-2 w-full bg-[#181818] dark:bg-[#F5F5F7] text-white dark:text-[#141414] font-semibold text-[17px] px-6 py-3 rounded-[10px] shadow-[3px_3px_0px_#F85633] cursor-pointer"
              >
                Contact
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
