# 버그 5: float를 ==로 비교하기
> 0.1을 열 번 더해도 정확히 1이 아니다.

## 증상

게이지를 0.1씩 열 번 채운다. Console에는 1처럼 보이는데 "가득 참"이 나오지 않는다.

## 문제 코드

```csharp file
using UnityEngine;

public class GaugeFill : MonoBehaviour
{
    private void Start()
    {
        float gauge = 0f;
        for (int i = 0; i < 10; i++)
        {
            gauge += 0.1f;
        }

        Debug.Log(gauge.ToString("F2"));
        Debug.Log(gauge == 1f ? "가득 참" : "아직");
        // 목표: 1.00, 가득 참
        // 출력: 1.00, 아직
    }
}
```

## 확인하는 방법

`ToString("F2")`는 소수 둘째 자리까지만 보여 준다. 숨은 차이를 보려면 1을 빼서 그대로 출력한다.

```csharp given float:gauge
Debug.Log(gauge - 1f);   // 0이 아니면 정확히 1이 아니다
```

<details class="answer"><summary>힌트 보기</summary>

- 컴퓨터는 0.1을 정확히 저장하지 못한다. 아주 작은 차이가 열 번 쌓인다.
- 게이지가 "정확히 1"이어야 하는가, "1 이상"이면 되는가?

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

`float`는 2진수로 저장해서 0.1 같은 수에 작은 오차가 있다. 그래서 `==`가 거짓이 된다.

늘어나는 값이라면 넘치지 않게 막고, 아주 가까우면 같다고 판단한다.

```csharp file
using UnityEngine;

public class GaugeFill : MonoBehaviour
{
    private void Start()
    {
        float gauge = 0f;
        for (int i = 0; i < 10; i++)
        {
            gauge = Mathf.Min(gauge + 0.1f, 1f);
        }

        Debug.Log(gauge.ToString("F2"));
        Debug.Log(Mathf.Approximately(gauge, 1f) ? "가득 참" : "아직");
        // 출력: 1.00, 가득 참
    }
}
```

`gauge >= 1f`만 쓰면 오차가 **모자란 쪽**으로 쌓였을 때 한 번 더 채워야 참이 된다.

</details>

## 상황별로 고르기

| 상황 | 쓰는 방법 |
|---|---|
| 시간이 다 됐는지 | `timer >= limit`. 정확히 같은 순간은 오지 않는다 |
| 목적지에 도착했는지 | `Vector3.Distance(a, b) < 0.05f` |
| `MoveTowards`로 움직인 값 | 마지막에 목표와 똑같아지므로 `==`도 된다 |
| 횟수, 돈, 개수 | 처음부터 `int`로 센다 |

이 문제의 가장 확실한 해결은 게이지를 `int`로 0~10까지 세고, 화면에 보일 때만 `/ 10f`를 하는 것이다.

## 같은 실수가 나는 곳

- `if (Time.time == 3f)`: 프레임이 3초에 딱 맞지 않아 실행되지 않는다.
- `if (transform.position.x == 5f)`: 5를 지나쳐 계속 간다.
- `Mathf.Lerp`로 따라가는 값: 목표에 가까워질 뿐 도착했다는 판단이 늦거나 안 된다.
