import { Button } from "@/components/ui/button";
import { MapPin, Star } from "lucide-react";
import heroImage from "@/assets/hero-travel.jpg";

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Beautiful beach destination"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ocean-dark/80 via-ocean-dark/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-dark/50 via-transparent to-ocean-dark/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 pt-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cream/10 backdrop-blur-sm rounded-full border border-cream/20 mb-6 animate-fade-up">
            <Star className="h-4 w-4 text-gold fill-gold" />
            <span className="text-cream text-sm font-medium">
              Trusted by 10,000+ Travelers
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-cream leading-tight mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Discover Your Next
            <span className="block text-gradient-gold">Adventure</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-cream/80 font-body max-w-xl mb-8 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Experience unforgettable journeys with Abdali Travel & Tour. From exotic beaches to mountain retreats, we craft personalized travel experiences just for you.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Button
              variant="hero"
              size="xl"
              onClick={() => scrollToSection("#contact")}
            >
              Start Your Journey
            </Button>
            <Button
              variant="heroOutline"
              size="xl"
              onClick={() => scrollToSection("#services")}
            >
              Explore Tours
            </Button>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 mt-12 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gold/20 flex items-center justify-center">
                <MapPin className="h-6 w-6 text-gold" />
              </div>
              <div>
                <div className="text-2xl font-heading font-bold text-cream">50+</div>
                <div className="text-cream/60 text-sm">Destinations</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-gold/20 flex items-center justify-center">
                <Star className="h-6 w-6 text-gold fill-gold" />
              </div>
              <div>
                <div className="text-2xl font-heading font-bold text-cream">4.9</div>
                <div className="text-cream/60 text-sm">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cream/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-cream/50 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
