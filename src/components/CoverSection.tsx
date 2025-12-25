import { Button } from "@/components/ui/button";
import islamicPattern from "@/assets/islamic-pattern.jpg";
import cornerPattern from "@/assets/corner-pattern.png";

interface CoverSectionProps {
  onOpenInvitation: () => void;
}

const CoverSection = ({ onOpenInvitation }: CoverSectionProps) => {
  return (
    <section className="min-h-screen relative flex items-center justify-center overflow-hidden bg-background">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url(${islamicPattern})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Corner Decorations */}
      <img 
        src={cornerPattern} 
        alt="" 
        className="absolute top-8 left-8 w-24 h-24 opacity-30 animate-fade-in"
      />
      <img 
        src={cornerPattern} 
        alt="" 
        className="absolute top-8 right-8 w-24 h-24 opacity-30 transform rotate-90 animate-fade-in"
      />
      <img 
        src={cornerPattern} 
        alt="" 
        className="absolute bottom-8 left-8 w-24 h-24 opacity-30 transform -rotate-90 animate-fade-in"
      />
      <img 
        src={cornerPattern} 
        alt="" 
        className="absolute bottom-8 right-8 w-24 h-24 opacity-30 transform rotate-180 animate-fade-in"
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-2xl animate-fade-in-up">
        <div className="mb-8">
          <p className="text-primary font-serif text-lg mb-4">The Wedding Celebration of</p>
          <h1 className="font-calligraphy text-6xl md:text-8xl text-primary mb-2">
            Bride & Groom
          </h1>
          <div className="w-32 h-0.5 bg-gradient-emerald mx-auto my-6"></div>
          <p className="text-foreground/70 font-sans text-lg">
            Saturday, 15 June 2024
          </p>
        </div>

        <Button 
          onClick={onOpenInvitation}
          size="lg"
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-serif text-lg px-8 py-6 shadow-elegant animate-float"
        >
          Open Invitation
        </Button>
      </div>
    </section>
  );
};

export default CoverSection;
