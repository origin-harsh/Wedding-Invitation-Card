import { useState } from 'react';
import { EnvelopeOpening, PetalsOverlay } from '@/components/EnvelopeOpening';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { OurStory } from '@/components/OurStory';
import { Countdown } from '@/components/Countdown';
import { WeddingEvents } from '@/components/WeddingEvents';
import { VenueSection } from '@/components/VenueSection';
import { Gallery } from '@/components/Gallery';
import { RSVP } from '@/components/RSVP';
import { Footer } from '@/components/Footer';
import { MusicPlayer } from '@/components/MusicPlayer';
import { CustomCursor } from '@/components/CustomCursor';

function App() {
  const [opened, setOpened] = useState(false);

  return (
    <div className="relative">
      <EnvelopeOpening onOpen={() => setOpened(true)} />

      {/* Main content fades in after envelope opens */}
      <div
        className={`transition-all duration-1000 ${
          opened ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <PetalsOverlay />
        <CustomCursor />
        <Navigation />

        <main>
          <HeroSection />
          {/* <OurStory /> */}
          <Countdown />
          <WeddingEvents />
          <VenueSection />
          <Gallery />
          <RSVP />
        </main>

        <Footer />
        <MusicPlayer autoPrompt={opened} />
      </div>
    </div>
  );
}

export default App;
