import azerbaijanImg from "@/assets/destinations/azerbaijan.png";
import dubaiImg from "@/assets/destinations/dubai.png";
import turkeyImg from "@/assets/destinations/turkey.png";
import maldivesImg from "@/assets/destinations/maldives.png";
import omanImg from "@/assets/destinations/oman.png";
import uzbekistanImg from "@/assets/destinations/uzbekistan.png";

const destinations = [
  {
    name: "Dubai",
    country: "UAE",
    image: dubaiImg,
    description: "Experience the luxury and modernity of the city of gold",
  },
  {
    name: "Maldives",
    country: "Maldives",
    image: maldivesImg,
    description: "Paradise on Earth with crystal clear waters",
  },
  {
    name: "Istanbul",
    country: "Turkey",
    image: turkeyImg,
    description: "Where East meets West in stunning beauty",
  },
  {
    name: "Muscat",
    country: "Oman",
    image: omanImg,
    description: "Discover ancient heritage and natural wonders",
  },
  {
    name: "Samarkand",
    country: "Uzbekistan",
    image: uzbekistanImg,
    description: "Journey along the ancient Silk Road",
  },
  {
    name: "Gabala",
    country: "Azerbaijan",
    image: azerbaijanImg,
    description: "Explore the land of fire and mountains",
  },
];

const Destinations = () => {
  return (
    <section id="destinations" className="py-20 md:py-28 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-gold font-medium uppercase tracking-widest text-sm mb-4 block">
            Popular Destinations
          </span>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-foreground mb-6">
            Explore Our Top Destinations
          </h2>
          <p className="text-muted-foreground text-lg font-body">
            From the beaches of Maldives to the historic cities of Uzbekistan, we'll take you there.
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {destinations.map((destination, index) => (
            <div
              key={destination.name}
              className="group relative overflow-hidden rounded-2xl shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={destination.image}
                  alt={`${destination.name}, ${destination.country}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-ocean-dark/90 via-ocean-dark/40 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-gold text-sm font-medium uppercase tracking-wide mb-1">
                      {destination.country}
                    </p>
                    <h3 className="text-2xl font-heading font-bold text-cream mb-2">
                      {destination.name}
                    </h3>
                    <p className="text-cream/70 text-sm font-body opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {destination.description}
                    </p>
                  </div>
                </div>
              </div>

              {/* Hover Border Effect */}
              <div className="absolute inset-0 border-2 border-gold/0 group-hover:border-gold/30 rounded-2xl transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
