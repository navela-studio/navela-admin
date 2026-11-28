import { readFileSync } from "node:fs";

const locales = ["pt-BR", "es", "en"];

function keys(value, prefix, out) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    for (const [key, child] of Object.entries(value)) {
      keys(child, prefix ? `${prefix}.${key}` : key, out);
    }
    return;
  }
  out.push(prefix);
}

const maps = new Map();
for (const locale of locales) {
  const data = JSON.parse(readFileSync(new URL(`../messages/${locale}.json`, import.meta.url)));
  const list = [];
  keys(data, "", list);
  maps.set(locale, new Set(list));
}

const base = maps.get("pt-BR");
let failed = false;
for (const locale of locales.slice(1)) {
  const current = maps.get(locale);
  for (const key of base) {
    if (!current.has(key)) {
      console.error(`${locale} missing ${key}`);
      failed = true;
    }
  }
  for (const key of current) {
    if (!base.has(key)) {
      console.error(`${locale} extra ${key}`);
      failed = true;
    }
  }
}

if (failed) process.exit(1);
console.log(`i18n keys match across ${locales.join(", ")} (${base.size} keys)`);
