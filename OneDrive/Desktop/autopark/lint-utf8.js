import { ESLint } from "eslint";
import fs from "fs";
(async function main() {
  const eslint = new ESLint();
  const results = await eslint.lintFiles(["src/**/*.jsx"]);
  const errors = results.filter(r => r.errorCount > 0);
  fs.writeFileSync("lint-errors-utf8.json", JSON.stringify(errors, null, 2), "utf8");
})().catch(console.error);
