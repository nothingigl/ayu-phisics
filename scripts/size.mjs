import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
const files = readdirSync("dist/assets").filter((f) => f.endsWith(".js"));
const rows = files.map((file) => ({
  file,
  bytes: readFileSync("dist/assets/" + file).length,
  gzip: gzipSync(readFileSync("dist/assets/" + file)).length,
}));
const initial = rows
  .filter((r) => r.file.startsWith("index-"))
  .reduce((s, r) => s + r.gzip, 0);
const report = {
  initialGzipBytes: initial,
  budgetBytes: 250000,
  withinBudget: initial < 250000,
  chunks: rows,
};
writeFileSync("dist/bundle-report.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
if (initial > 250000) process.exitCode = 1;
