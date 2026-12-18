import { motion } from "framer-motion";

export function BengaliHouseReception({ className = "", style = {}, ...props }) {
  return (
    <svg
      viewBox="0 0 960 540"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: "100%", height: "auto", display: "block", ...style }}
      role="img"
      aria-label="বঙ্গবীর সংঘ — শুভ বিবাহের আলোকসজ্জায় সজ্জিত উৎসব বাসর"
      {...props}
    >
      <defs>
        {/* Airy sunlit pastel Ghibli sky for pure light theme */}
        <linearGradient id="rec-daylight" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DCEEEB" />
          <stop offset="45%" stopColor="#EDF6F4" />
          <stop offset="78%" stopColor="#F8EAEB" />
          <stop offset="100%" stopColor="#FBF3E8" />
        </linearGradient>
        <radialGradient id="house-warm-aura" cx="50%" cy="56%" r="48%">
          <stop offset="0%" stopColor="#FFFDF5" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#F7E1BE" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#EDF6F4" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="courtyard-ground" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#C8DCD4" />
          <stop offset="45%" stopColor="#D9E7E1" />
          <stop offset="100%" stopColor="#EEF5F2" />
        </linearGradient>
        <linearGradient id="terracotta-roof" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3B828B" />
          <stop offset="100%" stopColor="#26646C" />
        </linearGradient>
        <linearGradient id="house-wall" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F2F1EA" />
        </linearGradient>
        <radialGradient id="lamp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF8D6" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#F2B857" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#F2B857" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="960" height="540" rx="22" fill="url(#rec-daylight)" />
      <ellipse cx="480" cy="310" rx="440" ry="220" fill="url(#house-warm-aura)" />

      {/* Soft Morning Sun Halo */}
      <g transform="translate(805 84)">
        <circle cx="0" cy="0" r="38" fill="#FFF8DC" opacity="0.55" />
        <circle cx="0" cy="0" r="22" fill="#FFFDF5" opacity="0.95" />
      </g>

      {/* Soft Floating Clouds */}
      <motion.g
        opacity="0.82"
        animate={{ x: [-10, 12, -10] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      >
        <path d="M120 118 C148 82, 210 78, 244 98 C270 70, 336 72, 364 102 C394 98, 424 112, 426 128 L120 128 Z" fill="#FFFFFF" />
        <path d="M560 94 C584 68, 636 66, 666 86 C694 62, 744 68, 766 94 L560 94 Z" fill="#FFFFFF" />
      </motion.g>

      {/* Distant Pastel Hills */}
      <path d="M0 325 Q140 248, 300 296 T620 282 T960 292 L960 410 L0 410 Z" fill="#B5CEC4" opacity="0.65" />

      {/* Flanking Garden Trees */}
      <g opacity="0.94">
        <path d="M90 400 V270" stroke="#6E665C" strokeWidth="14" strokeLinecap="round" />
        <circle cx="70" cy="245" r="56" fill="#7FA898" />
        <circle cx="122" cy="260" r="46" fill="#95B9AA" />
        <circle cx="38" cy="268" r="40" fill="#6D9786" />
        <path d="M860 400 V265" stroke="#6E665C" strokeWidth="14" strokeLinecap="round" />
        <circle cx="848" cy="240" r="58" fill="#7FA898" />
        <circle cx="898" cy="262" r="44" fill="#6D9786" />
        <circle cx="800" cy="268" r="42" fill="#95B9AA" />
      </g>

      {/* Courtyard & Alpana Path */}
      <path d="M0 398 L960 398 L960 540 L0 540 Z" fill="url(#courtyard-ground)" />
      <path d="M405 408 L555 408 L630 540 L330 540 Z" fill="#E8DED2" opacity="0.88" />
      <g transform="translate(480 475)" opacity="0.82">
        <ellipse cx="0" cy="0" rx="76" ry="26" stroke="#1E5B63" strokeWidth="1.6" strokeDasharray="5 5" opacity="0.55" />
        <ellipse cx="0" cy="0" rx="52" ry="17" stroke="#C89D54" strokeWidth="1.5" />
        <ellipse cx="0" cy="0" rx="22" ry="7.5" fill="#E8B4B8" fillOpacity="0.35" stroke="#1E5B63" strokeWidth="1.3" />
        <circle cx="-64" cy="0" r="2.2" fill="#1E5B63" opacity="0.7" />
        <circle cx="64" cy="0" r="2.2" fill="#1E5B63" opacity="0.7" />
      </g>

      {/* Heritage Bengali Wedding House & Mandap */}
      <g transform="translate(215 162)">
        <rect x="65" y="45" width="400" height="32" fill="#F4F1E8" stroke="#D1CBC0" strokeWidth="1.5" />
        <path d="M38 56 L265 2 L492 56 Z" fill="url(#terracotta-roof)" />
        <path d="M52 56 L265 10 L478 56" stroke="#C89D54" strokeWidth="2.5" fill="none" />
        <circle cx="265" cy="36" r="10" fill="#FFE7A6" stroke="#1E5B63" strokeWidth="2" />
        <rect x="60" y="76" width="410" height="164" fill="url(#house-wall)" stroke="#D4D2C7" strokeWidth="1.5" />

        {[96, 388].map((wx, idx) => (
          <g key={idx} transform={`translate(${wx} 105)`}>
            <rect x="0" y="0" width="46" height="62" rx="22" fill="#FFE3A8" stroke="#26646C" strokeWidth="3" />
            <path d="M23 0 V62 M0 32 H46" stroke="#26646C" strokeWidth="2.2" />
            <rect x="-12" y="10" width="11" height="52" fill="#46838B" />
            <rect x="47" y="10" width="11" height="52" fill="#46838B" />
          </g>
        ))}

        <rect x="165" y="88" width="200" height="152" fill="#E8ECE9" />
        <path d="M175 240 V125 C175 102, 225 102, 225 125 V240" fill="#26646C" fillOpacity="0.12" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M305 240 V125 C305 102, 355 102, 355 125 V240" fill="#26646C" fillOpacity="0.12" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M232 240 V120 C232 96, 298 96, 298 120 V240 Z" fill="#FFEAB8" stroke="#26646C" strokeWidth="3.5" />
        <path d="M265 100 V240" stroke="#26646C" strokeWidth="2" />
        <rect x="148" y="236" width="234" height="11" rx="2" fill="#D8D6CC" />
        <rect x="136" y="246" width="258" height="12" rx="2" fill="#C6C4B8" />

        {/* String of Twinkling Fairy Lights */}
        <path d="M42 58 Q152 94, 265 58 Q378 94, 488 58" stroke="#E5C073" strokeWidth="1.6" fill="none" opacity="0.85" />
        {[65, 105, 148, 192, 232, 298, 338, 382, 425, 465].map((lx, idx) => (
          <g key={idx}>
            <circle cx={lx} cy={70 + (idx % 2 === 0 ? 12 : 4)} r="7" fill="url(#lamp-glow)" />
            <motion.circle
              cx={lx}
              cy={70 + (idx % 2 === 0 ? 12 : 4)}
              r="2.4"
              fill="#FFE494"
              animate={{ opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 1.8 + (idx % 3) * 0.5, repeat: Infinity, delay: idx * 0.15 }}
            />
          </g>
        ))}

        {/* Swaying Hanging Flower Garlands */}
        {[172, 224, 306, 358].map((gx, idx) => (
          <motion.g
            key={idx}
            animate={{ rotate: [-1.8, 1.8, -1.8] }}
            transition={{ duration: 4.5 + idx * 0.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: `${gx}px 94px` }}
          >
            <path d={`M${gx} 94 V224`} stroke="#FFFFFF" strokeWidth="4" strokeDasharray="1 8" strokeLinecap="round" />
            <path d={`M${gx} 98 V220`} stroke="#E8B4B8" strokeWidth="5.5" strokeDasharray="1 16" strokeLinecap="round" />
          </motion.g>
        ))}

        {/* Doorway Toran */}
        <g transform="translate(265 104)">
          <path d="M-44 18 Q0 -12, 44 18" stroke="#6F9A84" strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M-42 20 Q0 -8, 42 20" stroke="#E3A34D" strokeWidth="5" strokeDasharray="2 7" strokeLinecap="round" fill="none" />
          <circle cx="0" cy="-2" r="7" fill="#C47681" />
          <circle cx="0" cy="-2" r="3" fill="#FFE8A3" />
        </g>

        {/* Swaying Kala-gachh Banana Trees + Mangal Ghat */}
        {[142, 388].map((bx, idx) => (
          <g key={idx} transform={`translate(${bx} 245)`}>
            <rect x="-5" y="-58" width="10" height="58" rx="3" fill="#6F9A84" />
            <motion.g
              animate={{ rotate: idx === 0 ? [-2, 2.2, -2] : [2.2, -2, 2.2] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "0px -50px" }}
            >
              <path d="M0 -54 C-26 -72, -40 -58, -42 -42 C-24 -44, -10 -46, 0 -54 Z" fill="#82AC97" />
              <path d="M0 -54 C26 -72, 40 -58, 42 -42 C24 -44, 10 -46, 0 -54 Z" fill="#6F9A84" />
              <path d="M0 -58 C-14 -84, 14 -84, 0 -58 Z" fill="#8CAE9B" />
            </motion.g>
            <ellipse cx="0" cy="4" rx="11" ry="10" fill="#26646C" />
            <ellipse cx="0" cy="-4" rx="8" ry="2.2" fill="#F9FBF9" />
          </g>
        ))}

        {/* Flickering Pradip Lamps */}
        {[168, 212, 318, 362].map((px, idx) => (
          <g key={idx} transform={`translate(${px} 234)`}>
            <circle cx="0" cy="-6" r="14" fill="url(#lamp-glow)" />
            <path d="M-6 0 Q0 6, 6 0 Z" fill="#C89D54" />
            <motion.path
              d="M0 -9 C3 -5, 3 -1, 0 0 C-3 -1, -3 -5, 0 -9 Z"
              fill="#FFE99B"
              animate={{ scaleY: [0.92, 1.12, 0.92], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: idx * 0.25 }}
              style={{ transformOrigin: "0px 0px" }}
            />
          </g>
        ))}
      </g>

      {/* Corner Floral Swags */}
      <g opacity="0.92">
        <path d="M0 40 Q120 96, 235 0" stroke="#7FA898" strokeWidth="4" fill="none" />
        <path d="M960 40 Q840 96, 725 0" stroke="#7FA898" strokeWidth="4" fill="none" />
        {[48, 95, 145, 192].map((cx, idx) => (
          <circle key={`fl-${idx}`} cx={cx} cy={52 - idx * 6} r="7" fill={idx % 2 === 0 ? "#E8B4B8" : "#F5D99F"} />
        ))}
        {[912, 865, 815, 768].map((cx, idx) => (
          <circle key={`fr-${idx}`} cx={cx} cy={52 - idx * 6} r="7" fill={idx % 2 === 0 ? "#E8B4B8" : "#F5D99F"} />
        ))}
      </g>

      {/* Drifting Warm Sunlit Motes */}
      {[
        [185, 360],
        [285, 330],
        [670, 345],
        [780, 375],
        [470, 290],
      ].map(([fx, fy], idx) => (
        <motion.circle
          key={`ff-${idx}`}
          cx={fx}
          cy={fy}
          r="2.6"
          fill="#FFE89C"
          animate={{
            y: [0, -14, -4, -18, 0],
            x: [0, 8, -6, 4, 0],
            opacity: [0.35, 0.95, 0.45, 0.9, 0.35],
          }}
          transition={{ duration: 5 + idx * 0.6, repeat: Infinity, delay: idx * 0.4, ease: "easeInOut" }}
        />
      ))}
    </svg>
  );
}
