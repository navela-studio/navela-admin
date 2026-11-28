import { spawnSync } from "node:child_process";
import path from "node:path";

const root = process.cwd();
const lite = path.join(root, "dist-lite");

function run(command, args, cwd) {
  const result = spawnSync(command, args, {
    cwd,
    stdio: "inherit",
    env: { ...process.env, NEXT_PUBLIC_NAVELA_TIER: "lite" },
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run("node", ["scripts/extract-lite.mjs", "--write"], root);
run("npm", ["ci"], lite);
run("npm", ["test"], lite);
run("npm", ["run", "check:i18n"], lite);
run("npm", ["run", "check:tiers"], lite);
run("npm", ["run", "check:audit"], lite);
run("npm", ["run", "build"], lite);
console.log("dist-lite build passed");
