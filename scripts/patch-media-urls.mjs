/**
 * One-time helper: replaces hardcoded legacy AWS S3 URLs with mediaUrl().
 * Run: node scripts/patch-media-urls.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const srcRoot = path.join(__dirname, "..", "src");

const LEGACY =
  /https:\/\/bugzapper-bucket\.s3\.ap-southeast-2\.amazonaws\.com\/\$\{([^}]+)\}/g;

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walk(p, out);
    else if (/\.(jsx|js|tsx|ts)$/.test(name)) out.push(p);
  }
  return out;
}

let changed = 0;
for (const file of walk(srcRoot)) {
  let text = fs.readFileSync(file, "utf8");
  if (!text.includes("bugzapper-bucket.s3.ap-southeast-2.amazonaws.com")) continue;
  const next = text.replace(LEGACY, "${mediaUrl($1)}");
  if (next === text) continue;
  const importLine = `import { mediaUrl } from "@/utils/mediaUrl";`;
  let final = next;
  if (!next.includes('from "@/utils/mediaUrl"') && !next.includes("from '@/utils/mediaUrl'")) {
    const lines = next.split("\n");
    let insertAt = 0;
    if (lines[0]?.startsWith('"use client"') || lines[0]?.startsWith("'use client'")) {
      insertAt = 1;
      if (lines[1] === "") insertAt = 2;
    }
    lines.splice(insertAt, 0, importLine);
    final = lines.join("\n");
  }
  fs.writeFileSync(file, final, "utf8");
  changed++;
  console.log("patched", path.relative(srcRoot, file));
}
console.log("done, files:", changed);
