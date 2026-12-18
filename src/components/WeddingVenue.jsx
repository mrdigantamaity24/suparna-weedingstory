import { useContext } from "react";
import { motion } from "framer-motion";
import { CalendarCheck2, Home, MapPin, Navigation, Sparkles } from "lucide-react";
import { LanguageContext } from "../context/useLanguage";
import { MAP_DIRECTIONS_URL, weddingContent } from "../data/weddingData";
import { AlpanaDivider, CornerFiligree } from "./illustrations/BengaliMotifs";
import { BengaliHouseReception } from "./illustrations/BengaliHouseReception";

const FLOATING_FLOWERS = [
  { left: "8%", top: "14%", delay: 0 },
  { left: "88%", top: "18%", delay: 1.1 },
  { left: "12%", top: "82%", delay: 0.6 },
  { left: "90%", top: "76%", delay: 1.6 },
];

export function WeddingVenue() {
  const { lang } = useContext(LanguageContext);
  const t = weddingContent[lang].venue;

  return (
    <section
      id="venue"
      className="section-pad"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(165deg, #541B29 0%, #762B3D 48%, #5D1F2E 100%)",
        color: "#FFF8ED",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(circle at 20% 20%, rgba(197, 164, 109, 0.22) 0%, transparent 45%), radial-gradient(circle at 82% 78%, rgba(217, 160, 164, 0.2) 0%, transparent 46%)",
        }}
      />

      {FLOATING_FLOWERS.map((fl, idx) => (
        <motion.div
          key={idx}
          aria-hidden="true"
          animate={{ y: [0, -12, 0], rotate: [0, 15, 0], opacity: [0.35, 0.72, 0.35] }}
          transition={{ duration: 4.5 + idx * 0.5, repeat: Infinity, delay: fl.delay, ease: "easeInOut" }}
          style={{ position: "absolute", left: fl.left, top: fl.top, pointerEvents: "none" }}
        >
          <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="7" r="4" fill="#E5CFA4" fillOpacity="0.45" />
            <circle cx="21" cy="14" r="4" fill="#D9A0A4" fillOpacity="0.45" />
            <circle cx="14" cy="21" r="4" fill="#E5CFA4" fillOpacity="0.45" />
            <circle cx="7" cy="14" r="4" fill="#D9A0A4" fillOpacity="0.45" />
            <circle cx="14" cy="14" r="2.8" fill="#FFF8ED" fillOpacity="0.7" />
          </svg>
        </motion.div>
      ))}

      <div className="container-wide" style={{ position: "relative", zIndex: 5 }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55 }}
          style={{ textAlign: "center", marginBottom: "2.5rem" }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.38rem 1.15rem",
              borderRadius: "999px",
              background: "rgba(197, 164, 109, 0.18)",
              border: "1px solid rgba(229, 207, 164, 0.55)",
              color: "#F6E2BA",
              fontSize: "0.88rem",
              fontWeight: 600,
              letterSpacing: "0.05em",
            }}
          >
            <Sparkles size={14} color="#E7C88B" />
            <span>{t.eyebrow}</span>
          </span>
          <h2
            style={{
              fontSize: "clamp(2.15rem, 4.8vw, 3.35rem)",
              fontWeight: 700,
              color: "#FFF8ED",
              marginTop: "0.85rem",
              lineHeight: 1.28,
            }}
          >
            {t.heading}
          </h2>
          <AlpanaDivider color="#E5CFA4" accent="#F3D8C7" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="reception-royal-card"
        >
          <CornerFiligree color="#E5CFA4" style={{ position: "absolute", top: 14, left: 14, width: 54, height: 54, opacity: 0.78 }} />
          <CornerFiligree
            color="#E5CFA4"
            style={{ position: "absolute", top: 14, right: 14, width: 54, height: 54, opacity: 0.78, transform: "scaleX(-1)" }}
          />
          <CornerFiligree
            color="#E5CFA4"
            style={{ position: "absolute", bottom: 14, left: 14, width: 54, height: 54, opacity: 0.78, transform: "scaleY(-1)" }}
          />
          <CornerFiligree
            color="#E5CFA4"
            style={{
              position: "absolute",
              bottom: 14,
              right: 14,
              width: 54,
              height: 54,
              opacity: 0.78,
              transform: "scale(-1, -1)",
            }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="reception-date-banner"
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
                color: "#E8CC93",
                fontSize: "0.95rem",
                fontWeight: 600,
              }}
            >
              <CalendarCheck2 size={18} />
              <span>{t.dateBannerLabel}</span>
            </div>
            <div className="reception-date-big font-serif-bn">{t.dateBannerValue}</div>
          </motion.div>

          <div className="reception-content-grid">
            <motion.div
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.4 }}
              className="reception-illustration-wrap"
            >
              <BengaliHouseReception className="reception-house-svg" />
            </motion.div>

            <div className="reception-details-box">
              <div className="venue-badge">
                <Home size={18} color="#762B3D" />
                <span>{t.venueBadge}</span>
              </div>

              <h3 className="venue-title">{t.venueName}</h3>

              <div className="address-block">
                <MapPin size={21} color="#C5A46D" style={{ flexShrink: 0, marginTop: "0.2rem" }} />
                <div>
                  <div style={{ fontSize: "0.84rem", color: "#8A5D65", fontWeight: 600, marginBottom: "0.2rem" }}>
                    {t.addressLabel}
                  </div>
                  <p className="address-text">{t.fullAddress}</p>
                </div>
              </div>

              <p style={{ marginTop: "1rem", fontSize: "0.92rem", color: "#6E5056", lineHeight: 1.7 }}>
                {t.hospitalityNote}
              </p>

              <div style={{ marginTop: "1.4rem" }}>
                <motion.a
                  href={MAP_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="map-cta-button font-serif-bn"
                >
                  <Navigation size={18} />
                  <span>{t.mapButton}</span>
                </motion.a>
              </div>
            </div>
          </div>

          <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.85rem", color: "rgba(255, 248, 237, 0.72)" }}>
            {t.secondaryQuietNote}
          </p>
        </motion.div>
      </div>

      <style>{`
        .reception-royal-card {
          position: relative;
          background: linear-gradient(155deg, rgba(64, 19, 30, 0.92) 0%, rgba(92, 29, 45, 0.96) 100%);
          border: 1.5px solid rgba(197, 164, 109, 0.72);
          border-radius: 30px;
          padding: 2.6rem 2.4rem;
          box-shadow: var(--shadow-royal);
        }
        .reception-royal-card::after {
          content: "";
          position: absolute;
          inset: 10px;
          border-radius: 22px;
          border: 1px dashed rgba(229, 207, 164, 0.38);
          pointer-events: none;
        }
        .reception-date-banner {
          text-align: center;
          padding: 1.15rem 1.5rem;
          border-radius: 20px;
          background: linear-gradient(135deg, rgba(197, 164, 109, 0.16), rgba(217, 160, 164, 0.1));
          border: 1px solid rgba(229, 207, 164, 0.45);
          max-width: 680px;
          margin-inline: auto;
          margin-bottom: 2.2rem;
        }
        .reception-date-big {
          font-size: clamp(2rem, 4.8vw, 3.15rem);
          font-weight: 700;
          color: #FFF8ED;
          line-height: 1.24;
          margin-top: 0.35rem;
        }
        .reception-content-grid {
          display: grid;
          grid-template-columns: 1.18fr 0.95fr;
          gap: 2.25rem;
          align-items: center;
          position: relative;
          z-index: 2;
        }
        .reception-illustration-wrap {
          border-radius: 22px;
          overflow: hidden;
          border: 1.5px solid rgba(197, 164, 109, 0.52);
          box-shadow: 0 20px 44px -12px rgba(24, 5, 10, 0.55);
        }
        .reception-house-svg {
          width: 100%;
          height: auto;
        }
        .reception-details-box {
          background: linear-gradient(155deg, rgba(255, 250, 240, 0.96) 0%, rgba(249, 238, 222, 0.94) 100%);
          color: #3E1F27;
          border-radius: 24px;
          border: 1.5px solid #C5A46D;
          padding: 2rem 1.8rem;
          box-shadow: 0 20px 42px -14px rgba(28, 6, 12, 0.5);
        }
        .venue-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.85rem;
          font-weight: 700;
          color: #762B3D;
          background: rgba(243, 216, 199, 0.55);
          border: 1px solid rgba(197, 164, 109, 0.45);
          padding: 0.28rem 0.95rem;
          border-radius: 999px;
          margin-bottom: 0.85rem;
        }
        .venue-title {
          font-size: clamp(1.5rem, 3.2vw, 2.05rem);
          font-weight: 700;
          color: #762B3D;
          line-height: 1.3;
        }
        .address-block {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          margin-top: 1.15rem;
          padding: 1rem 1.1rem;
          border-radius: 16px;
          background: rgba(255, 253, 249, 0.85);
          border: 1px dashed rgba(197, 164, 109, 0.55);
        }
        .address-text {
          font-size: 1.02rem;
          font-weight: 500;
          color: #4A3237;
          line-height: 1.65;
        }
        .map-cta-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          width: 100%;
          padding: 0.92rem 1.5rem;
          border-radius: 999px;
          background: linear-gradient(135deg, #762B3D 0%, #541B29 100%);
          color: #FFF8ED;
          border: 1.5px solid #C5A46D;
          font-size: 1.04rem;
          font-weight: 700;
          box-shadow: 0 12px 26px -8px rgba(118, 43, 61, 0.45);
        }
        @media (max-width: 900px) {
          .reception-royal-card {
            padding: 2rem 1.35rem;
          }
          .reception-content-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }
        @media (max-width: 480px) {
          .reception-royal-card {
            padding: 1.65rem 0.95rem;
            border-radius: 22px;
          }
          .reception-details-box {
            padding: 1.45rem 1.15rem;
          }
          .address-block {
            padding: 0.85rem 0.85rem;
          }
          .address-text {
            font-size: 0.95rem;
          }
        }
      `}</style>
    </section>
  );
}
