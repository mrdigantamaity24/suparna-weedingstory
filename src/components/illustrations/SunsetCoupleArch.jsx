import { motion } from "framer-motion";
import { WatercolorDefs } from "./WatercolorDefs";

export function SunsetCoupleArch({ className = "", style = {}, ...props }) {
  return (
    <svg
      viewBox="0 0 1080 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ width: "100%", height: "auto", display: "block", ...style }}
      role="img"
      aria-label="পুষ্পতোরণের নিচে হাতে হাত রেখে নতুন পথচলার সূর্যাস্ত দৃশ্য"
      {...props}
    >
      <WatercolorDefs idPrefix="sunset" />

      <defs>
        <linearGradient id="sunset-sky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F9FBF9" />
          <stop offset="30%" stopColor="#F5ECEF" />
          <stop offset="68%" stopColor="#EBC6CC" />
          <stop offset="100%" stopColor="#F5DFC2" />
        </linearGradient>
        <radialGradient id="sunset-orb" cx="50%" cy="62%" r="44%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="30%" stopColor="#FAE7C4" stopOpacity="0.74" />
          <stop offset="70%" stopColor="#E8B4B8" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F9FBF9" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sunset-meadow" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8CAE9B" />
          <stop offset="55%" stopColor="#6D9586" />
          <stop offset="100%" stopColor="#F9FBF9" />
        </linearGradient>
        <linearGradient id="petal-path" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F5ECE2" />
          <stop offset="100%" stopColor="#DFD2C5" />
        </linearGradient>
        <linearGradient id="sunset-mask-grad-x" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="black" />
          <stop offset="10%" stopColor="white" />
          <stop offset="90%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </linearGradient>
        <linearGradient id="sunset-mask-grad-y" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="black" />
          <stop offset="10%" stopColor="white" />
          <stop offset="86%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </linearGradient>
        <mask id="sunset-mask-x" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="520">
          <rect x="0" y="0" width="1080" height="520" fill="url(#sunset-mask-grad-x)" />
        </mask>
        <mask id="sunset-mask-y" maskUnits="userSpaceOnUse" x="0" y="0" width="1080" height="520">
          <rect x="0" y="0" width="1080" height="520" fill="url(#sunset-mask-grad-y)" />
        </mask>
      </defs>

      <g mask="url(#sunset-mask-x)">
        <g mask="url(#sunset-mask-y)">
          <rect width="1080" height="520" fill="url(#sunset-sky)" />
          <ellipse cx="540" cy="300" rx="460" ry="240" fill="url(#sunset-orb)" />

          {/* Pulsing Sunset Orb */}
          <motion.circle
            cx="540"
            cy="285"
            r="62"
            fill="#FFFDF8"
            animate={{ scale: [1, 1.05, 1], opacity: [0.85, 0.96, 0.85] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "540px 285px" }}
          />

          {/* Drifting Sunset Clouds */}
          <motion.g
            filter="url(#sunset-watercolor-wash)"
            opacity="0.78"
            animate={{ x: [-10, 12, -10] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M160 170 C210 138, 290 140, 330 165 C365 142, 420 155, 435 178 C340 190, 220 186, 160 170 Z" fill="#FFFFFF" />
            <path d="M645 162 C695 136, 775 134, 825 162 C865 145, 920 155, 930 176 C840 186, 725 184, 645 162 Z" fill="#FFFFFF" />
          </motion.g>

          {/* Distant Ridge & Rolling Meadow + Petal Path */}
          <path d="M0 325 Q180 265, 360 305 T740 295 T1080 315 L1080 410 L0 410 Z" fill="#A6BEBA" opacity="0.6" />
          <path d="M0 350 Q260 315, 540 340 T1080 335 L1080 520 L0 520 Z" fill="url(#sunset-meadow)" />
          <path d="M505 338 C515 380, 480 445, 415 520 L665 520 C600 445, 565 380, 575 338 Z" fill="url(#petal-path)" opacity="0.88" />

          {[
            [490, 435, "#E8B4B8"],
            [565, 445, "#E3A34D"],
            [520, 465, "#1E5B63"],
            [465, 488, "#E3A34D"],
            [595, 492, "#E8B4B8"],
            [545, 502, "#C47681"],
          ].map(([cx, cy, color], idx) => (
            <ellipse
              key={idx}
              cx={cx}
              cy={cy}
              rx="6"
              ry="3"
              fill={color}
              opacity="0.8"
              transform={`rotate(${idx * 28} ${cx} ${cy})`}
            />
          ))}

          {/* Couple Walking Hand-in-Hand */}
          <g transform="translate(540 330)">
            <motion.g
              animate={{ y: [0, -3.5, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
            >
              <ellipse cx="0" cy="76" rx="68" ry="11" fill="#4E7363" opacity="0.28" />

              {/* Groom */}
              <g transform="translate(-26 0)">
                <motion.g
                  animate={{ rotate: [-0.6, 0.8, -0.6] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transformOrigin: "0px 70px" }}
                >
                  <path d="M-16 8 L18 8 L22 72 C8 76, -8 76, -20 72 Z" fill="#F5F3EC" stroke="#D4CFC2" strokeWidth="1" />
                  <path d="M-19 -44 C-22 -20, -20 8, -16 22 L18 22 C22 8, 22 -20, 18 -44 C10 -50, -10 -50, -19 -44 Z" fill="#FFFFFF" />
                  <path d="M-18 -44 C-8 -18, 10 4, 22 24 L14 30 C2 10, -12 -14, -22 -40 Z" fill="#1E5B63" />
                  <path d="M-18 -44 C-8 -18, 10 4, 22 24" stroke="#C89D54" strokeWidth="1.8" fill="none" />
                  <path d="M16 -38 C24 -20, 26 -2, 24 12" stroke="#F5F3EC" strokeWidth="8" strokeLinecap="round" fill="none" />
                  <circle cx="0" cy="-60" r="14" fill="#232B2E" />
                  <path d="M-14 -64 C-10 -80, -4 -98, 0 -108 C4 -98, 10 -80, 14 -64 Q0 -60, -14 -64 Z" fill="#FFFFFF" stroke="#C89D54" strokeWidth="1" />
                </motion.g>
              </g>

              {/* Bride */}
              <g transform="translate(24 4)">
                <motion.g
                  animate={{ rotate: [0.6, -0.8, 0.6] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                  style={{ transformOrigin: "0px 70px" }}
                >
                  <path d="M-16 -14 L18 -14 L26 68 C8 74, -10 74, -24 68 Z" fill="#B8606E" />
                  <path d="M-24 60 Q2 67, 26 59 L26 68 C8 74, -10 74, -24 68 Z" fill="#C89D54" />
                  <motion.path
                    d="M-12 -64 C16 -46, 36 0, 44 46 C26 54, 4 50, -8 42 C-12 4, -14 -34, -12 -64 Z"
                    fill="#E8B4B8"
                    fillOpacity="0.86"
                    animate={{ skewX: [0, 3, -1, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    style={{ transformOrigin: "-10px -64px" }}
                  />
                  <path d="M-10 -64 C18 -46, 36 0, 44 46" stroke="#C89D54" strokeWidth="1.8" fill="none" />
                  <path d="M-14 -34 C-22 -18, -24 0, -24 10" stroke="#B8606E" strokeWidth="7" strokeLinecap="round" fill="none" />
                  <circle cx="0" cy="-58" r="13.5" fill="#21272A" />
                  <path d="M-9 -50 Q0 -44, 9 -50" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" />
                  <path d="M-12 -64 C-8 -76, -4 -82, 0 -86 C4 -82, 8 -76, 12 -64 Z" fill="#FFFFFF" stroke="#C89D54" strokeWidth="1" />
                </motion.g>
              </g>

              <circle cx="-1" cy="14" r="4.5" fill="#E8BD9D" />
            </motion.g>
          </g>

          {/* Grand Floral Arch & Swaying Jasmine Garlands */}
          <g>
            <path d="M225 510 C225 220, 345 78, 540 68 C735 78, 855 220, 855 510" stroke="#5E8271" strokeWidth="12" strokeLinecap="round" fill="none" />
            <path d="M242 510 C244 235, 360 95, 540 86 C720 95, 836 235, 838 510" stroke="#8CAE9B" strokeWidth="5" strokeLinecap="round" fill="none" />
            {[350, 415, 480, 600, 665, 730].map((gx, idx) => (
              <g key={gx} transform={`translate(${gx} ${92 + Math.abs(540 - gx) * 0.45})`}>
                <motion.g
                  animate={{ rotate: [-2.2, 2.2, -2.2] }}
                  transition={{ duration: 4 + (idx % 3) * 0.7, repeat: Infinity, delay: idx * 0.25, ease: "easeInOut" }}
                  style={{ transformOrigin: "0px 0px" }}
                >
                  <path d="M0 0 V52" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="3 4" />
                  <circle cx="0" cy="24" r="4.5" fill="#E3A34D" />
                  <circle cx="0" cy="48" r="5" fill={idx % 2 === 0 ? "#E8B4B8" : "#1E5B63"} />
                </motion.g>
              </g>
            ))}
            {[
              [245, 340, "#E8B4B8"],
              [272, 240, "#1E5B63"],
              [332, 155, "#E3A34D"],
              [425, 98, "#E8B4B8"],
              [540, 72, "#C47681"],
              [655, 98, "#E8B4B8"],
              [748, 155, "#E3A34D"],
              [808, 240, "#1E5B63"],
              [835, 340, "#E8B4B8"],
            ].map(([cx, cy, color], idx) => (
              <g key={idx} transform={`translate(${cx} ${cy})`}>
                <ellipse cx="-16" cy="4" rx="16" ry="8" fill="#6D9586" transform="rotate(-25)" />
                <ellipse cx="16" cy="4" rx="16" ry="8" fill="#8CAE9B" transform="rotate(25)" />
                <circle cx="0" cy="0" r="13" fill={color} opacity="0.94" />
                <circle cx="0" cy="0" r="4.5" fill="#FFF3CF" />
              </g>
            ))}
          </g>

          {/* Drifting Blossom Petals */}
          {[
            [390, 210],
            [455, 165],
            [635, 185],
            [690, 245],
            [520, 230],
          ].map(([cx, cy], idx) => (
            <motion.ellipse
              key={idx}
              cx={cx}
              cy={cy}
              rx="5"
              ry="2.6"
              fill={idx % 2 === 0 ? "#E8B4B8" : "#F5DFC2"}
              animate={{ y: [0, 18, 0], x: [0, 12, 0], rotate: [0, 40, 0] }}
              transition={{ duration: 4.5 + idx * 0.6, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </g>
      </g>
    </svg>
  );
}
