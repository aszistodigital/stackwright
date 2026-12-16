// StackBot's server side. The Groq key is read here and never reaches the browser.
import { SYSTEM_PROMPT } from './_prompt.js';

// Groq retires models from time to time. Set GROQ_MODEL in Vercel to switch without a code change.
const MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-120b';
const MAX_MESSAGES = 16;
const MAX_CHARS = 2000;

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

// Only the site itself may call this, so the endpoint isn't an open proxy for other pages.
const sameOrigin = (request) => {
  const origin = request.headers.get('origin');
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  try {
    return !!origin && new URL(origin).host === host;
  } catch {
    return false;
  }
};

export async function POST(request) {
  if (!sameOrigin(request)) return json(403, { error: 'Forbidden' });

  // VITE_GROQ_API_KEY is the old variable name. Remove this fallback once GROQ_API_KEY is set in Vercel.
  const key = process.env.GROQ_API_KEY || process.env.VITE_GROQ_API_KEY;
  if (!key) return json(503, { error: 'Chat is not configured' });

  let body;
  try {
    body = await request.json();
  } catch {
    return json(400, { error: 'Invalid JSON' });
  }

  const messages = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string')
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  if (messages.at(-1)?.role !== 'user') return json(400, { error: 'A user message is required' });

  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
        temperature: 0.65,
        max_completion_tokens: 1200,
        reasoning_effort: 'low',
        include_reasoning: false,
      }),
      signal: AbortSignal.timeout(25000),
    });
    if (!res.ok) {
      console.error('Groq error', res.status, (await res.text()).slice(0, 300));
      return json(502, { error: 'Upstream error' });
    }
    const reply = (await res.json())?.choices?.[0]?.message?.content;
    // House style: no em dashes, even when the model slips one in.
    return reply ? json(200, { reply: reply.replace(/\s*\u2014\s*/g, ', ') }) : json(502, { error: 'Empty reply' });
  } catch (err) {
    console.error('Chat failed', err?.name);
    return json(504, { error: 'Chat timed out' });
  }
}
