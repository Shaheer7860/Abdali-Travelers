import { Award, Clock, Heart, Globe } from "lucide-react";

const stats = [
  { icon: Globe, value: "50+", label: "Destinations" },
  { icon: Award, value: "15+", label: "Years Experience" },
  { icon: Heart, value: "10K+", label: "Happy Travelers" },
  { icon: Clock, value: "24/7", label: "Support" },
];

const About = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-gold font-medium uppercase tracking-widest text-sm mb-4 block">
              About Us
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Your Trusted Travel Partner Since 2008
            </h2>
            <div className="space-y-4 text-muted-foreground font-body text-lg leading-relaxed">
              <p>
                Abdali Travel & Tour was founded with a passion for creating extraordinary travel experiences. What started as a small family business has grown into a trusted name in the travel industry.
              </p>
              <p>
                Led by Syed Shabbir Haider, our dedicated team works tirelessly to ensure every journey is seamless, memorable, and tailored to your unique preferences.
              </p>
              <p>
                We believe travel is not just about destinations—it's about the stories you collect, the cultures you embrace, and the memories that last a lifetime.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="h-6 w-6 text-gold" />
                  </div>
                  <div className="text-2xl font-heading font-bold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image/Visual Side */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-elevated">
              <div className="aspect-[4/5] bg-gradient-to-br from-ocean via-teal to-ocean-light flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 rounded-full bg-cream/10 flex items-center justify-center mx-auto mb-6">
                    <Globe className="w-12 h-12 text-cream" />
                  </div>
                  <h3 className="text-3xl font-heading font-bold text-cream mb-4">
                    Explore the World
                  </h3>
                  <p className="text-cream/80 font-body max-w-xs mx-auto">
                    Let us guide you to the most breathtaking destinations across the globe.
                  </p>
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 bg-card rounded-xl p-5 shadow-elevated border border-border">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg gradient-gold flex items-center justify-center">
                  <Award className="h-6 w-6 text-foreground" />
                </div>
                <div>
                  <div className="font-heading font-bold text-foreground">Top Rated</div>
                  <div className="text-sm text-muted-foreground">Travel Agency</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
