import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Award, Trophy, Target, Users, Globe, Cpu, Video, MapPin } from "lucide-react";

export default function About() {
  const keyStrengths = [
    {
      icon: Trophy,
      title: "희귀한 하이브리드 역량",
      year: "Unique",
      description: "크루즈 현장 전문성 + 제품 설계 + 기술 이해를 결합한 독보적인 스킬셋",
    },
    {
      icon: Cpu,
      title: "시스템 설계 역량",
      year: "Tech",
      description: "루트, POI, 지오펜스, 오프라인 패키지 등 완전한 시스템 설계 능력",
    },
    {
      icon: Target,
      title: "실전 경험 기반 인사이트",
      year: "Field",
      description: "수백 회의 실제 온보드 경험에서 비롯된 실행 가능한 통찰력",
    },
    {
      icon: Globe,
      title: "크루즈 카테고리 런칭",
      year: "Platform",
      description: "모든 플랫폼을 위한 완전한 크루즈 카테고리 런칭 가능 (UX, 콘텐츠, 운영, 가격)",
    },
  ];

  const skills = [
    "Cruise Operations & Port Logistics",
    "Cruise Product Planning",
    "OTA Platform Strategy",
    "GPS Offline Audio Guide System",
    "TravelTech Architecture (API, CMS, DB)",
    "Content Creation (YouTube, TikTok)",
    "B2B Contracting & Partnership",
    "Customer Journey Design",
    "Global Market Insight (Korea, SEA)",
    "React, TypeScript, Replit",
    "Royal Caribbean, MSC, Costa, Adora",
    "Onboard Experience Optimization",
  ];

  const timeline = [
    {
      year: "2023-현재",
      title: "TravelTech Consultant (Freelance)",
      description: "스타트업 및 플랫폼 크루즈 카테고리 활성화 자문, GPS 오프라인 패키지 시스템 설계, Replit 기반 풀스택 MVP 구축",
    },
    {
      year: "2010-2025",
      title: "Founder / Product Lead – MyBaun Cruise & TourMoon",
      description: "B2B/B2C 크루즈 멤버십 및 OTA 플랫폼 구축 운영, 크루즈 그룹 운영 및 항구 물류 관리, GPS 오프라인 오디오 가이드 개발",
    },
    {
      year: "2010-현재",
      title: "Freelance Cruise Escort & Product Manager",
      description: "아시아 및 유럽 루트 대형 크루즈 그룹 에스코트, Royal Caribbean, MSC, Costa, Adora 전문",
    },
    {
      year: "7+ Years",
      title: "Computer Programming (COBOL)",
      description: "금융 시스템 경험, AI, React, TypeScript, 모바일 가이드 시스템 지속적 자기 학습",
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10" data-testid="about-hero">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl font-bold text-foreground" data-testid="about-hero-title">About Me</h1>
            <div className="space-y-6">
              <h2 className="text-3xl font-semibold text-primary" data-testid="about-hero-name">
                KENNETH PARK (박광섭)
              </h2>
              <p className="text-xl text-muted-foreground" data-testid="about-hero-role">
                Cruise Travel Specialist · Product/Content Strategist · TravelTech Advisor
              </p>
              <p className="text-lg leading-relaxed text-foreground max-w-3xl mx-auto" data-testid="about-hero-description">
                15년 이상의 크루즈 운영, 항구 물류, 온보드 에스코트, B2B/B2C 영업 및 OTA/플랫폼 개발 경험을 보유한 
                다이내믹하고 결과 지향적인 크루즈 여행 전문가입니다.
                크루즈 도메인 전문성, 트래블테크 제품 전략, GPS 오프라인 가이드 시스템 아키텍처를 결합한 
                강력한 하이브리드 역량을 갖추고 있습니다.
              </p>
              <div className="flex items-center justify-center space-x-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>Korea / Cebu</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Background */}
      <section className="py-20 bg-background" data-testid="about-background">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h3 className="text-4xl font-bold text-foreground" data-testid="background-title">Professional Background</h3>
              <p className="text-xl text-muted-foreground">전문 경력 및 배경</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-2xl font-semibold" data-testid="background-expertise-title">Core Expertise</h4>
                  </div>
                  
                  <ul className="space-y-4">
                    <li className="flex items-start space-x-3" data-testid="background-item-1">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <div>
                        <p className="font-medium text-foreground">Cruise Operations & Port Logistics</p>
                        <p className="text-sm text-muted-foreground">Royal Caribbean, MSC, Costa, Adora 전문</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="background-item-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <div>
                        <p className="font-medium text-foreground">Cruise Product Planning & OTA Platform Strategy</p>
                        <p className="text-sm text-muted-foreground">0→1 크루즈 카테고리 구축 역량</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="background-item-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <div>
                        <p className="font-medium text-foreground">GPS Offline Audio Guide System</p>
                        <p className="text-sm text-muted-foreground">앱 + CMS + 패키지 시스템 설계</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="background-item-4">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <div>
                        <p className="font-medium text-foreground">TravelTech Architecture</p>
                        <p className="text-sm text-muted-foreground">API, CMS, DB, Replit 기반 개발</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="background-item-5">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <div>
                        <p className="font-medium text-foreground">Content Creation</p>
                        <p className="text-sm text-muted-foreground">YouTube, TikTok, FB, 크루즈 교육 콘텐츠</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex justify-center">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=600" 
                  alt="Professional portrait" 
                  className="w-80 h-96 object-cover rounded-2xl shadow-lg"
                  data-testid="background-image"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Strengths & Value */}
      <section className="py-20 bg-muted/30" data-testid="about-achievements">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h3 className="text-4xl font-bold text-foreground" data-testid="achievements-title">Key Strengths & Value</h3>
              <p className="text-xl text-muted-foreground">핵심 강점 및 가치</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {keyStrengths.map((strength, index) => (
                <Card key={index} className="shadow-lg" data-testid={`achievement-card-${index}`}>
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <strength.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <h4 className="text-xl font-semibold" data-testid={`achievement-title-${index}`}>{strength.title}</h4>
                          <Badge variant="secondary" data-testid={`achievement-year-${index}`}>{strength.year}</Badge>
                        </div>
                        <p className="text-muted-foreground" data-testid={`achievement-description-${index}`}>
                          {strength.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Expertise */}
      <section className="py-20 bg-background" data-testid="about-skills">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h3 className="text-4xl font-bold text-foreground" data-testid="skills-title">Skills & Expertise</h3>
              <p className="text-xl text-muted-foreground">전문 기술 및 역량</p>
            </div>

            <div className="flex flex-wrap gap-3 justify-center">
              {skills.map((skill, index) => (
                <Badge 
                  key={index} 
                  variant="outline" 
                  className="text-sm py-2 px-4"
                  data-testid={`skill-badge-${index}`}
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Career Timeline */}
      <section className="py-20 bg-muted/30" data-testid="about-timeline">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h3 className="text-4xl font-bold text-foreground" data-testid="timeline-title">Career Timeline</h3>
              <p className="text-xl text-muted-foreground">주요 경력 사항</p>
            </div>

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="flex items-start space-x-6" data-testid={`timeline-item-${index}`}>
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-sm" data-testid={`timeline-year-${index}`}>
                        {item.year.slice(-2)}
                      </span>
                    </div>
                    {index < timeline.length - 1 && (
                      <div className="w-0.5 h-16 bg-primary/30 mx-auto mt-4"></div>
                    )}
                  </div>
                  <Card className="flex-1 shadow-sm">
                    <CardContent className="p-6">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <h4 className="text-lg font-semibold" data-testid={`timeline-title-${index}`}>{item.title}</h4>
                          <Badge variant="secondary" data-testid={`timeline-year-badge-${index}`}>{item.year}</Badge>
                        </div>
                        <p className="text-muted-foreground" data-testid={`timeline-description-${index}`}>
                          {item.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
