import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const ProtocolSection = () => {
  const protocols = [
    "Please arrive 15 minutes before the ceremony begins",
    "Modest dress code is appreciated",
    "Kindly keep mobile phones on silent during the ceremony",
    "Follow the arranged seating for a smooth event",
    "Share your joy with us through photos and memories",
  ];

  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-calligraphy text-primary mb-4">
            Event Protocol
          </h2>
          <div className="w-32 h-0.5 bg-gradient-emerald mx-auto mb-4"></div>
          <p className="text-foreground/70 font-sans">
            For a blessed and harmonious celebration
          </p>
        </div>

        <Card className="p-8 shadow-elegant border-2 border-emerald/20 animate-fade-in-up">
          <div className="space-y-4">
            {protocols.map((protocol, index) => (
              <div 
                key={index}
                className="flex items-start gap-3 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-foreground/80 font-sans">{protocol}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-emerald-light rounded-lg">
            <p className="text-center text-sm text-foreground/70 font-sans italic">
              "The best of you are those who are best to their families." - Prophet Muhammad ﷺ
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default ProtocolSection;
