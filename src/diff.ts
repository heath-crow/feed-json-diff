import { readFileSync } from "node:fs";
const lines = readFileSync(0, "utf8").trim().split("\n").filter(Boolean);
console.log("| key | left | right |\n| --- | --- | --- |");
for (const line of lines) {
  const [lPath, rPath] = line.split(",");
  const left = JSON.parse(readFileSync(lPath, "utf8")) as Record<string, unknown>;
  const right = JSON.parse(readFileSync(rPath, "utf8")) as Record<string, unknown>;
  for (const k of new Set([...Object.keys(left), ...Object.keys(right)])) {
    if (JSON.stringify(left[k]) !== JSON.stringify(right[k])) console.log(`| ${k} | ${left[k] ?? ""} | ${right[k] ?? ""} |`);
  }
}