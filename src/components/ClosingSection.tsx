import cornerPattern from "@/assets/corner-pattern.png";

const ClosingSection = () => {
  return (
    <section className="py-20 px-6 bg-muted/30 relative overflow-hidden">
      {/* Corner Decorations */}
      <img 
        src={cornerPattern} 
        alt="" 
        className="absolute top-8 left-8 w-20 h-20 opacity-20"
      />
      <img 
        src={cornerPattern} 
        alt="" 
        className="absolute top-8 right-8 w-20 h-20 opacity-20 transform rotate-90"
      />

      <div className="max-w-3xl mx-auto text-center relative z-10 animate-fade-in">
        <div className="mb-8">
          <p className="text-2xl md:text-3xl font-serif text-primary mb-4" dir="rtl">
            جَزَاكُمُ اللّٰهُ خَيْرًا
          </p>
          <p className="text-lg text-foreground/80 font-sans">
            May Allah reward you with goodness
          </p>
        </div>

        <div className="space-y-6 text-foreground/70 font-sans">
          <p className="text-lg leading-relaxed">
            We are honored by your presence and prayers on our special day.
            May this union be blessed with love, compassion, and prosperity.
          </p>

          <div className="w-32 h-0.5 bg-gradient-gold mx-auto my-6"></div>

          <p className="text-base italic">
            "Our Lord! Grant us spouses and offspring who will be the comfort of our eyes,
            and make us leaders for the righteous."
          </p>
          <p className="text-sm text-primary font-semibold">
            - QS. Al-Furqan: 74
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-3xl font-calligraphy text-primary mb-2">
            Thank You
          </p>
          <p className="text-foreground/60 font-sans">
            With love and gratitude
          </p>
          <p className="text-lg font-serif text-primary mt-4">
            Sarah & Yusuf
          </p>
        </div>

        <div className="mt-12 text-xs text-foreground/50 font-sans">
          <p>Wassalamu'alaikum Warahmatullahi Wabarakatuh</p>
        </div>
      </div>
    </section>
  );
};

export default ClosingSection;
