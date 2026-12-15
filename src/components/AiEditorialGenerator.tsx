import React, { useState } from 'react';
import { Sparkles, Loader2, Camera, BookOpen, Check } from 'lucide-react';

interface EditorialResult {
  title: string;
  subtitle: string;
  concept: string;
  photographerNotes: string;
  styling: string;
  story: string;
}

export const AiEditorialGenerator: React.FC = () => {
  const [theme, setTheme] = useState('Midnight Velvet in Florence');
  const [customPrompt, setCustomPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [editorial, setEditorial] = useState<EditorialResult | null>({
    title: 'SILENZIOSA ELEGANZA',
    subtitle: 'Florence Renaissance & Modern Wool',
    concept: 'A dramatic study in shadow and gold, capturing Erica Rose against sixteenth-century palazzos with avant-garde tailoring.',
    photographerNotes: 'Shot on Hasselblad H6D-100c, 80mm lens, natural dusk illumination balanced with a single warm rim light.',
    styling: 'Structured midnight wool coats, raw silk blouses, minimal makeup emphasizing green eyes and chestnut waves.',
    story: 'In the quiet cloisters of Florence, time dissolves. Erica Rose stands as an icon of unhurried elegance, where classical antiquity meets the precise sharpness of modern European fashion. Every fold of fabric tells a story of craftsmanship and poise.'
  });
  const [error, setError] = useState<string | null>(null);

  const presetThemes = [
    'Midnight Velvet in Florence',
    'Minimalist Brutalism in Berlin',
    'Solaris & Silk on the Amalfi Coast',
    'Parisian Noir at Dawn',
    'Baroque Gold in Venice'
  ];

  const handleGenerate = async (selectedTheme: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/generate-editorial', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme: selectedTheme, prompt: customPrompt })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate editorial');
      }
      setEditorial(data);
    } catch (err: any) {
      setError(err.message || 'Something went wrong connecting to Gemini AI.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#121212] text-[#EFECE6] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1A1A1A] border border-[#2A2A2A] text-[#C5A880] text-xs uppercase tracking-[0.25em] mb-4 shadow-sm">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Gemini AI-Assisted Fashion Visual Production</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-serif font-light tracking-wide mb-3 text-[#EFECE6]">
          BELLA CULT AI EDITORIAL STUDIO
        </h2>
        <p className="text-lg font-serif italic text-[#C5A880] mb-3">
          "One Model. One Identity. Endless Editorials. ❤️"
        </p>
        <p className="text-[#A09D96] max-w-xl mx-auto font-sans text-sm leading-relaxed">
          Instantly generate professional fashion editorial concepts, art direction briefs, and narrative prose starring virtual muse <span className="text-[#C5A880] font-semibold">Erica Rose</span> (Creator: Prerana Kailash Pattnaik).
        </p>
      </div>

      <div className="max-w-4xl mx-auto bg-[#181818] border border-[#2A2A2A] p-6 sm:p-8 space-y-6 mb-12 shadow-xl">
        <div>
          <label className="block text-xs uppercase tracking-widest text-[#A09D96] mb-2 font-medium">Select Editorial Theme</label>
          <div className="flex flex-wrap gap-2">
            {presetThemes.map((t, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setTheme(t);
                  handleGenerate(t);
                }}
                className={`px-3.5 py-2 text-xs uppercase tracking-wider border transition shadow-xs ${
                  theme === t ? 'bg-[#C5A880] text-[#121212] font-semibold border-[#C5A880]' : 'bg-[#121212] text-[#A09D96] border-[#333] hover:border-[#555]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-widest text-[#A09D96] mb-2 font-medium">Custom Art Direction Prompt (Optional)</label>
          <div className="flex gap-3">
            <input 
              type="text" 
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="e.g., Focus on futuristic chrome accessories and emerald silk in a foggy alpine chalet..."
              className="flex-1 bg-[#121212] border border-[#333] px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C5A880] shadow-xs"
            />
            <button
              onClick={() => handleGenerate(theme)}
              disabled={loading}
              className="px-6 py-3 bg-[#C5A880] text-[#121212] text-xs uppercase tracking-widest font-semibold hover:bg-[#b0936b] transition flex items-center gap-2 disabled:opacity-50 shadow-sm"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Generate
            </button>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-950/40 border border-red-900 text-red-200 text-xs">
            {error} (Note: Ensure GEMINI_API_KEY is configured in your AI Studio secrets.)
          </div>
        )}
      </div>

      {/* Generated Editorial Output */}
      {editorial && (
        <div className="max-w-4xl mx-auto bg-[#1A1A1A] border border-[#333] p-8 md:p-12 space-y-8 shadow-2xl relative">
          <div className="absolute top-6 right-6 flex items-center gap-2 text-xs uppercase tracking-widest text-[#C5A880] border border-[#C5A880]/30 px-3 py-1 bg-black/60 shadow-xs">
            <Check className="w-3.5 h-3.5" /> Generated by Gemini AI
          </div>

          <div className="text-center space-y-3 border-b border-[#2A2A2A] pb-8">
            <span className="text-xs uppercase tracking-[0.3em] text-[#C5A880] font-semibold">{editorial.subtitle}</span>
            <h3 className="text-3xl md:text-5xl font-serif font-light text-white">{editorial.title}</h3>
            <p className="text-xs text-[#888] uppercase tracking-widest font-medium">Virtual Muse: Erica Rose · Creator: Prerana K. Pattnaik</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="bg-[#141414] border border-[#252525] p-5 space-y-2 shadow-xs">
              <span className="text-[10px] uppercase tracking-widest text-[#C5A880] block font-semibold">Art Direction & Concept</span>
              <p className="text-[#D0CCE1] font-serif">{editorial.concept}</p>
            </div>
            <div className="bg-[#141414] border border-[#252525] p-5 space-y-2 shadow-xs">
              <span className="text-[10px] uppercase tracking-widest text-[#C5A880] block font-semibold">Styling & Wardrobe</span>
              <p className="text-[#D0CCE1] font-serif">{editorial.styling}</p>
            </div>
          </div>

          <div className="space-y-4 font-serif text-base md:text-lg text-[#EFECE6] leading-relaxed pt-4 border-t border-[#2A2A2A]">
            <p className="first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-[#C5A880]">
              {editorial.story}
            </p>
          </div>

          <div className="bg-[#141414] border border-[#252525] p-4 text-xs text-[#888] flex items-center justify-between">
            <span>Photographer Notes: {editorial.photographerNotes}</span>
            <span className="text-[#C5A880] font-semibold">BELLA CULT EDITORIAL</span>
          </div>
        </div>
      )}

    </div>
  );
};
