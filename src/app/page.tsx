import { EventCountdown } from "@/components/EventCountdown";
import { EveningDetails } from "@/components/EveningDetails";
import { FloatingAudioPlayer } from "@/components/FloatingAudioPlayer";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { LoveLetter } from "@/components/LoveLetter";
import { MemoryCarousel } from "@/components/MemoryCarousel";
import { PromiseGrid } from "@/components/PromiseGrid";
import { ProposalCta } from "@/components/ProposalCta";
import { StoryTimeline } from "@/components/StoryTimeline";

export default function Page() {
  return (
    <>
      <HeroSection />
      <EventCountdown />
      <MemoryCarousel />
      <StoryTimeline />
      <LoveLetter />
      <PromiseGrid />
      <EveningDetails />
      <ProposalCta />
      <Footer />
      <FloatingAudioPlayer />
    </>
  );
}
