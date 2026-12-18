import { useContext, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Sparkles } from "lucide-react";
import { LanguageContext } from "../context/useLanguage";
import { weddingContent } from "../data/weddingData";
import { AlpanaDivider } from "./illustrations/BengaliMotifs";

function computeRemaining(targetDate) {
  const diff = targetDate.getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, started: true };
  }
  const totalSec = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
    started: false,
  };
}

export function Countdown() {
  const { lang, toBengaliDigits } = useContext(LanguageContext);
  const t = weddingContent[lang].countdown;
  const fmtDigits = (val) => (lang === "bn" ? toBengaliDigits(val) : String(val));

  const [weddingLeft, setWeddingLeft] = useState(() =>
    computeRemaining(new Date(2027, 0, 29, 19, 0, 0))
  );
  const [receptionLeft, setReceptionLeft] = useState(() =>
    computeRemaining(new Date(2027, 0, 31, 19, 0, 0))
  );

  useEffect(() => {
    const update = () => {
      setWeddingLeft(computeRemaining(new Date(2027, 0, 29, 19, 0, 0)));
      setReceptionLeft(computeRemaining(new Date(2027, 0, 31, 19, 0, 0)));
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const pad = (n) => fmtDigits(String(n).padStart(2, "0"));

  const primaryUnits = [
    { label: t.units.days, value: fmtDigits(weddingLeft.days) },
    { label: t.units.hours, value: pad(weddingLeft.hours) },
    { label: t.units.minutes, value: pad(weddingLeft.minutes) },
    { label: t.units.seconds, value: pad(weddingLeft.seconds) },
  ];

  const secondaryUnits = [
    { label: t.units.days, value: fmtDigits(receptionLeft.days) },
    { label: t.units.hours, value: pad(receptionLeft.hours) },
    { label: t.units.minutes, value: pad(receptionLeft.minutes) },
    { label: t.units.seconds, value: pad(receptionLeft.seconds) },
  ];

  return (
    <section id="countdown" className="section-pad wash-ivory-peach">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55 }}
          style={{ textAlign: "center", marginBottom: "2.5rem" }}
        >
          <span className="section-eyebrow">
            <Clock size={14} color="#762B3D" />
            <span>{t.eyebrow}</span>
          </span>
          <h2 className="section-heading">{t.heading}</h2>
          <AlpanaDivider />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.75 }}
          className="countdown-wedding-primary"
        >
          <div style={{ textAlign: "center", marginBottom: "1.45rem" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                padding: "0.32rem 1rem",
                borderRadius: "999px",
                background: "rgba(197, 164, 109, 0.2)",
                border: "1px solid rgba(229, 207, 164, 0.58)",
                color: "#F6E2BA",
                fontSize: "0.88rem",
                fontWeight: 600,
              }}
            >
              <Sparkles size={14} color="#E7C88B" />
              <span>{t.targetSummary}</span>
            </span>

            {weddingLeft.started && (
              <div style={{ marginTop: "0.35rem", color: "#F6E2BA", fontWeight: 600 }}>
                {t.arrivedMessage}
              </div>
            )}
          </div>

          <div className="countdown-grid">
            {primaryUnits.map((unit) => (
              <div key={unit.label} className="countdown-tile-royal">
                <motion.span
                  key={unit.value}
                  initial={{ opacity: 0.6, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="countdown-number-royal font-serif-bn"
                >
                  {unit.value}
                </motion.span>
                <span className="countdown-label-royal">{unit.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.75, delay: 0.14 }}
          className="parchment-card reception-countdown-strip"
        >
          <div className="rec-strip-head font-serif-bn">
            <span style={{ color: "#762B3D", fontWeight: 700 }}>{t.secondaryPrefix}</span>
            <span style={{ fontSize: "0.84rem", color: "#6E5056" }}>
              {receptionLeft.started ? t.secondaryArrived : `${fmtDigits(receptionLeft.days)} ${t.secondaryDaysLeft}`}
            </span>
          </div>

          <div className="rec-strip-units">
            {secondaryUnits.map((unit) => (
              <div key={unit.label} className="rec-strip-tile">
                <span className="rec-strip-num font-serif-bn">{unit.value}</span>
                <span className="rec-strip-lbl">{unit.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        .countdown-wedding-primary {
          max-width: 840px;
          margin-inline: auto;
          padding: 2.3rem 1.85rem;
          border-radius: 28px;
          background: linear-gradient(155deg, #6E2436 0%, #521A28 100%);
          border: 2px solid #C5A46D;
          box-shadow: 0 22px 54px -16px rgba(72, 20, 34, 0.45), 0 0 0 4px rgba(197, 164, 109, 0.16);
          position: relative;
        }
        .countdown-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1rem;
        }
        .countdown-tile-royal {
          background: linear-gradient(160deg, rgba(255, 250, 240, 0.96) 0%, rgba(247, 232, 214, 0.94) 100%);
          border: 1.5px solid #C5A46D;
          border-radius: 20px;
          padding: 1.25rem 0.65rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          box-shadow: 0 12px 26px -12px rgba(28, 7, 12, 0.45);
        }
        .countdown-number-royal {
          font-size: clamp(2rem, 4.8vw, 3.05rem);
          font-weight: 700;
          color: #762B3D;
          line-height: 1.15;
        }
        .countdown-label-royal {
          margin-top: 0.3rem;
          font-size: 0.95rem;
          font-weight: 600;
          color: #5F3F46;
        }
        .reception-countdown-strip {
          max-width: 840px;
          margin: 1.4rem auto 0;
          padding: 1.25rem 1.75rem;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }
        .rec-strip-head {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          font-size: 1.05rem;
        }
        .rec-strip-units {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          flex-wrap: wrap;
        }
        .rec-strip-tile {
          background: rgba(255, 253, 249, 0.9);
          border: 1px solid rgba(197, 164, 109, 0.5);
          border-radius: 13px;
          padding: 0.48rem 0.85rem;
          min-width: 64px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .rec-strip-num {
          font-size: 1.32rem;
          font-weight: 700;
          color: #762B3D;
          line-height: 1.15;
        }
        .rec-strip-lbl {
          font-size: 0.74rem;
          color: #6E5056;
        }
        @media (max-width: 640px) {
          .countdown-wedding-primary {
            padding: 1.65rem 0.95rem;
            border-radius: 22px;
          }
          .countdown-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.75rem;
          }
          .reception-countdown-strip {
            flex-direction: column;
            justify-content: center;
            text-align: center;
            padding: 1.25rem 0.95rem;
            border-radius: 20px;
          }
          .rec-strip-units {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            width: 100%;
            gap: 0.45rem;
          }
          .rec-strip-tile {
            min-width: 0;
            padding: 0.45rem 0.25rem;
          }
          .rec-strip-num {
            font-size: 1.18rem;
          }
        }
      `}</style>
    </section>
  );
}
