# 휴대폰에서 측정하기
> 무엇이 느린지 휴대폰에서 직접 확인한다.

## 왜 휴대폰에서 하는가

컴퓨터는 휴대폰보다 훨씬 빠르다. 편집기에서 부드러워도 휴대폰에서는 끊길 수 있다.

측정에는 **가지고 있는 것 중 가장 느린 휴대폰**을 쓴다.

## Profiler 연결

1. Build Profiles에서 **Development Build**와 **Autoconnect Profiler**를 켠다.
2. 휴대폰을 USB로 연결하고 **Build And Run**을 누른다.
3. **Window > Analysis > Profiler**를 연다. 연결되지 않으면 위쪽 목록에서 휴대폰을 고른다.

Development Build는 실제 앱보다 조금 느리다. 비교할 때는 같은 설정끼리 비교한다.

## 결과 읽기

그래프가 튄 곳을 누르고 **Hierarchy**에서 Time ms가 큰 순서로 본다.

| 보이는 이름 | 뜻 | 볼 페이지 |
|---|---|---|
| `Update.ScriptRunBehaviourUpdate` | 내 `Update`가 오래 걸린다 | [성능 개선](compare-speed.html) |
| `Physics2D` | 충돌 계산이 많다 | [충돌](collision.html) |
| `Canvas.SendWillRenderCanvases` | UI를 다시 만든다 | [화면 그리기 줄이기](perf-draw.html) |
| `GC.Collect` | 메모리를 정리하느라 멈췄다 | [메모리](perf-memory.html) |
| `Gfx.WaitForPresentOnGfxThread` | 그래픽 처리나 화면 주기를 기다린다 | [화면 그리기 줄이기](perf-draw.html) |
| `WaitForTargetFPS` | 할 일을 끝내고 쉬는 중이다. 문제가 아니다 | |

**GC Alloc** 칸은 그 프레임에 새로 쓴 메모리다. 매 프레임 0에 가까울수록 좋다.

## 내 코드에 이름 붙이기

```csharp file
using UnityEngine;
using UnityEngine.Profiling;

public class SampleExample : MonoBehaviour
{
    private void Update()
    {
        Profiler.BeginSample("적 찾기");
        FindEnemies();
        Profiler.EndSample();
    }

    private void FindEnemies()
    {
        // 측정할 코드
    }
}
```

Profiler에 `적 찾기`라는 줄이 생긴다. `BeginSample`과 `EndSample`은 반드시 짝을 맞춘다.

## 화면에 프레임 표시

```csharp file
using TMPro;
using UnityEngine;

public class FpsText : MonoBehaviour
{
    [SerializeField] private TMP_Text label;

    private float timer;
    private int frames;
    private float worst;

    private void Update()
    {
        timer += Time.unscaledDeltaTime;
        frames++;
        worst = Mathf.Max(worst, Time.unscaledDeltaTime);

        if (timer >= 1f)
        {
            label.text = $"{frames / timer:F0} fps, worst {worst * 1000f:F0} ms";
            timer = 0f;
            frames = 0;
            worst = 0f;
        }
    }
}
```

평균이 60이어도 한 프레임이 100ms 걸리면 끊겨 보인다. 그래서 **가장 느린 프레임**도 함께 본다.

## 휴대폰의 로그 보기

1. Package Manager에서 **Android Logcat**을 설치한다.
2. **Window > Analysis > Android Logcat**을 연다.
3. 내 앱을 고르면 `Debug.Log`와 오류가 보인다. 앱이 갑자기 꺼지는 원인도 여기서 찾는다.

## 고치는 순서

1. 측정한다.
2. 가장 오래 걸리는 것 **하나만** 고친다.
3. 같은 장면에서 다시 측정한다. 나아지지 않았으면 되돌린다.
