import { useState } from "react";
import CoverSection from "@/components/CoverSection";
import GreetingSection from "@/components/GreetingSection";
import CoupleSection from "@/components/CoupleSection";
import EventSection from "@/components/EventSection";
import CountdownSection from "@/components/CountdownSection";
import RSVPSection from "@/components/RSVPSection";
import GallerySection from "@/components/GallerySection";
import ProtocolSection from "@/components/ProtocolSection";
import GiftSection from "@/components/GiftSection";
import ClosingSection from "@/components/ClosingSection";

const Index = () => {
  const [isInvitationOpen, setIsInvitationOpen] = useState(false);

  const handleOpenInvitation = () => {
    setIsInvitationOpen(true);
    // Smooth scroll to greeting section
    setTimeout(() => {
      document.getElementById("greeting")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  return (
    <main className="min-h-screen bg-background">
      <CoverSection onOpenInvitation={handleOpenInvitation} />
      
      {isInvitationOpen && (
        <div className="animate-fade-in">
          <div id="greeting">
            <GreetingSection />
          </div>
          <CoupleSection />
          <EventSection />
          <CountdownSection />
          <RSVPSection />
          <GallerySection />
          <ProtocolSection />
          <GiftSection />
          <ClosingSection />
        </div>
      )}
    </main>
  );
};

export default Index;
