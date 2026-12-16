// A calm status line for the server that needed a fan, not a funeral.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const statusWhisper =
  "All quiet except one server: it fainted at 3 AM, we're fanning it with logs, and your files never left the building.";

function whisperStatus(text: string): void {
  const folder = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "entry.txt"), `${text}\n`, "utf8");
}

whisperStatus(statusWhisper);
console.log(statusWhisper);
