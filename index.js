#!/usr/bin/env node
"use strict";
const { spawnSync } = require("node:child_process");
const path = require("node:path");

function main(argv = process.argv.slice(2)) {
  const target = path.resolve(argv[0] || ".");
  const result = spawnSync("npm", ["pack", "--dry-run", "--json", "--ignore-scripts"], {
    cwd: target, encoding: "utf8", timeout: 30000, maxBuffer: 2 * 1024 * 1024
  });
  if (result.error) {
    console.error(`Could not start npm: ${result.error.message}`);
    return 2;
  }
  if (result.status !== 0) {
    console.error(result.stderr || `npm exited with status ${result.status}`);
    return result.status || 2;
  }
  let report;
  try { report = JSON.parse(result.stdout); }
  catch { console.error("npm returned output that was not valid JSON."); return 2; }
  const pack = Array.isArray(report) ? report[0] : report;
  if (!pack || !Array.isArray(pack.files)) {
    console.error("npm pack did not return a file manifest.");
    return 2;
  }
  const total = pack.files.reduce((sum, file) => sum + (Number(file.size) || 0), 0);
  console.log(`Package: ${pack.name || "(unnamed)"}@${pack.version || "?"}`);
  console.log(`Files: ${pack.files.length}`);
  console.log(`Unpacked size: ${total.toLocaleString()} bytes`);
  console.log("\nIncluded files:");
  for (const file of pack.files) {
    console.log(`  ${(Number(file.size)||0).toString().padStart(9)}  ${file.path}`);
  }
  console.log("\nDry run only: no package was published and no tarball was created.");
  return 0;
}
if (require.main === module) process.exitCode = main();
module.exports = { main };
