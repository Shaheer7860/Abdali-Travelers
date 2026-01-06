import saudiaImg from "@/assets/airlines/saudia.png";
import emiratesImg from "@/assets/airlines/emirates.png";
import qatarImg from "@/assets/airlines/qatar.png";

const airlines = [
  {
    name: "Saudia",
    image: saudiaImg,
    description: "Saudi Arabian Airlines",
  },
  {
    name: "Emirates",
    image: emiratesImg,
    description: "Fly Emirates",
  },
  {
    name: "Qatar Airways",
    image: qatarImg,
    description: "World's Best Airline",
  },
];

const Airlines = () => {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-gold font-medium uppercase tracking-widest text-sm mb-4 block">
            Our Partners
          </span>
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">
            Fly With The Best Airlines
          </h2>
          <p className="text-muted-foreground text-lg font-body">
            We partner with world-class airlines to ensure your journey is comfortable and memorable.
          </p>
        </div>

        {/* Airlines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {airlines.map((airline) => (
            <div
              key={airline.name}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-gold/30 shadow-soft hover:shadow-elevated transition-all duration-500"
            >
              {/* Image */}
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={airline.image}
                  alt={airline.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-heading font-semibold text-foreground mb-1">
                  {airline.name}
                </h3>
                <p className="text-muted-foreground text-sm font-body">
                  {airline.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Airlines;
