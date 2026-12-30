import { motion } from 'framer-motion';

export const LUXURY_EASE = [0.22, 1, 0.36, 1];
export const VIEWPORT_ONCE = { once: true, amount: 0.15 };

/**
 * Editorial fade + upward slide + optional blur-to-sharp reveal.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 28,
  blur = true,
  className = '',
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y,
        filter: blur ? 'blur(6px)' : 'blur(0px)',
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
      }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.9, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Masked typography reveal: heading slides cleanly out of an overflow-hidden mask.
 */
export function TextMaskReveal({ children, delay = 0, className = '' }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '105%', opacity: 0.2 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.95, delay, ease: LUXURY_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * 1px editorial hairline that draws smoothly from left to right on scroll.
 */
export function HairlineReveal({ delay = 0, dark = false, className = '' }) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 1.05, delay, ease: LUXURY_EASE }}
      className={`h-[1px] w-full origin-left ${
        dark ? 'bg-[#161513]/15' : 'bg-[#F5F2EB]/15'
      } ${className}`}
    />
  );
}

/**
 * Luxury photography reveal: clip-path curtain opening + gentle zoom settle.
 */
export function ImageCurtainReveal({
  children,
  delay = 0,
  className = '',
}) {
  return (
    <motion.div
      initial={{ clipPath: 'inset(12% 0% 0% 0%)', opacity: 0.4, scale: 1.06 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 1.15, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Staggered container & item for cascading lists, cards, and columns.
 */
export function StaggerContainer({
  children,
  stagger = 0.08,
  delay = 0,
  className = '',
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren: delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, y = 20, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.75, ease: LUXURY_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
