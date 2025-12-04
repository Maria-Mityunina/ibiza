import "./DspFeatures.css";

import dspHeart from "../../assets/heart.webp";
import DSP from "../../assets/dsp.webp";

import dmpBrain from "../../assets/brain.png";
import DMP from "../../assets/dmp.webp";

import { useI18n } from "../../i18n/I18nProvider.jsx";
import { useLiquidBlob } from "../../hooks/useLiquidBlob";

// ключи для DSP
const dspFeatureKeys = [
  "features_inapp_dsp",
  "features_250m",
  "features_ai_forecast",
  "features_brand_protection",
  "features_ai_antifraud",
  "features_dynamic_retarg",
  "features_bid_optim",
];

// ключи для DMP
const dmpFeatureKeys = [
  "features_dmp_third_party",
  "features_dmp_ai_segments",
  "features_dmp_behavior_models",
  "features_dmp_lookalike",
  "features_dmp_forecast_model",
  "features_dmp_user_ai_segments",
  "features_dmp_user_dmp_segments",
];

function FeatureCard({ title }) {
  const { spotPathRef, handleMouseMove } = useLiquidBlob();

  return (
    <article className="features__card" onMouseMove={handleMouseMove}>
      <svg
        className="features__card-blob cta-btn__svg"
        viewBox="0 0 228 125"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="featuresGrad"
            x1="-2.08374"
            y1="40"
            x2="228.916"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#D123B8" />
            <stop offset="0.754808" stopColor="#C74200" stopOpacity="0.97" />
            <stop offset="1" stopColor="#4E00EA" />
          </linearGradient>

          <filter
            id="featuresBlob"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="18" />
          </filter>
        </defs>

        <path
          ref={spotPathRef}
          className="features__card-spot"
          fill="url(#featuresGrad)"
          filter="url(#featuresBlob)"
          style={{ opacity: 0 }}
          d="
            M 50 40
            m -22, 0
            a 22,22 0 1,0 44,0
            a 22,22 0 1,0 -44,0
          "
        />
      </svg>

      <div className="features__card-plus">+</div>
      <div
        className="features__card-text"
        dangerouslySetInnerHTML={{ __html: title }}
      />
    </article>
  );
}

/* ==== БЛОК DSP (сердце слева, карточки справа) ==== */

function DspBlock() {
  const { t } = useI18n();

  return (
    <section className="features features--dsp" id="section-dsp">
      {/* заголовок ДЛЯ МОБИЛКИ — отдельным блоком сверху */}
      <p
        className="features__eyebrow features__eyebrow--mobile"
        dangerouslySetInnerHTML={{ __html: t("features_eyebrow") }}
      />

      {/* МЕДИА СЛЕВА ДЛЯ ДЕСКТОПА (как раньше) */}
      <div className="features__media features__media--desktop">
        <div className="features__media-wrapper">
          <img src={DSP} alt="DSP" className="features__media-dsp-bg" />
          <img
            src={dspHeart}
            alt="Сердце IBIZA DSP"
            className="features__media-heart"
          />
        </div>
      </div>

      {/* КОНТЕНТ СПРАВА */}
      <div className="features__content">
        <div className="features__grid features__grid--dsp">
          {/* заголовок ДЛЯ ДЕСКТОПА — остаётся в гриде */}
          <p
            className="features__eyebrow features__eyebrow--desktop"
            dangerouslySetInnerHTML={{ __html: t("features_eyebrow") }}
          />

          {/* ПЕРВАЯ ЯЧЕЙКА ГРИДА ДЛЯ МОБИЛКИ: сердце + DSP */}
          <div className="features__card features__card--media-mobile">
            <div className="features__media-card-wrapper">
              <img src={DSP} alt="DSP" className="features__media-card-bg" />
              <img
                src={dspHeart}
                alt="Сердце IBIZA DSP"
                className="features__media-card-heart"
              />
            </div>
          </div>

          {dspFeatureKeys.map((key) => (
            <FeatureCard key={key} title={t(key)} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DmpBlock() {
  const { t } = useI18n();

  return (
    <section className="features features--dmp" id="section-dmp">
      {/* заголовок ДЛЯ МОБИЛКИ — отдельным блоком сверху */}
      <p
        className="features__eyebrow features__eyebrow--mobile"
        dangerouslySetInnerHTML={{ __html: t("features_dmp_eyebrow") }}
      />

      {/* контент слева (карточки) */}
      <div className="features__content">
        <div className="features__grid features__grid--dmp">
          {/* заголовок ДЛЯ ДЕСКТОПА — как раньше, внутри грида */}
          <p
            className="features__eyebrow features__eyebrow--right features__eyebrow--desktop"
            dangerouslySetInnerHTML={{ __html: t("features_dmp_eyebrow") }}
          />

          {/* ПЕРВАЯ ЯЧЕЙКА ГРИДА ДЛЯ МОБИЛКИ: карточка с мозгом */}
          <div className="features__card features__card--media-mobile-dmp">
            <div className="features__media-card-wrapper features__media-card-wrapper--dmp">
              <img
                src={DMP}
                alt="DMP"
                className="features__media-card-bg features__media-card-bg--dmp"
              />
              <img
                src={dmpBrain}
                alt="Brain IBIZA DMP"
                className="features__media-card-heart features__media-card-brain"
              />
            </div>
          </div>

          {/* обычные DMP-карточки */}
          {dmpFeatureKeys.map((key) => (
            <FeatureCard key={key} title={t(key)} />
          ))}
        </div>
      </div>

      {/* большая медиа справа ДЛЯ ДЕСКТОПА */}
      <div className="features__media features__media--dmp-desktop">
        <div className="features__media-wrapper">
          <img
            src={DMP}
            alt="DMP"
            className="features__media-dsp-bg features__media-dsp-bg--dmp"
          />

          <img
            src={dmpBrain}
            alt="Brain"
            className="features__media-heart features__media-heart--dmp"
          />
        </div>
      </div>
    </section>
  );
}

export default function DspFeatures() {
  return (
    <>
      <DspBlock />
      <DmpBlock />
    </>
  );
}
