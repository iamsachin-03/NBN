/**
 * Optional LLM rewriter for any OpenAI-compatible chat endpoint. Off unless NEWSROOM_LLM_URL, NEWSROOM_LLM_KEY
 * and NEWSROOM_LLM_MODEL are set; every output still has to pass the grounding check before it is used.
 */

export type RewriteTask = "kids";

export type Rewriter = { model: string; rewrite: (task: RewriteTask, text: string, language: "hi" | "en") => Promise<string | null> };

const INSTRUCTIONS: Record<RewriteTask, string> = {
  kids: "Rewrite this news for a 10-year-old in 2–3 very short sentences. Use simple words.",
};

const RULES =
  "Use only facts, names and numbers that appear in the text. Do not add anything, do not guess, do not give opinions. " +
  "Reply with the rewritten text only.";

const TIMEOUT_MS = 20_000;

export function configuredRewriter(): Rewriter | null {
  const url = process.env.NEWSROOM_LLM_URL;
  const key = process.env.NEWSROOM_LLM_KEY;
  const model = process.env.NEWSROOM_LLM_MODEL;
  if (!url || !key || !model) return null;

  return {
    model,
    async rewrite(task, text, language) {
      try {
        const res = await fetch(`${url.replace(/\/$/, "")}/chat/completions`, {
          method: "POST",
          headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
          body: JSON.stringify({
            model,
            temperature: 0,
            messages: [
              { role: "system", content: `${INSTRUCTIONS[task]} Write in ${language === "hi" ? "Hindi" : "English"}. ${RULES}` },
              { role: "user", content: text },
            ],
          }),
          signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        if (!res.ok) return null;
        const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
        return data.choices?.[0]?.message?.content?.trim() || null;
      } catch {
        return null;
      }
    },
  };
}
