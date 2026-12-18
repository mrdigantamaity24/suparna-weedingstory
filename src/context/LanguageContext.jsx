import { useEffect, useState } from "react";
import { LanguageContext } from "./useLanguage";
import { weddingContent } from "../data/weddingData";

const STORAGE_KEY = "suparna-subham-wedding-lang";

const BENGALI_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function toBengaliDigits(value) {
  return String(value).replace(/\d/g, (digit) => BENGALI_DIGITS[Number(digit)]);
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved === "en" || saved === "bn" ? saved : "bn";
    } catch {
      return "bn";
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage failures in restricted contexts
    }

    const html = document.documentElement;
    html.lang = lang;
    html.setAttribute("data-lang", lang);
    document.title = weddingContent[lang].meta.title;
  }, [lang]);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toBengaliDigits,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
