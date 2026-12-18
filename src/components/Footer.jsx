import { useContext } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { LanguageContext } from "../context/useLanguage";
import { weddingContent } from "../data/weddingData";
import { AlpanaDivider } from "./illustrations/BengaliMotifs";
import { SunsetCoupleArch } from "./illustrations/SunsetCoupleArch";

export function Footer() {
  const { lang } = useContext(LanguageContext);
  const t = weddingContent[lang].footer;

  return (
    <footer
      style={{
        position: "relative",
        paddingTop: "4.5rem",
        paddingBottom: "2.75rem",
        background: "linear-gradient(180deg, #F9FBF9 0%, #F1F6F4 60%, #F5E6E8 100%)",
        borderTop: "1px solid rgba(200, 157, 84, 0.35)",
        overflow: "hidden",
      }}
    >
      <div className="container-wide" style={{ textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.55 }}
          style={{ maxWidth: "820px", marginInline: "auto" }}
        >
          <p
            className="font-serif-bn"
            style={{
              fontSize: "clamp(1.35rem, 3.2vw, 2rem)",
              fontWeight: 600,
              color: "#1E5B63",
              lineHeight: 1.55,
              maxWidth: "680px",
              marginInline: "auto",
            }}
          >
            “{t.quote}”
          </p>

          <AlpanaDivider />

          <div
            className="font-serif-bn"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.55rem",
              fontSize: "clamp(1.6rem, 3.6vw, 2.25rem)",
              fontWeight: 700,
              color: "#134047",
              marginTop: "0.35rem",
            }}
          >
            <Heart size={20} color="#1E5B63" fill="#E8B4B8" />
            <span>{t.signature}</span>
            <Heart size={20} color="#1E5B63" fill="#E8B4B8" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.95, delay: 0.1 }}
          style={{ maxWidth: "940px", margin: "1.25rem auto 0" }}
        >
          <SunsetCoupleArch className="closing-arch-svg" />
        </motion.div>

        <div
          style={{
            marginTop: "1.75rem",
            paddingTop: "1.35rem",
            borderTop: "1px dashed rgba(200, 157, 84, 0.55)",
            maxWidth: "520px",
            marginInline: "auto",
          }}
        >
          <p className="font-serif-bn" style={{ fontSize: "1.12rem", fontWeight: 600, color: "#1E5B63" }}>
            {t.signOff}
          </p>
          <p style={{ marginTop: "0.3rem", fontSize: "0.86rem", color: "#577074" }}>
            {t.dateReminder}
          </p>
        </div>
      </div>

      <style>{`
        .closing-arch-svg {
          width: 100%;
          height: auto;
          border-radius: 26px;
        }
      `}</style>
    </footer>
  );
}
