import { FormEvent, useState } from 'react';
import { Clock, Copy, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { INSTAGRAM_HANDLE, SUPPORT_EMAIL, WHATSAPP_NUMBER } from '../data/toys';
import { ContactFormFields, validateContactForm } from '../utils/storeLogic';
import { ConceptHouseLogo } from './ConceptHouseLogo';
import { PolicyTopic } from './PolicyModal';

interface ContactAndFooterProps {
  onOpenPolicy: (topic: Exclude<PolicyTopic, null>) => void;
  onNotify: (msg: string) => void;
}

const INITIAL_CONTACT: ContactFormFields = {
  name: '',
  phone: '',
  interest: 'Gift Sets & Hampers',
  age: '2–4 yrs',
  message: ''
};

export function ContactAndFooter({ onOpenPolicy, onNotify }: ContactAndFooterProps) {
  const [form, setForm] = useState<ContactFormFields>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedNotice, setSavedNotice] = useState('');

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      onNotify(`Copied ${text}`);
    } catch {
      onNotify(text);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = validateContactForm(form);
    if (!res.valid) {
      setErrors(res.errors);
      setSavedNotice('');
      return;
    }
    setErrors({});
    setSavedNotice(
      `Thank you, ${form.name.trim()}! Your inquiry is ready—click "Send via WhatsApp" for an immediate workshop reply or email ${SUPPORT_EMAIL}.`
    );
    onNotify('Inquiry saved and ready to send!');
  };

  const handleWhatsAppSend = () => {
    const res = validateContactForm(form);
    if (!res.valid) {
      setErrors(res.errors);
      setSavedNotice('');
      return;
    }
    setErrors({});
    const fullText = [
      `Hi CONCEPT HOUSE (${INSTAGRAM_HANDLE})!`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Interest: ${form.interest}`,
      `Child Age: ${form.age}`,
      `Message: ${form.message.trim()}`
    ].join('\n');

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(fullText)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <>
      <section id="contact" className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
              Workshop &amp; Direct Support
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Custom hampers, school orders, or toy advice
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2">
              Need help picking toys for a Montessori classroom, return favors, or a milestone birthday? Reach our New Delhi workshop directly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Contact Cards */}
            <div className="lg:col-span-5 space-y-4">
              <div className="border border-slate-200 rounded-2xl p-5 space-y-3 bg-slate-50">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-sm">
                    <p className="font-display font-bold text-slate-900">
                      New Delhi / NCR Workshop
                    </p>
                    <p className="text-slate-600">
                      Handcrafted &amp; packed in small batches · Pan-India insured shipping
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-sm">
                    <p className="font-display font-bold text-slate-900">Support Hours</p>
                    <p className="text-slate-600">Mon–Sat · 10:00 AM – 7:00 PM IST</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="text-sm">
                    <p className="font-display font-bold text-slate-900">Email</p>
                    <a
                      href={`mailto:${SUPPORT_EMAIL}`}
                      className="text-blue-700 hover:underline font-medium"
                    >
                      {SUPPORT_EMAIL}
                    </a>
                  </div>
                </div>
              </div>

              <div className="border border-slate-200 rounded-2xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Phone className="w-5 h-5 text-blue-700" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-500">Phone &amp; WhatsApp</p>
                      <p className="font-display font-bold text-slate-900 tabular-nums">
                        +91 9319407451
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('+91 9319407451')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 px-2.5 py-1.5 rounded-lg cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="tel:+919319407451"
                    className="px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    Call Now
                  </a>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="border border-slate-200 rounded-2xl p-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Instagram className="w-5 h-5 text-red-600" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-500">Workshop Reels &amp; Play Ideas</p>
                    <p className="font-display font-bold text-slate-900">{INSTAGRAM_HANDLE}</p>
                  </div>
                </div>
                <a
                  href="https://instagram.com/concepthouse.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-lg border border-slate-300 text-xs font-semibold text-slate-800 hover:bg-slate-50 shrink-0"
                >
                  Follow
                </a>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-7 border border-slate-200 rounded-2xl p-6 sm:p-7 bg-slate-50 space-y-4"
            >
              <h3 className="font-display text-xl font-bold text-slate-900">
                Send a Custom or Bulk Inquiry
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-name" className="block text-xs font-semibold text-slate-700 mb-1">
                    Your Name
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="c-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXXXXX10"
                    className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="c-interest" className="block text-xs font-semibold text-slate-700 mb-1">
                    Inquiry Type
                  </label>
                  <select
                    id="c-interest"
                    value={form.interest}
                    onChange={(e) => setForm({ ...form, interest: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900"
                  >
                    <option value="Gift Sets & Hampers">Gift Sets &amp; Hampers</option>
                    <option value="Building & STEM">Building &amp; STEM Toys</option>
                    <option value="Wooden Classics">Wooden Classics</option>
                    <option value="Puzzles & Logic">Puzzles &amp; Logic</option>
                    <option value="School / Preschool Bulk Order">
                      School / Preschool Bulk Order
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="c-age" className="block text-xs font-semibold text-slate-700 mb-1">
                    Child’s Age Group
                  </label>
                  <select
                    id="c-age"
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value })}
                    className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900"
                  >
                    <option value="1–2 yrs">1–2 years</option>
                    <option value="2–4 yrs">2–4 years</option>
                    <option value="4–6 yrs">4–6 years</option>
                    <option value="6–8 yrs">6–8 years</option>
                    <option value="8–12 yrs">8–12 years</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="c-message" className="block text-xs font-semibold text-slate-700 mb-1">
                  Message / Toy List
                </label>
                <textarea
                  id="c-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us which CONCEPT HOUSE toys or custom gift quantities you need..."
                  className="w-full bg-white border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm text-slate-900"
                />
                {errors.message && (
                  <p className="text-xs text-red-600 mt-1">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-900 font-semibold text-sm cursor-pointer min-h-[44px]"
                >
                  Validate &amp; Save Inquiry
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppSend}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold text-sm cursor-pointer min-h-[44px]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </button>
              </div>

              {savedNotice && (
                <p role="status" className="text-xs font-semibold text-emerald-700 pt-1">
                  {savedNotice}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex items-center gap-3.5">
            <ConceptHouseLogo className="w-11 h-11 shrink-0" />
            <div>
              <p className="font-display font-extrabold text-white tracking-tight">
                CONCEPT HOUSE
              </p>
              <p className="text-xs text-slate-400">
                “A Home for Curious Minds — that’s CONCEPT HOUSE for you.”
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium">
            <a href="#products" className="hover:text-white">
              Shop Toys
            </a>
            <a href="#about" className="hover:text-white">
              Craft &amp; Safety
            </a>
            <button
              type="button"
              onClick={() => onOpenPolicy('shipping')}
              className="hover:text-white cursor-pointer"
            >
              Shipping &amp; Returns
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('safety')}
              className="hover:text-white cursor-pointer"
            >
              Safety &amp; Care
            </button>
            <button
              type="button"
              onClick={() => onOpenPolicy('privacy')}
              className="hover:text-white cursor-pointer"
            >
              Privacy &amp; Terms
            </button>
          </div>

          <div className="text-xs text-slate-400 space-y-1 md:text-right">
            <p>
              <a
                href="https://instagram.com/concepthouse.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-200 hover:underline"
              >
                {INSTAGRAM_HANDLE}
              </a>{' '}
              ·{' '}
              <a href="tel:+919319407451" className="text-slate-200 hover:underline tabular-nums">
                +91 9319407451
              </a>
            </p>
            <p>© 2026 CONCEPT HOUSE Toy Company · New Delhi, India.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
