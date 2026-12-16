import fs from "node:fs";
import path from "node:path";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

async function prerender() {
  const distIndexPath = path.resolve(process.cwd(), "dist", "index.html");
  if (!fs.existsSync(distIndexPath)) {
    throw new Error(`dist/index.html not found at ${distIndexPath}`);
  }

  const vite = await createServer({
    server: { middlewareMode: true },
    appType: "custom",
    logLevel: "silent",
  });

  try {
    const [{ HelmetProvider }, { default: Home }] = await Promise.all([
      vite.ssrLoadModule("react-helmet-async"),
      vite.ssrLoadModule("/src/pages/Home.tsx"),
    ]);

    const template = fs.readFileSync(distIndexPath, "utf-8");
    const appHtml = renderToString(
      React.createElement(HelmetProvider, {}, React.createElement(Home))
    );

    const marker = '<div id="root"></div>';
    if (!template.includes(marker)) {
      throw new Error('Could not find <div id="root"></div> marker in dist/index.html');
    }

    const prerenderedHtml = template.replace(marker, `<div id="root">${appHtml}</div>`);
    fs.writeFileSync(distIndexPath, prerenderedHtml, "utf-8");
    console.log(`Prerendered dist/index.html (${appHtml.length} chars)`);
  } finally {
    await vite.close();
  }
}

prerender().catch((err) => {
  console.error(err);
  process.exit(1);
});
