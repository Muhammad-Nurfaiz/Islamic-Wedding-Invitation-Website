import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";

const RSVPSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    guests: "1",
    attendance: "yes",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, this would send data to a backend
    toast.success("Thank you for your RSVP! We look forward to celebrating with you.");
    setFormData({ name: "", guests: "1", attendance: "yes", message: "" });
  };

  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-calligraphy text-primary mb-4">
            RSVP
          </h2>
          <div className="w-32 h-0.5 bg-gradient-emerald mx-auto mb-4"></div>
          <p className="text-foreground/70 font-sans">
            Please confirm your attendance
          </p>
        </div>

        <Card className="p-8 shadow-elegant border-2 border-emerald/20 animate-fade-in-up">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground font-sans">
                Full Name *
              </Label>
              <Input
                id="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your full name"
                className="border-emerald/30 focus:ring-primary"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="guests" className="text-foreground font-sans">
                Number of Guests *
              </Label>
              <Input
                id="guests"
                type="number"
                min="1"
                max="10"
                required
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                className="border-emerald/30 focus:ring-primary"
              />
            </div>

            <div className="space-y-3">
              <Label className="text-foreground font-sans">
                Will you attend? *
              </Label>
              <RadioGroup
                value={formData.attendance}
                onValueChange={(value) => setFormData({ ...formData, attendance: value })}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes" id="yes" className="border-primary text-primary" />
                  <Label htmlFor="yes" className="font-normal cursor-pointer">
                    Yes, I will attend
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no" id="no" className="border-primary text-primary" />
                  <Label htmlFor="no" className="font-normal cursor-pointer">
                    Sorry, I can't make it
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message" className="text-foreground font-sans">
                Wishes & Prayers (Optional)
              </Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Share your wishes and prayers for the couple..."
                className="border-emerald/30 focus:ring-primary min-h-32"
              />
            </div>

            <Button 
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-sans shadow-elegant"
            >
              Submit RSVP
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
};

export default RSVPSection;
