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
    "home.about_title": "경력 요약",
    "home.background_title": "전문 배경",
    "home.achievements_title": "주요 성과",
    "home.services_subtitle": "비즈니스 서비스",
    "home.portfolio_subtitle": "포트폴리오 & 성과",
    "home.partners_subtitle": "파트너사",
    "home.background_item_1": "해운업계 20년+ 경험",
    "home.background_item_2": "크루즈 산업 전문 컨설팅",
    "home.background_item_3": "국제 해상 물류 관리",
    "home.background_item_4": "B2B 파트너십 개발",
    "home.achievement_item_1": "해운업계 혁신상 수상 (2022)",
    "home.achievement_item_2": "연매출 200억원 달성",
    "home.achievement_item_3": "글로벌 파트너 50+ 확보",
    "home.achievement_item_4": "크루즈 운항 안전도 98% 달성",
    "home.vision_title": "Vision & Mission",
    "home.vision_content": "\"해양 산업의 디지털 혁신을 통해 지속가능한 미래를 만들어가겠습니다. 고객과 파트너의 성공이 곧 우리의 성공이라는 신념으로, 최고 수준의 서비스와 솔루션을 제공하겠습니다.\"",
    "home.services_title": "서비스 영역",
    "home.service_cruise": "크루즈 운영 컨설팅",
    "home.service_cruise_desc": "크루즈선 운영의 모든 단계에서 최적화된 솔루션을 제공하여 안전하고 효율적인 운항을 지원합니다.",
    "home.service_cruise_f1": "운항 스케줄링",
    "home.service_cruise_f2": "안전 관리 시스템",
    "home.service_cruise_f3": "승객 서비스 최적화",
    "home.service_logistics": "해상 물류 관리",
    "home.service_logistics_desc": "글로벌 해상 물류 네트워크를 통해 효율적이고 경제적인 화물 운송 솔루션을 제공합니다.",
    "home.service_logistics_f1": "화물 추적 시스템",
    "home.service_logistics_f2": "운송비 최적화",
    "home.service_logistics_f3": "통관 지원",
    "home.service_partnership": "B2B 파트너십",
    "home.service_partnership_desc": "해운업계 전문 네트워크를 활용하여 전략적 비즈니스 파트너십을 구축합니다.",
    "home.service_partnership_f1": "파트너 매칭",
    "home.service_partnership_f2": "계약 협상 지원",
    "home.service_partnership_f3": "관계 관리",
    "home.portfolio_title": "주요 프로젝트",
    "home.portfolio_view_all": "모든 프로젝트 보기",
    "home.portfolio_details": "자세히 보기",
    "home.partners_title": "파트너사",
    "home.partners_stats": "50+ 글로벌 파트너사와 함께 20+ 국가에서 서비스하고 있습니다.",
    "home.cta_title": "함께 성장할 파트너를 찾고 있습니다",
    "home.cta_description": "해운업계의 미래를 함께 만들어갈 혁신적인 파트너십을 제안해보세요. 새로운 기회와 가능성을 함께 탐색하겠습니다.",
    "home.partnership_btn": "파트너십 제안",
    "home.meeting_btn": "미팅 예약",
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
    "home.about_title": "Career Overview",
    "home.background_title": "Professional Background",
    "home.achievements_title": "Key Achievements",
    "home.services_subtitle": "Business Services",
    "home.portfolio_subtitle": "Portfolio & Achievements",
    "home.partners_subtitle": "Trusted Partners",
    "home.background_item_1": "20+ years of maritime industry experience",
    "home.background_item_2": "Cruise industry specialist consulting",
    "home.background_item_3": "International maritime logistics management",
    "home.background_item_4": "B2B partnership development",
    "home.achievement_item_1": "Maritime Innovation Award (2022)",
    "home.achievement_item_2": "Achieved annual revenue of 2 billion won",
    "home.achievement_item_3": "Secured 50+ global partners",
    "home.achievement_item_4": "Achieved 98% cruise operation safety record",
    "home.vision_title": "Vision & Mission",
    "home.vision_content": "\"We will create a sustainable future through digital innovation in the maritime industry. With the belief that our customers' and partners' success is our success, we will provide world-class services and solutions.\"",
    "home.services_title": "Services",
    "home.service_cruise": "Cruise Operations Consulting",
    "home.service_cruise_desc": "Providing optimized solutions at every stage of cruise operations to ensure safe and efficient navigation.",
    "home.service_cruise_f1": "Route scheduling",
    "home.service_cruise_f2": "Safety management system",
    "home.service_cruise_f3": "Passenger service optimization",
    "home.service_logistics": "Maritime Logistics",
    "home.service_logistics_desc": "Providing efficient and cost-effective cargo transportation solutions through a global maritime network.",
    "home.service_logistics_f1": "Cargo tracking system",
    "home.service_logistics_f2": "Transportation cost optimization",
    "home.service_logistics_f3": "Customs support",
    "home.service_partnership": "B2B Partnership",
    "home.service_partnership_desc": "Building strategic business partnerships leveraging industry-specific maritime networks.",
    "home.service_partnership_f1": "Partner matching",
    "home.service_partnership_f2": "Contract negotiation support",
    "home.service_partnership_f3": "Relationship management",
    "home.portfolio_title": "Portfolio",
    "home.portfolio_view_all": "View All Projects",
    "home.portfolio_details": "View Details",
    "home.partners_title": "Partners",
    "home.partners_stats": "Serving 20+ countries with 50+ global partners.",
    "home.cta_title": "We are looking for innovative partners to grow together",
    "home.cta_description": "Propose innovative partnerships to shape the future of the maritime industry together. Let's explore new opportunities and possibilities together.",
    "home.partnership_btn": "Propose Partnership",
    "home.meeting_btn": "Schedule Meeting",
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
