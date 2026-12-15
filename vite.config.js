import { defineConfig } from "vite";
import fs from "node:fs";
import path from "node:path";
import JavaScriptObfuscator from "javascript-obfuscator";

// Obfuscates the built JS bundle so résumé content isn't plain text in the
// deployed assets. Purely a scraping deterrent; the page stays public.
function obfuscateBundle() {
  let outDir = "dist";
  return {
    name: "obfuscate-bundle",
    apply: "build",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const assetsDir = path.join(outDir, "assets");
      if (!fs.existsSync(assetsDir)) return;
      for (const file of fs.readdirSync(assetsDir)) {
        if (!file.endsWith(".js")) continue;
        const filePath = path.join(assetsDir, file);
        const code = fs.readFileSync(filePath, "utf8");
        const result = JavaScriptObfuscator.obfuscate(code, {
          compact: true,
          stringArray: true,
          stringArrayEncoding: ["base64", "rc4"],
          stringArrayThreshold: 1,
          rotateStringArray: true,
          identifierNamesGenerator: "hexadecimal",
          controlFlowFlattening: false,
          deadCodeInjection: false,
          selfDefending: false,
        });
        fs.writeFileSync(filePath, result.getObfuscatedCode());
      }
    },
  };
}

export default defineConfig({
  // Relative base so the built site works from any path (GitHub Pages sub-path, subfolder, etc.).
  base: "./",
  build: { sourcemap: false },
  plugins: [obfuscateBundle()],
});
