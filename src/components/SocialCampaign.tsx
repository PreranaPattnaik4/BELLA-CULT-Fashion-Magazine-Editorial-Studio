import React from 'react';
import { MOCK_SOCIAL } from '../data/mockData';
import { Share2, Heart, MessageCircle, Instagram, Play, Sparkles } from 'lucide-react';
import { VirtualMuseBadge } from './VirtualMuseBadge';

export const SocialCampaign: React.FC = () => {
  return (
    <div className="bg-[#121212] text-[#EFECE6] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1A1A1A] border border-[#2A2A2A] text-[#C5A880] text-xs uppercase tracking-[0.25em] mb-4 shadow-sm">
          <Share2 className="w-3.5 h-3.5" />
          <span>Collection 04 — Digital & Social Media Campaign</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-serif font-light tracking-wide mb-3 text-[#EFECE6]">
          BELLA CULT SOCIAL ARCHIVES
        </h2>
        <p className="text-lg font-serif italic text-[#C5A880] mb-3">
          "One Model. One Identity. Endless Editorials. ❤️"
        </p>
        <p className="text-[#A09D96] max-w-2xl mx-auto font-sans text-sm md:text-base leading-relaxed">
          Extending the luxury European magazine aesthetic across digital platforms, Instagram carousels, and cinematic promotional reels starring virtual muse <span className="text-[#C5A880] font-semibold">Erica Rose</span> (Creator: Prerana Kailash Pattnaik).
        </p>
      </div>

      {/* Social Handle Bar */}
      <div className="max-w-4xl mx-auto mb-12 bg-[#1A1A1A] border border-[#2A2A2A] p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <Instagram className="w-5 h-5 text-[#C5A880]" />
          <span className="font-serif tracking-widest text-sm text-[#EFECE6]">@bellacult.mag</span>
        </div>
        <div className="text-xs uppercase tracking-[0.2em] text-[#C5A880] font-semibold">
          1.2M Followers · Verified Editorial Studio
        </div>
      </div>

      {/* Social Grid */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {MOCK_SOCIAL.map((post) => (
          <div key={post.id} className="bg-[#181818] border border-[#2A2A2A] overflow-hidden flex flex-col justify-between shadow-md">
            <div>
              <VirtualMuseBadge position="top" />
              <div className="relative aspect-[4/5] overflow-hidden group">
                <img src={post.image} alt="Social post" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                {post.type === 'video' && (
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[#C5A880] text-[#121212] flex items-center justify-center pl-0.5 shadow-md">
                      <Play className="w-6 h-6 fill-current" />
                    </div>
                  </div>
                )}
                <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md px-2.5 py-1 text-[10px] uppercase tracking-widest text-[#D4AF37] border border-white/10">
                  {post.platform}
                </div>
              </div>
            </div>

            <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
              <p className="text-xs font-sans text-[#D0CCE1] leading-relaxed line-clamp-3">
                {post.caption}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-[#2A2A2A] text-xs text-[#888]">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1 text-[#C5A880] font-semibold">
                    <Heart className="w-3.5 h-3.5 fill-current" /> {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-3.5 h-3.5" /> {post.comments}
                  </span>
                </div>
                <span className="uppercase tracking-widest text-[10px] font-medium">Bella Cult</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Launch Campaign Banner */}
      <div className="max-w-5xl mx-auto mt-16 bg-[#1A1A1A] border border-[#2A2A2A] p-8 md:p-12 text-center space-y-6 shadow-xl">
        <Sparkles className="w-8 h-8 text-[#C5A880] mx-auto" />
        <h3 className="text-2xl md:text-3xl font-serif text-[#EFECE6]">Issue No. 09 Global Launch Campaign</h3>
        <p className="text-[#A09D96] max-w-xl mx-auto text-sm leading-relaxed">
          Our multi-channel campaign spans digital billboards in Milan and Paris, limited edition print boxes, and interactive digital flipbook experiences.
        </p>
        <div className="pt-2">
          <span className="inline-block px-6 py-2.5 bg-[#C5A880] text-[#121212] text-xs uppercase tracking-widest font-semibold shadow-sm hover:bg-[#b0936b] transition cursor-pointer">
            Explore Media Kit
          </span>
        </div>
      </div>

    </div>
  );
};
