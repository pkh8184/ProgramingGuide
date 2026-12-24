# 과제 6: 최고 점수 3개
> 점수를 추가하고 정렬해 상위 3개만 남긴다.

## 만들 것

점수를 넣을 때마다 높은 순서로 3개만 보관하는 순위표다.

## 조건

- [ ] `List<int>`를 쓴다.
- [ ] 높은 점수가 앞에 온다.
- [ ] 점수가 3개보다 적어도 오류가 나지 않는다.

## 시작 코드

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class RankingTask : MonoBehaviour
{
    private readonly List<int> ranking = new List<int>();

    private void Start()
    {
        AddScore(500);
        AddScore(900);
        AddScore(100);
        AddScore(700);

        foreach (int score in ranking)
        {
            Debug.Log(score);
        }
        // 목표: 900, 700, 500
    }

    private void AddScore(int score)
    {
        // 여기에 작성
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- 순서: 넣기 → `Sort()` → `Reverse()` → 3개가 넘으면 마지막을 지우기
- 마지막 위치는 `ranking.Count - 1`이다.

관련 페이지: [배열과 리스트](list.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class RankingTask : MonoBehaviour
{
    private const int MaxCount = 3;
    private readonly List<int> ranking = new List<int>();

    private void Start()
    {
        AddScore(500);
        AddScore(900);
        AddScore(100);
        AddScore(700);

        foreach (int score in ranking)
        {
            Debug.Log(score);
        }
        // 출력: 900, 700, 500
    }

    private void AddScore(int score)
    {
        ranking.Add(score);
        ranking.Sort();
        ranking.Reverse();
        if (ranking.Count > MaxCount)
        {
            ranking.RemoveAt(ranking.Count - 1);
        }
    }
}
```

</details>

## 더 해보기

- `AddScore`가 순위에 들었는지 `bool`로 돌려주게 한다.
- [저장하기](save-data.html)를 보고 게임을 껐다 켜도 남게 한다.
