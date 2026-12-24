// content/*.md를 읽어 dist/에 HTML을 만든다.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { Marked } from 'marked';
import hljs from 'highlight.js/lib/core';
import csharp from 'highlight.js/lib/languages/csharp';
import { dictHeading, explain, incomplete, linkTerms, loadDictionary, undocumented, withUsage } from './dictionary.mjs';
import { extractSnippets, parseInfo, scriptName } from './snippets.mjs';

hljs.registerLanguage('csharp', csharp);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sections = JSON.parse(fs.readFileSync('content/toc.json', 'utf8'));
const slugs = sections.flatMap((s) => s.pages);

// 1년 과정 두 개: 이름은 과정 페이지의 주소, 순서는 같은 이름의 json에 있다
const courses = [['year', '게임 과정'], ['year-code', '수학·코테']].map(([slug, name]) => {
  const months = JSON.parse(fs.readFileSync(`content/${slug}.json`, 'utf8'));
  return { slug, name, months, days: months.flatMap((m) => m.pages) };
});

const PREVIEW = `<div class="game">
<canvas id="game" width="960" height="540" tabindex="0" role="img" aria-label="코인 러시 미리 해보기. WASD나 방향키로 움직인다."></canvas>
</div>`;

// 완료 표시를 다른 기기로 옮기는 칸
const BACKUP = `<div class="backup">
<p><button type="button" id="save-out">완료 표시 복사</button></p>
<label for="save-code">다른 기기에서 복사한 코드</label>
<textarea id="save-code" rows="3" spellcheck="false" autocomplete="off"></textarea>
<p><button type="button" id="save-in">불러오기</button></p>
<p id="save-note" role="status"></p>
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
      const name = info.error ? `오류가 나는 코드 (${info.error})` : info.isFile ? `${scriptName(text)}.cs` : '예제';
      const copy = info.error ? '' : '<button type="button" class="copy">복사</button>';
      return `<figure class="code${info.error ? ' bad' : ''}"><figcaption><span>${name}</span>${copy}</figcaption><pre><code>${linkTerms(text, hljs.highlight(text, { language: 'csharp' }).value, dictionary)}</code></pre></figure>\n${info.error ? '' : explain(text, dictionary, current, info.isFile)}`;
    },
    heading({ tokens, depth, text }) {
      if (depth === 3 && current.startsWith('dict-')) {
        const { name, id } = dictHeading(text);
        headings.at(-1)?.items.push({ id, html: esc(name) });
        return `<h3 id="${id}">${esc(name)}</h3>\n`;
      }
      const html = this.parser.parseInline(tokens);
      if (depth === 3 && headings.length) {
        const parent = headings.at(-1);
        const id = `${parent.id}-${parent.items.length + 1}`;
        parent.items.push({ id, html });
        return `<h3 id="${id}">${html}</h3>\n`;
      }
      if (depth !== 2) return `<h${depth}>${html}</h${depth}>\n`;
      const id = `s${headings.length + 1}`;
      headings.push({ id, html, items: [] });
      return `<h2 id="${id}">${html}</h2>\n`;
    },
    codespan({ text }) {
      // 긴 이름은 점이나 괄호 뒤에서만 줄이 바뀐다
      return `<code>${esc(text).replace(/([.(])(?=\w)/g, '$1<wbr>')}</code>`;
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

const snippets = slugs.flatMap((slug) => extractSnippets(fs.readFileSync(`content/${slug}.md`, 'utf8')).map((s) => ({ ...s, slug })));
const titles = new Map(slugs.map((s) => [s, fs.readFileSync(`content/${s}.md`, 'utf8').match(/^# (.+)/)[1].trim()]));

// {{year}} 자리에 달마다 날짜 목록을 넣는다
function yearList({ months }) {
  let day = 0;
  return months.map((m) => `## ${m.title}\n\n**목표**: ${m.goal}\n\n<p class="muted">완료 <span data-count="${m.pages.join(' ')}"></span></p>\n<ol class="days" start="${day + 1}">${m.pages.map((p) =>
    `<li value="${++day}"><a href="${p}.html" data-page="${p}">${esc(titles.get(p))}</a></li>`).join('')}</ol>\n`).join('\n');
}

const pages = new Map();
for (const slug of slugs) {
  const source = fs.readFileSync(`content/${slug}.md`, 'utf8');
  const [, title, summary, original] = source.match(/^# (.+)\r?\n> (.+)\r?\n([\s\S]*)$/);
  const body = slug.startsWith('dict-') ? withUsage(slug, original, dictionary, snippets, titles) : original;
  current = slug;
  headings = [];
  checks = 0;
  const course = courses.find((c) => c.slug === slug);
  const html = marked.parse(course ? body.replace('{{year}}', yearList(course)) : body).replace('<p>{{preview}}</p>', PREVIEW)
    .replace('<p>{{backup}}</p>', BACKUP)
    .replace('<p>{{today}}</p>', `<p class="go"><a class="primary" id="today" href="${course?.days[0]}.html">1일째 시작</a><span id="year-count" class="muted">365일 중 0일 완료</span></p>`);
  const text = body.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/^(### .+?) \{.+\}$/gm, '$1').replace(/\]\([^)]*\)/g, ']').replace(/[#>*`|[\]{}]/g, ' ').replace(/\s+/g, ' ');
  pages.set(slug, { slug, title, summary, html, headings, text, hasGame: html.includes('id="game"') });
}

// 내용이 바뀌면 주소도 바뀌어 옛 파일이 쓰이지 않는다
const versions = new Map();
const asset = (name) => `${name}?v=${versions.get(name)}`;

// 지금 묶음의 목록만 넣고, 나머지는 site.js가 제목 자료로 채운다
function sidebar(current) {
  return sections.map((s) => `${s.group ? `<p class="group">${s.group}</p>` : ''}<details${s.pages.includes(current) || (!current && s === sections[0]) ? ' open' : ''}><summary>${s.title}<small data-count="${s.pages.join(' ')}"></small></summary><ul>${(s.pages.includes(current) ? s.pages : []).map((p) =>
    `<li><a href="${p}.html" data-page="${p}"${p === current ? ' aria-current="page"' : ''}>${esc(pages.get(p).title)}</a></li>`).join('')}</ul></details>`).join('');
}

function layout({ title, description, slug = '', main, game }) {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
${slug === '404' ? '<base href="/ProgramingGuide/">\n' : ''}<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#09090b">
<meta name="robots" content="noindex">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="icon-180.png">
<link rel="manifest" href="manifest.json">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="${asset('style.css')}">
</head>
<body data-slug="${slug}">
<a class="skip" href="#main">본문으로 이동</a>
<header>
<button type="button" id="menu" aria-expanded="false" aria-controls="side">목차</button>
<a class="brand" href="index.html">Unity C# 가이드</a>
<nav class="to-year" aria-label="1년 과정">${courses.map((c) => `<a href="${c.slug}.html" data-course="${c.slug}">${c.name}<span></span></a>`).join('')}</nav>
</header>
<nav id="side" aria-label="목차">
<div class="search"><label for="q">검색 <kbd>/</kbd></label><input id="q" type="search" placeholder="점프, private, CS0103" autocomplete="off"></div>
<a class="task-link" href="how-to.html">하고 싶은 것으로 찾기</a>
<div id="results" hidden></div>
<div id="toc">${sidebar(slug)}</div>
</nav>
<main id="main">${main}</main>
<div id="tip" role="tooltip" hidden></div>
<script>window.SEARCH = '${asset('search-index.js')}';</script>
<script src="${asset('data.js')}"></script>
<script src="${asset('site.js')}"></script>
${game ? `<script src="${asset('game.js')}"></script>` : ''}
</body>
</html>`;
}

// 페이지 맨 위의 목록. 묶음(h2)과 그 안의 항목(h3)으로 이동한다.
function pageIndex(headings) {
  if (headings.length < 2) return '';
  const link = (h) => `<a href="#${h.id}">${h.html.replace(/<\/?a[^>]*>/g, '')}</a>`;
  const hasItems = headings.some((h) => h.items.length);
  return `<nav class="index${hasItems ? ' deep' : ''}" id="index" aria-label="이 페이지의 요소"><p>이 페이지의 요소</p><ul>${headings.map((h) =>
    `<li>${link(h)}${h.items.length ? `<ul>${h.items.map((x) => `<li>${link(x)}</li>`).join('')}</ul>` : ''}</li>`).join('')}</ul></nav>`;
}

function article(page, i) {
  const section = sections.find((s) => s.pages.includes(page.slug));
  const prev = pages.get(slugs[i - 1]);
  const next = pages.get(slugs[i + 1]);
  const course = courses.find((c) => c.days.includes(page.slug));
  const today = course ? course.days.indexOf(page.slug) + 1 : 0;
  const tomorrow = course && pages.get(course.days[today]);
  return `<article>
<p class="where"><a href="index.html#${section.pages[0]}">${section.title}</a> ${section.pages.indexOf(page.slug) + 1} / ${section.pages.length}</p>
<h1>${esc(page.title)}</h1>
<p class="summary">${esc(page.summary)}</p>
${pageIndex(page.headings)}
${page.html}
<div class="done"><button type="button" id="done" aria-pressed="false">이 페이지 완료</button>${tomorrow ? `<a class="primary" id="tomorrow" href="${tomorrow.slug}.html" hidden>${today + 1}일째: ${esc(tomorrow.title)}</a>` : ''}</div>
${today ? `<p class="day"><a href="${course.slug}.html">${course.name} ${today}일째</a>${tomorrow && tomorrow !== next ? `<a href="${tomorrow.slug}.html">${today + 1}일째: ${esc(tomorrow.title)}</a>` : ''}</p>` : ''}
<div class="turn">
${prev ? `<a href="${prev.slug}.html"><small>이전 페이지</small>${esc(prev.title)}</a>` : '<span></span>'}
${next ? `<a class="next" href="${next.slug}.html"><small>${tomorrow === next && today ? `${today + 1}일째` : '목차에서 다음'}</small>${esc(next.title)}</a>` : '<span></span>'}
</div>
</article>`;
}

const home = `<div class="hero">
<div>
<h1>Unity C# 가이드</h1>
<p class="summary">작성 문법부터 시작해 2D 게임을 만들고 안드로이드 앱으로 내는 데까지 갑니다. 코딩을 처음 하는 사람을 기준으로 썼습니다.</p>
<p class="go"><a class="primary" id="resume" href="${courses[0].days[0]}.html">처음부터 시작</a><a href="year.html">게임 과정</a><a href="year-code.html">수학·코테 과정</a></p>
<p id="progress" class="muted">날마다 한 페이지씩, 365일 과정 두 개가 있습니다.</p>
</div>
${PREVIEW}
</div>
<div class="ask"><h2>무엇이 필요한가요?</h2><ul>
<li><a href="syntax-sheet.html"><strong>적는 형식을 모르겠다</strong><span>변수, 조건, 반복, 함수의 형식을 한 페이지에서 복사</span></a></li>
<li><a href="how-to.html"><strong>기능을 만들고 싶다</strong><span>대시, 보스, 상점, 저장처럼 하고 싶은 것으로 찾기</span></a></li>
<li><a href="year.html"><strong>매일 공부하고 싶다</strong><span>첫 코드부터 내 게임까지 365일 순서</span></a></li>
<li><a href="year-code.html"><strong>수학과 코딩 테스트를 준비하고 싶다</strong><span>문제 해석과 풀이 과정까지 365일 순서</span></a></li>
<li><a href="task-01.html"><strong>스스로 만들어 보고 싶다</strong><span>조건, 힌트, 정답 순서로 푸는 과제 55개</span></a></li>
<li><a href="rule-start.html"><strong>작업 기준이 필요하다</strong><span>작업 순서, 이름, 폴더, 문제 해결 규칙</span></a></li>
<li><a href="compare-unity.html"><strong>무엇이 나은지 모르겠다</strong><span>이동, 저장, 찾기 방법의 장단점 비교</span></a></li>
<li><a href="errors.html"><strong>오류가 났다</strong><span>오류 번호로 원인과 해결 방법 찾기</span></a></li>
<li><a href="app-build.html"><strong>휴대폰 앱으로 만들고 싶다</strong><span>빌드, 터치, 저장, 광고, 출시 준비</span></a></li>
</ul></div>
<div class="map">${sections.map((s) => `${s.group ? `<h2>${s.group}</h2>` : ''}<details id="${s.pages[0]}"><summary><strong>${s.title}</strong><span>${s.desc}</span><small data-count="${s.pages.join(' ')}"></small></summary><ul>${s.pages.map((p) =>
  `<li><a href="${p}.html" data-page="${p}">${esc(pages.get(p).title)}</a></li>`).join('')}</ul></details>`).join('')}</div>`;

fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('assets', 'dist', { recursive: true });
// 모든 페이지가 읽는 작은 자료와, 검색할 때만 읽는 본문 자료를 나눈다
fs.writeFileSync('dist/data.js', `window.TERMS = ${JSON.stringify(dictionary.map(({ slug, id, name, short }) => [name, short, `${slug}.html#${id}`]))};\nwindow.COURSES = ${JSON.stringify(Object.fromEntries(courses.map((c) => [c.slug, c.days])))};\nwindow.SECTIONS = ${JSON.stringify(sections.map((s) => s.pages))};\nwindow.TITLES = ${JSON.stringify(Object.fromEntries(titles))};\n`);
fs.writeFileSync('dist/search-index.js', `window.PAGES = ${JSON.stringify([...pages.values()].map(({ slug, title, summary, text }) => ({ slug, title, summary, text, section: sections.find((s) => s.pages.includes(slug)).title, names: dictionary.filter((d) => d.slug === slug).flatMap((d) => [d.name, ...d.name.split('.')].map((n) => [n.toLowerCase(), d.id])) })))};\n`);
for (const name of ['style.css', 'site.js', 'game.js', 'data.js', 'search-index.js']) {
  versions.set(name, crypto.createHash('sha256').update(fs.readFileSync(`dist/${name}`)).digest('hex').slice(0, 8));
}
fs.writeFileSync('dist/index.html', layout({ title: 'Unity C# 가이드', description: '코딩을 처음 하는 사람을 위한 Unity C# 가이드', main: home, game: true }));
slugs.forEach((slug, i) => {
  const p = pages.get(slug);
  fs.writeFileSync(`dist/${slug}.html`, layout({ title: `${p.title} - Unity C# 가이드`, description: p.summary, slug, main: article(p, i), game: p.hasGame }));
});
fs.writeFileSync('dist/404.html', layout({
  title: '없는 페이지 - Unity C# 가이드', description: '없는 페이지', slug: '404',
  main: '<article><h1>없는 페이지입니다</h1><p class="summary">주소가 바뀌었거나 잘못 적혔습니다. 목차에서 찾거나 아래에서 이동하세요.</p><p class="go"><a class="primary" href="index.html">홈으로</a><a href="year.html">게임 과정</a><a href="year-code.html">수학·코테 과정</a><a href="how-to.html">하고 싶은 것으로 찾기</a></p></article>',
}));

const broken = [];
broken.push(...undocumented(snippets, dictionary), ...incomplete(slugs, dictionary, snippets));
for (const c of courses) if (c.days.length !== 365) broken.push(`${c.slug}.json이 365일이 아님: ${c.days.length}일`);
const allDays = courses.flatMap((c) => c.days);
for (const p of slugs) {
  const count = allDays.filter((d) => d === p).length;
  const lookup = courses.some((c) => c.slug === p) || p.startsWith('dict-') || sections.at(-1).pages.includes(p);
  if (count !== (lookup ? 0 : 1)) broken.push(`과정에 ${count}번 나오는 페이지: ${p}`);
}
for (const file of fs.readdirSync('dist').filter((f) => f.endsWith('.html'))) {
  const html = fs.readFileSync(path.join('dist', file), 'utf8');
  for (const [, href, id] of html.matchAll(/href="([^"#:?/][^"#:?]*)(?:\?[^"#]*)?(?:#([^"]+))?"/g)) {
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
