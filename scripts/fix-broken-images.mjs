import fs from "fs";
import path from "path";

const replacements = {
  "photo-1603262110263-fb010d6e75dc": "photo-1477587458883-47145ed94245",
  "photo-1626083049103-60fcf1e2920f": "photo-1602216056096-3b40cc0c9944",
  "photo-1591557304122-91a9244634f1": "photo-1615836245337-f5b9b2303f10",
  "photo-1596701062351-8c2c14d1fdd1": "photo-1582510003544-4d00b7f74220",
  "photo-1598285521503-4f2425b7a0d4": "photo-1516483638261-f4dbaf036963",
  "photo-1600100397608-f010e4272197": "photo-1620766182966-c6eb5ed2b788",
  "photo-1622308644420-a7d0c3558830": "photo-1544735716-392fe2489ffa",
  "photo-1626014303757-646654a169b2": "photo-1596401057633-54a8fe8ef647",
};

const dirs = [path.join(process.cwd(), "data"), path.join(process.cwd(), "components")];

for (const dir of dirs) {
  if (!fs.existsSync(dir)) continue;
  const files = fs.readdirSync(dir).filter(f => f.endsWith(".ts") || f.endsWith(".tsx"));
  for (const file of files) {
    const filePath = path.join(dir, file);
    let content = fs.readFileSync(filePath, "utf-8");
    let changed = false;
    for (const [bad, good] of Object.entries(replacements)) {
      if (content.includes(bad)) {
        content = content.replaceAll(bad, good);
        changed = true;
      }
    }
    if (changed) {
      fs.writeFileSync(filePath, content, "utf-8");
      console.log(`Updated images in ${file}`);
    }
  }
}

