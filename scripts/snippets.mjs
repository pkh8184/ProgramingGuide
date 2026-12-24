// 본문의 C# 예제를 읽는 공통 코드.
// ```csharp                    메서드 안에 넣는 짧은 예제
// ```csharp file [묶음] [이름]  파일 하나의 전체 내용. 같은 묶음끼리는 함께 컴파일
// ```csharp given 자료형:이름    이미 있는 변수를 쓰는 짧은 예제
// ```csharp error:CS0029 [file] 해당 오류가 나야 하는 예제
export function parseInfo(info = '') {
  const [lang, mode = '', ...rest] = info.trim().split(/\s+/);
  return {
    lang,
    isFile: mode === 'file' || (mode.startsWith('error:') && rest[0] === 'file'),
    group: mode === 'file' ? rest[0] ?? '' : '',
    given: mode === 'given' ? rest.map((g) => g.replace(':', ' ')) : [],
    error: mode.startsWith('error:') ? mode.slice(6) : '',
  };
}

export function scriptName(code) {
  return code.match(/class (\w+) : (?:MonoBehaviour|ScriptableObject)/)?.[1] ?? code.match(/\b(?:class|struct) (\w+)/)?.[1] ?? '';
}

export function extractSnippets(markdown) {
  return [...markdown.matchAll(/^```(csharp[^\n]*)\n([\s\S]*?)^```/gm)].map((m) => ({
    ...parseInfo(m[1]),
    code: m[2],
    line: markdown.slice(0, m.index).split('\n').length + 1,
  }));
}
