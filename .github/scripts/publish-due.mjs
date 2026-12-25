import fs from 'node:fs';
import path from 'node:path';

const BLOG_DIR = path.join('data', 'blog');
const LOG = path.join('data', 'published-log.json');
const now = Date.now();

const log = fs.existsSync(LOG) ? JSON.parse(fs.readFileSync(LOG, 'utf8')) : { published: [] };
const done = new Set(log.published.map((e) => e.slug));

const due = fs
  .readdirSync(BLOG_DIR)
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(fs.readFileSync(path.join(BLOG_DIR, f), 'utf8')))
  .filter((p) => p.publishAt && Date.parse(p.publishAt) <= now && !done.has(p.slug));

const out = process.env.GITHUB_OUTPUT;
if (due.length === 0) {
  console.log('Nothing due.');
  if (out) fs.appendFileSync(out, 'changed=false\n');
} else {
  for (const p of due) log.published.push({ slug: p.slug, publishAt: p.publishAt });
  fs.writeFileSync(LOG, JSON.stringify(log, null, 2) + '\n');
  const slugs = due.map((p) => p.slug).join(', ');
  console.log('Due:', slugs);
  if (out) fs.appendFileSync(out, `changed=true\nslugs=${slugs}\n`);
}
