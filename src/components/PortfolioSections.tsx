import { ArrowRight, ArrowUpRight, Check, Copy, Image as ImageIcon, PenLine, Star, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FormEvent, useEffect, useState } from 'react';
import {
  CASE_STUDIES,
  CaseStudy,
  SERVICES,
} from '../data/studioData';
import { REVIEW_FIELD_LIMITS, useFirestoreReviews } from '../hooks/useFirestoreReviews';
import { BoyPortraitIllustration } from './BoyPortraitIllustration';

interface PortfolioSectionsProps {
  onOpenAboutPage: () => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const REVIEW_CARD_COLORS = [
  'bg-[#C2F4D6]', // Mint green (Naitik. pill)
  'bg-[#B7E3FF]', // Sky blue (websites pill)
  'bg-[#FFD43B]', // Warm yellow (reviews / Brave Moves pill)
  'bg-[#DDD6FE]', // Soft lavender (My story quote card)
  'bg-[#FFE2DA]', // Soft peach coral (Brand & Logo pills)
];

function getInitials(name: string): string {
  const parts = name
    .replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.)\s+/i, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return 'CL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function PortfolioSections({ onOpenAboutPage }: PortfolioSectionsProps) {
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { reviews, liveArrivalCount, submitReview } = useFirestoreReviews();

  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewQuote, setReviewQuote] = useState('');
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [marqueeRevision, setMarqueeRevision] = useState(0);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
        setIsReviewModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleReviewSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (isSubmittingReview) return;

    const trimmedName = reviewName.trim();
    const trimmedQuote = reviewQuote.trim();
    if (trimmedName.length < REVIEW_FIELD_LIMITS.nameMin) {
      setReviewError('Please enter your name.');
      return;
    }
    if (trimmedQuote.length < REVIEW_FIELD_LIMITS.quoteMin) {
      setReviewError('Please write at least 3 characters for your review.');
      return;
    }

    setReviewError(null);
    setIsSubmittingReview(true);
    try {
      await submitReview({
        name: trimmedName,
        rating: reviewRating,
        quote: trimmedQuote,
      });
      setMarqueeRevision((prev) => prev + 1);
      setReviewSubmitted(true);
      setTimeout(() => {
        setIsReviewModalOpen(false);
        setReviewSubmitted(false);
        setReviewError(null);
        setReviewName('');
        setReviewRating(5);
        setReviewQuote('');
      }, 1150);
    } catch (err) {
      setReviewError(
        err instanceof Error && !err.message.startsWith('{')
          ? err.message
          : 'Could not save your review right now. Please try again.'
      );
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('Mewadanaitik200@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      onOpenAboutPage();
    }
  };

  return (
    <>
      {/* Selected Work */}
      <section id="work" className="w-full border-t border-black/8 dark:border-white/10 bg-white dark:bg-[#0E0E11] py-14 sm:py-20 md:py-24 transition-colors duration-200">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: EASE_OUT }}
                className="font-display font-extrabold text-[38px] sm:text-[48px] tracking-[-0.03em] text-[#141414] dark:text-[#F5F5F7]"
              >
                Selected work
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
                className="mt-3 text-[19px] text-[#4A5058] dark:text-[#A8B0BA] max-w-[520px]"
              >
                Live websites and digital flagships built alongside independent founders.
              </motion.p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-10 gap-x-6 sm:gap-x-8 md:gap-y-12">
            {CASE_STUDIES.map((project, index) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.52,
                    delay: index * 0.08,
                    ease: EASE_OUT,
                  }}
                  whileHover={{ y: -4, transition: { duration: 0.18, ease: EASE_OUT } }}
                  className="group min-w-0"
                >
                  <div className="w-full text-left">
                    <button
                      type="button"
                      data-cursor="view"
                      onClick={() => setSelectedProject(project)}
                      className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F85633] rounded-[14px] sm:rounded-[18px]"
                    >
                      <div
                        className={`aspect-[4/3] w-full overflow-hidden rounded-[14px] sm:rounded-[18px] border border-black/8 dark:border-white/12 relative ${
                          project.laptopMockup
                            ? 'bg-gradient-to-b from-[#1D1F24] via-[#131418] to-[#0A0B0D] flex items-center justify-center p-3 sm:p-5'
                            : project.imageContain
                            ? 'bg-[#050505] p-3 sm:p-4'
                            : 'bg-[#F6F6F4] dark:bg-[#17181D]'
                        }`}
                      >
                        {!brokenImages[project.id] ? (
                          project.laptopMockup ? (
                            <motion.div
                              initial={{ opacity: 0, scale: 1.04 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true, amount: 0.2 }}
                              transition={{ duration: 0.68, delay: index * 0.08 + 0.05, ease: EASE_OUT }}
                              className="w-[90%] sm:w-[92%] max-w-full max-h-full flex flex-col items-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                            >
                              <div className="w-full aspect-[16/10] rounded-t-[8px] sm:rounded-t-[10px] border-[2px] sm:border-[3px] border-[#2E3138] bg-[#050505] overflow-hidden shadow-[0_14px_30px_rgba(0,0,0,0.65)] flex flex-col">
                                <div className="h-2 sm:h-2.5 bg-[#0C0D10] flex items-center justify-center shrink-0">
                                  <span className="w-1 h-1 rounded-full bg-[#2B2E36]" />
                                </div>
                                <img
                                  src={project.image}
                                  alt={project.imageAlt}
                                  referrerPolicy="no-referrer"
                                  onError={() =>
                                    setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                                  }
                                  className="w-full flex-1 min-h-0 block object-cover object-top bg-[#050505]"
                                />
                              </div>
                              <div className="w-[106%] h-[7px] sm:h-[10px] rounded-b-[8px] sm:rounded-b-[10px] bg-gradient-to-b from-[#494D57] via-[#2C2F36] to-[#1A1C20] shadow-[0_10px_22px_rgba(0,0,0,0.7)] flex justify-center shrink-0">
                                <span className="w-10 sm:w-12 h-[2.5px] sm:h-[3px] rounded-b bg-[#181A1E]" />
                              </div>
                            </motion.div>
                          ) : (
                            <motion.div
                              initial={{ opacity: 0, scale: 1.04 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true, amount: 0.2 }}
                              transition={{ duration: 0.7, delay: index * 0.08 + 0.05, ease: EASE_OUT }}
                              className="w-full h-full"
                            >
                              <img
                                src={project.image}
                                alt={project.imageAlt}
                                referrerPolicy="no-referrer"
                                onError={() =>
                                  setBrokenImages((prev) => ({ ...prev, [project.id]: true }))
                                }
                                className={`w-full h-full block transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
                                  project.imageContain ? 'object-contain' : 'object-cover object-center'
                                }`}
                              />
                            </motion.div>
                          )
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F6F6F4] dark:bg-[#17181D]">
                            <ImageIcon className="w-8 h-8 text-[#4A5058] dark:text-[#A8B0BA] mb-3" />
                            <span className="font-display font-bold text-lg text-[#141414] dark:text-[#F5F5F7]">
                              {project.title}
                            </span>
                          </div>
                        )}
                      </div>
                    </button>

                    <div className="mt-3.5 sm:mt-4 flex items-start justify-between gap-3 sm:gap-4">
                      <div className="min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F85633] rounded"
                        >
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[13.5px] sm:text-[14.5px] text-[#5B626B] dark:text-[#9CA3AF]">
                            <span>{project.clientType}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.scope}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{project.year}</span>
                          </div>
                          <h3 className="mt-1 font-display font-bold text-[22px] sm:text-[25px] tracking-[-0.02em] text-[#141414] dark:text-[#F5F5F7] group-hover:text-[#F85633] transition-colors">
                            {project.title}
                          </h3>
                          <p className="mt-1.5 text-[16px] sm:text-[17px] leading-[1.55] text-[#4A5058] dark:text-[#A8B0BA]">
                            {project.summary}
                          </p>
                        </button>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2.5 inline-flex items-center gap-1.5 text-[15px] sm:text-[15.5px] font-semibold text-[#141414] dark:text-[#F5F5F7] hover:text-[#F85633] dark:hover:text-[#F85633] transition-colors"
                          >
                            <span className="border-b-2 border-[#F85633] pb-0.5">
                              Visit live website
                            </span>
                            <ArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                      </div>

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} website`}
                          className="mt-1.5 sm:mt-2 inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/10 dark:border-white/15 text-[#141414] dark:text-[#F5F5F7] hover:bg-[#181818] dark:hover:bg-[#F5F5F7] hover:text-white dark:hover:text-[#141414] hover:border-[#181818] dark:hover:border-[#F5F5F7] hover:translate-x-0.5 hover:-translate-y-0.5 transition-all duration-150 shrink-0"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          aria-label={`View ${project.title} details`}
                          className="mt-1.5 sm:mt-2 inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/10 dark:border-white/15 text-[#141414] dark:text-[#F5F5F7] group-hover:bg-[#181818] dark:group-hover:bg-[#F5F5F7] group-hover:text-white dark:group-hover:text-[#141414] group-hover:border-[#181818] dark:group-hover:border-[#F5F5F7] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150 cursor-pointer shrink-0"
                        >
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </motion.article>
              ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="w-full border-t border-black/8 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#131418] py-14 sm:py-20 md:py-24 transition-colors duration-200">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="max-w-[660px] mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="font-display font-extrabold text-[38px] sm:text-[48px] tracking-[-0.03em] text-[#141414] dark:text-[#F5F5F7]"
            >
              How we can work together
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
              className="mt-3 text-[19px] text-[#4A5058] dark:text-[#A8B0BA]"
            >
              Clear, fixed-scope packages with weekly check-ins, transparent pricing, and zero agency fluff.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {SERVICES.map((service, index) => {
              const accentSwatch =
                service.accent === 'orange'
                  ? 'bg-[#F85633] text-white'
                  : service.accent === 'blue'
                  ? 'bg-[#B7E3FF] text-[#141414]'
                  : 'bg-[#FFD43B] text-[#141414]';

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.38, delay: index * 0.07, ease: EASE_OUT }}
                  whileHover={{ y: -4, transition: { duration: 0.18, ease: EASE_OUT } }}
                  className="group bg-white dark:bg-[#1A1C22] rounded-[18px] border border-black/8 dark:border-white/10 p-7 flex flex-col justify-between transition-colors duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`inline-flex items-center justify-center w-10 h-10 rounded-[10px] font-display font-extrabold text-[17px] tabular-nums transition-transform duration-150 group-hover:-rotate-6 ${accentSwatch}`}
                      >
                        {service.number}
                      </span>
                      <span className="text-[14.5px] font-medium text-[#5B626B] dark:text-[#9CA3AF] tabular-nums">
                        {service.timeline} · {service.startingPrice}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display font-bold text-[25px] tracking-[-0.02em] text-[#141414] dark:text-[#F5F5F7]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[17px] leading-[1.58] text-[#4A5058] dark:text-[#A8B0BA]">
                      {service.description}
                    </p>

                    <ul className="mt-6 pt-5 border-t border-black/8 dark:border-white/10 space-y-2.5">
                      {service.includes.map((item) => (
                        <li
                          key={item}
                          className="text-[16px] text-[#181818] dark:text-[#E4E4EA] flex items-center gap-2.5"
                        >
                          <Check className="w-4 h-4 text-[#F85633] shrink-0" strokeWidth={2.5} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenAboutPage}
                    className="mt-7 w-full bg-[#181818] dark:bg-[#F5F5F7] text-white dark:text-[#141414] font-semibold text-[16px] px-5 py-3 rounded-[10px] shadow-[3px_3px_0px_#F85633] hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[1.5px_1.5px_0px_#F85633] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all duration-150 cursor-pointer inline-flex items-center justify-center gap-2"
                  >
                    <span>Enquire about {service.title.toLowerCase()}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Naitik */}
      <section id="about" className="w-full border-t border-black/8 dark:border-white/10 bg-white dark:bg-[#0E0E11] py-14 sm:py-20 md:py-24 transition-colors duration-200">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="lg:col-span-5"
            >
              <div className="aspect-square w-full max-w-[320px] sm:max-w-[440px] mx-auto lg:mx-0 rounded-[20px] overflow-hidden border border-black/8 dark:border-white/12 bg-[#B7E3FF] shadow-[6px_6px_0px_#FFD43B] sm:shadow-[8px_8px_0px_#FFD43B]">
                <motion.div
                  initial={{ opacity: 0, scale: 1.07 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.72, delay: 0.08, ease: EASE_OUT }}
                  className="w-full h-full"
                >
                  <BoyPortraitIllustration />
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.52, delay: 0.08, ease: EASE_OUT }}
              className="lg:col-span-7"
            >
              <motion.h2
                initial={{ opacity: 0, y: 22, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: EASE_OUT }}
                className="font-display font-extrabold text-[35px] sm:text-[48px] leading-[1.14] tracking-[-0.03em] text-[#141414] dark:text-[#F5F5F7]"
              >
                Nice to meet you. I&apos;m
                <br />
                <motion.span
                  whileHover={{ scale: 1.04, rotate: 0.5, transition: { duration: 0.15 } }}
                  className="mt-1 inline-flex items-center justify-center bg-[#C2F4D6] text-[#141414] px-[0.42em] pt-[0.02em] pb-[0.1em] rounded-full -rotate-[1.5deg] -ml-[0.12em] leading-[1.05] cursor-default"
                >
                  Naitik.
                </motion.span>
              </motion.h2>
              <p className="mt-5 text-[18px] sm:text-[19.5px] leading-[1.65] text-[#4A5058] dark:text-[#A8B0BA]">
                I&apos;ve been designing websites and visual identities for a year, working directly with founders and local brands who care about the details.
              </p>
              <p className="mt-4 text-[18px] sm:text-[19.5px] leading-[1.65] text-[#4A5058] dark:text-[#A8B0BA]">
                At Mavique, I partner with ambitious founders worldwide—handling both brand design and development so you speak directly with me from our first chat to launch day. No account managers, no handoffs.
              </p>

              <div className="mt-8 py-6 sm:py-7 border-y border-black/8 dark:border-white/10 grid grid-cols-3 gap-3 sm:gap-6">
                <div>
                  <p className="font-display font-extrabold text-[26px] sm:text-[32px] tracking-[-0.02em] text-[#141414] dark:text-[#F5F5F7] tabular-nums">
                    1 year
                  </p>
                  <p className="mt-1 text-[14px] sm:text-[16px] text-[#4A5058] dark:text-[#A8B0BA]">
                    designing
                  </p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-[26px] sm:text-[32px] tracking-[-0.02em] text-[#141414] dark:text-[#F5F5F7] tabular-nums">
                    3+
                  </p>
                  <p className="mt-1 text-[14px] sm:text-[16px] text-[#4A5058] dark:text-[#A8B0BA]">
                    projects shipped
                  </p>
                </div>
                <div>
                  <p className="font-display font-extrabold text-[26px] sm:text-[32px] tracking-[-0.02em] text-[#141414] dark:text-[#F5F5F7] tabular-nums">
                    2 wks
                  </p>
                  <p className="mt-1 text-[14px] sm:text-[16px] text-[#4A5058] dark:text-[#A8B0BA]">
                    typical start
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenAboutPage}
                className="group mt-7 inline-flex items-center gap-2 text-[17px] font-semibold text-[#141414] dark:text-[#F5F5F7] hover:text-[#F85633] dark:hover:text-[#F85633] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F85633] rounded"
              >
                <span className="border-b-2 border-[#F85633] pb-0.5 group-hover:border-[#141414] dark:group-hover:border-[#F5F5F7] transition-colors">
                  More about me
                </span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                  strokeWidth={2.2}
                />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Client Reviews (Right-to-Left Marquee + Write a Review) */}
      <section id="reviews" className="w-full border-t border-black/8 dark:border-white/10 bg-[#FAFAF9] dark:bg-[#131418] py-14 sm:py-20 md:py-24 overflow-hidden transition-colors duration-200">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-10 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 sm:gap-6 mb-9 sm:mb-12">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: EASE_OUT }}
                className="font-display font-extrabold text-[35px] sm:text-[48px] leading-[1.15] tracking-[-0.03em] text-[#141414] dark:text-[#F5F5F7]"
              >
                Client{' '}
                <motion.span
                  whileHover={{ scale: 1.04, rotate: 0.5, transition: { duration: 0.15 } }}
                  className="inline-flex items-center justify-center bg-[#FFD43B] text-[#141414] px-[0.38em] pt-[0.02em] pb-[0.1em] rounded-full -rotate-[1.5deg] align-baseline leading-[1.02] cursor-default"
                >
                  reviews
                </motion.span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
                className="mt-3 text-[18px] sm:text-[19.5px] text-[#4A5058] dark:text-[#A8B0BA]"
              >
                What founders and teams say after launching together.
              </motion.p>
            </div>

            <motion.button
              type="button"
              onClick={() => setIsReviewModalOpen(true)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.12, ease: EASE_OUT }}
              className="bg-[#181818] dark:bg-[#F5F5F7] text-white dark:text-[#141414] font-semibold text-[16px] px-5 py-3 rounded-[12px] shadow-[3.5px_3.5px_0px_#F85633] inline-flex items-center gap-2.5 hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[2px_2px_0px_#F85633] active:translate-x-[3.5px] active:translate-y-[3.5px] active:shadow-none transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <PenLine className="w-4 h-4" />
              <span>Write a review</span>
            </motion.button>
          </div>
        </div>

        {/* Client Review Cards: Single-pass Grid for <= 3 reviews, Continuous Marquee for 4+ reviews */}
        {reviews.length <= 3 ? (
          <div className="max-w-[1260px] mx-auto px-5 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 py-2">
              {reviews.map((review, index) => {
                const cardColor = REVIEW_CARD_COLORS[index % REVIEW_CARD_COLORS.length];

                return (
                  <article
                    key={review.id}
                    className={`${cardColor} rounded-[24px] sm:rounded-[26px] p-6 sm:p-8 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1`}
                  >
                    <div>
                      <div className="flex items-center gap-1 mb-3.5 sm:mb-4" aria-label={`${review.rating} out of 5 stars`}>
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className={`w-4 h-4 ${
                              starIdx < review.rating
                                ? 'fill-[#141414] text-[#141414]'
                                : 'text-[#141414]/20'
                            }`}
                          />
                        ))}
                      </div>

                      <blockquote className="text-[17.5px] sm:text-[19px] leading-[1.52] font-medium text-[#141414]">
                        &ldquo;{review.quote}&rdquo;
                      </blockquote>
                    </div>

                    <div className="mt-6 sm:mt-7 flex items-center gap-3.5 sm:gap-4">
                      <div
                        aria-hidden="true"
                        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-[#141414] font-display font-bold text-[15px] sm:text-[16px] tracking-[-0.01em] flex items-center justify-center shrink-0"
                      >
                        {getInitials(review.name)}
                      </div>
                      <div>
                        <p className="font-display font-bold text-[16.5px] sm:text-[17.5px] text-[#141414]">
                          {review.name}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="marquee-wrapper relative w-full overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#FAFAF9] dark:from-[#131418] to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#FAFAF9] dark:from-[#131418] to-transparent z-10"
            />

            <div
              key={`${marqueeRevision}-${liveArrivalCount}`}
              className="animate-marquee-rtl flex w-max gap-4 sm:gap-6 px-5 sm:px-6 py-2"
            >
              {[...reviews, ...reviews].map((review, index) => {
                const cardColor =
                  REVIEW_CARD_COLORS[(index % reviews.length) % REVIEW_CARD_COLORS.length];

                return (
                  <article
                    key={`${review.id}-${index}`}
                    className={`w-[280px] sm:w-[390px] shrink-0 ${cardColor} rounded-[24px] sm:rounded-[26px] p-6 sm:p-9 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1`}
                  >
                    <div>
                      <div className="flex items-center gap-1 mb-3.5 sm:mb-4" aria-label={`${review.rating} out of 5 stars`}>
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className={`w-4 h-4 ${
                              starIdx < review.rating
                                ? 'fill-[#141414] text-[#141414]'
                                : 'text-[#141414]/20'
                            }`}
                          />
                        ))}
                      </div>

                      <blockquote className="text-[17.5px] sm:text-[20px] leading-[1.5] sm:leading-[1.52] font-medium text-[#141414]">
                        &ldquo;{review.quote}&rdquo;
                      </blockquote>
                    </div>

                    <div className="mt-6 sm:mt-7 flex items-center gap-3.5 sm:gap-4">
                      <div
                        aria-hidden="true"
                        className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-[#141414] font-display font-bold text-[15px] sm:text-[16px] tracking-[-0.01em] flex items-center justify-center shrink-0"
                      >
                        {getInitials(review.name)}
                      </div>
                      <div>
                        <p className="font-display font-bold text-[16.5px] sm:text-[17.5px] text-[#141414]">
                          {review.name}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Closing CTA */}
      <section className="w-full border-t border-black/8 dark:border-white/10 bg-white dark:bg-[#0E0E11] py-14 sm:py-20 transition-colors duration-200">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-10 lg:px-14">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, ease: EASE_OUT }}
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-7 sm:gap-8"
          >
            <div className="max-w-[660px]">
              <motion.h2
                initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: EASE_OUT }}
                className="font-display font-extrabold text-[37px] sm:text-[54px] leading-[1.12] tracking-[-0.03em] text-[#141414] dark:text-[#F5F5F7] [text-wrap:balance]"
              >
                Big Dreams Start with{' '}
                <motion.span
                  whileHover={{ rotate: 1.5, scale: 1.04 }}
                  transition={{ duration: 0.15 }}
                  className="inline-block bg-[#FFD43B] text-[#141414] px-3.5 py-0.5 rounded-full -rotate-[1.5deg] cursor-default"
                >
                  Brave Moves
                </motion.span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
                className="mt-4 text-[18px] sm:text-[19.5px] text-[#4A5058] dark:text-[#A8B0BA]"
              >
                Send a quick project inquiry or drop me a note directly.
              </motion.p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={onOpenAboutPage}
                className="justify-center bg-[#181818] dark:bg-[#F5F5F7] text-white dark:text-[#141414] font-semibold text-[17px] px-7 py-3.5 rounded-[12px] shadow-[4px_4px_0px_#F85633] inline-flex items-center gap-3 hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[2.5px_2.5px_0px_#F85633] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Inquire</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="justify-center px-5 py-3.5 rounded-[12px] border border-black/15 dark:border-white/20 text-[16px] font-semibold text-[#141414] dark:text-[#F5F5F7] hover:border-[#141414] dark:hover:border-white/60 transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-[#F85633]" />
                    <span>Copied Mewadanaitik200@gmail.com</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#4A5058] dark:text-[#A8B0BA]" />
                    <span>Mewadanaitik200@gmail.com</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 dark:bg-black/75 p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="bg-white dark:bg-[#17181E] rounded-[20px] max-w-[740px] w-full max-h-[90vh] overflow-y-auto border border-black/10 dark:border-white/12 p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[14.5px] text-[#5B626B] dark:text-[#9CA3AF]">
                    <span>{selectedProject.clientType}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedProject.scope}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedProject.year}</span>
                  </div>
                  <h3
                    id="case-study-title"
                    className="mt-1 font-display font-extrabold text-[32px] tracking-[-0.025em] text-[#141414] dark:text-[#F5F5F7]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="w-10 h-10 rounded-full border border-black/10 dark:border-white/15 inline-flex items-center justify-center text-[#141414] dark:text-[#F5F5F7] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div
                className={`mt-5 aspect-[4/3] w-full rounded-[14px] overflow-hidden border border-black/8 dark:border-white/12 ${
                  selectedProject.laptopMockup
                    ? 'bg-gradient-to-b from-[#1D1F24] via-[#131418] to-[#0A0B0D] flex items-center justify-center p-3 sm:p-6'
                    : selectedProject.imageContain
                    ? 'bg-[#050505] p-3 sm:p-4'
                    : 'bg-[#F6F6F4] dark:bg-[#17181D]'
                }`}
              >
                {selectedProject.laptopMockup ? (
                  <div className="w-[90%] sm:w-[92%] max-w-full max-h-full flex flex-col items-center">
                    <div className="w-full aspect-[16/10] rounded-t-[8px] sm:rounded-t-[10px] border-[2px] sm:border-[3px] border-[#2E3138] bg-[#050505] overflow-hidden shadow-[0_16px_36px_rgba(0,0,0,0.65)] flex flex-col">
                      <div className="h-2 sm:h-2.5 bg-[#0C0D10] flex items-center justify-center shrink-0">
                        <span className="w-1 h-1 rounded-full bg-[#2B2E36]" />
                      </div>
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full flex-1 min-h-0 block object-cover object-top bg-[#050505]"
                      />
                    </div>
                    <div className="w-[106%] h-[8px] sm:h-[11px] rounded-b-[8px] sm:rounded-b-[10px] bg-gradient-to-b from-[#494D57] via-[#2C2F36] to-[#1A1C20] shadow-[0_10px_22px_rgba(0,0,0,0.7)] flex justify-center shrink-0">
                      <span className="w-10 sm:w-14 h-[2.5px] sm:h-[3px] rounded-b bg-[#181A1E]" />
                    </div>
                  </div>
                ) : (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full block ${
                      selectedProject.imageContain ? 'object-contain' : 'object-cover object-center'
                    }`}
                  />
                )}
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-display font-bold text-[17px] text-[#141414] dark:text-[#F5F5F7]">
                    The brief
                  </h4>
                  <p className="mt-1.5 text-[17px] leading-[1.6] text-[#4A5058] dark:text-[#A8B0BA]">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="font-display font-bold text-[17px] text-[#141414] dark:text-[#F5F5F7]">
                    The result
                  </h4>
                  <p className="mt-1.5 text-[17px] leading-[1.6] text-[#4A5058] dark:text-[#A8B0BA]">
                    {selectedProject.outcome}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-black/8 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-[14.5px] text-[#5B626B] dark:text-[#9CA3AF]">
                  Deliverables: {selectedProject.deliverables.join(' · ')}
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 rounded-[10px] border border-black/15 dark:border-white/20 text-[16px] font-semibold text-[#141414] dark:text-[#F5F5F7] hover:border-[#141414] dark:hover:border-white/60 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <span>Visit live site</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(null);
                      onOpenAboutPage();
                    }}
                    className="bg-[#181818] dark:bg-[#F5F5F7] text-white dark:text-[#141414] font-semibold text-[16px] px-5 py-2.5 rounded-[10px] shadow-[3px_3px_0px_#F85633] inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <span>Start something similar</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Write a Review Modal */}
      <AnimatePresence>
        {isReviewModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="write-review-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 dark:bg-black/75 p-4 sm:p-6"
            onClick={() => setIsReviewModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="bg-white dark:bg-[#17181E] rounded-[20px] max-w-[520px] w-full max-h-[90vh] overflow-y-auto border border-black/10 dark:border-white/12 p-6 sm:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block bg-[#FFD43B] text-[#141414] font-semibold text-[13.5px] px-3 py-1 rounded-full">
                    Client Feedback
                  </span>
                  <h3
                    id="write-review-title"
                    className="mt-2 font-display font-extrabold text-[30px] tracking-[-0.025em] text-[#141414] dark:text-[#F5F5F7]"
                  >
                    Write a review
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsReviewModalOpen(false)}
                  aria-label="Close review form"
                  className="w-10 h-10 rounded-full border border-black/10 dark:border-white/15 inline-flex items-center justify-center text-[#141414] dark:text-[#F5F5F7] hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {reviewSubmitted ? (
                <div className="mt-6 py-8 text-center">
                  <div className="mx-auto w-12 h-12 rounded-full bg-[#C2F4D6] flex items-center justify-center text-[#141414]">
                    <Check className="w-6 h-6" strokeWidth={2.5} />
                  </div>
                  <p className="mt-4 font-display font-bold text-[23px] text-[#141414] dark:text-[#F5F5F7]">
                    Thank you for your review!
                  </p>
                  <p className="mt-1.5 text-[17px] text-[#4A5058] dark:text-[#A8B0BA]">
                    Saved live! Your feedback is now visible to everyone.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="review-name" className="block text-[14.5px] font-semibold text-[#141414] dark:text-[#F5F5F7] mb-1.5">
                      Your name *
                    </label>
                    <input
                      id="review-name"
                      type="text"
                      required
                      minLength={REVIEW_FIELD_LIMITS.nameMin}
                      maxLength={REVIEW_FIELD_LIMITS.nameMax}
                      value={reviewName}
                      onChange={(e) => setReviewName(e.target.value)}
                      placeholder="e.g. Aarav Patel"
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-black/15 dark:border-white/15 bg-white dark:bg-[#101116] text-[16px] text-[#141414] dark:text-[#F5F5F7] placeholder:text-[#6B7280] focus:outline-none focus:border-[#141414] dark:focus:border-[#F85633]"
                    />
                  </div>

                  <div>
                    <span className="block text-[14.5px] font-semibold text-[#141414] dark:text-[#F5F5F7] mb-2">
                      Rating
                    </span>
                    <div className="inline-flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((value) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setReviewRating(value)}
                          aria-label={`Rate ${value} star${value > 1 ? 's' : ''}`}
                          className="p-1 cursor-pointer transition-transform hover:scale-110"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              value <= reviewRating
                                ? 'fill-[#F85633] text-[#F85633]'
                                : 'text-black/20 dark:text-white/25'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="review-quote" className="block text-[14.5px] font-semibold text-[#141414] dark:text-[#F5F5F7] mb-1.5">
                      Your review *
                    </label>
                    <textarea
                      id="review-quote"
                      required
                      rows={4}
                      minLength={REVIEW_FIELD_LIMITS.quoteMin}
                      maxLength={REVIEW_FIELD_LIMITS.quoteMax}
                      value={reviewQuote}
                      onChange={(e) => setReviewQuote(e.target.value)}
                      placeholder="Share what it was like working with Naitik..."
                      className="w-full px-3.5 py-2.5 rounded-[10px] border border-black/15 dark:border-white/15 bg-white dark:bg-[#101116] text-[16px] text-[#141414] dark:text-[#F5F5F7] placeholder:text-[#6B7280] focus:outline-none focus:border-[#141414] dark:focus:border-[#F85633] resize-none"
                    />
                  </div>

                  {reviewError && (
                    <p role="alert" className="text-[14.5px] font-medium text-[#D92D20] dark:text-[#F97066]">
                      {reviewError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmittingReview}
                    className="w-full bg-[#181818] dark:bg-[#F5F5F7] text-white dark:text-[#141414] font-semibold text-[17px] px-6 py-3 rounded-[12px] shadow-[3.5px_3.5px_0px_#F85633] hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[2px_2px_0px_#F85633] active:translate-x-[3.5px] active:translate-y-[3.5px] active:shadow-none transition-all duration-150 cursor-pointer disabled:opacity-60"
                  >
                    {isSubmittingReview ? 'Submitting...' : 'Submit review'}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
