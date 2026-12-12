import fs from "node:fs";

const pkg = JSON.parse(fs.readFileSync("package.json", "utf8"));
const missing = [];

const check = (key, value) => {
  if (typeof value === "object" && value !== null) {
    for (const v of Object.values(value)) check(key, v);
    return;
  }
  if (value.includes("*")) {
    const dir = value.slice(2, value.indexOf("*"));
    if (!fs.existsSync(dir)) missing.push(`${key} -> ${dir}`);
  } else if (!fs.existsSync(value)) {
    missing.push(`${key} -> ${value}`);
  }
};

for (const [key, value] of Object.entries(pkg.exports)) check(key, value);

if (missing.length) {
  console.error("Missing export targets:\n" + missing.join("\n"));
  process.exit(1);
}

console.log("All export paths exist");
