import { NextRequest, NextResponse } from "next/server";

const DEDICATED_MARKDOWN_ROUTES = new Set([
  "/AGENTS.md",
  "/design-system.md",
  "/skills/compound-design/SKILL.md",
]);

const SKIPPED_PREFIXES = ["/api/", "/_next/", "/r/", "/logos/", "/.well-known/"];

function parseQuality(part: string): number {
  const match = part.match(/;\s*q\s*=\s*([0-9.]+)/i);
  if (!match) return 1;
  const parsed = Number.parseFloat(match[1]);
  return Number.isNaN(parsed) ? 1 : parsed;
}

function prefersMarkdown(acceptHeader: string): boolean {
  const lower = acceptHeader.toLowerCase();
  if (!lower.includes("text/markdown")) {
    return false;
  }
  if (!lower.includes("text/html")) {
    return true;
  }

  const parts = lower.split(",").map((part) => part.trim());
  let mdIndex = -1;
  let mdQuality = -1;
  let htmlIndex = -1;
  let htmlQuality = -1;

  parts.forEach((part, index) => {
    const mediaType = part.split(";")[0]?.trim();
    if (mediaType === "text/markdown" && mdIndex === -1) {
      mdIndex = index;
      mdQuality = parseQuality(part);
    } else if (mediaType === "text/html" && htmlIndex === -1) {
      htmlIndex = index;
      htmlQuality = parseQuality(part);
    }
  });

  if (mdIndex === -1) return false;
  if (htmlIndex === -1) return true;
  if (mdQuality !== htmlQuality) {
    return mdQuality > htmlQuality;
  }
  return mdIndex < htmlIndex;
}

function hasNonMarkdownExtension(pathname: string): boolean {
  const lastSegment = pathname.split("/").pop() ?? "";
  const dotIndex = lastSegment.lastIndexOf(".");
  if (dotIndex <= 0) return false;
  return lastSegment.slice(dotIndex).toLowerCase() !== ".md";
}

export function proxy(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;

  if (
    pathname === "/api" ||
    SKIPPED_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
    DEDICATED_MARKDOWN_ROUTES.has(pathname)
  ) {
    return NextResponse.next();
  }

  if (hasNonMarkdownExtension(pathname)) {
    return NextResponse.next();
  }

  const isMarkdownSuffix = pathname.toLowerCase().endsWith(".md");
  const accept = request.headers.get("accept") ?? "";
  const wantsMarkdown = isMarkdownSuffix || prefersMarkdown(accept);

  if (!wantsMarkdown) {
    return NextResponse.next();
  }

  let normalizedPath = isMarkdownSuffix
    ? pathname.slice(0, -3) || "/"
    : pathname;

  if (normalizedPath === "/index") {
    normalizedPath = "/";
  } else if (normalizedPath.length > 1 && normalizedPath.endsWith("/")) {
    normalizedPath = normalizedPath.slice(0, -1);
  }

  const rewriteUrl = request.nextUrl.clone();
  rewriteUrl.pathname = "/api/markdown";
  rewriteUrl.searchParams.set("path", normalizedPath);

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-markdown-path", normalizedPath);

  return NextResponse.rewrite(rewriteUrl, {
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|r/|logos/|favicon\\.ico).*)",
  ],
};
