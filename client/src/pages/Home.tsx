import Hero from "@/components/Hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Briefcase, Award, Trophy, Ship, Truck, Users, ArrowRight, Handshake, Calendar } from "lucide-react";
import { type Profile, type Portfolio } from "@shared/schema";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const { language, t } = useLanguage();

  const { data: profile } = useQuery<Profile>({
    queryKey: ["/api/profile"],
  });

  const { data: portfolios } = useQuery<Portfolio[]>({
    queryKey: ["/api/portfolio"],
  });

  const services = [
    {
      icon: Ship,
      title: t("home.service_cruise"),
      description: t("home.service_cruise_desc"),
      features: [t("home.service_cruise_f1"), t("home.service_cruise_f2"), t("home.service_cruise_f3")],
    },
    {
      icon: Truck,
      title: t("home.service_logistics"),
      description: t("home.service_logistics_desc"),
      features: [t("home.service_logistics_f1"), t("home.service_logistics_f2"), t("home.service_logistics_f3")],
    },
    {
      icon: Users,
      title: t("home.service_partnership"),
      description: t("home.service_partnership_desc"),
      features: [t("home.service_partnership_f1"), t("home.service_partnership_f2"), t("home.service_partnership_f3")],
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
              <h3 className="text-4xl font-bold text-foreground" data-testid="about-title">{t("home.about_title")}</h3>
              <p className="text-xl text-muted-foreground">{language === "ko" ? "경력 개요" : "Career Overview"}</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <Card className="shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Briefcase className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-xl font-semibold" data-testid="about-background-title">{t("home.background_title")}</h4>
                  </div>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start space-x-3" data-testid="about-background-item-1">
                      <div className="w-5 h-5 bg-primary/20 rounded-full mt-0.5 flex-shrink-0"></div>
                      <span>{t("home.background_item_1")}</span>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="about-background-item-2">
                      <div className="w-5 h-5 bg-primary/20 rounded-full mt-0.5 flex-shrink-0"></div>
                      <span>{t("home.background_item_2")}</span>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="about-background-item-3">
                      <div className="w-5 h-5 bg-primary/20 rounded-full mt-0.5 flex-shrink-0"></div>
                      <span>{t("home.background_item_3")}</span>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="about-background-item-4">
                      <div className="w-5 h-5 bg-primary/20 rounded-full mt-0.5 flex-shrink-0"></div>
                      <span>{t("home.background_item_4")}</span>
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
                    <h4 className="text-xl font-semibold" data-testid="about-achievements-title">{t("home.achievements_title")}</h4>
                  </div>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start space-x-3" data-testid="about-achievement-item-1">
                      <Trophy className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                      <span>{t("home.achievement_item_1")}</span>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="about-achievement-item-2">
                      <Trophy className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                      <span>{t("home.achievement_item_2")}</span>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="about-achievement-item-3">
                      <Trophy className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                      <span>{t("home.achievement_item_3")}</span>
                    </li>
                    <li className="flex items-start space-x-3" data-testid="about-achievement-item-4">
                      <Trophy className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                      <span>{t("home.achievement_item_4")}</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8 border border-border">
              <div className="bg-white/90 dark:bg-card/90 backdrop-blur-sm rounded-xl p-6">
                <h4 className="text-2xl font-bold mb-4" data-testid="about-vision-title">{t("home.vision_title")}</h4>
                <p className="text-lg text-muted-foreground leading-relaxed" data-testid="about-vision-content">
                  {t("home.vision_content")}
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
            <h3 className="text-4xl font-bold text-foreground" data-testid="services-title">{t("home.services_title")}</h3>
            <p className="text-xl text-muted-foreground">{t("home.services_subtitle")}</p>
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
            <h3 className="text-4xl font-bold text-foreground" data-testid="portfolio-title">{t("home.portfolio_title")}</h3>
            <p className="text-xl text-muted-foreground">{t("home.portfolio_subtitle")}</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {portfolios?.slice(0, 4).map((project) => (
              <Card key={project.id} className="shadow-lg hover:shadow-xl transition-shadow overflow-hidden" data-testid={`portfolio-card-${project.id}`}>
                {project.imageUrl && (
                  <img 
                    src={project.imageUrl} 
                    alt={language === "en" && project.titleEn ? project.titleEn : project.title} 
                    className="w-full h-48 object-cover" 
                    data-testid={`portfolio-image-${project.id}`}
                  />
                )}
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xl font-semibold" data-testid={`portfolio-title-${project.id}`}>{language === "en" && project.titleEn ? project.titleEn : project.title}</h4>
                    <span className="text-sm text-muted-foreground" data-testid={`portfolio-year-${project.id}`}>{project.year}</span>
                  </div>
                  <p className="text-muted-foreground mb-6" data-testid={`portfolio-description-${project.id}`}>
                    {language === "en" && project.descriptionEn ? project.descriptionEn : project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {(language === "en" && project.technologiesEn ? project.technologiesEn : project.technologies)?.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" data-testid={`portfolio-tech-${project.id}-${techIndex}`}>
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="ghost" className="p-0 text-primary hover:text-primary/80" data-testid={`portfolio-details-${project.id}`}>
                    <span>{t("home.portfolio_details")}</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/portfolio">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-view-all-portfolio">
                {t("home.portfolio_view_all")}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 bg-muted/30" data-testid="section-partners">
        <div className="container mx-auto px-6">
          <div className="text-center space-y-4 mb-16">
            <h3 className="text-4xl font-bold text-foreground" data-testid="partners-title">{t("home.partners_title")}</h3>
            <p className="text-xl text-muted-foreground">{t("home.partners_subtitle")}</p>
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
              {t("home.partners_stats")}
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 maritime-gradient" data-testid="section-cta">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h3 className="text-4xl font-bold text-white" data-testid="cta-title">
              {t("home.cta_title")}
            </h3>
            <p className="text-xl text-white/90 leading-relaxed" data-testid="cta-description">
              {t("home.cta_description")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-white text-primary hover:bg-white/90" data-testid="button-partnership">
                  <Handshake className="w-5 h-5 mr-2" />
                  {t("home.partnership_btn")}
                </Button>
              </Link>
              <Link href="/contact">
                <Button 
                  variant="outline" 
                  className="border-2 border-white/30 text-white hover:bg-white/10 bg-transparent"
                  data-testid="button-meeting"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  {t("home.meeting_btn")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
