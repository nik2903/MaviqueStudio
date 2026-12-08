import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

type CursorVariant = 'default' | 'pointer' | 'view' | 'text';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, select, input[type="checkbox"], input[type="radio"], input[type="submit"], [data-cursor="pointer"]';

const TEXT_INPUT_SELECTOR =
  'input[type="text"], input[type="email"], input[type="search"], input[type="url"], input[type="tel"], input[type="number"], textarea';

interface CustomCursorProps {
  isDark?: boolean;
}

export function CustomCursor({ isDark = false }: CustomCursorProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');

  const variantRef = useRef<CursorVariant>('default');
  const visibleRef = useRef(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth, responsive spring for the outer stylized follower
  const ringX = useSpring(cursorX, { stiffness: 460, damping: 34, mass: 0.45 });
  const ringY = useSpring(cursorY, { stiffness: 460, damping: 34, mass: 0.45 });

  // Tighter spring for the inner Mavique orange accent dot
  const dotX = useSpring(cursorX, { stiffness: 900, damping: 42, mass: 0.2 });
  const dotY = useSpring(cursorY, { stiffness: 900, damping: 42, mass: 0.2 });

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) {
      setIsFinePointer(false);
      return;
    }

    const mediaQuery = window.matchMedia('(pointer: fine) and (hover: hover)');
    const updatePointerMatch = () => setIsFinePointer(mediaQuery.matches);
    updatePointerMatch();

    mediaQuery.addEventListener('change', updatePointerMatch);
    return () => mediaQuery.removeEventListener('change', updatePointerMatch);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!isFinePointer) return;

    const resolveVariant = (target: EventTarget | null): CursorVariant => {
      if (!(target instanceof Element)) return 'default';
      if (target.closest('[data-cursor="view"]')) return 'view';
      if (target.closest(TEXT_INPUT_SELECTOR)) return 'text';
      if (target.closest(INTERACTIVE_SELECTOR)) return 'pointer';
      return 'default';
    };

    const handleMouseMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setIsVisible(true);
      }

      const nextVariant = resolveVariant(event.target);
      if (nextVariant !== variantRef.current) {
        variantRef.current = nextVariant;
        setVariant(nextVariant);
      }
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setIsVisible(false);
      setIsPressed(false);
    };

    const handleMouseEnter = () => {
      visibleRef.current = true;
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.documentElement.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isFinePointer, cursorX, cursorY]);

  if (!isFinePointer || prefersReducedMotion) {
    return null;
  }

  const pressScale = isPressed ? 0.86 : 1;

  const ringConfig = {
    default: {
      scale: 0.5 * pressScale,
      opacity: isVisible ? 1 : 0,
      backgroundColor: 'rgba(255, 255, 255, 0)',
      borderColor: isDark ? 'rgba(245, 245, 247, 0.55)' : 'rgba(20, 20, 20, 0.5)',
    },
    pointer: {
      scale: 0.84 * pressScale,
      opacity: isVisible ? 1 : 0,
      backgroundColor: 'rgba(248, 86, 51, 0.14)',
      borderColor: 'rgba(248, 86, 51, 0.94)',
    },
    view: {
      scale: 1.04 * pressScale,
      opacity: isVisible ? 1 : 0,
      backgroundColor: isDark ? 'rgba(255, 212, 59, 0.96)' : 'rgba(20, 20, 20, 0.94)',
      borderColor: isDark ? 'rgba(255, 212, 59, 1)' : 'rgba(20, 20, 20, 1)',
    },
    text: {
      scale: 0.38 * pressScale,
      opacity: isVisible ? 0.65 : 0,
      backgroundColor: 'rgba(183, 227, 255, 0.28)',
      borderColor: isDark ? 'rgba(245, 245, 247, 0.55)' : 'rgba(20, 20, 20, 0.5)',
    },
  }[variant];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none"
    >
      {/* Outer stylized ring / view badge */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={ringConfig}
        transition={{
          scale: { type: 'spring', stiffness: 420, damping: 26 },
          opacity: { duration: 0.16 },
          backgroundColor: { duration: 0.18 },
          borderColor: { duration: 0.18 },
        }}
        className="fixed top-0 left-0 w-14 h-14 rounded-full border-[2px] flex items-center justify-center will-change-transform"
      >
        <motion.span
          initial={false}
          animate={{
            opacity: variant === 'view' ? 1 : 0,
            scale: variant === 'view' ? 1 : 0.7,
          }}
          transition={{ duration: 0.15 }}
          className={`font-display font-bold text-[11px] tracking-[0.04em] uppercase leading-none ${
            isDark ? 'text-[#141414]' : 'text-[#FFD43B]'
          }`}
        >
          View
        </motion.span>
      </motion.div>

      {/* Inner accent dot */}
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: isVisible && variant !== 'view' && variant !== 'text' ? 1 : 0,
          scale: variant === 'pointer' ? (isPressed ? 0.5 : 0.7) : isPressed ? 0.75 : 1,
        }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#F85633] will-change-transform"
      />
    </div>
  );
}
