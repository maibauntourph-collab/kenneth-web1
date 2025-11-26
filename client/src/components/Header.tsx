import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Anchor, Menu, Download, Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Header() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  const navigation = [
    { name: t("nav.home"), href: "/", label: "Home" },
    { name: t("nav.about"), href: "/about", label: "About" },
    { name: t("nav.services"), href: "/services", label: "Services" },
    { name: t("nav.portfolio"), href: "/portfolio", label: "Portfolio" },
    { name: t("nav.contact"), href: "/contact", label: "Contact" },
  ];

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "박광섭_이력서.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" data-testid="header-logo">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 maritime-gradient rounded-lg flex items-center justify-center">
                <Anchor className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg text-foreground" style={{ fontFamily: "Pacifico, cursive", fontWeight: 400 }}>
                  {language === "ko" ? "박광섭" : "Kenneth Park"}
                </h1>
                <p className="text-xs text-muted-foreground">MyBAUN CEO</p>
              </div>
            </div>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-foreground hover:text-primary transition-colors ${
                  location === item.href ? "text-primary font-medium" : ""
                }`}
                data-testid={`nav-link-${item.label.toLowerCase()}`}
              >
                {item.name}
              </Link>
            ))}
            <Button
              onClick={handleDownloadResume}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-testid="button-download-resume"
            >
              <Download className="w-4 h-4 mr-2" />
              {t("header.resume")}
            </Button>
            <div className="flex gap-1">
              <Button
                onClick={() => setLanguage("ko")}
                variant={language === "ko" ? "default" : "ghost"}
                size="sm"
                className={language === "ko" ? "" : "text-muted-foreground"}
                data-testid="button-header-language-ko"
              >
                한국어
              </Button>
              <Button
                onClick={() => setLanguage("en")}
                variant={language === "en" ? "default" : "ghost"}
                size="sm"
                className={language === "en" ? "" : "text-muted-foreground"}
                data-testid="button-header-language-en"
              >
                English
              </Button>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              data-testid="button-theme-toggle"
            >
              {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </Button>
          </div>
          
          <div className="md:hidden flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              data-testid="button-theme-toggle-mobile"
            >
              {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </Button>
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col space-y-6 mt-8">
                  {navigation.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`text-lg ${
                        location === item.href ? "text-primary font-medium" : "text-foreground"
                      }`}
                      data-testid={`mobile-nav-link-${item.label.toLowerCase()}`}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <Button
                    onClick={() => {
                      handleDownloadResume();
                      setIsOpen(false);
                    }}
                    className="bg-primary text-primary-foreground justify-start"
                    data-testid="button-download-resume-mobile"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    {t("header.resume")}
                  </Button>
                  <div className="flex gap-2 mt-4">
                    <Button
                      onClick={() => setLanguage("ko")}
                      variant={language === "ko" ? "default" : "ghost"}
                      size="sm"
                      className={language === "ko" ? "" : "text-muted-foreground"}
                      data-testid="button-mobile-language-ko"
                    >
                      한국어
                    </Button>
                    <Button
                      onClick={() => setLanguage("en")}
                      variant={language === "en" ? "default" : "ghost"}
                      size="sm"
                      className={language === "en" ? "" : "text-muted-foreground"}
                      data-testid="button-mobile-language-en"
                    >
                      English
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>
    </header>
  );
}
