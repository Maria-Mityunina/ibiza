// src/components/Footer/Footer.jsx
import "./Footer.css";
import Logo from "../../assets/logo.png";
import GradientButton from "../GradientButton/GradientButton";
import { useI18n } from "../../i18n/I18nProvider.jsx";

// реальные иконки соцсетей
import XIcon from "../../assets/social-x.svg";
import InstagramIcon from "../../assets/social-inst.svg";
import TelegramIcon from "../../assets/social-tg.svg";
import VkIcon from "../../assets/social-vk.svg";
import WhatsAppIcon from "../../assets/social-wa.svg";

function Footer() {
  const { t } = useI18n();

  return (
    <footer className="footer">
      <div className="footer__container">
        {/* левая часть: логотип, контакты, соцсети */}
        <div className="footer__left">
          <div className="footer__logo-wrap">
            <img src={Logo} alt="Ibiza DSP" className="footer__logo" />
          </div>

          <div className="footer__contacts">
            <p className="footer__contact-row">
              <span className="footer__contact-label">
                {t("footer_email_label")}&nbsp;
              </span>
              <a
                href="mailto:info@ibizadsp.com"
                className="footer__contact-link"
              >
                iz@digital-islands.ru
              </a>
            </p>

            <p className="footer__contact-row">
              <span className="footer__contact-label">
                {t("footer_phone_label")}&nbsp;
              </span>
              <a href="tel:+14155552846" className="footer__contact-link">
                {t("footer_contact")}&nbsp;
              </a>
            </p>

            <p className="footer__contact-row">
              <span className="footer__contact-label">
                {t("footer_office_label")}&nbsp;
              </span>
              <span className="footer__contact-text">
                United Arab Emirates Al Saaha CWing, W202, 150‐0, Downtown Dubai
              </span>
            </p>
          </div>

          <div className="footer__socials">
            <a
              href="#"
              className="footer__social"
              aria-label={t("footer_social_x")}
            >
              <img
                src={XIcon}
                alt={t("footer_social_x")}
                className="footer__social-icon"
              />
            </a>

            <a
              href="#"
              className="footer__social"
              aria-label={t("footer_social_instagram")}
            >
              <img
                src={InstagramIcon}
                alt={t("footer_social_instagram")}
                className="footer__social-icon"
              />
            </a>

            <a
              href="#"
              className="footer__social"
              aria-label={t("footer_social_telegram")}
            >
              <img
                src={TelegramIcon}
                alt={t("footer_social_telegram")}
                className="footer__social-icon"
              />
            </a>

            <a
              href="#"
              className="footer__social"
              aria-label={t("footer_social_vk")}
            >
              <img
                src={VkIcon}
                alt={t("footer_social_vk")}
                className="footer__social-icon"
              />
            </a>

            <a
              href="#"
              className="footer__social"
              aria-label={t("footer_social_whatsapp")}
            >
              <img
                src={WhatsAppIcon}
                alt={t("footer_social_whatsapp")}
                className="footer__social-icon"
              />
            </a>
          </div>
        </div>

        {/* правая часть: CTA + время ответа */}
        <div className="footer__right">
          <GradientButton className="footer__cta">
            {t("connect_ai_cta")}
          </GradientButton>

          <div className="footer__meta">
            <p className="footer__meta-line">{t("footer_response_time")}</p>
            <p className="footer__meta-line">{t("footer_business_hours")}</p>
          </div>
        </div>
      </div>

      <div className="footer__bottom">{t("footer_bottom")}</div>
    </footer>
  );
}

export default Footer;
