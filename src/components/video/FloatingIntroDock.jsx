import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X, Maximize2, Film } from "lucide-react";
import { useIntroVideo } from "./introVideoContext";

export default function FloatingIntroDock() {
  const { pathname } = useLocation();
  const { isModalOpen, openModal, isDockMinimized, setIsDockMinimized } = useIntroVideo();
  const [pastHero, setPastHero] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const checkScroll = () => {
      // On Home, show fixed dock once the user scrolls past the hero video
      if (!isHome) {
        setPastHero(true);
        return;
      }
      setPastHero(window.scrollY > 480);
    };

    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true });
    return () => window.removeEventListener("scroll", checkScroll);
  }, [isHome]);

  const shouldShow = pastHero && !isModalOpen;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="fixed bottom-[max(1.1rem,env(safe-area-inset-bottom))] left-3.5 sm:bottom-6 sm:left-6 md:bottom-8 md:left-8 z-40"
        >
          {/* Mobile compact highlighted pill + Minimized desktop pill */}
          <div className={isDockMinimized ? "block" : "block sm:hidden"}>
            <button
              type="button"
              onClick={openModal}
              aria-label="Watch Kanishka Constructions intro video"
              className="group flex items-center gap-2.5 rounded-full bg-brand-navy/95 backdrop-blur-md border-2 border-brand-yellow/75 pl-2 pr-4 py-1.5 text-white shadow-lift hover:scale-105 active:scale-95 transition-transform"
            >
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-brand-yellow text-brand-navy shrink-0">
                <Play size={14} className="ml-0.5 fill-brand-navy" />
                <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-brand-navy" />
              </span>
              <span className="text-left leading-tight">
                <span className="block text-xs font-bold text-white">Company Intro</span>
                <span className="block text-[10px] font-semibold text-brand-yellow">
                  Watch 0:58
                </span>
              </span>
            </button>
          </div>

          {/* Desktop/Tablet Fixed Mini Video Card (when not minimized) */}
          {!isDockMinimized && (
            <div className="hidden sm:block w-56 md:w-64 rounded-2xl overflow-hidden bg-brand-navy border-2 border-brand-yellow/70 shadow-lift">
              <div className="flex items-center justify-between px-3 py-1.5 bg-brand-navy border-b border-white/10">
                <span className="flex items-center gap-1.5 text-[11px] font-bold text-brand-yellow">
                  <Film size={12} />
                  Company Intro
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={openModal}
                    aria-label="Open intro video full view"
                    className="p-1 rounded text-white/75 hover:text-brand-yellow transition-colors"
                  >
                    <Maximize2 size={12} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsDockMinimized(true)}
                    aria-label="Minimize intro video widget"
                    className="p-1 rounded text-white/75 hover:text-white transition-colors"
                  >
                    <X size={13} />
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={openModal}
                aria-label="Play Kanishka Constructions intro video with sound"
                className="relative block w-full aspect-video bg-black group cursor-pointer text-left"
              >
                <video
                  src="/intro.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent group-hover:bg-black/30 transition-colors" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-yellow/95 text-brand-navy shadow-soft group-hover:scale-110 transition-transform">
                    <Play size={16} className="ml-0.5 fill-brand-navy" />
                  </span>
                </span>
                <span className="absolute bottom-1.5 left-2.5 right-2.5 text-[10px] font-semibold text-white/95 truncate">
                  Click to watch with sound (0:58)
                </span>
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
