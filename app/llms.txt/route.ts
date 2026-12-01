import { PLAYGROUND_EXPERIMENTS } from "@/app/playground/experiments";
import { AGENT_SPECS } from "@/components/design-system/agent-specs";
import { NOTES_DATA, SITE_NAV, SITE_PROFILE, SITE_URL } from "@/lib/site-data";

export function GET(): Response {
  const corePagesLines = SITE_NAV.map(
    (item) => `- [${item.label}](${SITE_URL}${item.href === "/" ? "" : item.href}): ${item.description}`,
  );
  corePagesLines.push(
    `- [Playground](${SITE_URL}/playground): Interactive web experiments (${PLAYGROUND_EXPERIMENTS.map((e) => e.title).join(", ")})`,
  );

  const notesLines = NOTES_DATA.map(
    (note) => `- [${note.title}](${SITE_URL}${note.href}) (${note.dateISO}): ${note.snippet}`,
  );

  const agentResourceLines = [
    `- [Full LLM Context](${SITE_URL}/llms-full.txt): Complete single-file dump of profile, work, projects, skills, notes, AGENTS.md, and all design system specs`,
    `- [AGENTS.md](${SITE_URL}/AGENTS.md): Engineering standards, editorial restraint rules, and anti-slop guidelines`,
    `- [Design System Overview (Markdown)](${SITE_URL}/design-system.md): Machine-readable design system overview and token rules`,
    `- [Skills Index (JSON)](${SITE_URL}/skills/index.json): Structured index of agent skills and install commands`,
    `- [compound-design Skill](${SITE_URL}/skills/compound-design/SKILL.md): Full SKILL.md instructions for extracting and compounding design rules`,
    `- [Design System Specs API](${SITE_URL}/api/specs): JSON index of all component and foundation specifications`,
    `- [MCP Endpoint](${SITE_URL}/api/mcp): Model Context Protocol server endpoint for querying kohl.design`,
    `- [MCP Discovery Manifest](${SITE_URL}/.well-known/mcp.json): Well-known MCP metadata and server capabilities`,
    `- [shadcn Registry Index](${SITE_URL}/r/index.json): Installable component registry for shadcn/ui`,
    `- [Notes RSS Feed](${SITE_URL}/notes/feed.xml): RSS 2.0 syndication feed for notes`,
    `- [Notes JSON Feed](${SITE_URL}/notes/feed.json): JSON Feed 1.1 syndication feed for notes`,
  ];

  const specLines = Object.values(AGENT_SPECS).map(
    (spec) =>
      `- [${spec.title}](${SITE_URL}${spec.path}) ([spec JSON](${SITE_URL}/api/specs/${spec.id})): ${spec.summary}`,
  );

  const content = [
    `# ${SITE_PROFILE.siteName} — ${SITE_PROFILE.name}`,
    "",
    `> ${SITE_PROFILE.summary} ${SITE_PROFILE.tagline}`,
    "",
    `All primary pages support clean Markdown output via content negotiation (\`Accept: text/markdown\`) or by appending \`.md\` to the page path (for example, \`${SITE_URL}/about.md\` or \`${SITE_URL}/notes/compound-design.md\`).`,
    "",
    "## Core Pages",
    "",
    ...corePagesLines,
    "",
    "## Writing & Notes",
    "",
    ...notesLines,
    "",
    "## Agent Resources",
    "",
    ...agentResourceLines,
    "",
    "## Design System Specs",
    "",
    ...specLines,
    "",
  ].join("\n");

  return new Response(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
