import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true, service: 'revenueos' });
});

app.post('/api/ai/generate', async (req: Request, res: Response) => {
  try {
    const body = req.body as {
      mode?: string;
      niche?: string;
      providerTarget?: string;
      objective?: string;
      context?: string;
    };

    const mode = (body.mode ?? 'agent').trim();
    const niche = (body.niche ?? 'E-commerce & B2B Automation').trim();
    const providerTarget = (body.providerTarget ?? 'Claude API / ChatGPT API / Amazon Bedrock').trim();
    const objective = (body.objective ?? 'Client Acquisition & Lead Qualification').trim();
    const context = (body.context ?? '').trim();

    if (!objective) {
      res.status(400).json({ error: 'Objective is required.' });
      return;
    }

    const systemInstruction = [
      'You are an expert revenue systems architect and direct-response copywriter.',
      'Produce concrete, ready-to-deploy operational deliverables with zero filler or fluff.',
      'Never use markdown code fences unless specifically outputting a short config snippet; structure output with crisp numbered headings.',
    ].join(' ');

    let userPrompt = '';
    if (mode === 'agent') {
      userPrompt = [
        `Design a production AI Agent & Chatbot specification for "${niche}".`,
        `Target Runtime / Integration Layer: ${providerTarget}.`,
        `Primary Objective: ${objective}.`,
        context ? `Additional Context: ${context}` : '',
        'Include: (1) System Prompt & Guardrails, (2) Tool-Calling / CRM Webhook Schema (HighLevel, HubSpot, Supabase, WhatsApp), and (3) Sample Qualification & Follow-Up Dialogue.',
      ].filter(Boolean).join('\n');
    } else if (mode === 'outbound') {
      userPrompt = [
        `Write a multi-channel Outbound Sales & Client Acquisition kit for "${niche}".`,
        `Objective: ${objective}.`,
        context ? `Offer & Context: ${context}` : '',
        'Include: (1) 3-step Cold Email sequence with subject lines, (2) Cold Calling / Telemarketing opener + objection-handling script for High-Ticket Closing & Deal Closing, and (3) Appointment Setting SMS/WhatsApp confirmation message.',
      ].filter(Boolean).join('\n');
    } else if (mode === 'ebook') {
      userPrompt = [
        `Write a high-converting Ebook / Training Module chapter draft and Canva layout brief for the "${niche}" vertical.`,
        `Module Topic: ${objective}.`,
        context ? `Target Audience & Angle: ${context}` : '',
        'Include: (1) Ebook Title & Subtitle, (2) Copywriting Hook & Executive Summary, (3) Step-by-Step Action Framework (350-450 words), and (4) Social Media & Instagram Marketing launch caption.',
      ].filter(Boolean).join('\n');
    } else {
      userPrompt = [
        `Create a Post-Purchase Review & E-Commerce Growth blueprint for "${niche}".`,
        `Goal: ${objective}.`,
        context ? `Store Details: ${context}` : '',
        'Include: (1) Post-Purchase Automation sequence (Shopify / WooCommerce to Google Review & Product Reviews), (2) Review Conversion Optimization incentives, and (3) Search Engine Optimization & Facebook Business Manager retargeting angle.',
      ].filter(Boolean).join('\n');
    }

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: userPrompt,
      config: {
        systemInstruction,
      },
    });

    const output = response.text?.trim();
    if (!output) {
      res.status(502).json({ error: 'Model returned an empty response.' });
      return;
    }

    res.json({
      output,
      model: 'gemini-4-hydrogen',
      mode,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Failed to generate AI deliverable.';
    console.error('AI generation error:', message);
    const status = message.includes('GEMINI_API_KEY') ? 500 : 502;
    res.status(status).json({ error: message });
  }
});

function resolvePort(isProd: boolean): number {
  const portIdx = process.argv.indexOf('--port');
  if (portIdx !== -1 && process.argv[portIdx + 1]) {
    const parsed = Number(process.argv[portIdx + 1]);
    if (Number.isFinite(parsed) && parsed > 0) return parsed;
  }
  if (isProd && process.env.PORT) {
    const envPort = Number(process.env.PORT);
    if (Number.isFinite(envPort) && envPort > 0) return envPort;
  }
  return 3000;
}

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';
  const port = resolvePort(isProd);

  if (!isProd) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: {
        middlewareMode: true,
        hmr: false,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        setHeaders: (res: Response, filePath: string) => {
          if (filePath.endsWith('manifest.webmanifest')) {
            res.setHeader('Content-Type', 'application/manifest+json');
            res.setHeader('Cache-Control', 'no-cache');
          } else if (filePath.endsWith('sw.js') || filePath.endsWith('index.html')) {
            res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
          }
        },
      })
    );
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`RevenueOS server running at http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
