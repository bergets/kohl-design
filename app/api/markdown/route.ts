import { NextRequest, NextResponse } from "next/server";
import {
  AGENT_SPECS,
  getAgentSpec,
} from "@/components/design-system/agent-specs";
import { PLAYGROUND_EXPERIMENTS } from "@/app/playground/experiments";
import {
  CAREER_SUMMARY,
  NOTES_DATA,
  PROJECTS_DATA,
  SELECTED_WORK,
  SITE_NAV,
  SITE_PROFILE,
  SITE_URL,
  SKILLS_DATA,
} from "@/lib/site-data";

function normalizePath(rawPath: string | null): string {
  if (!rawPath) return "/";
  let clean = rawPath.trim();
  if (!clean.startsWith("/")) {
    clean = `/${clean}`;
  }
  if (clean.length > 1 && clean.endsWith("/")) {
    clean = clean.slice(0, -1);
  }
  if (clean === "/index" || clean === "/index.md") {
    return "/";
  }
  if (clean.endsWith(".md")) {
    clean = clean.slice(0, -3) || "/";
  }
  return clean;
}

function renderHome(): string {
  const lines: string[] = [
    `# ${SITE_PROFILE.name} — ${SITE_PROFILE.siteName}`,
    "",
    `> ${SITE_PROFILE.tagline}`,
    "",
    SITE_PROFILE.summary,
    "",
    `- **Role:** ${SITE_PROFILE.title}`,
    `- **Location:** ${SITE_PROFILE.location}`,
    `- **Website:** ${SITE_URL}`,
    "",
    "## Directory",
    "",
    ...SITE_NAV.map(
      (item) => `- [${item.label}](${SITE_URL}${item.href}) — ${item.description}`
    ),
    "",
    "## Machine-Readable Endpoints",
    "",
    `- [llms.txt](${SITE_URL}/llms.txt) — Concise site index for LLMs`,
    `- [AGENTS.md](${SITE_URL}/AGENTS.md) — Kohl Design engineering rules and anti-slop standards`,
    `- [design-system.md](${SITE_URL}/design-system.md) — Full design system reference`,
    `- [Specs API](${SITE_URL}/api/specs) — JSON/Markdown index of design system specs & registry`,
    `- [MCP Endpoint](${SITE_URL}/api/mcp) — Model Context Protocol endpoint`,
    `- [shadcn Registry](${SITE_URL}/r/index.json) — Installable UI component registry`,
    "",
  ];
  return lines.join("\n");
}

function renderAbout(): string {
  const lines: string[] = [
    `# About ${SITE_PROFILE.name}`,
    "",
    ...SITE_PROFILE.bio.flatMap((paragraph) => [paragraph, ""]),
    "## Colophon",
    "",
    `- **Typography:** ${SITE_PROFILE.colophon.typography}`,
    `- **Theme:** ${SITE_PROFILE.colophon.theme}`,
    `- **Stack:** ${SITE_PROFILE.colophon.stack}`,
    "",
    "## Links",
    "",
    `- **Website:** ${SITE_PROFILE.links.website}`,
    `- **LinkedIn:** ${SITE_PROFILE.links.linkedin}`,
    `- **GitHub:** ${SITE_PROFILE.links.github}`,
    `- **Skills Repo:** ${SITE_PROFILE.links.skillsRepo}`,
    `- **Design System:** ${SITE_PROFILE.links.designSystem}`,
    `- **Component Registry:** ${SITE_PROFILE.links.registry}`,
    "",
  ];
  return lines.join("\n");
}

function renderWork(): string {
  const lines: string[] = [
    "# Work",
    "",
    "## Selected Work",
    "",
  ];

  for (const item of SELECTED_WORK) {
    lines.push(`### ${item.title}`);
    lines.push(`*${item.context}*`);
    lines.push("");
    lines.push(item.summary);
    if (item.outcome) {
      lines.push("");
      lines.push(`**Outcome:** ${item.outcome}`);
    }
    lines.push("");
  }

  lines.push("## Career Timeline", "");

  for (const entry of CAREER_SUMMARY) {
    const duration = entry.totalDuration ? ` (${entry.totalDuration})` : "";
    lines.push(`### ${entry.company} — ${entry.location}${duration}`);
    if (entry.overview) {
      lines.push(entry.overview);
    }
    lines.push("");
    for (const role of entry.roles) {
      const meta = [role.period, role.type].filter(Boolean).join(" · ");
      lines.push(`- **${role.title}** (${meta}): ${role.description}`);
    }
    lines.push("");
  }

  return lines.join("\n");
}

function renderProjects(isPlayground: boolean): string {
  const lines: string[] = [
    isPlayground ? "# Playground & Projects" : "# Projects",
    "",
    "## Projects",
    "",
  ];

  for (const project of PROJECTS_DATA) {
    const fullUrl = project.href.startsWith("http")
      ? project.href
      : `${SITE_URL}${project.href}`;
    lines.push(`- **[${project.title}](${fullUrl})** (${project.meta}) — ${project.description}`);
  }

  lines.push("", "## Playground Experiments", "");

  for (const experiment of PLAYGROUND_EXPERIMENTS) {
    lines.push(
      `- **[${experiment.title}](${SITE_URL}${experiment.href})** (${experiment.status}) — ${experiment.summary}`
    );
  }

  lines.push("");
  return lines.join("\n");
}

function renderSkills(): string {
  const lines: string[] = [
    "# Skills",
    "",
    "Prompts, rules, and workflows used when building interfaces with coding agents.",
    "",
  ];

  for (const skill of SKILLS_DATA) {
    const badge = skill.authored ? " *(authored)*" : "";
    lines.push(`## ${skill.name}${badge}`);
    lines.push("");
    lines.push(skill.description);
    lines.push("");
    lines.push(`- **Link:** ${skill.href}`);
    if (skill.installCommand) {
      lines.push(`- **Install:** \`${skill.installCommand}\``);
    }
    if (skill.rawUrl) {
      lines.push(`- **Raw SKILL.md:** ${skill.rawUrl}`);
    }
    lines.push("");
  }

  return lines.join("\n");
}

function renderNotesIndex(): string {
  const lines: string[] = [
    "# Notes",
    "",
    "Short posts on design, design systems, and building software with coding agents.",
    "",
  ];

  for (const note of NOTES_DATA) {
    lines.push(`## [${note.title}](${SITE_URL}${note.href})`);
    lines.push(`*${note.displayDate} · ${note.readingTime}*`);
    lines.push("");
    lines.push(note.snippet);
    lines.push("");
    lines.push(`- Markdown: ${SITE_URL}${note.href}.md`);
    lines.push("");
  }

  return lines.join("\n");
}

function renderNote(slug: string): string | null {
  const note = NOTES_DATA.find((entry) => entry.slug === slug);
  if (!note) return null;

  return [
    `# ${note.title}`,
    "",
    `*${note.displayDate} · ${note.readingTime}*`,
    "",
    note.markdownBody,
    "",
  ].join("\n");
}

function renderDesignSystem(normalizedPath: string): string {
  if (AGENT_SPECS[normalizedPath]) {
    return AGENT_SPECS[normalizedPath].rawMarkdown;
  }
  const slug = normalizedPath.replace(/^\/design-system\/?/, "");
  if (slug) {
    const byId = Object.values(AGENT_SPECS).find((spec) => spec.id === slug);
    if (byId) {
      return byId.rawMarkdown;
    }
  }
  return getAgentSpec(normalizedPath).rawMarkdown;
}

export async function GET(request: NextRequest) {
  const normalizedPath = normalizePath(
    request.headers.get("x-markdown-path") ??
      request.nextUrl.searchParams.get("path")
  );

  let markdown: string | null = null;

  if (normalizedPath === "/") {
    markdown = renderHome();
  } else if (normalizedPath === "/about") {
    markdown = renderAbout();
  } else if (normalizedPath === "/work") {
    markdown = renderWork();
  } else if (normalizedPath === "/projects") {
    markdown = renderProjects(false);
  } else if (normalizedPath === "/playground") {
    markdown = renderProjects(true);
  } else if (normalizedPath === "/skills") {
    markdown = renderSkills();
  } else if (normalizedPath === "/notes") {
    markdown = renderNotesIndex();
  } else if (normalizedPath.startsWith("/notes/")) {
    const slug = normalizedPath.slice("/notes/".length);
    markdown = slug && !slug.includes("/") ? renderNote(slug) : null;
  } else if (
    normalizedPath === "/design-system" ||
    normalizedPath.startsWith("/design-system/")
  ) {
    markdown = renderDesignSystem(normalizedPath);
  }

  if (markdown === null) {
    return new NextResponse(
      `# 404 Not Found\n\nNo Markdown representation is available for \`${normalizedPath}\`.\n`,
      {
        status: 404,
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          Vary: "Accept",
        },
      }
    );
  }

  return new NextResponse(markdown, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      Vary: "Accept",
    },
  });
}
