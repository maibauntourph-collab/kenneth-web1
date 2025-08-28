import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { Ship, Truck, Users, Zap, Shield, Globe, ArrowRight, CheckCircle } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "cruise",
      icon: Ship,
      title: "크루즈 운영 컨설팅",
      subtitle: "Cruise Operations Consulting",
      description: "크루즈선 운영의 모든 단계에서 최적화된 솔루션을 제공하여 안전하고 효율적인 운항을 지원합니다.",
      features: [
        "운항 스케줄링 최적화",
        "안전 관리 시스템 구축",
        "승객 서비스 품질 향상",
        "운영 비용 절감",
        "규제 준수 관리",
        "위험 관리 시스템"
      ],
      benefits: [
        "운영 효율성 30% 향상",
        "안전 사고 95% 감소",
        "고객 만족도 증대",
        "비용 절감 효과"
      ],
      color: "primary"
    },
    {
      id: "logistics",
      icon: Truck,
      title: "해상 물류 관리",
      subtitle: "Maritime Logistics Management",
      description: "글로벌 해상 물류 네트워크를 통해 효율적이고 경제적인 화물 운송 솔루션을 제공합니다.",
      features: [
        "화물 추적 및 모니터링",
        "운송비 최적화",
        "통관 지원 서비스",
        "창고 관리 시스템",
        "리스크 관리",
        "실시간 데이터 분석"
      ],
      benefits: [
        "물류 비용 25% 절감",
        "배송 시간 단축",
        "재고 최적화",
        "투명한 추적 시스템"
      ],
      color: "secondary"
    },
    {
      id: "partnership",
      icon: Users,
      title: "B2B 파트너십",
      subtitle: "Strategic Business Partnership",
      description: "해운업계 전문 네트워크를 활용하여 전략적 비즈니스 파트너십을 구축합니다.",
      features: [
        "파트너 발굴 및 매칭",
        "계약 협상 지원",
        "관계 관리 시스템",
        "성과 모니터링",
        "리스크 평가",
        "상호 이익 극대화"
      ],
      benefits: [
        "새로운 시장 진출",
        "비즈니스 기회 확대",
        "리스크 분산",
        "상호 시너지 창출"
      ],
      color: "accent"
    }
  ];

  const additionalServices = [
    {
      icon: Zap,
      title: "디지털 트랜스포메이션",
      description: "최신 기술을 활용한 해운업계 디지털 혁신 지원"
    },
    {
      icon: Shield,
      title: "컴플라이언스 관리",
      description: "국제 해운 규정 준수 및 리스크 관리"
    },
    {
      icon: Globe,
      title: "글로벌 네트워킹",
      description: "전 세계 해운업계 네트워크 연결 및 확장"
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 maritime-gradient hero-pattern" data-testid="services-hero">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl font-bold text-white" data-testid="services-hero-title">서비스 영역</h1>
            <p className="text-2xl text-white/90" data-testid="services-hero-subtitle">Business Services</p>
            <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto" data-testid="services-hero-description">
              20년 이상의 해운업계 전문성을 바탕으로 크루즈 운영, 해상 물류, 전략적 파트너십 등 
              종합적인 비즈니스 솔루션을 제공합니다.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-background" data-testid="services-main">
        <div className="container mx-auto px-6">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div key={service.id} className={`max-w-7xl mx-auto ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''} lg:flex lg:gap-16 lg:items-center`} data-testid={`service-section-${service.id}`}>
                <div className="lg:w-1/2 space-y-8">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className={`w-16 h-16 ${service.color === 'primary' ? 'bg-primary' : service.color === 'secondary' ? 'bg-secondary' : 'bg-accent'} rounded-2xl flex items-center justify-center`}>
                        <service.icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-foreground" data-testid={`service-title-${service.id}`}>{service.title}</h2>
                        <p className="text-lg text-muted-foreground" data-testid={`service-subtitle-${service.id}`}>{service.subtitle}</p>
                      </div>
                    </div>
                    
                    <p className="text-lg text-foreground leading-relaxed" data-testid={`service-description-${service.id}`}>
                      {service.description}
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground" data-testid={`service-features-title-${service.id}`}>주요 서비스</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center space-x-2" data-testid={`service-feature-${service.id}-${featureIndex}`}>
                            <CheckCircle className="w-4 h-4 text-primary" />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-3 text-foreground" data-testid={`service-benefits-title-${service.id}`}>기대 효과</h4>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit, benefitIndex) => (
                          <li key={benefitIndex} className="flex items-center space-x-2" data-testid={`service-benefit-${service.id}-${benefitIndex}`}>
                            <div className={`w-2 h-2 ${service.color === 'primary' ? 'bg-primary' : service.color === 'secondary' ? 'bg-secondary' : 'bg-accent'} rounded-full`}></div>
                            <span className="text-sm text-muted-foreground">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link href="/contact">
                    <Button className={`${service.color === 'primary' ? 'bg-primary hover:bg-primary/90' : service.color === 'secondary' ? 'bg-secondary hover:bg-secondary/90' : 'bg-accent hover:bg-accent/90'} text-white`} data-testid={`service-contact-${service.id}`}>
                      상담 문의
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>

                <div className="lg:w-1/2 mt-12 lg:mt-0">
                  <Card className="shadow-xl overflow-hidden">
                    <img 
                      src={
                        service.id === 'cruise' 
                          ? 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600'
                          : service.id === 'logistics'
                          ? 'https://images.unsplash.com/photo-1586953293164-c8799c7cf6c8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600'
                          : 'https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600'
                      }
                      alt={service.title}
                      className="w-full h-64 lg:h-96 object-cover"
                      data-testid={`service-image-${service.id}`}
                    />
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-muted/30" data-testid="services-additional">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center space-y-4 mb-16">
              <h3 className="text-4xl font-bold text-foreground" data-testid="additional-services-title">추가 서비스</h3>
              <p className="text-xl text-muted-foreground">Additional Services</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {additionalServices.map((service, index) => (
                <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow" data-testid={`additional-service-${index}`}>
                  <CardContent className="p-8 text-center space-y-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto">
                      <service.icon className="w-8 h-8 text-white" />
                    </div>
                    <h4 className="text-xl font-semibold" data-testid={`additional-service-title-${index}`}>{service.title}</h4>
                    <p className="text-muted-foreground" data-testid={`additional-service-description-${index}`}>{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 maritime-gradient" data-testid="services-cta">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h3 className="text-4xl font-bold text-white" data-testid="services-cta-title">
              맞춤형 솔루션이 필요하신가요?
            </h3>
            <p className="text-xl text-white/90" data-testid="services-cta-description">
              귀하의 비즈니스에 최적화된 해운업계 솔루션을 제공해드립니다. 
              전문 컨설턴트와 상담을 통해 최고의 결과를 만들어보세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-white text-primary hover:bg-white/90 px-8 py-4" data-testid="services-cta-contact">
                  무료 상담 신청
                </Button>
              </Link>
              <Link href="/portfolio">
                <Button variant="outline" className="border-2 border-white/30 text-white hover:bg-white/10 bg-transparent px-8 py-4" data-testid="services-cta-portfolio">
                  성공 사례 보기
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
