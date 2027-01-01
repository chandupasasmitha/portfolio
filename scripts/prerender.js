// Writes the rendered page into dist/index.html so that search engines and
// link-preview bots see the content without running JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";

const page = new URL("../dist/index.html", import.meta.url);
const ssrDir = new URL("../dist-ssr/", import.meta.url);
const placeholder = "<!--app-html-->";

const { render } = await import(new URL("entry-server.js", ssrDir).href);
const template = await readFile(page, "utf8");
if (!template.includes(placeholder)) {
  throw new Error(`${placeholder} is missing from index.html`);
}
await writeFile(page, template.replace(placeholder, () => render()));
await rm(ssrDir, { recursive: true, force: true });
console.log("Prerendered dist/index.html");
