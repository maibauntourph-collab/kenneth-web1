import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Award, Trophy, Target, Users, Globe } from "lucide-react";

export default function About() {
  const achievements = [
    {
      icon: Trophy,
      title: "해운업계 혁신상",
      year: "2022",
      description: "디지털 트랜스포메이션을 통한 업계 혁신 기여",
    },
    {
      icon: Target,
      title: "연매출 200억원 달성",
      year: "2023",
      description: "효율적인 비즈니스 모델을 통한 지속적 성장",
    },
    {
      icon: Users,
      title: "글로벌 파트너 50+ 확보",
      year: "2023",
      description: "전 세계 주요 해운업체와의 전략적 파트너십 구축",
    },
    {
      icon: Globe,
      title: "크루즈 운항 안전도 98%",
      year: "2023",
      description: "업계 최고 수준의 안전 관리 시스템 구축",
    },
  ];

  const skills = [
    "Strategic Planning",
    "Business Development",
    "Maritime Operations",
    "Partnership Management",
    "Digital Transformation",
    "Risk Management",
    "Team Leadership",
    "International Trade",
    "Supply Chain Management",
    "Customer Relations",
    "Financial Analysis",
    "Regulatory Compliance",
  ];

  const timeline = [
    {
      year: "2024",
      title: "MyBAUN CEO 취임",
      description: "해운업계 혁신을 위한 새로운 도전 시작",
    },
    {
      year: "2020-2023",
      title: "아시아 해운 컨설팅 이사",
      description: "크루즈 산업 전문 컨설팅 및 디지털 혁신 선도",
    },
    {
      year: "2015-2020",
      title: "글로벌 로지스틱스 부장",
      description: "해상 물류 최적화 및 글로벌 네트워크 구축",
    },
    {
      year: "2010-2015",
      title: "해운 무역 전문가",
      description: "국제 해상 물류 및 무역 업무 전문성 확보",
    },
    {
      year: "2004-2010",
      title: "해운업계 진출",
      description: "해운업계 기초 경험 축적 및 전문성 개발",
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
                박광섭 (Park Kwangseop)
              </h2>
              <p className="text-xl text-muted-foreground" data-testid="about-hero-role">
                MyBAUN CEO | Maritime Industry Expert
              </p>
              <p className="text-lg leading-relaxed text-foreground max-w-3xl mx-auto" data-testid="about-hero-description">
                20년 이상의 해운업계 경험을 바탕으로, 크루즈 산업과 해상 물류 분야에서 
                혁신적인 비즈니스 솔루션을 제공하며 업계의 디지털 트랜스포메이션을 선도하고 있습니다.
                지속가능한 해양 산업 발전을 위해 끊임없이 노력하며, 
                글로벌 파트너들과 함께 미래 해운업계의 새로운 가능성을 만들어가고 있습니다.
              </p>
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
                        <p className="font-medium text-foreground">Maritime Operations Management</p>
                        <p className="text-sm text-muted-foreground">해상 운영 관리 및 최적화</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="background-item-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <div>
                        <p className="font-medium text-foreground">Cruise Industry Consulting</p>
                        <p className="text-sm text-muted-foreground">크루즈 산업 전문 컨설팅</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="background-item-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <div>
                        <p className="font-medium text-foreground">Global Logistics Optimization</p>
                        <p className="text-sm text-muted-foreground">글로벌 물류 최적화</p>
                      </div>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="background-item-4">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <div>
                        <p className="font-medium text-foreground">Strategic Partnership Development</p>
                        <p className="text-sm text-muted-foreground">전략적 파트너십 개발</p>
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

      {/* Key Achievements */}
      <section className="py-20 bg-muted/30" data-testid="about-achievements">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h3 className="text-4xl font-bold text-foreground" data-testid="achievements-title">Key Achievements</h3>
              <p className="text-xl text-muted-foreground">주요 성과 및 업적</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {achievements.map((achievement, index) => (
                <Card key={index} className="shadow-lg" data-testid={`achievement-card-${index}`}>
                  <CardContent className="p-8">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <achievement.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <h4 className="text-xl font-semibold" data-testid={`achievement-title-${index}`}>{achievement.title}</h4>
                          <Badge variant="secondary" data-testid={`achievement-year-${index}`}>{achievement.year}</Badge>
                        </div>
                        <p className="text-muted-foreground" data-testid={`achievement-description-${index}`}>
                          {achievement.description}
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
