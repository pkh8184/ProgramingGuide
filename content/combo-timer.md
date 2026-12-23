# 조합 2: 일정 시간마다 실행
> 변수 + Update + 조건문으로 만드는 타이머.

## 만들 기능

2초마다 문구를 출력한다. 같은 구조로 적 생성, 자동 공격, 제한 시간을 만들 수 있다.

## 필요한 요소 고르기

| 기능 | 요소 | 코드 |
|---|---|---|
| 지난 시간을 기억한다 | 변수 | `timer` |
| 간격을 정한다 | 변수 | `interval` |
| 시간을 계속 더한다 | Update | `timer += Time.deltaTime` |
| 시간이 됐는지 확인한다 | 조건문 | `if (timer >= interval)` |

## 완성 코드

```csharp file
using UnityEngine;

public class TimerExample : MonoBehaviour
{
    [SerializeField] private float interval = 2f;

    private float timer;

    private void Update()
    {
        timer += Time.deltaTime;

        if (timer >= interval)
        {
            timer = 0f;
            Debug.Log("2초 지남");
        }
    }
}
```

## 실행 순서

1. 프레임마다 걸린 시간을 `timer`에 더한다.
2. `timer`가 2 이상이 되면 문구를 출력한다.
3. `timer`를 0으로 되돌려 다시 센다.

## 생각할 점

`timer = 0f;`를 빠뜨리면 2초 뒤부터 프레임마다 계속 실행된다. 적을 만드는 코드였다면 순식간에 수백 마리가 생긴다.

## 직접 해보기

실행될 때마다 `interval`을 0.1씩 줄여 점점 빨라지게 한다. 0.5보다 작아지지 않게 조건문을 넣는다. 게임이 점점 어려워지는 기능이 이렇게 만들어진다.
