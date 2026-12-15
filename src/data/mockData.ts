import { MagazineCover, EditorialArticle, EricaRoseShoot, SocialPost } from '../types';

export const ERICA_ROSE_BIO = {
  name: 'Erica Rose',
  role: 'Permanent Signature Cover Model & Muse',
  features: 'Green eyes, chestnut-brown hair, classic European bone structure, versatile expressive range.',
  agency: 'Bella Cult Exclusive Management, Milan · Paris',
};

export const MOCK_COVERS: MagazineCover[] = [
  {
    id: 'cov-09',
    issueNumber: 'ISSUE NO. 09',
    title: 'THE SILHOUETTE OF TIME',
    subtitle: 'Autumn / Winter Haute Couture Edition',
    theme: 'Milan Architecture & Minimalist Wool',
    season: 'Autumn Winter 2026',
    year: '2026',
    image: 'https://www.dropbox.com/scl/fi/twyk544fghenl44wkl29a/90cb692c-d283-4009-ba52-310507a1b510.png?rlkey=ep0l1b9z55c0yote3w1kaqk4d&st=rs9f8kf0&dl=1',
    photographer: 'Matteo Bellini',
    styling: 'Giulia Vantini',
    headlineQuote: 'Erica Rose on redefining modern elegance beyond fleeting viral aesthetics.',
    colorPalette: ['#1A1A1A', '#C5A880', '#EFECE6', '#703A2F']
  },
  {
    id: 'cov-08',
    issueNumber: 'ISSUE NO. 08',
    title: 'MONOCHROME REVERIE',
    subtitle: 'The Noir & Ivory Special',
    theme: 'High Contrast Studio Portraiture',
    season: 'Spring Summer 2026',
    year: '2026',
    image: 'https://www.dropbox.com/scl/fi/8yk2asuv3xpw51eu9bg9q/b697fc27-78b6-4ee0-be57-aed47e2f8619.png?rlkey=lpkflgd9sqje7v5nsc6dknkae&st=8o0n1cve&dl=1',
    photographer: 'Elena Rostova',
    styling: 'Marc Laurent',
    headlineQuote: 'The quiet power of restraint in contemporary fashion.',
    colorPalette: ['#000000', '#FFFFFF', '#8C8C8C', '#D4AF37']
  },
  {
    id: 'cov-07',
    issueNumber: 'ISSUE NO. 07',
    title: 'VENETIAN VELVET',
    subtitle: 'Baroque Modernism & Silk',
    theme: 'Palazzo Ducale Editorial',
    season: 'Holiday 2025',
    year: '2025',
    image: 'https://www.dropbox.com/scl/fi/xu9uomx78llt5olplxptq/4d25f70e-70ce-4daa-88aa-39c80f783032.png?rlkey=iodvsev9x4cdzjehwlf0fd2st&st=jrnf7u7t&dl=1',
    photographer: 'Alessandro Moretti',
    styling: 'Sofie De Witt',
    headlineQuote: 'Rich textures and timeless silhouettes in the heart of Venice.',
    colorPalette: ['#3A1700', '#800020', '#D4AF37', '#F5F2EB']
  },
  {
    id: 'cov-06',
    issueNumber: 'ISSUE NO. 06',
    title: 'SOLARIS & SHADOW',
    subtitle: 'The Mediterranean Coastline Issue',
    theme: 'Amalfi Coast Cinematic Light',
    season: 'Summer 2025',
    year: '2025',
    image: 'https://www.dropbox.com/scl/fi/0m424mac2cqnfl60kjf79/ff4e15ce-4fe6-4655-ab14-40e96d9b0bc0.png?rlkey=t2k3wp4bt343yljspl7frd76x&st=l7o8cqa8&dl=1',
    photographer: 'Claire Fontaine',
    styling: 'Marco Valenti',
    headlineQuote: 'Sun-drenched linen, amber skin, and effortless sophistication.',
    colorPalette: ['#0B2545', '#134074', '#8DA9C4', '#EEF4F8']
  },
  {
    id: 'cov-05',
    issueNumber: 'ISSUE NO. 05',
    title: 'AVANT-GARDE CULT',
    subtitle: 'Sculptural Fashion & Future Forms',
    theme: 'Tokyo & Paris Experimental Lab',
    season: 'Spring 2025',
    year: '2025',
    image: 'https://www.dropbox.com/scl/fi/usawphfuh2o3zrtzc0en3/image_0e5c0d.jpg?rlkey=f8e7aydihj8b5kjwinypr8owj&st=rbxyg0ly&dl=1',
    photographer: 'Kenji Sato',
    styling: 'Yuki Tanaka',
    headlineQuote: 'Challenging geometric conventions through haute couture engineering.',
    colorPalette: ['#111111', '#E63946', '#F1FAEE', '#A8DADC']
  }
];

export const MOCK_ARTICLES: EditorialArticle[] = [
  {
    id: 'art-01',
    title: 'Beauty Beyond Trends: The Philosophy of Timeless Style',
    category: 'The Fashion Edit',
    author: 'Eleanor Vance',
    readTime: '6 min read',
    excerpt: 'In an era of hyper-accelerated micro-trends and algorithmic fashion cycles, BELLA CULT explores the enduring allure of permanence, craftsmanship, and personal authenticity.',
    content: [
      'We live in an epoch of digital ephemera. Trends crest and break upon the shores of our social feeds within days, leaving behind a wake of discarded aesthetics and fatigue. Yet, true style has always existed in defiance of the temporal clock.',
      'Erica Rose embodies this quiet rebellion. With her striking green gaze and chestnut waves, she moves effortlessly across eras—equally at home in 1950s Roman cinematic tailoring as she is in cutting-edge Tokyo architectural minimalism.',
      'When we strip away the noise of novelty, what remains is the intimate dialogue between fabric and form. The weight of heavy wool, the crisp drape of raw silk, the architectural integrity of a well-tailored blazer—these are elements that transcend seasons.'
    ],
    images: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85'
    ],
    spreadType: 'double'
  },
  {
    id: 'art-02',
    title: 'The Milan Nocturne: Shadows, Silk, and Structured Wool',
    category: 'Feature Story',
    author: 'Matteo Bellini',
    readTime: '8 min read',
    excerpt: 'An exclusive photo essay capturing the misty cobblestone courtyards of Brera under twilight, featuring Erica Rose in bespoke Italian tailoring.',
    content: [
      'Twilight in Milan carries a specific gravity. The streetlamps cast amber pools across damp porphyry stones, while the limestone facades of Via Brera breathe centuries of artistic heritage.',
      'Our team followed Erica Rose through the silent cloisters of San Simpliciano. Clad in midnight wool coats and structured trench silhouettes, her presence anchored the atmospheric blur of the city.',
      'Fashion as architecture requires a canvas of absolute poise. Erica’s classical features and penetrating gaze provide the emotional anchor for garments designed to command silence rather than demand attention.'
    ],
    images: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1000&q=85'
    ],
    spreadType: 'single'
  },
  {
    id: 'art-03',
    title: 'Beauty Notes: The Art of Minimalist Polish',
    category: 'Beauty & Skincare',
    author: 'Camille Dupond',
    readTime: '4 min read',
    excerpt: 'Unveiling the backstage beauty secrets behind Erica Rose’s signature effortless glow and expressive eyes.',
    content: [
      'True luxury in beauty is never about mask-like perfection; it is about honoring the skin’s living texture. For our Issue 09 shoot, makeup artist Giulia Vantini embraced a "less is profound" ethos.',
      'With skin prepped using cold botanical oils and a wash of neutral amber shadow to accentuate Erica’s natural green eyes, the look celebrates unforced radiance.',
      'Hair was styled in relaxed chestnut waves that catch the autumn breeze—imperfect by design, luxurious in feel.'
    ],
    images: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=85'
    ],
    spreadType: 'gallery'
  }
];

export const MOCK_SHOOTS: EricaRoseShoot[] = [
  {
    id: 'shoot-01',
    title: 'Milan Monoliths',
    location: 'Fondazione Prada, Milan',
    concept: 'Brutalist concrete architecture contrasted with fluid silk gowns and structured outerwear.',
    photographer: 'Matteo Bellini',
    images: [
      'https://www.dropbox.com/scl/fi/ifrky40bqbk0hokpbtrvx/84bd2011-5a2b-4b2a-a0c8-70fe7317f954.png?rlkey=upzdeonu4xqbyh7sf9ycegtjh&st=owqxo5x6&dl=1',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=85',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=85'
    ],
    tags: ['Haute Couture', 'Brutalism', 'Milan', 'Outerwear'],
    description: 'A striking study in contrast where Erica Rose commands brutalist concrete spaces with refined European tailoring and sharp silhouette discipline.'
  },
  {
    id: 'shoot-02',
    title: 'Venetian Velvet & Gold',
    location: 'Palazzo Contarini, Venice',
    concept: 'Renaissance color palettes, baroque lighting, and deep jewel tones.',
    photographer: 'Alessandro Moretti',
    images: [
      'https://www.dropbox.com/scl/fi/4b5unr09x43z9bu0zsbev/watermarked_img_15460785301504439235.webp?rlkey=lpnt6wif60xufk1tekz7ehar3&st=o3a5ivde&dl=1',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=85'
    ],
    tags: ['Baroque', 'Jewel Tones', 'Velvet', 'Venice'],
    description: 'Immersed in historic palazzos, Erica Rose portrays an aristocratic modern muse framed by golden candlelight and deep ruby velvet drapes.'
  },
  {
    id: 'shoot-03',
    title: 'Parisian Noir & Ivory',
    location: 'Saint-Germain-des-Prés, Paris',
    concept: 'Classic French chic, trench coats, espresso cafes, and effortless poise.',
    photographer: 'Claire Fontaine',
    images: [
      'https://www.dropbox.com/scl/fi/chpe2fpyonu2d66c23s38/a3cae4bf-c864-4b5a-95f5-e810ef76aca7.png?rlkey=0bvbctgq0xrb233f4rquq21n0&st=g9c0lz5q&dl=1',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85'
    ],
    tags: ['Parisian', 'Monochrome', 'Classic', 'Trench'],
    description: 'Capturing the quintessence of Parisian literary elegance. Erica Rose sipping espresso under morning awnings in tailored black wool and crisp ivory poplin.'
  }
];

export const MOCK_SOCIAL: SocialPost[] = [
  {
    id: 'soc-01',
    platform: 'instagram',
    caption: 'ISSUE NO. 09 — THE SILHOUETTE OF TIME. Available now worldwide. Starring virtual muse Erica Rose. Photography by Matteo Bellini. Link in bio to explore the digital edition. 🥀 #BellaCult #EricaRose #HauteCouture #FashionEditorial',
    likes: '48.9K',
    comments: '1,420',
    image: 'https://www.dropbox.com/scl/fi/ifrky40bqbk0hokpbtrvx/84bd2011-5a2b-4b2a-a0c8-70fe7317f954.png?rlkey=upzdeonu4xqbyh7sf9ycegtjh&st=owqxo5x6&dl=1',
    type: 'cover'
  },
  {
    id: 'soc-02',
    platform: 'instagram',
    caption: 'Behind the lens in Milan with Erica Rose. "Beauty is the punctuation mark of character." Explore the full 24-page editorial inside Issue 09. ✨ #EditorialDesign #FashionArtDirection #BellaCult',
    likes: '32.4K',
    comments: '890',
    image: 'https://www.dropbox.com/scl/fi/4b5unr09x43z9bu0zsbev/watermarked_img_15460785301504439235.webp?rlkey=lpnt6wif60xufk1tekz7ehar3&st=o3a5ivde&dl=1',
    type: 'carousel'
  },
  {
    id: 'soc-03',
    platform: 'reels',
    caption: 'The Milan Nocturne Reel — Teaser for our autumn cinematic fashion film. Starring Erica Rose. 🎬 #FashionFilm #CinematicEditorial #BellaCultStudio',
    likes: '64.1K',
    comments: '2,150',
    image: 'https://www.dropbox.com/scl/fi/chpe2fpyonu2d66c23s38/a3cae4bf-c864-4b5a-95f5-e810ef76aca7.png?rlkey=0bvbctgq0xrb233f4rquq21n0&st=g9c0lz5q&dl=1',
    type: 'video'
  }
];
