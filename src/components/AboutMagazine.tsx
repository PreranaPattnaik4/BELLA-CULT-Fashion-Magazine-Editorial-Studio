import React from 'react';
import { BookOpen, Sparkles, Compass, Award, Layers } from 'lucide-react';

export const AboutMagazine: React.FC = () => {
  return (
    <div className="bg-[#121212] text-[#EFECE6] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1A1A1A] border border-[#2A2A2A] text-[#C5A880] text-xs uppercase tracking-[0.25em] mb-4 shadow-sm">
          <BookOpen className="w-3.5 h-3.5" />
          <span>About BELLA CULT · Virtual Muse & Magazine Studio</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-serif font-light tracking-wide mb-3 text-[#EFECE6]">
          BEAUTY BEYOND TRENDS
        </h2>
        <p className="text-lg font-serif italic text-[#C5A880] mb-4">
          "One Model. One Identity. Endless Editorials. ❤️"
        </p>
        <p className="text-[#A09D96] max-w-2xl mx-auto font-sans text-sm md:text-base leading-relaxed">
          An independent contemporary fashion magazine and editorial studio featuring virtual muse Erica Rose, created and developed by <span className="text-[#EFECE6] font-semibold">Prerana Kailash Pattnaik</span>.
        </p>
      </div>

      {/* Manifesto Section */}
      <div className="max-w-4xl mx-auto bg-[#1A1A1A] border border-[#2A2A2A] p-8 md:p-12 space-y-8 mb-20 shadow-2xl">
        <div className="text-center space-y-3 border-b border-[#2A2A2A] pb-8">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">Editorial Vision & Creator</span>
          <h3 className="text-3xl font-serif text-[#EFECE6]">The BELLA CULT Story</h3>
        </div>

        <div className="space-y-6 font-serif text-[#D0CCE1] leading-relaxed text-base md:text-lg">
          <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-[#C5A880]">
            BELLA CULT is a contemporary fashion magazine and editorial studio celebrating beauty, fashion, art, and culture through uncompromising visual storytelling, starring Virtual Muse Erica Rose.
          </p>
          <p>
            Created and developed by <span className="text-[#C5A880] font-semibold">Prerana Kailash Pattnaik</span>, Virtual Muse Erica Rose represents the future of digital fashion production—offering a consistent identity and limitless possibilities for fashion editorials, styling, and brand campaigns.
          </p>
          <p>
            Inspired by European fashion publishing traditions and luxury art direction, BELLA CULT combines high-end editorial design with AI-assisted visual craftsmanship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#2A2A2A] text-xs">
          <div className="bg-[#141414] p-5 border border-[#252525] shadow-xs">
            <span className="text-[#C5A880] uppercase tracking-widest block mb-1 font-semibold">Creator & Developer</span>
            <p className="text-[#A09D96] font-medium">Prerana Kailash Pattnaik</p>
          </div>
          <div className="bg-[#141414] p-5 border border-[#252525] shadow-xs">
            <span className="text-[#C5A880] uppercase tracking-widest block mb-1 font-semibold">Virtual Muse</span>
            <p className="text-[#A09D96]">Erica Rose — One Model. One Identity. Endless Editorials. ❤️</p>
          </div>
          <div className="bg-[#141414] p-5 border border-[#252525] shadow-xs">
            <span className="text-[#C5A880] uppercase tracking-widest block mb-1 font-semibold">Featured Publication</span>
            <p className="text-[#A09D96]">BELLA CULT Fashion Magazine & Editorial Studio</p>
          </div>
        </div>
      </div>

    </div>
  );
};
