import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { LUXURY_EASE } from './Reveal';

const NAV_LINKS = [
  { to: '/menu', label: 'Menu', num: '01' },
  { to: '/spaces', label: 'Spaces', num: '02' },
  { to: '/reservations', label: 'Reservations', num: '03' },
  { to: '/contact', label: 'Contact', num: '04' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      if (isHome) {
        // Show header only after the 215vh Arch Hero finishes expanding to full screen
        const revealThreshold = window.innerHeight * 0.92;
        setHeaderVisible(y >= revealThreshold);
      } else {
        setHeaderVisible(true);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          headerVisible
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-full opacity-0 pointer-events-none'
        } ${
          scrolled || isHome
            ? 'bg-[#0B0B0C]/85 backdrop-blur-md hairline-b py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 sm:px-10">
          {/* Left Navigation (Desktop) */}
          <nav className="hidden md:flex items-center gap-9">
            {NAV_LINKS.filter((l) => l.to !== '/reservations').map((link) => {
              const active = pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                    active
                      ? 'text-[#C6A87C]'
                      : 'text-[#F5F2EB]/80 hover:text-[#F5F2EB]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="md:hidden text-[#F5F2EB] p-1"
          >
            <Menu strokeWidth={1.25} className="h-5 w-5" />
          </button>

          {/* Center Brand Wordmark */}
          <Link
            to="/"
            className="font-serif text-2xl sm:text-[26px] font-light tracking-[0.28em] text-[#F5F2EB] uppercase"
          >
            {siteConfig.brand.name}
          </Link>

          {/* Right CTA */}
          <div className="flex items-center gap-6">
            <span className="hidden lg:inline text-[11px] uppercase tracking-[0.18em] text-[#9C968D]">
              Tue–Sun · 17:30
            </span>
            <Link
              to="/reservations"
              className="border border-[#F5F2EB]/35 px-4 sm:px-5 py-2 text-[11px] uppercase tracking-[0.2em] text-[#F5F2EB] transition-all duration-300 hover:border-[#C6A87C] hover:bg-[#C6A87C] hover:text-[#0B0B0C]"
            >
              Reserve
            </Link>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#0B0B0C] px-6 py-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-2xl font-light tracking-[0.28em] text-[#F5F2EB]">
                {siteConfig.brand.name}
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="p-1 text-[#F5F2EB]"
              >
                <X strokeWidth={1.25} className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 my-auto">
              <Link
                to="/"
                className="group flex items-baseline gap-4 font-serif text-4xl font-light text-[#F5F2EB]"
              >
                <span className="font-sans text-xs tracking-[0.2em] text-[#C6A87C]">00</span>
                <span>Home</span>
              </Link>
              {NAV_LINKS.map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * (idx + 1), duration: 0.5, ease: LUXURY_EASE }}
                >
                  <Link
                    to={link.to}
                    className="group flex items-baseline gap-4 font-serif text-4xl font-light text-[#F5F2EB]"
                  >
                    <span className="font-sans text-xs tracking-[0.2em] text-[#C6A87C]">
                      {link.num}
                    </span>
                    <span className="transition-colors group-hover:text-[#C6A87C]">
                      {link.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="hairline-t pt-6 text-xs text-[#9C968D] space-y-1">
              <p className="text-[#F5F2EB]">{siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}</p>
              <p>{siteConfig.contact.hours[0].value}</p>
              <p>{siteConfig.contact.phone}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
