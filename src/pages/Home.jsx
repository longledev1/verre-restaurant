import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Reveal, {
  HairlineReveal,
  ImageCurtainReveal,
  LUXURY_EASE,
  StaggerContainer,
  StaggerItem,
  TextMaskReveal,
} from '../components/Reveal';

export default function Home() {
  const [activeTab, setActiveTab] = useState(siteConfig.menuCategories[0].id);
  const [hoveredDish, setHoveredDish] = useState(null);
  const [activeSpace, setActiveSpace] = useState(0);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Smooth spring cursor tracker for floating menu dish preview
  const menuMouseX = useMotionValue(0);
  const menuMouseY = useMotionValue(0);
  const previewX = useSpring(menuMouseX, { stiffness: 260, damping: 28, mass: 0.5 });
  const previewY = useSpring(menuMouseY, { stiffness: 260, damping: 28, mass: 0.5 });

  const handleMenuMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    // Flip preview to the left of cursor when hovering right-column items
    const offsetX = relX > rect.width * 0.62 ? relX - 236 : relX + 28;
    menuMouseX.set(offsetX);
    menuMouseY.set(relY - 120);
  };

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Scroll-linked Arch Curtain Hero
  const heroRef = useRef(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  const archWidth = useTransform(
    heroProgress,
    [0, 0.85],
    [isMobile ? '74vw' : '32vw', '100vw']
  );
  const archHeight = useTransform(
    heroProgress,
    [0, 0.85],
    [isMobile ? '64svh' : '76svh', '100svh']
  );
  const archRadius = useTransform(
    heroProgress,
    [0, 0.82],
    [isMobile ? '180px 180px 0px 0px' : '280px 280px 0px 0px', '0px 0px 0px 0px']
  );
  const archBorderOpacity = useTransform(heroProgress, [0, 0.55], [0.4, 0]);
  const heroImageScale = useTransform(heroProgress, [0, 0.9], [1.15, 1]);
  const heroSubcopyOpacity = useTransform(heroProgress, [0.04, 0.35], [1, 0]);
  const heroSubcopyY = useTransform(heroProgress, [0.04, 0.35], [0, 20]);
  const heroTitleScale = useTransform(heroProgress, [0, 0.85], [1, 1.04]);
  // Push title down smoothly as the arch curtain opens to full screen
  const heroTitleY = useTransform(
    heroProgress,
    [0, 0.85],
    [isMobile ? '-6vh' : '-13vh', isMobile ? '2vh' : '5vh']
  );
  // Reveal bottom-left description & bottom-right CTAs once curtain is open
  const heroBottomOpacity = useTransform(heroProgress, [0.58, 0.86], [0, 1]);
  const heroBottomY = useTransform(heroProgress, [0.58, 0.86], [24, 0]);

  const philosophyRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: philosophyRef,
    offset: ['start end', 'end start'],
  });
  const chefY = useTransform(scrollYProgress, [0, 1], ['-5%', '6%']);
  const insetY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);

  const currentMenuCategory =
    siteConfig.menuCategories.find((c) => c.id === activeTab) ||
    siteConfig.menuCategories[0];
  const currentQuote = siteConfig.pressQuotes[quoteIdx];

  const handlePrevQuote = () =>
    setQuoteIdx((prev) => (prev === 0 ? siteConfig.pressQuotes.length - 1 : prev - 1));
  const handleNextQuote = () =>
    setQuoteIdx((prev) => (prev === siteConfig.pressQuotes.length - 1 ? 0 : prev + 1));

  return (
    <div>
      {/* =========================================================
          SECTION 0: SCROLL-EXPANDING ARCH CURTAIN HERO (Orvelle-inspired)
      ========================================================== */}
      <section ref={heroRef} className="relative h-[215vh] bg-[#0B0B0C]">
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex flex-col justify-center">
          {/* Expanding Arch Window centered in the Obsidian canvas */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <motion.div
              style={{
                width: archWidth,
                height: archHeight,
                borderRadius: archRadius,
              }}
              className="relative overflow-hidden bg-[#141416] will-change-[width,height,border-radius]"
            >
              <motion.img
                style={{ scale: heroImageScale }}
                src={siteConfig.images.hero}
                alt="VERRE candlelit dining room"
                className="h-full w-full object-cover opacity-80"
              />
              {/* Moody depth vignette inside the arch */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0C]/65 via-[#0B0B0C]/25 to-[#0B0B0C]/85" />
              {/* Subtle Champagne Gold hairline hugging the arch before expansion */}
              <motion.div
                style={{
                  borderRadius: archRadius,
                  opacity: archBorderOpacity,
                }}
                className="pointer-events-none absolute inset-0 border border-[#C6A87C]"
              />
            </motion.div>
          </div>

          {/* Center Foreground Typography spanning across the Arch */}
          <motion.div
            style={{ y: heroTitleY }}
            className="relative z-20 mx-auto max-w-[1400px] w-full px-4 sm:px-10 text-center"
          >
            <motion.p
              style={{ opacity: heroSubcopyOpacity }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: LUXURY_EASE }}
              className="text-[10px] sm:text-[11px] uppercase tracking-[0.3em] text-[#C6A87C]"
            >
              {siteConfig.brand.eyebrow}
            </motion.p>

            <motion.div
              style={{ scale: heroTitleScale }}
              className="overflow-hidden mt-3 sm:mt-4"
            >
              <motion.h1
                initial={{ y: '100%', opacity: 0.2 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 1.15, delay: 0.25, ease: LUXURY_EASE }}
                className="font-serif font-light uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#F5F2EB] leading-[1.02] text-[clamp(2.1rem,7.6vw,7.4rem)] drop-shadow-[0_6px_30px_rgba(11,11,12,0.75)] grid grid-cols-[1fr_auto_1fr] items-center gap-x-3 sm:gap-x-6 w-full"
              >
                <span className="text-right">{siteConfig.brand.heroHeadlineLead}</span>
                <span className="italic font-light text-[#C6A87C] lowercase tracking-normal text-[0.78em] text-center">
                  {siteConfig.brand.heroHeadlineItalic}
                </span>
                <span className="text-left">{siteConfig.brand.heroHeadlineEnd}</span>
              </motion.h1>
            </motion.div>

            <motion.p
              style={{ opacity: heroSubcopyOpacity, y: heroSubcopyY }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.45, ease: LUXURY_EASE }}
              className="mx-auto mt-6 sm:mt-10 max-w-md text-xs sm:text-sm font-light text-[#F5F2EB]/85 leading-relaxed drop-shadow-[0_2px_12px_rgba(11,11,12,0.9)]"
            >
              {siteConfig.brand.heroSubcopy}
            </motion.p>
          </motion.div>

          {/* Bottom-left description & Bottom-right CTAs revealed after curtain opens */}
          <motion.div
            style={{ opacity: heroBottomOpacity, y: heroBottomY }}
            className="absolute inset-x-0 bottom-8 sm:bottom-12 z-20 mx-auto max-w-[1400px] w-full px-6 sm:px-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6"
          >
            <div className="max-w-md text-left">
              <p className="text-sm sm:text-[15px] font-light leading-relaxed text-[#F5F2EB]/90 drop-shadow-[0_2px_12px_rgba(11,11,12,0.9)]">
                Dinner from five thirty. Wood-fired seasonal plates and rare cellar pours until late.
              </p>
              <p className="mt-2.5 text-[11px] uppercase tracking-[0.2em] text-[#C6A87C]">
                Tonight&apos;s seatings —{' '}
                <span className="text-[#F5F2EB]/85">
                  {siteConfig.contact.seatings.join(' · ')}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/reservations"
                className="bg-[#F5F2EB] px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-[#0B0B0C] font-medium transition-colors duration-300 hover:bg-[#C6A87C]"
              >
                Book a table
              </Link>
              <Link
                to="/menu"
                className="border border-[#F5F2EB]/45 bg-[#0B0B0C]/35 backdrop-blur-sm px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-[#F5F2EB] transition-colors duration-300 hover:border-[#C6A87C] hover:text-[#C6A87C]"
              >
                See the menu
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          SECTION 1: 01 — THE HOUSE (Editorial Philosophy)
      ========================================================== */}
      <section ref={philosophyRef} className="py-24 sm:py-36">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
            {/* Left narrative */}
            <div className="lg:col-span-5">
              <Reveal y={14} blur={false}>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6A87C]">
                  {siteConfig.philosophy.chapter}
                </p>
              </Reveal>

              <TextMaskReveal delay={0.08} className="mt-5">
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-light leading-[1.08] text-[#F5F2EB]">
                  {siteConfig.philosophy.headline}
                </h2>
              </TextMaskReveal>

              <Reveal delay={0.18}>
                <p className="mt-7 text-sm sm:text-[15px] leading-[1.85] text-[#9C968D]">
                  {siteConfig.philosophy.body}
                </p>
              </Reveal>

              <HairlineReveal delay={0.22} className="mt-10" />

              <Reveal delay={0.28}>
                <blockquote className="pt-8">
                  <p className="font-serif italic text-xl sm:text-2xl font-light leading-relaxed text-[#F5F2EB]/90">
                    {siteConfig.philosophy.quote}
                  </p>
                  <footer className="mt-4 text-[11px] uppercase tracking-[0.2em] text-[#C6A87C]">
                    {siteConfig.philosophy.chefName}{' '}
                    <span className="text-[#9C968D]">· {siteConfig.philosophy.chefRole}</span>
                  </footer>
                </blockquote>
              </Reveal>
            </div>

            {/* Right parallax editorial photography */}
            <div className="lg:col-span-6 lg:col-start-7 relative">
              <ImageCurtainReveal className="overflow-hidden aspect-[4/5] bg-[#141416]">
                <motion.img
                  style={{ y: chefY }}
                  src={siteConfig.images.chefPortrait}
                  alt="Chef plating seasonal dish"
                  className="h-[114%] w-full object-cover"
                />
              </ImageCurtainReveal>

              {/* Overlapping editorial inset photo */}
              <motion.div
                style={{ y: insetY }}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 1, delay: 0.25, ease: LUXURY_EASE }}
                className="hidden sm:block absolute -left-10 -bottom-10 w-48 lg:w-56 aspect-square overflow-hidden border border-[#0B0B0C] shadow-2xl bg-[#141416]"
              >
                <img
                  src={siteConfig.images.chefDetail}
                  alt="Fine dining detail"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 2: 02 — SIGNATURE CURATION (Slow Marquee)
      ========================================================== */}
      <section className="py-16 sm:py-24 overflow-hidden">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <HairlineReveal className="mb-16" />
        </div>
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <Reveal y={14} blur={false}>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6A87C]">
                02 — SIGNATURE CURATION
              </p>
            </Reveal>
            <TextMaskReveal delay={0.08} className="mt-3">
              <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#F5F2EB]">
                From the Hearth &amp; Cellar
              </h2>
            </TextMaskReveal>
          </div>
          <Reveal delay={0.15} blur={false}>
            <Link
              to="/menu"
              className="text-[11px] uppercase tracking-[0.22em] text-[#9C968D] hover:text-[#C6A87C] transition-colors"
            >
              View All 18 Offerings →
            </Link>
          </Reveal>
        </div>

        <Reveal delay={0.12} y={30} blur={false}>
          <div className="relative">
            <div className="animate-verre-marquee gap-6 pr-6">
              {[...siteConfig.signatureDishes, ...siteConfig.signatureDishes].map((dish, idx) => (
                <div key={`${dish.name}-${idx}`} className="w-[290px] sm:w-[360px] shrink-0 group">
                  <div className="overflow-hidden aspect-[4/5] bg-[#141416]">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 space-y-1">
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#C6A87C] truncate">
                      {dish.course}
                    </span>
                    <h3 className="font-serif text-[22px] font-light text-[#F5F2EB] leading-snug truncate">
                      {dish.name}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* =========================================================
          SECTION 3: 03 — THE MENU (Interactive Tabbed Preview)
      ========================================================== */}
      <section className="py-24 sm:py-36">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <HairlineReveal className="mb-20" />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10">
            <div>
              <Reveal y={14} blur={false}>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6A87C]">
                  03 — SEASONAL MENU
                </p>
              </Reveal>
              <TextMaskReveal delay={0.08} className="mt-3">
                <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#F5F2EB]">
                  {siteConfig.brand.seasonLabel}
                </h2>
              </TextMaskReveal>
            </div>

            {/* Category Tabs with live item counts */}
            <Reveal delay={0.15} blur={false}>
              <div className="flex flex-wrap gap-6 sm:gap-9">
                {siteConfig.menuCategories.map((cat) => {
                  const isActive = cat.id === activeTab;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setActiveTab(cat.id)}
                      className={`relative pb-3 text-xs uppercase tracking-[0.2em] transition-colors ${
                        isActive ? 'text-[#F5F2EB]' : 'text-[#9C968D] hover:text-[#F5F2EB]/80'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span className="ml-1.5 text-[10px] text-[#C6A87C]">
                        {String(cat.items.length).padStart(2, '0')}
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="homeMenuUnderline"
                          transition={{ duration: 0.45, ease: LUXURY_EASE }}
                          className="absolute left-0 right-0 bottom-0 h-[1px] bg-[#C6A87C]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <HairlineReveal delay={0.1} />

          {/* Menu Items List with staggered entrance & floating hover preview */}
          <div
            onMouseMove={handleMenuMouseMove}
            onMouseLeave={() => setHoveredDish(null)}
            className="relative"
          >
            {/* Floating Cursor-Following Dish Preview (Desktop) */}
            <AnimatePresence>
              {hoveredDish && hoveredDish.image && (
                <motion.div
                  style={{ x: previewX, y: previewY }}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.25, ease: LUXURY_EASE }}
                  className="pointer-events-none hidden md:block absolute top-0 left-0 z-30 w-[210px] aspect-[4/5] overflow-hidden border border-[#C6A87C]/35 bg-[#141416] shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={hoveredDish.name}
                      src={hoveredDish.image}
                      alt={hoveredDish.name}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B0B0C]/90 via-[#0B0B0C]/40 to-transparent px-3.5 py-3">
                    <p className="font-serif text-sm text-[#F5F2EB] truncate">
                      {hoveredDish.name}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentMenuCategory.id}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: -8, transition: { duration: 0.25 } }}
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.06 } },
                }}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-16"
              >
                {currentMenuCategory.items.map((item) => (
                  <motion.div
                    key={item.name}
                    onMouseEnter={() => setHoveredDish(item)}
                    variants={{
                      hidden: { opacity: 0, y: 16 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.6, ease: LUXURY_EASE },
                      },
                    }}
                    className="py-7 hairline-b group cursor-pointer transition-colors"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-serif text-2xl font-light text-[#F5F2EB] group-hover:text-[#C6A87C] transition-colors">
                          {item.name}
                        </h3>
                        {item.tag && (
                          <span className="border border-[#C6A87C]/40 px-2 py-0.5 text-[9px] uppercase tracking-[0.18em] text-[#C6A87C]">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <span className="shrink-0 font-serif text-xl text-[#F5F2EB]">
                        {item.price}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm text-[#9C968D] leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <Reveal delay={0.15} className="mt-12 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2.5 border border-[#F5F2EB]/30 px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#F5F2EB] transition-all duration-300 hover:border-[#C6A87C] hover:bg-[#C6A87C] hover:text-[#0B0B0C]"
            >
              <span>Explore Full Menu</span>
              <ArrowRight strokeWidth={1.25} className="h-3.5 w-3.5" />
            </Link>
            <span className="text-xs text-[#9C968D]">
              Menus shift weekly with Northeast market harvests.
            </span>
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          SECTION 4: 04 — THE SPACES (3-Pillar Accordion Gallery)
      ========================================================== */}
      <section className="py-24 sm:py-36 hairline-t bg-[#101012]">
        <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
          <div className="mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <Reveal y={14} blur={false}>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6A87C]">
                  04 — THE SPACES
                </p>
              </Reveal>
              <TextMaskReveal delay={0.08} className="mt-3">
                <h2 className="font-serif text-4xl sm:text-5xl font-light text-[#F5F2EB]">
                  Architecture of the Evening
                </h2>
              </TextMaskReveal>
            </div>

            <Reveal delay={0.14} blur={false}>
              <Link
                to="/spaces"
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#C6A87C] hover:text-[#F5F2EB] transition-colors"
              >
                <span>Explore Floor Plan &amp; Private Dining</span>
                <ArrowRight strokeWidth={1.25} className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>

          {/* 3-Pillar Accordion Gallery */}
          <Reveal delay={0.1} y={24} blur={false}>
            <div className="flex flex-col lg:flex-row gap-3 lg:h-[580px]">
              {siteConfig.spaces.map((space, idx) => {
                const isSelected = idx === activeSpace;
                return (
                  <motion.div
                    key={space.number}
                    role="button"
                    tabIndex={0}
                    onMouseEnter={() => setActiveSpace(idx)}
                    onClick={() => setActiveSpace(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveSpace(idx);
                      }
                    }}
                    animate={{
                      flexGrow: isMobile ? 1 : isSelected ? 3.2 : 1,
                    }}
                    transition={{ duration: 0.75, ease: LUXURY_EASE }}
                    className={`group relative overflow-hidden cursor-pointer border transition-colors duration-500 ${
                      isSelected
                        ? 'border-[#C6A87C]/45 min-h-[400px] sm:min-h-[460px] lg:min-h-0'
                        : 'border-[#F5F2EB]/12 min-h-[116px] lg:min-h-0'
                    } lg:flex-1 lg:basis-0 bg-[#141416]`}
                  >
                    {/* Background Architectural Photography */}
                    <img
                      src={space.image}
                      alt={space.name}
                      className={`h-full w-full object-cover transition-all duration-700 ease-out ${
                        isSelected
                          ? 'scale-100 opacity-85'
                          : 'scale-105 opacity-35 grayscale-[30%] group-hover:opacity-55'
                      }`}
                    />

                    {/* Deep gradient veil for effortless readability */}
                    <div
                      className={`absolute inset-0 transition-opacity duration-500 ${
                        isSelected
                          ? 'bg-gradient-to-t from-[#0B0B0C] via-[#0B0B0C]/45 to-[#0B0B0C]/20'
                          : 'bg-[#0B0B0C]/55 group-hover:bg-[#0B0B0C]/40'
                      }`}
                    />

                    {/* Top-left Room Index & Capacity */}
                    <div className="absolute top-6 left-6 right-6 flex items-center justify-between gap-4">
                      <span
                        className={`text-xs tracking-[0.24em] transition-colors ${
                          isSelected ? 'text-[#C6A87C]' : 'text-[#F5F2EB]/60'
                        }`}
                      >
                        {space.number}
                      </span>
                      <span
                        className={`text-[10px] uppercase tracking-[0.2em] transition-opacity duration-300 ${
                          isSelected ? 'opacity-100 text-[#F5F2EB]/85' : 'opacity-0 lg:opacity-0'
                        }`}
                      >
                        {space.capacity}
                      </span>
                    </div>

                    {/* Collapsed Vertical Spine Title (Desktop Inactive Pillars) */}
                    {!isSelected && (
                      <div className="hidden lg:flex absolute inset-x-0 bottom-8 justify-center pointer-events-none">
                        <span className="font-serif text-2xl font-light tracking-[0.06em] text-[#F5F2EB]/80 whitespace-nowrap [writing-mode:vertical-rl] rotate-180">
                          {space.name}
                        </span>
                      </div>
                    )}

                    {/* Mobile Collapsed Title */}
                    {!isSelected && (
                      <div className="lg:hidden absolute inset-x-6 bottom-5 flex items-baseline justify-between gap-3">
                        <h3 className="font-serif text-2xl font-light text-[#F5F2EB]/85">
                          {space.name}
                        </h3>
                        <span className="text-[10px] uppercase tracking-[0.18em] text-[#9C968D]">
                          {space.capacity}
                        </span>
                      </div>
                    )}

                    {/* Active Expanded Content */}
                    <AnimatePresence>
                      {isSelected && (
                        <motion.div
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.45, delay: 0.12, ease: LUXURY_EASE }}
                          className="absolute inset-x-6 sm:inset-x-8 bottom-6 sm:bottom-8 max-w-lg"
                        >
                          <p className="text-[10px] uppercase tracking-[0.24em] text-[#C6A87C]">
                            {space.atmosphere} · {space.bestFor}
                          </p>
                          <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-[#F5F2EB]">
                            {space.name}
                          </h3>
                          <p className="mt-3 text-sm leading-relaxed text-[#F5F2EB]/80">
                            {space.description}
                          </p>
                          <Link
                            to={`/spaces?room=${encodeURIComponent(space.name)}`}
                            onClick={(e) => e.stopPropagation()}
                            className="mt-5 inline-flex items-center gap-2 border-b border-[#C6A87C]/60 pb-1 text-[11px] uppercase tracking-[0.22em] text-[#F5F2EB] hover:text-[#C6A87C] transition-colors"
                          >
                            <span>Inquire This Room</span>
                            <ArrowRight strokeWidth={1.25} className="h-3.5 w-3.5" />
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================
          SECTION 5: 05 — SAID ABOUT VERRE (Warm Cream Contrast Band)
      ========================================================== */}
      <section className="bg-[#F3EFE7] text-[#161513] py-24 sm:py-36">
        <div className="mx-auto max-w-[1100px] px-6 sm:px-10 text-center">
          <Reveal y={14} blur={false}>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#8B6F47]">
              05 — SAID ABOUT VERRE
            </p>
          </Reveal>

          <Reveal delay={0.12} className="mt-10 min-h-[180px] sm:min-h-[160px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={quoteIdx}
                initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                transition={{ duration: 0.5, ease: LUXURY_EASE }}
              >
                <blockquote className="font-serif italic text-3xl sm:text-4xl lg:text-[44px] font-light leading-[1.28] text-[#161513]">
                  “{currentQuote.quote}”
                </blockquote>
                <p className="mt-7 text-[11px] uppercase tracking-[0.24em] text-[#161513]/65">
                  {currentQuote.source} · {currentQuote.year}
                </p>
              </motion.div>
            </AnimatePresence>
          </Reveal>

          {/* 01 / 03 Switcher */}
          <Reveal delay={0.2} blur={false} className="mt-10 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={handlePrevQuote}
              aria-label="Previous review"
              className="p-2.5 border border-[#161513]/20 text-[#161513] hover:border-[#161513] transition-colors"
            >
              <ArrowLeft strokeWidth={1.25} className="h-4 w-4" />
            </button>
            <span className="text-xs tracking-[0.24em] text-[#161513]/70">
              {String(quoteIdx + 1).padStart(2, '0')} /{' '}
              {String(siteConfig.pressQuotes.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handleNextQuote}
              aria-label="Next review"
              className="p-2.5 border border-[#161513]/20 text-[#161513] hover:border-[#161513] transition-colors"
            >
              <ArrowRight strokeWidth={1.25} className="h-4 w-4" />
            </button>
          </Reveal>

          <HairlineReveal dark delay={0.25} className="mt-16" />

          {/* Accolades Strip */}
          <StaggerContainer
            stagger={0.1}
            delay={0.25}
            className="pt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-[10px] uppercase tracking-[0.24em] text-[#161513]/60"
          >
            {siteConfig.accolades.map((acc) => (
              <StaggerItem key={acc} y={10}>
                <span>{acc}</span>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* =========================================================
          SECTION 6: 06 — HOURS & LOCATION (2 Blocks on 1 Shared Sticky Background)
      ========================================================== */}
      <section className="relative bg-[#0B0B0C]">
        {/* Shared Sticky Atmospheric Backdrop */}
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
          <img
            src={siteConfig.images.exterior}
            alt="VERRE SoHo entrance & dining atmosphere"
            className="h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0C]/80 via-[#0B0B0C]/45 to-[#0B0B0C]/90" />
        </div>

        {/* Two Editorial Blocks Gliding Over the Shared Background */}
        <div className="relative z-10 -mt-[100svh] mx-auto max-w-[1400px] px-6 sm:px-10 py-24 sm:py-36 space-y-20 sm:space-y-28">
          {/* Sub-section 1: Headline + 7-Day Hours Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <Reveal y={14} blur={false}>
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#C6A87C]">
                  06 — HOURS &amp; LOCATION
                </p>
              </Reveal>
              <TextMaskReveal delay={0.08} className="mt-4">
                <h2 className="font-serif text-4xl sm:text-5xl lg:text-[58px] font-light uppercase leading-[1.02] tracking-[0.04em] text-[#F5F2EB] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
                  When and Where
                  <br />
                  You Can Find Us
                </h2>
              </TextMaskReveal>
              <Reveal delay={0.18} blur={false}>
                <p className="mt-6 text-xs tracking-[0.22em] text-[#F5F2EB]/75">
                  {siteConfig.contact.coordinates}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.12} y={30}>
                <div className="bg-[#F3EFE7] text-[#161513] rounded-sm shadow-[0_30px_80px_rgba(0,0,0,0.6)] p-7 sm:p-11">
                  <ul className="divide-y divide-[#161513]/12">
                    {siteConfig.contact.weeklyHours.map((row) => (
                      <li
                        key={row.day}
                        className="py-4 first:pt-0 last:pb-0 grid grid-cols-12 items-baseline gap-4"
                      >
                        <span className="col-span-5 font-serif text-base sm:text-lg uppercase tracking-[0.12em] text-[#161513]">
                          {row.day}
                        </span>
                        <span
                          className={`col-span-7 text-sm ${
                            row.time === 'Closed'
                              ? 'text-[#161513]/45 italic'
                              : 'text-[#161513]/80'
                          }`}
                        >
                          {row.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Sub-section 2: Address, Parking & Embedded Map Card */}
          <Reveal delay={0.1} y={32}>
            <div className="bg-[#F3EFE7] text-[#161513] rounded-sm shadow-[0_30px_80px_rgba(0,0,0,0.6)] p-7 sm:p-11 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-4 flex flex-col justify-between space-y-8">
                <div>
                  <h3 className="font-serif text-3xl uppercase tracking-[0.16em] text-[#161513]">
                    {siteConfig.brand.name}
                  </h3>
                  <div className="mt-4 space-y-1.5 text-sm text-[#161513]/80">
                    <p>{siteConfig.contact.addressLine1}</p>
                    <p>{siteConfig.contact.addressLine2}</p>
                    <p className="pt-1 text-[#161513]">{siteConfig.contact.phone}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-serif text-xl uppercase tracking-[0.14em] text-[#161513]">
                    Parking
                  </h4>
                  <p className="mt-2 text-sm text-[#161513]/75 leading-relaxed">
                    {siteConfig.contact.parking}
                  </p>
                </div>

                <div>
                  <Link
                    to="/reservations"
                    className="inline-block bg-[#0B0B0C] px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#F5F2EB] transition-colors duration-300 hover:bg-[#C6A87C] hover:text-[#0B0B0C]"
                  >
                    Book now
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-8">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-sm border border-[#161513]/12 bg-[#E6E0D4]">
                  <iframe
                    title="VERRE Location Map"
                    src={siteConfig.contact.mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
