import { Button } from "@/components/ui/button";
import { Download, Mail, Phone, Linkedin } from "lucide-react";
import { Link } from "wouter";
import profileImage from "@assets/박광섭 프로필사진_1764143552594.png";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Hero() {
  const { language, setLanguage, t } = useLanguage();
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
      <div className="absolute top-6 right-6 flex gap-2">
        <Button
          onClick={() => setLanguage("ko")}
          variant={language === "ko" ? "default" : "outline"}
          className={language === "ko" ? "bg-white text-primary" : "border-white/30 text-white"}
          size="sm"
          data-testid="button-language-ko"
        >
          한국어
        </Button>
        <Button
          onClick={() => setLanguage("en")}
          variant={language === "en" ? "default" : "outline"}
          className={language === "en" ? "bg-white text-primary" : "border-white/30 text-white"}
          size="sm"
          data-testid="button-language-en"
        >
          English
        </Button>
      </div>
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-5xl lg:text-6xl font-bold text-white leading-tight" data-testid="hero-name">
                {language === "en" ? t("hero.name_en") : "KENNETH PARK"}
                <br />
                <span className="text-2xl lg:text-3xl font-normal opacity-90">{language === "ko" ? t("hero.name") : "박광섭"}</span>
              </h2>
              <div className="flex flex-col space-y-1 text-white/90">
                <span className="text-lg" data-testid="hero-title">
                  {language === "ko" ? t("hero.title") : t("hero.title_en")}
                </span>
                <span className="text-base opacity-80">
                  {language === "ko" ? t("hero.subtitle") : t("hero.subtitle_en")}
                </span>
              </div>
            </div>
            
            <p className="text-xl text-white/90 leading-relaxed" data-testid="hero-summary">
              {language === "ko" ? t("hero.summary") : t("hero.summary_en")}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleDownloadResume}
                className="bg-white text-primary px-8 py-4 rounded-2xl font-semibold hover:bg-white/90 transition-colors"
                data-testid="button-download-resume-hero"
              >
                <Download className="w-5 h-5 mr-2" />
                {language === "ko" ? t("hero.download_resume") : t("hero.download_resume_en")}
              </Button>
              <Link href="/contact">
                <Button
                  variant="outline"
                  className="border-2 border-white/30 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-white/10 transition-colors bg-transparent"
                  data-testid="button-contact-hero"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  {language === "ko" ? t("hero.contact") : t("hero.contact_en")}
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
                src={profileImage}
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
                    <p className="font-semibold text-sm" data-testid="hero-badge-title">
                      {language === "ko" ? t("hero.badge") : t("hero.badge_en")}
                    </p>
                    <p className="text-xs text-muted-foreground" data-testid="hero-badge-experience">
                      {language === "ko" ? t("hero.years") : t("hero.years_en")}
                    </p>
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
