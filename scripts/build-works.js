// Scans works/<folder>/ and writes works/works.json for works.html.
// Run locally with: node scripts/build-works.js
const fs = require("fs");
const path = require("path");

const worksDir = path.join(__dirname, "..", "works");
const imagePattern = /\.(png|jpe?g|gif|webp|avif)$/i;
const collator = new Intl.Collator("en", { numeric: true, sensitivity: "base" });

function prettify(folderName) {
  const name = folderName.replace(/^\d{4}-\d{2}-\d{2}[-_ ]*/, "").replace(/[-_]+/g, " ").trim();
  return name ? name.charAt(0).toUpperCase() + name.slice(1) : folderName;
}

function readAbout(folderPath, folderName) {
  const aboutPath = path.join(folderPath, "about.txt");
  if (!fs.existsSync(aboutPath)) return { title: prettify(folderName), paragraphs: [] };

  const lines = fs.readFileSync(aboutPath, "utf8").replace(/^\uFEFF/, "").split(/\r?\n/);
  const firstIndex = lines.findIndex((line) => line.trim() !== "");
  if (firstIndex === -1) return { title: prettify(folderName), paragraphs: [] };

  const paragraphs = lines
    .slice(firstIndex + 1)
    .join("\n")
    .split(/\n\s*\n/)
    .map((block) => block.replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean);

  return { title: lines[firstIndex].trim(), paragraphs };
}

const works = [];

if (fs.existsSync(worksDir)) {
  const folders = fs
    .readdirSync(worksDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !/^[._]/.test(entry.name))
    .map((entry) => entry.name)
    .sort((a, b) => collator.compare(b, a));

  for (const folderName of folders) {
    const folderPath = path.join(worksDir, folderName);
    const images = fs
      .readdirSync(folderPath)
      .filter((file) => imagePattern.test(file))
      .sort(collator.compare)
      .map((file) => `works/${folderName}/${file}`);
    const { title, paragraphs } = readAbout(folderPath, folderName);

    if (images.length === 0 && paragraphs.length === 0) continue;

    const dateMatch = folderName.match(/^(\d{4}-\d{2}-\d{2})/);
    works.push({ id: folderName, title, date: dateMatch ? dateMatch[1] : null, paragraphs, images });
  }
}

fs.mkdirSync(worksDir, { recursive: true });
fs.writeFileSync(path.join(worksDir, "works.json"), JSON.stringify({ works }, null, 2) + "\n");
console.log(`works/works.json updated: ${works.length} work(s).`);
