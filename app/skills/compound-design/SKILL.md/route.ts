import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const filePath = path.join(
      process.cwd(),
      ".agents",
      "skills",
      "compound-design",
      "SKILL.md"
    );
    const content = await readFile(filePath, "utf8");

    return new NextResponse(content, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return new NextResponse(
      "# 404 Not Found\n\ncompound-design SKILL.md could not be read.\n",
      {
        status: 404,
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
        },
      }
    );
  }
}
