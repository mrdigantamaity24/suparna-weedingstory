import { motion } from "framer-motion";
import { WatercolorDefs } from "./WatercolorDefs";

export function HeroCountrysideScene({ className = "", style = {}, ...props }) {
  return (
    <svg
      viewBox="0 0 1200 720"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: "100%", height: "auto", display: "block", ...style }}
      role="img"
      aria-label="বাংলার প্রকৃতির মাঝে শুভম ও সুপর্ণার শুভ বিবাহের চিত্রকল্প"
      {...props}
    >
      <WatercolorDefs idPrefix="hero" />

      <defs>
        <linearGradient id="hero-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F9FBF9" />
          <stop offset="35%" stopColor="#F7ECEE" />
          <stop offset="72%" stopColor="#F0DFE2" />
          <stop offset="100%" stopColor="#F9FBF9" />
        </linearGradient>
        <radialGradient id="hero-sun-halo" cx="50%" cy="40%" r="48%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="30%" stopColor="#F8E7CE" stopOpacity="0.68" />
          <stop offset="70%" stopColor="#E8B4B8" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#F9FBF9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="distant-hills" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#BFD5CE" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#8CAE9B" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="mid-hills" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A6C4B6" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#6D9586" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="meadow-ground" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A2C0B0" />
          <stop offset="45%" stopColor="#7FA593" />
          <stop offset="100%" stopColor="#F9FBF9" />
        </linearGradient>
        <linearGradient id="pond-shimmer" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D7E6E4" stopOpacity="0.62" />
          <stop offset="50%" stopColor="#FFF8EE" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#E4D2D6" stopOpacity="0.62" />
        </linearGradient>
        <linearGradient id="teal-silk-drape" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2A747D" />
          <stop offset="50%" stopColor="#1E5B63" />
          <stop offset="100%" stopColor="#134047" />
        </linearGradient>
        <linearGradient id="lotus-benarasi" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D88A96" />
          <stop offset="50%" stopColor="#B8606E" />
          <stop offset="100%" stopColor="#8F4350" />
        </linearGradient>
        <linearGradient id="ivory-silk" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#F5F3EC" />
          <stop offset="100%" stopColor="#E3DFD3" />
        </linearGradient>
        <linearGradient id="gold-zari" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EAD3A3" />
          <stop offset="50%" stopColor="#C89D54" />
          <stop offset="100%" stopColor="#9E7735" />
        </linearGradient>
        <linearGradient id="hero-mask-grad-x" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="black" />
          <stop offset="9%" stopColor="white" />
          <stop offset="91%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </linearGradient>
        <linearGradient id="hero-mask-grad-y" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="black" />
          <stop offset="10%" stopColor="white" />
          <stop offset="88%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </linearGradient>
        <mask id="hero-mask-x" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="720">
          <rect x="0" y="0" width="1200" height="720" fill="url(#hero-mask-grad-x)" />
        </mask>
        <mask id="hero-mask-y" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="720">
          <rect x="0" y="0" width="1200" height="720" fill="url(#hero-mask-grad-y)" />
        </mask>
      </defs>

      <g mask="url(#hero-mask-x)">
        <g mask="url(#hero-mask-y)">
          <rect width="1200" height="720" fill="url(#hero-sky)" />
          <ellipse cx="600" cy="300" rx="520" ry="300" fill="url(#hero-sun-halo)" />

          {/* Drifting Watercolor Clouds */}
          <motion.g
            filter="url(#hero-watercolor-wash)"
            opacity="0.86"
            animate={{ x: [-12, 14, -12] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M110 215 C140 165, 220 155, 265 182 C295 140, 385 138, 425 180 C465 170, 515 190, 520 222 C430 232, 200 232, 110 215 Z" fill="#FFFFFF" />
            <path d="M710 198 C745 148, 835 145, 880 175 C920 135, 1005 145, 1035 186 C1070 182, 1110 202, 1110 224 C990 232, 810 230, 710 198 Z" fill="#FFFFFF" />
            <path d="M165 215 C240 226, 420 226, 495 216" stroke="#E8B4B8" strokeWidth="12" strokeLinecap="round" opacity="0.38" />
            <path d="M750 206 C840 220, 990 220, 1080 210" stroke="#E8B4B8" strokeWidth="12" strokeLinecap="round" opacity="0.38" />
          </motion.g>

          {/* Pulsing Sun Orb & Rotating Dashed Brass Ring */}
          <motion.circle
            cx="600"
            cy="252"
            r="76"
            fill="#FFFDF8"
            animate={{ scale: [1, 1.04, 1], opacity: [0.85, 0.96, 0.85] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "600px 252px" }}
          />
          <motion.circle
            cx="600"
            cy="252"
            r="96"
            stroke="#C89D54"
            strokeWidth="1"
            strokeDasharray="4 6"
            opacity="0.4"
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "600px 252px" }}
          />

          {/* Distant & Mid Hills, Shimmering Pond, Meadow Ground */}
          <g filter="url(#hero-watercolor-soft)">
            <path d="M0 390 Q170 315, 340 365 T690 350 T1020 365 L1200 340 L1200 500 L0 500 Z" fill="url(#distant-hills)" />
            <path d="M70 385 Q95 340, 130 375 Q160 335, 195 378 Q225 352, 250 382 L250 430 L70 430 Z" fill="#82AA99" opacity="0.55" />
            <path d="M910 382 Q945 332, 985 372 Q1020 328, 1060 370 Q1095 345, 1135 380 L1135 430 L910 430 Z" fill="#82AA99" opacity="0.55" />
          </g>
          <path d="M0 430 Q210 385, 430 422 T890 412 T1200 428 L1200 560 L0 560 Z" fill="url(#mid-hills)" />
          <path d="M150 495 Q410 472, 600 492 T1040 485 Q950 520, 620 518 T150 495 Z" fill="url(#pond-shimmer)" />
          <path d="M360 496 H490 M660 502 H810 M520 508 H615" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          <path d="M0 500 Q310 468, 600 488 T1200 492 L1200 720 L0 720 Z" fill="url(#meadow-ground)" />

          {/* Distant Village Cottage */}
          <g opacity="0.72" transform="translate(215 390)">
            <path d="M0 24 L26 6 L54 24 Z" fill="#1E5B63" />
            <rect x="6" y="24" width="42" height="22" fill="#F6F2EB" />
            <rect x="21" y="31" width="11" height="15" fill="#C89D54" opacity="0.85" />
          </g>

          {/* Floral Wedding Arch & Swaying Garland Strings */}
          <g opacity="0.94">
            <path d="M365 565 C365 320, 440 165, 600 150 C760 165, 835 320, 835 565" stroke="#5E8271" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M378 565 C382 335, 452 182, 600 168 C748 182, 818 335, 822 565" stroke="#C89D54" strokeWidth="2.2" strokeDasharray="4 5" fill="none" opacity="0.8" />
            {[425, 475, 535, 665, 725, 775].map((xPos, idx) => (
              <g key={xPos} transform={`translate(${xPos} ${180 + Math.abs(600 - xPos) * 0.42})`}>
                <motion.g
                  animate={{ rotate: [-2.5, 2.5, -2.5] }}
                  transition={{ duration: 4.2 + (idx % 3) * 0.6, repeat: Infinity, delay: idx * 0.25, ease: "easeInOut" }}
                  style={{ transformOrigin: "0px 0px" }}
                >
                  <path d="M0 0 V58" stroke="#FFFFFF" strokeWidth="2.2" strokeDasharray="3 4" />
                  <circle cx="0" cy="18" r="5" fill="#E3A34D" opacity="0.92" />
                  <circle cx="0" cy="36" r="4.5" fill={idx % 2 === 0 ? "#E8B4B8" : "#F5DFC2"} />
                  <circle cx="0" cy="56" r="5.5" fill="#1E5B63" opacity="0.85" />
                </motion.g>
              </g>
            ))}
            {[
              [405, 315, "#E8B4B8"],
              [442, 232, "#1E5B63"],
              [515, 175, "#E3A34D"],
              [600, 152, "#C47681"],
              [685, 175, "#E3A34D"],
              [758, 232, "#1E5B63"],
              [795, 315, "#E8B4B8"],
            ].map(([cx, cy, color], idx) => (
              <g key={idx} transform={`translate(${cx} ${cy})`}>
                <circle cx="-12" cy="4" r="10" fill="#7FA593" opacity="0.88" />
                <circle cx="12" cy="6" r="9" fill="#8CAE9B" opacity="0.88" />
                <circle cx="0" cy="0" r="11" fill={color} opacity="0.94" />
                <circle cx="0" cy="0" r="4" fill="#FFF8E2" />
              </g>
            ))}
          </g>

          {/* Groom & Bride Standing Together Under Arch */}
          <g transform="translate(600 412)">
            <ellipse cx="0" cy="164" rx="145" ry="20" fill="#4E7363" opacity="0.24" />

            {/* Groom */}
            <g transform="translate(-68 0)">
              <motion.g
                animate={{ y: [0, -2.5, 0], rotate: [-0.4, 0.5, -0.4] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "0px 140px" }}
              >
                <path d="M-34 38 L34 38 L44 152 C20 158, -20 158, -42 152 Z" fill="url(#ivory-silk)" stroke="#D5CFC1" strokeWidth="1.2" />
                <path d="M-4 44 L-10 153 M5 44 L8 153 M0 46 L0 155" stroke="#CBC4B4" strokeWidth="1.1" />
                <path d="M-38 145 Q0 153, 38 145" stroke="url(#gold-zari)" strokeWidth="2.5" fill="none" />
                <path d="M-38 -56 C-42 -20, -42 28, -36 66 C-12 72, 16 72, 38 66 C42 24, 42 -22, 38 -56 C24 -66, -24 -66, -38 -56 Z" fill="url(#ivory-silk)" stroke="#D5CFC1" strokeWidth="1.2" />
                <path d="M-11 -62 Q0 -52, 11 -62" stroke="url(#gold-zari)" strokeWidth="3" fill="none" />
                <path d="M0 -55 V-8" stroke="url(#gold-zari)" strokeWidth="2" />
                <circle cx="0" cy="-42" r="2" fill="#C89D54" />
                <circle cx="0" cy="-28" r="2" fill="#C89D54" />
                <path d="M-38 -52 C-54 -25, -52 12, -36 32 L-24 24 C-34 8, -34 -18, -26 -42 Z" fill="url(#ivory-silk)" stroke="#D5CFC1" strokeWidth="1" />
                <path d="M36 -50 C52 -24, 58 6, 66 22 L52 28 C44 12, 38 -10, 26 -38 Z" fill="url(#ivory-silk)" stroke="#D5CFC1" strokeWidth="1" />
                <path d="M-34 -58 C-18 -20, 10 12, 34 40 L44 30 C24 2, -2 -30, -18 -62 Z" fill="url(#teal-silk-drape)" />
                <path d="M-34 -58 C-18 -20, 10 12, 34 40" stroke="url(#gold-zari)" strokeWidth="2.4" fill="none" />
                <path d="M-24 -60 C-10 -24, 16 6, 40 34" stroke="url(#gold-zari)" strokeWidth="1.2" fill="none" opacity="0.8" />
                <rect x="-8" y="-82" width="16" height="22" rx="6" fill="#E4B898" />
                <ellipse cx="2" cy="-102" rx="22" ry="26" fill="#EBC4A6" />
                <path d="M-21 -106 C-22 -128, 22 -130, 24 -104 C20 -116, -12 -118, -21 -106 Z" fill="#232B2E" />
                <path d="M-7 -104 Q-3 -107, 1 -104" stroke="#2D3639" strokeWidth="1.6" strokeLinecap="round" />
                <path d="M9 -104 Q13 -107, 17 -104" stroke="#2D3639" strokeWidth="1.6" strokeLinecap="round" />
                <motion.g
                  animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
                  transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.92, 0.95, 0.98, 1] }}
                  style={{ transformOrigin: "5px -100px" }}
                >
                  <circle cx="-3" cy="-100" r="1.7" fill="#232B2E" />
                  <circle cx="13" cy="-100" r="1.7" fill="#232B2E" />
                </motion.g>
                <path d="M3 -90 Q7 -87, 11 -90" stroke="#A65E58" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <ellipse cx="-8" cy="-95" rx="4" ry="2.2" fill="#E8B4B8" opacity="0.55" />
                <ellipse cx="16" cy="-95" rx="4" ry="2.2" fill="#E8B4B8" opacity="0.55" />
                <g transform="translate(1 -118)">
                  <path d="M-22 2 C-16 -12, -8 -44, 0 -64 C8 -44, 16 -12, 22 2 Q0 8, -22 2 Z" fill="#FFFFFF" stroke="#DDD6C5" strokeWidth="1.2" />
                  <path d="M-19 0 Q0 6, 19 0" stroke="#C89D54" strokeWidth="2.5" fill="none" />
                  <path d="M-13 -18 Q0 -13, 13 -18" stroke="#1E5B63" strokeWidth="1.5" fill="none" />
                  <path d="M-7 -36 Q0 -32, 7 -36" stroke="#C89D54" strokeWidth="1.5" fill="none" />
                  <circle cx="0" cy="-65" r="3.5" fill="#FFFFFF" stroke="#C89D54" strokeWidth="1" />
                </g>
                <path d="M-16 -56 C-12 -14, 12 -14, 16 -56" stroke="#F6F4EF" strokeWidth="7" strokeLinecap="round" fill="none" />
                <path d="M-16 -56 C-12 -14, 12 -14, 16 -56" stroke="#E3A34D" strokeWidth="3.5" strokeDasharray="1 7" strokeLinecap="round" fill="none" />
              </motion.g>
            </g>

            {/* Bride */}
            <g transform="translate(62 4)">
              <motion.g
                animate={{ y: [0, -2.5, 0], rotate: [0.4, -0.5, 0.4] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                style={{ transformOrigin: "0px 140px" }}
              >
                <path d="M-32 -28 C-40 30, -48 100, -54 150 C-18 158, 22 158, 52 148 C46 95, 36 28, 30 -28 Z" fill="url(#lotus-benarasi)" />
                <path d="M-14 15 L-18 150 M-2 15 L-3 152 M10 15 L12 151 M22 15 L26 148" stroke="#7A3441" strokeWidth="1.3" opacity="0.65" />
                <path d="M-53 136 C-18 145, 22 145, 51 134 L52 148 C22 158, -18 158, -54 150 Z" fill="url(#gold-zari)" opacity="0.94" />
                <path d="M-51 131 C-18 139, 22 139, 49 129" stroke="#F4DFB4" strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
                <path d="M-28 -58 C-32 -32, -30 -8, -26 6 L28 6 C32 -10, 32 -34, 26 -58 Z" fill="#1E5B63" />
                <path d="M-28 -56 C-10 -22, 14 8, 32 24 L38 6 C20 -12, -2 -40, -14 -60 Z" fill="url(#lotus-benarasi)" />
                <path d="M-28 -56 C-10 -22, 14 8, 32 24" stroke="url(#gold-zari)" strokeWidth="2.8" fill="none" />
                <motion.path
                  d="M-22 -118 C-38 -88, -44 -20, -48 45 C-28 52, 34 48, 48 35 C44 -24, 34 -88, 18 -118 Z"
                  fill="#E8B4B8"
                  fillOpacity="0.32"
                  stroke="#C89D54"
                  strokeWidth="1"
                  animate={{ skewX: [0, 2.2, -0.8, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transformOrigin: "0px -118px" }}
                />
                <path d="M-28 -52 C-42 -26, -46 0, -54 16 L-44 22 C-34 6, -28 -16, -20 -42 Z" fill="#EBC4A6" />
                <circle cx="-48" cy="14" r="3" fill="#FFFFFF" />
                <circle cx="-46" cy="11" r="3" fill="#C45360" />
                <path d="M-12 -60 Q0 -44, 12 -60" stroke="#EAD09A" strokeWidth="3.2" fill="none" />
                <circle cx="0" cy="-50" r="2.6" fill="#C89D54" />
                <rect x="-7" y="-82" width="14" height="22" rx="5" fill="#E4B898" />
                <ellipse cx="-2" cy="-100" rx="20" ry="24" fill="#F0CCB0" />
                <path d="M-22 -102 C-22 -125, 18 -126, 20 -100 C12 -114, -12 -114, -22 -102 Z" fill="#21272A" />
                <circle cx="-4" cy="-107" r="2.1" fill="#C45360" />
                <path d="M-13 -112 Q-4 -116, 5 -112" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="1.2 2.2" fill="none" />
                <path d="M-13 -101 Q-9 -98, -5 -101" stroke="#2D3639" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <path d="M1 -101 Q5 -98, 9 -101" stroke="#2D3639" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <path d="M-6 -90 Q-2 -87, 2 -90" stroke="#B2595D" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <ellipse cx="-12" cy="-95" rx="3.8" ry="2" fill="#E8B4B8" opacity="0.58" />
                <ellipse cx="6" cy="-95" rx="3.8" ry="2" fill="#E8B4B8" opacity="0.58" />
                <circle cx="17" cy="-94" r="2.8" fill="#C89D54" />
                <path d="M15 -90 L19 -90 L21 -84 L13 -84 Z" fill="#C89D54" />
                <g transform="translate(-1 -118)">
                  <path d="M-20 4 C-16 -10, -8 -20, 0 -26 C8 -20, 16 -10, 20 4 Q0 0, -20 4 Z" fill="#FFFFFF" stroke="#DDD4C3" strokeWidth="1.2" />
                  <path d="M-17 3 Q0 -3, 17 3" stroke="#C89D54" strokeWidth="2" fill="none" />
                  <circle cx="0" cy="-26" r="3" fill="#FFFFFF" stroke="#C89D54" strokeWidth="1" />
                </g>
                <path d="M-14 -56 C-10 -20, 10 -20, 14 -56" stroke="#F6F4EF" strokeWidth="6.5" strokeLinecap="round" fill="none" />
                <path d="M-14 -56 C-10 -20, 10 -20, 14 -56" stroke="#E8B4B8" strokeWidth="3" strokeDasharray="1 6" strokeLinecap="round" fill="none" />
              </motion.g>
            </g>

            {/* Joined Hands & Floral Garland */}
            <motion.g
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              <circle cx="-1" cy="24" r="6" fill="#E8BD9D" />
              <path d="M-12 24 Q0 42, 14 24" stroke="#F6F4EF" strokeWidth="5" strokeLinecap="round" fill="none" />
              <path d="M-12 24 Q0 42, 14 24" stroke="#E3A34D" strokeWidth="2.5" strokeDasharray="1 5" strokeLinecap="round" fill="none" />
            </motion.g>
          </g>

          {/* Swaying Kashphool Reeds (Left & Right) */}
          <motion.g
            animate={{ rotate: [-1.2, 1.4, -1.2] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "140px 670px" }}
          >
            {[
              [85, 680, 505],
              [125, 690, 520],
              [165, 685, 535],
              [205, 695, 555],
            ].map(([x, y1, y2], idx) => (
              <g key={idx}>
                <path d={`M${x} ${y1} Q${x + 12} ${(y1 + y2) / 2}, ${x + 6} ${y2}`} stroke="#5E8271" strokeWidth="2" fill="none" />
                <ellipse cx={x + 7} cy={y2} rx="8" ry="26" fill="#FFFFFF" opacity="0.92" transform={`rotate(8 ${x + 7} ${y2})`} />
                <ellipse cx={x + 7} cy={y2} rx="4" ry="20" fill="#EAE6DA" opacity="0.72" transform={`rotate(8 ${x + 7} ${y2})`} />
              </g>
            ))}
          </motion.g>

          <motion.g
            animate={{ rotate: [1.2, -1.4, 1.2] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "1050px 670px" }}
          >
            {[
              [990, 695, 545],
              [1035, 688, 520],
              [1078, 692, 505],
              [1118, 685, 528],
            ].map(([x, y1, y2], idx) => (
              <g key={idx}>
                <path d={`M${x} ${y1} Q${x - 12} ${(y1 + y2) / 2}, ${x - 6} ${y2}`} stroke="#5E8271" strokeWidth="2" fill="none" />
                <ellipse cx={x - 7} cy={y2} rx="8" ry="26" fill="#FFFFFF" opacity="0.92" transform={`rotate(-8 ${x - 7} ${y2})`} />
                <ellipse cx={x - 7} cy={y2} rx="4" ry="20" fill="#EAE6DA" opacity="0.72" transform={`rotate(-8 ${x - 7} ${y2})`} />
              </g>
            ))}
          </motion.g>

          {/* Overhead Blossom Branches */}
          <g opacity="0.9">
            <path d="M-10 90 Q120 115, 225 60" stroke="#5C5048" strokeWidth="7" strokeLinecap="round" fill="none" />
            <path d="M1210 105 Q1075 130, 965 72" stroke="#5C5048" strokeWidth="7" strokeLinecap="round" fill="none" />
            {[
              [55, 95],
              [115, 110],
              [175, 82],
              [1140, 108],
              [1075, 122],
              [1015, 90],
            ].map(([cx, cy], idx) => (
              <g key={idx} transform={`translate(${cx} ${cy})`}>
                <ellipse cx="-14" cy="4" rx="14" ry="7" fill="#8CAE9B" transform="rotate(-20)" />
                <ellipse cx="14" cy="6" rx="14" ry="7" fill="#6D9586" transform="rotate(22)" />
                <circle cx="0" cy="0" r="8" fill={idx % 2 === 0 ? "#E8B4B8" : "#1E5B63"} opacity="0.9" />
                <circle cx="0" cy="0" r="2.8" fill="#FFF3CF" />
              </g>
            ))}
          </g>

          {/* Warm Floating Fireflies */}
          {[
            [330, 260, 0],
            [470, 195, 0.9],
            [730, 200, 1.5],
            [865, 270, 0.5],
            [410, 415, 1.1],
            [790, 405, 1.8],
          ].map(([cx, cy, delay], idx) => (
            <motion.circle
              key={idx}
              cx={cx}
              cy={cy}
              r="3.2"
              fill="#FFF3C8"
              filter="url(#hero-warm-glow)"
              animate={{ opacity: [0.25, 0.95, 0.25], y: [0, -8, 0] }}
              transition={{ duration: 3.4 + (idx % 3), repeat: Infinity, delay, ease: "easeInOut" }}
            />
          ))}
        </g>
      </g>
    </svg>
  );
}
