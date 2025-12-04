import { useState, useEffect, useRef } from "react";
import HeaderSegment from "../Header/HeaderSegment";
import LanguageSwitcher from "../Header/LanguageSwitcher";
import { useI18n } from "../../i18n/I18nProvider.jsx";
import "./Header.css";
import Logo from "../../assets/logo.png";
import { useLiquidBlob } from "../../hooks/useLiquidBlob";
import { useStartCampaignPopup } from "../../context/StartCampaignPopupContext.jsx";

import TelegramIcon from "../../assets/social-tg.svg";
import VkIcon from "../../assets/social-vk.svg";
import WhatsAppIcon from "../../assets/social-wa.svg";

function Header() {
  const { t, lang, setLang } = useI18n();
  const { spotPathRef, handleMouseMove } = useLiquidBlob();
  const { open } = useStartCampaignPopup();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showBurger, setShowBurger] = useState(true);
  const lastScrollY = useRef(0);

  const openMenu = () => setIsMenuOpen(true);
  const closeMenu = () => setIsMenuOpen(false);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;

    const headerOffset = window.innerWidth <= 768 ? 0 : 80;
    const rect = el.getBoundingClientRect();
    const y = rect.top + window.pageYOffset - headerOffset;

    window.scrollTo({
      top: y < 0 ? 0 : y,
      behavior: "smooth",
    });
  };

  const handleNavClick = (sectionId) => {
    if (isMenuOpen) {
      closeMenu();
      setTimeout(() => scrollToSection(sectionId), 0);
    } else {
      scrollToSection(sectionId);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY || window.pageYOffset;
      const prevY = lastScrollY.current;
      const scrollingDown = y > prevY;

      const viewportH = window.innerHeight || 0;
      const inHeroZone = y < viewportH * 0.8;

      if (inHeroZone) {
        setShowBurger(true);
      } else {
        setShowBurger(!scrollingDown);
      }

      lastScrollY.current = y;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isMenuOpen]);

  return (
    <>
      {/* DESKTOP HEADER */}
      <header className="header header--desktop">
        <HeaderSegment type="nav">
          <img src={Logo} alt="Ibiza DSP" className="logo" />
          <nav className="nav">
            <a onClick={() => handleNavClick("section-dsp")}>{t("nav_dsp")}</a>
            <a onClick={() => handleNavClick("section-dmp")}>{t("nav_dmp")}</a>
            <a onClick={() => handleNavClick("section-placement")}>
              {t("nav_placement")}
            </a>
            <a onClick={() => handleNavClick("section-contacts")}>
              {t("nav_contacts")}
            </a>
          </nav>
        </HeaderSegment>

        <div className="header__lang">
          <HeaderSegment type="langTop" isActiveLang={lang === "ru"}>
            <LanguageSwitcher code="ru" />
          </HeaderSegment>

          <HeaderSegment type="langBottom" isActiveLang={lang === "en"}>
            <LanguageSwitcher code="en" />
          </HeaderSegment>
        </div>

        <HeaderSegment type="cta">
          <button
            className="cta-btn"
            onMouseMove={handleMouseMove}
            onClick={open}
          >
            <span className="cta-btn__label">{t("header_cta")}</span>

            <svg
              className="cta-btn__svg"
              viewBox="0 0 277 80"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="ctaGrad"
                  x1="-2.08374"
                  y1="40"
                  x2="276.916"
                  y2="40"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0" stopColor="#D123B8" />
                  <stop
                    offset="0.754808"
                    stopColor="#C74200"
                    stopOpacity="0.97"
                  />
                  <stop offset="1" stopColor="#4E00EA" />
                </linearGradient>

                <clipPath id="ctaClip">
                  <path d="M35.1458 1H246.916C262.933 1 275.916 13.9837 275.916 30V50C275.916 66.0163 262.933 79 246.916 79H4.00415C1.84627 78.9998 0.394565 76.7892 1.25122 74.8086L32.3918 2.80859C32.8669 1.71063 33.9494 1 35.1458 1Z" />
                </clipPath>
              </defs>

              <g clipPath="url(#ctaClip)">
                <rect
                  x="0"
                  y="0"
                  width="277"
                  height="80"
                  className="cta-btn__bg"
                />

                <path
                  ref={spotPathRef}
                  className="cta-btn__spot"
                  fill="url(#ctaGrad)"
                  filter="url(#ctaBlob)"
                  style={{ opacity: 0 }}
                  d="M 50 40
                    m -22, 0
                    a 22,22 0 1,0 44,0
                    a 22,22 0 1,0 -44,0"
                />
              </g>

              <path
                className="cta-btn__stroke"
                d="M35.1458 1H246.916C262.933 1 275.916 13.9837 275.916 30V50C275.916 66.0163 262.933 79 246.916 79H4.00415C1.84627 78.9998 0.394565 76.7892 1.25122 74.8086L32.3918 2.80859C32.8669 1.71063 33.9494 1 35.1458 1Z"
                fill="none"
                stroke="url(#ctaGrad)"
              />
            </svg>
          </button>
        </HeaderSegment>
      </header>

      {/* MOBILE HEADER */}
      <div
        className={`header-mobile ${
          showBurger || isMenuOpen
            ? "header-mobile--visible"
            : "header-mobile--hidden"
        }`}
      >
        {!isMenuOpen && (
          <button
            type="button"
            className="header-mobile__burger"
            onClick={openMenu}
            aria-label="Open menu"
          >
            <span className="header-mobile__burger-line" />
            <span className="header-mobile__burger-line" />
            <span className="header-mobile__burger-line" />
          </button>
        )}

        {isMenuOpen && (
          <div
            className="header-mobile__overlay"
            onClick={closeMenu}
          >
            <aside
              className="header-mobile__sidebar"
              role="dialog"
              aria-modal="true"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="header-mobile__title">
                <span>IBIZA</span>
                <span>DSP</span>
              </div>

              <nav className="header-mobile__nav">
                <a onClick={() => handleNavClick("section-dsp")}>
                  {t("nav_dsp")}
                </a>
                <a onClick={() => handleNavClick("section-dmp")}>
                  {t("nav_dmp")}
                </a>
                <a onClick={() => handleNavClick("section-placement")}>
                  {t("nav_placement")}
                </a>
                <a onClick={() => handleNavClick("section-contacts")}>
                  {t("nav_contacts")}
                </a>
              </nav>

              <div className="header-mobile__lang">
                <button
                  type="button"
                  className={
                    "header-mobile__lang-btn" +
                    (lang === "ru" ? " header-mobile__lang-btn--active" : "")
                  }
                  onClick={() => setLang("ru")}
                >
                  ru
                </button>
                <button
                  type="button"
                  className={
                    "header-mobile__lang-btn" +
                    (lang === "en" ? " header-mobile__lang-btn--active" : "")
                  }
                  onClick={() => setLang("en")}
                >
                  en
                </button>
              </div>

              <div className="header-mobile__bottom">
                <div className="header-mobile__socials">
                  <img src={TelegramIcon} alt="Telegram" />
                  <img src={VkIcon} alt="VK" />
                  <img src={WhatsAppIcon} alt="WhatsApp" />
                </div>

                <p className="header-mobile__email">rm@digital-islands.ru</p>

                <button
                  type="button"
                  className="header-mobile__cta gbtn"
                  onClick={() => {
                    closeMenu();
                    open();
                  }}
                >
                  {t("header_cta")}
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </>
  );
}

export default Header;
