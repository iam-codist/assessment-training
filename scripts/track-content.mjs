import { readFile, readdir, access } from 'node:fs/promises';
import path from 'node:path';
import { compile } from '@mdx-js/mdx';
import remarkGfm from 'remark-gfm';
import YAML from 'yaml';

// Track lessons have their own structure; assessment question IDs remain unchanged.
export async function loadTrack(root) {
  const directory = 'tracks/fullstack-spring-boot';
  const track = JSON.parse(await readFile(path.join(root, directory, 'track.json'), 'utf8'));
  const lessons = [];
  const ids = new Set(); const orders = new Set(); const slugs = new Set();
  const walk = (node, fn) => { fn(node); for (const child of node.children ?? []) walk(child, fn); };
  for (const name of (await readdir(path.join(root, directory))).filter(name => name.endsWith('.mdx'))) {
    const file = `${directory}/${name}`;
    const raw = await readFile(path.join(root, file), 'utf8');
    const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!match) throw new Error(`${file}: frontmatter required`);
    const meta = YAML.parse(match[1]); const body = match[2].trim() + '\n';
    for (const key of ['id', 'slug', 'title', 'module', 'stage', 'summary', 'updated', 'source']) {
      if (typeof meta[key] !== 'string' || !meta[key].trim()) throw new Error(`${file}: missing ${key}`);
    }
    if (!/^FS\d{2}$/.test(meta.id) || ids.has(meta.id)) throw new Error(`${file}: invalid or duplicate lesson ID`);
    if (!/^[a-z0-9-]+$/.test(meta.slug) || slugs.has(meta.slug) || !name.startsWith(meta.id.toLowerCase() + '-')) throw new Error(`${file}: invalid slug or filename`);
    if (!Number.isInteger(meta.order) || meta.order < 1 || orders.has(meta.order)) throw new Error(`${file}: invalid order`);
    if (!Number.isInteger(meta.minutes) || meta.minutes < 1) throw new Error(`${file}: invalid reading time`);
    if (!track.modules.some(m => m.id === meta.module) || !['classroom', 'extension'].includes(meta.stage)) throw new Error(`${file}: invalid module or stage`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.updated)) throw new Error(`${file}: invalid updated date`);
    if (/\/Users\/|chatgpt-conversation:|chatgpt\.com\/c\/|sk-proj-|gh[pousr]_[a-zA-Z0-9]{20,}/.test(raw)) throw new Error(`${file}: private source text`);
    for (const heading of ['Learn', 'Example', 'In My First App', 'Practice', 'Check your understanding']) {
      if (!body.includes(`## ${heading}\n`)) throw new Error(`${file}: missing ${heading}`);
    }
    const links = [];
    await compile(body, { remarkPlugins: [remarkGfm, () => tree => walk(tree, node => {
      if (node.type === 'link' || node.type === 'image') links.push(node.url);
      if (['mdxjsEsm', 'mdxFlowExpression', 'mdxTextExpression'].includes(node.type)) throw new Error(`${file}: executable MDX is not supported`);
      if (node.type.startsWith('mdxJsx') && (!['details', 'summary'].includes(node.name) || node.attributes.length)) throw new Error(`${file}: use plain Markdown with details/summary only`);
    })] });
    for (const url of links) {
      if (/^(https?:|mailto:|#)/.test(url)) continue;
      const target = path.resolve(root, directory, decodeURIComponent(url.split('#')[0]));
      if (/^[a-z]+:/i.test(url) || url.startsWith('/') || !target.startsWith(root + path.sep)) throw new Error(`${file}: invalid link ${url}`);
      await access(target);
    }
    ids.add(meta.id); orders.add(meta.order); slugs.add(meta.slug);
    lessons.push({ ...meta, file, readPath: file.replace(/^tracks\//, 'docs/tracks/').replace(/\.mdx$/, '.md'), body });
  }
  lessons.sort((a, b) => a.order - b.order);
  if (!lessons.length || lessons.some((l, i) => l.order !== i + 1)) throw new Error('Track lesson order must be contiguous');
  return { ...track, lessons };
}
