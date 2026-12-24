# 과제 34: 속성 상성표
> 조건문을 늘리는 대신 표에서 값을 꺼낸다.

## 만들 것

공격 속성과 방어 속성에 따라 피해가 달라진다. 숫자는 %다.

| 공격 \ 방어 | Fire | Water | Grass |
|---|---|---|---|
| Fire | 100 | 50 | 150 |
| Water | 150 | 100 | 50 |
| Grass | 50 | 150 | 100 |

## 조건

- [ ] 속성은 `enum`으로 만든다.
- [ ] 배율은 `int[,]` 표 하나에 넣는다. 배율을 고르는 데 `if`를 쓰지 않는다.
- [ ] 배율이 높으면 `효과가 크다`, 낮으면 `효과가 작다`를 붙인다.

## 시작 코드

```csharp file
using UnityEngine;

public enum Element
{
    Fire,
    Water,
    Grass
}

public class ElementTask : MonoBehaviour
{
    private void Start()
    {
        Attack(40, Element.Fire, Element.Grass);
        Attack(40, Element.Fire, Element.Water);
        Attack(40, Element.Water, Element.Water);
        // 목표: 60 효과가 크다, 20 효과가 작다, 40
    }

    private void Attack(int power, Element attacker, Element defender)
    {
        // 여기에 작성
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- `enum`의 값은 위에서부터 0, 1, 2다. `(int)attacker`로 숫자를 얻는다.
- 표에서 꺼낼 때는 `[줄, 칸]` 순서다. 줄이 공격, 칸이 방어다.
- 배율에 따라 붙이는 글자는 따로 함수를 만들면 읽기 쉽다. 이 함수에는 `if`를 써도 된다.

관련 페이지: [enum](enum.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;

public enum Element
{
    Fire,
    Water,
    Grass
}

public class ElementTask : MonoBehaviour
{
    // 줄: 공격 속성, 칸: 방어 속성. enum에 적은 순서와 같다
    private readonly int[,] percents =
    {
        { 100, 50, 150 },
        { 150, 100, 50 },
        { 50, 150, 100 },
    };

    private void Start()
    {
        Attack(40, Element.Fire, Element.Grass);
        Attack(40, Element.Fire, Element.Water);
        Attack(40, Element.Water, Element.Water);
        // 출력: 60 효과가 크다, 20 효과가 작다, 40
    }

    private void Attack(int power, Element attacker, Element defender)
    {
        int percent = percents[(int)attacker, (int)defender];
        Debug.Log($"{power * percent / 100}{GetMessage(percent)}");
    }

    private string GetMessage(int percent)
    {
        if (percent > 100) return " 효과가 크다";
        if (percent < 100) return " 효과가 작다";
        return "";
    }
}
```

속성 3개를 `if`로 쓰면 조합이 9개, 5개면 25개다. 표는 숫자만 고치면 된다.

</details>

## 더 해보기

- `Light`와 `Dark`를 추가한다. 서로에게 150%, 나머지에게는 100%다.
- 방어 속성이 두 개인 적을 만든다. 두 배율을 곱하고 100으로 나눈다.
- `enum`의 중간에 값을 끼워 넣어 본다. 표의 순서가 어긋나는 것을 확인하고 되돌린다.
