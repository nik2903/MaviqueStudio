export function BoyPortraitIllustration() {
  return (
    <svg
      viewBox="0 0 400 440"
      role="img"
      aria-label="Editorial illustration of Naitik, boy designer at Mavique Studio"
      className="w-full h-full block"
    >
      {/* Sky-blue backdrop */}
      <rect width="400" height="440" fill="#B7E3FF" />

      {/* Warm yellow studio halo */}
      <circle cx="200" cy="212" r="142" fill="#FFD43B" />

      {/* Shoulders & coral crewneck sweater */}
      <path
        d="M58 440 C66 352 118 320 200 320 C282 320 334 352 342 440 Z"
        fill="#F85633"
      />
      {/* Sweater collar rib */}
      <path
        d="M154 323 C172 345 228 345 246 323"
        fill="none"
        stroke="#DF4322"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {/* White undershirt peek */}
      <path
        d="M168 321 C184 334 216 334 232 321 L222 315 L178 315 Z"
        fill="#FFFFFF"
      />

      {/* Neck & chin shadow */}
      <rect x="175" y="260" width="50" height="66" rx="22" fill="#BA754B" />
      <path
        d="M175 280 C191 295 209 295 225 280 L225 266 L175 266 Z"
        fill="#A46139"
      />

      {/* Back hair base */}
      <path
        d="M133 190 C130 132 162 96 202 96 C244 96 272 132 267 190 Z"
        fill="#1E1917"
      />

      {/* Ears */}
      <circle cx="136" cy="204" r="14" fill="#BA754B" />
      <circle cx="264" cy="204" r="14" fill="#BA754B" />
      <path
        d="M133 200 Q137 204 134 209"
        fill="none"
        stroke="#9B5B37"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M267 200 Q263 204 266 209"
        fill="none"
        stroke="#9B5B37"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Head / Jawline */}
      <path
        d="M140 165 C140 120 166 106 200 106 C234 106 260 120 260 165 L260 218 C260 256 233 280 200 280 C167 280 140 256 140 218 Z"
        fill="#C98256"
      />

      {/* Styled modern short wavy boy hair / quiff */}
      <path
        d="M136 184 C131 150 138 112 166 96 C188 84 226 84 247 102 C266 118 269 152 264 184 C258 160 250 148 242 141 C224 146 202 142 180 135 C163 142 149 158 136 184 Z"
        fill="#1E1917"
      />
      {/* Top hair volume curl */}
      <path
        d="M164 98 C184 74 228 76 248 102 C230 96 208 98 188 104 C178 107 170 104 164 98 Z"
        fill="#2B2320"
      />

      {/* Eyebrows */}
      <path
        d="M156 177 Q170 169 184 176"
        fill="none"
        stroke="#1E1917"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M216 176 Q230 169 244 177"
        fill="none"
        stroke="#1E1917"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Happy expressive eyes */}
      <circle cx="171" cy="197" r="6" fill="#1E1917" />
      <circle cx="229" cy="197" r="6" fill="#1E1917" />
      <circle cx="173" cy="195" r="2" fill="#FFFFFF" />
      <circle cx="231" cy="195" r="2" fill="#FFFFFF" />

      {/* Subtle warm cheek glow */}
      <ellipse cx="158" cy="217" rx="12" ry="6.5" fill="#E36D56" opacity="0.38" />
      <ellipse cx="242" cy="217" rx="12" ry="6.5" fill="#E36D56" opacity="0.38" />

      {/* Nose */}
      <path
        d="M200 190 L200 214 Q200 220 194 220"
        fill="none"
        stroke="#9B5B37"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Friendly smile */}
      <path d="M180 236 Q200 255 220 236 Z" fill="#FFFFFF" />
      <path
        d="M180 236 Q200 255 220 236"
        fill="none"
        stroke="#8B4E2D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Light clean modern stubble accent */}
      <path
        d="M168 249 Q200 274 232 249"
        fill="none"
        stroke="#1E1917"
        strokeOpacity="0.16"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
