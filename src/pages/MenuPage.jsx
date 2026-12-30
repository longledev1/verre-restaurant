import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { siteConfig } from '../data/siteConfig';
import Reveal, {
  HairlineReveal,
  LUXURY_EASE,
  StaggerContainer,
  StaggerItem,
  TextMaskReveal,
} from '../components/Reveal';

const HERO_CORNER_CARDS = [
  {
    src: '/images/dish-ribeye.webp',
    alt: 'Dry-Aged Prime Ribeye',
    className:
      'hidden md:block -left-16 lg:-left-20 top-[9%] w-[19vw] max-w-[255px] aspect-[3/4] -rotate-[7deg]',
    delay: 0.15,
    parallax: [-18, 28],
  },
  {
    src: '/images/dish-scallop.webp',
    alt: 'Hokkaido Scallop',
    className:
      'hidden md:block -right-16 lg:-right-20 top-[11%] w-[19vw] max-w-[255px] aspect-[3/4] rotate-[9deg]',
    delay: 0.05,
    parallax: [-26, 36],
  },
  {
    src: '/images/dish-truffle.webp',
    alt: 'Black Truffle Tagliolini',
    className:
      '-left-12 sm:-left-16 -bottom-4 sm:-bottom-6 w-[34vw] md:w-[19vw] max-w-[250px] aspect-[3/4] rotate-[10deg]',
    delay: 0.25,
    parallax: [16, -24],
  },
  {
    src: '/images/dish-cocktail.webp',
    alt: 'Smoked Rosemary Negroni',
    className:
      '-right-10 sm:-right-14 -bottom-6 sm:-bottom-8 w-[34vw] md:w-[19vw] max-w-[250px] aspect-[3/4] -rotate-[12deg]',
    delay: 0.32,
    parallax: [22, -30],
  },
];

function FloatingCornerCard({ card, scrollYProgress }) {
  const y = useTransform(scrollYProgress, [0, 1], card.parallax);

  return (
    <motion.div
      style={{ y }}
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.05, delay: card.delay, ease: LUXURY_EASE }}
      className={`pointer-events-none absolute z-10 overflow-hidden rounded-2xl border border-[#C6A87C]/25 bg-[#141416] shadow-[0_28px_70px_rgba(0,0,0,0.65)] ${card.className}`}
    >
      <img
        src={card.src}
        alt={card.alt}
        className="h-full w-full object-cover opacity-90"
      />
    </motion.div>
  );
}

export default function MenuPage() {
  const [selectedCat, setSelectedCat] = useState('all');
  const [dietFilter, setDietFilter] = useState('all');
  const [hoveredDish, setHoveredDish] = useState(null);

  const heroRef = useRef(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Smooth spring cursor tracker for floating menu dish preview
  const menuMouseX = useMotionValue(0);
  const menuMouseY = useMotionValue(0);
  const previewX = useSpring(menuMouseX, { stiffness: 260, damping: 28, mass: 0.5 });
  const previewY = useSpring(menuMouseY, { stiffness: 260, damping: 28, mass: 0.5 });

  const handleMenuMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const offsetX = relX > rect.width * 0.62 ? relX - 236 : relX + 28;
    menuMouseX.set(offsetX);
    menuMouseY.set(relY - 120);
  };

  const tastingCategory = siteConfig.menuCategories.find((c) => c.id === 'tasting');
  const displayedCategories = siteConfig.menuCategories
    .filter((c) => (selectedCat === 'all' ? true : c.id === selectedCat))
    .map((c) => ({
      ...c,
      items: c.items.filter((item) => {
        if (dietFilter === 'all') return true;
        return item.tag === dietFilter;
      }),
    }))
    .filter((c) => c.items.length > 0);

  return (
    <div className="pb-24">
      {/* =========================================================
          EDITORIAL MENU HERO BANNER (Holier-inspired 4-corner frame)
      ========================================================== */}
      <section
        ref={heroRef}
        className="relative min-h-[104svh] sm:min-h-[118svh] w-full overflow-hidden bg-[#0B0B0C] flex items-center justify-center px-6"
      >
        {/* Subtle moody radial ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(198,168,124,0.08)_0%,rgba(11,11,12,0.4)_52%,#0B0B0C_100%)]"
        />

        {/* 4 Tilted Bleeding Corner Photography Cards */}
        {HERO_CORNER_CARDS.map((card) => (
          <FloatingCornerCard
            key={card.alt}
            card={card}
            scrollYProgress={heroScroll}
          />
        ))}

        {/* Centered Ultra-Minimal Typography Stack */}
        <div className="relative z-20 mx-auto w-full max-w-[680px] text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: LUXURY_EASE }}
            className="flex items-center justify-center gap-5 sm:gap-7"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: LUXURY_EASE }}
              className="h-[1px] flex-1 origin-right bg-[#C6A87C]/45"
            />
            <span className="font-serif text-lg sm:text-2xl uppercase tracking-[0.26em] text-[#C6A87C] shrink-0">
              The Menu
            </span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: LUXURY_EASE }}
              className="h-[1px] flex-1 origin-left bg-[#C6A87C]/45"
            />
          </motion.div>

          <div className="overflow-hidden mt-5 sm:mt-6">
            <motion.h1
              initial={{ y: '100%', opacity: 0.2 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.22, ease: LUXURY_EASE }}
              className="font-serif font-light uppercase tracking-[-0.01em] text-[#F5F2EB] leading-[0.95] text-[clamp(3.2rem,8.4vw,6.8rem)]"
            >
              Seasonal
              <br />
              <span className="italic text-[#F5F2EB]/95">Flavors</span>
            </motion.h1>
          </div>
        </div>

        {/* Seamless Bottom Dissolve into Menu Section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-44 sm:h-56 bg-gradient-to-b from-transparent via-[#0B0B0C]/75 to-[#0B0B0C]"
        />
      </section>

      {/* =========================================================
          TASTING CARDS & FULL MENU CONTENT
      ========================================================== */}
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 pt-8 sm:pt-12">
        {/* Highlighted Tasting Menu Cards */}
        {tastingCategory && (
          <StaggerContainer stagger={0.12} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tastingCategory.items.map((item) => (
              <StaggerItem
                key={item.name}
                className="border border-[#C6A87C]/30 bg-[#141416] p-8 sm:p-10 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#C6A87C]">
                    Tasting Progression
                  </span>
                  <div className="mt-3 flex items-baseline justify-between gap-4">
                    <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#F5F2EB]">
                      {item.name}
                    </h2>
                    <span className="font-serif text-2xl text-[#C6A87C] shrink-0">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-[#9C968D] leading-relaxed">{item.description}</p>
                </div>
                <div className="mt-8 hairline-t pt-5">
                  <Link
                    to="/reservations"
                    className="text-[11px] uppercase tracking-[0.22em] text-[#F5F2EB] hover:text-[#C6A87C] transition-colors"
                  >
                    Reserve Tasting Table →
                  </Link>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        )}

        {/* Filter Bar (static, does not stick on scroll) */}
        <div className="mt-16 hairline-t hairline-b py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-5">
            {[{ id: 'all', label: 'All Courses' }, ...siteConfig.menuCategories].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCat(cat.id)}
                className={`text-[11px] uppercase tracking-[0.2em] transition-colors ${
                  selectedCat === cat.id
                    ? 'text-[#C6A87C]'
                    : 'text-[#9C968D] hover:text-[#F5F2EB]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {['all', "Chef's Pick", 'Vegetarian'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setDietFilter(tag)}
                className={`px-3 py-1 text-[10px] uppercase tracking-[0.18em] border transition-colors ${
                  dietFilter === tag
                    ? 'border-[#C6A87C] text-[#C6A87C]'
                    : 'border-[#F5F2EB]/15 text-[#9C968D] hover:border-[#F5F2EB]/40'
                }`}
              >
                {tag === 'all' ? 'All Dietary' : tag}
              </button>
            ))}
          </div>
        </div>

        {/* Full Categorized Menu List with Floating Hover Image Preview */}
        <div
          onMouseMove={handleMenuMouseMove}
          onMouseLeave={() => setHoveredDish(null)}
          className="relative mt-12 space-y-20"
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

          {displayedCategories.map((cat) => (
            <section key={cat.id}>
              <div className="flex items-baseline justify-between pb-4">
                <TextMaskReveal>
                  <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#F5F2EB]">
                    {cat.label}
                  </h2>
                </TextMaskReveal>
                <span className="text-xs tracking-[0.2em] text-[#C6A87C]">
                  {String(cat.items.length).padStart(2, '0')} ITEMS
                </span>
              </div>
              <HairlineReveal />

              <StaggerContainer stagger={0.06} className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
                {cat.items.map((item) => (
                  <StaggerItem
                    key={item.name}
                    className="py-7 hairline-b group cursor-pointer transition-colors"
                  >
                    <div onMouseEnter={() => setHoveredDish(item)}>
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
                        <span className="font-serif text-xl text-[#F5F2EB] shrink-0">
                          {item.price}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm text-[#9C968D] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </section>
          ))}
        </div>

        {/* Allergen Note & CTA */}
        <HairlineReveal className="mt-20" />
        <Reveal className="pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <p className="text-xs text-[#9C968D] max-w-xl leading-relaxed">
            Please inform your server of any allergies or dietary restrictions. Consuming raw or
            undercooked meats, poultry, seafood, or eggs may increase your risk of foodborne
            illness.
          </p>
          <Link
            to="/reservations"
            className="shrink-0 border border-[#C6A87C] bg-[#C6A87C] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#0B0B0C] font-medium hover:bg-transparent hover:text-[#F5F2EB] transition-colors text-center"
          >
            Reserve a Table
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
