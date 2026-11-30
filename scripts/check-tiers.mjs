import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const forbidden = [/@\/pro\b/, /@\/components\/pro\b/];

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, files);
    else if (/\.(tsx|ts|mjs|jsx|js)$/.test(entry)) files.push(full);
  }
  return files;
}

function isPro(file) {
  const rel = path.relative(root, file);
  return (
    rel.startsWith(`src${path.sep}pro${path.sep}`) ||
    rel.startsWith(`src${path.sep}components${path.sep}pro${path.sep}`) ||
    rel.startsWith(`src${path.sep}app${path.sep}api${path.sep}webhooks${path.sep}`) ||
    rel.includes(`${path.sep}(pro)${path.sep}`)
  );
}

let failed = false;
for (const file of walk(path.join(root, "src"))) {
  if (isPro(file)) continue;
  const text = readFileSync(file, "utf8");
  for (const pattern of forbidden) {
    if (pattern.test(text)) {
      console.error(`${path.relative(root, file)} imports Pro code (${pattern})`);
      failed = true;
    }
  }
}

if (failed) process.exit(1);
console.log("Public files do not import Pro modules");
