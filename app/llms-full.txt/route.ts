import fs from "fs";
import path from "path";
import { PLAYGROUND_EXPERIMENTS } from "@/app/playground/experiments";
import { AGENT_SPECS } from "@/components/design-system/agent-specs";
import {
  CAREER_SUMMARY,
  NOTES_DATA,
  PROJECTS_DATA,
  SELECTED_WORK,
  SITE_PROFILE,
  SITE_URL,
  SKILLS_DATA,
} from "@/lib/site-data";

function readAgentsMd(): string {
  try {
    return fs.readFileSync(path.join(process.cwd(), "AGENTS.md"), "utf8").trim();
  } catch {
    return "# AGENTS.md\n\nAGENTS.md was not available at runtime.";
  }
}

export function GET(): Response {
  const sections: string[] = [];

  // 1. Profile, bio, colophon, links
  sections.push(
    [
      `# ${SITE_PROFILE.siteName} — ${SITE_PROFILE.name} (Full Context)`,
      "",
      `> ${SITE_PROFILE.summary}`,
      "",
      `- **Name:** ${SITE_PROFILE.name}`,
      `- **Title:** ${SITE_PROFILE.title}`,
      `- **Location:** ${SITE_PROFILE.location}`,
      `- **Tagline:** ${SITE_PROFILE.tagline}`,
      "",
      "## Bio",
      "",
      ...SITE_PROFILE.bio.map((paragraph) => `${paragraph}\n`),
      "## Colophon",
      "",
      `- **Typography:** ${SITE_PROFILE.colophon.typography}`,
      `- **Theme:** ${SITE_PROFILE.colophon.theme}`,
      `- **Stack:** ${SITE_PROFILE.colophon.stack}`,
      "",
      "## Links",
      "",
      `- Website: ${SITE_PROFILE.links.website}`,
      `- LinkedIn: ${SITE_PROFILE.links.linkedin}`,
      `- GitHub: ${SITE_PROFILE.links.github}`,
      `- Skills Repo: ${SITE_PROFILE.links.skillsRepo}`,
      `- Design System: ${SITE_PROFILE.links.designSystem}`,
      `- shadcn Registry: ${SITE_PROFILE.links.registry}`,
    ].join("\n"),
  );

  // 2. Work highlights & career timeline
  const workLines = [
    "## Selected Work",
    "",
    ...SELECTED_WORK.flatMap((item) => {
      const lines = [`### ${item.title}`, `*${item.context}*`, "", item.summary];
      if (item.outcome) {
        lines.push("", `**Outcome:** ${item.outcome}`);
      }
      lines.push("");
      return lines;
    }),
    "## Career Timeline",
    "",
    ...CAREER_SUMMARY.flatMap((entry) => {
      const header = entry.totalDuration
        ? `### ${entry.company} — ${entry.location} (${entry.totalDuration})`
        : `### ${entry.company} — ${entry.location}`;
      const lines = [header];
      if (entry.overview) {
        lines.push("", entry.overview);
      }
      for (const role of entry.roles) {
        const meta = [role.period, role.type, role.isCurrent ? "Current" : undefined]
          .filter(Boolean)
          .join(" · ");
        lines.push("", `- **${role.title}** (${meta}): ${role.description}`);
      }
      lines.push("");
      return lines;
    }),
  ];
  sections.push(workLines.join("\n").trim());

  // 3. Projects & Playground experiments
  const projectLines = [
    "## Projects",
    "",
    ...PROJECTS_DATA.map(
      (project) =>
        `- **${project.title}** (${project.meta}) — ${project.description} (${SITE_URL}${project.href === "/" ? "" : project.href})`,
    ),
    "",
    "## Playground Experiments",
    "",
    ...PLAYGROUND_EXPERIMENTS.map(
      (experiment) =>
        `- **${experiment.title}** (${experiment.status}) — ${experiment.summary} (${SITE_URL}${experiment.href})`,
    ),
  ];
  sections.push(projectLines.join("\n"));

  // 4. Skills index
  const skillLines = [
    "## Agent Skills",
    "",
    ...SKILLS_DATA.map((skill) => {
      const parts = [`- **${skill.name}**`];
      if (skill.authored) parts.push("(authored by Henrik Kohl)");
      parts.push(`— ${skill.description}`);
      parts.push(`URL: ${skill.href}`);
      if (skill.installCommand) parts.push(`| Install: \`${skill.installCommand}\``);
      if (skill.rawUrl) parts.push(`| Raw SKILL.md: ${skill.rawUrl}`);
      return parts.join(" ");
    }),
  ];
  sections.push(skillLines.join("\n"));

  // 5. Full markdown of all notes
  const notesLines = [
    "## Notes & Writing",
    "",
    ...NOTES_DATA.flatMap((note) => [
      `### ${note.title}`,
      `- URL: ${SITE_URL}${note.href}`,
      `- Date: ${note.dateISO} (${note.displayDate})`,
      `- Reading Time: ${note.readingTime}`,
      "",
      note.markdownBody,
      "",
    ]),
  ];
  sections.push(notesLines.join("\n").trim());

  // 6. Repo AGENTS.md
  sections.push(["## Repository AGENTS.md", "", readAgentsMd()].join("\n"));

  // 7. All Design System Agent Specs rawMarkdown
  const specDocs = Object.values(AGENT_SPECS).map((spec) =>
    [
      `<!-- Spec: ${spec.id} | Path: ${SITE_URL}${spec.path} | API: ${SITE_URL}/api/specs/${spec.id} -->`,
      spec.rawMarkdown.trim(),
    ].join("\n\n"),
  );
  sections.push(["## Design System Specifications", "", ...specDocs].join("\n\n---\n\n"));

  const body = `${sections.join("\n\n---\n\n")}\n`;

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
