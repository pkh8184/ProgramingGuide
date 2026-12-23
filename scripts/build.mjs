// content/*.md를 읽어 dist/에 HTML을 만든다.
import fs from 'node:fs';
import path from 'node:path';
import { Marked } from 'marked';
import hljs from 'highlight.js/lib/core';
import csharp from 'highlight.js/lib/languages/csharp';
import { dictHeading, explain, incomplete, loadDictionary, undocumented } from './dictionary.mjs';
import { extractSnippets, parseInfo, scriptName } from './snippets.mjs';

hljs.registerLanguage('csharp', csharp);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sections = JSON.parse(fs.readFileSync('content/toc.json', 'utf8'));
const slugs = sections.flatMap((s) => s.pages);

const PREVIEW = `<div class="game">
<canvas id="game" width="960" height="540" tabindex="0" role="img" aria-label="코인 러시 미리 해보기. WASD나 방향키로 움직인다."></canvas>
</div>`;

const dictionary = loadDictionary(slugs);
let current = '';
let headings = [];
let checks = 0;
const marked = new Marked({
  renderer: {
    code({ text, lang }) {
      const info = parseInfo(lang);
      if (info.lang !== 'csharp') return `<pre class="form"><code>${esc(text)}</code></pre>\n`;
      const name = info.isFile ? `${scriptName(text)}.cs` : info.error ? `오류가 나는 코드 (${info.error})` : '예제';
      const copy = info.error ? '' : '<button type="button" class="copy">복사</button>';
      return `<figure class="code${info.error ? ' bad' : ''}"><figcaption><span>${name}</span>${copy}</figcaption><pre><code>${hljs.highlight(text, { language: 'csharp' }).value}</code></pre></figure>\n${info.error ? '' : explain(text, dictionary, current, info.isFile)}`;
    },
    heading({ tokens, depth, text }) {
      if (depth === 3 && current.startsWith('dict-')) {
        const { name, id } = dictHeading(text);
        return `<h3 id="${id}">${esc(name)}</h3>\n`;
      }
      const html = this.parser.parseInline(tokens);
      if (depth !== 2) return `<h${depth}>${html}</h${depth}>\n`;
      const id = `s${headings.length + 1}`;
      headings.push({ id, html });
      return `<h2 id="${id}">${html}</h2>\n`;
    },
    table(token) {
      const row = (cells, tag) => `<tr>${cells.map((c) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`).join('')}</tr>`;
      return `<div class="table"><table><thead>${row(token.header, 'th')}</thead><tbody>${token.rows.map((r) => row(r, 'td')).join('')}</tbody></table></div>\n`;
    },
    listitem(item) {
      const body = this.parser.parse(item.tokens, item.loose);
      if (!item.task) return `<li>${body}</li>\n`;
      return `<li class="task"><label><input type="checkbox" data-check="${checks++}"><span>${body.replace(/^<input[^>]*>\s*/, '')}</span></label></li>\n`;
    },
  },
});

const pages = new Map();
for (const slug of slugs) {
  const source = fs.readFileSync(`content/${slug}.md`, 'utf8');
  const [, title, summary, body] = source.match(/^# (.+)\r?\n> (.+)\r?\n([\s\S]*)$/);
  current = slug;
  headings = [];
  checks = 0;
  const html = marked.parse(body).replace('<p>{{preview}}</p>', PREVIEW);
  const text = body.replace(/^(### .+?) \{.+\}$/gm, '$1').replace(/\]\([^)]*\)/g, ']').replace(/[#>*`|[\]{}]/g, ' ').replace(/\s+/g, ' ');
  pages.set(slug, { slug, title, summary, html, headings, text, hasGame: html.includes('id="game"') });
}

function sidebar(current) {
  return sections.map((s) => `<section><h2>${s.title}</h2><ul>${s.pages.map((p) =>
    `<li><a href="${p}.html" data-page="${p}"${p === current ? ' aria-current="page"' : ''}>${esc(pages.get(p).title)}</a></li>`).join('')}</ul></section>`).join('');
}

function layout({ title, description, slug = '', main, game }) {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#09090b">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="style.css">
</head>
<body data-slug="${slug}">
<a class="skip" href="#main">본문으로 이동</a>
<header>
<button type="button" id="menu" aria-expanded="false" aria-controls="side">목차</button>
<a class="brand" href="index.html">Unity C# 가이드</a>
</header>
<nav id="side" aria-label="목차">
<div class="search"><label for="q">검색</label><input id="q" type="search" placeholder="변수, 충돌, CS0103" autocomplete="off"></div>
<div id="results" hidden></div>
<div id="toc">${sidebar(slug)}</div>
</nav>
<main id="main">${main}</main>
<script src="search-index.js"></script>
<script src="site.js"></script>
${game ? '<script src="game.js"></script>' : ''}
</body>
</html>`;
}

function article(page, i) {
  const section = sections.find((s) => s.pages.includes(page.slug));
  const prev = pages.get(slugs[i - 1]);
  const next = pages.get(slugs[i + 1]);
  return `<article>
<p class="where">${section.title}</p>
<h1>${esc(page.title)}</h1>
<p class="summary">${esc(page.summary)}</p>
${page.headings.length > 2 ? `<ul class="here">${page.headings.map((h) => `<li><a href="#${h.id}">${h.html}</a></li>`).join('')}</ul>` : ''}
${page.html}
<div class="done"><button type="button" id="done" aria-pressed="false">이 페이지 완료</button></div>
<div class="turn">
${prev ? `<a href="${prev.slug}.html"><small>이전</small>${esc(prev.title)}</a>` : '<span></span>'}
${next ? `<a class="next" href="${next.slug}.html"><small>다음</small>${esc(next.title)}</a>` : '<span></span>'}
</div>
</article>`;
}

const home = `<div class="hero">
<div>
<h1>Unity C# 가이드</h1>
<p class="summary">변수부터 시작해 2D 게임 ‘코인 러시’를 직접 만드는 데까지 갑니다. 코딩을 처음 하는 사람을 기준으로 썼습니다.</p>
<p class="go"><a class="primary" id="resume" href="${slugs[0]}.html">처음부터 시작</a><a href="game-overview.html">예시 게임 만들기</a></p>
<p id="progress" class="muted"></p>
</div>
${PREVIEW}
</div>
<div class="map">${sections.map((s) => `<section><div><h2>${s.title}</h2><p>${s.desc}</p></div><ul>${s.pages.map((p) =>
  `<li><a href="${p}.html" data-page="${p}">${esc(pages.get(p).title)}</a></li>`).join('')}</ul></section>`).join('')}</div>`;

fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('assets', 'dist', { recursive: true });
fs.writeFileSync('dist/index.html', layout({ title: 'Unity C# 가이드', description: '코딩을 처음 하는 사람을 위한 Unity C# 가이드', main: home, game: true }));
slugs.forEach((slug, i) => {
  const p = pages.get(slug);
  fs.writeFileSync(`dist/${slug}.html`, layout({ title: `${p.title} - Unity C# 가이드`, description: p.summary, slug, main: article(p, i), game: p.hasGame }));
});
fs.writeFileSync('dist/search-index.js', `window.PAGES = ${JSON.stringify([...pages.values()].map(({ slug, title, summary, text }) => ({ slug, title, summary, text, names: dictionary.filter((d) => d.slug === slug).flatMap((d) => [d.name, ...d.name.split('.')].map((n) => [n.toLowerCase(), d.id])) })))};\n`);

const broken = [];
const snippets = slugs.flatMap((slug) => extractSnippets(fs.readFileSync(`content/${slug}.md`, 'utf8')).map((s) => ({ ...s, slug })));
broken.push(...undocumented(snippets, dictionary), ...incomplete(slugs));
for (const file of fs.readdirSync('dist').filter((f) => f.endsWith('.html'))) {
  const html = fs.readFileSync(path.join('dist', file), 'utf8');
  for (const [, href, id] of html.matchAll(/href="([^"#:]+)(?:#([^"]+))?"/g)) {
    const target = path.join('dist', href);
    if (!fs.existsSync(target) || (id && !fs.readFileSync(target, 'utf8').includes(`id="${id}"`))) broken.push(`${file} -> ${href}${id ? `#${id}` : ''}`);
  }
  if (html.includes('{{')) broken.push(`${file}: 바뀌지 않은 {{ }}`);
}
const unused = fs.readdirSync('content').filter((f) => f.endsWith('.md') && !slugs.includes(f.slice(0, -3)));
for (const f of unused) broken.push(`toc.json에 없는 파일: ${f}`);
if (broken.length) {
  console.error(broken.join('\n'));
  process.exit(1);
}
console.log(`${slugs.length + 1}개 페이지 생성: dist/index.html`);
