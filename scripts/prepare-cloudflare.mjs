import { readFile, writeFile } from "node:fs/promises";

const source = new URL("../dist/server/wrangler.json", import.meta.url);
const destination = new URL(
  "../dist/server/wrangler.rndesk.json",
  import.meta.url,
);

const config = JSON.parse(await readFile(source, "utf8"));

delete config.legacy_env;
delete config.topLevelName;
config.name = "rndesk-portfolio";
config.routes = [{ pattern: "rndesk.day", custom_domain: true }];

await writeFile(destination, `${JSON.stringify(config, null, 2)}\n`);
console.log("Prepared Cloudflare deployment for https://rndesk.day");
