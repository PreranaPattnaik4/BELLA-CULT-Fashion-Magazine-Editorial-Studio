import React from 'react';
import { Sparkles, Instagram, Twitter, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A0A0A] text-[#A09D96] border-t border-[#222] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        
        <div className="space-y-4 md:col-span-2">
          <h2 className="text-2xl font-serif tracking-[0.25em] text-[#EFECE6]">BELLA CULT</h2>
          <p className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">Fashion · Beauty · Culture</p>
          <p className="text-sm text-[#888] font-serif italic max-w-sm">
            "One Model. One Identity. Endless Editorials. ❤️" — Starring Virtual Muse Erica Rose. Created and developed by Prerana Kailash Pattnaik.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs uppercase tracking-[0.25em] text-[#EFECE6] font-semibold">Collections</h3>
          <ul className="space-y-2 text-xs">
            <li><a href="#covers" className="hover:text-[#C5A880] transition">Magazine Cover Archives</a></li>
            <li><a href="#flipbook" className="hover:text-[#C5A880] transition">Digital Magazine Flipbook</a></li>
            <li><a href="#art-direction" className="hover:text-[#C5A880] transition">Erica Rose Studio Shoots</a></li>
            <li><a href="#social" className="hover:text-[#C5A880] transition">Social Media Campaigns</a></li>
            <li><a href="#ai-studio" className="hover:text-[#C5A880] transition">AI Editorial Studio</a></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs uppercase tracking-[0.25em] text-[#EFECE6] font-semibold">Connect</h3>
          <p className="text-xs text-[#888]">Milan · Paris · New York</p>
          <div className="flex items-center gap-4 pt-2">
            <a href="#" className="w-8 h-8 rounded-none bg-[#1A1A1A] border border-[#333] flex items-center justify-center text-[#EFECE6] hover:text-[#C5A880] hover:border-[#C5A880] transition shadow-xs">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-none bg-[#1A1A1A] border border-[#333] flex items-center justify-center text-[#EFECE6] hover:text-[#C5A880] hover:border-[#C5A880] transition shadow-xs">
              <Twitter className="w-4 h-4" />
            </a>
            <a href="#" className="w-8 h-8 rounded-none bg-[#1A1A1A] border border-[#333] flex items-center justify-center text-[#EFECE6] hover:text-[#C5A880] hover:border-[#C5A880] transition shadow-xs">
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-[#1A1A1A] text-center text-xs text-[#666] uppercase tracking-widest flex flex-col sm:flex-row justify-between items-center gap-4">
        <span>© 2026 BELLA CULT Editorial Studio. All Rights Reserved.</span>
        <span>Virtual Muse Erica Rose · Creator: Prerana Kailash Pattnaik</span>
      </div>
    </footer>
  );
};
