import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ContactForm from "@/components/ContactForm";
import { Mail, Phone, MapPin, Linkedin, Download, Clock, Globe, Users } from "lucide-react";
import { type Profile } from "@shared/schema";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Contact() {
  const { language, t } = useLanguage();
  const { data: profile } = useQuery<Profile>({
    queryKey: ["/api/profile"],
  });

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "박광섭_이력서.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: language === "ko" ? "이메일" : "Email",
      value: profile?.contactEmail || "jitnet57@gmail.com",
      href: `mailto:${profile?.contactEmail || "jitnet57@gmail.com"}`,
      color: "primary"
    },
    {
      icon: Phone,
      title: language === "ko" ? "전화번호" : "Phone",
      value: profile?.phone || "+82-10-6797-5238",
      href: `tel:${profile?.phone || "+82-10-6797-5238"}`,
      color: "secondary"
    },
    {
      icon: MapPin,
      title: language === "ko" ? "위치" : "Location",
      value: profile?.location || "Seoul, South Korea",
      subtitle: "Korea / Cebu",
      color: "accent"
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      value: "linkedin.com/in/kenneth-park",
      href: profile?.linkedin || "https://linkedin.com/in/kenneth-park",
      color: "primary"
    }
  ];

  const businessHours = [
    { day: language === "ko" ? "월요일 - 금요일" : "Monday - Friday", time: "09:00 - 18:00" },
    { day: language === "ko" ? "토요일" : "Saturday", time: "09:00 - 13:00" },
    { day: language === "ko" ? "일요일" : "Sunday", time: language === "ko" ? "휴무" : "Closed" },
  ];

  const stats = [
    { icon: Users, label: language === "ko" ? "글로벌 파트너" : "Global Partners", value: "50+" },
    { icon: Globe, label: language === "ko" ? "서비스 국가" : "Service Countries", value: "20+" },
    { icon: Clock, label: language === "ko" ? "업계 경력" : "Industry Experience", value: "15+" },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 maritime-gradient hero-pattern" data-testid="contact-hero">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl font-bold text-white" data-testid="contact-hero-title">{t("contact.title")}</h1>
            <p className="text-2xl text-white/90" data-testid="contact-hero-subtitle">{t("contact.subtitle")}</p>
            <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto" data-testid="contact-hero-description">
              {t("contact.description")}
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background border-b" data-testid="contact-stats">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center" data-testid={`contact-stat-${index}`}>
                <div className="w-16 h-16 maritime-gradient rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-2xl font-bold text-primary" data-testid={`stat-value-${index}`}>{stat.value}</div>
                <div className="text-sm text-muted-foreground" data-testid={`stat-label-${index}`}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-background" data-testid="contact-main">
        <div className="container mx-auto px-6">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-foreground" data-testid="contact-info-title">{t("contact.info")}</h2>
                <p className="text-lg text-muted-foreground" data-testid="contact-info-description">
                  {language === "ko" ? "다양한 방법으로 연락하실 수 있습니다. 빠른 답변을 위해 이메일을 권장드립니다." : "You can reach out through various channels. Email is recommended for faster responses."}
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <Card key={index} className="shadow-sm hover:shadow-md transition-shadow" data-testid={`contact-info-${index}`}>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 ${
                          item.color === 'primary' ? 'bg-primary/10' : 
                          item.color === 'secondary' ? 'bg-secondary/10' : 'bg-accent/10'
                        } rounded-xl flex items-center justify-center`}>
                          <item.icon className={`w-6 h-6 ${
                            item.color === 'primary' ? 'text-primary' : 
                            item.color === 'secondary' ? 'text-secondary' : 'text-accent'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-foreground" data-testid={`contact-info-title-${index}`}>{item.title}</p>
                          {item.href ? (
                            <a 
                              href={item.href} 
                              className="text-muted-foreground hover:text-primary transition-colors"
                              data-testid={`contact-info-link-${index}`}
                            >
                              {item.value}
                            </a>
                          ) : (
                            <div>
                              <p className="text-muted-foreground" data-testid={`contact-info-value-${index}`}>{item.value}</p>
                              {item.subtitle && (
                                <p className="text-sm text-muted-foreground/70" data-testid={`contact-info-subtitle-${index}`}>
                                  {item.subtitle}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Business Hours */}
              <Card className="shadow-lg" data-testid="contact-business-hours">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Clock className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold" data-testid="business-hours-title">{t("contact.hours")}</h3>
                  </div>
                  <div className="space-y-3">
                    {businessHours.map((hours, index) => (
                      <div key={index} className="flex justify-between items-center" data-testid={`business-hours-${index}`}>
                        <span className="text-foreground" data-testid={`business-day-${index}`}>{hours.day}</span>
                        <span className="text-muted-foreground" data-testid={`business-time-${index}`}>{hours.time}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Resume Download */}
              <Card className="shadow-lg bg-gradient-to-br from-primary/5 to-secondary/5" data-testid="contact-resume">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        <Download className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold" data-testid="resume-title">{t("contact.resume_title")}</h3>
                        <p className="text-sm text-muted-foreground" data-testid="resume-description">
                          {t("contact.resume_description")}
                        </p>
                      </div>
                    </div>
                    <Button 
                      onClick={handleDownloadResume}
                      className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                      data-testid="button-download-resume"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      {t("contact.download_pdf")}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section - Placeholder */}
      <section className="py-20 bg-muted/30" data-testid="contact-map">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center space-y-4 mb-12">
              <h3 className="text-3xl font-bold text-foreground" data-testid="map-title">위치</h3>
              <p className="text-muted-foreground">서울 강남구에 위치하고 있습니다</p>
            </div>
            <Card className="shadow-xl overflow-hidden">
              <div className="h-96 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                <div className="text-center space-y-4">
                  <MapPin className="w-16 h-16 text-primary mx-auto" />
                  <div>
                    <p className="text-lg font-semibold text-foreground">서울특별시 강남구</p>
                    <p className="text-muted-foreground">Seoul, South Korea</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
