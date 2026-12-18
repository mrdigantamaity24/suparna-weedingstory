import { useContext } from "react";
import { motion } from "framer-motion";
import { Calendar, HeartHandshake } from "lucide-react";
import { LanguageContext } from "../context/useLanguage";
import { weddingContent } from "../data/weddingData";
import { AlpanaDivider, CornerFiligree, MangalGhatCrest } from "./illustrations/BengaliMotifs";

const JAN_2027_CELLS = [
  null, null, null, null, null, 1, 2,
  3, 4, 5, 6, 7, 8, 9,
  10, 11, 12, 13, 14, 15, 16,
  17, 18, 19, 20, 21, 22, 23,
  24, 25, 26, 27, 28, 29, 30,
  31,
];

export function WeddingDate() {
  const { lang, toBengaliDigits } = useContext(LanguageContext);
  const t = weddingContent[lang].dates;
  const fmtDigits = (val) => (lang === "bn" ? toBengaliDigits(val) : String(val));

  return (
    <section id="dates" className="section-pad wash-ivory-peach">
      <div className="container-narrow">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55 }}
          style={{ textAlign: "center", marginBottom: "2.75rem" }}
        >
          <span className="section-eyebrow">
            <Calendar size={14} color="#1E5B63" />
            <span>{t.eyebrow}</span>
          </span>
          <h2 className="section-heading">{t.heading}</h2>
          <AlpanaDivider />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.8 }}
          className="parchment-card wedding-date-card"
        >
          <CornerFiligree style={{ position: "absolute", top: 12, left: 12, width: 48, height: 48, opacity: 0.65 }} />
          <CornerFiligree
            style={{
              position: "absolute",
              top: 12,
              right: 12,
              width: 48,
              height: 48,
              opacity: 0.65,
              transform: "scaleX(-1)",
            }}
          />

          <div className="wedding-date-grid">
            <div className="wedding-date-info">
              <MangalGhatCrest className="date-crest" />

              <span
                style={{
                  fontSize: "0.88rem",
                  fontWeight: 700,
                  color: "#1E5B63",
                  background: "rgba(232, 180, 184, 0.34)",
                  border: "1px solid rgba(200, 157, 84, 0.55)",
                  padding: "0.25rem 0.9rem",
                  borderRadius: "999px",
                }}
              >
                {t.primaryBadge}
              </span>

              <div
                className="font-serif-bn"
                style={{
                  fontSize: "clamp(2.15rem, 4.6vw, 3.1rem)",
                  fontWeight: 700,
                  color: "#1E5B63",
                  lineHeight: 1.24,
                  marginTop: "0.55rem",
                }}
              >
                {t.primaryDate}
              </div>

              <div
                style={{
                  marginTop: "0.5rem",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  padding: "0.42rem 1.2rem",
                  borderRadius: "999px",
                  background: "linear-gradient(135deg, #E2F0ED 0%, #F7FBF9 55%, #F8E9EC 100%)",
                  border: "1.5px solid #C89D54",
                  color: "#134047",
                  fontWeight: 700,
                  fontSize: "0.94rem",
                  boxShadow: "0 8px 18px -6px rgba(30, 91, 99, 0.14)",
                }}
              >
                <HeartHandshake size={16} color="#1E5B63" />
                <span>{t.primaryPill}</span>
              </div>

              <div
                style={{
                  marginTop: "1.15rem",
                  padding: "0.6rem 1.05rem",
                  borderRadius: "14px",
                  background: "rgba(255, 255, 255, 0.86)",
                  border: "1px dashed rgba(200, 157, 84, 0.55)",
                  fontSize: "0.9rem",
                  color: "#577074",
                }}
              >
                {t.secondaryNote}
              </div>

              <p style={{ marginTop: "0.9rem", color: "#4B6569", fontSize: "0.95rem", lineHeight: 1.75, maxWidth: "340px" }}>
                {t.primaryDescription}
              </p>
            </div>

            <div className="calendar-box">
              <div className="calendar-header">
                <span className="font-serif-bn" style={{ fontWeight: 700, fontSize: "1.22rem", color: "#1E5B63" }}>
                  {t.calendarMonthTitle}
                </span>
              </div>

              <div className="calendar-weekdays">
                {t.calendarWeekdays.map((wd) => (
                  <div key={wd} className="calendar-weekday">
                    {wd}
                  </div>
                ))}
              </div>

              <div className="calendar-days">
                {JAN_2027_CELLS.map((day, idx) => {
                  if (day === null) {
                    return <div key={`empty-${idx}`} className="calendar-cell empty" />;
                  }
                  const isWedding = day === 29;
                  const isReception = day === 31;

                  return (
                    <div
                      key={day}
                      className={`calendar-cell ${isWedding ? "is-wedding-primary" : ""} ${
                        isReception ? "is-reception-subtle" : ""
                      }`}
                    >
                      <span>{fmtDigits(day)}</span>
                      {isWedding && <span className="cell-tag primary">{t.weddingSealLabel}</span>}
                      {isReception && <span className="cell-tag subtle">{t.receptionSealLabel}</span>}
                    </div>
                  );
                })}
              </div>

              <div className="calendar-legend">
                <span className="legend-item strong">
                  <span className="legend-dot wedding-primary" /> {t.legendWedding}
                </span>
                <span className="legend-item">
                  <span className="legend-dot reception-subtle" /> {t.legendReception}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .wedding-date-card {
          padding: 2.5rem 2.25rem;
        }
        .wedding-date-grid {
          display: grid;
          grid-template-columns: 1fr 1.12fr;
          gap: 2.25rem;
          align-items: center;
        }
        .wedding-date-info {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }
        .date-crest {
          width: 82px;
          height: 75px;
          margin-bottom: 0.5rem;
        }
        .calendar-box {
          background: rgba(255, 255, 255, 0.92);
          border: 1px solid rgba(200, 157, 84, 0.45);
          border-radius: 20px;
          padding: 1.35rem 1.25rem;
          box-shadow: inset 0 0 24px rgba(232, 180, 184, 0.16);
        }
        .calendar-header {
          display: flex;
          justify-content: center;
          align-items: center;
          padding-bottom: 0.75rem;
          margin-bottom: 0.75rem;
          border-bottom: 1px dashed rgba(200, 157, 84, 0.55);
        }
        .calendar-weekdays,
        .calendar-days {
          display: grid;
          grid-template-columns: repeat(7, minmax(0, 1fr));
          gap: 0.35rem;
          text-align: center;
        }
        .calendar-weekday {
          font-size: 0.8rem;
          font-weight: 600;
          color: #1E5B63;
          padding-bottom: 0.35rem;
        }
        .calendar-cell {
          position: relative;
          min-height: 2.55rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          font-size: 0.95rem;
          color: #2C4347;
          font-weight: 500;
        }
        .calendar-cell.is-wedding-primary {
          background: linear-gradient(135deg, #1E5B63, #134047);
          color: #F9FBF9;
          font-weight: 700;
          border: 2px solid #C89D54;
          box-shadow: 0 8px 22px -5px rgba(30, 91, 99, 0.48), 0 0 0 3px rgba(200, 157, 84, 0.25);
          transform: scale(1.09);
          z-index: 2;
        }
        .calendar-cell.is-reception-subtle {
          background: rgba(232, 180, 184, 0.28);
          color: #577074;
          font-weight: 600;
          border: 1px dashed rgba(200, 157, 84, 0.72);
        }
        .cell-tag {
          font-size: 0.5rem;
          line-height: 1;
          margin-top: 2px;
        }
        .cell-tag.primary {
          color: #F3DCB0;
          font-weight: 600;
        }
        .cell-tag.subtle {
          color: #577074;
        }
        .calendar-legend {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.75rem 1.25rem;
          margin-top: 1.05rem;
          padding-top: 0.75rem;
          border-top: 1px dashed rgba(200, 157, 84, 0.42);
          font-size: 0.8rem;
          color: #4B6569;
        }
        .legend-item {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }
        .legend-item.strong {
          font-weight: 700;
          color: #1E5B63;
        }
        .legend-dot {
          width: 11px;
          height: 11px;
          border-radius: 999px;
          display: inline-block;
        }
        .legend-dot.wedding-primary {
          background: #1E5B63;
          border: 1.5px solid #C89D54;
        }
        .legend-dot.reception-subtle {
          background: rgba(232, 180, 184, 0.45);
          border: 1px dashed #C89D54;
        }
        @media (max-width: 780px) {
          .wedding-date-card {
            padding: 1.75rem 1.1rem;
          }
          .wedding-date-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }
        @media (max-width: 440px) {
          .calendar-box {
            padding: 1rem 0.65rem;
            border-radius: 16px;
          }
          .calendar-weekdays,
          .calendar-days {
            gap: 0.2rem;
          }
          .calendar-cell {
            min-height: 2.25rem;
            font-size: 0.84rem;
            border-radius: 9px;
          }
          .cell-tag {
            font-size: 0.44rem;
          }
        }
      `}</style>
    </section>
  );
}
