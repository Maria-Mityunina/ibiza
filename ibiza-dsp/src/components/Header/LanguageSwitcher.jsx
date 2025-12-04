import { useI18n } from "../../i18n/I18nProvider.jsx";
import "./LanguageSwitcher.css";

export default function LanguageSwitcher({ code }) {
  const { lang, setLang } = useI18n();

  const active = lang === code;

  return (
    <button
      onClick={() => setLang(code)}
      className={`lang-btn ${active ? "active" : ""}`}
    >
      {code}
    </button>
  );
}
