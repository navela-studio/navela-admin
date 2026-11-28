import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const write = process.argv.includes("--write");
const out = path.join(root, "dist-lite");

const skipRoot = new Set(["node_modules", ".next", ".git", ".data", "dist-lite", "coverage", ".vercel"]);

function skipped(rel) {
  const normalized = rel.split(path.sep).join("/");
  if (normalized.includes("(pro)")) return true;
  if (normalized === "src/pro" || normalized.startsWith("src/pro/")) return true;
  if (normalized === "src/components/pro" || normalized.startsWith("src/components/pro/")) return true;
  if (normalized === "src/app/api/webhooks" || normalized.startsWith("src/app/api/webhooks/")) return true;
  if (normalized === "COMMERCIAL-LICENSE.md") return true;
  if (normalized === "docs/store" || normalized.startsWith("docs/store/")) return true;
  if (normalized === "docs/release" || normalized.startsWith("docs/release/")) return true;
  if (normalized === "docs/review" || normalized.startsWith("docs/review/")) return true;
  if (normalized === "lite-public" || normalized.startsWith("lite-public/")) return true;
  return false;
}

function isSecretEnv(rel) {
  const base = path.basename(rel);
  if (base === ".env.example") return false;
  return base === ".env" || base.startsWith(".env.");
}

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const rel = path.relative(root, full);
    if (dir === root && skipRoot.has(entry)) continue;
    if (skipped(rel) || isSecretEnv(rel)) continue;
    if (statSync(full).isDirectory()) walk(full, files);
    else files.push(rel);
  }
  return files;
}

const files = walk(root);
console.log(`${files.length} files in the Lite extract`);

if (!write) {
  console.log("Dry run. Pass --write to copy into dist-lite/.");
  process.exit(0);
}

rmSync(out, { recursive: true, force: true });
for (const file of files) {
  const target = path.join(out, file);
  mkdirSync(path.dirname(target), { recursive: true });
  cpSync(path.join(root, file), target);
}

const overlayRoot = path.join(root, "lite-public");
function applyOverlays(dir) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const rel = path.relative(overlayRoot, full);
    const target = path.join(out, rel);
    if (statSync(full).isDirectory()) {
      mkdirSync(target, { recursive: true });
      applyOverlays(full);
    } else {
      mkdirSync(path.dirname(target), { recursive: true });
      cpSync(full, target);
    }
  }
}
applyOverlays(overlayRoot);

const pruned = spawnSync("npm", ["uninstall", "--package-lock-only", "qrcode", "@types/qrcode"], {
  cwd: out,
  stdio: "inherit",
});
if (pruned.status !== 0) process.exit(pruned.status ?? 1);

const pkgPath = path.join(out, "package.json");
const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
pkg.name = "navela-admin-lite";
pkg.description = "Navela Admin Lite, the MIT admin kit. Pro is a separate product and is not in this tree.";
pkg.scripts.test =
  "node --experimental-strip-types --test src/lib/br/documents.test.ts src/lib/auth/secret.test.ts src/lib/security/headers.test.ts";
delete pkg.scripts["extract:lite"];
delete pkg.scripts["build:lite"];
writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);

writeFileSync(path.join(out, ".env.local"), "NEXT_PUBLIC_NAVELA_TIER=lite\n");

function findPro(dir, found = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    const rel = path.relative(out, full).split(path.sep).join("/");
    if (skipped(rel)) found.push(rel);
    else if (statSync(full).isDirectory()) findPro(full, found);
  }
  return found;
}

const leaked = findPro(out);
if (leaked.length > 0) {
  console.error("Pro paths leaked into dist-lite:");
  for (const file of leaked) console.error(file);
  process.exit(1);
}

console.log(`Wrote ${out} with NEXT_PUBLIC_NAVELA_TIER=lite`);
