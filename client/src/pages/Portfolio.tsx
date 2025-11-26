import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, Search, Calendar, ExternalLink } from "lucide-react";
import { type Portfolio } from "@shared/schema";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Portfolio() {
  const { language, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedYear, setSelectedYear] = useState<string>("all");

  const { data: portfolios, isLoading } = useQuery<Portfolio[]>({
    queryKey: ["/api/portfolio"],
  });

  const filteredPortfolios = portfolios?.filter(portfolio => {
    const matchesSearch = portfolio.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         portfolio.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesYear = selectedYear === "all" || portfolio.year.toString() === selectedYear;
    return matchesSearch && matchesYear;
  }) || [];

  const uniqueYears = Array.from(new Set(portfolios?.map(p => p.year) || [])).sort((a, b) => b - a);

  const stats = [
    { label: language === "ko" ? "총 프로젝트" : "Total Projects", value: portfolios?.length || 0 },
    { label: language === "ko" ? "성공률" : "Success Rate", value: "98%" },
    { label: language === "ko" ? "글로벌 파트너" : "Global Partners", value: "50+" },
    { label: language === "ko" ? "연간 매출" : "Annual Revenue", value: "200억+" },
  ];

  if (isLoading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">{language === "ko" ? "프로젝트를 불러오는 중..." : "Loading projects..."}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 maritime-gradient hero-pattern" data-testid="portfolio-hero">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl font-bold text-white" data-testid="portfolio-hero-title">{t("portfolio.title")}</h1>
            <p className="text-2xl text-white/90" data-testid="portfolio-hero-subtitle">{t("portfolio.subtitle")}</p>
            <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto" data-testid="portfolio-hero-description">
              {language === "ko" ? "해운업계에서 진행한 주요 프로젝트들과 달성한 성과를 소개합니다. 혁신적인 솔루션과 전략적 파트너십을 통해 이룬 성공 사례들을 확인해보세요." : "Showcasing major projects and achievements in the maritime industry. Discover our success stories through innovative solutions and strategic partnerships."}
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background border-b" data-testid="portfolio-stats">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center" data-testid={`portfolio-stat-${index}`}>
                <div className="text-3xl font-bold text-primary" data-testid={`stat-value-${index}`}>{stat.value}</div>
                <div className="text-sm text-muted-foreground" data-testid={`stat-label-${index}`}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-muted/30" data-testid="portfolio-filters">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder={t("portfolio.search")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
                data-testid="portfolio-search"
              />
            </div>
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="sm:w-48" data-testid="portfolio-year-filter">
                <SelectValue placeholder={t("portfolio.year")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{language === "ko" ? "모든 연도" : "All Years"}</SelectItem>
                {uniqueYears.map(year => (
                  <SelectItem key={year} value={year.toString()} data-testid={`year-option-${year}`}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-background" data-testid="portfolio-grid">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto">
            {filteredPortfolios.length === 0 ? (
              <div className="text-center py-20" data-testid="portfolio-empty">
                <div className="text-6xl text-muted-foreground/50 mb-4">📂</div>
                <h3 className="text-2xl font-semibold text-foreground mb-2">{t("portfolio.empty")}</h3>
                <p className="text-muted-foreground">{language === "ko" ? "다른 검색어나 필터를 사용해보세요." : "Try different search terms or filters."}</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
                {filteredPortfolios.map((project) => (
                  <Card 
                    key={project.id} 
                    className="shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer" 
                    data-testid={`portfolio-card-${project.id}`}
                  >
                    {project.imageUrl && (
                      <div className="aspect-video overflow-hidden">
                        <img 
                          src={project.imageUrl} 
                          alt={project.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                          data-testid={`portfolio-image-${project.id}`}
                        />
                      </div>
                    )}
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <h3 className="text-xl font-semibold leading-tight group-hover:text-primary transition-colors" data-testid={`portfolio-title-${project.id}`}>
                            {project.title}
                          </h3>
                          <Badge variant="secondary" className="ml-2 flex-shrink-0" data-testid={`portfolio-year-${project.id}`}>
                            <Calendar className="w-3 h-3 mr-1" />
                            {project.year}
                          </Badge>
                        </div>
                        
                        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3" data-testid={`portfolio-description-${project.id}`}>
                          {project.description}
                        </p>
                        
                        {project.technologies && project.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.slice(0, 3).map((tech, techIndex) => (
                              <Badge 
                                key={techIndex} 
                                variant="outline" 
                                className="text-xs"
                                data-testid={`portfolio-tech-${project.id}-${techIndex}`}
                              >
                                {tech}
                              </Badge>
                            ))}
                            {project.technologies.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{project.technologies.length - 3}
                              </Badge>
                            )}
                          </div>
                        )}
                        
                        <div className="flex items-center justify-between pt-2">
                          <Button 
                            variant="ghost" 
                            className="text-primary hover:text-primary/80 p-0"
                            data-testid={`portfolio-details-${project.id}`}
                          >
                            자세히 보기
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                          <Button variant="ghost" size="sm" data-testid={`portfolio-external-${project.id}`}>
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 maritime-gradient" data-testid="portfolio-cta">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h3 className="text-4xl font-bold text-white" data-testid="portfolio-cta-title">
              다음 성공 프로젝트의 주인공이 되어보세요
            </h3>
            <p className="text-xl text-white/90" data-testid="portfolio-cta-description">
              검증된 전문성과 풍부한 경험을 바탕으로 귀하의 비즈니스 목표 달성을 지원하겠습니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-primary hover:bg-white/90 px-8 py-4" data-testid="portfolio-cta-contact">
                프로젝트 상담
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-white/30 text-white hover:bg-white/10 bg-transparent px-8 py-4"
                data-testid="portfolio-cta-services"
              >
                서비스 보기
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
