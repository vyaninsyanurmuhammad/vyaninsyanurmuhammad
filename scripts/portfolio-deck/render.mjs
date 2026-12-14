import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// Renders deck.html (1920x1080 slides) to a PDF with a locally installed Chrome.
// Usage: node scripts/portfolio-deck/render.mjs [path-to-chrome]

const deckDir = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(deckDir, "..", "..", "docs", "portfolio-deck");
const outFile = path.join(outDir, "Vyan_Insya_Nur_Muhammad_Portfolio.pdf");

const chromeCandidates = [
  process.argv[2],
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
];
const chrome = chromeCandidates.find(
  (candidate) => candidate && existsSync(candidate)
);

if (!chrome) {
  throw new Error(
    "Chrome not found: pass its path as the first argument or set CHROME_PATH"
  );
}

mkdirSync(outDir, { recursive: true });

execFileSync(
  chrome,
  [
    "--headless=new",
    "--disable-gpu",
    "--no-pdf-header-footer",
    "--allow-file-access-from-files",
    // Gives Google Fonts and the screenshots time to load before printing.
    "--virtual-time-budget=15000",
    `--print-to-pdf=${outFile}`,
    pathToFileURL(path.join(deckDir, "deck.html")).href,
  ],
  { stdio: ["ignore", "ignore", "ignore"] }
);

process.stdout.write(`Wrote ${outFile}\n`);
