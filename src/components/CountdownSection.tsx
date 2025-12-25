import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownSection = () => {
  const targetDate = new Date("2024-06-15T09:00:00").getTime();
  
  const calculateTimeLeft = (): TimeLeft => {
    const difference = targetDate - new Date().getTime();
    
    if (difference > 0) {
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }
    
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timeUnits = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-calligraphy text-primary mb-4">
            Counting Down
          </h2>
          <div className="w-32 h-0.5 bg-gradient-emerald mx-auto mb-4"></div>
          <p className="text-foreground/70 font-sans">Until the big day</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {timeUnits.map((unit, index) => (
            <Card 
              key={unit.label}
              className="p-6 shadow-elegant border-2 border-emerald/20 text-center animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl md:text-5xl font-bold text-primary font-serif mb-2">
                {String(unit.value).padStart(2, '0')}
              </div>
              <div className="text-sm md:text-base text-foreground/70 font-sans">
                {unit.label}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CountdownSection;
