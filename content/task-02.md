# 과제 2: 출석 보상
> 날짜에 따라 다른 보상을 고른다.

## 만들 것

1~6일은 `날짜 × 100` 골드, 7일은 보석 10개를 준다.

## 조건

- [ ] `switch`나 `if`로 나눈다.
- [ ] 1보다 작거나 7보다 큰 날은 `잘못된 날짜`를 돌려준다.
- [ ] 1~6일을 여섯 번 따로 적지 않는다.

## 시작 코드

```csharp file
using UnityEngine;

public class AttendanceTask : MonoBehaviour
{
    private void Start()
    {
        Debug.Log(GetReward(3));
        Debug.Log(GetReward(7));
        Debug.Log(GetReward(9));
        // 목표: 골드 300, 보석 10, 잘못된 날짜
    }

    private string GetReward(int day)
    {
        // 여기에 작성
        return "";
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- 잘못된 날짜를 맨 먼저 걸러 `return`한다.
- 남은 경우는 7일인지 아닌지 두 가지뿐이다.

관련 페이지: [조건문](condition.html), [6일: 판단하는 함수](fn-06.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;

public class AttendanceTask : MonoBehaviour
{
    private void Start()
    {
        Debug.Log(GetReward(3));
        Debug.Log(GetReward(7));
        Debug.Log(GetReward(9));
        // 출력: 골드 300, 보석 10, 잘못된 날짜
    }

    private string GetReward(int day)
    {
        if (day < 1 || day > 7)
        {
            return "잘못된 날짜";
        }
        if (day == 7)
        {
            return "보석 10";
        }
        return $"골드 {day * 100}";
    }
}
```

</details>

## 더 해보기

- 8일째부터 다시 1일 보상이 나오게 한다. `(day - 1) % 7 + 1`을 쓴다.
