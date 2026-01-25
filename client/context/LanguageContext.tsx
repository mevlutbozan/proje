import React, { createContext, useState, useEffect, useCallback, useContext, ReactNode } from "react";
import { LanguageCode, Translations, getTranslation, loadLanguage, saveLanguage, languages, Language } from "@/lib/i18n";

interface LanguageContextType {
  language: LanguageCode;
  t: Translations;
  setLanguage: (lang: LanguageCode) => void;
  languages: Language[];
}

export const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  t: getTranslation("en"),
  setLanguage: () => {},
  languages: languages,
});

interface LanguageProviderProps {
  children: ReactNode;
}

export function LanguageProvider({ children }: LanguageProviderProps) {
  const [language, setLanguageState] = useState<LanguageCode>("en");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadLanguage().then((lang) => {
      setLanguageState(lang);
      setIsLoading(false);
    });
  }, []);

  const setLanguage = useCallback((lang: LanguageCode) => {
    setLanguageState(lang);
    saveLanguage(lang);
  }, []);

  const t = getTranslation(language);

  if (isLoading) {
    return null;
  }

  return (
    <LanguageContext.Provider value={{ language, t, setLanguage, languages }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
