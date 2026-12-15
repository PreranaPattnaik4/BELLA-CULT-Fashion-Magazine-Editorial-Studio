import React, { useState } from 'react';
import { MOCK_COVERS, ERICA_ROSE_BIO } from '../data/mockData';
import { MagazineCover } from '../types';
import { Sparkles, Eye, Award, Calendar, Camera } from 'lucide-react';
import { VirtualMuseBadge } from './VirtualMuseBadge';

interface CoverCollectionProps {
  onOpenFlipbook: () => void;
}

export const CoverCollection: React.FC<CoverCollectionProps> = ({ onOpenFlipbook }) => {
  const [selectedCover, setSelectedCover] = useState<MagazineCover>(MOCK_COVERS[0]);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="bg-[#121212] text-[#EFECE6] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      {/* Hero Intro */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1A1A1A] border border-[#2A2A2A] text-[#C5A880] text-xs uppercase tracking-[0.25em] mb-4 shadow-[0_10px_25px_rgba(197,168,128,0.1)]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Collection 01 — Magazine Cover Archives</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-serif font-light tracking-wide mb-3 text-[#EFECE6]">
          BELLA CULT COVERS
        </h2>
        <p className="text-lg font-serif italic text-[#C5A880] mb-3">
          "One Model. One Identity. Endless Editorials. ❤️"
        </p>
        <p className="text-[#A09D96] max-w-2xl mx-auto font-sans text-sm md:text-base leading-relaxed">
          Celebrating European elegance, avant-garde storytelling, and the timeless presence of virtual muse <span className="text-[#C5A880] font-semibold">Erica Rose</span> (Creator: Prerana Kailash Pattnaik).
        </p>
      </div>

      {/* Signature Model Banner */}
      <div className="max-w-7xl mx-auto mb-16 bg-[#1A1A1A] border border-[#2A2A2A] p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_20px_50px_rgba(197,168,128,0.12)]">
        <div className="flex items-center gap-6">
          <img 
            src="https://www.dropbox.com/scl/fi/ifrky40bqbk0hokpbtrvx/84bd2011-5a2b-4b2a-a0c8-70fe7317f954.png?rlkey=upzdeonu4xqbyh7sf9ycegtjh&st=683u321o&dl=1" 
            alt="Erica Rose"
            className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-full border-2 border-[#C5A880] shadow-[0_0_20px_rgba(197,168,128,0.3)]"
          />
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-[#C5A880] mb-1 font-medium">Virtual Muse · Creator: Prerana K. Pattnaik</div>
            <h3 className="text-2xl font-serif text-[#EFECE6]">{ERICA_ROSE_BIO.name}</h3>
            <p className="text-sm text-[#A09D96] mt-1">"One Model. One Identity. Endless Editorials. ❤️"</p>
          </div>
        </div>
        <div className="text-right flex flex-col items-end">
          <span className="text-xs text-[#777] uppercase tracking-widest">Agency</span>
          <span className="text-sm text-[#EFECE6] font-medium">{ERICA_ROSE_BIO.agency}</span>
          <button 
            onClick={onOpenFlipbook}
            className="mt-3 px-5 py-2.5 bg-[#C5A880] text-[#121212] font-sans text-xs uppercase tracking-widest font-semibold hover:bg-[#b0936b] transition shadow-[0_0_20px_rgba(197,168,128,0.3)]"
          >
            Read Digital Edition →
          </button>
        </div>
      </div>

      {/* Main Cover Showcase */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
        
        {/* Cover Preview Card */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="w-full max-w-md">
            <VirtualMuseBadge position="top" />
          </div>
          <div 
            onClick={() => setModalOpen(true)}
            className="relative group cursor-pointer w-full max-w-md aspect-[3/4] bg-[#1A1A1A] shadow-[0_25px_60px_rgba(197,168,128,0.18)] border border-[#333] overflow-hidden"
          >
            <img 
              src={selectedCover.image} 
              alt={selectedCover.title}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
            />
            {/* Magazine Masthead overlay on cover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 p-6 flex flex-col justify-between">
              <div className="flex justify-between items-start text-white">
                <span className="font-serif tracking-[0.3em] text-lg uppercase font-bold">BELLA CULT</span>
                <span className="text-xs uppercase tracking-widest bg-black/60 px-2.5 py-1 border border-white/20 text-[#C5A880]">
                  {selectedCover.issueNumber}
                </span>
              </div>

              <div className="text-center space-y-2">
                <span className="text-xs uppercase tracking-[0.2em] text-[#C5A880] font-medium">{selectedCover.subtitle}</span>
                <h3 className="text-3xl md:text-4xl font-serif text-white tracking-wider">{selectedCover.title}</h3>
                <p className="text-xs text-gray-300 italic font-serif">"{selectedCover.headlineQuote}"</p>
              </div>

              <div className="flex justify-between items-end text-[11px] text-gray-300 uppercase tracking-widest border-t border-white/20 pt-3">
                <span>Ph: {selectedCover.photographer}</span>
                <span className="flex items-center gap-1 text-[#C5A880]">
                  <Eye className="w-3.5 h-3.5" /> Click to Inspect
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Cover Details & Selector */}
        <div className="lg:col-span-6 space-y-6">
          <div className="border-l-2 border-[#C5A880] pl-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C5A880] font-semibold">{selectedCover.season}</span>
            <h3 className="text-3xl md:text-4xl font-serif font-light mt-1 text-[#EFECE6]">{selectedCover.title}</h3>
            <p className="text-sm text-[#A09D96] mt-2 italic font-serif">"{selectedCover.headlineQuote}"</p>
          </div>

          <div className="bg-[#1A1A1A] border border-[#2A2A2A] p-6 space-y-4 shadow-[0_20px_45px_rgba(197,168,128,0.12)]">
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-[#888] uppercase tracking-wider block mb-1">Issue Theme</span>
                <span className="text-[#EFECE6] font-semibold">{selectedCover.theme}</span>
              </div>
              <div>
                <span className="text-[#888] uppercase tracking-wider block mb-1">Year</span>
                <span className="text-[#EFECE6] font-semibold">{selectedCover.year}</span>
              </div>
              <div>
                <span className="text-[#888] uppercase tracking-wider block mb-1">Photographer</span>
                <span className="text-[#EFECE6] font-semibold">{selectedCover.photographer}</span>
              </div>
              <div>
                <span className="text-[#888] uppercase tracking-wider block mb-1">Styling</span>
                <span className="text-[#EFECE6] font-semibold">{selectedCover.styling}</span>
              </div>
            </div>

            <div>
              <span className="text-[#888] uppercase tracking-wider block mb-2 text-xs">Palette Inspiration</span>
              <div className="flex gap-2">
                {selectedCover.colorPalette.map((col, idx) => (
                  <div key={idx} className="flex items-center gap-1.5">
                    <div className="w-6 h-6 rounded-none border border-white/20 shadow-xs" style={{ backgroundColor: col }} />
                    <span className="text-[10px] text-gray-400 font-mono">{col}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Thumbnails Row */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#A09D96] mb-3 font-medium">Select Issue Archive</h4>
            <div className="grid grid-cols-5 gap-3">
              {MOCK_COVERS.map((cov) => (
                <div
                  key={cov.id}
                  onClick={() => setSelectedCover(cov)}
                  className={`cursor-pointer aspect-[3/4] border transition overflow-hidden relative shadow-[0_10px_20px_rgba(197,168,128,0.08)] ${
                    selectedCover.id === cov.id ? 'border-[#C5A880] ring-2 ring-[#C5A880]' : 'border-[#333] opacity-75 hover:opacity-100'
                  }`}
                >
                  <img src={cov.image} alt={cov.title} className="w-full h-full object-cover" />
                  <div className="absolute bottom-0 inset-x-0 bg-black/80 text-[9px] text-center text-white py-1 font-serif">
                    {cov.issueNumber}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal for Cover Zoom */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-3xl w-full max-h-[90vh] flex flex-col items-center">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute -top-10 right-0 text-white bg-black/80 hover:bg-black px-4 py-1.5 text-xs uppercase tracking-widest border border-white/20 shadow-md"
            >
              Close [Esc]
            </button>
            <div className="w-full max-w-xl mb-2">
              <VirtualMuseBadge position="top" />
            </div>
            <img src={selectedCover.image} alt={selectedCover.title} className="max-h-[80vh] object-contain shadow-[0_0_50px_rgba(197,168,128,0.3)] border border-white/20" />
            <div className="text-center mt-4">
              <h3 className="text-xl font-serif text-white">{selectedCover.issueNumber}: {selectedCover.title}</h3>
              <p className="text-xs text-[#C5A880] tracking-widest mt-1">Virtual Muse: Erica Rose · Creator: Prerana K. Pattnaik</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
