import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const htmlPath = `${root}dist/index.html`;
const ssrDir = `${root}dist-ssr`;

const { render } = await import(pathToFileURL(`${ssrDir}/entry-server.js`).href);
const template = await readFile(htmlPath, "utf8");

if (!template.includes("<!--app-html-->")) {
  throw new Error("dist/index.html has no <!--app-html--> placeholder");
}

await writeFile(htmlPath, template.replace("<!--app-html-->", render()));
await rm(ssrDir, { recursive: true, force: true });
console.log("Prerendered dist/index.html");
