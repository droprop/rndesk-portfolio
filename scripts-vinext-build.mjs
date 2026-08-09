import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));
const env = {
  ...process.env,
  WRANGLER_LOG_PATH: ".wrangler/wrangler.log",
};

function run(command, args, cwd, options = {}) {
  const result = spawnSync(command, args, {
    cwd,
    env,
    stdio: "inherit",
    ...options,
  });

  if (result.error) throw result.error;
  return result.status ?? 1;
}

if (process.platform !== "win32") {
  process.exit(run(join(projectRoot, "node_modules", ".bin", "vinext"), ["build"], projectRoot));
}

let mappedDrive;
for (const letter of "ZYXWVUTSRQP") {
  const drive = `${letter}:`;
  if (existsSync(`${drive}\\`)) continue;

  const mapping = spawnSync("subst.exe", [drive, projectRoot], { stdio: "ignore" });
  if (mapping.status === 0) {
    mappedDrive = drive;
    break;
  }
}

if (!mappedDrive) {
  throw new Error("ビルド用の仮想ドライブを割り当てられませんでした。");
}

try {
  const mappedRoot = `${mappedDrive}\\`;
  const vinext = join(mappedRoot, "node_modules", ".bin", "vinext.cmd");
  const commandPrompt = process.env.ComSpec ?? "cmd.exe";
  process.exitCode = run(commandPrompt, ["/d", "/s", "/c", `${vinext} build`], mappedRoot);
} finally {
  spawnSync("subst.exe", [mappedDrive, "/D"], { stdio: "ignore" });
}
