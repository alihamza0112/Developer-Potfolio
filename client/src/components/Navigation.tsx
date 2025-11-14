import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { Link, useLocation, useRoute } from "wouter";

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const handleNavClick = (link: typeof navLinks[0], navigate?: (path: string) => void) => {
    if (link.isSection) {
      if (location !== "/") {
        if (navigate) {
          navigate("/");
          setTimeout(() => scrollToSection(link.href), 100);
        }
      } else {
        scrollToSection(link.href);
      }
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: "About", href: "about", isSection: true },
    { label: "Skills", href: "skills", isSection: true },
    { label: "Projects", href: "projects", isSection: true },
    { label: "Testimonials", href: "testimonials", isSection: true },
    { label: "Blog", href: "/blog", isSection: false },
    { label: "Contact", href: "contact", isSection: true },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-md border-b"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-xl font-bold text-foreground hover-elevate active-elevate-2 px-2 py-1 rounded-md"
              data-testid="link-logo"
            >
              Portfolio
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) =>
                link.isSection ? (
                  <Link
                    key={link.href}
                    href="/"
                    onClick={(e) => {
                      if (location === "/") {
                        e.preventDefault();
                        scrollToSection(link.href);
                      } else {
                        setTimeout(() => scrollToSection(link.href), 100);
                      }
                    }}
                    className="text-foreground/80 hover:text-foreground transition-colors relative group"
                    data-testid={`link-${link.href}`}
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                  </Link>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-foreground/80 hover:text-foreground transition-colors relative group"
                    data-testid={`link-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                  </Link>
                )
              )}
              <a
                href="/resume.txt"
                download="Frontend_Developer_Resume.txt"
                className="text-foreground/80 hover:text-foreground transition-colors relative group"
                data-testid="link-download-resume"
              >
                Resume
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </a>
              <ThemeToggle />
            </div>

            {/* Mobile Menu Button & Theme Toggle */}
            <div className="flex items-center gap-2 md:hidden">
              <ThemeToggle />
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {isMobileMenuOpen ? <X /> : <Menu />}
              </Button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background md:hidden">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            {navLinks.map((link) =>
              link.isSection ? (
                <Link
                  key={link.href}
                  href="/"
                  onClick={(e) => {
                    if (location === "/") {
                      e.preventDefault();
                      scrollToSection(link.href);
                    } else {
                      setTimeout(() => scrollToSection(link.href), 100);
                    }
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-2xl font-medium text-foreground hover-elevate active-elevate-2 px-6 py-3 rounded-md"
                  data-testid={`mobile-link-${link.href}`}
                >
                  {link.label}
                </Link>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-2xl font-medium text-foreground hover-elevate active-elevate-2 px-6 py-3 rounded-md"
                  data-testid={`mobile-link-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>
        </div>
      )}
    </>
  );
}
