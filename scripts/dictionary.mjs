// content/dict-*.md의 "### 이름 {정규식}" 항목을 읽어 예제 설명에 쓴다.
import fs from 'node:fs';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (code) => code.replace(/\/\/.*/g, '').replace(/"[^"\n]*"/g, '""');

export function dictHeading(text) {
  const [, name, pattern] = text.match(/^(.+?)(?: \{(.+)\})?$/);
  return { name, pattern, id: name.replace(/[^\w가-힣.]+/g, '-').replace(/-$/, '') };
}

export function loadDictionary(slugs) {
  return slugs.filter((s) => s.startsWith('dict-')).flatMap((slug) => {
    const source = fs.readFileSync(`content/${slug}.md`, 'utf8');
    return [...source.matchAll(/^### (.+)\r?\n(.+)/gm)].map(([, heading, short]) => {
      const { name, pattern, id } = dictHeading(heading);
      const text = short.replace(/\s*\[[^\]]+\]\([^)]*\)[^.]*\.?$/, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
      return { slug, name, id, short: text, pattern: slug === 'dict-symbol' ? /(?!)/g : new RegExp(pattern ?? `\\b${name}\\b`, 'g') };
    });
  });
}

// 예제에서 직접 만든 클래스와 함수
function declared(code) {
  const classes = [...code.matchAll(/\bclass (\w+)/g)].map((m) => m[1]);
  const functions = [...code.matchAll(/\b(?:private|public) (?:static )?[\w<>[\]]+ (\w+)\(/g)].map((m) => m[1]);
  functions.push(...[...code.matchAll(/^void (\w+)\(/gm)].map((m) => m[1]));
  return { classes, functions };
}

export function explain(source, dictionary, current, isFile) {
  const code = strip(source);
  const found = dictionary.filter((d) => code.match(d.pattern));
  if (current.startsWith('dict-') || !found.length || (!isFile && found.length === 1 && found[0].name === 'Debug.Log')) return '';
  const words = found.filter((d) => d.slug === 'dict-word');
  const used = found.filter((d) => d.slug !== 'dict-word');
  const { classes, functions } = declared(code);
  const names = new Set(found.map((d) => d.name));
  const variables = [...code.matchAll(/\b([\w<>[\]]+) (\w+)(?=\s*(?:=(?!=)|;|,|\)| in ))/g)]
    .filter(([, type, n]) => !['return', 'using', 'namespace', 'new', 'class', 'case', 'in'].includes(type) && !names.has(n)).map((m) => m[2]);
  const own = [
    ...classes.map((n) => [n, '클래스']),
    ...[...new Set(functions)].filter((n) => !used.some((d) => d.name === n)).map((n) => [`${n}()`, '함수']),
    ...[...new Set(variables)].map((n) => [n, '변수']),
  ];
  const inline = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  const table = (title, items) => (items.length ? `<p>${title}</p>
<div class="table"><table><tbody>${items.map((d) => `<tr><td><a href="${d.slug}.html#${d.id}">${esc(d.name)}</a></td><td>${inline(d.short)}</td></tr>`).join('')}</tbody></table></div>\n` : '');
  return `<details class="explain"${isFile ? ' open' : ''}><summary>이 코드에 나온 것</summary>
${table('함수, 클래스, 설정. 철자를 그대로 쓴다.', used)}${table('C# 단어. 철자를 그대로 쓴다.', words)}${own.length ? `<p>직접 만든 이름. 바꿔도 된다: ${own.map(([n, kind]) => `<code>${n}</code> ${kind}`).join(', ')}</p>` : ''}
</details>\n`;
}

// 사전에도 없고 예제에서 만들지도 않은 이름을 찾는다.
export function undocumented(snippets, dictionary) {
  const words = new Set(dictionary.filter((d) => d.slug === 'dict-word').map((d) => d.name));
  const missing = new Set();
  for (const s of snippets.filter((x) => !x.error)) {
    const code = strip(s.code);
    const covered = dictionary.flatMap((d) => [...code.matchAll(d.pattern)].map((m) => [m.index, m.index + m[0].length]));
    const scope = snippets.filter((x) => x === s || (s.group && x.group === s.group)).map((x) => strip(x.code)).join('\n');
    const own = new Set([
      ...Object.values(declared(scope)).flat(),
      ...[...scope.matchAll(/\bnamespace (\w+)/g)].map((m) => m[1]),
      ...[...scope.matchAll(/\b[\w<>[\]]+ (\w+)\s*(?==|;|,|\)| in )/g)].map((m) => m[1]),
      ...s.given.map((g) => g.split(' ')[1]),
    ]);
    for (const m of code.matchAll(/(?<![\w.])\d[\w.]*|[A-Za-z_]\w*/g)) {
      const name = m[0];
      if (/^\d/.test(name) || words.has(name) || own.has(name)) continue;
      if (!covered.some(([a, b]) => a <= m.index && m.index < b)) missing.add(`${s.slug}: 사전에 없는 이름 ${name}`);
    }
  }
  return [...missing];
}

// 설명이나 예제가 빠진 사전 항목을 찾는다.
export function incomplete(slugs) {
  return slugs.filter((s) => s.startsWith('dict-')).flatMap((slug) => {
    const entries = fs.readFileSync(`content/${slug}.md`, 'utf8').split(/^(?=##+ )/m).filter((p) => p.startsWith('### '));
    return entries.filter((p) => !p.includes('```csharp') || !/^### .+\r?\n(?!```)[^\s#-]/.test(p))
      .map((p) => `${slug}: 설명이나 예제가 없는 항목 ${p.split('\n')[0]}`);
  });
}
