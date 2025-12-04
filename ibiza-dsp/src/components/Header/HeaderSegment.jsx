import { paths } from "./paths";
import "./HeaderSegment.css";

export default function HeaderSegment({ type, children, isActiveLang }) {
  const p = paths[type];

  const hasGradient = !!p.gradient;
  const isLangSegment = type === "langTop" || type === "langBottom";

  let strokeValue;
  if (hasGradient) {
    strokeValue = `url(#${p.gradient.id})`;
  } else {
    strokeValue = p.stroke;
  }

  if (isLangSegment) {
    strokeValue = isActiveLang ? "#D123B8" : "#303030";
  }

  return (
    <div className={`segment segment--${type}`}>
      <svg
        className="segment__svg"
        viewBox={p.viewBox}
        preserveAspectRatio="none"
      >
        {hasGradient && (
          <defs>
            <linearGradient
              id={p.gradient.id}
              x1={p.gradient.x1}
              y1={p.gradient.y1}
              x2={p.gradient.x2}
              y2={p.gradient.y2}
              gradientUnits="userSpaceOnUse"
            >
              {p.gradient.stops.map((s, i) => (
                <stop
                  key={i}
                  offset={s.offset}
                  stopColor={s.color}
                  stopOpacity={s.opacity ?? 1}
                />
              ))}
            </linearGradient>
          </defs>
        )}

        <path
          d={p.d}
          fill="none"
          stroke={strokeValue}
          strokeWidth="2"
        />
      </svg>

      <div className="segment__content">
        {children}
      </div>
    </div>
  );
}
