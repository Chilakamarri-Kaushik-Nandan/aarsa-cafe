import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Coffee,
  Flame,
  Sparkles,
  Star,
  CheckCircle2,
  Play,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS, GALLERY_ITEMS } from '../data/products';
import heroEspressoImg from '../assets/images/hero-espresso.jpg';
import signatureLatteImg from '../assets/images/signature-latte.jpg';
import craftsmanshipImg from '../assets/images/coffee-craftsmanship.jpg';
import cafeInteriorImg from '../assets/images/cafe-interior.jpg';
import icedCoffeeImg from '../assets/images/iced-coffee.jpg';

const DEMO_TESTIMONIALS = [
  {
    id: 'rev-1',
    guest: 'Ananya Sharma',
    role: 'Demo Patron · Architecture Studio',
    quote:
      'The AARSA Signature Coffee feels like velvet in a glass—balanced spice, lingering dark cacao, and an atmosphere of rare calm.',
  },
  {
    id: 'rev-2',
    guest: 'Rohan Malhotra',
    role: 'Demo Patron · Specialty Coffee Enthusiast',
    quote:
      'From the precision espresso extraction to the laminated butter croissant, every detail whispers quiet luxury.',
  },
  {
    id: 'rev-3',
    guest: 'Meera Nair',
    role: 'Demo Patron · Creative Director',
    quote:
      'A sanctuary for unhurried mornings. The walnut bar, warm amber lighting, and silky cappuccino make it unforgettable.',
  },
];

/**
 * Full-screen cinematic coffee-making backdrop.
 * Uses VITE_HERO_VIDEO_URL if provided; otherwise renders a multi-frame
 * animated espresso motion backdrop with rising steam shimmer (see src/assets/videos/README.md).
 */
function CinematicHeroBackdrop() {
  const videoUrl = import.meta.env.VITE_HERO_VIDEO_URL || '';

  if (videoUrl) {
    return (
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={heroEspressoImg}
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src={videoUrl} type="video/mp4" />
      </video>
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#17110E]" aria-hidden="true">
      {/* Primary Espresso Extraction Frame with gentle Ken Burns drift */}
      <motion.img
        src={heroEspressoImg}
        alt=""
        initial={{ scale: 1.08, x: -12, y: 0 }}
        animate={{
          scale: [1.08, 1.15, 1.08],
          x: [-12, 12, -12],
          y: [0, -10, 0],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="w-full h-full object-cover opacity-75"
      />
      {/* Subtle crossfade layer of pouring / latte art */}
      <motion.img
        src={signatureLatteImg}
        alt=""
        animate={{ opacity: [0, 0.35, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 w-full h-full object-cover mix-blend-lighten"
      />
      {/* Warm golden steam glow */}
      <motion.div
        animate={{ opacity: [0.18, 0.34, 0.18], y: [0, -25, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#C6A16B]/15 via-transparent to-transparent blur-2xl"
      />
    </div>
  );
}

export function Home({ onReplayIntro }) {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);
  const signatureSelection = PRODUCTS.filter(
    (p) =>
      p.id === 'aarsa-signature-coffee' ||
      p.id === 'aarsa-signature-mocha' ||
      p.id === 'aarsa-iced-caramel-latte'
  );

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSuccess(true);
    setNewsletterEmail('');
  };

  return (
    <div className="bg-[#17110E] text-[#E9DCC7] overflow-hidden">
      {/* 1. CINEMATIC HERO */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-6 sm:px-8">
        <CinematicHeroBackdrop />

        {/* Dark Espresso Video Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#17110E]/80 via-[#17110E]/55 to-[#17110E]" />
        <div className="absolute inset-0 cinematic-vignette" />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#C6A16B]/40 bg-[#17110E]/70 backdrop-blur-md text-[11px] uppercase tracking-[0.26em] text-[#C6A16B]">
              <Sparkles className="w-3.5 h-3.5" /> Artisanal Specialty Coffee House
            </span>

            <h1 className="mt-7 font-display text-6xl sm:text-8xl md:text-9xl tracking-[0.22em] text-[#FFFFFF] font-medium">
              AARSA
            </h1>

            <p className="mt-4 font-editorial italic text-2xl sm:text-4xl text-[#C6A16B]">
              Every Cup Tells a Story.
            </p>

            <p className="mt-5 text-sm sm:text-lg text-[#E9DCC7]/85 max-w-xl mx-auto leading-relaxed">
              Experience the art of exceptional coffee—small-batch roasted
              single origins, velvet microfoam, and timeless hospitality.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button to="/menu" variant="primary" size="lg">
                Explore Our Menu <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/about" variant="secondary" size="lg">
                Discover Our Story
              </Button>
            </div>

            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#E9DCC7]/65 hover:text-[#C6A16B] transition cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 text-[#C6A16B]" /> Replay 3D Cup Explosion
              </button>
            )}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.26em] text-[#C6A16B]/70">
            Scroll
          </span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-[#C6A16B] to-transparent" />
        </motion.div>
      </section>

      {/* 2. BRAND INTRODUCTION */}
      <section className="py-24 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <p className="text-xs uppercase tracking-[0.26em] text-[#C6A16B]">
              The Philosophy
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl text-[#FFFFFF] leading-tight">
              A Ritual Crafted in Shadow, Gold, and Aroma.
            </h2>
            <p className="mt-6 text-base text-[#E9DCC7]/75 leading-relaxed">
              At AARSA, every roast begins high in shade-grown estates and ends
              in a quiet moment of warmth. We treat espresso with the precision
              of fine perfumery—calibrating mineral water, roast curves, and
              extraction pressure so every sip reveals layered depth.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6 pt-8 border-t border-[#302018]">
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#C6A16B]">
                  1,450m
                </p>
                <p className="text-xs uppercase tracking-[0.14em] text-[#E9DCC7]/60 mt-1">
                  Estate Altitude
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#C6A16B]">
                  93°C
                </p>
                <p className="text-xs uppercase tracking-[0.14em] text-[#E9DCC7]/60 mt-1">
                  Thermal Precision
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl text-[#C6A16B]">
                  100%
                </p>
                <p className="text-xs uppercase tracking-[0.14em] text-[#E9DCC7]/60 mt-1">
                  Arabica Lots
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="rounded-3xl overflow-hidden border border-[#C6A16B]/25 shadow-2xl">
              <img
                src={signatureLatteImg}
                alt="Artisanal specialty latte poured into stoneware at AARSA"
                loading="lazy"
                className="w-full h-[460px] object-cover"
              />
            </div>
            <div className="hidden sm:block absolute -bottom-6 -left-6 glass-panel rounded-2xl p-5 max-w-xs">
              <p className="font-editorial italic text-xl text-[#FFFFFF]">
                “True luxury is an unhurried cup.”
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#C6A16B]">
                AARSA Roastery Atelier
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="luxury-divider max-w-6xl mx-auto" />

      {/* 3. FEATURED COFFEE COLLECTION */}
      <section className="py-24 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#C6A16B]">
              Featured Collection
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl text-[#FFFFFF]">
              Curated Espresso &amp; Pairings
            </h2>
          </div>
          <Button to="/menu" variant="secondary" size="sm">
            View Full Menu <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. COFFEE CRAFTSMANSHIP */}
      <section className="py-24 bg-[#120D0B] border-y border-[#302018]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-[#C6A16B]/20">
            <img
              src={craftsmanshipImg}
              alt="Roasted Arabica beans and copper gooseneck kettle"
              loading="lazy"
              className="w-full h-[460px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120D0B]/70 via-transparent to-transparent" />
          </div>

          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#C6A16B]">
                Coffee Craftsmanship
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-5xl text-[#FFFFFF]">
                From Mountain Cherry to Liquid Velvet
              </h2>
            </div>

            <div className="space-y-6">
              {[
                {
                  icon: Sparkles,
                  step: '01 · Selective Harvest',
                  text: 'Hand-picked ripe cherries sorted by density and sun-dried on raised beds.',
                },
                {
                  icon: Flame,
                  step: '02 · Artisanal Micro-Roast',
                  text: 'Small-batch roasting profiles sculpted to preserve floral sweetness and caramel body.',
                },
                {
                  icon: Coffee,
                  step: '03 · Calibrated Extraction',
                  text: 'Dialed in daily for humidity and grind distribution to achieve luminous golden crema.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-[#17110E] border border-[#C6A16B]/15"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#302018] border border-[#C6A16B]/30 flex items-center justify-center text-[#C6A16B] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg text-[#FFFFFF]">
                        {item.step}
                      </h3>
                      <p className="mt-1 text-sm text-[#E9DCC7]/70">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SIGNATURE DRINKS SPOTLIGHT */}
      <section className="py-24 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.26em] text-[#C6A16B]">
            House Icons
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl text-[#FFFFFF]">
            Signature Creations
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#E9DCC7]/75">
            Bespoke blends infused with spiced jaggery, Belgian couverture, and
            house-burnt salted caramel.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {signatureSelection.map((drink, index) => (
            <div
              key={drink.id}
              className="rounded-3xl p-6 bg-gradient-to-b from-[#302018]/65 to-[#17110E] border border-[#C6A16B]/25 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#C6A16B] mb-4">
                  <span>Signature 0{index + 1}</span>
                  <span>₹{drink.priceRupees}</span>
                </div>
                <div className="h-52 rounded-2xl overflow-hidden mb-5">
                  <img
                    src={index === 2 ? icedCoffeeImg : drink.image}
                    alt={drink.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-display text-2xl text-[#FFFFFF]">
                  {drink.name}
                </h3>
                <p className="mt-2.5 text-sm text-[#E9DCC7]/75 leading-relaxed">
                  {drink.description}
                </p>
              </div>
              <div className="mt-6">
                <Button to="/menu" variant="secondary" size="sm" className="w-full">
                  Order in Menu
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CAFE ATMOSPHERE */}
      <section className="relative py-28 overflow-hidden">
        <img
          src={cafeInteriorImg}
          alt="AARSA Cafe interior atmosphere"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#17110E] via-[#17110E]/85 to-[#17110E]/60" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-xl glass-panel rounded-3xl p-8 sm:p-11">
            <p className="text-xs uppercase tracking-[0.26em] text-[#C6A16B]">
              Cafe Atmosphere
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl text-[#FFFFFF]">
              Walnut, Brass &amp; Candlelit Calm
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#E9DCC7]/80 leading-relaxed">
              Designed for lingering conversations and solitary reflection alike,
              our flagship sanctuary pairs warm architectural timber with soft
              ambient acoustics and the comforting hum of steam.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <Button to="/contact" variant="primary" size="md">
                Plan Your Visit
              </Button>
              <Button to="/gallery" variant="secondary" size="md">
                Explore Gallery
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. IMAGE GALLERY PREVIEW */}
      <section className="py-24 px-6 sm:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#C6A16B]">
              Visual Journal
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl text-[#FFFFFF]">
              Moments at AARSA
            </h2>
          </div>
          <Button to="/gallery" variant="secondary" size="sm">
            Full Gallery <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {GALLERY_ITEMS.slice(0, 3).map((item) => (
            <Link
              key={item.id}
              to="/gallery"
              className="group relative h-80 rounded-3xl overflow-hidden border border-[#C6A16B]/20"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#17110E]/90 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A16B]">
                  {item.category}
                </span>
                <p className="font-display text-xl text-[#FFFFFF] mt-1">
                  {item.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. CUSTOMER TESTIMONIALS (CLEARLY LABELLED DEMO CONTENT) */}
      <section className="py-24 bg-[#120D0B] border-y border-[#302018]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#302018] border border-[#C6A16B]/30 text-[10px] uppercase tracking-[0.2em] text-[#C6A16B]">
              Sample Demo Guest Reviews
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl text-[#FFFFFF]">
              Words From Our Guests
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {DEMO_TESTIMONIALS.map((item) => (
              <blockquote
                key={item.id}
                className="rounded-3xl p-7 bg-[#17110E] border border-[#C6A16B]/20 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#C6A16B] mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-3.5 h-3.5 fill-[#C6A16B]"
                      />
                    ))}
                  </div>
                  <p className="font-editorial italic text-xl text-[#FFFFFF] leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>
                <footer className="mt-6 pt-4 border-t border-[#302018]">
                  <p className="text-sm font-medium text-[#E9DCC7]">
                    {item.guest}
                  </p>
                  <p className="text-xs text-[#C6A16B]/75">{item.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. NEWSLETTER SUBSCRIPTION INTERFACE */}
      <section className="py-24 px-6 sm:px-8 max-w-4xl mx-auto text-center">
        <div className="glass-panel rounded-3xl p-8 sm:p-14">
          <p className="text-xs uppercase tracking-[0.26em] text-[#C6A16B]">
            Private Roastery Dispatches
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl text-[#FFFFFF]">
            Receive Seasonal Micro-Lot Releases
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#E9DCC7]/75 max-w-xl mx-auto">
            Join our tasting journal for early invitations to cupping evenings
            and limited estate harvests.
          </p>

          {newsletterSuccess ? (
            <div className="mt-8 inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-emerald-950/50 border border-emerald-400/35 text-sm text-emerald-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Thank you! Your demo subscription has been noted.
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              className="mt-8 flex flex-col sm:flex-row items-center gap-3 max-w-lg mx-auto"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full flex-1 px-5 py-3.5 rounded-full bg-[#17110E]/90 border border-[#C6A16B]/30 text-sm text-[#FFFFFF] placeholder:text-[#E9DCC7]/40 focus:border-[#C6A16B] focus:outline-none"
              />
              <Button type="submit" variant="primary" className="w-full sm:w-auto">
                Subscribe
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
