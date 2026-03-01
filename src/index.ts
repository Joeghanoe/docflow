import { serve } from "bun";
import { readdir } from "node:fs/promises";
import path from "node:path";
import index from "./index.html";

const PAGES_DIR = process.env.PAGES_DIR
  ? path.resolve(process.env.PAGES_DIR)
  : path.join(import.meta.dir, "..", "pages");

async function listMarkdownFiles(dir: string, base: string = ""): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      files.push(...await listMarkdownFiles(path.join(dir, entry.name), rel));
    } else if (entry.name.endsWith(".md")) {
      files.push(rel);
    }
  }
  return files;
}

const server = serve({
  routes: {
    "/api/pages": {
      async GET() {
        const files = await listMarkdownFiles(PAGES_DIR);
        return Response.json(files);
      },
    },

    "/api/pages/*": {
      async GET(req) {
        const relativePath = decodeURIComponent(
          new URL(req.url).pathname.replace(/^\/api\/pages\//, "")
        );
        const fullPath = path.join(PAGES_DIR, relativePath);
        console.log("[GET page]", fullPath);
        const file = Bun.file(fullPath);
        if (!(await file.exists())) {
          return new Response(`Not found: ${fullPath}`, { status: 404 });
        }
        const text = await file.text();
        return new Response(text, {
          headers: { "Content-Type": "text/plain; charset=utf-8" },
        });
      },
      async PUT(req) {
        const relativePath = decodeURIComponent(
          new URL(req.url).pathname.replace(/^\/api\/pages\//, "")
        );
        const fullPath = path.join(PAGES_DIR, relativePath);
        const body = await req.text();
        await Bun.write(fullPath, body);
        return new Response("OK");
      },
    },

    // Serve index.html for all unmatched routes.
    "/*": index,
  },

  development: process.env.NODE_ENV !== "production" && {
    hmr: true,
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
