// Серверная функция: проверяет вход, дневной лимит и передаёт вопрос AI.
// Есть GEMINI_API_KEY: отвечает Gemini (у Google есть бесплатный лимит). Есть ANTHROPIC_API_KEY: отвечает Claude (платно).
// Ключи хранятся только в секретах Supabase, в браузер они не попадают.
import Anthropic from "npm:@anthropic-ai/sdk@1";
import { createClient } from "npm:@supabase/supabase-js@2";

const env = (k: string) => Deno.env.get(k) ?? "";
const secretKey = () => {
  try {
    const all = JSON.parse(env("SUPABASE_SECRET_KEYS"));
    return (all.default ?? Object.values(all)[0]) as string;
  } catch {
    return env("SUPABASE_SERVICE_ROLE_KEY");
  }
};
const admin = createClient(env("SUPABASE_URL"), secretKey(), { auth: { persistSession: false } });

const LIMIT = Number(env("AI_DAILY_LIMIT")) || 40; // вопросов на человека в день
const GEMINI = env("GEMINI_API_KEY");
const MODEL = env("AI_MODEL") || (GEMINI ? "gemini-3.5-flash-lite" : "claude-opus-5-6");
const SYSTEM = "You are the tutor inside a Spanish A1 learning website. Only help with learning Spanish. If a request is about anything else, say briefly that you only help with Spanish.";
const SITE = env("SITE_ORIGIN"); // например https://name.github.io

const cors = {
  "Access-Control-Allow-Origin": SITE || "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: cors });

async function askGemini(prompt: string) {
  const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
    method: "POST",
    headers: { "x-goog-api-key": GEMINI, "content-type": "application/json" },
    signal: AbortSignal.timeout(45000),
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM }] },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { maxOutputTokens: 8000 },
    }),
  });
  if (r.status === 429) return reply({ code: "rate_limited" }, 429);
  if (!r.ok) {
    console.error("gemini", r.status, (await r.text()).slice(0, 500));
    return reply({ code: "server" }, 502);
  }
  const d = await r.json(), parts: { text?: string; thought?: boolean }[] = d.candidates?.[0]?.content?.parts ?? [];
  const text = parts.map((p) => (p.thought ? "" : p.text ?? "")).join("");
  return text ? reply({ text }) : reply({ code: "refused" }, 422);
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return reply({ code: "bad_request" }, 405);

  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer /, "");
  const { data, error } = await admin.auth.getUser(token);
  if (error || !data.user) return reply({ code: "signed_out" }, 401);

  const body = await req.json().catch(() => null);
  const prompt = body?.prompt;
  if (typeof prompt !== "string" || !prompt.trim() || prompt.length > 12000) return reply({ code: "bad_request" }, 400);

  const take = await admin.rpc("ai_take", { uid: data.user.id, lim: LIMIT });
  if (take.error) return reply({ code: "server" }, 500);
  if (!take.data) return reply({ code: "daily_limit" }, 429);

  try {
    if (GEMINI) return await askGemini(prompt);
    const claude = new Anthropic({ apiKey: env("ANTHROPIC_API_KEY") });
    const msg = await claude.beta.messages.create({
      model: MODEL,
      max_tokens: 8000,
      output_config: { effort: "low" },
      // у Haiku нет запасной модели, поэтому параметр только для остальных
      ...(MODEL.includes("haiku") ? {} : { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" as const }),
      system: SYSTEM,
      messages: [{ role: "user", content: prompt }],
    });
    if (msg.stop_reason === "refusal") return reply({ code: "refused" }, 422);
    const text = msg.content.map((b) => (b.type === "text" ? b.text : "")).join("");
    return reply({ text });
  } catch (e) {
    if (e instanceof Anthropic.RateLimitError) return reply({ code: "rate_limited" }, 429);
    if (e instanceof Anthropic.APIError) console.error("claude", e.status, e.message);
    else console.error(e);
    return reply({ code: "server" }, 502);
  }
});
