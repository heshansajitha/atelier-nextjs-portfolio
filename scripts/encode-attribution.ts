import { readFileSync, writeFileSync } from "node:fs";

const credit = {
  name: "Sajitha Heshan",
  handle: "@heshansajitha",
  template: "Atelier Engineering Portfolio",
  repo: "https://github.com/heshansajitha/atelier-portfolio",
  studio: "https://github.com/heshansajitha",
  license: "MIT",
};

function fingerprint(value: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

const payload = Buffer.from(JSON.stringify(credit), "utf8").toString("base64");
const file = "lib/core/attribution.ts";
const source = readFileSync(file, "utf8")
  .replace(/const PAYLOAD = ".*";/, `const PAYLOAD = "${payload}";`)
  .replace(/const CHECKSUM = ".*";/, `const CHECKSUM = "${fingerprint(payload)}";`);
writeFileSync(file, source);
console.log("Attribution updated.");
