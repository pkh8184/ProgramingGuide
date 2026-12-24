# 많은 계산 나누기
> 수천 개의 계산을 CPU의 여러 코어에 나누어 빠르게 처리한다.

## 뜻

보통의 스크립트는 코어 하나에서만 돈다. **Job System**은 계산을 여러 코어에 나누고, **Burst**는 그 계산을 빠른 기계어로 바꾼다.

## 필요한지 먼저 판단

| 상황 | 할 일 |
|---|---|
| 적 100마리 이동 | 필요 없다. `Update`로 충분하다 |
| `Find`, 글자 합치기 때문에 느림 | [성능 개선](compare-speed.html)부터 한다 |
| 게임오브젝트 수천 개의 위치 계산 | 쓸 만하다 |
| 큰 지도의 길 찾기, 지형 만들기 | 쓸 만하다 |

코드가 복잡해진다. Profiler에서 **계산 자체가 느리다고 확인한 뒤**에 쓴다.

## 구성 요소

| 이름 | 역할 |
|---|---|
| `IJobParallelFor` | 묶음의 하나하나를 나누어 처리하는 Job |
| `NativeArray` | Job과 주고받는 배열. 다 쓰면 직접 치워야 한다 |
| `[BurstCompile]` | 이 Job을 Burst로 빠르게 만든다 |
| `Schedule` | 일을 맡긴다 |
| `Complete` | 끝날 때까지 기다린다 |
| `Dispose` | `NativeArray`를 치운다 |

## 예제: 점 1만 개 움직이기

```csharp file
using Unity.Burst;
using Unity.Collections;
using Unity.Jobs;
using UnityEngine;

[BurstCompile]
public struct MoveJob : IJobParallelFor
{
    public NativeArray<Vector2> positions;
    [ReadOnly] public NativeArray<Vector2> speeds;
    public float time;

    // index번째 하나를 처리한다. 여러 코어가 동시에 실행한다
    public void Execute(int index)
    {
        positions[index] += speeds[index] * time;
    }
}

public class ManyPoints : MonoBehaviour
{
    [SerializeField] private int count = 10000;

    private NativeArray<Vector2> positions;
    private NativeArray<Vector2> speeds;

    private void Start()
    {
        positions = new NativeArray<Vector2>(count, Allocator.Persistent);
        speeds = new NativeArray<Vector2>(count, Allocator.Persistent);

        for (int i = 0; i < count; i++)
        {
            speeds[i] = Random.insideUnitCircle;
        }
    }

    private void Update()
    {
        MoveJob job = new MoveJob
        {
            positions = positions,
            speeds = speeds,
            time = Time.deltaTime
        };

        JobHandle handle = job.Schedule(count, 64);   // 64개씩 묶어 나눈다
        handle.Complete();
    }

    private void OnDestroy()
    {
        positions.Dispose();
        speeds.Dispose();
    }
}
```

## 배열을 얼마나 오래 쓸까

| 값 | 쓰는 때 |
|---|---|
| `Allocator.Temp` | 그 함수 안에서만 |
| `Allocator.TempJob` | Job 하나가 끝날 때까지. 4프레임 안에 치운다 |
| `Allocator.Persistent` | 계속 쓸 때. `OnDestroy`에서 치운다 |

## Job 안에서 할 수 없는 것

- `GameObject`, `Transform`, `GetComponent` 쓰기
- `List`, `string` 같은 일반 C# 묶음과 클래스 쓰기
- 다른 번호의 자리에 쓰기. 자기 `index`에만 쓴다

그래서 **값을 배열에 담고 → Job으로 계산하고 → 결과를 꺼내 게임오브젝트에 넣는** 순서로 쓴다.

## 코루틴과 비교

| | 코루틴 | Job |
|---|---|---|
| 하는 일 | 기다렸다 이어서 실행 | 계산을 여러 코어로 나눔 |
| 빨라지는가 | 아니다. 나누어 할 뿐이다 | 그렇다 |
| 게임오브젝트를 다룰 수 있는가 | 그렇다 | 아니다 |

## 주의할 점

- `Dispose`를 빠뜨리면 메모리가 계속 늘어난다. Console에 `A Native Collection has not been disposed`가 나온다.
- **Jobs > Burst > Enable Compilation**이 켜져 있어야 편집기에서도 빠르다.
- 1만 개의 게임오브젝트를 실제로 화면에 두면 그리는 것이 먼저 느려진다. [화면 그리기 줄이기](perf-draw.html)도 함께 본다.
