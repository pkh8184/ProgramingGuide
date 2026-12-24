# 과제 1: 능력치 표시하기
> 변수에 담은 값을 문장으로 만들어 출력한다.

## 과제 하는 방법

1. 시작 코드를 복사해 실행하고, `// 목표:`와 같은 결과가 나오게 고친다.
2. 막히면 힌트를 연다. 정답은 직접 실행해 본 뒤에 연다.
3. 정답과 달라도 조건을 모두 지켰으면 성공이다.

## 만들 것

이름, 레벨, 체력, 골드를 변수에 담고 네 줄로 출력한다.

## 조건

- [ ] 값은 모두 변수에 넣는다.
- [ ] 체력 비율은 계산해서 구한다. `70`을 직접 적지 않는다.
- [ ] `hp`를 50으로 바꾸면 비율도 50%로 바뀐다.

## 시작 코드

```csharp file
using UnityEngine;

public class StatusTask : MonoBehaviour
{
    private void Start()
    {
        string heroName = "용사";
        int level = 3;
        int hp = 70;
        int maxHp = 100;
        int gold = 1250;

        // 여기에 작성
        // 목표: 용사 레벨 3, 체력 70/100, 비율 70%, 골드 1250
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- `$"글자 {변수}"`로 글자 안에 변수를 넣는다.
- `hp / maxHp`는 정수끼리 나누어 0이 된다. 먼저 100을 곱한다.

관련 페이지: [변수](variable.html), [연산자](operator.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;

public class StatusTask : MonoBehaviour
{
    private void Start()
    {
        string heroName = "용사";
        int level = 3;
        int hp = 70;
        int maxHp = 100;
        int gold = 1250;
        int percent = hp * 100 / maxHp;

        Debug.Log($"{heroName} 레벨 {level}");
        Debug.Log($"체력 {hp}/{maxHp}");
        Debug.Log($"비율 {percent}%");
        Debug.Log($"골드 {gold}");
        // 출력: 용사 레벨 3, 체력 70/100, 비율 70%, 골드 1250
    }
}
```

</details>

## 더 해보기

- 골드를 `1,250`처럼 쉼표를 넣어 표시한다. `{gold:N0}`을 쓴다.
