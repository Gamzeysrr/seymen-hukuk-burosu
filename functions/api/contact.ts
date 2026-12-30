// Cloudflare Pages serves this at /api/contact; the static export has no Next.js server.
import { handleContact } from "../../src/lib/contact";

export function onRequestPost({ request, env }: { request: Request; env: Record<string, string | undefined> }) {
  return handleContact(request, env);
}
