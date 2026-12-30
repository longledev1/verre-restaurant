import { siteConfig } from '../data/siteConfig';
import Reveal, {
  HairlineReveal,
  ImageCurtainReveal,
  TextMaskReveal,
} from '../components/Reveal';
import ReservationForm from '../components/ReservationForm';

export default function ReservationsPage() {
  return (
    <div className="pt-32 sm:pt-40 pb-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Left sticky atmosphere & policies */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal y={14} blur={false}>
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#C6A87C]">
                TABLE BOOKING
              </p>
            </Reveal>
            <TextMaskReveal delay={0.08} className="mt-4">
              <h1 className="font-serif text-5xl sm:text-6xl font-light text-[#F5F2EB]">
                Reservations
              </h1>
            </TextMaskReveal>
            <Reveal delay={0.14}>
              <p className="mt-4 text-sm text-[#9C968D] leading-relaxed">
                Tables are released 30 days in advance. We kindly hold reservations for 15 minutes
                past the confirmed seating time.
              </p>
            </Reveal>

            <ImageCurtainReveal delay={0.18} className="mt-8 overflow-hidden aspect-[16/10] bg-[#141416]">
              <img
                src={siteConfig.images.reservationSide}
                alt="Evening dining at VERRE"
                className="h-full w-full object-cover"
              />
            </ImageCurtainReveal>

            <HairlineReveal delay={0.22} className="mt-8" />
            <Reveal delay={0.25}>
              <div className="space-y-4 pt-6 text-xs text-[#9C968D]">
                <div>
                  <p className="uppercase tracking-[0.2em] text-[#C6A87C]">Dress Code</p>
                  <p className="mt-1 text-sm text-[#F5F2EB]">{siteConfig.brand.dressCode}</p>
                </div>
                <div>
                  <p className="uppercase tracking-[0.2em] text-[#C6A87C]">Cancellation Policy</p>
                  <p className="mt-1 leading-relaxed">
                    Changes or cancellations are complimentary up to 24 hours prior to your seating.
                  </p>
                </div>
                <div>
                  <p className="uppercase tracking-[0.2em] text-[#C6A87C]">Direct Concierge</p>
                  <p className="mt-1 text-sm text-[#F5F2EB]">
                    {siteConfig.contact.phone} · {siteConfig.contact.emails.reservations}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right full form */}
          <div className="lg:col-span-7 lg:pl-8">
            <Reveal delay={0.15} y={30}>
              <div className="hairline-border bg-[#101012] p-7 sm:p-12">
                <h2 className="font-serif text-3xl font-light text-[#F5F2EB] mb-8">
                  Request a Table
                </h2>
                <ReservationForm extended />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </div>
  );
}
