import { ArrowLeft, ArrowRight, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { BoyPortraitIllustration } from './BoyPortraitIllustration';

interface AboutPageProps {
  onBackHome: () => void;
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const SKILL_GROUPS = [
  {
    label: 'Brand & Logo',
    pillClass: 'bg-[#FFE2DA] hover:bg-[#FFD2C6] text-[#141414]',
    items: ['AI Logo Design', 'Visual Identity', 'Brand Guides', 'Packaging Mockups'],
  },
  {
    label: 'Web',
    pillClass: 'bg-[#B7E3FF] hover:bg-[#9FD8FC] text-[#141414]',
    items: ['AI Website Design', 'Responsive UI', 'Landing Pages', 'Live Deployment'],
  },
  {
    label: 'AI Workflow',
    pillClass: 'bg-[#E6DEFF] hover:bg-[#D8CCFF] text-[#141414]',
    items: ['Prompt Craft', 'Multi-Platform Builds', 'Rapid Prototyping', 'Free Tool Stack'],
  },
];

const AI_TOOLS = [
  {
    name: 'Google AI Studio',
    description:
      'Building complete AI-generated websites, interactive layouts, and live web apps from scratch.',
  },
  {
    name: 'Gemini AI',
    description:
      'Crafting logo concepts, brand naming, visual directions, and crisp website copy.',
  },
  {
    name: 'ChatGPT',
    description:
      'Structuring page sections, refining UX writing, and brainstorming logo ideas.',
  },
  {
    name: 'Arena.ai',
    description:
      'Comparing AI models side-by-side to pick the cleanest code and strongest design output.',
  },
  {
    name: 'Free Web Hosting',
    description:
      'Launching finished client websites fast on Netlify and modern free platforms.',
  },
  {
    name: 'Canva & Figma',
    description:
      'Polishing AI-generated logos, vector marks, and export-ready brand files.',
  },
];

const WORK_HISTORY = [
  {
    period: '2026 – Present',
    isCurrentHighlight: true,
    role: 'Technical Support Engineer',
    organization: 'Current Role · Full-time',
    description:
      'Diagnosing technical issues, guiding users toward fast resolutions, and keeping systems running reliably.',
  },
  {
    period: 'Present',
    isCurrentHighlight: false,
    role: 'Website Design',
    organization: 'Freelancing · Mavique Studio',
    description:
      'Designing modern, AI-assisted websites and custom brand visuals for small businesses and founders.',
  },
];

export function AboutPage({ onBackHome }: AboutPageProps) {
  return (
    <>
      <section className="w-full bg-white dark:bg-[#0E0E11] transition-colors duration-200">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-10 lg:px-14 pt-6 pb-16 sm:pb-20 md:pt-10 md:pb-24">
          {/* Back link */}
          <motion.button
            type="button"
            onClick={onBackHome}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="inline-flex items-center gap-2 text-[16px] font-semibold text-[#4A5058] dark:text-[#A8B0BA] hover:text-[#141414] dark:hover:text-[#F5F5F7] transition-colors cursor-pointer mb-10 md:mb-14"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to home</span>
          </motion.button>

          {/* Main Split Hero matching reference */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: EASE_OUT }}
              className="lg:col-span-6 max-w-[630px]"
            >
              <h1 className="font-display font-extrabold text-[#141414] dark:text-[#F5F5F7] text-[42px] sm:text-[66px] md:text-[76px] leading-[1.12] tracking-[-0.03em]">
                Hi, I&apos;m Naitik. I
                <br />
                help small
                <br />
                <span>teams </span>
                <motion.span
                  initial={{ scale: 0.88, rotate: 1 }}
                  animate={{ scale: 1, rotate: -1.5 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.14 }}
                  whileHover={{ scale: 1.04, rotate: 0.5, transition: { duration: 0.15 } }}
                  className="inline-flex items-center justify-center bg-[#C2F4D6] text-[#141414] px-[0.38em] pt-[0.02em] pb-[0.1em] rounded-full align-baseline leading-[1.02] cursor-default"
                >
                  shine.
                </motion.span>
              </h1>

              <p className="mt-6 sm:mt-7 text-[18px] sm:text-[21px] leading-[1.58] text-[#4A5058] dark:text-[#A8B0BA] max-w-[530px]">
                I&apos;m the brand and web designer behind Mavique. Over the past
                year, I&apos;ve helped ambitious gyms, tattoo studios, cafés, and
                start-ups look as sharp online as the craft they put into their work.
              </p>

              <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-4 sm:gap-6">
                <motion.a
                  href="mailto:Mewadanaitik200@gmail.com?subject=Project%20Inquiry%20%E2%80%94%20Mavique%20Studio"
                  whileHover="hover"
                  className="w-full sm:w-auto justify-center bg-[#181818] dark:bg-[#F5F5F7] text-white dark:text-[#141414] font-semibold text-[16px] sm:text-[17px] px-6 sm:px-7 py-3.5 rounded-[12px] shadow-[4px_4px_0px_#F85633] inline-flex items-center gap-3 hover:translate-x-[1.5px] hover:translate-y-[1.5px] hover:shadow-[2.5px_2.5px_0px_#F85633] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Say hello · Mewadanaitik200@gmail.com</span>
                  <motion.span
                    variants={{ hover: { x: 3 } }}
                    transition={{ duration: 0.15 }}
                    className="inline-flex"
                  >
                    <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
                  </motion.span>
                </motion.a>

                <span className="inline-flex items-center gap-2 text-[16px] font-medium text-[#4A5058] dark:text-[#A8B0BA]">
                  <Mail className="w-4 h-4 text-[#F85633]" />
                  <span>Available for freelance projects</span>
                </span>
              </div>
            </motion.div>

            {/* Right Column: Tilted sky-blue portrait card + yellow halo + Mavique badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT }}
              className="lg:col-span-6 flex justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[340px] sm:max-w-[430px] pt-2 pb-6 pl-6 sm:pl-4">
                <motion.div
                  whileHover={{ rotate: 1, scale: 1.01 }}
                  transition={{ duration: 0.2, ease: EASE_OUT }}
                  className="w-full aspect-[4/4.6] rounded-[28px] bg-[#B7E3FF] rotate-[1.8deg] overflow-hidden relative flex items-end justify-center shadow-[0_18px_42px_rgba(0,0,0,0.06)]"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 1.07 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.72, delay: 0.14, ease: EASE_OUT }}
                    className="w-full h-full flex items-end justify-center"
                  >
                    <BoyPortraitIllustration />
                  </motion.div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.7, rotate: 12 }}
                  animate={{ opacity: 1, scale: 1, rotate: -10 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.25 }}
                  whileHover={{ scale: 1.08, rotate: -2 }}
                  className="w-[106px] h-[106px] sm:w-[116px] sm:h-[116px] rounded-full bg-[#F85633] text-[#141414] shadow-[0_12px_26px_rgba(0,0,0,0.16)] flex items-center justify-center absolute -left-2 sm:-left-6 bottom-8 sm:bottom-10 cursor-default select-none"
                >
                  <span className="font-sans font-bold text-[16px] sm:text-[17px] leading-[1.18] text-center">
                    Mavique
                    <br />
                    Studio
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* My Story Section */}
          <div className="mt-24 pt-16 border-t border-black/8 dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <motion.h2
                initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: EASE_OUT }}
                className="font-display font-extrabold text-[37px] sm:text-[44px] tracking-[-0.03em] text-[#141414] dark:text-[#F5F5F7]"
              >
                My story
              </motion.h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
              className="lg:col-span-8 max-w-[680px] space-y-6 text-[19px] leading-[1.7] text-[#2F343A] dark:text-[#C8CDD5]"
            >
              <p>
                I got hooked on design by rebuilding messy local business websites and sketching brand marks for friends long before it became my career. Today, I combine sharp brand direction with modern AI workflows to deliver custom websites and logo designs more quickly and cleanly for small teams.
              </p>

              <p>
                In 2024, I launched Mavique so growing founders could get standout logo systems and live, responsive websites like SweatNHeal—moving from a raw idea to a polished launch using Google AI Studio, Gemini AI, ChatGPT, and Arena.ai without agency delays.
              </p>

              <motion.blockquote
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: 0.1, ease: EASE_OUT }}
                whileHover={{ rotate: 0, scale: 1.01 }}
                className="my-8 bg-[#DDD6FE] text-[#141414] rounded-[24px] px-7 sm:px-9 py-6 sm:py-7 -rotate-[1.2deg] cursor-default"
              >
                <p className="font-display font-bold text-[23px] sm:text-[26px] leading-[1.35] tracking-[-0.02em]">
                  &ldquo;A strong digital presence turns everyday businesses into brands that stand out and earn trust.&rdquo;
                </p>
              </motion.blockquote>

              <p>
                I deliberately take on just a few studio projects each month so every client gets undivided focus. When I&apos;m away from prompting and design, you&apos;ll usually find me training at the gym, testing new web tools, or brewing strong black coffee.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills and Tools Section */}
      <section className="w-full bg-[#F5F2EE] dark:bg-[#131418] border-t border-black/8 dark:border-white/10 py-20 md:py-24 transition-colors duration-200">
        <div className="max-w-[1260px] mx-auto px-6 sm:px-10 lg:px-14">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="font-display font-extrabold text-[40px] sm:text-[50px] leading-[1.15] tracking-[-0.03em] text-[#141414] dark:text-[#F5F5F7]"
            >
              Skills and{' '}
              <motion.span
                whileHover={{ scale: 1.04, rotate: 0.5, transition: { duration: 0.15 } }}
                className="inline-flex items-center justify-center bg-[#B7E3FF] text-[#141414] px-[0.38em] pt-[0.02em] pb-[0.1em] rounded-full -rotate-[1.5deg] align-baseline leading-[1.02] cursor-default"
              >
                tools
              </motion.span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT }}
              className="mt-4 text-[19px] text-[#4A5058] dark:text-[#A8B0BA] max-w-[660px]"
            >
              I build AI-assisted websites and custom logo designs across modern platforms using accessible tools—so you get agency-grade results fast.
            </motion.p>
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Colored Skill Clusters */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, delay: 0.06, ease: EASE_OUT }}
              className="lg:col-span-5 space-y-9"
            >
              {SKILL_GROUPS.map((group) => (
                <div key={group.label}>
                  <h3 className="font-display font-bold text-[19px] text-[#141414] dark:text-[#F5F5F7] mb-3.5">
                    {group.label}
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className={`px-4 py-2 rounded-full text-[15px] font-semibold transition-colors duration-150 cursor-default whitespace-nowrap shrink-0 ${group.pillClass}`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Right Column: AI & Free Tools Table */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, delay: 0.12, ease: EASE_OUT }}
              className="lg:col-span-7"
            >
              <h3 className="font-display font-bold text-[19px] text-[#141414] dark:text-[#F5F5F7] pb-3.5 border-b-2 border-[#141414] dark:border-white/75">
                Tools
              </h3>

              <div className="divide-y divide-black/10 dark:divide-white/10 border-b border-black/10 dark:border-white/10">
                {AI_TOOLS.map((tool) => (
                  <div
                    key={tool.name}
                    className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                  >
                    <span className="sm:col-span-4 font-display font-bold text-[17px] text-[#141414] dark:text-[#F5F5F7]">
                      {tool.name}
                    </span>
                    <span className="sm:col-span-8 text-[17px] leading-[1.55] text-[#4A5058] dark:text-[#A8B0BA]">
                      {tool.description}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Where I've Worked Section */}
      <section className="w-full bg-white dark:bg-[#0E0E11] border-t border-black/8 dark:border-white/10 py-20 md:py-24 transition-colors duration-200">
        <div className="max-w-[1260px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b-2 border-[#141414] dark:border-white/75">
            <motion.h2
              initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="font-display font-extrabold text-[40px] sm:text-[50px] leading-[1.15] tracking-[-0.03em] text-[#141414] dark:text-[#F5F5F7]"
            >
              Where I&apos;ve{' '}
              <motion.span
                whileHover={{ scale: 1.04, rotate: 0.5, transition: { duration: 0.15 } }}
                className="inline-flex items-center justify-center bg-[#FFD43B] text-[#141414] px-[0.38em] pt-[0.02em] pb-[0.1em] rounded-full -rotate-[1.5deg] align-baseline leading-[1.02] cursor-default"
              >
                worked
              </motion.span>
            </motion.h2>

            <motion.a
              href="mailto:Mewadanaitik200@gmail.com?subject=Full%20CV%20Request%20%E2%80%94%20Mavique%20Studio"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
              className="group/btn inline-flex items-center gap-1.5 text-[16px] font-semibold text-[#141414] dark:text-[#F5F5F7] hover:text-[#F85633] dark:hover:text-[#F85633] transition-colors self-start sm:self-auto"
            >
              <span className="border-b-2 border-[#F85633] pb-0.5">Ask for my full CV</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover/btn:translate-x-1" />
            </motion.a>
          </div>

          <div className="divide-y divide-black/10 dark:divide-white/10 border-b border-black/10 dark:border-white/10">
            {WORK_HISTORY.map((item, idx) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.36, delay: idx * 0.06, ease: EASE_OUT }}
                className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-3">
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full text-[14.5px] font-bold tracking-[-0.01em] whitespace-nowrap ${
                      item.isCurrentHighlight
                        ? 'bg-[#FFD43B] text-[#141414]'
                        : 'bg-[#F3F1ED] dark:bg-[#1E2027] text-[#141414] dark:text-[#E4E4EA]'
                    }`}
                  >
                    {item.period}
                  </span>
                </div>

                <div className="md:col-span-4">
                  <h3 className="font-display font-extrabold text-[23px] sm:text-[25px] tracking-[-0.02em] text-[#141414] dark:text-[#F5F5F7]">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-[16px] text-[#5B626B] dark:text-[#9CA3AF]">
                    {item.organization}
                  </p>
                </div>

                <p className="md:col-span-5 text-[17px] leading-[1.6] text-[#4A5058] dark:text-[#A8B0BA]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
