// src/components/StartCampaign/StartCampaignBlock.jsx
import { useState } from "react";
import "./StartCampaign.css";
import handImage from "../../assets/hand-phone.webp";
import { useI18n } from "../../i18n/I18nProvider.jsx";

export function StartCampaignBlock({ variant = "section" }) {
  const { t } = useI18n();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    company: "",
    email: "",
    consent: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const rootClass = `start-campaign start-campaign--${variant}`;

  const formatPhone = (rawValue) => {
    const digits = rawValue.replace(/\D/g, "").slice(0, 11);

    if (!digits) return "";

    let rest = digits;

    if (rest[0] === "7" || rest[0] === "8") {
      rest = rest.slice(1);
    }

    let result = "+7";

    if (rest.length > 0) {
      result += " (" + rest.slice(0, 3);
    }
    if (rest.length >= 3) {
      result += ")";
    }
    if (rest.length > 3) {
      result += " " + rest.slice(3, 6);
    }
    if (rest.length >= 6) {
      result += "-";
    }
    if (rest.length > 6) {
      result += rest.slice(6, 8);
    }
    if (rest.length >= 8) {
      result += "-";
    }
    if (rest.length > 8) {
      result += rest.slice(8, 10);
    }

    return result;
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    if (name === "phone") {
      setForm((prev) => ({
        ...prev,
        phone: formatPhone(value),
      }));
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.consent) {
      alert(t("start_campaign_consent_required"));
      return;
    }

    const payload = {
      name: form.name.trim(),
      phone: form.phone.replace(/\D/g, ""), // только цифры из маски
      company: form.company.trim(),
      email: form.email.trim(), // почта пользователя (может быть пустой)
    };

    if (!payload.name || !payload.phone) {
      alert(t("start_campaign_required_fields"));
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/start-campaign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      alert(t("start_campaign_success"));

      setForm({
        name: "",
        phone: "",
        company: "",
        email: "",
        consent: false,
      });
    } catch (error) {
      console.error(error);
      alert(t("start_campaign_error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={rootClass}>
      <div className="start-campaign__left">
        <img
          src={handImage}
          alt={t("start_campaign_image_alt")}
          className="start-campaign__image"
        />
      </div>

      <div className="start-campaign__right">
        <div className="start-campaign__header">
          <h2 className="start-campaign__title">
            {t("start_campaign_title_line1")} <br />
            {t("start_campaign_title_line2")} <br />
            {t("start_campaign_title_line3")}
          </h2>

          <p
            className="start-campaign__subtitle"
            dangerouslySetInnerHTML={{ __html: t("start_campaign_subtitle") }}
          />
        </div>

        <form className="start-campaign__form" onSubmit={handleSubmit}>
          <div className="start-campaign__field start-campaign__field--full">
            <input
              type="text"
              name="name"
              placeholder={t("start_campaign_name_placeholder")}
              className="start-campaign__input"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="start-campaign__row">
            <div className="start-campaign__field">
              <input
                type="tel"
                name="phone"
                placeholder={t("start_campaign_phone_placeholder")}
                className="start-campaign__input"
                value={form.phone}
                onChange={handleChange}
                inputMode="tel"
              />
            </div>
            <div className="start-campaign__field">
              <input
                type="text"
                name="company"
                placeholder={t("start_campaign_company_placeholder")}
                className="start-campaign__input"
                value={form.company}
                onChange={handleChange}
              />
            </div>
          </div>

          <label className="start-campaign__consent">
            <input
              type="checkbox"
              name="consent"
              className="start-campaign__checkbox"
              checked={form.consent}
              onChange={handleChange}
            />
            <span className="start-campaign__consent-text">
              {t("start_campaign_consent")}
            </span>
          </label>

          <button
            type="submit"
            className="start-campaign__submit gbtn"
            disabled={isSubmitting}
          >
            {t("start_campaign_submit")}
          </button>
        </form>
      </div>
    </div>
  );
}
