# 과제 14: 턴제 전투 (2주차 종합)
> 명령을 골라 싸우는 전투 규칙을 만든다.

## 만들 것

`공격`, `방어`, `회복` 명령을 차례로 실행하는 전투다.

| 명령 | 플레이어의 행동 | 적의 반격 |
|---|---|---|
| 공격 | 적 체력 -10 | 14 |
| 방어 | 없음 | 7 |
| 회복 | 체력 +20, 최대 50 | 14 |

## 조건

- [ ] 적이 쓰러지면 반격하지 않는다.
- [ ] 명령마다 `명령 내 체력/적 체력`을 출력한다.
- [ ] 체력은 0보다 작아지지 않는다.
- [ ] 승패가 나면 남은 명령은 실행하지 않는다.

## 시작 코드

```csharp file
using UnityEngine;

public class TurnBattleTask : MonoBehaviour
{
    private int hp = 50;
    private int enemyHp = 35;

    private void Start()
    {
        string[] commands = { "공격", "방어", "공격", "회복", "공격", "공격", "공격" };
        // 여기에 작성
        // 목표: 공격 36/25, 방어 29/25, 공격 15/15, 회복 21/15, 공격 7/5, 공격 7/0, 승리
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- 세 함수로 나눈다: 내 행동 `Act`, 적의 반격 `EnemyAttack`, 승패 확인
- 방어의 반격은 14의 절반이다. 명령을 `EnemyAttack`에 넘겨 정한다.

관련 페이지: [조건문](condition.html), [22일: 입력, 판단, 실행 나누기](fn-22.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;

public class TurnBattleTask : MonoBehaviour
{
    private const int MaxHp = 50;
    private const int EnemyPower = 14;

    private int hp = 50;
    private int enemyHp = 35;

    private void Start()
    {
        string[] commands = { "공격", "방어", "공격", "회복", "공격", "공격", "공격" };
        foreach (string command in commands)
        {
            Act(command);
            if (enemyHp > 0)
            {
                EnemyAttack(command == "방어");
            }
            Debug.Log($"{command} {hp}/{enemyHp}");

            if (enemyHp <= 0 || hp <= 0)
            {
                Debug.Log(hp > 0 ? "승리" : "패배");
                break;
            }
        }
        // 출력: 공격 36/25, 방어 29/25, 공격 15/15, 회복 21/15, 공격 7/5, 공격 7/0, 승리
    }

    private void Act(string command)
    {
        switch (command)
        {
            case "공격":
                enemyHp = Mathf.Max(enemyHp - 10, 0);
                break;
            case "회복":
                hp = Mathf.Min(hp + 20, MaxHp);
                break;
        }
    }

    private void EnemyAttack(bool isDefending)
    {
        int damage = isDefending ? EnemyPower / 2 : EnemyPower;
        hp = Mathf.Max(hp - damage, 0);
    }
}
```

</details>

## 더 해보기

- 글자 대신 `enum`으로 명령을 만든다. 오타가 나면 바로 오류로 알 수 있다.
- 버튼 세 개를 만들어 직접 명령을 고른다.
