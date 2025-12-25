import { Card } from "@/components/ui/card";
import { Heart } from "lucide-react";

const CoupleSection = () => {
  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-calligraphy text-primary mb-4">
            The Bride & Groom
          </h2>
          <div className="w-32 h-0.5 bg-gradient-emerald mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
          {/* Bride */}
          <Card className="p-8 shadow-elegant border-2 border-emerald/20 text-center animate-fade-in-up">
            <div className="mb-6">
              <div className="w-32 h-32 mx-auto bg-emerald-light rounded-full flex items-center justify-center mb-4">
                <span className="text-4xl text-primary">👰</span>
              </div>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-calligraphy text-primary mb-4">
              Sarah Fatimah
            </h3>
            
            <div className="space-y-2 text-foreground/70 font-sans">
              <p className="text-sm">First daughter of</p>
              <p className="font-semibold text-foreground">
                Mr. Ahmad Abdullah
              </p>
              <p className="text-sm">&</p>
              <p className="font-semibold text-foreground">
                Mrs. Khadijah Rahman
              </p>
            </div>
          </Card>

          {/* Heart Icon */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2">
            <div className="bg-background p-4 rounded-full shadow-soft">
              <Heart className="w-8 h-8 text-primary fill-primary animate-float" />
            </div>
          </div>

          {/* Groom */}
          <Card className="p-8 shadow-elegant border-2 border-emerald/20 text-center animate-fade-in-up">
            <div className="mb-6">
              <div className="w-32 h-32 mx-auto bg-emerald-light rounded-full flex items-center justify-center mb-4">
                <span className="text-4xl text-primary">🤵</span>
              </div>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-calligraphy text-primary mb-4">
              Muhammad Yusuf
            </h3>
            
            <div className="space-y-2 text-foreground/70 font-sans">
              <p className="text-sm">First son of</p>
              <p className="font-semibold text-foreground">
                Mr. Ibrahim Hassan
              </p>
              <p className="text-sm">&</p>
              <p className="font-semibold text-foreground">
                Mrs. Aminah Zahra
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CoupleSection;
