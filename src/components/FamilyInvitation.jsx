import { useContext } from "react";
import { motion } from "framer-motion";
import { MailOpen } from "lucide-react";
import { LanguageContext } from "../context/useLanguage";
import { weddingContent } from "../data/weddingData";
import { AlpanaDivider, CornerFiligree, MangalGhatCrest } from "./illustrations/BengaliMotifs";

export function FamilyInvitation() {
  const { lang } = useContext(LanguageContext);
  const t = weddingContent[lang].invitation;

  return (
    <section id="invitation" className="section-pad wash-sage-rose">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.8 }}
          className="parchment-card invitation-card"
        >
          <CornerFiligree style={{ position: "absolute", top: 14, left: 14, width: 56, height: 56, opacity: 0.7 }} />
          <CornerFiligree
            style={{ position: "absolute", top: 14, right: 14, width: 56, height: 56, opacity: 0.7, transform: "scaleX(-1)" }}
          />
          <CornerFiligree
            style={{ position: "absolute", bottom: 14, left: 14, width: 56, height: 56, opacity: 0.7, transform: "scaleY(-1)" }}
          />
          <CornerFiligree
            style={{
              position: "absolute",
              bottom: 14,
              right: 14,
              width: 56,
              height: 56,
              opacity: 0.7,
              transform: "scale(-1, -1)",
            }}
          />

          <div style={{ display: "flex", justifyContent: "center", marginBottom: "0.6rem" }}>
            <MangalGhatCrest className="inv-crest" />
          </div>

          <span className="section-eyebrow">
            <MailOpen size={14} color="#1E5B63" />
            <span>{t.eyebrow}</span>
          </span>

          <h2 className="section-heading" style={{ marginTop: "0.9rem" }}>
            {t.heading}
          </h2>

          <AlpanaDivider />

          <p className="invitation-body">{t.description}</p>

          <div className="invitation-summary">
            <div className="inv-pill highlight">
              <span className="inv-pill-label">{t.primaryPillTitle}</span>
              <span className="inv-pill-val font-serif-bn">{t.primaryPillDate}</span>
              <span className="inv-pill-day">{t.primaryPillDay}</span>
            </div>

            <div className="inv-pill subtle">
              <span className="inv-pill-label">{t.secondaryPillTitle}</span>
              <span className="inv-pill-val font-serif-bn">{t.secondaryPillDate}</span>
              <span className="inv-pill-day">{t.secondaryPillDay}</span>
            </div>
          </div>

          <div className="font-serif-bn" style={{ marginTop: "1.75rem", fontSize: "1.18rem", fontWeight: 600, color: "#1E5B63" }}>
            {t.signOff}
          </div>
        </motion.div>
      </div>

      <style>{`
        .invitation-card {
          padding: 3.2rem 2.4rem;
          text-align: center;
          max-width: 820px;
          margin-inline: auto;
        }
        .inv-crest {
          width: 82px;
          height: 75px;
        }
        .invitation-body {
          margin-top: 1.15rem;
          font-size: clamp(1.04rem, 2.2vw, 1.22rem);
          line-height: 1.95;
          color: #2C4347;
          max-width: 640px;
          margin-inline: auto;
        }
        .invitation-summary {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1rem;
          margin-top: 1.9rem;
        }
        .inv-pill {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 0.9rem 1.75rem;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.88);
          border: 1px dashed rgba(200, 157, 84, 0.58);
          min-width: 220px;
        }
        .inv-pill.highlight {
          background: linear-gradient(135deg, #E2F0ED 0%, #F7FBF9 55%, #F8E9EC 100%);
          border: 2px solid #C89D54;
          box-shadow: 0 12px 26px -10px rgba(30, 91, 99, 0.16);
        }
        .inv-pill.highlight .inv-pill-label {
          color: #26646C;
        }
        .inv-pill.highlight .inv-pill-val {
          color: #134047;
          font-size: 1.42rem;
        }
        .inv-pill.highlight .inv-pill-day {
          color: #4B6569;
        }
        .inv-pill-label {
          font-size: 0.84rem;
          font-weight: 600;
          color: #577074;
        }
        .inv-pill-val {
          font-size: 1.2rem;
          font-weight: 700;
          color: #1E5B63;
          margin-top: 0.15rem;
        }
        .inv-pill-day {
          font-size: 0.8rem;
          color: #577074;
        }
        @media (max-width: 640px) {
          .invitation-card {
            padding: 2.3rem 1.25rem;
          }
          .inv-pill {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
