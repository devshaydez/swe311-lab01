// SPDX-License-Identifier: Apache-2.0

"use strict";

const fs = require("fs");
const path = require("path");

// The first line of each source file must match this header exactly.
const HEADER = "// SPDX-License-Identifier: Apache-2.0";
const roots = ["src", "scripts"];
let failed = false;

for (const root of roots) {
  for (const entry of fs.readdirSync(root)) {
    if (!entry.endsWith(".js")) continue;
    const file = path.join(root, entry);
    const firstLine = fs.readFileSync(file, "utf8").split("\n")[0].trim();
    const ok = firstLine === HEADER;
    console.log(`${ok ? "OK  " : "FAIL"} ${file}: ${firstLine}`);
    if (!ok) failed = true;
  }
}

if (failed) {
  console.error("SPDX verification failed.");
  process.exit(1);
}
console.log("All source files carry the SPDX Apache-2.0 header.");
