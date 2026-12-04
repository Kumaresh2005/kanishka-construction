import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize2, Sparkles } from "lucide-react";
import { useIntroVideo } from "./introVideoContext";
import { cn } from "../../utils/helpers";

export default function IntroVideoShowcase({
  variant = "hero",
  className = "",
}) {
  const videoRef = useRef(null);
  const { isModalOpen, openModal } = useIntroVideo();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  // Pause inline preview while theater modal is open so audio never overlaps
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (isModalOpen && !el.paused) {
      el.pause();
    }
  }, [isModalOpen]);

  const togglePlay = (e) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
    if (el.paused) {
      el.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el || !el.duration) return;
    setProgress((el.currentTime / el.duration) * 100);
  };

  const handleExpand = (e) => {
    e.stopPropagation();
    const el = videoRef.current;
    if (el && !el.paused) {
      el.pause();
      setIsPlaying(false);
    }
    openModal();
  };

  const isDarkSurface = variant === "hero";

  return (
    <div className={cn("relative w-full", className)}>
      {/* Highlighted ambient glow */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute -inset-2 sm:-inset-3 rounded-3xl blur-xl pointer-events-none",
          isDarkSurface
            ? "bg-gradient-to-tr from-brand-yellow/35 via-brand-blue-light/20 to-brand-yellow/25 opacity-80"
            : "bg-gradient-to-tr from-brand-yellow/25 via-brand-navy/10 to-brand-yellow/20 opacity-70"
        )}
      />

      <div
        className={cn(
          "relative rounded-2xl overflow-hidden shadow-lift border-2 border-brand-yellow/60",
          isDarkSurface ? "bg-brand-navy/95" : "bg-brand-navy"
        )}
      >
        {/* Top Highlighted Header Strip */}
        <div className="flex items-center justify-between gap-2 px-3.5 py-2 sm:px-4 sm:py-2.5 bg-brand-navy border-b border-white/10">
          <div className="flex items-center gap-2 min-w-0">
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-yellow opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-yellow" />
            </span>
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-brand-yellow truncate">
              Company Intro Film
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/80 bg-white/10 px-2.5 py-0.5 rounded-full shrink-0">
            <Sparkles size={11} className="text-brand-yellow" />
            0:58
          </span>
        </div>

        {/* 16:9 Video Frame */}
        <div
          className="relative aspect-video bg-black group cursor-pointer"
          onClick={handleExpand}
        >
          <video
            ref={videoRef}
            src="/intro.mp4"
            autoPlay
            muted={isMuted}
            loop
            playsInline
            preload="metadata"
            onTimeUpdate={handleTimeUpdate}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            className="h-full w-full object-cover"
          />

          {/* Subtle vignette for control legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none" />

          {/* Center play badge when paused */}
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-brand-yellow text-brand-navy shadow-lift">
                <Play size={24} className="ml-0.5 fill-brand-navy" />
              </span>
            </div>
          )}

          {/* Top-right Sound Toggle */}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute intro video" : "Mute intro video"}
            className={cn(
              "absolute top-2.5 right-2.5 sm:top-3 sm:right-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold shadow-soft transition-all",
              isMuted
                ? "bg-brand-yellow text-brand-navy hover:bg-brand-yellow-dark"
                : "bg-black/70 text-white border border-white/20 hover:bg-black/90"
            )}
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
            <span>{isMuted ? "Tap for Sound" : "Sound On"}</span>
          </button>

          {/* Bottom Overlay Controls */}
          <div className="absolute inset-x-0 bottom-0 px-3 pb-2.5 pt-6 sm:px-4 sm:pb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause intro video" : "Play intro video"}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-md text-white border border-white/20 hover:bg-brand-yellow hover:text-brand-navy transition-colors"
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
              </button>
              <span className="text-[11px] sm:text-xs font-medium text-white/90 drop-shadow">
                Kanishka Constructions Overview
              </span>
            </div>

            <button
              type="button"
              onClick={handleExpand}
              aria-label="Watch intro video in full screen modal"
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-white/15 backdrop-blur-md text-white text-[11px] sm:text-xs font-semibold border border-white/20 hover:bg-brand-yellow hover:text-brand-navy transition-colors"
            >
              <Maximize2 size={13} />
              <span className="hidden xs:inline sm:inline">Expand</span>
            </button>
          </div>

          {/* Progress Bar */}
          <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
            <div
              className="h-full bg-brand-yellow transition-[width] duration-150"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Bottom Caption Strip */}
        <div className="px-3.5 py-2.5 sm:px-4 bg-brand-navy-light/90 flex items-center justify-between gap-2 text-[11px] sm:text-xs text-white/80">
          <span className="truncate">
            Civil Works &bull; Certified Welding &bull; Steel Fabrication
          </span>
          <button
            type="button"
            onClick={openModal}
            className="shrink-0 font-bold text-brand-yellow hover:underline"
          >
            Watch Fullscreen &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}
