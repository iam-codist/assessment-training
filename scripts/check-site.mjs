import { readFile, readdir, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, 'dist');
const { basePath, brand, policies } = JSON.parse(await readFile(path.join(root, 'site.config.json'), 'utf8'));
const catalog = JSON.parse(await readFile(path.join(root, 'catalog.json'), 'utf8'));
const index = JSON.parse(await readFile(path.join(dist, 'search-index.json'), 'utf8'));
const track = catalog.tracks[0];
assert.equal(index.length, catalog.questions.length + track.lessons.length, 'Search index must include every question and track lesson');
assert.equal(new Set(index.map(q => q.id)).size, index.length);
async function allFiles(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const name = path.join(dir, entry.name); if (entry.isDirectory()) files.push(...await allFiles(name)); else files.push(name);
  }
  return files;
}
const files = await allFiles(dist);
const checked = new Set(); let htmlCount = 0;
for (const file of files.filter(f => f.endsWith('.html'))) {
  htmlCount++;
  const html = await readFile(file, 'utf8');
  assert.match(html, /<html lang="en">/);
  assert.ok(html.match(/<title>(.*?)<\/title>/)?.[1].includes(brand), `${file}: page title must include the site brand`);
  const relative = path.relative(dist, file).split(path.sep).join('/');
  if (relative === 'lab/index.html') {
    assert.match(html, /id="root"/);
    assert.match(html, /type="module"/);
  } else {
    assert.match(html, /id="main"/);
    const footer = html.match(/<footer class="footer site-footer">([\s\S]*?)<\/footer>/)?.[1];
    assert.ok(footer, `${relative}: shared site footer is required`);
    assert.ok(footer.includes(`${brand} and contributors`), `${relative}: footer credits must use the site brand`);
    for (const [slug] of policies) {
      const policyLink = `href="${basePath}policies/${slug}/"`;
      assert.ok(footer.includes(policyLink), `${relative}: missing ${slug} policy link`);
      if (relative === `policies/${slug}/index.html`) {
        assert.ok(footer.includes(`${policyLink} aria-current="page"`), `${relative}: mark the current policy`);
      }
    }
    assert.ok(html.includes(`class="global-search" href="${basePath}search/"`), `${relative}: search must be directly reachable`);
  }
  for (const [, url] of html.matchAll(/(?:href|src|action)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|#)/.test(url)) continue;
    if (!relative.startsWith('lab/')) assert.ok(url.startsWith(basePath), `${file}: URL misses Pages base path: ${url}`);
    const pathname = decodeURIComponent(new URL(url, 'https://example.test' + basePath + relative).pathname);
    assert.ok(pathname.startsWith(basePath), `${file}: local link leaves the project: ${url}`);
    let target = path.join(dist, pathname.slice(basePath.length));
    if (pathname.endsWith('/')) target = path.join(target, 'index.html');
    if (!checked.has(target)) { await access(target); checked.add(target); }
  }
}
assert.equal(await readFile(path.join(dist, 'lab/favicon.svg'), 'utf8'), await readFile(path.join(dist, 'site/favicon.svg'), 'utf8'), 'Library and Lab must share the same brand icon');
const home = await readFile(path.join(dist, 'index.html'), 'utf8');
const homeContent = home.split('<main id="main"')[1].split('</main>')[0];
for (const category of Object.keys(catalog.counts)) {
  assert.ok(homeContent.includes(`href="${basePath}topics/${category}/"`), `Home must link to ${category}`);
}
for (const set of [1, 2, 3]) {
  assert.ok(homeContent.includes(`href="${basePath}mock-tests/set-${set}/"`), `Home must link directly to mock set ${set}`);
}
assert.ok(homeContent.includes(`action="${basePath}search/"`), 'Home search must work with a standard form submission');
for (const q of catalog.questions) {
  const route = `${basePath}questions/${q.id.toLowerCase()}/`;
  const html = await readFile(path.join(dist, 'questions', q.id.toLowerCase(), 'index.html'), 'utf8');
  assert.ok(index.some(entry => entry.id === q.id && entry.url === route));
  assert.match(html, /class="prose lesson-body"/);
  if (q.category === 'coding') {
    assert.equal((html.match(/class="solution-panel"/g) ?? []).length, 4, `${q.id}: four language panels`);
    assert.match(html, /C, C\+\+, Python and Java/);
  }
  if (q.status !== 'outline') {
    assert.ok(['easy', 'medium', 'hard'].includes(q.difficulty), q.id);
    assert.equal(index.find(entry => entry.id === q.id).difficulty, q.difficulty);
    assert.ok(html.includes(`difficulty-${q.difficulty}`), q.id);
    assert.match(html, /<summary>Show answer and explanation<\/summary>/, q.id);
    const lesson = html.split('<article class="prose lesson-body">')[1].split('</article>')[0];
    assert.doesNotMatch(lesson, /<details[^>]*\bopen/, `${q.id}: answers must start closed`);
    if (q.category === 'technical-mcqs' && q.topic === 'cs-fundamentals') {
      const prompt = lesson.split('<details')[0];
      assert.match(prompt, /<h2 id="options">Options<\/h2>/, q.id);
      assert.deepEqual([...prompt.matchAll(/<tr><td>([A-D])<\/td><td>/g)].map(match => match[1]), ['A', 'B', 'C', 'D'], q.id);
    }
  }
}
const trackPath = `tracks/${track.id}/`;
const overview = await readFile(path.join(dist, trackPath, 'index.html'), 'utf8');
assert.ok(homeContent.includes(`href="${basePath}${trackPath}"`));
for (const [i, lesson] of track.lessons.entries()) {
  const route = `${trackPath}lessons/${lesson.id.toLowerCase()}/`;
  const html = await readFile(path.join(dist, route, 'index.html'), 'utf8');
  assert.ok(overview.includes(`href="${basePath}${route}"`), `${lesson.id}: overview link`);
  assert.ok(index.some(item => item.id === lesson.id && item.url === basePath + route));
  assert.match(html, /<summary>Show answer and explanation<\/summary>/);
  assert.doesNotMatch(html.split('<article class="prose lesson-body">')[1].split('</article>')[0], /<details[^>]*\bopen/);
  if (i < track.lessons.length - 1) assert.ok(html.includes(`href="${basePath}${trackPath}lessons/${track.lessons[i + 1].id.toLowerCase()}/"`));
  assert.ok(html.includes(`${trackStageForCheck(lesson.stage)}`));
}
function trackStageForCheck(stage) { return stage === 'classroom' ? 'Classroom recap' : 'Guided extension'; }
const practiceGuide = await readFile(path.join(dist, 'guide', 'assessment-practice', 'index.html'), 'utf8');
for (const set of [1, 2, 3]) {
  const route = `mock-tests/set-${set}/`;
  const mock = await readFile(path.join(dist, route, 'index.html'), 'utf8');
  const review = JSON.parse(await readFile(path.join(dist, route, 'review.json'), 'utf8'));
  assert.ok(practiceGuide.includes(`href="${basePath}${route}"`));
  assert.match(mock, /id="mock-start"/);
  assert.equal((mock.match(/badge difficulty difficulty-/g) ?? []).length, 47);
  assert.match(mock, /data-minutes="[1-9]\d*" autocomplete="off" hidden/);
  assert.match(mock, /id="mock-clock" role="timer"/);
  assert.match(mock, /<dialog id="mock-navigator"/);
  assert.match(mock, /<dialog id="mock-confirm"/);
  assert.match(mock, /id="mock-keep-working" autofocus>Go back/);
  assert.match(mock, /id="mock-submit-anyway">Submit anyway/);
  assert.equal((mock.match(/class="mock-jump"/g) ?? []).length, 47);
  assert.equal((mock.match(/aria-pressed="false" aria-label="Mark question/g) ?? []).length, 47);
  assert.equal((mock.match(/type="radio"/g) ?? []).length, 45 * 4);
  assert.equal((mock.match(/<textarea /g) ?? []).length, 2);
  assert.equal((mock.match(/data-review hidden><\/div>/g) ?? []).length, 47);
  assert.doesNotMatch(mock, /<h2>Explanation<\/h2>|Show answer and explanation/);
  assert.equal(review.length, 47);
  const topicTotals = new Map();
  for (const [i, item] of review.entries()) {
    assert.equal(item.id, `PS${set}-${String(i + 1).padStart(2, '0')}`);
    assert.ok(mock.includes(`data-question="${item.id}"`));
    assert.match(item.review, /<h2>Explanation<\/h2>/);
    if (i < 45) {
      assert.match(item.key, /^[A-D]$/);
      const { name, practiceUrl } = item.topic;
      assert.ok(name);
      assert.ok(practiceUrl.startsWith(`${basePath}topics/`));
      await access(path.join(dist, practiceUrl.slice(basePath.length), 'index.html'));
      topicTotals.set(name, (topicTotals.get(name) ?? 0) + 1);
    } else {
      assert.equal(item.key, null);
      assert.equal(item.topic, null);
    }
  }
  assert.deepEqual([...topicTotals.values()], [10, 3, 2, 2, 5, 5, 4, 4, 5, 5]);
}
console.log(`Site checks passed: ${htmlCount} HTML pages, ${catalog.total} question routes, full search coverage, collapsed answers and all local links/assets.`);
