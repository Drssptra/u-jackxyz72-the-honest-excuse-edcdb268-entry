import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Sorry it's late — each time I sat down to start, I did an easier task to feel productive; my inbox is immaculate, the report still a blank template.";

for (const target of ["/output/entry.txt", "./entry.txt"]) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
  } catch {
    // The other target may still succeed; never fail the run over one path.
  }
}

console.log(line);
