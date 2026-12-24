# 과제 4: 물약을 쓰는 자동 전투
> 언제 끝날지 모르는 일을 while로 반복한다.

## 만들 것

플레이어와 몬스터가 번갈아 공격한다. 체력이 20 이하가 되면 물약을 자동으로 쓴다.

## 조건

- [ ] 플레이어가 먼저 때린다. 몬스터가 쓰러지면 반격하지 않는다.
- [ ] 몬스터가 때린 뒤 체력이 1~20이고 물약이 있으면 30을 회복한다.
- [ ] 물약이 없으면 쓰지 않는다.
- [ ] 이기면 걸린 턴과 남은 체력을 출력한다.

## 시작 코드

```csharp file
using UnityEngine;

public class AutoBattleTask : MonoBehaviour
{
    private int hp = 50;
    private int attack = 15;
    private int potions = 2;
    private int monsterHp = 80;
    private int monsterAttack = 12;

    private void Start()
    {
        // 여기에 작성
        // 목표: 물약 사용 44, 물약 사용 50, 승리 6턴 체력 50
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- 반복 조건은 `hp > 0 && monsterHp > 0`이다.
- 한 바퀴의 순서: 턴 +1 → 플레이어 공격 → 쓰러졌으면 `break` → 몬스터 공격 → 물약 확인

관련 페이지: [반복문](loop.html), [조건문](condition.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;

public class AutoBattleTask : MonoBehaviour
{
    private int hp = 50;
    private int attack = 15;
    private int potions = 2;
    private int monsterHp = 80;
    private int monsterAttack = 12;

    private void Start()
    {
        int turn = 0;
        while (hp > 0 && monsterHp > 0)
        {
            turn++;
            monsterHp -= attack;
            if (monsterHp <= 0)
            {
                break;
            }

            hp -= monsterAttack;
            if (hp > 0 && hp <= 20 && potions > 0)
            {
                potions--;
                hp += 30;
                Debug.Log($"물약 사용 {hp}");
            }
        }

        Debug.Log(hp > 0 ? $"승리 {turn}턴 체력 {hp}" : $"패배 {turn}턴");
        // 출력: 물약 사용 44, 물약 사용 50, 승리 6턴 체력 50
    }
}
```

</details>

## 더 해보기

- 물약을 0개로 바꾼다. 몇 턴에 지는지 먼저 계산한 뒤 확인한다.
