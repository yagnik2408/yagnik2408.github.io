import { copyFile, readdir } from "node:fs/promises";
import { join, sep } from "node:path";

// Next 16.2.6 leaves Windows separators in nested static route segments.
// The client prefetches __next.projects.$d$slug.txt, just as on Linux.
if (process.platform === "win32") {
  for (const path of await readdir("out", { recursive: true })) {
    if (!path.endsWith(".txt")) continue;
    const parts = path.split(sep);
    const start = parts.findIndex(part => part.startsWith("__next."));
    if (start < 0 || start === parts.length - 1) continue;
    const filename = parts.slice(start).join(".");
    await copyFile(join("out", path), join("out", ...parts.slice(0, start), filename));
  }
}
