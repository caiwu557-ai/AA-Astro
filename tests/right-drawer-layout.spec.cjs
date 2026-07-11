const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.resolve(__dirname, "..", "index.html"), "utf8");

assert.match(
  html,
  /body\[data-layout="desktop"\] \.right-drawer \.panel-stack\s*\{[^}]*display:\s*flex[^}]*flex-direction:\s*column[^}]*overflow:\s*hidden/s,
  "desktop learning drawer must keep all accordion headers inside a fixed flex column"
);

assert.match(
  html,
  /body\[data-layout="desktop"\] \.right-drawer \.bank-drawer\[open\]\s*\{[^}]*flex:\s*1 1 auto[^}]*min-height:\s*0[^}]*grid-template-rows:\s*auto minmax\(0,\s*1fr\)/s,
  "the open section must consume only the remaining height"
);

assert.match(
  html,
  /body\[data-layout="desktop"\] \.right-drawer \.bank-drawer\[open\] \.bank-drawer-body\s*\{[^}]*min-height:\s*0[^}]*overflow:\s*auto/s,
  "the open section body must scroll internally"
);

console.log("PASS: desktop right drawer accordion layout contract");
