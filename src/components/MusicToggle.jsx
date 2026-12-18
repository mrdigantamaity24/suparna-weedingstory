import { useContext, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import weddingMusic from "../assets/wedding-music.mp3";
import { LanguageContext } from "../context/useLanguage";
import { weddingContent } from "../data/weddingData";

export function MusicToggle({ scrolled = false }) {
  const { lang } = useContext(LanguageContext);
  const t = weddingContent[lang].nav;

  const audioRef = useRef(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(weddingMusic);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0.75;
    audioRef.current = audio;

    const onEnded = () => setIsPlaying(false);
    const onPause = () => setIsPlaying(false);
    const onPlay = () => setIsPlaying(true);

    audio.addEventListener("ended", onEnded);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("play", onPlay);

    const interactionEvents = ["pointerdown", "touchstart", "keydown"];

    const removeInteractionListeners = () => {
      interactionEvents.forEach((evt) => {
        window.removeEventListener(evt, tryPlayOnInteraction);
      });
    };

    const tryPlayOnInteraction = async () => {
      if (userPausedRef.current || !audioRef.current) {
        removeInteractionListeners();
        return;
      }
      try {
        await audioRef.current.play();
        setIsPlaying(true);
        removeInteractionListeners();
      } catch {
        // Keep waiting for a qualifying user gesture
      }
    };

    // Attempt autoplay immediately on site load; fall back to first interaction if blocked
    (async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        interactionEvents.forEach((evt) => {
          window.addEventListener(evt, tryPlayOnInteraction, { passive: true });
        });
      }
    })();

    return () => {
      removeInteractionListeners();
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("play", onPlay);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  const handleToggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <button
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
  );
}
