// src/components/PaymentModels/PaymentNumberShapeBg.jsx

const SHAPE_W = 85;
const SHAPE_H = 86;

export function PaymentNumberShapeBg({ index }) {
  const clipId = `pm-num-clip-${index}`;
  const gradientId = `pm-num-grad-${index}`;
  const delaySec = -(index * 1.2); // сдвиг волны по карточкам

  return (
    <svg
      className="payments__shape-svg"
      width={SHAPE_W}
      height={SHAPE_H}
      viewBox={`0 0 ${SHAPE_W} ${SHAPE_H}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* форма */}
        <clipPath id={clipId}>
          <path
            d="M0 0H66C76.4934 0 85 8.50659 85 19V86C85 86 72.9686 82.1126
             65.188 79.9649C57.4073 77.8172 40.8415 75.1188 28.7594 61.8596
             C16.6773 48.6005 17.6576 30.1402 13.4211 21.1228
             C9.18452 12.1054 0 0 0 0Z"
          />
        </clipPath>

        {/* ГРАДИЕНТ: медленнее, плавнее, по диагонали слева-вниз-вправо */}
        <linearGradient
          id={gradientId}
          x1="-40"
          y1="-40"
          x2="40"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#D123B8" />
          <stop offset="35%" stopColor="#C74200" />
          <stop offset="100%" stopColor="#4E00EA" />

          <animate
            attributeName="x1"
            values="-40; 0; -40"
            dur="4s"
            repeatCount="indefinite"
            begin={`${delaySec}s`}
          />

          <animate
            attributeName="y1"
            values="-40; 0; -40"
            dur="4s"
            repeatCount="indefinite"
            begin={`${delaySec}s`}
          />

          <animate
            attributeName="x2"
            values="40; 100; 40"
            dur="4s"
            repeatCount="indefinite"
            begin={`${delaySec}s`}
          />

          <animate
            attributeName="y2"
            values="40; 100; 40"
            dur="4s"
            repeatCount="indefinite"
            begin={`${delaySec}s`}
          />
        </linearGradient>
      </defs>

      <g clipPath={`url(#${clipId})`}>
        <rect
          width={SHAPE_W}
          height={SHAPE_H}
          fill={`url(#${gradientId})`}
          className="payments__shape-rect"
          style={{ animationDelay: `${delaySec}s` }}
        />
      </g>
    </svg>
  );
}
