import "./AudienceRight.css";
import { useInView } from "../../hooks/useInView";
import GradientButton from "../GradientButton/GradientButton";
import { useI18n } from "../../i18n/I18nProvider.jsx";

export default function AudienceRight() {
  const { ref, isInView } = useInView(0.4);
   const { t } = useI18n();
  

  return (
    <aside
      ref={ref}
      className={`aud-right ${isInView ? "aud-right--visible" : ""}`}
    >
      {/* MAU */}
      <div className="aud-card aud-card--mau">
        <div className="aud-card__label aud-card__label-first">MAU</div>
        <div className="aud-card__value aud-card__value--big">
          <span className="aud-gradient-text">54M</span>
        </div>
      </div>

      {/* YOY */}
      <div className="aud-card aud-card--yoy">
        <div className="aud-card__label">YOY</div>

        <div className="aud-card__inner">
          <div className="aud-card__value aud-card__value--huge">
            <span className="aud-gradient-text">+30%</span>
          </div>

          <div className="aud-card__sub">2024 to 2025</div>
        </div>
      </div>

      {/* CTA */}
      <GradientButton className="aud-cta">{t("connect_ai_cta")}</GradientButton>
    </aside>
  );
}
