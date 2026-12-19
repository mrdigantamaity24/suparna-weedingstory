import { useContext, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Music, Volume2, VolumeX } from "lucide-react";
import weddingMusic from "../assets/wedding-music.mp3";
import { LanguageContext } from "../context/useLanguage";
import { weddingContent } from "../data/weddingData";
import { AlpanaDivider, CornerFiligree, MangalGhatCrest } from "./illustrations/BengaliMotifs";

export function MusicToggle({ scrolled = false }) {
  const { lang } = useContext(LanguageContext);
  const t = weddingContent[lang].nav;
  const entrance = weddingContent[lang].entrance;

  const audioRef = useRef(null);
  const btnRef = useRef(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showEntranceGate, setShowEntranceGate] = useState(false);

  useEffect(() => {
    const audio = new Audio(weddingMusic);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.75;
    audioRef.current = audio;

    const interactionEvents = ["pointerdown", "touchstart", "click", "keydown"];

    const removeInteractionListeners = () => {
      interactionEvents.forEach((evt) => {
        window.removeEventListener(evt, tryPlayOnInteraction, true);
      });
    };

    const tryPlayOnInteraction = (event) => {
      if (btnRef.current && event?.target && btnRef.current.contains(event.target)) {
        return;
      }
      if (userPausedRef.current || !audioRef.current) {
        removeInteractionListeners();
        return;
      }
      const playPromise = audioRef.current.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setShowEntranceGate(false);
            removeInteractionListeners();
          })
          .catch(() => {
            // Keep waiting for a qualifying user gesture
          });
      }
    };

    const onPlay = () => {
      setIsPlaying(true);
      setShowEntranceGate(false);
      removeInteractionListeners();
    };

    const onPause = () => {
      setIsPlaying(false);
    };

    const onEnded = () => {
      if (!userPausedRef.current && audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        setIsPlaying(false);
      }
    };

    const onVisibilityChange = () => {
      if (
        document.visibilityState === "visible" &&
        !userPausedRef.current &&
        audioRef.current &&
        audioRef.current.paused
      ) {
        audioRef.current.play().catch(() => {});
      }
    };

    audio.addEventListener("ended", onEnded);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("play", onPlay);
    document.addEventListener("visibilitychange", onVisibilityChange);

    const initialPlay = audio.play();
    if (initialPlay && typeof initialPlay.then === "function") {
      initialPlay
        .then(() => {
          setIsPlaying(true);
          setShowEntranceGate(false);
        })
        .catch(() => {
          if (!userPausedRef.current) {
            setShowEntranceGate(true);
            interactionEvents.forEach((evt) => {
              window.addEventListener(evt, tryPlayOnInteraction, { capture: true, passive: true });
            });
          }
        });
    }

    return () => {
      removeInteractionListeners();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("play", onPlay);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  const handleOpenWithMusic = () => {
    const audio = audioRef.current;
    userPausedRef.current = false;
    setShowEntranceGate(false);
    if (!audio) return;

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleSkipMusic = (e) => {
    e.stopPropagation();
    userPausedRef.current = true;
    setShowEntranceGate(false);
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  };

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      setShowEntranceGate(false);
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }
  };

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        onClick={handleToggle}
        className="music-toggle-btn"
        aria-pressed={isPlaying}
        aria-label={isPlaying ? t.musicPlaying : t.musicIdle}
        title={isPlaying ? t.musicPlaying : t.musicIdle}
        style={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.4rem",
          padding: "0.42rem 0.78rem",
          borderRadius: "999px",
          fontSize: "0.82rem",
          fontWeight: 500,
          whiteSpace: "nowrap",
          border: `1px solid ${scrolled ? "rgba(118, 43, 61, 0.25)" : "rgba(197, 164, 109, 0.55)"}`,
          background: isPlaying
            ? "rgba(118, 43, 61, 0.92)"
            : scrolled
              ? "rgba(255, 248, 237, 0.92)"
              : "rgba(255, 248, 237, 0.78)",
          color: isPlaying ? "#FFF8ED" : "#762B3D",
          backdropFilter: "blur(8px)",
          transition: "all 0.28s ease",
          boxShadow: isPlaying ? "0 6px 18px rgba(118, 43, 61, 0.25)" : "none",
        }}
      >
        {isPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
        <span className="music-label-text">{isPlaying ? t.musicPlaying : t.musicIdle}</span>
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {showEntranceGate && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={entrance.heading}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                onClick={handleOpenWithMusic}
                style={{
                  position: "fixed",
                  inset: 0,
                  zIndex: 999,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "1.25rem",
                  background:
                    "radial-gradient(circle at 50% 40%, rgba(255, 248, 237, 0.92) 0%, rgba(249, 239, 224, 0.95) 55%, rgba(84, 27, 41, 0.28) 100%)",
                  backdropFilter: "blur(12px)",
                  WebkitBackdropFilter: "blur(12px)",
                  cursor: "pointer",
                }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.03, y: -10 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="parchment-card"
                  style={{
                    width: "min(480px, 100%)",
                    padding: "clamp(1.75rem, 4vw, 2.75rem) clamp(1.25rem, 3.5vw, 2.25rem)",
                    textAlign: "center",
                    boxShadow: "0 28px 70px -16px rgba(64, 18, 30, 0.35)",
                  }}
                >
                  <CornerFiligree style={{ position: "absolute", top: 12, left: 12, width: 42, height: 42, opacity: 0.7 }} />
                  <CornerFiligree
                    style={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      width: 42,
                      height: 42,
                      opacity: 0.7,
                      transform: "scaleX(-1)",
                    }}
                  />
                  <CornerFiligree
                    style={{
                      position: "absolute",
                      bottom: 12,
                      left: 12,
                      width: 42,
                      height: 42,
                      opacity: 0.7,
                      transform: "scaleY(-1)",
                    }}
                  />
                  <CornerFiligree
                    style={{
                      position: "absolute",
                      bottom: 12,
                      right: 12,
                      width: 42,
                      height: 42,
                      opacity: 0.7,
                      transform: "scale(-1, -1)",
                    }}
                  />

                  <div style={{ display: "flex", justifyContent: "center", marginBottom: "0.5rem" }}>
                    <MangalGhatCrest style={{ width: 70, height: 64 }} />
                  </div>

                  <p style={{ fontSize: "0.86rem", fontWeight: 600, color: "#762B3D", letterSpacing: "0.03em" }}>
                    {entrance.eyebrow}
                  </p>

                  <h2
                    className="font-serif-bn"
                    style={{
                      marginTop: "0.45rem",
                      fontSize: "clamp(1.55rem, 4.5vw, 2.15rem)",
                      fontWeight: 700,
                      color: "#541B29",
                      lineHeight: 1.28,
                    }}
                  >
                    {entrance.heading}
                  </h2>

                  <AlpanaDivider style={{ width: "min(200px, 72%)", marginBlock: "0.55rem" }} />

                  <p style={{ fontSize: "0.94rem", color: "#6E5056", marginBottom: "1.45rem" }}>
                    {entrance.datePlace}
                  </p>

                  <motion.button
                    type="button"
                    whileHover={{ y: -2, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenWithMusic();
                    }}
                    className="font-serif-bn"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.55rem",
                      padding: "0.85rem 1.8rem",
                      borderRadius: "999px",
                      background: "linear-gradient(135deg, #762B3D 0%, #541B29 100%)",
                      color: "#FFF8ED",
                      border: "1.5px solid #C5A46D",
                      fontSize: "1.05rem",
                      fontWeight: 700,
                      boxShadow: "0 14px 30px -8px rgba(118, 43, 61, 0.48)",
                    }}
                  >
                    <Music size={17} color="#E7C88B" />
                    <span>{entrance.openButton}</span>
                  </motion.button>

                  <p style={{ marginTop: "0.85rem", fontSize: "0.8rem", color: "#72555B" }}>
                    {entrance.hint}
                  </p>

                  <button
                    type="button"
                    onClick={handleSkipMusic}
                    style={{
                      marginTop: "0.65rem",
                      background: "transparent",
                      border: "none",
                      color: "#8A5D65",
                      fontSize: "0.8rem",
                      textDecoration: "underline",
                      padding: "0.25rem 0.5rem",
                    }}
                  >
                    {entrance.skip}
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
