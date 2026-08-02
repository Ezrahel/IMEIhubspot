import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({ quiet: true });
dotenv.config({ path: path.join(__dirname, '.env.local'), override: true, quiet: true });

const PORT = Number(process.env.PORT || 4000);
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
const HAS_GEMINI_KEY = !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY';
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');

const SEED_RECORDS = [
  {
    imei: '8829-1029-XXXX',
    status: 'stolen',
    device: 'MacBook Pro 16" (M3 Max)',
    owner: 'SENT-****-982',
    notes: 'FLAGGED STOLEN - Active investigation in progress.',
  },
  {
    imei: '1203-9921-XXXX',
    status: 'safe',
    device: 'iPhone 15 Pro (256GB)',
    owner: 'SENT-****-412',
    notes: 'SAFE TO PURCHASE - Verified clean ownership certificate.',
  },
  {
    imei: '4492-3321-XXXX',
    status: 'safe',
    device: 'iPad Pro M2 12.9"',
    owner: 'SENT-****-412',
    notes: 'SAFE TO PURCHASE - No theft reports found.',
  },
  {
    imei: '352012345678901',
    status: 'blacklisted',
    device: 'Samsung Galaxy S23 Ultra',
    owner: 'SENT-****-109',
    notes: 'GLOBAL BLACKLIST ACTIVE - Blacklisted on the registry.',
  },
];

function normalizeImei(query) {
  return String(query || '').trim().replace(/\s+/g, '').toUpperCase();
}

function isValidImeiFormat(query) {
  const n = normalizeImei(query);
  return /^\d{15}$/.test(n) || /^\d{4}-\d{4}-[A-Z0-9]{4}$/.test(n);
}

function loadDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) {
    const initial = { imeiRecords: SEED_RECORDS, reports: [] };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2));
    return initial;
  }
  try {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
  } catch {
    return { imeiRecords: SEED_RECORDS, reports: [] };
  }
}

function saveDb(db) {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

const db = loadDb();

function fallbackReply(text, currentCase = {}) {
  const lower = String(text || '').toLowerCase();
  const caseId = currentCase.caseId || 'ACTIVE-CASE';
  const reward = currentCase.rewardAmount ?? 500;

  if (/cctv|camera|video|footage/.test(lower)) {
    return "We've requested high-definition CCTV camera feeds from the adjacent commercial buildings. I will update the timeline as soon as the footage is parsed.";
  }
  if (/police|officer|warrant|precinct/.test(lower)) {
    return `The local precinct has acknowledged Case File ${caseId}. Officer Miller is currently heading to the location pin.`;
  }
  if (/reward|money|incentive/.test(lower)) {
    return `The $${Number(reward).toLocaleString()} USD recovery reward incentive has been broadcast to certified local repair stations to encourage immediate returns.`;
  }
  return "Understood. I've updated the investigation dossier with your input. Our field officers near the location hotspot are cross-referencing this with local telemetry logs.";
}

let ai = null;
if (HAS_GEMINI_KEY) {
  try {
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    console.log(`[api] Gemini integration enabled (model: ${GEMINI_MODEL}).`);
  } catch (err) {
    console.warn('[api] Failed to initialize Gemini, falling back to rule-based replies:', err.message);
  }
} else {
  console.warn('[api] GEMINI_API_KEY not set. Investigator replies will use rule-based fallback. See .env.local');
}

async function geminiReply(text, currentCase) {
  if (!ai) return null;
  const context = currentCase
    ? `Active case ${currentCase.caseId} for ${currentCase.deviceName || 'the reported device'}.`
    : 'A device recovery case.';
  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    systemInstruction:
      `You are Investigator J. Miller, a forensic dispatch analyst for IMEIhubspot, a device theft recovery platform. ` +
      `Reply to the device owner in 1-3 concise, professional sentences. ${context} ` +
      `Never confirm arrests, warrant statuses, or exact locations as fact; refer to "field officers" and "the case file". ` +
      `Do not invent case numbers or evidence.`,
    contents: text,
  });
  const reply = response?.text?.trim();
  return reply ? reply : null;
}

const app = express();
app.use(express.json({ limit: '1mb' }));

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

app.get('/api/health', (req, res) => {
  res.json({ ok: true, gemini: !!ai, time: new Date().toISOString() });
});

app.get('/api/imei/:imei', (req, res) => {
  const normalized = normalizeImei(req.params.imei);
  if (!isValidImeiFormat(normalized)) {
    return res.status(400).json({
      status: 'not_found',
      notes: 'Invalid format. Enter a 15-digit IMEI or a passport ID like 8829-1029-XXXX.',
    });
  }
  const record = db.imeiRecords.find((r) => normalizeImei(r.imei) === normalized);
  if (!record) {
    return res.status(404).json({
      status: 'not_found',
      notes: 'No registry record found for this IMEI. Only devices registered with IMEIhubspot return results.',
    });
  }
  return res.json({ status: record.status, device: record.device, owner: record.owner, notes: record.notes });
});

app.post('/api/chat', async (req, res) => {
  const text = String(req.body?.text || '').trim();
  if (!text) return res.status(400).json({ error: 'text is required' });
  const currentCase = { caseId: req.body?.caseId, deviceName: req.body?.deviceName, rewardAmount: req.body?.rewardAmount };

  let reply = null;
  let source = 'rule';
  try {
    reply = await geminiReply(text, currentCase);
    if (reply) source = 'gemini';
  } catch (err) {
    console.warn('[api] Gemini request failed, using fallback:', err.message);
  }
  if (!reply) reply = fallbackReply(text, currentCase);

  return res.json({ text: reply, source });
});

app.post('/api/reports', (req, res) => {
  const report = req.body;
  if (!report || !report.caseId || !report.deviceImei) {
    return res.status(400).json({ error: 'caseId and deviceImei are required' });
  }
  db.reports.unshift(report);
  saveDb(db);
  console.log(`[api] Report persisted: ${report.caseId}`);
  return res.json({ ok: true, caseId: report.caseId });
});

const distDir = path.join(__dirname, 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get(/^\/(?!api\/).*/, (req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
  console.log(`[api] Serving static build from ${distDir}`);
}

app.listen(PORT, () => {
  console.log(`[api] IMEIhubspot API listening on http://localhost:${PORT}`);
  console.log(`[api] Health check: http://localhost:${PORT}/api/health`);
});
