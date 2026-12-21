// Checks that every solver page uses the shared PSSOM-14 solver design.
// Run with: node scripts/check-solvers.js
const fs = require("fs");
const path = require("path");

const solverDir = path.join(__dirname, "..", "solvers");
const files = fs.readdirSync(solverDir).filter((f) => f.endsWith(".html"));
const errors = [];

function fail(file, message) {
  errors.push(`${file}: ${message}`);
}

if (!fs.existsSync(path.join(solverDir, "solver.css"))) {
  fail("solver.css", "shared stylesheet is missing");
}

for (const file of files) {
  const html = fs.readFileSync(path.join(solverDir, file), "utf8");

  if (!/<link rel="stylesheet" href="solver\.css" \/>/.test(html)) {
    fail(file, 'does not link the shared "solver.css" stylesheet');
  }

  const hasCanonicalHeader =
    /<header class="site-header">/.test(html) &&
    /<div class="header-inner">/.test(html) &&
    /<div class="brand-group">/.test(html) &&
    /<div class="brand-badge">ENGR\. JMD<\/div>/.test(html) &&
    /<span class="topic-pill">/.test(html) &&
    /<h1>/.test(html);
  if (!hasCanonicalHeader) {
    fail(file, "header does not match the shared solver header markup");
  }

  const backButtons = html.match(/id="backButton"/g) || [];
  if (backButtons.length !== 1) {
    fail(file, `expected exactly one #backButton, found ${backButtons.length}`);
  }
  if (!/id="backButton" href="\.\.\/index\.html#view-calculators"/.test(html)) {
    fail(file, "#backButton must link to ../index.html#view-calculators");
  }
  if (/goBackBtn|backLink|id="backBtn"/.test(html)) {
    fail(file, "still uses a legacy back-button id");
  }

  const main = html.match(/<main[^>]*>/);
  if (!main || !/class="[^"]*\bpage-shell\b[^"]*"/.test(main[0])) {
    fail(file, '<main> must use the shared "page-shell" class');
  }

  if (!/name="description"/.test(html)) {
    fail(file, "missing meta description");
  }
  if (/<link[^>]+rel="(?:shortcut icon|apple-touch-icon)"/.test(html)) {
    fail(file, "uses an extra favicon instead of the shared icon");
  }
}

if (errors.length > 0) {
  console.error("Solver design check failed:");
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(`Solver design check passed for ${files.length} solver pages.`);
