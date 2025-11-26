import { Button } from "@/components/ui/button";
import { Download, Mail, Phone, Linkedin } from "lucide-react";
import { Link } from "wouter";

export default function Hero() {
  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "박광섭_이력서.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="pt-20 pb-16 maritime-gradient hero-pattern relative overflow-hidden">
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-5xl lg:text-6xl font-bold text-white leading-tight" data-testid="hero-name">
                KENNETH PARK
                <br />
                <span className="text-2xl lg:text-3xl font-normal opacity-90">박광섭</span>
              </h2>
              <div className="flex flex-col space-y-1 text-white/90">
                <span className="text-lg" data-testid="hero-title">Cruise Travel Specialist · Product/Content Strategist</span>
                <span className="text-base opacity-80">TravelTech Advisor</span>
              </div>
            </div>
            
            <p className="text-xl text-white/90 leading-relaxed" data-testid="hero-summary">
              15년+ 크루즈 운영, 항구 물류, 온보드 에스코트, B2B/B2C 영업 및 OTA/플랫폼 개발 경험을 보유한 
              크루즈 여행 전문가. 크루즈 도메인 전문성과 트래블테크 제품 전략을 결합한 하이브리드 역량을 갖추고 있습니다.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleDownloadResume}
                className="bg-white text-primary px-8 py-4 rounded-2xl font-semibold hover:bg-white/90 transition-colors"
                data-testid="button-download-resume-hero"
              >
                <Download className="w-5 h-5 mr-2" />
                이력서 다운로드
              </Button>
              <Link href="/contact">
                <Button
                  variant="outline"
                  className="border-2 border-white/30 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white/10 transition-colors bg-transparent"
                  data-testid="button-contact-hero"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  연락하기
                </Button>
              </Link>
            </div>
            
            <div className="flex items-center space-x-6 pt-4">
              <a 
                href="mailto:ceo@mybaun.com" 
                className="text-white/80 hover:text-white transition-colors"
                data-testid="hero-social-email"
              >
                <Mail className="w-6 h-6" />
              </a>
              <a 
                href="tel:+82-10-1234-5678" 
                className="text-white/80 hover:text-white transition-colors"
                data-testid="hero-social-phone"
              >
                <Phone className="w-6 h-6" />
              </a>
              <a 
                href="https://linkedin.com/in/park-kwangseop" 
                className="text-white/80 hover:text-white transition-colors"
                data-testid="hero-social-linkedin"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
          
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=500&h=600" 
                alt="박광섭 CEO 프로필 사진" 
                className="w-80 h-96 object-cover rounded-3xl shadow-2xl border-4 border-white/20" 
                data-testid="hero-profile-image"
              />
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-4 shadow-xl">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 maritime-gradient rounded-xl flex items-center justify-center">
                    <div className="w-6 h-6 bg-white/20 rounded"></div>
                  </div>
                  <div>
                    <p className="font-semibold text-sm" data-testid="hero-badge-title">Cruise Expert</p>
                    <p className="text-xs text-muted-foreground" data-testid="hero-badge-experience">15+ Years</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="wave-divider absolute bottom-0 left-0 right-0"></div>
    </section>
  );
}
