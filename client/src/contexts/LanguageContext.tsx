import { createContext, useContext, useState, useEffect } from "react";

type Language = "ko" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  ko: {
    "hero.name": "박광섭",
    "hero.name_en": "KENNETH PARK",
    "hero.title": "크루즈 여행 전문가 · 제품/콘텐츠 전략가",
    "hero.title_en": "Cruise Travel Specialist · Product/Content Strategist",
    "hero.subtitle": "TravelTech 어드바이저",
    "hero.subtitle_en": "TravelTech Advisor",
    "hero.summary": "15년+ 크루즈 운영, 항구 물류, 온보드 에스코트, B2B/B2C 영업 및 OTA/플랫폼 개발 경험을 보유한 크루즈 여행 전문가. 크루즈 도메인 전문성과 트래블테크 제품 전략을 결합한 하이브리드 역량을 갖추고 있습니다.",
    "hero.summary_en": "15+ years of hands-on experience in cruise operations, port logistics, onboard escorting, B2B/B2C sales, and OTA/platform development. Strong hybrid capability combining deep cruise domain expertise with travel-tech product strategy.",
    "hero.download_resume": "이력서 다운로드",
    "hero.download_resume_en": "Download Resume",
    "hero.contact": "연락하기",
    "hero.contact_en": "Contact Us",
    "hero.badge": "크루즈 전문가",
    "hero.badge_en": "Cruise Expert",
    "hero.years": "15+ 년",
    "hero.years_en": "15+ Years",
    "hero.location": "한국 / 세부",
    "hero.location_en": "Korea / Cebu",
  },
  en: {
    "hero.name": "박광섭",
    "hero.name_en": "KENNETH PARK",
    "hero.title": "Cruise Travel Specialist · Product/Content Strategist",
    "hero.title_en": "Cruise Travel Specialist · Product/Content Strategist",
    "hero.subtitle": "TravelTech Advisor",
    "hero.subtitle_en": "TravelTech Advisor",
    "hero.summary": "15+ years of hands-on experience in cruise operations, port logistics, onboard escorting, B2B/B2C sales, and OTA/platform development. Strong hybrid capability combining deep cruise domain expertise with travel-tech product strategy.",
    "hero.summary_en": "15+ years of hands-on experience in cruise operations, port logistics, onboard escorting, B2B/B2C sales, and OTA/platform development. Strong hybrid capability combining deep cruise domain expertise with travel-tech product strategy.",
    "hero.download_resume": "Download Resume",
    "hero.download_resume_en": "Download Resume",
    "hero.contact": "Contact Us",
    "hero.contact_en": "Contact Us",
    "hero.badge": "Cruise Expert",
    "hero.badge_en": "Cruise Expert",
    "hero.years": "15+ Years",
    "hero.years_en": "15+ Years",
    "hero.location": "Korea / Cebu",
    "hero.location_en": "Korea / Cebu",
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("ko");

  useEffect(() => {
    const saved = localStorage.getItem("language") as Language;
    if (saved) setLanguageState(saved);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  };

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
