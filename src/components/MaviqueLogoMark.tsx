import { motion } from 'motion/react';

interface MaviqueLogoMarkProps {
  size?: 'sm' | 'md';
}

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function MaviqueLogoMark({ size = 'md' }: MaviqueLogoMarkProps) {
  const dimensions = size === 'sm' ? 'w-[34px] h-[28px]' : 'w-[44px] h-[34px]';

  return (
    <motion.span
      aria-hidden="true"
      animate={{ y: [0, -2.5, 0] }}
      transition={{
        duration: 3.2,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className="relative inline-flex items-center justify-center select-none shrink-0"
    >
      <motion.span
        initial={{ opacity: 0, scale: 0.72, rotate: -10 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 18 }}
        variants={{
          hover: {
            scale: 1.14,
            rotate: [0, -9, 7, -3, 0],
            transition: { duration: 0.48, ease: EASE_OUT },
          },
        }}
        whileHover={{
          scale: 1.14,
          rotate: [0, -9, 7, -3, 0],
          transition: { duration: 0.48, ease: EASE_OUT },
        }}
        className={`inline-flex items-center justify-center overflow-hidden will-change-transform dark:bg-white dark:rounded-[10px] dark:px-1 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.14)] ${dimensions}`}
      >
        <img
          src="/assets/aistudio/Gemini_Generated_Image_vpv852vpv852vpv8_6c7df7a4.png"
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain scale-[1.74] mix-blend-multiply dark:mix-blend-normal pointer-events-none"
        />
      </motion.span>
    </motion.span>
  );
}
