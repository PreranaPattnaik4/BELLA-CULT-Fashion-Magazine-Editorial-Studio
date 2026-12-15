import React, { useState } from 'react';
import { Compass, CheckCircle, Mail, Send, Award, Sparkles } from 'lucide-react';

export const StudioServices: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [projectType, setProjectType] = useState('Fashion Editorial Campaign');
  const [message, setMessage] = useState('');

  const servicesList = [
    { title: 'Magazine Cover Design', desc: 'Bespoke mastheads, typography systems, and high-impact cover photography.' },
    { title: 'Editorial & Layout Design', desc: 'Sophisticated print and digital magazine spreads, grid systems, and typography.' },
    { title: 'Fashion Art Direction', desc: 'Comprehensive creative direction for lookbooks, collections, and brand narratives.' },
    { title: 'AI-Assisted Visual Production', desc: 'Cutting-edge AI fashion photography and digital muse integration starring Erica Rose.' },
    { title: 'Digital Magazine Publishing', desc: 'Interactive digital flipbooks, responsive desktop and mobile reading experiences.' },
    { title: 'Social Media Campaigns', desc: 'Instagram magazine covers, editorial carousels, and promotional video teasers.' }
  ];

  const targetClients = [
    'Fashion Magazines & Publishers',
    'Independent Print Studios',
    'Luxury Fashion Designers & Lookbooks',
    'Beauty Brands & Skincare Lines',
    'Lifestyle & Culture Media Agencies'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail) return;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#121212] text-[#EFECE6] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1A1A1A] border border-[#2A2A2A] text-[#C5A880] text-xs uppercase tracking-[0.25em] mb-4 shadow-sm">
          <Compass className="w-3.5 h-3.5" />
          <span>Professional Services & Portfolio Showcase</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-serif font-light tracking-wide mb-3 text-[#EFECE6]">
          BELLA CULT EDITORIAL STUDIO
        </h2>
        <p className="text-lg font-serif italic text-[#C5A880] mb-3">
          "One Model. One Identity. Endless Editorials. ❤️"
        </p>
        <p className="text-[#A09D96] max-w-2xl mx-auto font-sans text-sm md:text-base leading-relaxed">
          Offering multidisciplinary creative services in fashion publishing, art direction, editorial design, and AI-assisted visual production (Creator: Prerana Kailash Pattnaik).
        </p>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
        {servicesList.map((srv, idx) => (
          <div key={idx} className="bg-[#181818] border border-[#2A2A2A] p-8 space-y-4 hover:border-[#C5A880] transition duration-300 shadow-md">
            <span className="text-xs font-mono text-[#C5A880] tracking-widest font-semibold">0{idx + 1} / SERVICE</span>
            <h3 className="text-2xl font-serif text-[#EFECE6]">{srv.title}</h3>
            <p className="text-sm text-[#A09D96] leading-relaxed">{srv.desc}</p>
          </div>
        ))}
      </div>

      {/* Target Clients & Positioning */}
      <div className="max-w-7xl mx-auto bg-[#1A1A1A] border border-[#2A2A2A] p-8 md:p-12 mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center shadow-2xl">
        <div className="space-y-6">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C5A880] font-semibold">Collaborations & Commission</span>
          <h3 className="text-3xl font-serif font-light text-[#EFECE6]">Who We Work With</h3>
          <p className="text-[#A09D96] text-sm leading-relaxed">
            Bella Cult collaborates with visionary fashion houses, independent publishers, and luxury brands seeking uncompromising aesthetic distinction and narrative depth.
          </p>
          <div className="space-y-3">
            {targetClients.map((client, idx) => (
              <div key={idx} className="flex items-center gap-3 text-sm font-serif text-[#D0CCE1]">
                <CheckCircle className="w-4 h-4 text-[#C5A880]" />
                <span>{client}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="bg-[#141414] border border-[#333] p-8 shadow-xl">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <Sparkles className="w-10 h-10 text-[#C5A880] mx-auto" />
              <h4 className="text-2xl font-serif text-[#EFECE6]">Inquiry Received</h4>
              <p className="text-xs text-[#A09D96]">
                Thank you, {clientName}. The Bella Cult studio team will review your project brief and contact you shortly.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-6 py-2.5 bg-[#C5A880] text-[#121212] text-xs uppercase tracking-widest font-semibold shadow-sm hover:bg-[#b0936b] transition"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h4 className="text-xl font-serif mb-2 text-[#EFECE6]">Commission Studio Inquiry</h4>
              <div>
                <label className="block text-xs uppercase tracking-widest text-[#888] mb-1 font-medium">Your Name / Organization</label>
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Maison de Mode"
                  className="w-full bg-[#1A1A1A] border border-[#333] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#C5A880] shadow-xs"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-[#888] mb-1 font-medium">Professional Email</label>
                <input
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="contact@brand.com"
                  className="w-full bg-[#1A1A1A] border border-[#333] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#C5A880] shadow-xs"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-[#888] mb-1 font-medium">Project Classification</label>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-[#333] px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#C5A880] shadow-xs"
                >
                  <option>Fashion Editorial Campaign</option>
                  <option>Magazine Cover Design</option>
                  <option>Lookbook & Catalogue Production</option>
                  <option>Digital Magazine Publishing</option>
                  <option>Brand Identity & Art Direction</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-[#888] mb-1 font-medium">Project Brief / Notes</label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your vision, timeline, and deliverables..."
                  className="w-full bg-[#1A1A1A] border border-[#333] p-3 text-sm text-white focus:outline-none focus:border-[#C5A880] shadow-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#C5A880] text-[#121212] text-xs uppercase tracking-widest font-semibold hover:bg-[#b0936b] transition flex items-center justify-center gap-2 shadow-sm"
              >
                <Send className="w-4 h-4" /> Submit Studio Inquiry
              </button>
            </form>
          )}
        </div>
      </div>

    </div>
  );
};
