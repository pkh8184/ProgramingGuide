// 본문의 모든 C# 예제를 Unity에 포함된 컴파일러로 검사한다.
// 사용법: node scripts/check-code.mjs <Unity 프로젝트>/Library/ScriptAssemblies  [페이지 이름 앞부분]
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { extractSnippets } from './snippets.mjs';

const editor = process.env.UNITY_EDITOR ?? 'C:/Program Files/Unity/Hub/Editor/6000.2.7f2';
const packages = process.argv[2];
const prefix = process.argv[3] ?? ''; // 이 이름으로 시작하는 페이지만 검사
if (!packages) {
  console.error('사용법: npm run check:code -- <Unity 프로젝트>/Library/ScriptAssemblies');
  process.exit(1);
}

const data = path.join(editor, 'Editor/Data');
const engine = path.join(data, 'Managed/UnityEngine');
const refs = [
  path.join(data, 'NetStandard/ref/2.1.0/netstandard.dll'),
  ...fs.readdirSync(engine).filter((f) => /^Unity(Engine|Editor).*\.dll$/.test(f)).map((f) => path.join(engine, f)),
  ...['Unity.InputSystem', 'Unity.TextMeshPro', 'UnityEngine.UI', 'Unity.Burst'].map((n) => path.join(packages, `${n}.dll`)),
];

const work = fs.mkdtempSync(path.join(os.tmpdir(), 'guide-code-'));
const good = [];
const bad = [];
let id = 0;

for (const file of fs.readdirSync('content').filter((f) => f.endsWith('.md') && f.startsWith(prefix))) {
  for (const s of extractSnippets(fs.readFileSync(path.join('content', file), 'utf8'))) {
    const ns = s.group ? `Group_${s.group}` : `Snippet_${++id}`;
    const line = `#line ${s.line} "${file}"\n`;
    const source = s.isFile
      ? `namespace ${ns} {\n${line}${s.code}\n}`
      : `namespace ${ns} { using UnityEngine; using UnityEngine.InputSystem; using UnityEngine.SceneManagement; using TMPro; using System.Collections.Generic; class Body : MonoBehaviour { void Run(${s.given.join(', ')}) {\n${line}${s.code}\n} } }`;
    const out = path.join(work, `${good.length + bad.length}.cs`);
    fs.writeFileSync(out, source);
    (s.error ? bad : good).push({ ...s, file, out });
  }
}

function compile(files) {
  const args = [
    '-nologo', '-preferreduilang:en', '-nostdlib', '-target:library',
    '-langversion:9.0', '-define:UNITY_ANDROID', '-nowarn:0414,0649,0219,0169', `-out:${path.join(work, 'out.dll')}`,
    ...refs.map((r) => `-r:${r}`), ...files,
  ];
  // 명령줄 길이 제한을 피하려고 옵션을 파일로 넘긴다
  const options = path.join(work, 'options.rsp');
  fs.writeFileSync(options, args.map((a) => `"${a}"`).join('\n'));
  try {
    return execFileSync(path.join(data, 'NetCoreRuntime/dotnet.exe'), [path.join(data, 'DotNetSdkRoslyn/csc.dll'), '-noconfig', `@${options}`], { encoding: 'utf8' });
  } catch (e) {
    if (typeof e.stdout !== 'string') throw e;
    return e.stdout || `error: ${e.stderr}`;
  }
}

let failed = false;
const output = compile(good.map((s) => s.out)).trim();
if (output) {
  console.log(output);
  failed ||= /error/.test(output);
}
for (const s of bad) {
  const codes = [...new Set(compile([s.out]).match(/CS\d{4}/g) ?? [])];
  if (codes.length !== 1 || codes[0] !== s.error) {
    failed = true;
    console.log(`${s.file}:${s.line} 예상 ${s.error}, 실제 ${codes.join(', ') || '오류 없음'}`);
  }
}
fs.rmSync(work, { recursive: true, force: true });
console.log(`${failed ? '실패' : '통과'}: 정상 예제 ${good.length}개, 오류 예제 ${bad.length}개`);
process.exit(failed ? 1 : 0);
