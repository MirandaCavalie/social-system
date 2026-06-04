#!/usr/bin/env node
/**
 * Scaffold a new explainer short from templates/explainer.
 *
 *   npm run new mi-tema              → videos/NN-mi-tema (auto-numbered)
 *   npm run new -- --list            → list existing videos
 *   npm run new -- --sync-design     → copy shared/design.md into every video
 *
 * Offline & deterministic: copies the template folder, then stamps the project name.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const VIDEOS = path.join(ROOT, "videos");
const TEMPLATE = path.join(ROOT, "templates", "explainer");
const MASTER_DESIGN = path.join(ROOT, "shared", "design.md");

const args = process.argv.slice(2);

function slugify(s) {
  return String(s)
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function listVideoDirs() {
  const entries = await fs.readdir(VIDEOS, { withFileTypes: true }).catch(() => []);
  return entries.filter((e) => e.isDirectory()).map((e) => e.name).sort();
}

async function nextPrefix() {
  const dirs = await listVideoDirs();
  let max = 0;
  for (const d of dirs) {
    const m = d.match(/^(\d+)-/);
    if (m) max = Math.max(max, parseInt(m[1], 10));
  }
  return String(max + 1).padStart(2, "0");
}

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  for (const entry of await fs.readdir(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) await copyDir(s, d);
    else await fs.copyFile(s, d);
  }
}

async function stampName(dir, name) {
  for (const file of ["meta.json", "package.json"]) {
    const p = path.join(dir, file);
    const txt = await fs.readFile(p, "utf8");
    await fs.writeFile(p, txt.replaceAll("__VIDEO_NAME__", name));
  }
}

async function syncDesign() {
  const design = await fs.readFile(MASTER_DESIGN, "utf8");
  const dirs = await listVideoDirs();
  let n = 0;
  for (const d of dirs) {
    const target = path.join(VIDEOS, d, "design.md");
    await fs.writeFile(target, design);
    n++;
  }
  console.log(`✓ Synced shared/design.md → ${n} video(s).`);
}

async function main() {
  if (args.includes("--list")) {
    const dirs = await listVideoDirs();
    console.log(dirs.length ? dirs.map((d) => "  • " + d).join("\n") : "  (no videos yet)");
    return;
  }
  if (args.includes("--sync-design")) return syncDesign();

  const raw = args.find((a) => !a.startsWith("-"));
  if (!raw) {
    console.error("Usage: npm run new <nombre-del-short>\n       npm run new -- --list | --sync-design");
    process.exit(1);
  }

  const slug = slugify(raw);
  const name = `${await nextPrefix()}-${slug}`;
  const dest = path.join(VIDEOS, name);

  if (await fs.stat(dest).then(() => true).catch(() => false)) {
    console.error(`✗ ${path.relative(ROOT, dest)} already exists.`);
    process.exit(1);
  }

  await copyDir(TEMPLATE, dest);
  await stampName(dest, name);
  // Overwrite the template design.md with the master so every video stays in sync.
  await fs.copyFile(MASTER_DESIGN, path.join(dest, "design.md"));

  console.log(`✓ Created videos/${name}\n`);
  console.log("Next:");
  console.log(`  cd "videos/${name}"`);
  console.log("  npm run dev        # live preview (keep running)");
  console.log("  # edit index.html with the hyperframes skill");
  console.log("  npm run check      # lint + validate + inspect");
  console.log("  npm run render     # → renders/<name>.mp4");
}

main().catch((e) => { console.error(e); process.exit(1); });
