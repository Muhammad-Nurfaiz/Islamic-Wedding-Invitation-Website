import { Card } from "@/components/ui/card";

const GallerySection = () => {
  // Placeholder for gallery images
  const galleryItems = [
    { id: 1, emoji: "💍", label: "Engagement" },
    { id: 2, emoji: "📿", label: "Prayer" },
    { id: 3, emoji: "🌙", label: "Blessing" },
    { id: 4, emoji: "🕌", label: "Mosque" },
    { id: 5, emoji: "💐", label: "Flowers" },
  ];

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-calligraphy text-primary mb-4">
            Gallery
          </h2>
          <div className="w-32 h-0.5 bg-gradient-emerald mx-auto mb-4"></div>
          <p className="text-foreground/70 font-sans">
            Moments to remember
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {galleryItems.map((item, index) => (
            <Card 
              key={item.id}
              className="aspect-square p-4 flex flex-col items-center justify-center shadow-soft border-2 border-emerald/20 hover:shadow-elegant transition-all duration-300 cursor-pointer animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-5xl mb-3">{item.emoji}</div>
              <p className="text-sm text-foreground/70 font-sans text-center">
                {item.label}
              </p>
            </Card>
          ))}
        </div>

        <p className="text-center mt-8 text-sm text-foreground/60 font-sans italic">
          Note: Add your pre-wedding photos here to personalize your invitation
        </p>
      </div>
    </section>
  );
};

export default GallerySection;
