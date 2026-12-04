import { motion } from "framer-motion";
import { ArrowRight, Phone, MessageCircle, PlayCircle, Star } from "lucide-react";
import Container from "../ui/Container";
import Button from "../ui/Button";
import IntroVideoShowcase from "../video/IntroVideoShowcase";
import { useIntroVideo } from "../video/introVideoContext";
import { company } from "../../data/company";

export default function Hero() {
  const { openModal } = useIntroVideo();

  return (
    <section className="relative lg:min-h-[92vh] flex items-center overflow-hidden bg-brand-navy">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2000&q=80"
          alt="Construction site with crane at sunset representing Kanishka Constructions projects"
          className="h-full w-full object-cover opacity-35"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-brand-navy/85 to-brand-navy/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/95 via-brand-navy/75 to-brand-navy/55" />
      </div>

      <Container className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-24">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 sm:px-4 sm:py-2 mb-5 sm:mb-6 max-w-full"
            >
              <span className="flex -space-x-1 shrink-0">
                {[1, 2, 3].map((i) => (
                  <Star key={i} size={13} className="fill-brand-yellow text-brand-yellow" />
                ))}
              </span>
              <span className="text-white/90 text-[11px] sm:text-xs md:text-sm font-medium truncate">
                {company.yearsExperience}+ Years &middot; 15+ Projects Across Maharashtra
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[2.15rem] sm:text-5xl lg:text-[3.35rem] xl:text-[3.85rem] font-bold text-white leading-[1.1] text-balance"
            >
              Engineering Trust.
              <br />
              <span className="text-brand-yellow">Building Landmarks.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-4 sm:mt-6 text-sm sm:text-base lg:text-lg text-white/80 max-w-xl leading-relaxed"
            >
              Kanishka Constructions delivers residential, commercial, industrial construction
              and certified structural welding — backed by {company.yearsExperience}+ years of
              engineering precision and an unwavering commitment to quality.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 sm:mt-8 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
            >
              <Button to="/contact" size="lg" icon={ArrowRight} className="w-full sm:w-auto">
                Get Free Consultation
              </Button>
              <Button
                href={`https://wa.me/${company.whatsapp.replace("+", "")}?text=${encodeURIComponent(
                  "Hi Kanishka Constructions, I would like to enquire about your construction services."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlineLight"
                size="lg"
                icon={MessageCircle}
                className="w-full sm:w-auto"
              >
                WhatsApp Us
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-6 sm:mt-8 flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              <a
                href={`tel:${company.phoneRaw}`}
                className="flex items-center gap-2.5 text-white group"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-yellow text-brand-navy group-hover:scale-105 transition-transform shrink-0">
                  <Phone size={17} />
                </span>
                <span className="text-sm">
                  <span className="block text-white/60 text-xs leading-none mb-0.5">Call us anytime</span>
                  <span className="font-semibold">{company.phone}</span>
                </span>
              </a>

              <button
                type="button"
                className="flex items-center gap-2.5 text-white group"
                onClick={openModal}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-yellow/20 border border-brand-yellow/50 text-brand-yellow group-hover:bg-brand-yellow group-hover:text-brand-navy transition-colors shrink-0">
                  <PlayCircle size={18} />
                </span>
                <span className="text-sm font-semibold text-left">
                  <span className="block text-white/60 text-xs leading-none mb-0.5">0:58 Film</span>
                  <span>Watch Company Intro</span>
                </span>
              </button>
            </motion.div>
          </div>

          {/* Right Highlighted Intro Video Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="lg:col-span-6 min-w-0"
          >
            <IntroVideoShowcase variant="hero" />
          </motion.div>
        </div>
      </Container>

      <div className="hidden lg:block absolute bottom-6 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="h-9 w-5 rounded-full border-2 border-white/40 flex items-start justify-center p-1"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-yellow" />
        </motion.div>
      </div>
    </section>
  );
}
