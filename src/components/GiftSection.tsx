import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, Gift } from "lucide-react";
import { toast } from "sonner";

const GiftSection = () => {
  const bankAccounts = [
    {
      bank: "Bank Syariah Indonesia",
      accountNumber: "1234567890",
      accountName: "Muhammad Yusuf",
    },
    {
      bank: "Bank Muamalat",
      accountNumber: "0987654321",
      accountName: "Sarah Fatimah",
    },
  ];

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard`);
  };

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <div className="w-16 h-16 bg-emerald-light rounded-full flex items-center justify-center mx-auto mb-4">
            <Gift className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-calligraphy text-primary mb-4">
            Digital Envelope
          </h2>
          <div className="w-32 h-0.5 bg-gradient-emerald mx-auto mb-4"></div>
          <p className="text-foreground/70 font-sans">
            Your presence is the greatest gift, but if you wish to honor us with a gift,
            we have prepared digital options for your convenience
          </p>
        </div>

        <div className="space-y-4">
          {bankAccounts.map((account, index) => (
            <Card 
              key={index}
              className="p-6 shadow-elegant border-2 border-emerald/20 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-foreground/60 font-sans mb-1">Bank Name</p>
                    <p className="text-lg font-semibold text-primary">{account.bank}</p>
                  </div>
                </div>

                <div className="border-t border-border pt-3">
                  <p className="text-sm text-foreground/60 font-sans mb-1">Account Number</p>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-lg font-mono font-semibold text-foreground">
                      {account.accountNumber}
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(account.accountNumber, "Account number")}
                      className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="border-t border-border pt-3">
                  <p className="text-sm text-foreground/60 font-sans mb-1">Account Name</p>
                  <p className="text-base font-semibold text-foreground">{account.accountName}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="mt-8 p-6 bg-emerald-light/50 border-2 border-emerald/20 animate-fade-in-up">
          <p className="text-center text-foreground/80 font-sans italic">
            "Give each other gifts and you will love each other." - Prophet Muhammad ﷺ
          </p>
        </Card>

        <div className="text-center mt-8">
          <p className="text-sm text-foreground/60 font-sans">
            Jazakumullahu Khairan (May Allah reward you with goodness)
          </p>
        </div>
      </div>
    </section>
  );
};

export default GiftSection;
