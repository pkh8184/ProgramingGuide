# 과제 38: 시즌 보상표 (규칙 종합)
> 이미 받은 곳을 기억하고 그다음부터 준다.

## 만들 것

점수 100마다 시즌 레벨이 1 오른다. 보상은 무료와 유료 두 줄이다.

| 레벨 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 무료 | 100 | 50 | 150 | 200 |
| 유료 | 300 | 200 | 500 | 400 |

유료를 나중에 사면 **지나온 레벨의 유료 보상도 모두** 받는다.

## 조건

- [ ] 받을 수 있는 보상을 한 번에 받는다.
- [ ] 두 번 눌러도 같은 보상을 다시 받지 않는다.
- [ ] 레벨은 보상표의 길이를 넘지 않는다.
- [ ] 무료와 유료를 같은 함수로 처리한다.

## 시작 코드

```csharp file
using UnityEngine;

public class SeasonTask : MonoBehaviour
{
    private readonly int[] freeRewards = { 100, 50, 150, 200 };
    private readonly int[] paidRewards = { 300, 200, 500, 400 };

    private int points = 350;
    private bool hasPaid;

    private void Start()
    {
        Debug.Log(ClaimAll());
        Debug.Log(ClaimAll());

        hasPaid = true;
        Debug.Log(ClaimAll());

        points += 500;
        Debug.Log(ClaimAll());
        // 목표: 300, 0, 1000, 600
    }

    private int ClaimAll()
    {
        // 여기에 작성
        return 0;
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- 무료와 유료가 각각 **몇 레벨까지 받았는지** 변수 두 개에 기억한다.
- 받은 레벨부터 지금 레벨까지 반복한다. 다 받으면 받은 레벨을 지금 레벨로 바꾼다.
- 함수 안에서 바깥 변수를 바꾸려면 `ref`를 쓴다.

관련 페이지: [12일: 넘긴 값이 바뀌는 때](fn-12.html), [출석 보상](gm-daily.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;

public class SeasonTask : MonoBehaviour
{
    private const int PointsPerLevel = 100;

    private readonly int[] freeRewards = { 100, 50, 150, 200 };
    private readonly int[] paidRewards = { 300, 200, 500, 400 };

    private int points = 350;
    private bool hasPaid;
    private int freeClaimed;
    private int paidClaimed;

    private void Start()
    {
        Debug.Log(ClaimAll());
        Debug.Log(ClaimAll());

        hasPaid = true;
        Debug.Log(ClaimAll());

        points += 500;
        Debug.Log(ClaimAll());
        // 출력: 300, 0, 1000, 600
    }

    private int ClaimAll()
    {
        int gold = ClaimLine(freeRewards, ref freeClaimed);
        if (hasPaid)
        {
            gold += ClaimLine(paidRewards, ref paidClaimed);
        }
        return gold;
    }

    private int ClaimLine(int[] rewards, ref int claimed)
    {
        int level = Mathf.Min(points / PointsPerLevel, rewards.Length);
        int gold = 0;
        while (claimed < level)
        {
            gold += rewards[claimed];
            claimed++;
        }
        return gold;
    }
}
```

`claimed`가 2면 1, 2레벨을 받았다는 뜻이고, 다음에 받을 3레벨은 배열의 `[2]`다. 그래서 1을 더하거나 빼지 않는다.

</details>

## 더 해보기

- `points`와 받은 레벨 두 개를 저장한다. 받은 레벨을 저장하지 않으면 앱을 켤 때마다 다시 받는다.
- 보상을 `골드`, `보석`처럼 종류와 수로 바꾼다.
- 한 레벨씩 눌러 받게 한다. 이때는 `bool[]`로 레벨마다 기억해야 한다.
