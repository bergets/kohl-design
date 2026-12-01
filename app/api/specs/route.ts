import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { AGENT_SPECS } from "@/components/design-system/agent-specs";
import { SITE_URL } from "@/lib/site-data";

interface RegistryIndexItem {
  name: string;
  type: string;
  title?: string;
  description?: string;
  dependencies?: string[];
  registryDependencies?: string[];
}

interface SpecIndexEntry {
  id: string;
  path: string;
  title: string;
  category: string;
  summary: string;
  installCommand: string | null;
  registryUrl: string | null;
  jsonUrl: string;
  markdownUrl: string;
}

function wantsMarkdown(request: NextRequest): boolean {
  const format = request.nextUrl.searchParams.get("format")?.toLowerCase();
  if (format === "md" || format === "markdown") {
    return true;
  }
  const accept = request.headers.get("accept")?.toLowerCase() ?? "";
  return accept.includes("text/markdown");
}

async function readRegistryIndex(): Promise<RegistryIndexItem[]> {
  try {
    const filePath = path.join(process.cwd(), "public", "r", "index.json");
    const raw = await readFile(filePath, "utf8");
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as RegistryIndexItem[]) : [];
  } catch {
    return [];
  }
}

function renderSpecsMarkdown(
  specs: SpecIndexEntry[],
  registry: RegistryIndexItem[]
): string {
  const lines: string[] = [
    "# Kohl Design — Specifications & Registry Index",
    "",
    `Canonical site: ${SITE_URL}`,
    "",
    "## Design System Specs",
    "",
    "| ID | Category | Title | Path | JSON | Markdown |",
    "| --- | --- | --- | --- | --- | --- |",
  ];

  for (const spec of specs) {
    lines.push(
      `| \`${spec.id}\` | ${spec.category} | ${spec.title} | \`${spec.path}\` | [JSON](${spec.jsonUrl}) | [Markdown](${spec.markdownUrl}) |`
    );
  }

  if (registry.length > 0) {
    lines.push(
      "",
      "## shadcn Registry Items",
      "",
      `Manifest: ${SITE_URL}/r/index.json`,
      "",
      "| Name | Type | Description | Install |",
      "| --- | --- | --- | --- |"
    );

    for (const item of registry) {
      const desc = (item.description ?? "").replace(/\|/g, "\\|");
      lines.push(
        `| \`${item.name}\` | \`${item.type}\` | ${desc} | \`npx shadcn@latest add ${SITE_URL}/r/${item.name}.json\` |`
      );
    }
  }

  lines.push("");
  return lines.join("\n");
}

export async function GET(request: NextRequest) {
  const specs: SpecIndexEntry[] = Object.values(AGENT_SPECS).map((spec) => ({
    id: spec.id,
    path: spec.path,
    title: spec.title,
    category: spec.category,
    summary: spec.summary,
    installCommand: spec.installCommand ?? null,
    registryUrl: spec.registryUrl ?? null,
    jsonUrl: `${SITE_URL}/api/specs/${spec.id}`,
    markdownUrl: `${SITE_URL}/api/specs/${spec.id}.md`,
  }));

  const registry = await readRegistryIndex();

  if (wantsMarkdown(request)) {
    return new NextResponse(renderSpecsMarkdown(specs, registry), {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
        Vary: "Accept",
      },
    });
  }

  return NextResponse.json(
    {
      specs,
      registry,
      count: specs.length,
      registryCount: registry.length,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, max-age=3600",
        Vary: "Accept",
      },
    }
  );
}
