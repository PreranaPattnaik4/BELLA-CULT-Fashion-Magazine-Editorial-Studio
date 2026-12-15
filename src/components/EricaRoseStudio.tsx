import React, { useState } from 'react';
import { MOCK_SHOOTS, ERICA_ROSE_BIO } from '../data/mockData';
import { Camera, Sparkles, MapPin, User, Tag, ArrowRight } from 'lucide-react';
import { VirtualMuseBadge } from './VirtualMuseBadge';

export const EricaRoseStudio: React.FC = () => {
  const [activeShoot, setActiveShoot] = useState(MOCK_SHOOTS[0]);
  const [selectedImage, setSelectedImage] = useState(activeShoot.images[0]);

  return (
    <div className="bg-[#121212] text-[#EFECE6] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1A1A1A] border border-[#2A2A2A] text-[#C5A880] text-xs uppercase tracking-[0.25em] mb-4 shadow-sm">
          <Camera className="w-3.5 h-3.5" />
          <span>Collection 03 — Fashion Photography & Art Direction</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-serif font-light tracking-wide mb-3 text-[#EFECE6]">
          ERICA ROSE STUDIO ARCHIVES
        </h2>
        <p className="text-lg font-serif italic text-[#C5A880] mb-3">
          "One Model. One Identity. Endless Editorials. ❤️"
        </p>
        <p className="text-[#A09D96] max-w-2xl mx-auto font-sans text-sm md:text-base leading-relaxed">
          Exploring world-class fashion photography, lighting concepts, and styling direction starring virtual muse <span className="text-[#C5A880] font-semibold">Erica Rose</span> (Creator: Prerana Kailash Pattnaik).
        </p>
      </div>

      {/* Shoot Selector Tabs */}
      <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-3 mb-12">
        {MOCK_SHOOTS.map((shoot) => (
          <button
            key={shoot.id}
            onClick={() => {
              setActiveShoot(shoot);
              setSelectedImage(shoot.images[0]);
            }}
            className={`px-5 py-3 text-xs uppercase tracking-[0.2em] transition border shadow-xs ${
              activeShoot.id === shoot.id
                ? 'bg-[#C5A880] text-[#121212] font-semibold border-[#C5A880]'
                : 'bg-[#1A1A1A] text-[#A09D96] border-[#2A2A2A] hover:border-[#555] hover:text-[#EFECE6]'
            }`}
          >
            {shoot.title}
          </button>
        ))}
      </div>

      {/* Active Shoot Showcase */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Main Image View */}
        <div className="lg:col-span-7 space-y-4">
          <VirtualMuseBadge position="top" />
          <div className="aspect-[4/5] bg-[#1A1A1A] border border-[#333] shadow-xl overflow-hidden relative group">
            <img 
              src={selectedImage} 
              alt={activeShoot.title}
              className="w-full h-full object-cover group-hover:scale-102 transition duration-700"
            />
            <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md px-3.5 py-1.5 border border-white/25 text-xs text-[#C5A880] tracking-widest font-semibold shadow-sm">
              {activeShoot.location}
            </div>
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-3 gap-4">
            {activeShoot.images.map((img, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedImage(img)}
                className={`cursor-pointer aspect-[4/3] border overflow-hidden transition shadow-xs ${
                  selectedImage === img ? 'border-[#C5A880] ring-2 ring-[#C5A880]' : 'border-[#333] opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Shoot Details & Art Direction Notes */}
        <div className="lg:col-span-5 space-y-6">
          <div className="border-l-2 border-[#C5A880] pl-4">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C5A880] flex items-center gap-1.5 font-semibold">
              <MapPin className="w-3.5 h-3.5" /> {activeShoot.location}
            </span>
            <h3 className="text-3xl font-serif font-light mt-1 text-[#EFECE6]">{activeShoot.title}</h3>
          </div>

          <div className="bg-[#181818] border border-[#2A2A2A] p-6 space-y-4 font-sans text-sm shadow-xl">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#888] block mb-1 font-medium">Concept & Art Direction</span>
              <p className="text-[#EFECE6] font-serif italic text-base">"{activeShoot.concept}"</p>
            </div>

            <div>
              <span className="text-xs uppercase tracking-widest text-[#888] block mb-1 font-medium">Description</span>
              <p className="text-[#A09D96] leading-relaxed">{activeShoot.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#2A2A2A]">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#888] block mb-1 font-medium">Creator</span>
                <span className="text-[#EFECE6] font-semibold">Prerana K. Pattnaik</span>
              </div>
              <div>
                <span className="text-xs uppercase tracking-widest text-[#888] block mb-1 font-medium">Virtual Muse</span>
                <span className="text-[#C5A880] font-semibold">{ERICA_ROSE_BIO.name}</span>
              </div>
            </div>

            <div className="pt-2">
              <span className="text-xs uppercase tracking-widest text-[#888] block mb-2 font-medium">Styling Tags</span>
              <div className="flex flex-wrap gap-2">
                {activeShoot.tags.map((tag, idx) => (
                  <span key={idx} className="px-2.5 py-1 bg-[#222] border border-[#333] text-[11px] text-[#C5A880] tracking-wider uppercase font-medium">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-[#151515] border border-[#2A2A2A] p-6 text-center space-y-3 shadow-xs">
            <Sparkles className="w-6 h-6 text-[#C5A880] mx-auto" />
            <h4 className="font-serif text-lg text-[#EFECE6]">One Model. One Identity. Endless Editorials.</h4>
            <p className="text-xs text-[#999] leading-relaxed">
              Created by Prerana Kailash Pattnaik, Erica Rose preserves consistent facial structure while reinventing fashion narratives.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
