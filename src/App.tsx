import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { CoverCollection } from './components/CoverCollection';
import { EditorialFlipbook } from './components/EditorialFlipbook';
import { EricaRoseStudio } from './components/EricaRoseStudio';
import { WomensJournal } from './components/WomensJournal';
import { ModelProfile } from './components/ModelProfile';
import { AboutMagazine } from './components/AboutMagazine';
import { SocialCampaign } from './components/SocialCampaign';
import { AiEditorialGenerator } from './components/AiEditorialGenerator';
import { StudioServices } from './components/StudioServices';
import { Footer } from './components/Footer';

export default function App() {
  const [currentTab, setCurrentTab] = useState('covers');

  return (
    <div className="min-h-screen bg-[#121212] text-[#EFECE6] font-sans selection:bg-[#C5A880] selection:text-[#121212]">
      <Navbar currentTab={currentTab} setCurrentTab={setCurrentTab} />

      <main>
        {currentTab === 'covers' && <CoverCollection onOpenFlipbook={() => setCurrentTab('flipbook')} />}
        {currentTab === 'flipbook' && <EditorialFlipbook />}
        {currentTab === 'art-direction' && <EricaRoseStudio />}
        {currentTab === 'womens-journal' && <WomensJournal />}
        {currentTab === 'model-profile' && <ModelProfile />}
        {currentTab === 'about-magazine' && <AboutMagazine />}
        {currentTab === 'social' && <SocialCampaign />}
        {currentTab === 'ai-studio' && <AiEditorialGenerator />}
        {currentTab === 'services' && <StudioServices />}
      </main>

      <Footer />
    </div>
  );
}
