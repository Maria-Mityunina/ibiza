import "./AudienceLeft.css";
import { useInView } from "../../hooks/useInView";
import { useI18n } from "../../i18n/I18nProvider.jsx";

export default function AudienceLeft() {
  const { ref, isInView } = useInView(0.4);
  const { t } = useI18n();

  // локализованные подписи
  const sexData = [
    { label: t("audience_women"), value: 42 },
    { label: t("audience_men"), value: 58 },
  ];

  const ageData = [
    { label: t("audience_age_17"), value: 7 },
    { label: t("audience_age_18_24"), value: 14 },
    { label: t("audience_age_25_34"), value: 19 },
    { label: t("audience_age_35_44"), value: 30 },
    { label: t("audience_age_45_54"), value: 16 },
    { label: t("audience_age_55"), value: 14 },
  ];

  const geoData = [
    { label: t("audience_geo_msk"), value: 47 },
    { label: t("audience_geo_other"), value: 53 },
  ];

  const revenueData = [
    { label: t("audience_rev_above"), value: 44 },
    { label: t("audience_rev_avg"), value: 36 },
    { label: t("audience_rev_other"), value: 20 },
  ];

  return (
    <section
      ref={ref}
      className={`aud-left ${isInView ? "aud-left--visible" : ""}`}
    >
      {/* заголовок */}
      <div className="aud-left__head">
        <h2 className="aud-left__title">{t("audience_title_top")}</h2>
        <h3 className="aud-left__subtitle">{t("audience_title_bottom")}</h3>
      </div>

      {/* все строки метрик */}
      <div className="aud-left__metrics">
        <MetricRow title={t("audience_sex")}>
          <TwoSideBar data={sexData} />
        </MetricRow>

        <MetricRow title={t("audience_age")}>
          <MultiBar data={ageData} />
        </MetricRow>

        <MetricRow title={t("audience_geo")}>
          <TwoSideBar data={geoData} />
        </MetricRow>

        <MetricRow title={t("audience_revenue")}>
          <MultiBar data={revenueData} />
        </MetricRow>
      </div>
    </section>
  );
}

/* одна строка: заголовок слева + полосы справа */
function MetricRow({ title, children }) {
  return (
    <div className="aud-metric">
      <div className="aud-metric__title">{title}</div>
      <div className="aud-metric__body">{children}</div>
    </div>
  );
}

/* sex / geo: 2 больших сегмента */
/* sex / geo: 2 больших сегмента */
function TwoSideBar({ data }) {
  return (
    <div className="aud-two">
      {data.map((item, index) => (
        <div
          key={item.label}
          className="aud-two__col"
          style={{
            "--weight": item.value,
            "--delay": `${index * 0.08}s`,
          }}
        >
          <div className="aud-two__value">{item.value}%</div>

          <div className="aud-bar">
            {/* отдельный класс для левой и правой полоски */}
            <div className={`aud-bar__fill aud-bar__fill--two-${index}`} />
          </div>

          <div className="aud-two__label">{item.label}</div>
        </div>
      ))}
    </div>
  );
}




/* age / revenue: несколько сегментов */
function MultiBar({ data }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let offset = 0;

  return (
    <div className="aud-multi">
      {data.map((item, index) => {
        const start = offset / total * 100;
        const width = item.value / total * 100;
        offset += item.value;

        return (
          <div
            key={item.label}
            className="aud-multi__item"
            style={{ "--weight": item.value }}
          >
            <div className="aud-multi__value">{item.value}%</div>

            <div className="aud-bar aud-bar--short">
              <div
                className="aud-bar__fill"
                style={{
                  backgroundSize: `${100 * data.length}% 100%`,
                  backgroundPosition: `${start}% 0%`,
                }}
              />
            </div>

            <div className="aud-multi__label">{item.label}</div>
          </div>
        );
      })}
    </div>
  );
}
