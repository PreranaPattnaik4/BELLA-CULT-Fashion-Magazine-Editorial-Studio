import React from 'react';
import { ERICA_ROSE_BIO } from '../data/mockData';
import { Sparkles, Award, User, Star, ShieldCheck } from 'lucide-react';

export const ModelProfile: React.FC = () => {
  return (
    <div className="bg-[#121212] text-[#EFECE6] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1A1A1A] border border-[#2A2A2A] text-[#C5A880] text-xs uppercase tracking-[0.25em] mb-4 shadow-[0_10px_25px_rgba(197,168,128,0.1)]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>VIRTUAL MUSE · CREATED BY PRERANA KAILASH PATTNAIK</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-serif font-light tracking-wide mb-3 text-[#EFECE6]">
          ERICA ROSE
        </h2>
        <p className="text-lg font-serif italic text-[#C5A880] mb-4">
          "One Model. One Identity. Endless Editorials. ❤️"
        </p>
        <p className="text-[#A09D96] max-w-2xl mx-auto font-sans text-sm md:text-base leading-relaxed">
          An AI-generated virtual fashion model created and developed by <span className="text-[#EFECE6] font-semibold">Prerana Kailash Pattnaik</span>, with a consistent identity and limitless possibilities for fashion editorials, styling, and brand campaigns. Featured exclusively in BELLA CULT.
        </p>
      </div>

      {/* Main Profile Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
        
        {/* Model Portrait */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-md aspect-[3/4] bg-[#1A1A1A] border-2 border-[#C5A880] shadow-[0_25px_60px_rgba(197,168,128,0.2)] overflow-hidden group">
            <img 
              src="https://www.dropbox.com/scl/fi/0kxf1u9i9a084rp4j7pd6/a8946311-12f9-44da-80ad-479d7fe28c76.png?rlkey=9iwm2apwkpiv27llzytq5w1sa&st=vtoey9tf&dl=1" 
              alt="Erica Rose"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-6 flex flex-col justify-end">
              <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880]">Virtual Muse & Icon</span>
              <h3 className="text-2xl font-serif text-white">Erica Rose</h3>
              <p className="text-xs text-gray-300 font-sans mt-1">Creator: Prerana Kailash Pattnaik</p>
            </div>
          </div>
        </div>

        {/* Biography & Details */}
        <div className="lg:col-span-7 space-y-6">
          <div className="border-l-2 border-[#C5A880] pl-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#C5A880] font-semibold">Concept & Vision</span>
            <h3 className="text-3xl md:text-4xl font-serif font-light mt-1 text-[#EFECE6]">Beyond Trends, Into Permanence</h3>
          </div>

          <div className="space-y-4 font-serif text-[#D0CCE1] leading-relaxed text-sm md:text-base">
            <p className="first-letter:text-4xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-[#C5A880]">
              Erica Rose is the permanent signature virtual model and artistic heartbeat of BELLA CULT. Developed by Prerana Kailash Pattnaik, she features striking green eyes, chestnut-brown waves, and consummate versatility—bridging classic European haute couture aesthetics with avant-garde contemporary minimalism.
            </p>
            <p>
              Whether photographed in the misty courtyards of Milan, the golden palazzos of Venice, or minimalist Parisian photography studios, Erica brings an unforced emotional depth and architectural poise to every editorial story.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4 border-t border-[#2A2A2A] text-xs">
            <div className="bg-[#1A1A1A] p-4 border border-[#2A2A2A] shadow-[0_10px_20px_rgba(197,168,128,0.08)]">
              <span className="text-[#888] uppercase tracking-wider block mb-1">Creator</span>
              <span className="text-[#EFECE6] font-semibold">Prerana K. Pattnaik</span>
            </div>
            <div className="bg-[#1A1A1A] p-4 border border-[#2A2A2A] shadow-[0_10px_20px_rgba(197,168,128,0.08)]">
              <span className="text-[#888] uppercase tracking-wider block mb-1">Eyes / Hair</span>
              <span className="text-[#EFECE6] font-semibold">Green / Chestnut</span>
            </div>
            <div className="bg-[#1A1A1A] p-4 border border-[#2A2A2A] shadow-[0_10px_20px_rgba(197,168,128,0.08)]">
              <span className="text-[#888] uppercase tracking-wider block mb-1">Representation</span>
              <span className="text-[#EFECE6] font-semibold">Bella Cult Exclusive</span>
            </div>
            <div className="bg-[#1A1A1A] p-4 border border-[#2A2A2A] shadow-[0_10px_20px_rgba(197,168,128,0.08)]">
              <span className="text-[#888] uppercase tracking-wider block mb-1">Base</span>
              <span className="text-[#EFECE6] font-semibold">Milan · Paris</span>
            </div>
            <div className="bg-[#1A1A1A] p-4 border border-[#2A2A2A] shadow-[0_10px_20px_rgba(197,168,128,0.08)]">
              <span className="text-[#888] uppercase tracking-wider block mb-1">Specialty</span>
              <span className="text-[#EFECE6] font-semibold">AI Editorial & Lookbooks</span>
            </div>
            <div className="bg-[#1A1A1A] p-4 border border-[#2A2A2A] shadow-[0_10px_20px_rgba(197,168,128,0.08)]">
              <span className="text-[#888] uppercase tracking-wider block mb-1">Status</span>
              <span className="text-[#C5A880] font-semibold">Permanent Muse</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
