# 과제 31: 장비 능력치 합산
> 더하는 값과 곱하는 값의 순서를 정한다.

## 만들 것

장비를 입고 벗을 때마다 최종 능력치를 다시 계산한다. 기본 공격력은 20, 기본 체력은 100이다.

| 장비 | 공격력 | 공격력 % | 체력 |
|---|---|---|---|
| 검 | 15 | 0 | 0 |
| 갑옷 | 0 | 0 | 50 |
| 반지 | 0 | 20 | 0 |
| 장갑 | 5 | 10 | 0 |

**최종 공격력 = (기본 + 더하는 값의 합) × (100 + %의 합) ÷ 100**

## 조건

- [ ] 장비를 입는 순서가 달라도 결과가 같다.
- [ ] 벗은 뒤에 능력치를 빼지 않는다. 남은 장비로 처음부터 다시 계산한다.
- [ ] 장비가 하나도 없어도 동작한다.

## 시작 코드

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class GearStat
{
    public string label;
    public int attack;
    public int attackPercent;
    public int hp;
}

public class GearTask : MonoBehaviour
{
    private readonly List<GearStat> equipped = new List<GearStat>();

    private void Start()
    {
        GearStat ring = new GearStat { label = "반지", attackPercent = 20 };
        equipped.Add(new GearStat { label = "검", attack = 15 });
        equipped.Add(new GearStat { label = "갑옷", hp = 50 });
        equipped.Add(ring);
        equipped.Add(new GearStat { label = "장갑", attack = 5, attackPercent = 10 });
        ShowStats();

        equipped.Remove(ring);
        ShowStats();
        // 목표: 공격력 52 체력 150, 공격력 44 체력 150
    }

    private void ShowStats()
    {
        // 여기에 작성
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- 더하는 값의 합과 %의 합을 변수 두 개에 따로 모은다. 곱하기는 반복이 끝난 뒤 한 번만 한다.
- `20 / 100`은 정수끼리라 0이다. 먼저 곱하고 나중에 100으로 나눈다.

관련 페이지: [연산자](operator.html), [8일: 배열과 리스트를 받는 함수](fn-08.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class GearStat
{
    public string label;
    public int attack;
    public int attackPercent;
    public int hp;
}

public class GearTask : MonoBehaviour
{
    private const int BaseAttack = 20;
    private const int BaseHp = 100;

    private readonly List<GearStat> equipped = new List<GearStat>();

    private void Start()
    {
        GearStat ring = new GearStat { label = "반지", attackPercent = 20 };
        equipped.Add(new GearStat { label = "검", attack = 15 });
        equipped.Add(new GearStat { label = "갑옷", hp = 50 });
        equipped.Add(ring);
        equipped.Add(new GearStat { label = "장갑", attack = 5, attackPercent = 10 });
        ShowStats();

        equipped.Remove(ring);
        ShowStats();
        // 출력: 공격력 52 체력 150, 공격력 44 체력 150
    }

    private void ShowStats()
    {
        int attack = BaseAttack;
        int percent = 100;
        int hp = BaseHp;

        foreach (GearStat gear in equipped)
        {
            attack += gear.attack;
            percent += gear.attackPercent;
            hp += gear.hp;
        }

        Debug.Log($"공격력 {attack * percent / 100} 체력 {hp}");
    }
}
```

장비마다 바로 곱하면 입는 순서에 따라 값이 달라진다. 뺄 때 원래 값으로 정확히 돌아오지 않는 문제도 생긴다.

</details>

## 더 해보기

- 장비를 바꾸기 **전과 후의 차이**를 `공격력 +8`처럼 보여 준다.
- 같은 부위의 장비를 입으면 먼저 입던 것이 벗겨지게 한다.
