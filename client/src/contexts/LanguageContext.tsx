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
    "header.resume": "이력서 다운로드",
    "footer.title": "박광섭",
    "footer.subtitle": "MyBAUN CEO",
    "footer.description": "해운업계 혁신을 선도하는 MyBAUN의 CEO로서 지속가능한 해양 산업 발전을 위해 노력하고 있습니다.",
    "footer.services": "Services",
    "footer.company": "Company",
    "footer.connect": "Connect",
    "footer.copyright": "© 2024 박광섭 (Park Kwangseop) - MyBAUN CEO. All rights reserved.",
    "nav.home": "홈",
    "nav.about": "소개",
    "nav.services": "서비스",
    "nav.portfolio": "포트폴리오",
    "nav.contact": "연락처",
    "contact.title": "연락처",
    "contact.subtitle": "Let's Connect",
    "contact.description": "해운업계의 새로운 기회를 함께 탐색해보세요. 전문 컨설팅부터 전략적 파트너십까지, 언제든지 연락주시기 바랍니다.",
    "contact.info": "Contact Information",
    "contact.hours": "영업 시간",
    "about.title": "About Me",
    "about.hybrid": "희귀한 하이브리드 역량",
    "about.system": "시스템 설계 역량",
    "about.insight": "실전 경험 기반 인사이트",
    "about.launch": "크루즈 카테고리 런칭",
    "about.background": "Professional Background",
    "about.expertise": "Core Expertise",
    "services.title": "서비스 영역",
    "services.subtitle": "Business Services",
    "services.description": "20년 이상의 해운업계 전문성을 바탕으로 크루즈 운영, 해상 물류, 전략적 파트너십 등 종합적인 비즈니스 솔루션을 제공합니다.",
    "services.features": "주요 서비스",
    "services.benefits": "기대 효과",
    "services.consult": "상담 문의",
    "portfolio.title": "Portfolio",
    "portfolio.subtitle": "주요 프로젝트 & 성과",
    "portfolio.search": "프로젝트 검색...",
    "portfolio.year": "연도 선택",
    "portfolio.empty": "검색 결과가 없습니다",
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
    "header.resume": "Download Resume",
    "footer.title": "Kenneth Park",
    "footer.subtitle": "MyBAUN CEO",
    "footer.description": "As the CEO of MyBAUN, leading maritime industry innovation and striving for sustainable development of the marine industry.",
    "footer.services": "Services",
    "footer.company": "Company",
    "footer.connect": "Connect",
    "footer.copyright": "© 2024 Kenneth Park (박광섭) - MyBAUN CEO. All rights reserved.",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.portfolio": "Portfolio",
    "nav.contact": "Contact",
    "contact.title": "Contact",
    "contact.subtitle": "Let's Connect",
    "contact.description": "Explore new opportunities in the maritime industry together. Feel free to contact us for professional consulting or strategic partnerships.",
    "contact.info": "Contact Information",
    "contact.hours": "Business Hours",
    "about.title": "About Me",
    "about.hybrid": "Rare Hybrid Skillset",
    "about.system": "System Design Capability",
    "about.insight": "Field-Based Insights",
    "about.launch": "Cruise Category Launch",
    "about.background": "Professional Background",
    "about.expertise": "Core Expertise",
    "services.title": "Services",
    "services.subtitle": "Business Services",
    "services.description": "With 15+ years of cruise industry expertise, I provide comprehensive business solutions in cruise operations, maritime logistics, and strategic partnerships.",
    "services.features": "Key Services",
    "services.benefits": "Expected Benefits",
    "services.consult": "Inquire",
    "portfolio.title": "Portfolio",
    "portfolio.subtitle": "Major Projects & Achievements",
    "portfolio.search": "Search projects...",
    "portfolio.year": "Select Year",
    "portfolio.empty": "No results found",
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
