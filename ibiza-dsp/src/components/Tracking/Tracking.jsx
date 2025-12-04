import "./Tracking.css";
import { useInView } from "../../hooks/useInView";

// логотипы (экспортируешь из Figma в SVG)
import logoAppsFlyer from "../../assets/AppsFlyer.svg";
import logoAppMetrica from "../../assets/AppMetrica.svg";
import logoAdjust from "../../assets/Adjust.svg";
import logoMyTracker from "../../assets/MyTracker.svg";
import { useI18n } from "../../i18n/I18nProvider.jsx";

export default function Tracking() {
  const { ref, isInView } = useInView(0.3);

  const { t } = useI18n();

  return (
    <section
      ref={ref}
      className={`tracking ${isInView ? "tracking--visible" : ""}`}
    >
      {/* заголовок блока */}
      <div className="tracking__head">
        <h2 className="tracking__title">{t("tracking_title")}</h2>
        <h3 className="tracking__subtitle">{t("tracking_subtitle")}</h3>
      </div>

      {/* логотипы трекеров */}
      <div className="tracking__logos">
        <div className="tracking__column tracking__column--left">
          <div className="tracking__item">
            <img
              src={logoAppsFlyer}
              alt="AppsFlyer"
              className="tracking__logo tracking__logo--appsflyer"
            />
          </div>
          <div className="tracking__item">
            <img
              src={logoAppMetrica}
              alt="AppMetrica"
              className="tracking__logo tracking__logo--appmetrica"
            />
          </div>
        </div>

        <div className="tracking__column tracking__column--right">
          <div className="tracking__item">
            <img
              src={logoAdjust}
              alt="Adjust"
              className="tracking__logo tracking__logo--adjust"
            />
          </div>
          <div className="tracking__item">
            <img
              src={logoMyTracker}
              alt="MyTracker"
              className="tracking__logo tracking__logo--mytracker"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
