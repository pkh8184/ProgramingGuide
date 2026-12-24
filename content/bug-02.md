# 버그 2: 정수 나눗셈
> 나눈 결과의 소수가 사라지는 곳을 찾는다.

## 증상

체력이 30/100인데 체력바가 텅 비어 있다. 체력이 가득 찼을 때만 정상으로 보인다. 방어력 20도 효과가 없다.

## 문제 코드

```csharp file
using UnityEngine;

public class RatioCheck : MonoBehaviour
{
    private void Start()
    {
        Debug.Log(HpRatio(30, 100));
        Debug.Log(ReducedDamage(50, 20));
        // 목표: 0.3, 40
        // 출력: 0, 50
    }

    private float HpRatio(int hp, int maxHp)
    {
        return hp / maxHp;
    }

    // 방어력 20이면 피해가 20% 줄어야 한다
    private int ReducedDamage(int damage, int defense)
    {
        float rate = 1f - defense / 100;
        return Mathf.RoundToInt(damage * rate);
    }
}
```

## 확인하는 방법

계산을 한 덩어리로 보지 말고 조각마다 출력한다.

```csharp given int:defense
Debug.Log(defense / 100);        // 이 조각만 따로 본다
Debug.Log(1f - defense / 100);
```

<details class="answer"><summary>힌트 보기</summary>

- `HpRatio`가 `float`를 돌려준다고 해서 나눗셈도 `float`로 하는 것은 아니다.
- `/` 양쪽의 자료형을 확인한다. 둘 다 `int`인가?

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

`int / int`는 결과도 `int`다. `30 / 100`은 0이 된 **다음에** `float`로 바뀐다. 나누기 전에 한쪽을 `float`로 만든다.

```csharp file
using UnityEngine;

public class RatioCheck : MonoBehaviour
{
    private void Start()
    {
        Debug.Log(HpRatio(30, 100));
        Debug.Log(ReducedDamage(50, 20));
        // 출력: 0.3, 40
    }

    private float HpRatio(int hp, int maxHp)
    {
        return (float)hp / maxHp;
    }

    // 방어력 20이면 피해가 20% 줄어야 한다
    private int ReducedDamage(int damage, int defense)
    {
        float rate = 1f - defense / 100f;
        return Mathf.RoundToInt(damage * rate);
    }
}
```

`(float)(hp / maxHp)`는 고친 것이 아니다. 괄호 안에서 이미 0이 되었다.

</details>

## 어떻게 적으면 소수가 남는가

| 식 | 결과 | 이유 |
|---|---|---|
| `7 / 2` | 3 | 둘 다 정수 |
| `7 / 2f` | 3.5 | 한쪽이 `float` |
| `(float)7 / 2` | 3.5 | 나누기 전에 바꿨다 |
| `(float)(7 / 2)` | 3 | 나눈 다음에 바꿨다 |

## 같은 실수가 나는 곳

- 진행률: `loaded / total`이 끝날 때까지 계속 0이다.
- 확률: `1 / 3`을 확률로 쓰면 0이라 절대 나오지 않는다.
- 평균: 점수 합계를 사람 수로 나누면 소수가 없다.

일부러 소수를 버리는 계산도 있다. [과제 5: 동전 나누기](task-05.html)는 정수 나눗셈이 맞다.
