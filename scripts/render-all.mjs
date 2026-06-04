#!/usr/bin/env node
/**
 * Batch-render every short under videos/ to /renders/<name>.mp4.
 *
 *   npm run render:all                 → render all videos
 *   npm run render:all -- 01 03        → render only matching videos (by name substring)
 *
 * Runs `hyperframes render` per project (sequential — rendering is CPU/GPU heavy).
 */
import { promises as fs } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const VIDEOS = path.join(ROOT, "videos");
const RENDERS = path.join(ROOT, "renders");
const filters = process.argv.slice(2).filter((a) => !a.startsWith("-"));

async function videoProjects() {
  const out = [];
  for (const e of await fs.readdir(VIDEOS, { withFileTypes: true }).catch(() => [])) {
    if (!e.isDirectory()) continue;
    const hasIndex = await fs.stat(path.join(VIDEOS, e.name, "index.html")).then(() => true).catch(() => false);
    if (hasIndex) out.push(e.name);
  }
  return out.sort();
}

async function main() {
  await fs.mkdir(RENDERS, { recursive: true });
  let projects = await videoProjects();
  if (filters.length) projects = projects.filter((p) => filters.some((f) => p.includes(f)));

  if (!projects.length) { console.log("No matching video projects with index.html."); return; }

  console.log(`Rendering ${projects.length} video(s):\n${projects.map((p) => "  • " + p).join("\n")}\n`);
  const results = [];
  for (const name of projects) {
    const cwd = path.join(VIDEOS, name);
    const output = path.join(RENDERS, `${name}.mp4`);
    console.log(`▶ ${name} → renders/${name}.mp4`);
    const r = spawnSync("npx", ["--yes", "hyperframes@0.6.71", "render", "--output", output], {
      cwd, stdio: "inherit", shell: process.platform === "win32",
    });
    results.push({ name, ok: r.status === 0 });
  }

  console.log("\nSummary:");
  for (const { name, ok } of results) console.log(`  ${ok ? "✓" : "✗"} ${name}`);
  if (results.some((r) => !r.ok)) process.exit(1);
}

main().catch((e) => { console.error(e); process.exit(1); });
