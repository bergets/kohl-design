import { NextResponse } from "next/server";
import { AGENT_SPECS } from "@/components/design-system/agent-specs";
import { SITE_PROFILE, SITE_URL } from "@/lib/site-data";

export const runtime = "nodejs";

const PROTOCOL_VERSION = "2025-03-26";
const SERVER_NAME = "kohl-design";
const SERVER_VERSION = "1.0.0";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept",
};

const TOOL_NAMES = [
  "get_bio",
  "list_notes",
  "get_note",
  "list_skills",
  "list_design_system",
  "get_component_spec",
  "search_design_rules",
] as const;

export function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

export function GET() {
  const specResourceUris = Object.values(AGENT_SPECS).map(
    (spec) => `kohl://spec/${spec.id}`
  );

  const manifest = {
    name: SERVER_NAME,
    version: SERVER_VERSION,
    protocolVersion: PROTOCOL_VERSION,
    description: `${SITE_PROFILE.siteName} read-only Model Context Protocol (MCP) server for ${SITE_PROFILE.name}'s bio, notes, coding-agent skills, and the Kohl Design System (tokens, component specs, anti-slop rules, and shadcn registry).`,
    endpoint: `${SITE_URL}/api/mcp`,
    transport: "streamable-http",
    authentication: {
      type: "none",
    },
    capabilities: {
      tools: true,
      resources: true,
    },
    tools: [...TOOL_NAMES],
    resources: [
      "kohl://llms.txt",
      "kohl://AGENTS.md",
      "kohl://design-system.md",
      "kohl://skills/compound-design",
      ...specResourceUris,
    ],
    documentation: `${SITE_URL}/design-system`,
  };

  return NextResponse.json(manifest, {
    status: 200,
    headers: {
      ...CORS_HEADERS,
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
