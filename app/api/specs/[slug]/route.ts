import { NextRequest, NextResponse } from "next/server";
import { AGENT_SPECS, type AgentSpec } from "@/components/design-system/agent-specs";

function findSpec(slug: string): AgentSpec | undefined {
  if (slug === "system" || slug === "index") {
    return AGENT_SPECS["/design-system"];
  }

  const targetPath = `/design-system/${slug}`;
  if (AGENT_SPECS[targetPath]) {
    return AGENT_SPECS[targetPath];
  }

  return Object.values(AGENT_SPECS).find(
    (spec) => spec.id === slug || spec.path === targetPath
  );
}

function wantsMarkdown(request: NextRequest, hasMdSuffix: boolean): boolean {
  if (hasMdSuffix) {
    return true;
  }
  const format = request.nextUrl.searchParams.get("format")?.toLowerCase();
  if (format === "md" || format === "markdown") {
    return true;
  }
  const accept = request.headers.get("accept")?.toLowerCase() ?? "";
  return accept.includes("text/markdown");
}

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug: rawSlug } = await context.params;
  const hasMdSuffix = rawSlug.endsWith(".md");
  const slug = hasMdSuffix ? rawSlug.slice(0, -3) : rawSlug;
  const returnMarkdown = wantsMarkdown(request, hasMdSuffix);

  const spec = findSpec(slug);

  if (!spec) {
    if (returnMarkdown) {
      return new NextResponse(
        `# 404 Not Found\n\nNo design system specification found for \`${slug}\`.\n`,
        {
          status: 404,
          headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            Vary: "Accept",
          },
        }
      );
    }

    return NextResponse.json(
      { error: "Specification not found", slug },
      {
        status: 404,
        headers: {
          Vary: "Accept",
        },
      }
    );
  }

  if (returnMarkdown) {
    return new NextResponse(spec.rawMarkdown, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
        Vary: "Accept",
      },
    });
  }

  return NextResponse.json(spec, {
    status: 200,
    headers: {
      "Cache-Control": "public, max-age=3600",
      Vary: "Accept",
    },
  });
}
