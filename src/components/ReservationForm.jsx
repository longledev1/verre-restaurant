import { useState } from 'react';
import { Check } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { submitTemplateForm } from '../utils/formSubmit';

export default function ReservationForm({ extended = false }) {
  const [form, setForm] = useState({
    name: '',
    guests: '2 Guests',
    date: '',
    seating: siteConfig.contact.seatings[1] || '19:30',
    email: '',
    phone: '',
    occasion: 'None',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await submitTemplateForm('Table Reservation', form);
      setSubmitted(true);
    } catch (err) {
      setError(err.message || 'Unable to submit reservation. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="hairline-border bg-[#141416] p-8 sm:p-10">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A87C]/50 text-[#C6A87C]">
          <Check strokeWidth={1.5} className="h-5 w-5" />
        </div>
        <h3 className="mt-6 font-serif text-3xl font-light text-[#F5F2EB]">
          Reservation Request Received
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#9C968D]">
          Thank you, <span className="text-[#F5F2EB]">{form.name}</span>. Our concierge has received
          your request for <span className="text-[#F5F2EB]">{form.guests}</span> at{' '}
          <span className="text-[#F5F2EB]">{form.seating}</span>
          {form.date ? ` on ${form.date}` : ''}. A confirmation will be sent shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-7 text-[11px] uppercase tracking-[0.2em] text-[#C6A87C] hover:text-[#F5F2EB] transition-colors"
        >
          Make another request →
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        <label className="block">
          <span className="block text-[10px] uppercase tracking-[0.22em] text-[#9C968D] mb-2">
            Full Name *
          </span>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Clara Vance"
            className="w-full bg-transparent hairline-b pb-2.5 text-sm text-[#F5F2EB] placeholder:text-[#9C968D]/45 focus:border-[#C6A87C] focus:outline-none transition-colors"
          />
        </label>

        <label className="block">
          <span className="block text-[10px] uppercase tracking-[0.22em] text-[#9C968D] mb-2">
            Party Size *
          </span>
          <select
            value={form.guests}
            onChange={(e) => setForm({ ...form, guests: e.target.value })}
            className="w-full bg-[#0B0B0C] hairline-b pb-2.5 text-sm text-[#F5F2EB] focus:border-[#C6A87C] focus:outline-none transition-colors"
          >
            {['1 Guest', '2 Guests', '3 Guests', '4 Guests', '5 Guests', '6 Guests', '8+ Private Dining'].map(
              (opt) => (
                <option key={opt} value={opt} className="bg-[#141416] text-[#F5F2EB]">
                  {opt}
                </option>
              )
            )}
          </select>
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        <label className="block">
          <span className="block text-[10px] uppercase tracking-[0.22em] text-[#9C968D] mb-2">
            Preferred Date *
          </span>
          <input
            type="date"
            required
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-full bg-transparent hairline-b pb-2.5 text-sm text-[#F5F2EB] focus:border-[#C6A87C] focus:outline-none transition-colors [color-scheme:dark]"
          />
        </label>

        <div>
          <span className="block text-[10px] uppercase tracking-[0.22em] text-[#9C968D] mb-2.5">
            Seating Time *
          </span>
          <div className="flex flex-wrap gap-2.5">
            {siteConfig.contact.seatings.map((slot) => {
              const active = form.seating === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setForm({ ...form, seating: slot })}
                  className={`px-4 py-2 text-xs tracking-[0.16em] transition-all duration-300 border ${
                    active
                      ? 'border-[#C6A87C] bg-[#C6A87C] text-[#0B0B0C] font-medium'
                      : 'border-[#F5F2EB]/20 text-[#F5F2EB]/80 hover:border-[#F5F2EB]/60'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
        <label className="block">
          <span className="block text-[10px] uppercase tracking-[0.22em] text-[#9C968D] mb-2">
            Email *
          </span>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="clara@domain.com"
            className="w-full bg-transparent hairline-b pb-2.5 text-sm text-[#F5F2EB] placeholder:text-[#9C968D]/45 focus:border-[#C6A87C] focus:outline-none transition-colors"
          />
        </label>

        <label className="block">
          <span className="block text-[10px] uppercase tracking-[0.22em] text-[#9C968D] mb-2">
            Phone *
          </span>
          <input
            type="tel"
            required
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+1 (212) 555-0148"
            className="w-full bg-transparent hairline-b pb-2.5 text-sm text-[#F5F2EB] placeholder:text-[#9C968D]/45 focus:border-[#C6A87C] focus:outline-none transition-colors"
          />
        </label>
      </div>

      {extended && (
        <>
          <label className="block">
            <span className="block text-[10px] uppercase tracking-[0.22em] text-[#9C968D] mb-2">
              Special Occasion
            </span>
            <select
              value={form.occasion}
              onChange={(e) => setForm({ ...form, occasion: e.target.value })}
              className="w-full bg-[#0B0B0C] hairline-b pb-2.5 text-sm text-[#F5F2EB] focus:border-[#C6A87C] focus:outline-none transition-colors"
            >
              {['None', 'Anniversary', 'Birthday', 'Business Dinner', 'Wine Tasting'].map((occ) => (
                <option key={occ} value={occ} className="bg-[#141416] text-[#F5F2EB]">
                  {occ}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="block text-[10px] uppercase tracking-[0.22em] text-[#9C968D] mb-2">
              Dietary Notes or Seating Preference
            </span>
            <textarea
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Allergies, wine cellar interest, or celebrations..."
              className="w-full bg-transparent hairline-b pb-2.5 text-sm text-[#F5F2EB] placeholder:text-[#9C968D]/45 focus:border-[#C6A87C] focus:outline-none transition-colors resize-none"
            />
          </label>
        </>
      )}

      {error && <p className="text-xs text-red-400">{error}</p>}

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto border border-[#C6A87C] bg-[#C6A87C] px-9 py-3.5 text-[11px] uppercase tracking-[0.24em] text-[#0B0B0C] font-medium transition-all duration-300 hover:bg-transparent hover:text-[#F5F2EB] disabled:opacity-50"
        >
          {submitting ? 'Sending...' : 'Request Reservation'}
        </button>
      </div>
    </form>
  );
}
