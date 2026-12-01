import { NOTES_DATA, SITE_PROFILE, SITE_URL } from "@/lib/site-data";

export function GET(): Response {
  const sortedNotes = [...NOTES_DATA].sort((a, b) => b.dateISO.localeCompare(a.dateISO));

  const feed = {
    version: "https://jsonfeed.org/version/1.1",
    title: `${SITE_PROFILE.siteName} — Notes`,
    home_page_url: `${SITE_URL}/notes`,
    feed_url: `${SITE_URL}/notes/feed.json`,
    description: `Short posts on design, design systems, and building software by ${SITE_PROFILE.name}.`,
    language: "en",
    authors: [
      {
        name: SITE_PROFILE.name,
        url: SITE_URL,
      },
    ],
    items: sortedNotes.map((note) => {
      const url = `${SITE_URL}${note.href}`;
      return {
        id: url,
        url,
        title: note.title,
        summary: note.snippet,
        content_text: note.markdownBody,
        date_published: `${note.dateISO}T00:00:00Z`,
        authors: [
          {
            name: SITE_PROFILE.name,
            url: SITE_URL,
          },
        ],
      };
    }),
  };

  return new Response(`${JSON.stringify(feed, null, 2)}\n`, {
    status: 200,
    headers: {
      "Content-Type": "application/feed+json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
