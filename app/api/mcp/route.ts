import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import {
  AGENT_SPECS,
  type AgentSpec,
} from "@/components/design-system/agent-specs";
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

export const runtime = "nodejs";

const PROTOCOL_VERSION = "2025-03-26";
const SERVER_INFO = {
  name: "kohl-design",
  version: "1.0.0",
} as const;

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id",
};

const JSON_HEADERS: Record<string, string> = {
  ...CORS_HEADERS,
  "Content-Type": "application/json; charset=utf-8",
};

// JSON-RPC 2.0 Types
type JsonRpcId = string | number | null;

interface JsonRpcRequest {
  jsonrpc: "2.0";
  id?: JsonRpcId;
  method: string;
  params?: Record<string, unknown>;
}

interface JsonRpcSuccessResponse {
  jsonrpc: "2.0";
  id: JsonRpcId;
  result: unknown;
}

interface JsonRpcErrorObject {
  code: number;
  message: string;
  data?: unknown;
}

interface JsonRpcErrorResponse {
  jsonrpc: "2.0";
  id: JsonRpcId;
  error: JsonRpcErrorObject;
}

type JsonRpcResponse = JsonRpcSuccessResponse | JsonRpcErrorResponse;

// MCP Types
interface McpToolDefinition {
  name: string;
  description: string;
  inputSchema: {
    type: "object";
    properties: Record<string, unknown>;
    required?: string[];
    additionalProperties: false;
  };
  annotations: {
    readOnlyHint: true;
    idempotentHint: true;
    openWorldHint: false;
  };
}

interface McpToolCallResult {
  content: Array<{ type: "text"; text: string }>;
  isError?: boolean;
}

interface McpResourceDefinition {
  uri: string;
  name: string;
  description: string;
  mimeType: string;
}

interface RegistryIndexItem {
  name: string;
  type?: string;
  title?: string;
  description?: string;
  dependencies?: string[];
  registryDependencies?: string[];
}

interface RuleSearchHit {
  type: "rule" | "anti-pattern" | "agents-md";
  id: string;
  level: "MUST" | "NEVER" | "SHOULD";
  title: string;
  rationale: string;
  good?: string;
  bad?: string;
  source: string;
}

class JsonRpcError extends Error {
  readonly code: number;
  readonly data?: unknown;

  constructor(code: number, message: string, data?: unknown) {
    super(message);
    this.name = "JsonRpcError";
    this.code = code;
    this.data = data;
  }
}

const READ_ONLY_ANNOTATIONS = {
  readOnlyHint: true,
  idempotentHint: true,
  openWorldHint: false,
} as const;

const TOOL_DEFINITIONS: McpToolDefinition[] = [
  {
    name: "get_bio",
    description:
      "Returns Henrik Kohl's bio, current role, selected work, career timeline, colophon, and links from kohl.design.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "list_notes",
    description:
      "Lists all published notes on kohl.design with slug, title, URL, date, reading time, and snippet.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "get_note",
    description:
      "Returns the full markdown content of a single note on kohl.design by its slug.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description: "The note slug (for example: 'compound-design').",
        },
      },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "list_skills",
    description:
      "Lists all coding-agent skills featured on kohl.design, including install commands, raw SKILL.md URLs, and descriptions.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "list_design_system",
    description:
      "Lists all Kohl Design System specifications (id, path, title, category, summary, installCommand) plus shadcn registry component names.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "get_component_spec",
    description:
      "Fetches a Kohl Design System specification by id, componentName, or path suffix (e.g. 'button', 'card', 'colors', 'system', 'anti-slop') in structured JSON or raw markdown.",
    inputSchema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description:
            "Spec identifier, component name, or path suffix (e.g. 'button', 'card', 'colors', 'system').",
        },
        format: {
          type: "string",
          enum: ["json", "markdown"],
          description:
            "Response format: 'json' for the full structured AgentSpec (default) or 'markdown' for rawMarkdown.",
        },
      },
      required: ["name"],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
  {
    name: "search_design_rules",
    description:
      "Searches across all Kohl Design System rules, anti-patterns, and AGENTS.md guidelines, returning matching rules with id, level, title, rationale, good/bad examples, and source path.",
    inputSchema: {
      type: "object",
      properties: {
        query: {
          type: "string",
          description:
            "Search terms matching rule titles, IDs, rationales, code examples, anti-patterns, or AGENTS.md lines.",
        },
      },
      required: ["query"],
      additionalProperties: false,
    },
    annotations: READ_ONLY_ANNOTATIONS,
  },
];

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getAllSpecs(): AgentSpec[] {
  return Object.values(AGENT_SPECS);
}

function getResourceList(): McpResourceDefinition[] {
  const staticResources: McpResourceDefinition[] = [
    {
      uri: "kohl://llms.txt",
      name: "llms.txt",
      description:
        "Machine-readable overview of kohl.design, Henrik Kohl, notes, skills, and the Kohl Design System.",
      mimeType: "text/plain",
    },
    {
      uri: "kohl://AGENTS.md",
      name: "AGENTS.md",
      description:
        "Kohl Design System engineering standards, editorial restraint rules, and anti-slop guide for coding agents.",
      mimeType: "text/markdown",
    },
    {
      uri: "kohl://design-system.md",
      name: "design-system.md",
      description:
        "Complete Kohl Design System reference covering tokens, typography, elevation layers, and components.",
      mimeType: "text/markdown",
    },
    {
      uri: "kohl://skills/compound-design",
      name: "compound-design SKILL.md",
      description:
        "Agent skill for extracting design rules, taste decisions, and anti-patterns into design system docs.",
      mimeType: "text/markdown",
    },
  ];

  const specResources: McpResourceDefinition[] = getAllSpecs().map((spec) => ({
    uri: `kohl://spec/${spec.id}`,
    name: `${spec.title} (${spec.id})`,
    description: spec.summary,
    mimeType: "text/markdown",
  }));

  return [...staticResources, ...specResources];
}

async function readWorkspaceFile(relativePath: string): Promise<string | null> {
  try {
    const fullPath = path.join(process.cwd(), relativePath);
    return await readFile(fullPath, "utf-8");
  } catch {
    return null;
  }
}

async function readRegistryIndex(): Promise<RegistryIndexItem[]> {
  const raw = await readWorkspaceFile("public/r/index.json");
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is RegistryIndexItem =>
        isPlainObject(item) && typeof item.name === "string"
    );
  } catch {
    return [];
  }
}

function buildFallbackLlmsTxt(): string {
  const specs = getAllSpecs();
  const lines: string[] = [
    `# ${SITE_PROFILE.siteName}`,
    "",
    `> ${SITE_PROFILE.summary}`,
    "",
    "## Profile",
    `- Name: ${SITE_PROFILE.name}`,
    `- Role: ${SITE_PROFILE.title}`,
    `- Location: ${SITE_PROFILE.location}`,
    `- Website: ${SITE_URL}`,
    "",
    "## Sections",
    ...SITE_NAV.map(
      (item) => `- [${item.label}](${SITE_URL}${item.href}): ${item.description}`
    ),
    "",
    "## Notes",
    ...NOTES_DATA.map(
      (note) =>
        `- [${note.title}](${SITE_URL}${note.href}) (${note.dateISO}): ${note.snippet}`
    ),
    "",
    "## Skills",
    ...SKILLS_DATA.map(
      (skill) =>
        `- ${skill.name}: ${skill.description}${skill.installCommand ? ` (\`${skill.installCommand}\`)` : ""}`
    ),
    "",
    "## Design System Specs",
    ...specs.map(
      (spec) => `- [${spec.title}](${SITE_URL}${spec.path}): ${spec.summary}`
    ),
    "",
    "## Agent Endpoints",
    `- MCP Endpoint: ${SITE_URL}/api/mcp`,
    `- MCP Discovery: ${SITE_URL}/.well-known/mcp.json`,
    `- Shadcn Registry: ${SITE_URL}/r/index.json`,
  ];
  return lines.join("\n");
}

function findSpecByName(rawName: string): AgentSpec | undefined {
  const query = rawName.trim().toLowerCase().replace(/^\/+|\/+$/g, "");
  if (!query) return undefined;

  const specs = getAllSpecs();

  // 1. Exact id match
  const byId = specs.find((spec) => spec.id.toLowerCase() === query);
  if (byId) return byId;

  // 2. Exact componentName match
  const byComponentName = specs.find(
    (spec) => spec.componentName?.toLowerCase() === query
  );
  if (byComponentName) return byComponentName;

  // 3. Exact path or path suffix match
  const byPath = specs.find((spec) => {
    const cleanPath = spec.path.toLowerCase().replace(/^\/+|\/+$/g, "");
    const suffix = cleanPath.split("/").pop() ?? "";
    return cleanPath === query || suffix === query;
  });
  if (byPath) return byPath;

  // 4. Exact title match
  const byTitle = specs.find((spec) => spec.title.toLowerCase() === query);
  if (byTitle) return byTitle;

  // 5. Normalized alphanumeric match (e.g. "appbar" -> "app-bar", "antislop" -> "anti-slop")
  const normalizedQuery = query.replace(/[^a-z0-9]/g, "");
  return specs.find((spec) => {
    const candidates = [
      spec.id,
      spec.componentName ?? "",
      spec.title,
      spec.path.split("/").pop() ?? "",
    ];
    return candidates.some(
      (candidate) =>
        candidate.toLowerCase().replace(/[^a-z0-9]/g, "") === normalizedQuery
    );
  });
}

function matchesAllTerms(haystack: string, terms: string[]): boolean {
  const lower = haystack.toLowerCase();
  return terms.every((term) => lower.includes(term));
}

function inferAgentsMdLevel(line: string): "MUST" | "NEVER" | "SHOULD" {
  if (/\bNEVER\b/i.test(line)) return "NEVER";
  if (/\b(MUST|ALWAYS)\b/i.test(line)) return "MUST";
  return "SHOULD";
}

function textResult(text: string, isError = false): McpToolCallResult {
  return isError
    ? { isError: true, content: [{ type: "text", text }] }
    : { content: [{ type: "text", text }] };
}

function jsonResult(data: unknown): McpToolCallResult {
  return textResult(JSON.stringify(data, null, 2));
}

async function executeTool(
  name: string,
  args: Record<string, unknown>
): Promise<McpToolCallResult> {
  switch (name) {
    case "get_bio": {
      const currentCompany = CAREER_SUMMARY.find((entry) =>
        entry.roles.some((role) => role.isCurrent)
      );
      const currentRoleEntry = currentCompany?.roles.find(
        (role) => role.isCurrent
      );

      return jsonResult({
        ...SITE_PROFILE,
        currentRole:
          currentCompany && currentRoleEntry
            ? {
                company: currentCompany.company,
                location: currentCompany.location,
                ...currentRoleEntry,
              }
            : null,
        selectedWork: SELECTED_WORK,
        career: CAREER_SUMMARY,
        projects: PROJECTS_DATA,
        navigation: SITE_NAV,
      });
    }

    case "list_notes": {
      const notes = NOTES_DATA.map((note) => ({
        slug: note.slug,
        title: note.title,
        url: `${SITE_URL}${note.href}`,
        date: note.dateISO,
        displayDate: note.displayDate,
        readingTime: note.readingTime,
        snippet: note.snippet,
      }));
      return jsonResult({ count: notes.length, notes });
    }

    case "get_note": {
      const slug = typeof args.slug === "string" ? args.slug.trim() : "";
      if (!slug) {
        return textResult(
          `Missing required argument 'slug'. Available notes: ${NOTES_DATA.map((n) => n.slug).join(", ")}`,
          true
        );
      }

      const note = NOTES_DATA.find(
        (entry) => entry.slug.toLowerCase() === slug.toLowerCase()
      );
      if (!note) {
        return textResult(
          `Note '${slug}' not found. Available slugs: ${NOTES_DATA.map((n) => n.slug).join(", ")}`,
          true
        );
      }

      const markdown = [
        `# ${note.title}`,
        "",
        `Date: ${note.displayDate} (${note.dateISO}) · ${note.readingTime}`,
        `URL: ${SITE_URL}${note.href}`,
        "",
        note.markdownBody,
      ].join("\n");

      return textResult(markdown);
    }

    case "list_skills": {
      return jsonResult({
        count: SKILLS_DATA.length,
        skills: SKILLS_DATA,
      });
    }

    case "list_design_system": {
      const specs = getAllSpecs().map((spec) => ({
        id: spec.id,
        path: spec.path,
        url: `${SITE_URL}${spec.path}`,
        title: spec.title,
        componentName: spec.componentName,
        category: spec.category,
        summary: spec.summary,
        installCommand: spec.installCommand,
      }));

      const registryItems = await readRegistryIndex();
      const registryComponents = registryItems.map((item) => item.name);

      return jsonResult({
        specCount: specs.length,
        specs,
        registryUrl: `${SITE_URL}/r/index.json`,
        registryComponents,
      });
    }

    case "get_component_spec": {
      const specName = typeof args.name === "string" ? args.name.trim() : "";
      if (!specName) {
        return textResult(
          `Missing required argument 'name'. Available spec IDs: ${getAllSpecs()
            .map((s) => s.id)
            .join(", ")}`,
          true
        );
      }

      const format =
        args.format === undefined
          ? "json"
          : args.format === "json" || args.format === "markdown"
            ? args.format
            : null;

      if (format === null) {
        return textResult(
          "Invalid 'format' argument. Expected 'json' or 'markdown'.",
          true
        );
      }

      const spec = findSpecByName(specName);
      if (!spec) {
        return textResult(
          `Design system spec '${specName}' not found. Available spec IDs: ${getAllSpecs()
            .map((s) => s.id)
            .join(", ")}`,
          true
        );
      }

      if (format === "markdown") {
        return textResult(spec.rawMarkdown);
      }

      return jsonResult({
        id: spec.id,
        path: spec.path,
        url: `${SITE_URL}${spec.path}`,
        title: spec.title,
        componentName: spec.componentName,
        category: spec.category,
        summary: spec.summary,
        installCommand: spec.installCommand,
        importStatement: spec.importStatement,
        registryUrl: spec.registryUrl,
        priorityOrder: spec.priorityOrder,
        props: spec.props,
        variants: spec.variants,
        rules: spec.rules,
        antiPatterns: spec.antiPatterns,
        codeSnippets: spec.codeSnippets,
        prompt: spec.prompt,
      });
    }

    case "search_design_rules": {
      const rawQuery = typeof args.query === "string" ? args.query.trim() : "";
      if (!rawQuery) {
        return textResult(
          "Missing required argument 'query'. Provide keywords such as 'card', 'cooper', 'touch', 'button', or 'eyebrow'.",
          true
        );
      }

      const terms = rawQuery
        .toLowerCase()
        .split(/\s+/)
        .filter((term) => term.length > 0);

      const matches: RuleSearchHit[] = [];

      for (const spec of getAllSpecs()) {
        for (const rule of spec.rules) {
          const searchable = [
            spec.id,
            spec.title,
            spec.path,
            rule.id,
            rule.level,
            rule.title,
            rule.rationale,
            rule.good,
            rule.bad,
          ].join("\n");

          if (matchesAllTerms(searchable, terms)) {
            matches.push({
              type: "rule",
              id: rule.id,
              level: rule.level,
              title: rule.title,
              rationale: rule.rationale,
              good: rule.good,
              bad: rule.bad,
              source: spec.path,
            });
          }
        }

        spec.antiPatterns.forEach((antiPattern, index) => {
          const searchable = [
            spec.id,
            spec.title,
            spec.path,
            "anti-pattern",
            antiPattern,
          ].join("\n");

          if (matchesAllTerms(searchable, terms)) {
            matches.push({
              type: "anti-pattern",
              id: `${spec.id}-anti-pattern-${index + 1}`,
              level: "NEVER",
              title: antiPattern,
              rationale: `Anti-pattern documented in ${spec.title}.`,
              source: spec.path,
            });
          }
        });
      }

      const agentsMd = await readWorkspaceFile("AGENTS.md");
      if (agentsMd) {
        const lines = agentsMd.split(/\r?\n/);
        let currentHeading = "AGENTS.md";

        lines.forEach((line, index) => {
          const trimmed = line.trim();
          if (trimmed.startsWith("#")) {
            currentHeading = trimmed.replace(/^#+\s*/, "");
            return;
          }

          if (!trimmed || trimmed.startsWith("```")) return;

          const searchable = `${currentHeading}\n${trimmed}`;
          if (matchesAllTerms(searchable, terms)) {
            const cleaned = trimmed.replace(/^[-*]\s+/, "").replace(/^\d+\.\s+/, "");
            matches.push({
              type: "agents-md",
              id: `agents-md-L${index + 1}`,
              level: inferAgentsMdLevel(cleaned),
              title: cleaned,
              rationale: `From AGENTS.md (${currentHeading}).`,
              source: `AGENTS.md#L${index + 1}`,
            });
          }
        });
      }

      return jsonResult({
        query: rawQuery,
        count: matches.length,
        results: matches,
      });
    }

    default:
      return textResult(
        `Unknown tool '${name}'. Available tools: ${TOOL_DEFINITIONS.map((t) => t.name).join(", ")}`,
        true
      );
  }
}

async function readResource(
  uri: string
): Promise<{ uri: string; mimeType: string; text: string }> {
  if (uri === "kohl://llms.txt") {
    const fileContent = await readWorkspaceFile("public/llms.txt");
    return {
      uri,
      mimeType: "text/plain",
      text: fileContent ?? buildFallbackLlmsTxt(),
    };
  }

  if (uri === "kohl://AGENTS.md") {
    const content = await readWorkspaceFile("AGENTS.md");
    if (content === null) {
      throw new JsonRpcError(-32602, "Resource unavailable: kohl://AGENTS.md");
    }
    return {
      uri,
      mimeType: "text/markdown",
      text: content,
    };
  }

  if (uri === "kohl://design-system.md") {
    const content = await readWorkspaceFile("design-system.md");
    if (content === null) {
      throw new JsonRpcError(
        -32602,
        "Resource unavailable: kohl://design-system.md"
      );
    }
    return {
      uri,
      mimeType: "text/markdown",
      text: content,
    };
  }

  if (uri === "kohl://skills/compound-design") {
    const content = await readWorkspaceFile(
      ".agents/skills/compound-design/SKILL.md"
    );
    if (content === null) {
      throw new JsonRpcError(
        -32602,
        "Resource unavailable: kohl://skills/compound-design"
      );
    }
    return {
      uri,
      mimeType: "text/markdown",
      text: content,
    };
  }

  if (uri.startsWith("kohl://spec/")) {
    const specId = uri.slice("kohl://spec/".length);
    const spec = getAllSpecs().find((entry) => entry.id === specId);
    if (!spec) {
      throw new JsonRpcError(
        -32602,
        `Unknown spec resource '${uri}'. Available spec IDs: ${getAllSpecs()
          .map((s) => s.id)
          .join(", ")}`
      );
    }
    return {
      uri,
      mimeType: "text/markdown",
      text: spec.rawMarkdown,
    };
  }

  throw new JsonRpcError(-32602, `Unknown resource URI: ${uri}`);
}

async function handleSingleMessage(
  rawMessage: unknown
): Promise<JsonRpcResponse | null> {
  if (!isPlainObject(rawMessage)) {
    return {
      jsonrpc: "2.0",
      id: null,
      error: {
        code: -32600,
        message: "Invalid Request: expected a JSON-RPC 2.0 object.",
      },
    };
  }

  const hasId = Object.prototype.hasOwnProperty.call(rawMessage, "id");
  const rawId = rawMessage.id;
  const id: JsonRpcId =
    typeof rawId === "string" || typeof rawId === "number" || rawId === null
      ? rawId
      : null;

  if (rawMessage.jsonrpc !== "2.0" || typeof rawMessage.method !== "string") {
    return {
      jsonrpc: "2.0",
      id,
      error: {
        code: -32600,
        message:
          "Invalid Request: 'jsonrpc' must be '2.0' and 'method' must be a string.",
      },
    };
  }

  const request: JsonRpcRequest = {
    jsonrpc: "2.0",
    ...(hasId ? { id } : {}),
    method: rawMessage.method,
    params: isPlainObject(rawMessage.params) ? rawMessage.params : undefined,
  };

  // JSON-RPC 2.0 notifications omit `id` and expect no response payload (202 Accepted).
  if (!hasId) {
    return null;
  }

  try {
    let result: unknown;

    switch (request.method) {
      case "initialize": {
        result = {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: {
            tools: {},
            resources: {},
          },
          serverInfo: SERVER_INFO,
        };
        break;
      }

      case "notifications/initialized": {
        result = {};
        break;
      }

      case "ping": {
        result = {};
        break;
      }

      case "tools/list": {
        result = {
          tools: TOOL_DEFINITIONS,
        };
        break;
      }

      case "tools/call": {
        if (!request.params || typeof request.params.name !== "string") {
          throw new JsonRpcError(
            -32602,
            "Invalid params: 'tools/call' requires { name: string, arguments?: object }."
          );
        }
        const toolArgs = isPlainObject(request.params.arguments)
          ? request.params.arguments
          : {};
        result = await executeTool(request.params.name, toolArgs);
        break;
      }

      case "resources/list": {
        result = {
          resources: getResourceList(),
        };
        break;
      }

      case "resources/read": {
        if (!request.params || typeof request.params.uri !== "string") {
          throw new JsonRpcError(
            -32602,
            "Invalid params: 'resources/read' requires { uri: string }."
          );
        }
        const resource = await readResource(request.params.uri);
        result = {
          contents: [resource],
        };
        break;
      }

      default:
        throw new JsonRpcError(
          -32601,
          `Method not found: ${request.method}`
        );
    }

    return {
      jsonrpc: "2.0",
      id,
      result,
    };
  } catch (error) {
    if (error instanceof JsonRpcError) {
      return {
        jsonrpc: "2.0",
        id,
        error: {
          code: error.code,
          message: error.message,
          ...(error.data !== undefined ? { data: error.data } : {}),
        },
      };
    }

    return {
      jsonrpc: "2.0",
      id,
      error: {
        code: -32603,
        message: "Internal error while processing MCP request.",
      },
    };
  }
}

export function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

export function GET() {
  const endpoint = `${SITE_URL}/api/mcp`;

  return NextResponse.json(
    {
      name: SERVER_INFO.name,
      version: SERVER_INFO.version,
      protocolVersion: PROTOCOL_VERSION,
      transport: "streamable-http",
      endpoint,
      discovery: `${SITE_URL}/.well-known/mcp.json`,
      description:
        "Read-only Model Context Protocol (MCP) JSON-RPC 2.0 server for kohl.design. Send POST requests with JSON-RPC 2.0 payloads to query bio, notes, skills, design system specs, and design rules.",
      capabilities: {
        tools: {},
        resources: {},
      },
      tools: TOOL_DEFINITIONS.map((tool) => ({
        name: tool.name,
        description: tool.description,
      })),
      resources: getResourceList().map((resource) => resource.uri),
      examples: {
        initialize: `curl -X POST ${endpoint} -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}'`,
        listTools: `curl -X POST ${endpoint} -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":2,"method":"tools/list"}'`,
        callTool: `curl -X POST ${endpoint} -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"get_component_spec","arguments":{"name":"button"}}}'`,
      },
    },
    {
      status: 200,
      headers: JSON_HEADERS,
    }
  );
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    const rawBody = await request.text();
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id: null,
        error: {
          code: -32700,
          message: "Parse error: invalid JSON body.",
        },
      },
      {
        status: 400,
        headers: JSON_HEADERS,
      }
    );
  }

  if (Array.isArray(payload)) {
    if (payload.length === 0) {
      return NextResponse.json(
        {
          jsonrpc: "2.0",
          id: null,
          error: {
            code: -32600,
            message: "Invalid Request: batch array must not be empty.",
          },
        },
        {
          status: 400,
          headers: JSON_HEADERS,
        }
      );
    }

    const responses = (
      await Promise.all(payload.map((item) => handleSingleMessage(item)))
    ).filter((res): res is JsonRpcResponse => res !== null);

    if (responses.length === 0) {
      return new NextResponse(null, {
        status: 202,
        headers: CORS_HEADERS,
      });
    }

    return NextResponse.json(responses, {
      status: 200,
      headers: JSON_HEADERS,
    });
  }

  const response = await handleSingleMessage(payload);

  if (response === null) {
    return new NextResponse(null, {
      status: 202,
      headers: CORS_HEADERS,
    });
  }

  return NextResponse.json(response, {
    status: 200,
    headers: JSON_HEADERS,
  });
}
