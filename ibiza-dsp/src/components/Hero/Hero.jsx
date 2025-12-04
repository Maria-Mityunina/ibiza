import "./Hero.css";
import HeroShapeWithWaves from "./HeroShapeWithWaves.jsx";
import arrowIcon from "../../assets/hero-arrow.svg";
import downloadIcon from "../../assets/hero-download.svg";
import { useI18n } from "../../i18n/I18nProvider.jsx";
import { useStartCampaignPopup } from "../../context/StartCampaignPopupContext.jsx";

function Hero() {
  const { t } = useI18n();
  const { open } = useStartCampaignPopup();

  return (
    <section className="hero">
      {/* фон */}
      <div className="hero__bg">
        <HeroShapeWithWaves />
      </div>

      {/* контент */}
      <div className="hero__layout">
        {/* левая колонка */}
        <div className="hero__col hero__col--main">
          <h1 className="hero__logo">{t("ibiza")}</h1>

          <p
            className="hero__heading"
            dangerouslySetInnerHTML={{ __html: t("hero_advertising") }}
          />

          <div className="hero__actions">
            <button
              className="hero__btn hero__btn--primary"
              onClick={open} // <-- открываем попап
            >
              <span className="hero__btn-text">{t("hero_btn1")}</span>
              <img
                src={arrowIcon}
                alt=""
                className="hero__btn-icon"
                aria-hidden="true"
              />
            </button>

            <button className="hero__btn hero__btn--secondary">
              <span className="hero__btn-text">{t("hero_btn2")}</span>
              <img
                src={downloadIcon}
                alt=""  
                className="hero__btn-icon"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* правая колонка */}
        <div className="hero__col hero__col--side">
          <p
            className="hero__note"
            dangerouslySetInnerHTML={{ __html: t("hero_miniBlock") }}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
