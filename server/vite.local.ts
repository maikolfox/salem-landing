import express, { type Express } from "express";
import { createServer, type Server } from "http";
import { createServer as createViteServer } from "vite";
import path from "path";
import fs from "fs";
import { nanoid } from "nanoid";
import { fileURLToPath } from 'url';

// Utilisation de __dirname pour l'environnement local
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function log(message: string, source = "express") {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, "0");
  const minutes = now.getMinutes().toString().padStart(2, "0");
  const seconds = now.getSeconds().toString().padStart(2, "0");
  const timestamp = `${hours}:${minutes}:${seconds}`;
  console.log(`${timestamp} [${source}] ${message}`);
}

export async function setupVite(app: Express, server: Server) {
  // Important: use ESBuild optimized package
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "custom",
  });

  app.use(vite.middlewares);
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;

    try {
      const clientTemplate = path.resolve(
        __dirname,
        "..",
        "client",
        "index.html",
      );

      // always reload the index.html file from disk incase it changes
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`,
      );

      template = await vite.transformIndexHtml(url, template);
      let html = template;

      res.status(200).set({ "Content-Type": "text/html" }).end(html);
    } catch (e) {
      if (e instanceof Error) {
        vite.ssrFixStacktrace(e);
      }
      next(e);
    }
  });

  return { app, server };
}

export function serveStatic(app: Express) {
  const publicFiles = path.resolve(__dirname, "..", "dist", "public");
  const opts = {
    index: false,
  };
  app.use(express.static(publicFiles, opts));
  app.get("*", (req, res) => {
    // For any request that doesn't match a static file in the public directory
    // send the index.html file
    return res.sendFile(path.resolve(__dirname, "..", "dist", "public", "index.html"));
  });
}