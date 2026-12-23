import { z } from 'zod';
import { NextResponse } from 'next/server';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GROQ_API_KEY = process.env.GROQ_API_KEY;

const GROQ_MODELS = ['openai/gpt-oss-20b', 'openai/gpt-oss-120b'];

async function callGemini(contents: unknown[], model: string, instruction: string): Promise<string> {
  if (!GEMINI_API_KEY) throw new Error('Server missing GEMINI_API_KEY');

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`;
  const resp = await fetch(url, {
    method: 'POST', signal: AbortSignal.timeout(8000),
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      contents,
      systemInstruction: { parts: [{ text: instruction }] },
      generationConfig: { temperature: 0.7, maxOutputTokens: 700 },
    }),
  });

  const json = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(json?.error?.message || `Gemini error (${resp.status})`);

  const parts = json?.candidates?.[0]?.content?.parts;
  const answer = Array.isArray(parts) ? parts.map((p: { text?: string }) => p?.text || '').join('').trim() : '';
  if (!answer) throw new Error('Empty response from Gemini');
  return answer;
}

async function callGroq(contents: unknown[], model: string, instruction: string): Promise<string> {
  if (!GROQ_API_KEY) throw new Error('Server missing GROQ_API_KEY');

  // Convert Gemini-style contents sang OpenAI messages
  const messages = (contents as Array<{ role: string; parts: Array<{ text: string }> }>).map((c) => ({
    role: c.role === 'model' ? 'assistant' : 'user',
    content: c.parts.map((p) => p.text).join(''),
  }));

  const resp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST', signal: AbortSignal.timeout(8000),
    headers: {
      'content-type': 'application/json',
      Authorization: `Bearer ${GROQ_API_KEY}`,
    },
    body: JSON.stringify({ model, messages: [{ role: "system", content: instruction }, ...messages], temperature: 0.7, max_completion_tokens: 1800, reasoning_effort: 'low' }),
  });

  const json = await resp.json().catch(() => ({}));
  if (!resp.ok) throw new Error(json?.error?.message || `Groq error (${resp.status})`);

  const answer = json?.choices?.[0]?.message?.content?.trim();
  if (!answer) throw new Error('Empty response from Groq');
  return answer;
}

const requestSchema = z.object({
  level: z.enum(["Beginner", "Intermediate", "Advanced", "all"]).default("all"),
  position: z.enum(["Undecided", "Point guard", "Shooting guard", "Small forward", "Power forward", "Center"]).default("Undecided"),
  contents: z.array(z.object({
    role: z.enum(["user", "model"]),
    parts: z.array(z.object({ text: z.string().trim().min(1).max(8000) })).length(1),
  })).min(1).max(13),
});

export async function POST(req: Request) {
  const parsed = requestSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success || parsed.data.contents.at(-1)?.role !== "user") {
    return NextResponse.json({ error: "Invalid question" }, { status: 400 });
  }
  const { level, position, contents } = parsed.data;
  const instruction = `You are Bounce, HoopsDrive’s friendly AI basketball coach. Answer basketball questions and follow-ups in concise English. Politely redirect unrelated questions. Give practical examples, admit uncertainty and never invent statistics. Player level: ${level}. Position: ${position}.`;
  const providers = [
    ...GROQ_MODELS.map(model => () => callGroq(contents, model, instruction)),
    () => callGemini(contents, "gemini-flash-latest", instruction),
  ];
  for (const generate of providers) {
    try {
      return NextResponse.json({ answer: await generate() });
    } catch {
      if (req.signal.aborted) break;
    }
  }
  return NextResponse.json({ error: "Coach unavailable" }, { status: 503 });
}
