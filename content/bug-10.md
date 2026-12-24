# 버그 10: 컴퓨터마다 다른 속도
> 프레임 수에 따라 이동 거리가 달라진다.

## 증상

내 컴퓨터에서는 속도가 알맞은데 휴대폰에서는 캐릭터가 절반 속도로 걷는다. 코드는 같다.

## 문제 코드

프레임 수가 다른 두 기기가 1초 동안 움직인 거리를 계산한다.

```csharp file
using UnityEngine;

public class SpeedTest : MonoBehaviour
{
    [SerializeField] private float speed = 0.1f;

    private void Start()
    {
        MoveOneSecond(60);
        MoveOneSecond(30);
        // 목표: 1초에 6칸, 1초에 6칸
        // 출력: 1초에 6칸, 1초에 3칸
    }

    private void MoveOneSecond(int frameRate)
    {
        float positionX = 0f;
        for (int frame = 0; frame < frameRate; frame++)
        {
            positionX += speed;
        }
        Debug.Log($"1초에 {Mathf.RoundToInt(positionX)}칸");
    }
}
```

## 확인하는 방법

실제 게임에서는 프레임 수를 일부러 낮춰 비교한다. 두 번 실행해 같은 거리를 가는 시간을 잰다.

```csharp file
using UnityEngine;

public class FrameLimit : MonoBehaviour
{
    [SerializeField] private int frameRate = 30;

    private void Awake()
    {
        QualitySettings.vSyncCount = 0;
        Application.targetFrameRate = frameRate;
    }
}
```

<details class="answer"><summary>힌트 보기</summary>

- `speed`의 단위는 "1초에"인가 "한 프레임에"인가?
- 한 프레임이 걸린 시간은 60프레임이면 `1f / 60`초, 30프레임이면 `1f / 30`초다.

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

`speed`를 프레임마다 그대로 더해서 단위가 "한 프레임에 0.1칸"이었다. "1초에 6칸"으로 바꾸고 지난 시간을 곱한다.

```csharp file
using UnityEngine;

public class SpeedTest : MonoBehaviour
{
    [SerializeField] private float speed = 6f;

    private void Start()
    {
        MoveOneSecond(60);
        MoveOneSecond(30);
        // 출력: 1초에 6칸, 1초에 6칸
    }

    private void MoveOneSecond(int frameRate)
    {
        float frameTime = 1f / frameRate;   // 게임에서는 Time.deltaTime
        float positionX = 0f;
        for (int frame = 0; frame < frameRate; frame++)
        {
            positionX += speed * frameTime;
        }
        Debug.Log($"1초에 {Mathf.RoundToInt(positionX)}칸");
    }
}
```

`speed`의 값도 0.1에서 6으로 바뀐다. Inspector에 저장된 예전 값이 남아 있으니 거기서도 바꾼다.

</details>

## 곱해야 하는 것과 곱하면 안 되는 것

| 코드 | `Time.deltaTime` | 이유 |
|---|---|---|
| `transform.position += 방향 * 속도` | 곱한다 | 프레임마다 더한다 |
| `timer += ...` | 그 자체를 더한다 | 지난 시간을 잰다 |
| `body.linearVelocity = 방향 * 속도` | 곱하지 않는다 | 이미 1초 기준이다 |
| `Vector3.MoveTowards`의 마지막 값 | 곱한다 | 한 프레임에 갈 거리다 |
| 마우스가 움직인 거리 | 곱하지 않는다 | 이미 그 프레임에 움직인 양이다 |

## 같은 실수가 나는 곳

- `Update`에서 `hp -= 1`로 독 피해를 준다. 프레임이 높을수록 빨리 죽는다.
- `Random.value < 0.01f`를 `Update`에서 확인한다. 프레임이 두 배면 두 배 자주 나온다.
- `Lerp(지금, 목표, 0.1f)`로 따라간다. 프레임이 낮으면 카메라가 늦게 따라온다.
