import { FloatingControls } from "@/components/floating-controls";
import { MotionProvider } from "@/components/motion";
import { OrnamentDefs } from "@/components/ornaments";
import { PetalsAndGold } from "@/components/petals-and-gold";
import { Closing, Hero, Memories, Message, Opening, SpecialThanks, Wishes } from "@/components/sections";

export default function Page() {
  return (
    <MotionProvider>
      <OrnamentDefs />
      <Opening />
      <PetalsAndGold />
      <main>
        <Hero />
        <Message />
        <Memories />
        <SpecialThanks />
        <Wishes />
        <Closing />
      </main>
      <FloatingControls />
    </MotionProvider>
  );
}
