# 경험치와 레벨업
> 경험치를 모아 레벨을 올리고 남은 양은 이어 간다.

## 동작

다음 레벨에 필요한 양은 `레벨 × 100`이다. 한 번에 많이 얻으면 여러 레벨이 오른다.

## 작성 방법

```csharp file
using System;
using UnityEngine;

public class LevelSystem
{
    public event Action<int> LeveledUp;

    public int Level { get; private set; } = 1;
    public int Exp { get; private set; }
    public int NeedExp => Level * 100;

    public void AddExp(int amount)
    {
        Exp += amount;
        while (Exp >= NeedExp)
        {
            Exp -= NeedExp;       // 먼저 빼고
            Level++;              // 그다음 올린다
            LeveledUp?.Invoke(Level);
        }
    }
}

public class LevelTest : MonoBehaviour
{
    private readonly LevelSystem level = new LevelSystem();

    private void OnEnable()
    {
        level.LeveledUp += ShowLevel;
    }

    private void OnDisable()
    {
        level.LeveledUp -= ShowLevel;
    }

    private void Start()
    {
        level.AddExp(350);
        Debug.Log($"{level.Exp}/{level.NeedExp}");
        // 출력: 레벨 2, 레벨 3, 50/300
    }

    private void ShowLevel(int now)
    {
        Debug.Log($"레벨 {now}");
    }
}
```

`while` 대신 `if`를 쓰면 350을 얻어도 한 레벨만 오른다.

순서를 바꿔 레벨을 먼저 올리면 `NeedExp`가 커져 잘못된 양을 뺀다.

## 필요한 양 비교

| 공식 | 레벨 1 → 5 | 느낌 |
|---|---|---|
| `100` | 100, 100, 100, 100, 100 | 계속 같은 간격 |
| `레벨 × 100` | 100, 200, 300, 400, 500 | 조금씩 느려진다 |
| `레벨 × 레벨 × 100` | 100, 400, 900, 1600, 2500 | 뒤로 갈수록 많이 느려진다 |

얻는 경험치도 함께 늘어야 한다. 적 하나를 잡을 때 필요한 횟수로 계산해 본다.

## 확인

- [ ] 정확히 100을 얻으면 레벨 2, 경험치 0이다.
- [ ] 경험치 바는 `(float)Exp / NeedExp`로 채운다.

## 주의할 점

- 최대 레벨이 있으면 `while` 조건에 `Level < MaxLevel`을 넣는다.
- 레벨에 따른 공격력은 저장하지 않는다. 레벨만 저장하고 계산해서 구하면 나중에 수치를 바꾸기 쉽다.
