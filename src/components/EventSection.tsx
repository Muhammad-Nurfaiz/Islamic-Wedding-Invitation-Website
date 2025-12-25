import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin } from "lucide-react";

const EventSection = () => {
  const openGoogleMaps = () => {
    window.open("https://maps.google.com", "_blank");
  };

  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-calligraphy text-primary mb-4">
            Event Details
          </h2>
          <div className="w-32 h-0.5 bg-gradient-emerald mx-auto"></div>
        </div>

        <div className="space-y-8">
          {/* Akad Nikah */}
          <Card className="p-8 shadow-elegant border-2 border-emerald/20 animate-fade-in-up">
            <div className="text-center mb-6">
              <h3 className="text-2xl md:text-3xl font-serif text-primary mb-2">
                Akad Nikah
              </h3>
              <div className="w-20 h-0.5 bg-gradient-gold mx-auto"></div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3 text-foreground/80">
                <Calendar className="w-5 h-5 text-primary" />
                <p className="font-sans">Saturday, 15 June 2024</p>
              </div>

              <div className="flex items-center justify-center gap-3 text-foreground/80">
                <Clock className="w-5 h-5 text-primary" />
                <p className="font-sans">09:00 - 10:00 AM</p>
              </div>

              <div className="flex items-start justify-center gap-3 text-foreground/80">
                <MapPin className="w-5 h-5 text-primary mt-1" />
                <div className="text-center">
                  <p className="font-semibold text-foreground mb-1">Grand Mosque Hall</p>
                  <p className="font-sans text-sm">Jl. Masjid Raya No. 123, Jakarta Selatan</p>
                </div>
              </div>

              <Button 
                onClick={openGoogleMaps}
                variant="outline"
                className="w-full mt-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <MapPin className="w-4 h-4 mr-2" />
                View on Google Maps
              </Button>
            </div>
          </Card>

          {/* Walimatul Urs */}
          <Card className="p-8 shadow-elegant border-2 border-emerald/20 animate-fade-in-up">
            <div className="text-center mb-6">
              <h3 className="text-2xl md:text-3xl font-serif text-primary mb-2">
                Walimatul Urs (Reception)
              </h3>
              <div className="w-20 h-0.5 bg-gradient-gold mx-auto"></div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-center gap-3 text-foreground/80">
                <Calendar className="w-5 h-5 text-primary" />
                <p className="font-sans">Saturday, 15 June 2024</p>
              </div>

              <div className="flex items-center justify-center gap-3 text-foreground/80">
                <Clock className="w-5 h-5 text-primary" />
                <p className="font-sans">11:00 AM - 02:00 PM</p>
              </div>

              <div className="flex items-start justify-center gap-3 text-foreground/80">
                <MapPin className="w-5 h-5 text-primary mt-1" />
                <div className="text-center">
                  <p className="font-semibold text-foreground mb-1">Grand Ballroom Hotel Syariah</p>
                  <p className="font-sans text-sm">Jl. Sudirman No. 456, Jakarta Pusat</p>
                </div>
              </div>

              <Button 
                onClick={openGoogleMaps}
                variant="outline"
                className="w-full mt-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <MapPin className="w-4 h-4 mr-2" />
                View on Google Maps
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default EventSection;
