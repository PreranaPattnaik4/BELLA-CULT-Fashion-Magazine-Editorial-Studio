import React, { useState } from 'react';
import { BookMarked, Sparkles, User, Calendar, Clock, ArrowRight } from 'lucide-react';
import { VirtualMuseBadge } from './VirtualMuseBadge';

interface Article {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  content: string[];
  thoughtToRemember: string;
  image: string;
}

export const WomensJournal: React.FC = () => {
  const articles: Article[] = [
    {
      id: 'art-01',
      title: 'Beyond Beauty: Redefining What It Means to Be Beautiful',
      category: 'Beauty · Self-Identity · Women\'s Lifestyle',
      readTime: '5 min read',
      date: 'December 2026',
      excerpt: 'Beauty has never been just about appearance. Yet, for generations, women have been surrounded by expectations about how they should look, dress and present themselves.',
      content: [
        'Beauty has never been just about appearance. Yet, for generations, women have been surrounded by expectations about how they should look, dress and present themselves.',
        'Today, more women are challenging those expectations. They are embracing natural features, individual styles, different body types and the freedom to define beauty on their own terms.',
        'True beauty is not about fitting into an ideal created by society. It is about confidence, self-expression and feeling comfortable in your own identity.',
        'The conversation: Who defines beauty — society, the fashion industry or women themselves?'
      ],
      thoughtToRemember: 'True beauty is about confidence, self-expression and feeling comfortable in your own identity.',
      image: 'https://www.dropbox.com/scl/fi/0kxf1u9i9a084rp4j7pd6/a8946311-12f9-44da-80ad-479d7fe28c76.png?rlkey=9iwm2apwkpiv27llzytq5w1sa&st=vtoey9tf&dl=1'
    },
    {
      id: 'art-02',
      title: 'The Reflection of Self-Worth: Embracing Your Inner Mirror',
      category: 'Beauty · Self-Care · Confidence',
      readTime: '4 min read',
      date: 'December 2026',
      excerpt: 'Beauty is often introduced to us through a mirror, a photograph or society\'s idea of perfection. We are told what to wear, how to look and which standards to follow.',
      content: [
        'Beauty is often introduced to us through a mirror, a photograph or society\'s idea of perfection. We are told what to wear, how to look and which standards to follow. But beauty is far more personal than any reflection.',
        'It lives in the confidence with which a woman carries herself, the individuality of her features, the kindness in her expressions and the freedom to embrace her own identity.',
        'Makeup can enhance beauty, fashion can express personality and skincare can become an act of self-love. But none of these should define a woman\'s worth.',
        'Perhaps the most beautiful thing a woman can do is stop comparing herself with others and begin appreciating the person she sees in the mirror.'
      ],
      thoughtToRemember: 'Beauty isn\'t about becoming someone else. It\'s about celebrating who you already are.',
      image: 'https://www.dropbox.com/scl/fi/ifrky40bqbk0hokpbtrvx/84bd2011-5a2b-4b2a-a0c8-70fe7317f954.png?rlkey=upzdeonu4xqbyh7sf9ycegtjh&st=owqxo5x6&dl=1'
    },
    {
      id: 'art-03',
      title: 'Women\'s Empowerment: Independence & Leadership',
      category: 'Women\'s Empowerment · Independence · Leadership',
      readTime: '6 min read',
      date: 'December 2026',
      excerpt: 'Every woman deserves the freedom to dream beyond limitations, make her own decisions and create a future shaped by her ambitions.',
      content: [
        'Every woman deserves the freedom to dream beyond limitations, make her own decisions and create a future shaped by her ambitions.',
        'For generations, women have navigated expectations, responsibilities and barriers while striving to establish their own identities. Today, women are entering new spaces, building businesses, leading communities, pursuing education and redefining leadership.',
        'But empowerment is not simply about achieving professional success. It is also about having a voice, financial independence, access to education, equal opportunities and the freedom to choose one\'s own path.',
        'A woman\'s journey does not need to look like anyone else\'s. Some may choose careers, others entrepreneurship, creativity, family or a combination of many dreams. Every choice deserves dignity and respect.',
        'When one woman finds the courage to rise, she can inspire many others to believe in their possibilities.'
      ],
      thoughtToRemember: 'An empowered woman doesn\'t wait for permission to build her future. She has the right to shape it herself.',
      image: 'https://www.dropbox.com/scl/fi/4b5unr09x43z9bu0zsbev/watermarked_img_15460785301504439235.webp?rlkey=lpnt6wif60xufk1tekz7ehar3&st=o3a5ivde&dl=1'
    },
    {
      id: 'art-04',
      title: 'The Art of Quiet Strength: Finding Balance in Modern Life',
      category: 'Culture · Mindfulness · Inner Resilience',
      readTime: '5 min read',
      date: 'December 2026',
      excerpt: 'In a fast-paced world that constantly demands our attention, quiet strength and inner stillness become the ultimate sanctuaries of grace.',
      content: [
        'In a fast-paced world that constantly demands our attention, quiet strength and inner stillness become the ultimate sanctuaries of grace.',
        'True resilience is rarely loud or boastful. It is found in the quiet moments of reflection, the boundaries we set to protect our energy, and the grace with which we navigate uncertainty.',
        'When women carve out space for themselves—away from expectations, deadlines, and digital noise—they reconnect with their intuition and authentic power.',
        'Strength is not about enduring everything without pause; it is about knowing when to rest, reflect, and bloom anew.'
      ],
      thoughtToRemember: 'Your peace is sacred. Protect your energy and honor your own rhythm.',
      image: 'https://www.dropbox.com/scl/fi/chpe2fpyonu2d66c23s38/a3cae4bf-c864-4b5a-95f5-e810ef76aca7.png?rlkey=0bvbctgq0xrb233f4rquq21n0&st=g9c0lz5q&dl=1'
    }
  ];

  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  return (
    <div className="bg-[#121212] text-[#EFECE6] min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#1A1A1A] border border-[#2A2A2A] text-[#C5A880] text-xs uppercase tracking-[0.25em] mb-4 shadow-[0_10px_25px_rgba(197,168,128,0.1)]">
          <BookMarked className="w-3.5 h-3.5" />
          <span>Women's Journal · Essays & Thoughtful Discussions</span>
        </div>
        <h2 className="text-4xl md:text-6xl font-serif font-light tracking-wide mb-3 text-[#EFECE6]">
          WOMEN'S JOURNAL
        </h2>
        <p className="text-lg font-serif italic text-[#C5A880] mb-3">
          "Articles and thoughtful discussions about women's lives and experiences."
        </p>
        <p className="text-[#A09D96] max-w-2xl mx-auto font-sans text-sm md:text-base leading-relaxed">
          Exploring beauty, self-identity, independence, leadership, and empowerment through the lens of BELLA CULT and virtual muse <span className="text-[#C5A880] font-semibold">Erica Rose</span> (Creator: Prerana Kailash Pattnaik).
        </p>
      </div>

      {/* Articles Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
        {articles.map((art) => (
          <div 
            key={art.id} 
            className="bg-[#181818] border border-[#2A2A2A] overflow-hidden flex flex-col justify-between shadow-[0_20px_50px_rgba(197,168,128,0.12)] hover:border-[#C5A880] transition duration-300 cursor-pointer"
            onClick={() => setSelectedArticle(art)}
          >
            <div>
              <VirtualMuseBadge position="top" />
              <div className="relative aspect-[16/9] overflow-hidden">
                <img src={art.image} alt={art.title} className="w-full h-full object-cover hover:scale-105 transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-4 flex items-end">
                  <span className="text-[10px] uppercase tracking-widest bg-black/60 px-2.5 py-1 border border-white/20 text-[#C5A880]">
                    {art.category}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-4 text-xs text-[#888]">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {art.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {art.readTime}</span>
                </div>
                <h3 className="text-2xl font-serif text-[#EFECE6] leading-snug hover:text-[#C5A880] transition">{art.title}</h3>
                <p className="text-xs text-[#A09D96] leading-relaxed line-clamp-3">{art.excerpt}</p>
              </div>

              <div className="pt-4 border-t border-[#2A2A2A] flex items-center justify-between text-xs text-[#C5A880] font-semibold uppercase tracking-wider">
                <span>Read Full Article</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Full Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative max-w-3xl w-full bg-[#1A1A1A] border border-[#333] shadow-[0_25px_60px_rgba(197,168,128,0.25)] p-6 md:p-10 my-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedArticle(null)}
              className="sticky top-0 float-right text-white bg-black/80 hover:bg-black px-4 py-1.5 text-xs uppercase tracking-widest border border-white/20 shadow-md z-10"
            >
              Close [Esc]
            </button>

            <div className="space-y-6 clear-both">
              <div className="text-center space-y-3 pb-6 border-b border-[#2A2A2A]">
                <span className="text-xs uppercase tracking-[0.25em] text-[#C5A880] font-semibold">{selectedArticle.category}</span>
                <h2 className="text-3xl md:text-4xl font-serif text-[#EFECE6] leading-snug">{selectedArticle.title}</h2>
                <p className="text-xs text-[#888]">{selectedArticle.date} · {selectedArticle.readTime} · Virtual Muse: Erica Rose</p>
              </div>

              <div className="w-full aspect-[16/9] overflow-hidden border border-[#333]">
                <VirtualMuseBadge position="top" />
                <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-full object-cover" />
              </div>

              <div className="space-y-4 font-serif text-[#D0CCE1] leading-relaxed text-base">
                {selectedArticle.content.map((para, idx) => (
                  <p key={idx} className={idx === 0 ? "first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-[#C5A880]" : ""}>
                    {para}
                  </p>
                ))}
              </div>

              <div className="bg-[#141414] border-l-2 border-[#C5A880] p-5 my-6 space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-[#C5A880] block font-semibold">A Thought to Remember</span>
                <p className="font-serif italic text-sm text-[#EFECE6]">"{selectedArticle.thoughtToRemember}"</p>
              </div>

              <div className="text-center pt-6 border-t border-[#2A2A2A]">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-6 py-2.5 bg-[#C5A880] text-[#121212] font-sans text-xs uppercase tracking-widest font-semibold hover:bg-[#b0936b] transition"
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
