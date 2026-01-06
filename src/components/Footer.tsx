import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const quickLinks = [
    { href: "#home", label: "Home" },
    { href: "#destinations", label: "Destinations" },
    { href: "#services", label: "Services" },
    { href: "#about", label: "About Us" },
    { href: "#contact", label: "Contact" },
  ];

  const services = [
    "Flight Bookings",
    "Hotel Reservations",
    "Tour Packages",
    "Group Tours",
    "Honeymoon Specials",
    "Travel Insurance",
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img 
                src={logo} 
                alt="Abdali Travel & Tour Logo" 
                className="h-14 w-14 rounded-full object-cover border-2 border-gold/30"
              />
              <div>
                <span className="text-xl font-heading font-bold">Abdali</span>
                <span className="block text-xs tracking-widest uppercase text-primary-foreground/60">
                  Travel & Tour
                </span>
              </div>
            </div>
            <p className="text-primary-foreground/70 font-body leading-relaxed mb-6">
              Your trusted travel partner, crafting unforgettable journeys since 2008. Let us turn your travel dreams into reality.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-primary-foreground/70 hover:text-gold transition-colors font-body"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <span className="text-primary-foreground/70 font-body">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-semibold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <a
                  href="mailto:shaider409@gmail.com"
                  className="text-primary-foreground/70 hover:text-gold transition-colors font-body"
                >
                  shaider409@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 font-body">
                  +92 XXX XXXXXXX
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <span className="text-primary-foreground/70 font-body">
                  Abdali, Pakistan
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-foreground/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-primary-foreground/60 text-sm font-body text-center md:text-left">
              © {currentYear} Abdali Travel & Tour. All rights reserved.
            </p>
            <p className="text-primary-foreground/60 text-sm font-body">
              Owner: Syed Shabbir Haider
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
