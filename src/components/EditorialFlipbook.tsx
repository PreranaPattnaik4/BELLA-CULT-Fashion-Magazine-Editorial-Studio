import React, { useState } from 'react';
import { MOCK_COVERS, MOCK_ARTICLES, ERICA_ROSE_BIO } from '../data/mockData';
import { ChevronLeft, ChevronRight, BookOpen, Sparkles } from 'lucide-react';

export const EditorialFlipbook: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = 6;

  const handleNext = () => {
    if (currentPage < totalPages - 1) setCurrentPage(currentPage + 1);
  };

  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };

  return (
    <div className="bg-[#121212] text-[#EFECE6] min-h-screen py-10 px-4 sm:px-6 lg:px-8 flex flex-col justify-between">
      
      {/* Header */}
      <div className="max-w-5xl mx-auto w-full text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1A1A1A] border border-[#2A2A2A] text-[#C5A880] text-xs uppercase tracking-[0.25em] mb-2 shadow-sm">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Digital Magazine Experience · Interactive Flipbook</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-serif font-light tracking-wide text-[#EFECE6]">
          BELLA CULT · ISSUE 09 DIGITAL EDITION
        </h2>
        <p className="text-[#A09D96] text-xs uppercase tracking-[0.2em] mt-2 font-medium">
          Starring Erica Rose · Page {currentPage + 1} of {totalPages}
        </p>
      </div>

      {/* Flipbook Viewer Box */}
      <div className="max-w-5xl mx-auto w-full bg-[#161616] border border-[#2A2A2A] shadow-2xl p-6 sm:p-12 relative min-h-[600px] flex flex-col justify-between">
        
        {/* Page Content */}
        <div className="flex-1 flex flex-col justify-center">
          {currentPage === 0 && (
            /* PAGE 1: COVER */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="aspect-[3/4] relative border border-[#333] overflow-hidden shadow-md">
                <img 
                  src={MOCK_COVERS[0].image} 
                  alt="Cover" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 p-6 flex flex-col justify-between text-white">
                  <span className="font-serif tracking-[0.3em] uppercase">BELLA CULT</span>
                  <div>
                    <span className="text-xs text-[#C5A880] tracking-widest uppercase font-medium">{MOCK_COVERS[0].issueNumber}</span>
                    <h3 className="text-3xl font-serif mt-1">{MOCK_COVERS[0].title}</h3>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <span className="text-xs uppercase tracking-[0.25em] text-[#C5A880] font-semibold">Cover Story</span>
                <h3 className="text-3xl font-serif font-light leading-snug text-[#EFECE6]">The Silhouette of Time</h3>
                <p className="text-[#A09D96] text-sm leading-relaxed font-sans">
                  Welcome to Issue 09 of BELLA CULT. In this edition, we explore the convergence of Milanese architectural rigor and timeless personal expression, featuring our permanent signature muse Erica Rose (Creator: Prerana Kailash Pattnaik).
                </p>
                <div className="pt-4 border-t border-[#2A2A2A] text-xs text-[#888] space-y-1">
                  <div>Editor-in-Chief: Alessandro Vane</div>
                  <div>Creative Director: Giulia Vantini</div>
                  <div>Virtual Muse Creator: Prerana Kailash Pattnaik</div>
                </div>
              </div>
            </div>
          )}

          {currentPage === 1 && (
            /* PAGE 2: CONTENTS */
            <div className="max-w-2xl mx-auto w-full space-y-8">
              <div className="text-center border-b border-[#2A2A2A] pb-6">
                <h3 className="text-3xl font-serif tracking-widest uppercase text-[#EFECE6]">Contents</h3>
                <span className="text-xs text-[#C5A880] tracking-[0.3em] uppercase block mt-1 font-semibold">Issue No. 09 · Autumn / Winter</span>
              </div>
              
              <div className="space-y-6 font-serif">
                <div className="flex justify-between items-baseline border-b border-[#222] pb-3">
                  <div>
                    <span className="text-xs text-[#C5A880] uppercase tracking-widest block mb-1">01 / The Fashion Edit</span>
                    <h4 className="text-lg text-[#EFECE6]">Beauty Beyond Trends: The Philosophy of Timeless Style</h4>
                  </div>
                  <span className="text-sm text-[#888] font-mono">Page 04</span>
                </div>

                <div className="flex justify-between items-baseline border-b border-[#222] pb-3">
                  <div>
                    <span className="text-xs text-[#C5A880] uppercase tracking-widest block mb-1">02 / Feature Story</span>
                    <h4 className="text-lg text-[#EFECE6]">The Milan Nocturne: Shadows, Silk, and Structured Wool</h4>
                  </div>
                  <span className="text-sm text-[#888] font-mono">Page 12</span>
                </div>

                <div className="flex justify-between items-baseline border-b border-[#222] pb-3">
                  <div>
                    <span className="text-xs text-[#C5A880] uppercase tracking-widest block mb-1">03 / Beauty Notes</span>
                    <h4 className="text-lg text-[#EFECE6]">The Art of Minimalist Polish with Erica Rose</h4>
                  </div>
                  <span className="text-sm text-[#888] font-mono">Page 20</span>
                </div>

                <div className="flex justify-between items-baseline border-b border-[#222] pb-3">
                  <div>
                    <span className="text-xs text-[#C5A880] uppercase tracking-widest block mb-1">04 / Art Direction</span>
                    <h4 className="text-lg text-[#EFECE6]">Sculptural Form & Architectural Tailoring</h4>
                  </div>
                  <span className="text-sm text-[#888] font-mono">Page 28</span>
                </div>
              </div>
            </div>
          )}

          {currentPage === 2 && (
            /* PAGE 3: ARTICLE 1 */
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="text-center">
                <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">{MOCK_ARTICLES[0].category}</span>
                <h3 className="text-3xl md:text-4xl font-serif mt-2 text-[#EFECE6]">{MOCK_ARTICLES[0].title}</h3>
                <p className="text-xs text-[#888] mt-2">By {MOCK_ARTICLES[0].author} · {MOCK_ARTICLES[0].readTime}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6 items-center">
                <img src={MOCK_ARTICLES[0].images[0]} alt="Article spread 1" className="w-full h-64 object-cover border border-[#333] shadow-sm" />
                <img src={MOCK_ARTICLES[0].images[1]} alt="Article spread 2" className="w-full h-64 object-cover border border-[#333] shadow-sm" />
              </div>

              <div className="space-y-4 text-sm md:text-base font-serif text-[#D0CCE1] leading-relaxed">
                <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-[#C5A880]">
                  {MOCK_ARTICLES[0].content[0]}
                </p>
                <p>{MOCK_ARTICLES[0].content[1]}</p>
                <p>{MOCK_ARTICLES[0].content[2]}</p>
              </div>
            </div>
          )}

          {currentPage === 3 && (
            /* PAGE 4: PHOTO SPREAD */
            <div className="space-y-6 text-center">
              <div>
                <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">Visual Spread · Milan Monoliths</span>
                <h3 className="text-3xl font-serif mt-1 text-[#EFECE6]">Erica Rose in Brutalist Reverie</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=85" alt="Spread 1" className="w-full h-80 object-cover border border-[#333] shadow-sm" />
                <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=85" alt="Spread 2" className="w-full h-80 object-cover border border-[#333] shadow-sm" />
                <img src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=85" alt="Spread 3" className="w-full h-80 object-cover border border-[#333] shadow-sm" />
              </div>
              <p className="text-xs text-[#888] italic font-serif">"The poise of architecture translated into the fluidity of high fashion."</p>
            </div>
          )}

          {currentPage === 4 && (
            /* PAGE 5: ARTICLE 2 */
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="text-center">
                <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">{MOCK_ARTICLES[1].category}</span>
                <h3 className="text-3xl md:text-4xl font-serif mt-2 text-[#EFECE6]">{MOCK_ARTICLES[1].title}</h3>
                <p className="text-xs text-[#888] mt-2">By {MOCK_ARTICLES[1].author} · {MOCK_ARTICLES[1].readTime}</p>
              </div>

              <div className="my-6">
                <img src={MOCK_ARTICLES[1].images[0]} alt="Milan nocturne" className="w-full h-72 object-cover border border-[#333] shadow-sm" />
              </div>

              <div className="space-y-4 text-sm md:text-base font-serif text-[#D0CCE1] leading-relaxed">
                <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-[#C5A880]">
                  {MOCK_ARTICLES[1].content[0]}
                </p>
                <p>{MOCK_ARTICLES[1].content[1]}</p>
                <p>{MOCK_ARTICLES[1].content[2]}</p>
              </div>
            </div>
          )}

          {currentPage === 5 && (
            /* PAGE 6: BACK COVER */
            <div className="text-center max-w-xl mx-auto space-y-6 py-12">
              <h3 className="text-4xl font-serif tracking-[0.2em] text-[#EFECE6]">BELLA CULT</h3>
              <p className="text-xs tracking-[0.3em] uppercase text-[#C5A880] font-semibold">Fashion · Beauty · Culture</p>
              <p className="text-sm font-serif italic text-[#A09D96]">
                "One Model. One Identity. Endless Editorials. ❤️"
              </p>
              <div className="pt-8 border-t border-[#2A2A2A] text-xs text-[#888] space-y-2 uppercase tracking-widest">
                <p>Published by Bella Cult Editorial Studio, Milan</p>
                <p>Virtual Muse Creator: Prerana Kailash Pattnaik</p>
                <button 
                  onClick={() => setCurrentPage(0)}
                  className="mt-6 px-6 py-2.5 bg-[#C5A880] text-[#121212] font-sans font-semibold hover:bg-[#b0936b] transition shadow-sm"
                >
                  Return to Cover
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Flipbook Navigation Footer */}
        <div className="flex items-center justify-between pt-8 border-t border-[#2A2A2A] mt-8">
          <button
            onClick={handlePrev}
            disabled={currentPage === 0}
            className={`flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-widest border transition ${
              currentPage === 0 ? 'opacity-30 border-[#2A2A2A] cursor-not-allowed' : 'border-[#444] text-[#EFECE6] hover:bg-[#222]'
            }`}
          >
            <ChevronLeft className="w-4 h-4" /> Previous Page
          </button>

          <div className="flex gap-1.5">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentPage(idx)}
                className={`w-2.5 h-2.5 rounded-none transition ${
                  currentPage === idx ? 'bg-[#C5A880] w-6' : 'bg-[#333] hover:bg-[#555]'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            disabled={currentPage === totalPages - 1}
            className={`flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-widest border transition ${
              currentPage === totalPages - 1 ? 'opacity-30 border-[#2A2A2A] cursor-not-allowed' : 'border-[#444] text-[#EFECE6] hover:bg-[#222]'
            }`}
          >
            Next Page <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
