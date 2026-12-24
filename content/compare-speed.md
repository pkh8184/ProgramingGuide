# 비교: 성능 개선
> 무엇이 게임을 느리게 하는지, 어떤 순서로 고치는지 정리한다.

## 먼저 확인할 것

**추측으로 고치지 않는다.** Window > Analysis > Profiler를 열고 실행해 가장 오래 걸리는 것을 찾는다. 느리지 않은 곳을 고쳐도 게임은 빨라지지 않는다.

| 목표 | 한 프레임에 쓸 수 있는 시간 |
|---|---|
| 초당 30프레임 | 약 33밀리초 |
| 초당 60프레임 | 약 16.7밀리초 |

휴대폰에서 측정하는 방법은 [휴대폰에서 측정하기](perf-measure.html)에 있다.

최종 확인은 실행 파일을 만들어서 한다. Unity 안에서는 편집기 때문에 더 느리다.

## 자주 생기는 원인

| 원인 | 개선 방법 | 고칠 우선순위 |
|---|---|---|
| `Update`에서 `Find`나 `GetComponent` 반복 | `Awake`나 `Start`에서 한 번 찾아 저장 | 높음 |
| 끄지 않은 `Debug.Log` | 확인 뒤 지운다 | 높음 |
| 총알, 효과를 계속 만들고 없앰 | [오브젝트 풀](object-pool.html) | 높음 |
| 화면 밖의 적도 계속 계산 | 멀면 끄거나 덜 자주 계산 | 중간 |
| 바뀌지 않는 글자를 매 프레임 갱신 | 값이 바뀔 때만 갱신 | 중간 |
| 큰 그림 파일 | Inspector의 Max Size 줄이기 | 중간 (휴대폰은 높음) |
| `Update`에서 LINQ, 글자 합치기 | `for`를 쓰거나 가끔만 실행 | 낮음 |

## 고치기 전과 후

```csharp file
using TMPro;
using UnityEngine;

public class SlowScore : MonoBehaviour
{
    public int score;

    private void Update()
    {
        // 프레임마다 찾고, 프레임마다 글자를 만든다
        GameObject label = GameObject.FindWithTag("ScoreText");
        label.GetComponent<TMP_Text>().text = "Score " + score;
    }
}
```

```csharp file
using TMPro;
using UnityEngine;

public class FastScore : MonoBehaviour
{
    [SerializeField] private TMP_Text label;

    private int score;

    // 점수가 바뀔 때만 실행된다
    public void AddScore(int amount)
    {
        score += amount;
        label.text = "Score " + score;
    }
}
```

두 번째가 빠를 뿐 아니라 짧고 실수도 적다. **효율적인 코드는 대부분 불필요한 일을 하지 않는 코드다.**

## 덜 자주 계산하기

적 100마리가 거리를 매 프레임 확인할 필요는 없다. 0.2초마다 확인해도 차이를 느끼기 어렵다.

```csharp file
using UnityEngine;

public class Detector : MonoBehaviour
{
    [SerializeField] private Transform player;
    [SerializeField] private float range = 5f;

    private float timer;
    private bool isNear;

    private void Update()
    {
        timer += Time.deltaTime;

        if (timer < 0.2f)
        {
            return;
        }
        timer = 0f;

        Vector3 difference = player.position - transform.position;
        isNear = difference.sqrMagnitude < range * range;
        Debug.Log(isNear);
    }
}
```

`sqrMagnitude`는 거리의 제곱이다. 정확한 거리가 필요 없고 비교만 할 때 쓰면 계산이 조금 줄어든다. 이때 `range`도 제곱해서 비교한다. 게임오브젝트가 많지 않으면 `Vector3.Distance`가 읽기 쉬워서 더 낫다.

## 하지 않아도 되는 것

- `foreach`를 모두 `for`로 바꾸기
- 한 번만 실행되는 `Start`를 빠르게 만들기
- 게임오브젝트가 몇십 개뿐인데 오브젝트 풀 만들기

읽기 어려워지는 만큼의 이득이 있는지 Profiler로 확인한 뒤에 결정한다.
