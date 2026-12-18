import { useContext, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CalendarHeart, ChevronDown, Sparkles } from "lucide-react";
import { LanguageContext } from "../context/useLanguage";
import { weddingContent } from "../data/weddingData";
import { AlpanaDivider, CornerFiligree, MangalGhatCrest } from "./illustrations/BengaliMotifs";
import { HeroCountrysideScene } from "./illustrations/HeroCountrysideScene";

export function Hero() {
  const { lang } = useContext(LanguageContext);
  const t = weddingContent[lang].hero;

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 14]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="hero-section"
      style={{
        position: "relative",
        minHeight: "100svh",
        paddingTop: "4.9rem",
        paddingBottom: "2.75rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background:
          "radial-gradient(circle at 50% 18%, rgba(232, 180, 184, 0.34) 0%, rgba(249, 251, 249, 0.96) 58%, #F9FBF9 100%)",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-8%",
          left: "-10%",
          width: "380px",
          height: "380px",
          borderRadius: "999px",
          background: "radial-gradient(circle, rgba(232,180,184,0.28) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "5%",
          right: "-8%",
          width: "420px",
          height: "420px",
          borderRadius: "999px",
          background: "radial-gradient(circle, rgba(140,174,155,0.24) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div className="container-wide" style={{ position: "relative", zIndex: 10 }}>
        <motion.div
          style={{ y: textY }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
        >
          <div
            className="hero-text-frame"
            style={{
              maxWidth: "860px",
              marginInline: "auto",
              textAlign: "center",
              position: "relative",
              padding: "2rem 1.4rem 1.25rem",
            }}
          >
            <CornerFiligree
              className="hidden-xs"
              style={{ position: "absolute", top: 0, left: 0, width: 56, height: 56, opacity: 0.72 }}
            />
            <CornerFiligree
              className="hidden-xs"
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: 56,
                height: 56,
                opacity: 0.72,
                transform: "scaleX(-1)",
              }}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              style={{ display: "flex", justifyContent: "center", marginBottom: "0.4rem" }}
            >
              <MangalGhatCrest className="mangal-crest" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18 }}
              style={{ marginBottom: "0.65rem" }}
            >
              <span className="section-eyebrow">
                <Sparkles size={14} color="#C89D54" />
                <span>{t.eyebrow}</span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28 }}
              style={{
                fontFamily: "var(--font-serif-bn)",
                fontSize: "clamp(2.4rem, 6vw, 4.2rem)",
                fontWeight: 700,
                color: "#1E5B63",
                letterSpacing: "0.02em",
                lineHeight: 1.2,
              }}
            >
              {t.heading}
            </motion.h1>

            <AlpanaDivider className="hero-divider" />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.38 }}
              style={{
                display: "flex",
                flexWrap: "nowrap",
                alignItems: "center",
                justifyContent: "center",
                gap: "clamp(0.35rem, 1.4vw, 1.1rem)",
                marginTop: "0.6rem",
                whiteSpace: "nowrap",
              }}
            >
              <span
                className="font-serif-bn"
                style={{ fontSize: "clamp(0.98rem, 3.8vw, 2.75rem)", fontWeight: 600, color: "#134047" }}
              >
                {t.groomName}
              </span>
              <span
                className="font-serif-bn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "clamp(1.45rem, 4vw, 2.4rem)",
                  height: "clamp(1.45rem, 4vw, 2.4rem)",
                  borderRadius: "999px",
                  border: "1px solid rgba(200, 157, 84, 0.78)",
                  background: "rgba(232, 180, 184, 0.34)",
                  fontSize: "clamp(0.8rem, 2.1vw, 1.15rem)",
                  color: "#1E5B63",
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                {t.conjunction}
              </span>
              <span
                className="font-serif-bn"
                style={{ fontSize: "clamp(0.98rem, 3.8vw, 2.75rem)", fontWeight: 600, color: "#134047" }}
              >
                {t.brideName}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.48 }}
              style={{
                marginTop: "1rem",
                fontSize: "clamp(1rem, 2.2vw, 1.18rem)",
                color: "#4B6569",
                maxWidth: "640px",
                marginInline: "auto",
                lineHeight: 1.8,
              }}
            >
              {t.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.58 }}
              style={{
                marginTop: "1.35rem",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "0.6rem",
              }}
            >
              <motion.button
                type="button"
                onClick={() => scrollToSection("venue")}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="font-serif-bn"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: "0.55rem",
                  padding: "0.78rem 1.75rem",
                  borderRadius: "999px",
                  background: "linear-gradient(135deg, #1E5B63 0%, #134047 100%)",
                  color: "#F9FBF9",
                  border: "2px solid #C89D54",
                  boxShadow: "0 14px 32px -8px rgba(30, 91, 99, 0.36), 0 0 0 4px rgba(200, 157, 84, 0.18)",
                  fontSize: "clamp(1.04rem, 2.4vw, 1.28rem)",
                  fontWeight: 700,
                }}
              >
                <CalendarHeart size={20} color="#E7CFA0" />
                <span>{t.primaryDateCta}</span>
              </motion.button>

              <span
                style={{
                  fontSize: "0.88rem",
                  color: "#577074",
                  background: "rgba(255, 255, 255, 0.85)",
                  border: "1px solid rgba(200, 157, 84, 0.42)",
                  padding: "0.25rem 0.95rem",
                  borderRadius: "999px",
                }}
              >
                {t.secondaryDateNote}
              </span>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          style={{ y: sceneY, maxWidth: "1000px", marginInline: "auto", marginTop: "0.5rem", position: "relative" }}
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
        >
          <HeroCountrysideScene className="hero-illustration-svg" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.05, duration: 0.8 }}
          style={{ display: "flex", justifyContent: "center", marginTop: "0.5rem" }}
        >
          <motion.button
            type="button"
            onClick={() => scrollToSection("story")}
            aria-label={t.scrollHint}
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            style={{
              display: "inline-flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.2rem",
              background: "transparent",
              border: "none",
              color: "#1E5B63",
              fontSize: "0.85rem",
              fontWeight: 500,
              padding: "0.5rem 1rem",
            }}
          >
            <span>{t.scrollHint}</span>
            <ChevronDown size={20} color="#C89D54" />
          </motion.button>
        </motion.div>
      </div>

      <style>{`
        .mangal-crest {
          width: 72px;
          height: 66px;
        }
        .hero-divider {
          margin-block: 0.45rem;
          width: min(280px, 78%);
        }
        .hero-illustration-svg {
          width: 100%;
          height: auto;
          border-radius: 28px;
        }
        @media (max-width: 640px) {
          .hero-section {
            min-height: auto !important;
            padding-top: 4.5rem !important;
            padding-bottom: 2rem !important;
          }
          .hero-text-frame {
            padding: 1.35rem 0.5rem 1rem !important;
          }
          .hidden-xs {
            display: none !important;
          }
          .mangal-crest {
            width: 56px !important;
            height: 52px !important;
          }
          .hero-illustration-svg {
            border-radius: 18px;
          }
        }
      `}</style>
    </section>
  );
}
