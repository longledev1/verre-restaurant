import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import { LUXURY_EASE } from './Reveal';

export default function IntroCurtain() {
  const [visible, setVisible] = useState(
    () => siteConfig.features.enableIntroCurtain
  );

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1150);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0B0B0C]"
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.45em' }}
            animate={{ opacity: 1, letterSpacing: '0.32em' }}
            transition={{ duration: 0.75, ease: LUXURY_EASE }}
            className="font-serif text-3xl sm:text-4xl font-light text-[#F5F2EB] uppercase"
          >
            {siteConfig.brand.name}
          </motion.span>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, ease: LUXURY_EASE }}
            className="mt-5 h-[1px] w-24 origin-left bg-[#C6A87C]"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
