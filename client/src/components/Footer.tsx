import { Link } from "wouter";
import { Anchor, Mail, Phone, Linkedin, Twitter } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { language, t } = useLanguage();

  const services = [
    { name: language === "ko" ? "크루즈 컨설팅" : "Cruise Consulting", href: "/services#cruise" },
    { name: language === "ko" ? "해상 물류" : "Maritime Logistics", href: "/services#logistics" },
    { name: "B2B Partnership", href: "/services#partnership" },
    { name: language === "ko" ? "디지털 혁신" : "Digital Innovation", href: "/services#digital" },
  ];

  const company = [
    { name: t("nav.about"), href: "/about" },
    { name: t("nav.portfolio"), href: "/portfolio" },
    { name: t("nav.contact"), href: "/contact" },
    { name: language === "ko" ? "개인정보" : "Privacy Policy", href: "/privacy" },
  ];

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 maritime-gradient rounded-lg flex items-center justify-center">
                <Anchor className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-lg">{t("footer.title")}</h4>
                <p className="text-sm opacity-80">{t("footer.subtitle")}</p>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              {t("footer.description")}
            </p>
          </div>
          
          <div>
            <h5 className="font-semibold mb-4">{t("footer.services")}</h5>
            <ul className="space-y-2 text-sm">
              {services.map((service) => (
                <li key={service.href}>
                  <Link 
                    href={service.href} 
                    className="opacity-80 hover:opacity-100 transition-opacity"
                    data-testid={`footer-service-${service.name.replace(' ', '-').toLowerCase()}`}
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h5 className="font-semibold mb-4">{t("footer.company")}</h5>
            <ul className="space-y-2 text-sm">
              {company.map((item) => (
                <li key={item.href}>
                  <Link 
                    href={item.href} 
                    className="opacity-80 hover:opacity-100 transition-opacity"
                    data-testid={`footer-company-${item.name.replace(' ', '-').toLowerCase()}`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h5 className="font-semibold mb-4">{t("footer.connect")}</h5>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 opacity-80" />
                <span className="text-sm opacity-80" data-testid="footer-email">jitnet57@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 opacity-80" />
                <span className="text-sm opacity-80" data-testid="footer-phone">+82-10-6797-5238</span>
              </div>
              <div className="flex space-x-4 pt-2">
                <a 
                  href="https://linkedin.com/in/park-kwangseop" 
                  className="opacity-80 hover:opacity-100 transition-opacity"
                  data-testid="footer-social-linkedin"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href="https://twitter.com" 
                  className="opacity-80 hover:opacity-100 transition-opacity"
                  data-testid="footer-social-twitter"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a 
                  href="mailto:jitnet57@gmail.com" 
                  className="opacity-80 hover:opacity-100 transition-opacity"
                  data-testid="footer-social-email"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/20 mt-12 pt-8 text-center">
          <p className="text-sm opacity-80" data-testid="footer-copyright">
            {t("footer.copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
