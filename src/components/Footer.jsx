import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import {
  HairlineReveal,
  LUXURY_EASE,
  StaggerContainer,
  StaggerItem,
  VIEWPORT_ONCE,
} from './Reveal';
import { submitTemplateForm } from '../utils/formSubmit';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      await submitTemplateForm('Cellar Notes Newsletter', { email });
      setSubscribed(true);
      setEmail('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#0B0B0C] pt-20 sm:pt-28 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <HairlineReveal className="mb-20" />

        {/* Top 3-column editorial grid with stagger reveal */}
        <StaggerContainer
          stagger={0.1}
          className="grid grid-cols-1 gap-12 md:grid-cols-3 pb-16 sm:pb-24"
        >
          {/* Column 1: Location */}
          <StaggerItem>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C6A87C] mb-5">
              Location
            </p>
            <p className="font-serif text-2xl font-light text-[#F5F2EB] leading-snug">
              {siteConfig.contact.addressLine1}
              <br />
              {siteConfig.contact.addressLine2}
            </p>
            <p className="mt-3 text-xs tracking-[0.15em] text-[#9C968D]">
              {siteConfig.contact.coordinates}
            </p>
            <a
              href={siteConfig.contact.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#F5F2EB] hover:text-[#C6A87C] transition-colors"
            >
              Directions <ArrowUpRight strokeWidth={1.25} className="h-3.5 w-3.5" />
            </a>
          </StaggerItem>

          {/* Column 2: Hours & Navigation */}
          <StaggerItem>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C6A87C] mb-5">
              Hours &amp; Dining
            </p>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.contact.hours.map((item) => (
                <li key={item.label} className="flex justify-between gap-4 max-w-xs">
                  <span className="text-[#9C968D]">{item.label}</span>
                  <span className="text-[#F5F2EB]">{item.value}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-[#9C968D]">
              Dress Code: <span className="text-[#F5F2EB]">{siteConfig.brand.dressCode}</span>
            </p>
            <div className="mt-6 flex flex-wrap gap-5 text-[11px] uppercase tracking-[0.18em] text-[#9C968D]">
              <Link to="/menu" className="hover:text-[#F5F2EB] transition-colors">Menu</Link>
              <Link to="/spaces" className="hover:text-[#F5F2EB] transition-colors">Spaces</Link>
              <Link to="/reservations" className="hover:text-[#F5F2EB] transition-colors">Reserve</Link>
              <Link to="/contact" className="hover:text-[#F5F2EB] transition-colors">Contact</Link>
            </div>
          </StaggerItem>

          {/* Column 3: Newsletter & Contact */}
          <StaggerItem>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C6A87C] mb-5">
              Cellar Notes
            </p>
            <p className="text-sm text-[#9C968D] leading-relaxed max-w-sm">
              Seasonal menu releases, cellar tastings, and private dining invitations—sent rarely.
            </p>
            {subscribed ? (
              <div className="mt-6 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#C6A87C]">
                <Check strokeWidth={1.5} className="h-4 w-4" />
                <span>Thank you. You are on the list.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-6 flex items-center hairline-b pb-2.5 max-w-sm">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full bg-transparent text-sm text-[#F5F2EB] placeholder:text-[#9C968D]/60 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="ml-3 shrink-0 text-[11px] uppercase tracking-[0.2em] text-[#C6A87C] hover:text-[#F5F2EB] transition-colors disabled:opacity-50"
                >
                  {submitting ? '...' : 'Join →'}
                </button>
              </form>
            )}
            <p className="mt-6 text-xs text-[#9C968D]">
              {siteConfig.contact.phone} · {siteConfig.contact.emails.reservations}
            </p>
          </StaggerItem>
        </StaggerContainer>

        {/* Fine copyright line */}
        <HairlineReveal />
        <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] tracking-[0.15em] text-[#9C968D]">
          <span>{siteConfig.brand.copyright}</span>
          <span>{siteConfig.brand.tagline.toUpperCase()}</span>
        </div>
      </div>

      {/* Giant Edge-to-Edge Cropped Editorial Wordmark with White Fill + Shimmer Sweep */}
      <div className="select-none pointer-events-none flex justify-center -mb-[0.16em] pt-2 overflow-hidden">
        <div className="relative inline-block">
          {/* Dim base silhouette */}
          <span
            aria-hidden="true"
            className="block font-serif font-light uppercase leading-[0.82] tracking-[0.12em] text-[#F5F2EB]/[0.08] text-[24vw]"
          >
            {siteConfig.brand.name}
          </span>

          {/* Sweeping white + champagne-gold shimmer overlay triggered on scroll */}
          <motion.span
            initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: false, amount: 'some' }}
            transition={{ duration: 1.4, ease: LUXURY_EASE }}
            className="absolute inset-0 block font-serif font-light uppercase leading-[0.82] tracking-[0.12em] text-[24vw] verre-wordmark-shimmer"
          >
            {siteConfig.brand.name}
          </motion.span>
        </div>
      </div>
    </footer>
  );
}
