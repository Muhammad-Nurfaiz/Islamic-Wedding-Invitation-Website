import { Card } from "@/components/ui/card";

const GreetingSection = () => {
  return (
    <section className="py-20 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto animate-fade-in">
        {/* Greeting */}
        <div className="text-center mb-12">
          <p className="text-2xl md:text-3xl font-serif text-primary mb-4">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <p className="text-lg text-foreground/80 font-sans">
            In the name of Allah, the Most Gracious, the Most Merciful
          </p>
        </div>

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-primary mb-4">
            Assalamu'alaikum Warahmatullahi Wabarakatuh
          </h2>
          <p className="text-lg text-foreground/70 font-sans leading-relaxed">
            Peace be upon you and the mercy of Allah and His blessings
          </p>
        </div>

        {/* Quranic Verse */}
        <Card className="p-8 md:p-12 shadow-soft border-2 border-emerald/20 bg-background">
          <div className="text-center space-y-6">
            <p className="text-2xl md:text-3xl font-serif text-primary leading-loose" dir="rtl">
              وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا
              <br />
              وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ
            </p>
            
            <div className="w-24 h-0.5 bg-gradient-gold mx-auto"></div>
            
            <div className="text-foreground/80 font-sans space-y-3">
              <p className="italic text-base md:text-lg">
                "And among His signs is that He created for you spouses from among yourselves
                so that you may find comfort in them. And He has placed between you compassion and mercy.
                Surely in this are signs for people who reflect."
              </p>
              <p className="text-sm text-primary font-semibold">
                - QS. Ar-Rum: 21
              </p>
            </div>
          </div>
        </Card>

        <div className="text-center mt-12">
          <p className="text-base md:text-lg text-foreground/70 font-sans leading-relaxed max-w-2xl mx-auto">
            With the grace and blessings of Allah SWT, we cordially invite you to celebrate
            the union of two souls in the sacred bond of marriage.
          </p>
        </div>
      </div>
    </section>
  );
};

export default GreetingSection;
