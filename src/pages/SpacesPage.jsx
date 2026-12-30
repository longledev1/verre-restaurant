import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownRight, Check } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Reveal, {
  HairlineReveal,
  ImageCurtainReveal,
  LUXURY_EASE,
  TextMaskReveal,
} from '../components/Reveal';
import { submitTemplateForm } from '../utils/formSubmit';

const FLOOR_PLAN_OPTIONS = [
  'The Main Dining Room (48 Seats)',
  'The Wine Cellar (Up to 14)',
  "The Chef's Counter (8 Seats)",
  'Full Restaurant Buyout (70 Guests)',
];

function spaceNameToOption(name) {
  if (name.includes('Cellar')) return FLOOR_PLAN_OPTIONS[1];
  if (name.includes('Counter')) return FLOOR_PLAN_OPTIONS[2];
  return FLOOR_PLAN_OPTIONS[0];
}

export default function SpacesPage() {
  const [searchParams] = useSearchParams();
  const inquiryRef = useRef(null);

  const [activeIdx, setActiveIdx] = useState(() => {
    const param = searchParams.get('room');
    if (!param) return 0;
    const found = siteConfig.spaces.findIndex((s) =>
      s.name.toLowerCase().includes(param.toLowerCase())
    );
    return found >= 0 ? found : 0;
  });

  const [form, setForm] = useState(() => ({
    name: '',
    email: '',
    date: '',
    room: spaceNameToOption(siteConfig.spaces[activeIdx]?.name || ''),
    notes: '',
  }));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const activeSpace = siteConfig.spaces[activeIdx] || siteConfig.spaces[0];

  useEffect(() => {
    const param = searchParams.get('room');
    if (!param) return;
    const found = siteConfig.spaces.findIndex((s) =>
      s.name.toLowerCase().includes(param.toLowerCase())
    );
    if (found >= 0) {
      setActiveIdx(found);
      setForm((prev) => ({
        ...prev,
        room: spaceNameToOption(siteConfig.spaces[found].name),
      }));
    }
  }, [searchParams]);

  const handleSelectRoomFromPlan = (idx) => {
    setActiveIdx(idx);
    setForm((prev) => ({
      ...prev,
      room: spaceNameToOption(siteConfig.spaces[idx].name),
    }));
  };

  const handleJumpToInquiry = () => {
    setForm((prev) => ({
      ...prev,
      room: spaceNameToOption(activeSpace.name),
    }));
    inquiryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await submitTemplateForm('Private Dining Inquiry', form);
      setSent(true);
    } catch (err) {
      setError(err.message || 'Could not send inquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-32 sm:pt-40 pb-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <Reveal y={14} blur={false}>
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#C6A87C]">
            PRIVATE DINING &amp; ARCHITECTURE
          </p>
        </Reveal>
        <TextMaskReveal delay={0.08} className="mt-4">
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-[#F5F2EB]">
            Spaces &amp; Private Dining
          </h1>
        </TextMaskReveal>
        <Reveal delay={0.16}>
          <p className="mt-5 max-w-2xl text-sm sm:text-base text-[#9C968D] leading-relaxed">
            Three distinct rooms crafted for quiet conversation, milestone celebrations, and
            sommelier-led tastings. Select any zone on our architectural plan to inspect the room.
          </p>
        </Reveal>

        {/* =========================================================
            INTERACTIVE ARCHITECTURAL FLOOR PLAN (SVG Blueprint)
        ========================================================== */}
        <Reveal delay={0.12} className="mt-16">
          <div className="hairline-border bg-[#101012] p-6 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 hairline-b">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C6A87C]">
                  ARCHITECTURAL FLOOR PLAN · SOHO
                </p>
                <p className="mt-1 text-xs text-[#9C968D]">
                  142 Mercer Street · Click or hover a zone to preview capacity &amp; ambiance
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {siteConfig.spaces.map((space, idx) => (
                  <button
                    key={space.number}
                    type="button"
                    onClick={() => handleSelectRoomFromPlan(idx)}
                    className={`px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] border transition-colors ${
                      activeIdx === idx
                        ? 'border-[#C6A87C] bg-[#C6A87C] text-[#0B0B0C] font-medium'
                        : 'border-[#F5F2EB]/15 text-[#9C968D] hover:border-[#F5F2EB]/50 hover:text-[#F5F2EB]'
                    }`}
                  >
                    {space.number} · {space.name.replace('The ', '')}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Architectural SVG Blueprint */}
              <div className="lg:col-span-7">
                <div className="relative aspect-[16/10] w-full border border-[#F5F2EB]/10 bg-[#0B0B0C] p-3 sm:p-5">
                  <svg
                    viewBox="0 0 800 500"
                    className="h-full w-full select-none"
                    role="img"
                    aria-label="Interactive VERRE restaurant floor plan"
                  >
                    <defs>
                      <pattern
                        id="verre-grid"
                        width="40"
                        height="40"
                        patternUnits="userSpaceOnUse"
                      >
                        <path
                          d="M 40 0 L 0 0 0 40"
                          fill="none"
                          stroke="rgba(245,242,235,0.04)"
                          strokeWidth="1"
                        />
                      </pattern>
                    </defs>

                    {/* Architectural Grid */}
                    <rect width="800" height="500" fill="url(#verre-grid)" />

                    {/* Outer Structural Wall */}
                    <rect
                      x="30"
                      y="30"
                      width="740"
                      height="440"
                      fill="none"
                      stroke="rgba(245,242,235,0.28)"
                      strokeWidth="1.5"
                    />

                    {/* Mercer Street Arched Entrance (Bottom Left) */}
                    <path
                      d="M 180 470 A 35 35 0 0 1 250 470"
                      fill="none"
                      stroke="#C6A87C"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                    <text
                      x="215"
                      y="490"
                      textAnchor="middle"
                      fill="#9C968D"
                      fontSize="9"
                      letterSpacing="2.5"
                    >
                      MERCER ST. ENTRANCE
                    </text>

                    {/* ZONE 01: THE MAIN DINING ROOM (Left/Center) */}
                    <g
                      onMouseEnter={() => handleSelectRoomFromPlan(0)}
                      onClick={() => handleSelectRoomFromPlan(0)}
                      className="cursor-pointer"
                    >
                      <rect
                        x="42"
                        y="42"
                        width="420"
                        height="416"
                        fill={
                          activeIdx === 0
                            ? 'rgba(198,168,124,0.12)'
                            : 'rgba(245,242,235,0.02)'
                        }
                        stroke={
                          activeIdx === 0 ? '#C6A87C' : 'rgba(245,242,235,0.18)'
                        }
                        strokeWidth={activeIdx === 0 ? '1.75' : '1'}
                        className="transition-all duration-300"
                      />
                      {/* Travertine Dining Tables & Banquette outlines */}
                      <path
                        d="M 65 80 Q 65 65 80 65 L 420 65"
                        fill="none"
                        stroke="rgba(198,168,124,0.35)"
                        strokeWidth="1.5"
                      />
                      {[110, 210, 310].map((cx) =>
                        [140, 240, 340].map((cy) => (
                          <circle
                            key={`${cx}-${cy}`}
                            cx={cx}
                            cy={cy}
                            r="18"
                            fill="none"
                            stroke={
                              activeIdx === 0
                                ? 'rgba(198,168,124,0.55)'
                                : 'rgba(245,242,235,0.18)'
                            }
                            strokeWidth="1"
                          />
                        ))
                      )}
                      <text
                        x="252"
                        y="418"
                        textAnchor="middle"
                        fill={activeIdx === 0 ? '#C6A87C' : '#F5F2EB'}
                        fontSize="12"
                        letterSpacing="3"
                      >
                        01 · MAIN DINING ROOM
                      </text>
                      <text
                        x="252"
                        y="436"
                        textAnchor="middle"
                        fill="#9C968D"
                        fontSize="9"
                        letterSpacing="2"
                      >
                        48 SEATS · TRAVERTINE &amp; OAK
                      </text>
                    </g>

                    {/* ZONE 02: THE WINE CELLAR (Top Right) */}
                    <g
                      onMouseEnter={() => handleSelectRoomFromPlan(1)}
                      onClick={() => handleSelectRoomFromPlan(1)}
                      className="cursor-pointer"
                    >
                      <rect
                        x="474"
                        y="42"
                        width="284"
                        height="210"
                        fill={
                          activeIdx === 1
                            ? 'rgba(198,168,124,0.14)'
                            : 'rgba(245,242,235,0.02)'
                        }
                        stroke={
                          activeIdx === 1 ? '#C6A87C' : 'rgba(245,242,235,0.18)'
                        }
                        strokeWidth={activeIdx === 1 ? '1.75' : '1'}
                        className="transition-all duration-300"
                      />
                      {/* Wine Rack Perimeter Marks + Long Private Table */}
                      <rect
                        x="536"
                        y="116"
                        width="160"
                        height="44"
                        rx="2"
                        fill="none"
                        stroke={
                          activeIdx === 1
                            ? 'rgba(198,168,124,0.75)'
                            : 'rgba(245,242,235,0.25)'
                        }
                        strokeWidth="1.2"
                      />
                      <line
                        x1="490"
                        y1="56"
                        x2="742"
                        y2="56"
                        stroke="rgba(198,168,124,0.4)"
                        strokeWidth="2"
                        strokeDasharray="6 4"
                      />
                      <text
                        x="616"
                        y="212"
                        textAnchor="middle"
                        fill={activeIdx === 1 ? '#C6A87C' : '#F5F2EB'}
                        fontSize="12"
                        letterSpacing="3"
                      >
                        02 · THE WINE CELLAR
                      </text>
                      <text
                        x="616"
                        y="230"
                        textAnchor="middle"
                        fill="#9C968D"
                        fontSize="9"
                        letterSpacing="2"
                      >
                        14 GUESTS · 1,200 LABELS
                      </text>
                    </g>

                    {/* ZONE 03: THE CHEF'S COUNTER (Bottom Right) */}
                    <g
                      onMouseEnter={() => handleSelectRoomFromPlan(2)}
                      onClick={() => handleSelectRoomFromPlan(2)}
                      className="cursor-pointer"
                    >
                      <rect
                        x="474"
                        y="264"
                        width="284"
                        height="194"
                        fill={
                          activeIdx === 2
                            ? 'rgba(198,168,124,0.14)'
                            : 'rgba(245,242,235,0.02)'
                        }
                        stroke={
                          activeIdx === 2 ? '#C6A87C' : 'rgba(245,242,235,0.18)'
                        }
                        strokeWidth={activeIdx === 2 ? '1.75' : '1'}
                        className="transition-all duration-300"
                      />
                      {/* Open White-Oak Hearth + Curved Counter + 8 Stools */}
                      <rect
                        x="556"
                        y="280"
                        width="120"
                        height="26"
                        fill="rgba(198,168,124,0.18)"
                        stroke="rgba(198,168,124,0.6)"
                        strokeWidth="1"
                      />
                      <text
                        x="616"
                        y="297"
                        textAnchor="middle"
                        fill="#C6A87C"
                        fontSize="8"
                        letterSpacing="2"
                      >
                        WHITE-OAK HEARTH
                      </text>
                      <path
                        d="M 526 330 L 706 330"
                        stroke={
                          activeIdx === 2
                            ? '#C6A87C'
                            : 'rgba(245,242,235,0.3)'
                        }
                        strokeWidth="2.5"
                      />
                      {[536, 560, 584, 608, 632, 656, 680, 700].map((cx) => (
                        <circle
                          key={cx}
                          cx={cx}
                          cy="352"
                          r="6"
                          fill="none"
                          stroke={
                            activeIdx === 2
                              ? '#C6A87C'
                              : 'rgba(245,242,235,0.28)'
                          }
                          strokeWidth="1"
                        />
                      ))}
                      <text
                        x="616"
                        y="416"
                        textAnchor="middle"
                        fill={activeIdx === 2 ? '#C6A87C' : '#F5F2EB'}
                        fontSize="12"
                        letterSpacing="3"
                      >
                        03 · CHEF&apos;S COUNTER
                      </text>
                      <text
                        x="616"
                        y="434"
                        textAnchor="middle"
                        fill="#9C968D"
                        fontSize="9"
                        letterSpacing="2"
                      >
                        8 SEATS · OPEN KITCHEN
                      </text>
                    </g>
                  </svg>
                </div>
              </div>

              {/* Synchronized Room Detail Card */}
              <div className="lg:col-span-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSpace.number}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4, ease: LUXURY_EASE }}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#141416] border border-[#F5F2EB]/10">
                      <img
                        src={activeSpace.image}
                        alt={activeSpace.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="mt-6 flex items-baseline justify-between gap-4">
                      <span className="text-xs tracking-[0.22em] text-[#C6A87C]">
                        {activeSpace.number} · {activeSpace.capacity}
                      </span>
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#9C968D]">
                        {activeSpace.atmosphere}
                      </span>
                    </div>
                    <h2 className="mt-2 font-serif text-3xl font-light text-[#F5F2EB]">
                      {activeSpace.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#9C968D]">
                      {activeSpace.description}
                    </p>
                    <button
                      type="button"
                      onClick={handleJumpToInquiry}
                      className="mt-6 inline-flex items-center gap-2 border border-[#C6A87C] bg-[#C6A87C] px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-[#0B0B0C] font-medium hover:bg-transparent hover:text-[#F5F2EB] transition-colors"
                    >
                      <span>Inquire {activeSpace.name}</span>
                      <ArrowDownRight strokeWidth={1.5} className="h-3.5 w-3.5" />
                    </button>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Alternating Space Showcases */}
        <div className="mt-24 space-y-24 sm:space-y-32">
          {siteConfig.spaces.map((space, idx) => (
            <div
              key={space.number}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <ImageCurtainReveal
                className={`lg:col-span-7 overflow-hidden aspect-[4/3] bg-[#141416] ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <img
                  src={space.image}
                  alt={space.name}
                  className="h-full w-full object-cover"
                />
              </ImageCurtainReveal>

              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <Reveal y={14} blur={false}>
                  <span className="text-xs tracking-[0.22em] text-[#C6A87C]">{space.number}</span>
                </Reveal>
                <TextMaskReveal delay={0.08} className="mt-3">
                  <h2 className="font-serif text-3xl sm:text-4xl font-light text-[#F5F2EB]">
                    {space.name}
                  </h2>
                </TextMaskReveal>
                <Reveal delay={0.14}>
                  <p className="mt-5 text-sm leading-[1.85] text-[#9C968D]">{space.description}</p>
                </Reveal>

                <HairlineReveal delay={0.18} className="mt-8" />
                <Reveal delay={0.22}>
                  <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.2em] text-[#9C968D]">
                        Capacity
                      </dt>
                      <dd className="mt-1 text-sm text-[#F5F2EB]">{space.capacity}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.2em] text-[#9C968D]">
                        Atmosphere
                      </dt>
                      <dd className="mt-1 text-sm text-[#F5F2EB]">{space.atmosphere}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.2em] text-[#9C968D]">
                        Best For
                      </dt>
                      <dd className="mt-1 text-sm text-[#F5F2EB]">{space.bestFor}</dd>
                    </div>
                  </dl>
                </Reveal>
              </div>
            </div>
          ))}
        </div>

        {/* Private Events Inquiry */}
        <HairlineReveal className="mt-28" />
        <section ref={inquiryRef} className="pt-20 scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <Reveal y={14} blur={false}>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6A87C]">
                PRIVATE EVENTS INQUIRY
              </p>
            </Reveal>
            <TextMaskReveal delay={0.08} className="mt-4">
              <h2 className="font-serif text-4xl font-light text-[#F5F2EB]">
                Host Your Gathering at Verre
              </h2>
            </TextMaskReveal>
            <Reveal delay={0.15}>
              <p className="mt-4 text-sm text-[#9C968D] leading-relaxed">
                Our events director curates custom tasting menus, cellar pairings, and floral styling
                for parties from 8 to 70 guests.
              </p>
              <p className="mt-6 text-xs text-[#F5F2EB]">{siteConfig.contact.emails.events}</p>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-7">
            {sent ? (
              <div className="hairline-border bg-[#141416] p-8 sm:p-10">
                <Check strokeWidth={1.5} className="h-6 w-6 text-[#C6A87C]" />
                <h3 className="mt-4 font-serif text-3xl font-light text-[#F5F2EB]">
                  Private Dining Inquiry Sent
                </h3>
                <p className="mt-2 text-sm text-[#9C968D]">
                  Thank you, <span className="text-[#F5F2EB]">{form.name}</span>. Our events team
                  has received your request for <span className="text-[#F5F2EB]">{form.room}</span>{' '}
                  and will respond within 24 hours with availability and sample menus.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-6 text-[11px] uppercase tracking-[0.2em] text-[#C6A87C] hover:text-[#F5F2EB] transition-colors"
                >
                  Send another inquiry →
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full Name *"
                    className="w-full bg-transparent hairline-b pb-2.5 text-sm text-[#F5F2EB] placeholder:text-[#9C968D]/55 focus:border-[#C6A87C] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="Email Address *"
                    className="w-full bg-transparent hairline-b pb-2.5 text-sm text-[#F5F2EB] placeholder:text-[#9C968D]/55 focus:border-[#C6A87C] focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full bg-transparent hairline-b pb-2.5 text-sm text-[#F5F2EB] focus:border-[#C6A87C] focus:outline-none [color-scheme:dark]"
                  />
                  <select
                    value={form.room}
                    onChange={(e) => setForm({ ...form, room: e.target.value })}
                    className="w-full bg-[#0B0B0C] hairline-b pb-2.5 text-sm text-[#F5F2EB] focus:border-[#C6A87C] focus:outline-none"
                  >
                    {FLOOR_PLAN_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#141416]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Tell us about your event, estimated guest count, and wine preferences..."
                  className="w-full bg-transparent hairline-b pb-2.5 text-sm text-[#F5F2EB] placeholder:text-[#9C968D]/55 focus:border-[#C6A87C] focus:outline-none resize-none"
                />
                {error && <p className="text-xs text-red-400">{error}</p>}
                <button
                  type="submit"
                  disabled={submitting}
                  className="border border-[#C6A87C] bg-[#C6A87C] px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#0B0B0C] font-medium hover:bg-transparent hover:text-[#F5F2EB] transition-colors disabled:opacity-50"
                >
                  {submitting ? 'Sending...' : 'Send Inquiry'}
                </button>
              </form>
            )}
          </Reveal>
        </section>
      </div>
    </div>
  );
}
