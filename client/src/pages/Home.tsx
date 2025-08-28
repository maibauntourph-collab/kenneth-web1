import Hero from "@/components/Hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Briefcase, Award, Trophy, Ship, Truck, Users, ArrowRight, Handshake, Calendar } from "lucide-react";
import { type Profile, type Portfolio } from "@shared/schema";

export default function Home() {
  const { data: profile } = useQuery<Profile>({
    queryKey: ["/api/profile"],
  });

  const { data: portfolios } = useQuery<Portfolio[]>({
    queryKey: ["/api/portfolio"],
  });

  const services = [
    {
      icon: Ship,
      title: "크루즈 운영 컨설팅",
      description: "크루즈선 운영의 모든 단계에서 최적화된 솔루션을 제공하여 안전하고 효율적인 운항을 지원합니다.",
      features: ["운항 스케줄링", "안전 관리 시스템", "승객 서비스 최적화"],
    },
    {
      icon: Truck,
      title: "해상 물류 관리",
      description: "글로벌 해상 물류 네트워크를 통해 효율적이고 경제적인 화물 운송 솔루션을 제공합니다.",
      features: ["화물 추적 시스템", "운송비 최적화", "통관 지원"],
    },
    {
      icon: Users,
      title: "B2B 파트너십",
      description: "해운업계 전문 네트워크를 활용하여 전략적 비즈니스 파트너십을 구축합니다.",
      features: ["파트너 매칭", "계약 협상 지원", "관계 관리"],
    },
  ];

  return (
    <div>
      <Hero />

      {/* About Section */}
      <section className="py-20 bg-background" data-testid="section-about">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h3 className="text-4xl font-bold text-foreground" data-testid="about-title">경력 요약</h3>
              <p className="text-xl text-muted-foreground">Career Overview</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <Card className="shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-xl font-semibold" data-testid="about-background-title">Professional Background</h4>
                  </div>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start space-x-3" data-testid="about-background-item-1">
                      <div className="w-5 h-5 bg-primary/20 rounded-full mt-0.5 flex-shrink-0"></div>
                      <span>해운업계 20년+ 경험</span>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="about-background-item-2">
                      <div className="w-5 h-5 bg-primary/20 rounded-full mt-0.5 flex-shrink-0"></div>
                      <span>크루즈 산업 전문 컨설팅</span>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="about-background-item-3">
                      <div className="w-5 h-5 bg-primary/20 rounded-full mt-0.5 flex-shrink-0"></div>
                      <span>국제 해상 물류 관리</span>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="about-background-item-4">
                      <div className="w-5 h-5 bg-primary/20 rounded-full mt-0.5 flex-shrink-0"></div>
                      <span>B2B 파트너십 개발</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
              
              <Card className="shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center">
                      <Award className="w-6 h-6 text-secondary" />
                    </div>
                    <h4 className="text-xl font-semibold" data-testid="about-achievements-title">Key Achievements</h4>
                  </div>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start space-x-3" data-testid="about-achievement-item-1">
                      <Trophy className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                      <span>해운업계 혁신상 수상 (2022)</span>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="about-achievement-item-2">
                      <Trophy className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                      <span>연매출 200억원 달성</span>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="about-achievement-item-3">
                      <Trophy className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                      <span>글로벌 파트너 50+ 확보</span>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="about-achievement-item-4">
                      <Trophy className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                      <span>크루즈 운항 안전도 98% 달성</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8 border border-border">
              <div className="bg-white/90 dark:bg-card/90 backdrop-blur-sm rounded-xl p-6">
                <h4 className="text-2xl font-bold mb-4" data-testid="about-vision-title">Vision & Mission</h4>
                <p className="text-lg text-muted-foreground leading-relaxed" data-testid="about-vision-content">
                  "해양 산업의 디지털 혁신을 통해 지속가능한 미래를 만들어가겠습니다. 
                  고객과 파트너의 성공이 곧 우리의 성공이라는 신념으로, 
                  최고 수준의 서비스와 솔루션을 제공하겠습니다."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-muted/30" data-testid="section-services">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-4 mb-16">
            <h3 className="text-4xl font-bold text-foreground" data-testid="services-title">서비스 영역</h3>
            <p className="text-xl text-muted-foreground">Business Services</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow" data-testid={`service-card-${index}`}>
                <CardContent className="p-8">
                  <div className="w-16 h-16 maritime-gradient rounded-2xl flex items-center justify-center mb-6">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h4 className="text-xl font-semibold mb-4" data-testid={`service-title-${index}`}>{service.title}</h4>
                  <p className="text-muted-foreground mb-6" data-testid={`service-description-${index}`}>
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-2" data-testid={`service-feature-${index}-${featureIndex}`}>
                        <div className="w-4 h-4 bg-primary/20 rounded-full"></div>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20 bg-background" data-testid="section-portfolio">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-4 mb-16">
            <h3 className="text-4xl font-bold text-foreground" data-testid="portfolio-title">주요 프로젝트</h3>
            <p className="text-xl text-muted-foreground">Portfolio & Achievements</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {portfolios?.slice(0, 4).map((project) => (
              <Card key={project.id} className="shadow-lg hover:shadow-xl transition-shadow overflow-hidden" data-testid={`portfolio-card-${project.id}`}>
                {project.imageUrl && (
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-48 object-cover" 
                    data-testid={`portfolio-image-${project.id}`}
                  />
                )}
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xl font-semibold" data-testid={`portfolio-title-${project.id}`}>{project.title}</h4>
                    <span className="text-sm text-muted-foreground" data-testid={`portfolio-year-${project.id}`}>{project.year}</span>
                  </div>
                  <p className="text-muted-foreground mb-6" data-testid={`portfolio-description-${project.id}`}>
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies?.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" data-testid={`portfolio-tech-${project.id}-${techIndex}`}>
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="ghost" className="p-0 text-primary hover:text-primary/80" data-testid={`portfolio-details-${project.id}`}>
                    <span>자세히 보기</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/portfolio">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-view-all-portfolio">
                모든 프로젝트 보기
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-muted/30" data-testid="section-partners">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-4 mb-16">
            <h3 className="text-4xl font-bold text-foreground" data-testid="partners-title">파트너사</h3>
            <p className="text-xl text-muted-foreground">Trusted Partners</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {Array.from({ length: 6 }, (_, index) => (
              <Card key={index} className="shadow-sm hover:shadow-md transition-shadow" data-testid={`partner-card-${index}`}>
                <CardContent className="p-6 flex items-center justify-center">
                  <div className="w-16 h-16 bg-muted rounded-xl flex items-center justify-center">
                    <span className="text-xs font-semibold text-muted-foreground">LOGO</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="text-muted-foreground" data-testid="partners-stats">
              <span className="font-semibold text-primary">50+</span> 글로벌 파트너사와 함께 
              <span className="font-semibold text-secondary">20+</span> 국가에서 서비스하고 있습니다.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 maritime-gradient" data-testid="section-cta">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h3 className="text-4xl font-bold text-white" data-testid="cta-title">
              함께 성장할 파트너를 찾고 있습니다
            </h3>
            <p className="text-xl text-white/90 leading-relaxed" data-testid="cta-description">
              해운업계의 미래를 함께 만들어갈 혁신적인 파트너십을 제안해보세요. 
              새로운 기회와 가능성을 함께 탐색하겠습니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-white text-primary hover:bg-white/90" data-testid="button-partnership">
                  <Handshake className="w-5 h-5 mr-2" />
                  파트너십 제안
                </Button>
              </Link>
              <Link href="/contact">
                <Button 
                  variant="outline" 
                  className="border-2 border-white/30 text-white hover:bg-white/10 bg-transparent"
                  data-testid="button-meeting"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  미팅 예약
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
