import express from 'express';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

async function startServer() {
  // Create Vite server in middleware mode
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  // API endpoint for Gemini AI Editorial Generation / Fashion Concept Generator
  app.post('/api/generate-editorial', async (req, res) => {
    try {
      const { prompt, theme } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        return res.status(400).json({ error: 'GEMINI_API_KEY is not configured in environment secrets.' });
      }

      const ai = new GoogleGenAI({ apiKey });
      const model = 'gemini-2.5-flash';

      const systemInstruction = `You are the Senior Creative Director and Editor-in-Chief of BELLA CULT, a luxury European fashion magazine and editorial studio. 
Tagline: Beauty Beyond Trends. 
Our permanent signature model is ERICA ROSE (green eyes, chestnut-brown hair, timeless elegance, versatile styling).
Respond with a rich, sophisticated JSON response containing:
- title: string (poetic editorial title)
- subtitle: string (chic tagline)
- concept: string (art direction and mood description)
- photographerNotes: string (lighting, camera, lens specs)
- styling: string (wardrobe, makeup, hair notes)
- story: string (2-3 paragraphs of exquisite prose exploring beauty, fashion, and culture)`;

      const userPrompt = prompt || `Create an avant-garde editorial featuring Erica Rose centered around the theme: ${theme || 'Silenciosa Elegancia - Autumn in Milan'}`;

      const response = await ai.models.generateContent({
        model: model,
        contents: userPrompt,
        config: {
          systemInstruction: systemInstruction,
          responseMimeType: 'application/json',
        }
      });

      const text = response.text || '{}';
      const data = JSON.parse(text);
      res.json(data);
    } catch (error: any) {
      console.error('Error generating editorial with Gemini:', error);
      res.status(500).json({ error: error.message || 'Failed to generate editorial content.' });
    }
  });

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
