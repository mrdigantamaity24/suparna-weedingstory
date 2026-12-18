import { createContext } from "react";

export const LanguageContext = createContext({
  lang: "bn",
  setLang: () => {},
  toBengaliDigits: (val) => String(val),
});
