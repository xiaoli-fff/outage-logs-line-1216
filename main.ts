// One server fainted. The logs are the fan.
import { mkdirSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const notice =
  "All quiet except one server: it fainted at 3 AM, we're fanning it with logs, and your files never left the building.";

function publishNotice(text: string): string {
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(targetDir, { recursive: true });
  const targetFile = resolve(targetDir, "entry.txt");
  writeFileSync(targetFile, text + "\n", "utf8");
  return targetFile;
}

const writtenTo = publishNotice(notice);
console.log(notice);
console.error(`entry written to ${writtenTo}`);
