import "./ConnectAiSection.css";
import GradientButton from "../GradientButton/GradientButton";
import { useI18n } from "../../i18n/I18nProvider.jsx";

export default function ConnectAiSection() {
  const { t } = useI18n();

  return (
    <section className="connect-ai">
      <h2
        className="connect-ai__title"
        dangerouslySetInnerHTML={{ __html: t("connect_ai_title") }}
      />

      <GradientButton
        className="connect-ai__btn"
        type="button"
      >
        {t("connect_ai_cta")}
      </GradientButton>
    </section>
  );
}
