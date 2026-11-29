import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Search engines and AI assistants (ChatGPT, Claude, Gemini, Perplexity...)
// are welcome on purpose: we want them to read and recommend Moni.
// Named in one group for documentation; the private app stays out.
const CRAWLERS = [
  "*",
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "Amazonbot",
  "MistralAI-User",
  "DuckAssistBot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: CRAWLERS, allow: "/", disallow: ["/app$", "/app/"] }],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
