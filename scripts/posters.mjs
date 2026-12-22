/**
 * Fetches the poster frame of every video in lib/content.ts from Google Drive and saves two sizes
 * of it to public/posters, plus their dimensions in lib/posters.json.
 *
 *   npm run posters            only the videos that have no poster yet
 *   npm run posters -- --all   every video again
 *
 * Run it after adding a video. The site itself never waits on Google for a poster.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const OUT = 'public/posters';
const JSON_FILE = 'lib/posters.json';
const all = process.argv.includes('--all');

const source = await readFile('lib/content.ts', 'utf8');
const clips = [...source.matchAll(/id: '([\w-]+)',[^\n]*drive: '([\w-]+)'/g)].map(([, id, drive]) => ({ id, drive }));
const known = JSON.parse(await readFile(JSON_FILE, 'utf8').catch(() => '{}'));
const posters = all ? {} : Object.fromEntries(clips.filter((c) => known[c.id]).map((c) => [c.id, known[c.id]]));
await mkdir(OUT, { recursive: true });

const queue = clips.filter((c) => !posters[c.id]);
const failed = [];
async function worker() {
  for (let clip = queue.shift(); clip; clip = queue.shift()) {
    try {
      const response = await fetch(`https://drive.google.com/thumbnail?id=${clip.drive}&sz=w1280`, {
        signal: AbortSignal.timeout(30_000),
      });
      if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) throw new Error(`HTTP ${response.status}`);
      const image = sharp(Buffer.from(await response.arrayBuffer()));
      const { width, height } = await image.metadata();
      const sizes = width < height ? [360, 720] : [480, 960];
      for (const [i, size] of sizes.entries()) {
        await image.clone().resize({ width: size, withoutEnlargement: true }).webp({ quality: i ? 72 : 68, effort: 6 }).toFile(`${OUT}/${clip.id}${i ? '-lg' : ''}.webp`);
      }
      posters[clip.id] = { w: width, h: height };
    } catch (error) {
      failed.push(`${clip.id}: ${error.message}`);
    }
  }
}
await Promise.all(Array.from({ length: 6 }, worker));

const ordered = Object.fromEntries(clips.filter((c) => posters[c.id]).map((c) => [c.id, posters[c.id]]));
await writeFile(JSON_FILE, `${JSON.stringify(ordered, null, 2)}\n`);
console.log(`${Object.keys(ordered).length} of ${clips.length} posters ready`);
if (failed.length) {
  console.error(`Failed (is the video shared as "Anyone with the link"?):\n  ${failed.join('\n  ')}`);
  process.exitCode = 1;
}
