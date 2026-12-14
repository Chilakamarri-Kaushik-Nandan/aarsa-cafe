import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone, Mail, MessageCircle, Sparkles } from 'lucide-react';

export function Footer({ onReplayIntro }) {
  return (
    <footer className="bg-[#120D0B] border-t border-[#C6A16B]/20 text-[#E9DCC7]/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div>
          <Link to="/" className="inline-block">
            <span className="font-display text-2xl tracking-[0.28em] text-[#FFFFFF]">
              AARSA
            </span>
          </Link>
          <p className="mt-2 font-editorial italic text-lg text-[#C6A16B]">
            Every Cup Tells a Story.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[#E9DCC7]/65">
            An artisanal specialty coffee sanctuary dedicated to single-origin
            micro-lots, slow roasting, and quiet architectural warmth.
          </p>
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C6A16B] hover:text-[#FFFFFF] transition cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" /> Replay 3D Experience
            </button>
          )}
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-xs uppercase tracking-[0.22em] text-[#C6A16B] font-semibold mb-4">
            Explore
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/" className="hover:text-[#FFFFFF] transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-[#FFFFFF] transition">
                Our Story
              </Link>
            </li>
            <li>
              <Link to="/menu" className="hover:text-[#FFFFFF] transition">
                Coffee Menu
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-[#FFFFFF] transition">
                Editorial Gallery
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-[#FFFFFF] transition">
                Visit &amp; Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Editable Contact Placeholders (No invented real business details) */}
        <div>
          <h3 className="text-xs uppercase tracking-[0.22em] text-[#C6A16B] font-semibold mb-4">
            Flagship Cafe (Editable Placeholders)
          </h3>
          <ul className="space-y-3 text-sm text-[#E9DCC7]/70">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#C6A16B] shrink-0 mt-0.5" />
              <span>[Insert Flagship Cafe Street Address, City]</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#C6A16B] shrink-0" />
              <span>[Insert Contact Phone Number]</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#C6A16B] shrink-0" />
              <span>[Insert Concierge Email Address]</span>
            </li>
          </ul>
        </div>

        {/* Hours & Social Placeholders */}
        <div>
          <h3 className="text-xs uppercase tracking-[0.22em] text-[#C6A16B] font-semibold mb-4">
            Hours &amp; Connect
          </h3>
          <p className="text-sm text-[#E9DCC7]/70">
            Mon – Fri: [Insert Weekday Hours]
          </p>
          <p className="text-sm text-[#E9DCC7]/70 mt-1">
            Sat – Sun: [Insert Weekend Hours]
          </p>

          <div className="mt-5 flex items-center gap-3">
            <Link
              to="/contact"
              aria-label="Instagram placeholder link"
              className="w-9 h-9 rounded-full border border-[#C6A16B]/30 flex items-center justify-center text-[#C6A16B] hover:bg-[#C6A16B] hover:text-[#17110E] transition"
            >
              <Instagram className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              aria-label="WhatsApp placeholder link"
              className="w-9 h-9 rounded-full border border-[#C6A16B]/30 flex items-center justify-center text-[#C6A16B] hover:bg-[#C6A16B] hover:text-[#17110E] transition"
            >
              <MessageCircle className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-[#302018] py-5 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#E9DCC7]/50">
          <p>© {new Date().getFullYear()} AARSA Cafe. Crafted as a luxury specialty coffee showcase.</p>
          <p>Demo catalog, simulated authentication &amp; placeholder contact details.</p>
        </div>
      </div>
    </footer>
  );
}
