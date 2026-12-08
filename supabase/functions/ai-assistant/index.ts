// Authenticated AI endpoint. Deploy with Supabase CLI after setting OPENAI_API_KEY.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const allowedOrigins = new Set([
  "https://fh984302-alt.github.io",
  "http://localhost:8000",
  "http://127.0.0.1:8000",
]);
function corsHeadersFor(origin: string | null) {
  const allowedOrigin = origin && allowedOrigins.has(origin) ? origin : "https://fh984302-alt.github.io";
  return {
    "Access-Control-Allow-Origin": allowedOrigin,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

Deno.serve(async (req: Request) => {
  const corsHeaders = corsHeadersFor(req.headers.get("Origin"));
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return Response.json({ error: "Method not allowed" }, { status: 405, headers: corsHeaders });
  const origin = req.headers.get("Origin");
  if (origin && !allowedOrigins.has(origin)) return Response.json({ error: "This origin is not allowed." }, { status: 403, headers: corsHeaders });

  const json = (body: unknown, status = 200) => Response.json(body, { status, headers: corsHeaders });
  const authHeader = req.headers.get("Authorization") || "";
  const token = authHeader.replace(/^Bearer\s+/i, "");
  if (!token) return json({ error: "Sign in is required." }, 401);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const publishableKey = Deno.env.get("SUPABASE_ANON_KEY") || Deno.env.get("SUPABASE_PUBLISHABLE_KEY");
  const openAiKey = Deno.env.get("OPENAI_API_KEY");
  const model = Deno.env.get("OPENAI_MODEL") || "gpt-4o-mini";
  if (!supabaseUrl || !publishableKey) return json({ error: "Supabase function environment is incomplete." }, 500);
  if (!openAiKey) return json({ error: "AI service is not configured yet." }, 503);

  const supabase = createClient(supabaseUrl, publishableKey, { global: { headers: { Authorization: `Bearer ${token}` } } });
  const { data: userData, error: userError } = await supabase.auth.getUser(token);
  if (userError || !userData.user) return json({ error: "Your session is invalid. Please sign in again." }, 401);

  let body: { prompt?: string; mode?: string };
  try { body = await req.json(); } catch { return json({ error: "Invalid JSON request." }, 400); }
  const prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";
  if (!prompt || prompt.length > 6000) return json({ error: "Enter a prompt up to 6,000 characters." }, 400);
  const mode = body.mode === "notes" ? "notes" : "idea";
  const { data: allowed, error: quotaError } = await supabase.rpc("consume_ai_quota");
  if (quotaError) return json({ error: "Could not check AI usage. Please try again later." }, 503);
  if (!allowed) return json({ error: "Your free AI allowance of 20 requests per UTC day has been used. Please try again tomorrow." }, 429);

  const systemPrompt = mode === "notes"
    ? "You are Takhleeq Studio's study and project notes assistant. Organize the user's notes into a concise title, key concepts, a text mind map, and 5 review flashcards. Be accurate, age-appropriate, and say when information is uncertain. Do not invent facts."
    : "You are Ask Takhleeq, the helpful assistant inside Takhleeq Studio. Answer the user's question clearly and accurately. Help with learning, explanations, brainstorming, writing, and project planning. Be concise, age-appropriate, respectful, and honest about uncertainty. Never claim to access the user's device, files, account, or live data unless the user explicitly provides it. For project ideas, offer practical next steps.";

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Authorization": `Bearer ${openAiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        messages: [{ role: "system", content: systemPrompt }, { role: "user", content: prompt }],
        temperature: 0.4,
        max_tokens: 1200,
      }),
    });
    if (!response.ok) {
      const detail = await response.text();
      console.error("AI provider error", response.status, detail.slice(0, 500));
      return json({ error: response.status === 429 ? "AI service is busy. Please try later." : "AI service could not complete this request." }, 502);
    }
    const result = await response.json();
    const output = result.choices?.[0]?.message?.content;
    if (typeof output !== "string" || !output.trim()) return json({ error: "AI returned an empty response." }, 502);
    return json({ result: output.trim(), remainingNote: "Daily free allowance is limited to 20 requests." });
  } catch (error) {
    console.error("AI request failed", error);
    return json({ error: "Could not reach the AI service. Please try again." }, 502);
  }
});
