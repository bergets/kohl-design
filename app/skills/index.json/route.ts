import { SITE_URL, SKILLS_DATA } from "@/lib/site-data";

export function GET() {
  const payload = {
    site: SITE_URL,
    updated: "2026-12-01",
    skills: SKILLS_DATA,
  };

  return new Response(JSON.stringify(payload, null, 2), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
