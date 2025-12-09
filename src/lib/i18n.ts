import en from "@/locales/en.json";
import fr from "@/locales/fr.json";

const dictionaries = {
  en,
  fr,
};

export type Locale = keyof typeof dictionaries;

export const getDictionary = (locale: Locale) => {
  return dictionaries[locale] ?? dictionaries.en;
};
