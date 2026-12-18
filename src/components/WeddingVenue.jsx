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
        background: "linear-gradient(165deg, #E8F2EF 0%, #F9FBF9 52%, #F8EAEB 100%)",
        color: "#1D363A",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(circle at 20% 20%, rgba(200, 157, 84, 0.16) 0%, transparent 45%), radial-gradient(circle at 82% 78%, rgba(232, 180, 184, 0.28) 0%, transparent 46%)",
        }}
      />

      {FLOATING_FLOWERS.map((fl, idx) => (
        <motion.div
          key={idx}
          aria-hidden="true"
          animate={{ y: [0, -12, 0], rotate: [0, 15, 0], opacity: [0.45, 0.85, 0.45] }}
          transition={{ duration: 4.5 + idx * 0.5, repeat: Infinity, delay: fl.delay, ease: "easeInOut" }}
          style={{ position: "absolute", left: fl.left, top: fl.top, pointerEvents: "none" }}
        >
          <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="7" r="4" fill="#C89D54" fillOpacity="0.5" />
            <circle cx="21" cy="14" r="4" fill="#E8B4B8" fillOpacity="0.65" />
            <circle cx="14" cy="21" r="4" fill="#8CAE9B" fillOpacity="0.55" />
            <circle cx="7" cy="14" r="4" fill="#E8B4B8" fillOpacity="0.65" />
            <circle cx="14" cy="14" r="2.8" fill="#1E5B63" fillOpacity="0.65" />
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
          <span className="section-eyebrow">
            <Sparkles size={14} color="#C89D54" />
            <span>{t.eyebrow}</span>
          </span>
          <h2 className="section-heading">{t.heading}</h2>
          <AlpanaDivider />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="reception-royal-card"
        >
          <CornerFiligree color="#C89D54" style={{ position: "absolute", top: 14, left: 14, width: 54, height: 54, opacity: 0.82 }} />
          <CornerFiligree
            color="#C89D54"
            style={{ position: "absolute", top: 14, right: 14, width: 54, height: 54, opacity: 0.82, transform: "scaleX(-1)" }}
          />
          <CornerFiligree
            color="#C89D54"
            style={{ position: "absolute", bottom: 14, left: 14, width: 54, height: 54, opacity: 0.82, transform: "scaleY(-1)" }}
          />
          <CornerFiligree
            color="#C89D54"
            style={{
              position: "absolute",
              bottom: 14,
              right: 14,
              width: 54,
              height: 54,
              opacity: 0.82,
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
                color: "#26646C",
                fontSize: "0.95rem",
                fontWeight: 600,
              }}
            >
              <CalendarCheck2 size={18} color="#C89D54" />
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
                <Home size={18} color="#1E5B63" />
                <span>{t.venueBadge}</span>
              </div>

              <h3 className="venue-title">{t.venueName}</h3>

              <div className="address-block">
                <MapPin size={21} color="#C89D54" style={{ flexShrink: 0, marginTop: "0.2rem" }} />
                <div>
                  <div style={{ fontSize: "0.84rem", color: "#577074", fontWeight: 600, marginBottom: "0.2rem" }}>
                    {t.addressLabel}
                  </div>
                  <p className="address-text">{t.fullAddress}</p>
                </div>
              </div>

              <p style={{ marginTop: "1rem", fontSize: "0.92rem", color: "#577074", lineHeight: 1.7 }}>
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

          <p style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "0.85rem", color: "#577074" }}>
            {t.secondaryQuietNote}
          </p>
        </motion.div>
      </div>

      <style>{`
        .reception-royal-card {
          position: relative;
          background: linear-gradient(155deg, rgba(255, 255, 255, 0.97) 0%, rgba(242, 248, 246, 0.95) 100%);
          border: 1.5px solid rgba(200, 157, 84, 0.72);
          border-radius: 30px;
          padding: 2.6rem 2.4rem;
          box-shadow: var(--shadow-royal);
        }
        .reception-royal-card::after {
          content: "";
          position: absolute;
          inset: 10px;
          border-radius: 22px;
          border: 1px dashed rgba(200, 157, 84, 0.45);
          pointer-events: none;
        }
        .reception-date-banner {
          text-align: center;
          padding: 1.15rem 1.5rem;
          border-radius: 20px;
          background: linear-gradient(135deg, #E2F0ED 0%, #F7FBF9 55%, #F8E9EC 100%);
          border: 1.5px solid #C89D54;
          max-width: 680px;
          margin-inline: auto;
          margin-bottom: 2.2rem;
          box-shadow: 0 12px 28px -12px rgba(30, 91, 99, 0.16);
        }
        .reception-date-big {
          font-size: clamp(2rem, 4.8vw, 3.15rem);
          font-weight: 700;
          color: #134047;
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
          border: 1.5px solid rgba(200, 157, 84, 0.65);
          box-shadow: 0 18px 40px -14px rgba(19, 64, 71, 0.25);
        }
        .reception-house-svg {
          width: 100%;
          height: auto;
        }
        .reception-details-box {
          background: linear-gradient(155deg, rgba(255, 255, 255, 0.98) 0%, rgba(250, 241, 242, 0.94) 100%);
          color: #1D363A;
          border-radius: 24px;
          border: 1.5px solid rgba(200, 157, 84, 0.62);
          padding: 2rem 1.8rem;
          box-shadow: 0 16px 36px -14px rgba(30, 91, 99, 0.14);
        }
        .venue-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.85rem;
          font-weight: 700;
          color: #1E5B63;
          background: rgba(232, 180, 184, 0.32);
          border: 1px solid rgba(200, 157, 84, 0.5);
          padding: 0.28rem 0.95rem;
          border-radius: 999px;
          margin-bottom: 0.85rem;
        }
        .venue-title {
          font-size: clamp(1.5rem, 3.2vw, 2.05rem);
          font-weight: 700;
          color: #1E5B63;
          line-height: 1.3;
        }
        .address-block {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          margin-top: 1.15rem;
          padding: 1rem 1.1rem;
          border-radius: 16px;
          background: rgba(249, 251, 249, 0.9);
          border: 1px dashed rgba(200, 157, 84, 0.55);
        }
        .address-text {
          font-size: 1.02rem;
          font-weight: 500;
          color: #2C4347;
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
          background: linear-gradient(135deg, #1E5B63 0%, #134047 100%);
          color: #F9FBF9;
          border: 1.5px solid #C89D54;
          font-size: 1.04rem;
          font-weight: 700;
          box-shadow: 0 12px 26px -8px rgba(30, 91, 99, 0.35);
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
