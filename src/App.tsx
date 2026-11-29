import React, { useState } from 'react';
import { relationshipData } from './data/relationship';
import { FloatingPetals } from './components/FloatingPetals';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { ScienceCityMap } from './components/ScienceCityMap';
import { MemoryJournal } from './components/MemoryJournal';
import { PhotoGallery } from './components/PhotoGallery';
import { PersonalPhraseSection } from './components/PersonalPhraseSection';
import { RelationshipTimeline } from './components/RelationshipTimeline';
import { FuturePromisesSection } from './components/FuturePromisesSection';
import { Footer } from './components/Footer';
import { FloatingMusicPlayer } from './components/FloatingMusicPlayer';

export const App: React.FC = () => {
  const [hasEntered, setHasEntered] = useState<boolean>(false);
  const [petalsEnabled, setPetalsEnabled] = useState<boolean>(true);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#fff5f7] via-[#fff9fb] to-[#ffeef2] text-[#4a044e] font-poppins overflow-x-hidden selection:bg-[#f472b6] selection:text-white">
      {/* Floating Rose Petals Layer */}
      {petalsEnabled && <FloatingPetals density={28} />}

      {/* Cinematic Envelope Intro Gate */}
      {!hasEntered && (
        <EnvelopeIntro
          herName={relationshipData.couple.herName}
          myName={relationshipData.couple.myName}
          onOpen={() => setHasEntered(true)}
        />
      )}

      {/* Main Romantic Experience */}
      {hasEntered && (
        <div className="relative z-20">
          {/* Navigation Bar */}
          <Navigation
            herName={relationshipData.couple.herName}
            myName={relationshipData.couple.myName}
            petalsEnabled={petalsEnabled}
            onTogglePetals={() => setPetalsEnabled(!petalsEnabled)}
            onReopenIntro={() => setHasEntered(false)}
          />

          {/* Main Sections */}
          <main className="space-y-12">
            <HeroSection data={relationshipData} />
            <LoveLetterSection
              letter={relationshipData.letter}
              herName={relationshipData.couple.herName}
              myName={relationshipData.couple.myName}
            />
            <ScienceCityMap
              location={relationshipData.specialLocation}
              herName={relationshipData.couple.herName}
            />
            <MemoryJournal
              entries={relationshipData.journal}
              herName={relationshipData.couple.herName}
            />
            <PhotoGallery
              photos={relationshipData.gallery}
              herName={relationshipData.couple.herName}
            />
            <PersonalPhraseSection
              personalPhrase={relationshipData.personalPhrase}
              herName={relationshipData.couple.herName}
              myName={relationshipData.couple.myName}
            />
            <RelationshipTimeline
              timeline={relationshipData.timeline}
              herName={relationshipData.couple.herName}
            />
            <FuturePromisesSection
              promises={relationshipData.promises}
              herName={relationshipData.couple.herName}
              myName={relationshipData.couple.myName}
              onReplayIntro={() => {
                setHasEntered(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </main>

          {/* Footer */}
          <Footer couple={relationshipData.couple} />

          {/* Floating Romantic Music Player */}
          <FloatingMusicPlayer />
        </div>
      )}
    </div>
  );
};

export default App;
