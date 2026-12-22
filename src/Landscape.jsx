// The same deterministic landscape is rendered at build time and on the client.
function trees(start, count, step, side, color, scale) {
  return (
    <g fill={color}>
      {Array.from({ length: count }, (_, i) => {
        const x = start + i * step * side;
        const h =
          (28 + ((i * 37) % 61) + 35 * Math.cos(i * 1.7)) *
          scale *
          (1 - (i / count) * 0.93);
        const y = 232 - 49 * (1 - i / count) ** 2;
        return (
          <use
            key={i}
            href="#pine"
            transform={`translate(${x} ${y}) scale(${h / 100})`}
          />
        );
      })}
    </g>
  );
}
export function Landscape() {
  return (
    <svg
      className="landscape"
      viewBox="0 0 1600 260"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="distance" x2="0" y2="1">
          <stop stopColor="#92d7da" stopOpacity=".42" />
          <stop offset="1" stopColor="#a2e8de" stopOpacity=".12" />
        </linearGradient>
        <path
          id="pine"
          d="M-2 0v-12l-21 1 11-13-8 1 12-17-8 3 12-19-9 4 9-17-5 2L0-100l9 33-5-2 9 17-9-4 12 19-8-3 12 17-8-1 11 13-21-1V0Z"
        />
      </defs>
      <path
        fill="url(#distance)"
        d="M0 51 72 102 121 93 198 127 262 105 297 122 345 133 385 124 420 150 460 144 519 164 591 138 681 156 729 146 800 164 917 141 1049 155 1160 117 1244 135 1325 110 1394 121 1450 67 1477 81 1537 39 1550 47 1600 2V260H0Z"
      />
      <path
        fill="#8bd8d6"
        opacity=".34"
        d="M0 95 Q98 107 190 153T370 172T620 180T887 179T1189 165T1402 151T1600 71V260H0Z"
      />
      <path
        fill="#86d5ce"
        opacity=".35"
        d="M0 146Q141 133 330 187T730 206T978 208T1300 178T1600 113V260H0Z"
      />
      <g opacity=".55">
        {trees(-3, 32, 12, 1, "#93d7d0", 0.85)}
        {trees(1600, 33, 12, -1, "#8bd3cd", 0.95)}
      </g>
      <path
        fill="#afe4dc"
        d="M0 159 Q110 199 344 223 T780 242T1170 233Q1400 209 1600 149V260H0Z"
      />
      <g>
        {trees(0, 16, 15, 1, "#85ccc4", 1.18)}
        {trees(1607, 17, 15, -1, "#7dcac2", 1.31)}
      </g>
      <path
        fill="#87cec5"
        d="M0 177 Q215 254 520 254L1100 260Q1415 239 1600 164V260H0Z"
      />
      <path fill="white" d="M0 202 Q365 261 832 232 T1600 210V260H0Z" />
    </svg>
  );
}
export function Spark({ className }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 48" className={className}>
      <path
        fill="currentColor"
        d="M20 0C22 17 24 22 40 24C24 26 22 31 20 48C18 31 16 26 0 24C16 22 18 17 20 0Z"
      />
    </svg>
  );
}
export function StoreIcon() {
  return (
    <svg width="20" height="22" aria-hidden="true" viewBox="0 0 26 29">
      <path fill="#46baff" d="M1 1L15 14.5 1 28Z" />
      <path fill="#39d685" d="M1 1Q2 0 4 1L20 10 15 15Z" />
      <path fill="#ff535f" d="M1 28Q2 29 4 28L20 19 15 14Z" />
      <path fill="#ffcc47" d="M15 14.5L19.6 10 25 13Q27 14.5 25 16L19.6 19Z" />
    </svg>
  );
}
