import { motion } from 'framer-motion';
import { Flame, Compass, Award, Coffee } from 'lucide-react';
import { Button } from '../components/Button';
import craftsmanshipImg from '../assets/images/coffee-craftsmanship.jpg';
import cafeInteriorImg from '../assets/images/cafe-interior.jpg';
import signatureLatteImg from '../assets/images/signature-latte.jpg';

const PILLARS = [
  {
    icon: Compass,
    title: 'Single-Origin Provenance',
    description:
      'Every lot is traced to high-elevation estates harvested at peak cherry ripeness, celebrating terroir from Chikmagalur highlands to Ethiopian heirloom terraces.',
  },
  {
    icon: Flame,
    title: 'Precision Micro-Roasting',
    description:
      'Small-batch drum roasting tailored to each bean density, unlocking notes of dark cacao, toasted hazelnut, bergamot, and caramelized raw sugar.',
  },
  {
    icon: Coffee,
    title: 'Ritualized Extraction',
    description:
      'Temperature-profiled espresso, custom mineral-balanced water, and measured pour-over cadence ensure velvet crema and luminous clarity in every cup.',
  },
  {
    icon: Award,
    title: 'Quiet Luxury Hospitality',
    description:
      'AARSA spaces are composed with dark walnut, brushed brass, and unhurried warmth—designed so your morning ritual feels restorative and timeless.',
  },
];

export function About() {
  return (
    <div className="pt-28 pb-24 bg-[#17110E] min-h-screen">
      {/* Editorial Hero */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="text-xs uppercase tracking-[0.26em] text-[#C6A16B]">
            Our Story &amp; Philosophy
          </p>
          <h1 className="mt-4 font-display text-4xl sm:text-6xl text-[#FFFFFF] leading-tight">
            Where Craftsmanship Meets Quiet Luxury.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#E9DCC7]/75 leading-relaxed">
            AARSA was born from a singular conviction: coffee is never merely a
            beverage—it is an intimate pause in time. Every cup carries the
            memory of mist-covered ridges, patient roasting, and the gentle art
            of hospitality.
          </p>
        </motion.div>

        {/* Hero Visual Split */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-[#C6A16B]/20 shadow-2xl">
            <img
              src={craftsmanshipImg}
              alt="Freshly roasted coffee beans and copper pour-over kettle at AARSA"
              className="w-full h-[420px] sm:h-[500px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#17110E]/85 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#C6A16B]">
                The Roasting Atelier
              </span>
              <p className="font-editorial italic text-2xl text-[#FFFFFF] mt-1">
                “Slow heat, calibrated patience, unforgettable aroma.”
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel rounded-3xl p-7">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C6A16B]">
                01 / The Bean
              </span>
              <h2 className="mt-2 font-display text-2xl text-[#FFFFFF]">
                Curated Micro-Lots
              </h2>
              <p className="mt-3 text-sm text-[#E9DCC7]/75 leading-relaxed">
                We partner selectively with high-altitude growers who prioritize
                shade-grown biodiversity and sun-dried fermentation. Less than 2%
                of seasonal harvests meet our cupping threshold.
              </p>
            </div>

            <div className="glass-panel rounded-3xl p-7">
              <span className="text-xs uppercase tracking-[0.2em] text-[#C6A16B]">
                02 / The Experience
              </span>
              <h2 className="mt-2 font-display text-2xl text-[#FFFFFF]">
                Designed for Presence
              </h2>
              <p className="mt-3 text-sm text-[#E9DCC7]/75 leading-relaxed">
                From weighted stoneware cups that retain ideal warmth to
                hand-poured microfoam art, every sensory detail is orchestrated
                for serenity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Four Pillars */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mt-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.24em] text-[#C6A16B]">
            The AARSA Standard
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl text-[#FFFFFF]">
            Four Pillars of Every Pour
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-3xl bg-[#302018]/45 border border-[#C6A16B]/20 p-7 hover:border-[#C6A16B]/50 transition"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#17110E] border border-[#C6A16B]/30 flex items-center justify-center text-[#C6A16B]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="mt-5 font-display text-xl text-[#FFFFFF]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-[#E9DCC7]/70 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Atmosphere & Call to Action */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 mt-24">
        <div className="rounded-3xl overflow-hidden border border-[#C6A16B]/25 bg-[#302018]/40 grid grid-cols-1 lg:grid-cols-2">
          <div className="relative min-h-[340px]">
            <img
              src={cafeInteriorImg}
              alt="AARSA Cafe interior with walnut counter and brass espresso bar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-8 sm:p-12 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <img
                src={signatureLatteImg}
                alt="Signature latte craft"
                className="w-12 h-12 rounded-full object-cover border border-[#C6A16B]/40"
              />
              <span className="text-xs uppercase tracking-[0.2em] text-[#C6A16B]">
                Experience AARSA
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl text-[#FFFFFF]">
              Taste the Story in Every Cup.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#E9DCC7]/75 leading-relaxed">
              Whether you join us beneath the amber pendants of our cafe bar or
              order our signature creations to your doorstep, every brew carries
              our uncompromising dedication.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/menu" variant="primary">
                Explore Our Menu
              </Button>
              <Button to="/contact" variant="secondary">
                Visit the Cafe
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
