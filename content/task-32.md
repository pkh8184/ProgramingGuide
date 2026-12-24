# 과제 32: 세트 효과
> 같은 세트를 몇 개 입었는지 세고, 조건을 채운 효과만 켠다.

## 만들 것

장비마다 세트 이름이 있다. 입은 개수가 기준 이상이면 그 효과가 켜진다.

| 세트 | 2개 | 4개 |
|---|---|---|
| 용 | 공격력 +10% | 치명타 +15% |
| 숲 | 체력 +20% | 회복 +5 |

용 4개를 입으면 2개 효과와 4개 효과가 **모두** 켜진다.

## 조건

- [ ] 개수는 `Dictionary`로 센다.
- [ ] 세트 이름을 `if`에 직접 쓰지 않는다.
- [ ] 표에 줄을 추가하면 새 세트가 생긴다.
- [ ] 하나도 입지 않은 세트를 확인해도 오류가 나지 않는다.

## 시작 코드

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class SetEffect
{
    public string setName;
    public int need;
    public string effect;

    public SetEffect(string setName, int need, string effect)
    {
        this.setName = setName;
        this.need = need;
        this.effect = effect;
    }
}

public class SetEffectTask : MonoBehaviour
{
    private readonly List<SetEffect> effects = new List<SetEffect>
    {
        new SetEffect("용", 2, "공격력 +10%"),
        new SetEffect("용", 4, "치명타 +15%"),
        new SetEffect("숲", 2, "체력 +20%"),
        new SetEffect("숲", 4, "회복 +5"),
    };

    private void Start()
    {
        ShowEffects(new[] { "용", "숲", "용", "용", "숲" });
        ShowEffects(new[] { "용", "용", "용", "용" });
        // 목표: 공격력 +10%, 체력 +20%, 공격력 +10%, 치명타 +15%
    }

    private void ShowEffects(string[] equippedSets)
    {
        // 여기에 작성
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- 두 단계로 나눈다. 먼저 이름별 개수를 세고, 그다음 효과 표를 처음부터 끝까지 확인한다.
- `TryGetValue`는 없는 이름이면 개수를 0으로 준다.

관련 페이지: [Dictionary와 빈 값 처리](dictionary-null.html), [10일: 찾는 함수](fn-10.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class SetEffect
{
    public string setName;
    public int need;
    public string effect;

    public SetEffect(string setName, int need, string effect)
    {
        this.setName = setName;
        this.need = need;
        this.effect = effect;
    }
}

public class SetEffectTask : MonoBehaviour
{
    private readonly List<SetEffect> effects = new List<SetEffect>
    {
        new SetEffect("용", 2, "공격력 +10%"),
        new SetEffect("용", 4, "치명타 +15%"),
        new SetEffect("숲", 2, "체력 +20%"),
        new SetEffect("숲", 4, "회복 +5"),
    };

    private readonly Dictionary<string, int> counts = new Dictionary<string, int>();

    private void Start()
    {
        ShowEffects(new[] { "용", "숲", "용", "용", "숲" });
        ShowEffects(new[] { "용", "용", "용", "용" });
        // 출력: 공격력 +10%, 체력 +20%, 공격력 +10%, 치명타 +15%
    }

    private void ShowEffects(string[] equippedSets)
    {
        CountSets(equippedSets);
        foreach (SetEffect setEffect in effects)
        {
            counts.TryGetValue(setEffect.setName, out int count);
            if (count >= setEffect.need)
            {
                Debug.Log(setEffect.effect);
            }
        }
    }

    private void CountSets(string[] equippedSets)
    {
        counts.Clear();
        foreach (string setName in equippedSets)
        {
            counts.TryGetValue(setName, out int count);
            counts[setName] = count + 1;
        }
    }
}
```

`==`가 아니라 `>=`로 비교해야 3개를 입었을 때도 2개 효과가 켜진다.

</details>

## 더 해보기

- 다음 효과까지 몇 개 남았는지 `용 4개까지 1개`처럼 알려 준다.
- 글자 대신 [과제 31](task-31.html)의 능력치를 효과에 넣어 실제로 더한다.
