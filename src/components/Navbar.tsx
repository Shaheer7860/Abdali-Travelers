import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#home", label: "Home" },
    { href: "#destinations", label: "Destinations" },
    { href: "#services", label: "Services" },
    { href: "#about", label: "About" },
    { href: "#contact", label: "Contact" },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-card/95 backdrop-blur-md shadow-soft py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#home");
            }}
            className="flex items-center gap-3 group"
          >
            <img 
              src={logo} 
              alt="Abdali Travel & Tour Logo" 
              className="h-12 w-12 md:h-14 md:w-14 rounded-full object-cover border-2 border-gold/30"
            />
            <div className="flex flex-col">
              <span className={`text-xl font-heading font-bold transition-colors ${isScrolled ? 'text-primary' : 'text-cream'}`}>
                Abdali
              </span>
              <span className={`text-xs font-body tracking-widest uppercase transition-colors ${isScrolled ? 'text-muted-foreground' : 'text-cream/70'}`}>
                Travel & Tour
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className={`font-body font-medium transition-colors hover:text-gold ${
                  isScrolled ? "text-foreground" : "text-cream"
                }`}
              >
                {link.label}
              </button>
            ))}
            <Button
              variant="gold"
              size="default"
              onClick={() => scrollToSection("#contact")}
            >
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? "text-foreground hover:bg-muted" : "text-cream hover:bg-cream/10"
            }`}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 py-4 bg-card/95 backdrop-blur-md rounded-lg shadow-elevated animate-scale-in">
            <div className="flex flex-col gap-2 px-4">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollToSection(link.href)}
                  className="py-3 text-left font-body font-medium text-foreground hover:text-gold transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <Button
                variant="gold"
                size="lg"
                className="mt-2"
                onClick={() => scrollToSection("#contact")}
              >
                Book Now
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
