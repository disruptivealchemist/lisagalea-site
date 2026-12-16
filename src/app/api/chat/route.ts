import { ZIGGYZAP_SYSTEM_PROMPT } from "@/lib/ziggyzap/persona";
import { posts } from "@/lib/data/posts";
import { checkRateLimit, getClientIp } from "@/lib/ratelimit";

const catalogue = posts.map(p => `- [${p.title}](/blog/${p.slug}) — ${p.excerpt}`).join("\n");
const configured = process.env.OPENROUTER_MODEL?.trim();
const model = !configured || configured === "anthropic/claude-haiku-4-5-20251001"
  ? "meta/muse-ember-1.1:free" : configured;

function guide(query: string) {
  const words = new Set(query.toLowerCase().match(/[a-z]{4,}/g) ?? []);
  const matches = posts.map(post => {
    const terms = (post.title + " " + post.category + " " + post.slug).toLowerCase().split(/[^a-z]+/);
    return {post, score: terms.filter(w => words.has(w) && !["your","from","what","with","that","this"].includes(w)).length};
  }).sort((a,b) => b.score-a.score);
  const { post, score } = matches[0];
  const link = score ? `Try [${post.title}](/blog/${post.slug}). ${post.excerpt}`
    : /contact|book|speak|enquir/i.test(query) ? "You can [contact Lisa](/contact) about a talk or a project."
    : "Explore [Lisa’s workshops and consulting](/services), [browse the articles](/blog) or [contact Lisa](/contact).";
  return new Response("Live AI is unavailable. Here’s a suggestion from the site guide.\n\n" + link, {
    headers: { "Cache-Control": "no-store", "X-Ziggy-Mode": "guide" }
  });
}

export async function POST(req: Request) {
  if (!checkRateLimit("chat:" + getClientIp(req), 20, 60000).allowed)
    return new Response("Please pause for a minute.", {status:429, headers:{"Retry-After":"60"}});
  const body = await req.json().catch(() => null);
  const messages = body?.messages;
  if (!Array.isArray(messages) || !messages.length || messages.length > 20 ||
      messages.at(-1)?.role !== "user" ||
      messages.some(m => !["assistant","user"].includes(m?.role) || typeof m.content !== "string" ||
        !m.content.trim() || m.content.length > (m.role === "user" ? 1500 : 6000) ||
        (m.role === "user" && m.content.includes("@"))))
    return new Response("Use a short question without an email address.", {status:400});
  const history = messages.map(({role,content}) => ({role,content}));
  const query = messages[messages.length - 1].content;
  const key = process.env.OPENROUTER_API_KEY?.trim();
  if (!key) return guide(query);
  // Limit the whole request, including the response body. A provider can send
  // a successful stream header and then stall or return no visible answer.
  const signal = AbortSignal.any([req.signal, AbortSignal.timeout(23000)]);
  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST", signal, cache: "no-store",
      headers: { Authorization: "Bearer " + key, "Content-Type": "application/json" },
      body: JSON.stringify({
        model, max_tokens: 2600, temperature: 0.55, stream: false,
        provider: { data_collection: "deny" },
        ...(model === "meta/muse-ember-1.1:free" ? {reasoning:{effort:"low",exclude:true}} : {}),
        messages: [{role:"system",content:ZIGGYZAP_SYSTEM_PROMPT +
          "\nOnly recommend articles from this catalogue. Link to the relative paths shown. Never ask for an email address, claim to have sent mail or score a quiz. Direct people to Take the quiz.\n" + catalogue}, ...history]
      })
    });
    if (!response.ok) {
      console.warn("Ziggy provider unavailable", response.status);
      return guide(query);
    }
    const result = await response.json();
    const choice = result?.choices?.[0];
    const answer = choice?.message?.content;
    if (choice?.finish_reason !== "stop" || typeof answer !== "string" || !answer.trim()) {
      console.warn("Ziggy incomplete response");
      return guide(query);
    }
    return new Response(answer.trim(), {headers:{"Content-Type":"text/plain; charset=utf-8",
      "Cache-Control":"no-store","X-Ziggy-Mode":"ai"}});
  } catch {
    console.warn("Ziggy provider unavailable", signal.aborted ? "cancelled or timed out" : "network or decoding");
    return guide(query);
  }
}
