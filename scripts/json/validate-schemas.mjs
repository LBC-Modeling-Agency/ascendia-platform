import { readFileSync, readdirSync } from "fs";
import { join } from "path";

const schemaDir = "./config/json";

try {
  const files = readdirSync(schemaDir).filter(f => f.endsWith(".json"));
  for (const file of files) {
    const content = readFileSync(join(schemaDir, file), "utf8");
    JSON.parse(content);
    console.log(`[validate-schemas] OK: ${file}`);
  }
  console.log("[validate-schemas] all schemas valid");
} catch (err) {
  console.error("[validate-schemas] failed:", err.message);
  process.exit(1);
}
