import { NOTES_DATA, SITE_PROFILE, SITE_URL } from "@/lib/site-data";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET(): Response {
  const sortedNotes = [...NOTES_DATA].sort((a, b) => b.dateISO.localeCompare(a.dateISO));
  const lastBuildDate = sortedNotes[0]
    ? new Date(`${sortedNotes[0].dateISO}T00:00:00Z`).toUTCString()
    : new Date().toUTCString();

  const itemsXml = sortedNotes
    .map((note) => {
      const url = `${SITE_URL}${note.href}`;
      const pubDate = new Date(`${note.dateISO}T00:00:00Z`).toUTCString();
      const description = `${note.snippet}\n\n${note.markdownBody}`;

      return [
        "    <item>",
        `      <title>${escapeXml(note.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <pubDate>${escapeXml(pubDate)}</pubDate>`,
        `      <description>${escapeXml(description)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(`${SITE_PROFILE.siteName} — Notes`)}</title>`,
    `    <link>${escapeXml(`${SITE_URL}/notes`)}</link>`,
    `    <description>${escapeXml(`Short posts on design, design systems, and building software by ${SITE_PROFILE.name}.`)}</description>`,
    "    <language>en</language>",
    `    <lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(`${SITE_URL}/notes/feed.xml`)}" rel="self" type="application/rss+xml" />`,
    itemsXml,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  return new Response(xml, {
    status: 200,
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
