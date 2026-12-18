import { motion } from "framer-motion";

export function BridePortrait({ className = "", style = {}, ...props }) {
  return (
    <svg
      viewBox="0 0 420 440"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: "100%", height: "auto", display: "block", ...style }}
      role="img"
      aria-label="কনে সুপর্ণা দে-এর চিত্রকল্প"
      {...props}
    >
      <defs>
        <radialGradient id="bride-bg-wash" cx="50%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#FDF6F7" />
          <stop offset="55%" stopColor="#F5DDE0" />
          <stop offset="88%" stopColor="#DFECE7" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#F9FBF9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="bride-saree" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D68692" />
          <stop offset="55%" stopColor="#B8606E" />
          <stop offset="100%" stopColor="#8F4350" />
        </linearGradient>
        <linearGradient id="bride-zari" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ECD4A2" />
          <stop offset="50%" stopColor="#C89D54" />
          <stop offset="100%" stopColor="#9E7735" />
        </linearGradient>
        <clipPath id="bride-oval">
          <ellipse cx="210" cy="220" rx="148" ry="172" />
        </clipPath>
      </defs>

      <circle cx="210" cy="220" r="198" fill="url(#bride-bg-wash)" />

      {/* Gently swaying floral oval wreath */}
      <motion.g
        opacity="0.9"
        animate={{ rotate: [0.8, -0.8, 0.8] }}
        transition={{ duration: 8.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "210px 220px" }}
      >
        <ellipse cx="210" cy="220" rx="156" ry="180" stroke="#C89D54" strokeWidth="1.5" strokeDasharray="5 6" />
        <ellipse cx="210" cy="220" rx="149" ry="173" stroke="#E8B4B8" strokeWidth="1.8" />
        {[
          [75, 145, -35],
          [65, 220, -15],
          [82, 295, 25],
          [345, 145, 35],
          [355, 220, 15],
          [338, 295, -25],
        ].map(([x, y, rot], idx) => (
          <g key={idx} transform={`translate(${x} ${y}) rotate(${rot})`}>
            <ellipse cx="0" cy="0" rx="16" ry="7" fill="#8CAE9B" opacity="0.85" />
            <ellipse cx="-8" cy="-10" rx="12" ry="5.5" fill="#6D9586" opacity="0.75" transform="rotate(-24)" />
          </g>
        ))}
        {[
          [92, 108, "#E8B4B8"],
          [328, 108, "#E8B4B8"],
          [98, 336, "#1E5B63"],
          [322, 336, "#1E5B63"],
          [210, 400, "#E8B4B8"],
        ].map(([cx, cy, color], idx) => (
          <g key={idx} transform={`translate(${cx} ${cy})`}>
            <circle cx="0" cy="0" r="10.5" fill={color} opacity="0.92" />
            <circle cx="0" cy="0" r="4" fill="#F9FBF9" />
          </g>
        ))}
      </motion.g>

      <g clipPath="url(#bride-oval)">
        <rect x="40" y="30" width="340" height="380" fill="#F9ECEE" />
        <ellipse cx="210" cy="145" rx="140" ry="110" fill="#FFFFFF" opacity="0.92" />
        <path d="M50 305 Q145 262, 235 288 T370 278 L370 400 L50 400 Z" fill="#EAD0D4" opacity="0.52" />

        {/* Flowing Bridal Veil */}
        <motion.g
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        >
          <path d="M150 92 C112 130, 86 245, 76 388 L344 388 C334 245, 308 130, 270 92 Z" fill="#E8B4B8" fillOpacity="0.28" />
          <path d="M150 92 C112 130, 86 245, 76 388" stroke="#C89D54" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M270 92 C308 130, 334 245, 344 388" stroke="#C89D54" strokeWidth="2" strokeDasharray="4 4" />
        </motion.g>

        <g transform="translate(210 240)">
          <motion.g
            animate={{ y: [0, -2.5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          >
            <path d="M-92 158 C-88 76, -68 20, -46 6 C-20 -6, 20 -6, 46 6 C68 20, 88 76, 92 158 Z" fill="url(#bride-saree)" />
            <path d="M-48 8 C-24 62, 16 112, 62 156 L92 156 C54 102, 4 44, -22 2 Z" fill="#8D414F" />
            <path d="M-46 8 C-22 62, 18 112, 62 156" stroke="url(#bride-zari)" strokeWidth="4.5" fill="none" />
            <path d="M-34 4 C-10 56, 28 106, 74 152" stroke="#F4DFB4" strokeWidth="1.4" strokeDasharray="3 4" fill="none" />
            <path d="M-21 -12 Q0 4, 21 -12" stroke="#E7CFA0" strokeWidth="4.2" fill="none" />
            <path d="M-29 4 Q0 42, 29 4" stroke="url(#bride-zari)" strokeWidth="3.5" fill="none" />
            <circle cx="0" cy="24" r="4.5" fill="#C89D54" />
            <circle cx="0" cy="24" r="2" fill="#1E5B63" />
            <path d="M-34 12 C-24 90, 24 90, 34 12" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" fill="none" />
            <path d="M-34 12 C-24 90, 24 90, 34 12" stroke="#E8B4B8" strokeWidth="4.5" strokeDasharray="1 9" strokeLinecap="round" fill="none" />
            <rect x="-13" y="-34" width="26" height="34" rx="10" fill="#E8BD9D" />
            <path d="M-44 -70 C-48 -116, 48 -116, 44 -70 C48 -42, 42 -12, 30 0 L-30 0 C-42 -12, -48 -42, -44 -70 Z" fill="#21272A" />
            <ellipse cx="0" cy="-65" rx="37" ry="44" fill="#F4CFB4" />
            <path d="M0 -114 V-94" stroke="#C89D54" strokeWidth="1.8" />
            <circle cx="0" cy="-93" r="4.2" fill="#E7CFA0" stroke="#1E5B63" strokeWidth="1" />
            <path d="M-38 -74 C-26 -96, -10 -104, 0 -98 C10 -104, 26 -96, 38 -74 C36 -108, -36 -108, -38 -74 Z" fill="#21272A" />
            <path d="M-26 -84 Q-13 -91, -4 -86 M4 -86 Q13 -91, 26 -84" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="1.5 3.6" strokeLinecap="round" fill="none" />
            <circle cx="0" cy="-82" r="3.4" fill="#C45360" />
            <path d="M-21 -76 Q-13 -80, -6 -76" stroke="#2D3639" strokeWidth="1.9" strokeLinecap="round" fill="none" />
            <path d="M6 -76 Q13 -80, 21 -76" stroke="#2D3639" strokeWidth="1.9" strokeLinecap="round" fill="none" />
            <motion.g
              animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
              transition={{ duration: 4.9, repeat: Infinity, delay: 0.6, times: [0, 0.91, 0.94, 0.97, 1] }}
              style={{ transformOrigin: "0px -67px" }}
            >
              <ellipse cx="-13" cy="-67" rx="4.2" ry="4.2" fill="#21272A" />
              <ellipse cx="13" cy="-67" rx="4.2" ry="4.2" fill="#21272A" />
              <circle cx="-11.5" cy="-68.5" r="1.4" fill="#FFFFFF" />
              <circle cx="14.5" cy="-68.5" r="1.4" fill="#FFFFFF" />
            </motion.g>
            <path d="M0 -66 C-1.5 -58, 0 -54, 2 -52" stroke="#D39D7D" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            <circle cx="-3.5" cy="-54" r="3.5" stroke="#C89D54" strokeWidth="1.2" fill="none" />
            <path d="M-8 -42 Q0 -36, 8 -42" stroke="#AD5056" strokeWidth="2.1" strokeLinecap="round" fill="none" />
            <ellipse cx="-20" cy="-56" rx="6.5" ry="3.2" fill="#E8B4B8" opacity="0.58" />
            <ellipse cx="20" cy="-56" rx="6.5" ry="3.2" fill="#E8B4B8" opacity="0.58" />
            <g transform="translate(-38 -56)">
              <circle cx="0" cy="0" r="4" fill="#C89D54" />
              <path d="M-4 4 L4 4 L6 14 L-6 14 Z" fill="#DFBB7A" />
            </g>
            <g transform="translate(38 -56)">
              <circle cx="0" cy="0" r="4" fill="#C89D54" />
              <path d="M-4 4 L4 4 L6 14 L-6 14 Z" fill="#DFBB7A" />
            </g>
            <g transform="translate(0 -103)">
              <path d="M-36 10 C-28 -12, -14 -28, 0 -38 C14 -28, 28 -12, 36 10 Q0 2, -36 10 Z" fill="#FFFFFF" stroke="#DDD4C3" strokeWidth="1.5" />
              <path d="M-32 7 Q0 -1, 32 7" stroke="#C89D54" strokeWidth="2.8" fill="none" />
              <path d="M-20 -10 Q0 -17, 20 -10" stroke="#E8B4B8" strokeWidth="1.8" fill="none" />
              <circle cx="0" cy="-39" r="4.5" fill="#FFFFFF" stroke="#C89D54" strokeWidth="1.3" />
            </g>
          </motion.g>
        </g>
      </g>
    </svg>
  );
}
