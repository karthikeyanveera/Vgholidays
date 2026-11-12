import fs from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
const files = fs.readdirSync(dataDir).filter(f => f.endsWith(".ts"));

const urlRegex = /https:\/\/[^\s"',)]+/g;
const allUrls = new Set();
const urlSources = {};

for (const file of files) {
  const content = fs.readFileSync(path.join(dataDir, file), "utf-8");
  const matches = content.match(urlRegex) || [];
  for (const url of matches) {
    allUrls.add(url);
    if (!urlSources[url]) urlSources[url] = [];
    urlSources[url].push(file);
  }
}

console.log(`Checking ${allUrls.size} unique image URLs across ${files.length} data files...`);

const results = [];
for (const url of allUrls) {
  try {
    const res = await fetch(url, { method: "HEAD" });
    results.push({
      url,
      status: res.status,
      ok: res.ok,
      sources: urlSources[url].join(", ")
    });
  } catch (err) {
    results.push({
      url,
      status: "ERROR",
      ok: false,
      error: err.message,
      sources: urlSources[url].join(", ")
    });
  }
}

const broken = results.filter(r => !r.ok);
console.log(`\nResults: ${results.length - broken.length} OK, ${broken.length} BROKEN`);
if (broken.length > 0) {
  console.log("\nBroken URLs:");
  for (const b of broken) {
    console.log(`- [${b.status}] ${b.url} (in ${b.sources})`);
  }
} else {
  console.log("\nAll image URLs verified successfully!");
}

