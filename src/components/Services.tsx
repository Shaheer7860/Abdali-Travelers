import { Plane, Hotel, Map, Users, Camera, Shield } from "lucide-react";

const services = [
  {
    icon: Plane,
    title: "Flight Bookings",
    description: "Best deals on domestic and international flights with premium airlines worldwide.",
  },
  {
    icon: Hotel,
    title: "Hotel Reservations",
    description: "Handpicked accommodations from luxury resorts to cozy boutique hotels.",
  },
  {
    icon: Map,
    title: "Tour Packages",
    description: "Curated travel packages for adventure, relaxation, and cultural experiences.",
  },
  {
    icon: Users,
    title: "Group Tours",
    description: "Organized group travels with expert guides and like-minded travelers.",
  },
  {
    icon: Camera,
    title: "Honeymoon Specials",
    description: "Romantic getaways designed to create unforgettable memories together.",
  },
  {
    icon: Shield,
    title: "Travel Insurance",
    description: "Comprehensive coverage for worry-free travel experiences.",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold font-medium uppercase tracking-widest text-sm mb-4 block">
            What We Offer
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Our Premium Services
          </h2>
          <p className="text-muted-foreground text-lg font-body">
            From flight bookings to complete vacation packages, we handle every detail of your journey with care and expertise.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-8 bg-card rounded-2xl border border-border hover:border-gold/30 shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                <service.icon className="h-7 w-7 text-gold" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground font-body leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
