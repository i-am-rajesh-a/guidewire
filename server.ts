import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initialize Gemini API client with required telemetry header
let geminiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!geminiClient) {
    geminiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return geminiClient;
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Gemini strategic advisor endpoint for Guidewire AI implementation
app.post('/api/gemini/consult', async (req, res) => {
  try {
    const { prompt, role, moduleFocus, systemContext } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const ai = getGeminiClient();

    const systemInstruction = `You are a Principal Enterprise Guidewire Architect & AI Integration Specialist. 
You specialize in Guidewire PolicyCenter (Gosu, PCF, Plugin Architecture, Integration APIs, Edge APIs, Document Management) and modern Enterprise AI integration (Classification, OCR, Validation, DocGen, Summarization, QA, Search).
The user is facing a severe constraint: LIMITED access to Guidewire, AI APIs, and Dev Environments.
Your advice must always prioritize:
1. "Zero-Access De-Risking": Designing OpenAPI contracts, Gosu interface stubs, synthetic golden datasets, and mock harnesses that allow developers and QA to work 100% offline.
2. "Bridging Probabilistic AI with Deterministic Gosu": Clear confidence thresholds, fallback rules, human-in-the-loop (PCF work queue) routing, and transaction safety.
3. "Role Tailoring": Specific, actionable advice tailored for ${role || 'all technical teams'} (Architects, Gosu/Integration Developers, QA Engineers).
4. Providing real, production-grade Gosu code snippets, JSON schemas, or concrete architectural patterns (Anti-Corruption Layer, Outbox Pattern, etc.) rather than generic generalities.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: [
        {
          text: `Context:\n${systemContext || 'AI-assisted insurance document automation system on Guidewire PolicyCenter with limited dev access constraint.'}\n\nFocused Role: ${role || 'Technical Team'}\nFocused Module: ${moduleFocus || 'General Architecture'}\n\nUser Question:\n${prompt}`,
        },
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({
      content: response.text,
      role,
      moduleFocus,
    });
  } catch (error: any) {
    console.error('Error in /api/gemini/consult:', error);
    res.status(500).json({
      error: error.message || 'Failed to generate strategic advice',
      fallbackText: 'Unable to reach Gemini API. Please ensure GEMINI_API_KEY is configured in your Secrets settings.',
    });
  }
});

// Endpoint for generating concrete code/schema artifacts
app.post('/api/gemini/generate-artifact', async (req, res) => {
  try {
    const { artifactType, moduleName, details } = req.body;
    const ai = getGeminiClient();

    const promptText = `Generate a production-ready, complete technical artifact for Guidewire PolicyCenter AI Integration.
Artifact Type: ${artifactType} (e.g. Gosu Plugin Class, OpenAPI 3.0 Contract, PCF Screen XML snippet, QA Test Matrix, Mock JSON Payload)
Module: ${moduleName}
Context & Requirements: ${details || 'Zero-access development harness with mock fallback and confidence thresholding.'}

Return clean code or formatted markdown with inline comments explaining:
1. How Gosu interacts with the AI service
2. How to mock it without live Guidewire or AI API access
3. How to test edge cases`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: [{ text: promptText }],
      config: {
        temperature: 0.3,
      },
    });

    res.json({
      artifact: response.text,
      artifactType,
      moduleName,
    });
  } catch (error: any) {
    console.error('Error in /api/gemini/generate-artifact:', error);
    res.status(500).json({
      error: error.message || 'Failed to generate artifact',
    });
  }
});

// Initialize server with Vite middleware in dev or static files in prod
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Guidewire AI Strategy Studio running at http://localhost:${PORT}`);
  });
}

startServer();
