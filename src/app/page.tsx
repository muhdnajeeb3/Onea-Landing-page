import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import {
  CinematicHero,
  IntroReveal,
  StoryStats,
  // PinnedStory — kept in sections, hidden from page
  ParallaxFrames,
  HorizontalGallery,
  Editorial,
  Collections,
  Faq,
  Register,
} from "@/components/sections";

export default function Home() {
  return (
    <SmoothScroll>
      <Header />
      <main>
        <CinematicHero />
        <IntroReveal />
        <StoryStats />
        {/* <PinnedStory /> */}
        <ParallaxFrames />
        <HorizontalGallery />
        <Editorial />
        <Collections />
        <Faq />
        <Register />
      </main>
      <Footer />
      <WhatsAppFloat />
    </SmoothScroll>
  );
}
