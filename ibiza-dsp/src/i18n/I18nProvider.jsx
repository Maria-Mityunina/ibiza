import {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
} from "react";
import { translations } from "./translations";

const I18nContext = createContext({
  t: (key) => key,
  lang: "ru",
  setLang: () => {},
});

const DEFAULT_LANG = "ru";
const AVAILABLE_LANGS = Object.keys(translations); // ["ru", "en"]

function normalizeLang(raw) {
  if (!raw) return DEFAULT_LANG;

  const lower = raw.toLowerCase();

  // 1. прямое совпадение ("ru", "en")
  if (AVAILABLE_LANGS.includes(lower)) return lower;

  // 2. первые 2 буквы ("ru-RU" -> "ru", "en-US" -> "en", "de-DE" -> "de")
  const short = lower.slice(0, 2);
  if (AVAILABLE_LANGS.includes(short)) return short;

  // 3. всё остальное — дефолтный язык
  return DEFAULT_LANG;
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window === "undefined") return DEFAULT_LANG;

    const stored = window.localStorage.getItem("lang");
    if (stored) return normalizeLang(stored);

    const browser = navigator.language || navigator.userLanguage;
    return normalizeLang(browser);
  });

  const setLang = useCallback((next) => {
    const normalized = normalizeLang(next);
    setLangState(normalized);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("lang", normalized);
    }
  }, []);

  const t = useCallback(
    (keyPath) => {
      if (!keyPath) return "";

      // берём словарь: текущий язык → fallback на ru
      const currentDict =
        translations[lang] ||
        translations[normalizeLang(lang)] ||
        translations[DEFAULT_LANG];

      const defaultDict = translations[DEFAULT_LANG];

      const resolveFrom = (dict) => {
        if (!dict) return undefined;

        // поддержка вложенных ключей вида "payments.title"
        const parts = keyPath.split(".");
        let node = dict;

        for (const part of parts) {
          if (node && Object.prototype.hasOwnProperty.call(node, part)) {
            node = node[part];
          } else {
            return undefined;
          }
        }

        return node;
      };

      // 1. пробуем текущий язык
      let value = resolveFrom(currentDict);

      // 2. если нет — пробуем ru
      if (value === undefined && defaultDict && defaultDict !== currentDict) {
        value = resolveFrom(defaultDict);
      }

      // 3. если всё равно нет — возвращаем ключ как есть
      if (value === undefined || value === null) {
        return keyPath;
      }

      return value;
    },
    [lang]
  );

  const value = useMemo(
    () => ({
      t,
      lang,
      setLang,
    }),
    [t, lang, setLang]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
