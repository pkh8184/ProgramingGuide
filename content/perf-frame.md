# 프레임과 발열
> 부드러움과 배터리 사이에서 초당 프레임 수를 정한다.

## 프레임 정하기

휴대폰에서는 정하지 않으면 보통 초당 30프레임으로 돈다. 60으로 하려면 직접 정한다.

```csharp file
using UnityEngine;

public class FrameSetting : MonoBehaviour
{
    private void Awake()
    {
        Application.targetFrameRate = 60;
    }
}
```

## 30과 60 비교

| | 30프레임 | 60프레임 |
|---|---|---|
| 한 프레임의 시간 | 33.3ms | 16.7ms |
| 느낌 | 느린 게임에서는 괜찮다 | 빠른 조작이 부드럽다 |
| 배터리와 열 | 적다 | 많다 |
| 어울리는 게임 | 퍼즐, 방치형, 카드 | 액션, 달리기, 리듬 |

설정 화면에 **절전 모드**를 두고 사용자가 고르게 하면 가장 좋다.

```csharp file
using UnityEngine;

public class PowerSaving : MonoBehaviour
{
    private void Start()
    {
        Apply(PlayerPrefs.GetInt("PowerSaving", 0) == 1);
    }

    // 설정 화면의 Toggle에 연결한다
    public void Apply(bool isOn)
    {
        Application.targetFrameRate = isOn ? 30 : 60;
        PlayerPrefs.SetInt("PowerSaving", isOn ? 1 : 0);
    }
}
```

## 뜨거워지면 느려진다

휴대폰은 뜨거워지면 스스로 속도를 낮춘다. 처음 1분만 보지 말고 **10분 이상** 실행한 뒤 확인한다.

한 프레임의 시간을 다 쓰지 말고 65% 정도만 쓰면 여유가 생긴다. 60프레임이면 약 11ms다.

## 움직임이 없을 때 덜 그리기

메뉴처럼 멈춘 화면은 그리는 횟수를 줄인다. `Update`와 입력은 그대로 실행된다.

```csharp file
using UnityEngine;
using UnityEngine.Rendering;

public class MenuPower : MonoBehaviour
{
    private void OnEnable()
    {
        OnDemandRendering.renderFrameInterval = 3;   // 세 프레임에 한 번만 그린다
    }

    private void OnDisable()
    {
        OnDemandRendering.renderFrameInterval = 1;
    }
}
```

## 프레임이 달라도 같은 속도로

| 할 일 | 방법 |
|---|---|
| `Update`에서 이동 | `Time.deltaTime`을 곱한다 |
| 물리 이동 | `FixedUpdate`에서 한다 |
| 시간 재기 | `Time.deltaTime`을 더한다. 프레임 수를 세지 않는다 |

## 주의할 점

- 화면이 60Hz인 휴대폰은 120으로 정해도 60까지만 나온다.
- 끊긴다고 바로 30으로 낮추지 않는다. 먼저 [원인을 측정](perf-measure.html)한다.
