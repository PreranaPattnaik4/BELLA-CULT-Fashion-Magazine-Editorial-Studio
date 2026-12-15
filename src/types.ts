export interface MagazineCover {
  id: string;
  issueNumber: string;
  title: string;
  subtitle: string;
  theme: string;
  season: string;
  year: string;
  image: string;
  photographer: string;
  styling: string;
  headlineQuote: string;
  colorPalette: string[];
}

export interface EditorialArticle {
  id: string;
  title: string;
  category: string;
  author: string;
  readTime: string;
  excerpt: string;
  content: string[];
  images: string[];
  spreadType: 'single' | 'double' | 'gallery';
}

export interface EricaRoseShoot {
  id: string;
  title: string;
  location: string;
  concept: string;
  photographer: string;
  images: string[];
  tags: string[];
  description: string;
}

export interface SocialPost {
  id: string;
  platform: 'instagram' | 'reels' | 'stories';
  caption: string;
  likes: string;
  comments: string;
  image: string;
  type: 'carousel' | 'video' | 'cover';
}
