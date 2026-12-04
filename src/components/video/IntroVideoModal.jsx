import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Phone, ArrowRight, Film } from "lucide-react";
import { Link } from "react-router-dom";
import { company } from "../../data/company";

export default function IntroVideoModal({ isOpen, onClose }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.currentTime = 0;
      videoEl.muted = false;
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Fallback to muted autoplay if browser blocks unmuted play
          videoEl.muted = true;
          videoEl.play().catch(() => {});
        });
      }
    }

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      if (videoEl) videoEl.pause();
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[110] bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Kanishka Constructions Introduction Video"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24 }}
            className="relative w-full max-w-4xl rounded-2xl bg-brand-navy border border-brand-yellow/40 shadow-lift overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5 sm:py-3.5 border-b border-white/10 bg-brand-navy">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-yellow text-brand-navy">
                  <Film size={16} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-white truncate">
                    {company.shortName} — Official Introduction
                  </p>
                  <p className="text-[11px] text-brand-yellow truncate">
                    Civil Construction, Structural Steel &amp; Certified Welding
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close intro video"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-brand-yellow hover:text-brand-navy transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* 16:9 Responsive Video */}
            <div className="relative bg-black aspect-video w-full max-h-[70dvh]">
              <video
                ref={videoRef}
                src="/intro.mp4"
                controls
                playsInline
                preload="metadata"
                className="h-full w-full object-contain"
              >
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Modal Footer CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 px-4 py-3 sm:px-5 sm:py-3.5 bg-brand-navy-light border-t border-white/10">
              <p className="text-xs text-white/75 text-center sm:text-left">
                Planning a residential, commercial, or welding project?
              </p>
              <div className="flex items-center gap-2 sm:gap-3">
                <a
                  href={`tel:${company.phoneRaw}`}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/20 text-xs font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap"
                >
                  <Phone size={14} className="text-brand-yellow" />
                  Call Now
                </a>
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-brand-yellow text-brand-navy text-xs font-bold hover:bg-brand-yellow-dark transition-colors whitespace-nowrap"
                >
                  Get Free Quote
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
