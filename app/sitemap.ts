import fs from "fs";
import path from "path";
import type { MetadataRoute } from "next";
import { PLAYGROUND_EXPERIMENTS } from "@/app/playground/experiments";
import { AGENT_SPECS } from "@/components/design-system/agent-specs";
import { NOTES_DATA, SITE_URL } from "@/lib/site-data";

function getDesignSystemRoutes(): string[] {
  const routes = new Set<string>(Object.keys(AGENT_SPECS));

  try {
    const dsDir = path.join(process.cwd(), "app", "design-system");
    const entries = fs.readdirSync(dsDir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory() && !entry.name.startsWith("_") && !entry.name.startsWith("(")) {
        routes.add(`/design-system/${entry.name}`);
      }
    }
  } catch {
    // Fallback to AGENT_SPECS keys if filesystem inspection is unavailable.
  }

  return Array.from(routes).sort();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const seen = new Set<string>();
  const entries: MetadataRoute.Sitemap = [];

  const addEntry = (
    routePath: string,
    options: {
      lastModified?: Date;
      changeFrequency?: MetadataRoute.Sitemap[number]["changeFrequency"];
      priority?: number;
    } = {},
  ) => {
    const normalized = routePath.startsWith("/") ? routePath : `/${routePath}`;
    if (seen.has(normalized)) return;
    seen.add(normalized);

    entries.push({
      url: `${SITE_URL}${normalized === "/" ? "" : normalized}`,
      lastModified: options.lastModified ?? now,
      changeFrequency: options.changeFrequency,
      priority: options.priority,
    });
  };

  const coreRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/work", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/projects", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/skills", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/notes", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/playground", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/design-system", priority: 0.9, changeFrequency: "weekly" as const },
  ];

  for (const route of coreRoutes) {
    addEntry(route.path, {
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    });
  }

  for (const note of NOTES_DATA) {
    addEntry(note.href, {
      lastModified: new Date(`${note.dateISO}T00:00:00Z`),
      changeFrequency: "monthly",
      priority: 0.8,
    });
  }

  for (const experiment of PLAYGROUND_EXPERIMENTS) {
    addEntry(experiment.href, {
      changeFrequency: "monthly",
      priority: 0.6,
    });
  }

  for (const dsRoute of getDesignSystemRoutes()) {
    addEntry(dsRoute, {
      changeFrequency: "weekly",
      priority: dsRoute === "/design-system" ? 0.9 : 0.7,
    });
  }

  const agentResourceRoutes = [
    "/llms.txt",
    "/llms-full.txt",
    "/AGENTS.md",
    "/design-system.md",
    "/skills/compound-design/SKILL.md",
  ];

  for (const resourceRoute of agentResourceRoutes) {
    addEntry(resourceRoute, {
      changeFrequency: "weekly",
      priority: 0.6,
    });
  }

  return entries;
}
