# 과제 36: 독과 기절
> 턴마다 줄어들다 사라지는 상태 이상을 만든다.

## 만들 것

| 상태 | 효과 |
|---|---|
| 독 | 턴이 시작될 때 체력 -5 |
| 기절 | 그 턴에 행동하지 못한다 |

같은 상태가 다시 걸리면 하나 더 생기지 않는다. **남은 턴이 더 긴 쪽**으로 바뀐다.

턴의 순서는 `독 피해 → 행동 → 남은 턴 줄이기`다.

## 조건

- [ ] 독 3턴에 독 2턴을 다시 걸면 3턴 그대로다.
- [ ] 끝난 상태는 목록에서 지운다.
- [ ] 두 상태가 함께 걸릴 수 있다.

## 시작 코드

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class StatusTask : MonoBehaviour
{
    private readonly Dictionary<string, int> statuses = new Dictionary<string, int>();

    private int hp = 50;

    private void Start()
    {
        AddStatus("독", 3);
        AddStatus("기절", 1);
        AddStatus("독", 2);

        for (int turn = 1; turn <= 4; turn++)
        {
            RunTurn(turn);
        }
        // 목표: 1턴 45 쉼, 2턴 40 행동, 3턴 35 행동, 4턴 35 행동
    }

    private void AddStatus(string status, int turns)
    {
        // 여기에 작성
    }

    private void RunTurn(int turn)
    {
        // 여기에 작성
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- 걸려 있는지는 `ContainsKey`로 확인한다.
- `foreach`로 도는 중에는 `Dictionary`에서 지울 수 없다. 이름만 새 리스트에 복사하고 그 리스트로 돈다.

관련 페이지: [Dictionary와 빈 값 처리](dictionary-null.html), [과제 13: 버프](task-13.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class StatusTask : MonoBehaviour
{
    private const int PoisonDamage = 5;

    private readonly Dictionary<string, int> statuses = new Dictionary<string, int>();

    private int hp = 50;

    private void Start()
    {
        AddStatus("독", 3);
        AddStatus("기절", 1);
        AddStatus("독", 2);

        for (int turn = 1; turn <= 4; turn++)
        {
            RunTurn(turn);
        }
        // 출력: 1턴 45 쉼, 2턴 40 행동, 3턴 35 행동, 4턴 35 행동
    }

    private void AddStatus(string status, int turns)
    {
        statuses.TryGetValue(status, out int left);
        statuses[status] = Mathf.Max(left, turns);
    }

    private void RunTurn(int turn)
    {
        if (statuses.ContainsKey("독"))
        {
            hp = Mathf.Max(hp - PoisonDamage, 0);
        }

        string action = statuses.ContainsKey("기절") ? "쉼" : "행동";
        Debug.Log($"{turn}턴 {hp} {action}");
        ReduceTurns();
    }

    private void ReduceTurns()
    {
        foreach (string status in new List<string>(statuses.Keys))
        {
            statuses[status]--;
            if (statuses[status] <= 0)
            {
                statuses.Remove(status);
            }
        }
    }
}
```

남은 턴을 행동보다 먼저 줄이면 1턴짜리 기절은 아무 효과가 없다. 순서를 먼저 정하고 코드를 쓴다.

</details>

## 더 해보기

- 독으로 체력이 0이 되면 그 턴에 행동하지 못하게 한다.
- `면역`을 추가한다. 걸려 있는 동안 새 상태가 붙지 않는다.
- 글자 대신 `enum`을 쓴다.
