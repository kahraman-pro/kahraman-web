import { llmsTxt } from "@/lib/markdown";

// Built from the same content as the pages, so it never goes out of date.
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
