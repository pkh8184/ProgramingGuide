// content/dict-*.md의 "### 이름 {정규식}" 항목을 읽어 예제 설명에 쓴다.
import fs from 'node:fs';

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// 주석과 글자를 같은 길이의 빈칸으로 바꾼다. $"" 안의 { }는 코드이므로 남긴다.
const blank = (s) => ' '.repeat(s.length);
export const strip = (code) => code.replace(/\/\/.*|(\$?)"[^"\n]*"|'(?:\\.|[^'\\\n])'/g, (m, dollar) =>
  (dollar ? m.replace(/:[A-Z]\d*(?=\})/g, blank).replace(/[^{}]+(?=\{|"?$)|[{}"]/g, blank) : blank(m)));

export function dictHeading(text) {
  const [, name, pattern] = text.match(/^(.+?)(?: \{([^ ].*)\})?$/);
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

// 사전 항목마다 그 이름이 쓰인 페이지를 붙인다.
export function withUsage(slug, source, dictionary, snippets, titles) {
  return source.split(/^(?=##+ )/m).map((part) => {
    const heading = part.match(/^### (.+)/)?.[1];
    const entry = heading && dictionary.find((d) => d.slug === slug && d.id === dictHeading(heading.trim()).id);
    if (!entry) return part;
    const pages = [...new Set(snippets.filter((s) => !s.slug.startsWith('dict-') && strip(s.code).match(entry.pattern)).map((s) => s.slug))];
    if (!pages.length) return part;
    const links = pages.slice(0, 4).map((p) => `[${titles.get(p)}](${p}.html)`).join(', ');
    return `${part.trimEnd()}\n\n**쓰인 페이지**: ${links}${pages.length > 4 ? ` 외 ${pages.length - 4}곳` : ''}\n\n`;
  }).join('');
}

// 예제에서 직접 만든 클래스와 함수
function declared(code) {
  const classes = [...code.matchAll(/\b(?:class|struct|enum|interface) (\w+)/g)].map((m) => m[1]);
  const members = [
    ...[...code.matchAll(/\benum \w+\s*\{([^}]*)\}/g)].flatMap((m) => m[1].match(/\w+/g) ?? []),
    ...[...code.matchAll(/\bpublic (?:static )?[\w<>[\]]+ (\w+)\s*(?:\{|=>)/g)].map((m) => m[1]).filter((n) => !classes.includes(n)),
    ...[...code.matchAll(/\bevent [\w<>, ]+ (\w+);/g)].map((m) => m[1]),
  ];
  classes.push(...classes.filter((n) => n.endsWith('Attribute')).map((n) => n.slice(0, -9)));
  const functions = [...code.matchAll(/\b(?:private|public|protected) (?:(?:static|override|virtual) )*(?:\([^)]*\)|[\w<>[\]]+(?:\[,\])?) (\w+)(?:<\w+>)?\(/g)].map((m) => m[1]);
  functions.push(...[...code.matchAll(/^\s*void (\w+)\(/gm)].map((m) => m[1]));
  return { classes, functions, members };
}

export function explain(source, dictionary, current, isFile) {
  const code = strip(source);
  const fields = new Set([...code.matchAll(/^\s+public [\w<>[\]]+ (\w+)(?: = [^;]+)?;/gm)].map((m) => m[1]));
  const found = dictionary.filter((d) => code.match(d.pattern) && !fields.has(d.name));
  if (current.startsWith('dict-') || !found.length || (!isFile && found.length === 1 && found[0].name === 'Debug.Log')) return '';
  const words = found.filter((d) => d.slug === 'dict-word');
  const used = found.filter((d) => d.slug !== 'dict-word');
  const { classes, functions, members } = declared(code);
  const names = new Set(found.map((d) => d.name));
  const variables = [...code.matchAll(/\b([\w<>[\]]+(?:\[,\])?) (\w+)(?=\s*(?:=(?!=)|;|,|\)| in ))/g)]
    .filter(([, type, n]) => !['return', 'using', 'namespace', 'new', 'class', 'case', 'in'].includes(type) && !names.has(n)).map((m) => m[2]);
  const own = [
    ...classes.map((n) => [n, '클래스']),
    ...[...new Set(functions)].filter((n) => !used.some((d) => d.name === n)).map((n) => [`${n}()`, '함수']),
    ...members.map((n) => [n, '값']),
    ...[...new Set(variables)].filter((n) => !members.includes(n)).map((n) => [n, '변수']),
  ];
  const inline = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  const table = (title, items) => (items.length ? `<p>${title}</p>
<div class="table"><table><tbody>${items.map((d) => `<tr><td><a href="${d.slug}.html#${d.id}">${esc(d.name)}</a></td><td>${inline(d.short)}</td></tr>`).join('')}</tbody></table></div>\n` : '');
  return `<details class="explain${isFile ? ' full" open' : '"'}><summary>이 코드에 나온 것</summary>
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
      ...[...scope.matchAll(/\b[\w<>[\]]+(?:\[,\])? (\w+)\s*(?==|;|,|\)| in )/g)].map((m) => m[1]),
      ...[...scope.matchAll(/\(?(\w+)(?:, (\w+)\))? =>/g)].flatMap((m) => [m[1], m[2]]),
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
export function incomplete(slugs, dictionary, snippets) {
  const guide = snippets.filter((s) => !s.slug.startsWith('dict-')).map((s) => strip(s.code)).join('\n');
  const isUsed = (slug, part) => {
    const { id } = dictHeading(part.split(/\r?\n/)[0].slice(4));
    return guide.match(dictionary.find((d) => d.slug === slug && d.id === id).pattern);
  };
  return slugs.filter((s) => s.startsWith('dict-')).flatMap((slug) => {
    const entries = fs.readFileSync(`content/${slug}.md`, 'utf8').split(/^(?=##+ )/m).filter((p) => p.startsWith('### '));
    return entries.filter((p) => (!p.includes('```csharp') && !isUsed(slug, p)) || !/^### .+\r?\n(?!```)[^\s#-]/.test(p))
      .map((p) => `${slug}: 설명이나 예제가 없는 항목 ${p.split('\n')[0]}`);
  });
}

// 색을 입힌 코드의 이름에 사전 번호를 붙인다. 화면에서 누르면 뜻이 뜬다.
export function linkTerms(source, highlighted, dictionary) {
  const code = strip(source);
  const owner = new Array(source.length).fill(-1);
  dictionary.forEach((d, i) => {
    for (const m of code.matchAll(d.pattern)) {
      for (const word of m[0].matchAll(/\w+/g)) {
        for (let k = 0; k < word[0].length; k++) owner[m.index + word.index + k] = i;
      }
    }
  });
  let at = 0;
  return highlighted.replace(/<[^>]+>|&\w+;|&#x?\w+;|\w+|[\s\S]/g, (part) => {
    if (part.length > 1 && part[0] === '<') return part;
    const term = owner[at];
    at += part[0] === '&' && part.length > 1 ? 1 : part.length;
    return term >= 0 && /^\w/.test(part) ? `<span class="t" data-t="${term}">${part}</span>` : part;
  });
}
