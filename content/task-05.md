# 과제 5: 골드를 동전으로 나누기
> 몫과 나머지로 큰 단위부터 나눈다.

## 만들 것

1280골드를 500, 100, 10골드 동전으로 바꾼다. 큰 동전부터 가장 많이 쓴다.

## 조건

- [ ] 동전 종류는 배열에 넣는다.
- [ ] 같은 계산을 세 번 복사하지 않는다.
- [ ] 배열에 50을 추가하면 코드를 고치지 않아도 동작한다.

## 시작 코드

```csharp file
using UnityEngine;

public class CoinTask : MonoBehaviour
{
    private readonly int[] coins = { 500, 100, 10 };

    private void Start()
    {
        Change(1280);
        // 목표: 500골드 2개, 100골드 2개, 10골드 8개
    }

    private void Change(int gold)
    {
        // 여기에 작성
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- `1280 / 500`은 2, `1280 % 500`은 280이다.
- 나머지를 다시 `gold`에 넣고 다음 동전으로 넘어간다.

관련 페이지: [연산자](operator.html), [배열과 리스트](list.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;

public class CoinTask : MonoBehaviour
{
    private readonly int[] coins = { 500, 100, 10 };

    private void Start()
    {
        Change(1280);
        // 출력: 500골드 2개, 100골드 2개, 10골드 8개
    }

    private void Change(int gold)
    {
        foreach (int coin in coins)
        {
            int count = gold / coin;
            gold %= coin;
            Debug.Log($"{coin}골드 {count}개");
        }
    }
}
```

</details>

## 더 해보기

- 0개인 동전은 출력하지 않는다.
- 같은 방법으로 초를 `시:분:초`로 바꾼다.
