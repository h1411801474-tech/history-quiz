import { build } from "esbuild";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const project = path.resolve(here, "..");

await build({
  entryPoints: [path.join(project, "src", "native-bridge.js")],
  bundle: true,
  format: "iife",
  platform: "browser",
  target: ["es2020"],
  outfile: path.join(project, "www", "native-bridge.js"),
  minify: false,
  sourcemap: false,
});
console.log("[build:bridge] built www/native-bridge.js");
