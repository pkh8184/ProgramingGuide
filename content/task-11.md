# 과제 11: 확률 뽑기
> 등급마다 다른 확률로 하나를 고른다.

## 만들 것

일반 70, 희귀 25, 전설 5의 비중으로 뽑는다.

## 조건

- [ ] `Pick(int dice)`는 0~99의 숫자를 받아 등급을 돌려준다.
- [ ] 0~69는 일반, 70~94는 희귀, 95~99는 전설이다.
- [ ] 비중 배열을 바꾸면 결과도 바뀐다. `70`, `95`를 `if`에 직접 적지 않는다.

숫자를 밖에서 받으면 무작위 없이도 결과를 확인할 수 있다.

## 시작 코드

```csharp file
using UnityEngine;

public class GachaTask : MonoBehaviour
{
    private readonly string[] grades = { "일반", "희귀", "전설" };
    private readonly int[] weights = { 70, 25, 5 };

    private void Start()
    {
        Debug.Log(Pick(0));
        Debug.Log(Pick(69));
        Debug.Log(Pick(70));
        Debug.Log(Pick(95));
        // 목표: 일반, 일반, 희귀, 전설
    }

    private string Pick(int dice)
    {
        // 여기에 작성
        return "";
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- `dice`가 지금 비중보다 작으면 그 등급이다.
- 아니면 `dice`에서 비중을 빼고 다음 등급으로 간다. 70은 0이 되어 희귀에 걸린다.

관련 페이지: [배열과 리스트](list.html), [반복문](loop.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;

public class GachaTask : MonoBehaviour
{
    private readonly string[] grades = { "일반", "희귀", "전설" };
    private readonly int[] weights = { 70, 25, 5 };

    private void Start()
    {
        Debug.Log(Pick(0));
        Debug.Log(Pick(69));
        Debug.Log(Pick(70));
        Debug.Log(Pick(95));
        // 출력: 일반, 일반, 희귀, 전설
    }

    private string Pick(int dice)
    {
        for (int i = 0; i < weights.Length; i++)
        {
            if (dice < weights[i])
            {
                return grades[i];
            }
            dice -= weights[i];
        }
        return grades[0];     // 범위를 벗어난 숫자
    }
}
```

</details>

## 더 해보기

- 실제로 뽑을 때는 `Pick(Random.Range(0, 100))`으로 쓴다.
- 1000번 뽑아 등급별 개수를 센다. 비중과 비슷한지 확인한다.
- 30번 동안 전설이 없으면 다음은 반드시 전설이 나오게 한다.
