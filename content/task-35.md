# 과제 35: 빠른 쪽이 더 자주 행동하기
> 속도로 차오르는 행동 게이지를 만든다.

## 만들 것

모두의 게이지가 매 단계 자기 속도만큼 오른다. 100이 되면 행동하고 100을 뺀다.

| 이름 | 속도 | 처음 행동하는 단계 |
|---|---|---|
| 도적 | 50 | 2 |
| 전사 | 30 | 4 |
| 궁수 | 20 | 5 |

4단계에는 전사가 120, 도적이 100이다. 둘 다 행동할 수 있으면 **게이지가 높은 쪽이 먼저**다.

## 조건

- [ ] 처음 6번의 행동 순서를 출력한다.
- [ ] 남은 게이지를 버리지 않는다. 120이면 행동 뒤 20이 남는다.
- [ ] 캐릭터가 늘어도 코드를 고치지 않는다.

## 시작 코드

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class Fighter
{
    public string label;
    public int speed;
    public int gauge;
}

public class TurnOrderTask : MonoBehaviour
{
    private const int FullGauge = 100;

    private readonly List<Fighter> fighters = new List<Fighter>
    {
        new Fighter { label = "도적", speed = 50 },
        new Fighter { label = "전사", speed = 30 },
        new Fighter { label = "궁수", speed = 20 },
    };

    private void Start()
    {
        ShowTurns(6);
        // 목표: 도적, 전사, 도적, 궁수, 도적, 전사
    }

    private void ShowTurns(int turnCount)
    {
        // 여기에 작성
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- "행동할 수 있는 사람 중 게이지가 가장 높은 사람"을 찾는 함수를 만든다. 없으면 `null`을 돌려준다.
- 찾았으면 행동시키고, 없으면 모두의 게이지를 올린다. 이것을 6번 행동할 때까지 반복한다.

관련 페이지: [10일: 찾는 함수](fn-10.html), [반복문](loop.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class Fighter
{
    public string label;
    public int speed;
    public int gauge;
}

public class TurnOrderTask : MonoBehaviour
{
    private const int FullGauge = 100;

    private readonly List<Fighter> fighters = new List<Fighter>
    {
        new Fighter { label = "도적", speed = 50 },
        new Fighter { label = "전사", speed = 30 },
        new Fighter { label = "궁수", speed = 20 },
    };

    private void Start()
    {
        ShowTurns(6);
        // 출력: 도적, 전사, 도적, 궁수, 도적, 전사
    }

    private void ShowTurns(int turnCount)
    {
        int turn = 0;
        while (turn < turnCount)
        {
            Fighter next = FindReady();
            if (next == null)
            {
                FillGauges();
                continue;
            }

            next.gauge -= FullGauge;
            turn++;
            Debug.Log(next.label);
        }
    }

    private Fighter FindReady()
    {
        Fighter best = null;
        foreach (Fighter fighter in fighters)
        {
            if (fighter.gauge < FullGauge)
            {
                continue;
            }
            if (best == null || fighter.gauge > best.gauge)
            {
                best = fighter;
            }
        }
        return best;
    }

    private void FillGauges()
    {
        foreach (Fighter fighter in fighters)
        {
            fighter.gauge += fighter.speed;
        }
    }
}
```

모두의 속도가 0이면 `while`이 끝나지 않아 Unity가 멈춘다. 속도의 최솟값을 1로 정해 둔다.

</details>

## 더 해보기

- 실제로 행동시키지 않고 앞으로의 순서 5개를 미리 보여 준다. 게이지를 복사해서 계산한다.
- `감속`에 걸리면 속도가 절반이 된다. 순서가 어떻게 바뀌는지 확인한다.
