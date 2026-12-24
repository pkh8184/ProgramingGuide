# 과제 33: 같은 아이템 3개 합성
> 합성한 결과가 다시 합성되는 것까지 처리한다.

## 만들 것

같은 단계 3개를 다음 단계 1개로 바꾼다. **한 번에 모두 합성** 버튼이 하는 일이다.

| | 1단계 | 2단계 | 3단계 |
|---|---|---|---|
| 처음 | 7 | 2 | 1 |
| 1단계를 합성 | 1 | 4 | 1 |
| 2단계를 합성 | 1 | 1 | 2 |

마지막 단계는 3개가 있어도 합성하지 않는다.

## 조건

- [ ] 개수는 배열 하나에 넣는다. 첫 칸이 1단계다.
- [ ] 단계가 10개로 늘어도 코드를 고치지 않는다.
- [ ] 합성한 횟수를 알려 준다.

## 시작 코드

```csharp file
using UnityEngine;

public class MergeTask : MonoBehaviour
{
    private const int NeedCount = 3;

    private readonly int[] counts = { 7, 2, 1 };

    private void Start()
    {
        int merged = MergeAll();
        Debug.Log($"합성 {merged}번");
        ShowCounts();
        // 목표: 합성 3번, 1단계 1개, 2단계 1개, 3단계 2개
    }

    private int MergeAll()
    {
        // 여기에 작성
        return 0;
    }

    private void ShowCounts()
    {
        // 여기에 작성
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- 몫은 만들어지는 개수, 나머지는 남는 개수다. [과제 5](task-05.html)의 동전 나누기와 같다.
- **낮은 단계부터** 계산해야 새로 생긴 것까지 합성된다.
- 반복은 마지막 바로 앞 칸까지만 한다.

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;

public class MergeTask : MonoBehaviour
{
    private const int NeedCount = 3;

    private readonly int[] counts = { 7, 2, 1 };

    private void Start()
    {
        int merged = MergeAll();
        Debug.Log($"합성 {merged}번");
        ShowCounts();
        // 출력: 합성 3번, 1단계 1개, 2단계 1개, 3단계 2개
    }

    private int MergeAll()
    {
        int total = 0;
        for (int i = 0; i < counts.Length - 1; i++)
        {
            int made = counts[i] / NeedCount;
            counts[i] %= NeedCount;
            counts[i + 1] += made;
            total += made;
        }
        return total;
    }

    private void ShowCounts()
    {
        for (int i = 0; i < counts.Length; i++)
        {
            Debug.Log($"{i + 1}단계 {counts[i]}개");
        }
    }
}
```

`counts.Length - 1`에서 1을 빼지 않으면 마지막에 `counts[i + 1]`이 배열 밖을 가리켜 오류가 난다.

</details>

## 더 해보기

- 합성할 때 골드가 든다. 1단계는 10골드, 단계마다 두 배다. 골드가 모자라면 멈춘다.
- 한 번만 합성하는 `MergeOnce(int level)`을 만들고, 할 수 없으면 `false`를 돌려준다.
