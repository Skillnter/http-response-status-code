// Adds file extensions to the relative imports in dist/esm/**/*.d.ts.
// dist/esm is "type": "module", so TypeScript resolves its declarations as ES modules
// (moduleResolution node16/nodenext), where "./utils" must be written "./utils/index.js".
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "..", "dist", "esm");
const SPECIFIER = /(\bfrom\s*|\bimport\s*\(\s*)(["'])(\.{1,2}\/[^"']*)\2/g;

function resolve(dir, spec) {
  const bare = spec.replace(/\/$/, "");
  if (/\.(js|mjs|cjs|json)$/.test(bare)) return spec;
  if (fs.existsSync(path.join(dir, `${bare}.d.ts`))) return `${bare}.js`;
  if (fs.existsSync(path.join(dir, bare, "index.d.ts")))
    return `${bare}/index.js`;
  throw new Error(`fix-esm-types: cannot resolve "${spec}" from ${dir}`);
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (entry.name.endsWith(".d.ts")) {
      const src = fs.readFileSync(file, "utf8");
      const out = src.replace(
        SPECIFIER,
        (_, lead, q, spec) => `${lead}${q}${resolve(dir, spec)}${q}`,
      );
      if (out !== src) fs.writeFileSync(file, out);
    }
  }
}

walk(root);
