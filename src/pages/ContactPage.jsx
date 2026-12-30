import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Reveal, {
  HairlineReveal,
  ImageCurtainReveal,
  TextMaskReveal,
} from '../components/Reveal';
import { submitTemplateForm } from '../utils/formSubmit';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await submitTemplateForm('Contact Message', form);
      setSent(true);
    } catch (err) {
      setError(err.message || 'Unable to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-32 sm:pt-40 pb-24">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        <Reveal y={14} blur={false}>
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#C6A87C]">
            {siteConfig.contact.coordinates}
          </p>
        </Reveal>
        <TextMaskReveal delay={0.08} className="mt-4">
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-[#F5F2EB]">
            Visit &amp; Connect
          </h1>
        </TextMaskReveal>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-14">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <HairlineReveal />
              <Reveal delay={0.1} className="pt-6">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C6A87C]">Address</p>
                <p className="mt-3 font-serif text-2xl font-light text-[#F5F2EB]">
                  {siteConfig.contact.addressLine1}
                  <br />
                  {siteConfig.contact.addressLine2}
                </p>
                <a
                  href={siteConfig.contact.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#C6A87C] hover:text-[#F5F2EB] transition-colors"
                >
                  Open in Google Maps <ArrowUpRight strokeWidth={1.25} className="h-3.5 w-3.5" />
                </a>
              </Reveal>
            </div>

            <div>
              <HairlineReveal delay={0.15} />
              <Reveal delay={0.2} className="pt-6">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C6A87C]">Departments</p>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#9C968D]">Reservations</dt>
                    <dd className="text-[#F5F2EB]">{siteConfig.contact.emails.reservations}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#9C968D]">Private Dining</dt>
                    <dd className="text-[#F5F2EB]">{siteConfig.contact.emails.events}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#9C968D]">Press &amp; Careers</dt>
                    <dd className="text-[#F5F2EB]">{siteConfig.contact.emails.press}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#9C968D]">Telephone</dt>
                    <dd className="text-[#F5F2EB]">{siteConfig.contact.phone}</dd>
                  </div>
                </dl>
              </Reveal>
            </div>
          </div>

          {/* Direct Message Form */}
          <Reveal delay={0.14} y={30} className="lg:col-span-7">
            <div className="hairline-border bg-[#101012] p-8 sm:p-10">
              <h2 className="font-serif text-3xl font-light text-[#F5F2EB] mb-7">
                Send a Message
              </h2>
              {sent ? (
                <div className="py-6">
                  <Check strokeWidth={1.5} className="h-6 w-6 text-[#C6A87C]" />
                  <p className="mt-4 font-serif text-2xl font-light text-[#F5F2EB]">
                    Message Received
                  </p>
                  <p className="mt-2 text-sm text-[#9C968D]">
                    Thank you, <span className="text-[#F5F2EB]">{form.name}</span>. Our team will
                    reply shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setForm({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="mt-6 text-[11px] uppercase tracking-[0.2em] text-[#C6A87C] hover:text-[#F5F2EB] transition-colors"
                  >
                    Send another message →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <input
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your Name *"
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
                  <input
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Subject (General, Press, Careers)"
                    className="w-full bg-transparent hairline-b pb-2.5 text-sm text-[#F5F2EB] placeholder:text-[#9C968D]/55 focus:border-[#C6A87C] focus:outline-none"
                  />
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Your message *"
                    className="w-full bg-transparent hairline-b pb-2.5 text-sm text-[#F5F2EB] placeholder:text-[#9C968D]/55 focus:border-[#C6A87C] focus:outline-none resize-none"
                  />
                  {error && <p className="text-xs text-red-400">{error}</p>}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="border border-[#C6A87C] bg-[#C6A87C] px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-[#0B0B0C] font-medium hover:bg-transparent hover:text-[#F5F2EB] transition-colors disabled:opacity-50"
                  >
                    {submitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        {/* Exterior Atmosphere Photo */}
        <ImageCurtainReveal className="mt-20 overflow-hidden aspect-[21/9] bg-[#141416]">
          <img
            src={siteConfig.images.exterior}
            alt="VERRE SoHo entrance"
            className="h-full w-full object-cover opacity-85"
          />
        </ImageCurtainReveal>
      </div>
    </div>
  );
}
