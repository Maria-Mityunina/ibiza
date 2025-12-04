// src/components/Hero/HeroShapeWithWaves.jsx
import heroBg from "../../assets/bg.png";

export default function HeroShapeWithWaves() {
  return (
    <svg
      className="hero__svg"
      viewBox="0 0 1240 622.5"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      // ВАЖНО: только display, БЕЗ width/height, чтобы управлять через CSS
      style={{ display: "block" }}
    >
      <defs>
        {/* клип: большой шейп + маленький прямоугольник в правом нижнем углу */}
        <clipPath id="hero-shape-clip">
          {/* большой шейп */}
          <path d="M1210 0C1226.57 1.85236e-06 1240 13.4315 1240 30V165C1240 181.569 1226.57 195 1210 195H955.5C938.931 195 925.5 208.431 925.5 225V592.5C925.5 609.069 912.069 622.5 895.5 622.5H650C633.431 622.5 620 609.069 620 592.5V544.5C620 527.931 606.569 514.5 590 514.5H30C13.4315 514.5 0 501.069 0 484.5V164C5.42789e-06 147.431 13.4315 134 30 134H622.5C639.069 134 652.5 120.569 652.5 104V30C652.5 13.4315 665.931 0 682.5 0H1210Z" />

          {/* маленький шейп */}
          <rect x="978" y="379.5" width="262" height="243" rx="30" />
        </clipPath>

        {/* волны + размытие */}
        <filter id="hero-wave" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="1.008 2.002"
            numOctaves="1"
            seed="19"
            result="turb"
          >
            <animate
              attributeName="baseFrequency"
              dur="10s"
              values="
                0.008 0.002;
                0.008 0.009;
                0.008 0.002
              "
              keyTimes="0; 0.5; 1"
              repeatCount="indefinite"
              calcMode="linear"
            />
          </feTurbulence>

          <feDisplacementMap
            in="SourceGraphic"
            in2="turb"
            scale="30"
            xChannelSelector="G"
            yChannelSelector="R"
            result="distorted"
          />
          <feGaussianBlur in="distorted" stdDeviation="1" result="blurred" />
          <feComposite in="blurred" in2="SourceGraphic" operator="over" />
        </filter>
      </defs>

      {/* картинка в клипе (клип на мобиле вырубаем в CSS) */}
      <g clipPath="url(#hero-shape-clip)">
        <image
          href={heroBg}
          x="-40"
          y="-45"
          width="1320"
          height="662.5"
          preserveAspectRatio="xMidYMid slice"
          filter="url(#hero-wave)"
        />
      </g>

      {/* контур большого шейпа (0 fill) */}
      <path
        d="M1210 0C1226.57 1.85236e-06 1240 13.4315 1240 30V165C1240 181.569 1226.57 195 1210 195H955.5C938.931 195 925.5 208.431 925.5 225V592.5C925.5 609.069 912.069 622.5 895.5 622.5H650C633.431 622.5 620 609.069 620 592.5V544.5C620 527.931 606.569 514.5 590 514.5H30C13.4315 514.5 0 501.069 0 484.5V164C5.42789e-06 147.431 13.4315 134 30 134H622.5C639.069 134 652.5 120.569 652.5 104V30C652.5 13.4315 665.931 0 682.5 0H1210Z"
        fillOpacity="0"
      />
    </svg>
  );
}
