import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  MessageCircle,
  Send,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react';
import { Button } from '../components/Button';

export function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="pt-28 pb-24 bg-[#17110E] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-[#C6A16B]">
            Visit &amp; Concierge
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl text-[#FFFFFF]">
            Connect With AARSA
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#E9DCC7]/75 leading-relaxed">
            Below are editable placeholder slots for your flagship cafe address,
            telephone, email, operating hours, Google Maps embed, Instagram, and
            WhatsApp channels. Replace placeholders in{' '}
            <code className="text-[#C6A16B]">src/pages/Contact.jsx</code> before
            publishing.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Editable Contact Details & Socials */}
          <div className="lg:col-span-5 space-y-5">
            <div className="glass-panel rounded-3xl p-6 sm:p-7 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#17110E] border border-[#C6A16B]/30 flex items-center justify-center text-[#C6A16B] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xs uppercase tracking-[0.2em] text-[#C6A16B]">
                    Cafe Address (Editable Placeholder)
                  </h2>
                  <p className="mt-1 text-sm text-[#FFFFFF]">
                    [Insert Street Address, Building / Landmark]
                  </p>
                  <p className="text-sm text-[#E9DCC7]/70">
                    [Insert Neighbourhood, City, PIN / Postal Code]
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#17110E] border border-[#C6A16B]/30 flex items-center justify-center text-[#C6A16B] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xs uppercase tracking-[0.2em] text-[#C6A16B]">
                    Contact Number (Editable Placeholder)
                  </h2>
                  <p className="mt-1 text-sm text-[#FFFFFF]">
                    [Insert Phone Number, e.g. +91 XXXXX XXXXX]
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#17110E] border border-[#C6A16B]/30 flex items-center justify-center text-[#C6A16B] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xs uppercase tracking-[0.2em] text-[#C6A16B]">
                    Email (Editable Placeholder)
                  </h2>
                  <p className="mt-1 text-sm text-[#FFFFFF]">
                    [Insert Cafe Email, e.g. concierge@yourdomain.com]
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#17110E] border border-[#C6A16B]/30 flex items-center justify-center text-[#C6A16B] shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xs uppercase tracking-[0.2em] text-[#C6A16B]">
                    Opening Hours (Editable Placeholder)
                  </h2>
                  <p className="mt-1 text-sm text-[#FFFFFF]">
                    Monday – Friday: [Insert Weekday Hours]
                  </p>
                  <p className="text-sm text-[#E9DCC7]/70">
                    Saturday – Sunday: [Insert Weekend Hours]
                  </p>
                </div>
              </div>
            </div>

            {/* Social Action Placeholders */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="#instagram-placeholder"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Placeholder link: Replace with your official Instagram URL.');
                }}
                className="flex items-center justify-between p-5 rounded-2xl bg-[#302018]/50 border border-[#C6A16B]/25 hover:border-[#C6A16B] transition group"
              >
                <div className="flex items-center gap-3">
                  <Instagram className="w-5 h-5 text-[#C6A16B]" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#C6A16B]">
                      Instagram
                    </p>
                    <p className="text-sm text-[#FFFFFF]">@[insert_handle]</p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#E9DCC7]/45 group-hover:text-[#C6A16B]" />
              </a>

              <a
                href="#whatsapp-placeholder"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Placeholder link: Replace with your official WhatsApp Business link.');
                }}
                className="flex items-center justify-between p-5 rounded-2xl bg-[#302018]/50 border border-[#C6A16B]/25 hover:border-[#C6A16B] transition group"
              >
                <div className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 text-[#C6A16B]" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-[#C6A16B]">
                      WhatsApp
                    </p>
                    <p className="text-sm text-[#FFFFFF]">[Insert Number]</p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-[#E9DCC7]/45 group-hover:text-[#C6A16B]" />
              </a>
            </div>
          </div>

          {/* Right: Interactive Inquiry Form & Google Maps Placeholder */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel rounded-3xl p-7 sm:p-9">
              <h2 className="font-display text-2xl sm:text-3xl text-[#FFFFFF]">
                Private Events &amp; Inquiries
              </h2>
              <p className="mt-2 text-sm text-[#E9DCC7]/70">
                Send a note for table reservations, wholesale bean inquiries, or
                curated tasting sessions (demo form submission).
              </p>

              {submitted ? (
                <div className="mt-6 p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex items-start gap-3.5">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-display text-lg text-[#FFFFFF]">
                      Demo Inquiry Recorded
                    </p>
                    <p className="text-sm text-[#E9DCC7]/80 mt-1">
                      Thank you for reaching out to AARSA. Connect a backend email
                      service or form endpoint in production to receive live
                      submissions.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-4 text-xs uppercase tracking-[0.16em] text-[#C6A16B] hover:underline cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/75 mb-2"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl bg-[#17110E]/80 border border-[#C6A16B]/25 text-sm text-[#FFFFFF] placeholder:text-[#E9DCC7]/35 focus:border-[#C6A16B] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/75 mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#17110E]/80 border border-[#C6A16B]/25 text-sm text-[#FFFFFF] placeholder:text-[#E9DCC7]/35 focus:border-[#C6A16B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/75 mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={formState.subject}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, subject: e.target.value }))
                      }
                      placeholder="Reservation, Private Tasting, or General Inquiry"
                      className="w-full px-4 py-3 rounded-xl bg-[#17110E]/80 border border-[#C6A16B]/25 text-sm text-[#FFFFFF] placeholder:text-[#E9DCC7]/35 focus:border-[#C6A16B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs uppercase tracking-[0.16em] text-[#E9DCC7]/75 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, message: e.target.value }))
                      }
                      placeholder="How may our baristas assist you?"
                      className="w-full px-4 py-3 rounded-xl bg-[#17110E]/80 border border-[#C6A16B]/25 text-sm text-[#FFFFFF] placeholder:text-[#E9DCC7]/35 focus:border-[#C6A16B] focus:outline-none resize-none"
                    />
                  </div>

                  <Button type="submit" variant="primary" className="w-full sm:w-auto">
                    <Send className="w-4 h-4" /> Send Message
                  </Button>
                </form>
              )}
            </div>

            {/* Google Maps Editable Placeholder */}
            <div className="rounded-3xl overflow-hidden border border-[#C6A16B]/25 bg-[#302018]/35 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] text-[#C6A16B]">
                    Google Maps Location (Editable Placeholder)
                  </h3>
                  <p className="text-sm text-[#E9DCC7]/70 mt-1">
                    Configure <code className="text-[#C6A16B]">VITE_GOOGLE_MAPS_EMBED_URL</code> in{' '}
                    <code className="text-[#C6A16B]">.env</code> to display your live cafe pin.
                  </p>
                </div>
              </div>

              {import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL ? (
                <iframe
                  title="AARSA Cafe Location Map"
                  src={import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL}
                  className="w-full h-64 rounded-2xl border border-[#C6A16B]/20"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="w-full h-56 rounded-2xl bg-[#17110E] border border-dashed border-[#C6A16B]/30 flex flex-col items-center justify-center text-center px-6">
                  <MapPin className="w-8 h-8 text-[#C6A16B]/70 mb-2" />
                  <p className="font-display text-lg text-[#FFFFFF]">
                    Map Embed Placeholder
                  </p>
                  <p className="text-xs text-[#E9DCC7]/60 mt-1 max-w-md">
                    No Google Maps coordinates configured yet. Add your Google Maps
                    embed URL to <code className="text-[#C6A16B]">VITE_GOOGLE_MAPS_EMBED_URL</code>.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
