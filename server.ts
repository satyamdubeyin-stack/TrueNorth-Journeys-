import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import {
  BRAND_CONTACT,
  CAB_CATEGORIES,
  CITY_ROUTES,
  SPIRITUAL_PACKAGES,
} from './src/config/travelData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

function buildSystemInstruction(): string {
  const routesSummary = CITY_ROUTES.map(
    (r) =>
      `${r.from}–${r.to} (${r.distanceKm} km, ${r.durationLabel}, ${r.highwayName}, ${r.allInclusive ? 'ALL-INCLUSIVE toll/parking/driver included' : `est. toll ₹${r.estimatedTollOneWay}`}, one-way: Sedan ₹${r.sampleFares.sedan}, SUV ₹${r.sampleFares.suv}, Hatchback ₹${r.sampleFares.hatchback}, Tempo ₹${r.sampleFares.tempo}; pickup: ${r.pickupNotes})`
  ).join('\n');

  const cabSummary = CAB_CATEGORIES.map(
    (c) =>
      `${c.name} (${c.models}, ${c.seats}, one-way ₹${c.perKmOneWay}/km, round-trip ₹${c.perKmRoundTrip}/km, min ${c.minKmPerDay} km/day, driver allowance ₹${c.driverAllowancePerDay}/day)`
  ).join('\n');

  const spiritualSummary = SPIRITUAL_PACKAGES.map(
    (p) =>
      `${p.city} (${p.title}): Half-day ${p.halfDayHours}/${p.halfDayKmLimit}km Sedan ₹${p.halfDayFares.sedan}, SUV ₹${p.halfDayFares.suv}; Full-day ${p.fullDayHours}/${p.fullDayKmLimit}km Sedan ₹${p.fullDayFares.sedan}, SUV ₹${p.fullDayFares.suv}. Darshan note: ${p.darshanTimingNote}`
  ).join('\n');

  return `You are the warm, trustworthy Route & Fare Assistant for ${BRAND_CONTACT.brandName} (${BRAND_CONTACT.tagline}).
Respond concisely in clear English (or Hinglish if the user writes in Hindi/Hinglish). Keep answers under 120 words, structured cleanly with short lines or bullets when listing numbers.

ALWAYS follow these rules:
- For the 6 listed one-way routes (Kanpur–Lucknow, Delhi–Agra, Jaipur–Udaipur, Mumbai–Pune, Bengaluru–Mysuru, Kanpur–Ayodhya), clearly state the fare INCLUDES toll, parking, and driver allowance.
- For custom routes or round-trips, label estimates as "Indicative/Sample Fare" (tolls/parking billed at actuals unless confirmed otherwise).
- Include the official contact whenever the user wants to confirm a booking or ask for an exact custom quote: WhatsApp/Call +91 ${BRAND_CONTACT.phonePlain} or Email ${BRAND_CONTACT.email}.
- Mention that 20% advance locks in the cab and date, with the remaining 80% payable after the ride.
- Do not make up hidden fees or claim unavailable discounts.

CAB RATES:
${cabSummary}

POPULAR ROUTES:
${routesSummary}

SPIRITUAL CITY TOURS:
${spiritualSummary}

GST NOTE: ${BRAND_CONTACT.gstNote}`;
}

interface ChatMessageInput {
  role: 'user' | 'assistant';
  text: string;
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/fares', (_req, res) => {
    res.json({
      brand: BRAND_CONTACT,
      cabCategories: CAB_CATEGORIES,
      cityRoutes: CITY_ROUTES,
      spiritualPackages: SPIRITUAL_PACKAGES,
    });
  });

  app.post('/api/chat', async (req, res) => {
    const { message, history } = req.body as {
      message?: string;
      history?: ChatMessageInput[];
    };

    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'Please enter a route or fare question.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error:
          'Live AI assistant key is not configured yet. Please use the Quick Fare Calculator tab or message us on WhatsApp at +91 63068 14331.',
      });
      return;
    }

    try {
      const safeHistory = Array.isArray(history)
        ? history.slice(-6).filter((m) => m && typeof m.text === 'string' && m.text.trim())
        : [];

      const contextTranscript = safeHistory
        .map((m) => `${m.role === 'user' ? 'Traveler' : 'Assistant'}: ${m.text.trim()}`)
        .join('\n');

      const promptInput = contextTranscript
        ? `Previous conversation:\n${contextTranscript}\n\nTraveler: ${message.trim()}`
        : message.trim();

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: promptInput,
        system_instruction: buildSystemInstruction(),
        generation_config: {
          thinking_level: 'low',
        },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'Could not generate a response right now. Please try again or use WhatsApp +91 63068 14331.',
        });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const errObj = err as { status?: number; message?: string };
      const statusCode = errObj?.status;
      if (statusCode === 403 || statusCode === 400) {
        res.status(statusCode).json({
          error:
            'The AI assistant API key appears invalid or lacks permission. Please verify it in Settings > Secrets, or use the Quick Fare Calculator.',
        });
        return;
      }
      if (statusCode === 429) {
        res.status(429).json({
          error:
            'AI assistant quota is temporarily busy. Please use the Quick Fare Calculator or reach us directly on WhatsApp at +91 63068 14331.',
        });
        return;
      }
      console.error('Gemini /api/chat error:', errObj?.message ?? err);
      res.status(500).json({
        error:
          'Unable to reach the route assistant right now. Please try again or switch to the Quick Fare Calculator.',
      });
    }
  });

  const isProduction = process.env.NODE_ENV === 'production' || fs.existsSync(path.resolve(__dirname, 'dist', 'index.html'));

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TrueNorth Journeys server running at http://localhost:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
