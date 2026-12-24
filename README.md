# Unity C# 가이드

코딩을 처음 하는 사람을 위한 Unity C# 가이드 사이트.

## 보기

```bash
npm install
npm run build
```

`dist/index.html`을 더블클릭해서 연다. 서버는 필요 없다.

## 배포

`main`에 푸시하면 GitHub Actions(`.github/workflows/pages.yml`)가 사이트를 만들어 https://pkh8184.github.io/ProgramingGuide/ 에 올린다.

## 내용 고치기

- 본문은 `content/*.md`에 있다. 첫 줄은 `# 제목`, 둘째 줄은 `> 요약`이다.
- 새 페이지는 `content/toc.json`에도 추가한다.
- 1년 과정 두 개의 날짜 순서는 `content/year.json`(게임), `content/year-code.json`(수학과 코딩 테스트)에 있다. 사전과 목록·용어 페이지를 뺀 모든 페이지가 둘 중 한 곳에 한 번씩, 과정마다 365개여야 한다.
- 설명 문단은 PC 화면에서 되도록 2줄을 넘기지 않는다. 길어지면 표나 목록으로 나눈다.
- 고친 뒤 `npm run build`를 다시 실행한다. 끊어진 링크가 있으면 빌드가 실패한다.

## 함수 사전

`content/dict-*.md`의 `### 이름 {정규식}`이 사전 항목 하나다. 다음 줄은 짧은 설명이며, 이름이 나온 예제 아래의 표에 자동으로 표시된다. 예제에 사전에 없는 이름을 쓰거나, 사전 항목에 설명 또는 예제가 없으면 빌드가 실패한다.

## 예제 코드 검사

모든 C# 예제를 Unity에 포함된 컴파일러(C# 9)로 검사한다. 한 번 이상 열어 본 Unity 프로젝트의 경로가 필요하다.

```bash
npm run check:code -- "<Unity 프로젝트>/Library/ScriptAssemblies"
```

Unity 설치 위치가 다르면 환경 변수 `UNITY_EDITOR`로 지정한다. 예제 표시 방법은 `scripts/snippets.mjs` 위쪽에 있다.

페이지 이름 앞부분을 뒤에 붙이면 그 페이지만 검사한다. 예: `npm run check:code -- "<경로>" sv-`

과제(`task-*.md`)는 시작 코드의 `// 목표:`와 정답의 `// 출력:`을 같게 적는다.

예제 끝의 `// 출력: a, b`는 Console에 나와야 하는 글자를 순서대로 적은 것이다. 이 저장소의 검사는 컴파일만 확인하므로, 예제를 고치면 출력도 직접 확인한다.
