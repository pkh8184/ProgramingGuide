# 계산과 시간 사전
> 시간, 무작위, 방향, 범위를 계산할 때 쓰는 함수와 값.

## Time: 시간

### Time.deltaTime {\bTime\.deltaTime\b}
이전 프레임부터 지금까지 걸린 시간(초). `Update`에서 쓴다.

곱하면 컴퓨터 성능과 관계없이 1초에 같은 거리를 움직인다. 계속 더하면 지난 시간을 잴 수 있다.

```csharp file
using UnityEngine;

public class DeltaWord : MonoBehaviour
{
    private void Update()
    {
        // 1초에 2만큼 오른쪽으로 이동
        transform.position += Vector3.right * 2f * Time.deltaTime;
    }
}
```

### Time.unscaledDeltaTime {\bTime\.unscaledDeltaTime\b}
이전 프레임부터 걸린 실제 시간. `timeScale`이 0이어도 흐른다. 일시 정지 창에 쓴다.

### Time.fixedDeltaTime {\bTime\.fixedDeltaTime\b}
`FixedUpdate`가 실행되는 간격(초). 기본은 0.02다.

```csharp
float distance = 5f * Time.fixedDeltaTime;   // 속도 5일 때 한 번에 이동할 거리
```

### Time.time {\bTime\.time\b}
게임이 시작된 뒤 지난 시간(초).

### Time.timeScale {\bTime\.timeScale\b}
게임 시간의 빠르기. `1f`는 정상, `0f`는 정지, `0.5f`는 절반 속도다.

- **쓰는 곳**: 일시 정지, 게임 오버

```csharp
Time.timeScale = 0f;   // 멈춤
Time.timeScale = 1f;   // 다시 진행
```

## 코루틴: 기다렸다 실행

### StartCoroutine {\bStartCoroutine\(}
코루틴을 실행한다. 코루틴은 중간에 기다릴 수 있는 함수다.

- **넣는 값**: 코루틴 함수 호출
- `OpenLater();`처럼 그냥 호출하면 실행되지 않는다.

```csharp file
using System.Collections;
using UnityEngine;

public class StartCoroutineWord : MonoBehaviour
{
    private void Start()
    {
        StartCoroutine(OpenLater());
    }

    private IEnumerator OpenLater()
    {
        yield return new WaitForSeconds(3f);
        Debug.Log("3초 뒤에 열림");
    }
}
```

### StopCoroutine {\bStopCoroutine\(}
실행 중인 코루틴 하나를 멈춘다. `StartCoroutine`의 결과를 저장해 두고 넣는다.

```csharp file
using System.Collections;
using UnityEngine;

public class StopWord : MonoBehaviour
{
    private Coroutine blinking;

    public void Begin()
    {
        blinking = StartCoroutine(Blink());
    }

    public void End()
    {
        if (blinking != null)
        {
            StopCoroutine(blinking);
        }
    }

    private IEnumerator Blink()
    {
        while (true)
        {
            Debug.Log("깜빡");
            yield return new WaitForSeconds(0.5f);
        }
    }
}
```

### StopAllCoroutines {\bStopAllCoroutines\b}
이 스크립트에서 실행 중인 코루틴을 모두 멈춘다.

### Coroutine {\bCoroutine\b}
실행 중인 코루틴을 가리키는 자료형. 나중에 멈추려고 저장한다.

```csharp given Coroutine:running
StopCoroutine(running);
```

### WaitForSeconds {\bWaitForSeconds\b}
코루틴에서 정한 시간(초)만큼 기다린다.

- `Time.timeScale`이 0이면 시간이 흐르지 않아 계속 기다린다.

```csharp file
using System.Collections;
using UnityEngine;

public class WaitWord : MonoBehaviour
{
    private void Start()
    {
        StartCoroutine(Repeat());
    }

    private IEnumerator Repeat()
    {
        for (int i = 0; i < 3; i++)
        {
            Debug.Log("공격");
            yield return new WaitForSeconds(0.5f);
        }
    }
}
```

### WaitForSecondsRealtime {\bWaitForSecondsRealtime\(}
게임이 멈춰 있어도(`timeScale`이 0) 실제 시간만큼 기다린다.

```csharp file
using System.Collections;
using UnityEngine;

public class RealtimeWord : MonoBehaviour
{
    private IEnumerator Start()
    {
        Time.timeScale = 0f;
        yield return new WaitForSecondsRealtime(3f);
        Time.timeScale = 1f;
    }
}
```

### WaitUntil {\bWaitUntil\(}
코루틴에서 조건이 참이 될 때까지 기다린다.

```csharp file
using System.Collections;
using UnityEngine;

public class UntilWord : MonoBehaviour
{
    private bool isReady;

    private IEnumerator Start()
    {
        yield return new WaitUntil(() => isReady);
        Debug.Log("준비 끝");
    }
}
```

### WaitForEndOfFrame {\bWaitForEndOfFrame\(}
이번 프레임의 화면을 다 그릴 때까지 기다린다.

- **비교**: 다음 프레임까지만 기다리려면 `yield return null;`을 쓴다.

```csharp file
using System.Collections;
using UnityEngine;

public class EndFrameWord : MonoBehaviour
{
    private IEnumerator Start()
    {
        yield return new WaitForEndOfFrame();
        Debug.Log("화면을 다 그림");
    }
}
```

## Invoke: 반복 예약

### InvokeRepeating {\bInvokeRepeating\(}
함수를 정한 간격으로 계속 실행한다.

- **넣는 값**: 함수 이름, 처음 기다릴 시간, 간격
- **비교**: 간단하지만 이름을 글자로 적어 실수하기 쉽다. 조건이 필요하면 코루틴이 낫다.

```csharp file
using UnityEngine;

public class RepeatWord : MonoBehaviour
{
    private void Start()
    {
        InvokeRepeating(nameof(Spawn), 1f, 3f);   // 1초 뒤부터 3초마다
    }

    private void Spawn()
    {
        Debug.Log("생성");
    }
}
```

### CancelInvoke {\bCancelInvoke\(}
`InvokeRepeating`으로 예약한 실행을 취소한다.

```csharp
CancelInvoke();
```

## Random: 무작위

### Random.Range {\bRandom\.Range\b}
두 값 사이의 무작위 숫자를 돌려준다.

- **넣는 값**: 최솟값, 최댓값
- 소수를 넣으면 최댓값도 나올 수 있다. 정수를 넣으면 최댓값은 나오지 않는다.

```csharp
float x = Random.Range(-8f, 8f);   // -8부터 8까지의 소수
int dice = Random.Range(1, 7);     // 1부터 6까지의 정수
```

### Random.value {\bRandom\.value\b}
0과 1 사이의 무작위 소수.

```csharp
if (Random.value < 0.2f)   // 20% 확률
{
    Debug.Log("치명타");
}
```

### Random.insideUnitCircle {\bRandom\.insideUnitCircle\b}
반지름 1인 원 안의 무작위 위치.

### System.Random {\bSystem\.Random\b}
시드를 정할 수 있는 C#의 무작위. 같은 시드로 만들면 항상 같은 순서로 값이 나온다. 한 번 만들고 계속 쓴다.

### Next, NextDouble {\.Next(Double)?\(}
`System.Random`에서 다음 숫자를 뽑는다. `Next(1, 7)`은 1~6이고 끝값은 나오지 않는다. `NextDouble()`은 0 이상 1 미만이다.

## Mathf: 범위와 비교

### Mathf.Clamp {\bMathf\.Clamp\b|(?<!\.)\bClamp\(}
값이 정한 범위를 벗어나지 않게 한다.

- **넣는 값**: 확인할 값, 최솟값, 최댓값
- **돌려주는 값**: 범위 안의 값. 최솟값보다 작으면 최솟값, 최댓값보다 크면 최댓값이다.

```csharp
int hp = Mathf.Clamp(120, 0, 100);
Debug.Log(hp);   // 100
```

### Mathf.Clamp01 {\bMathf\.Clamp01\b}
값을 0부터 1 사이로 맞춘다.

### Mathf.Min, Mathf.Max {\bMathf\.(Min|Max)\b}
두 값 중 작은 값, 큰 값을 고른다.

### Mathf.Abs {\bMathf\.Abs\b}
음수를 양수로 바꾼다. 방향과 관계없이 크기만 볼 때 쓴다.

### Mathf.Approximately {\bMathf\.Approximately\b}
소수 두 개가 거의 같은지 확인한다. 소수는 `==`로 비교하면 틀릴 수 있다.

### Mathf.Infinity {\bMathf\.Infinity\b}
어떤 수보다도 큰 값. 가장 작은 것을 찾을 때 처음 값으로 쓴다.

## Mathf: 반올림

### Mathf.RoundToInt {\bMathf\.RoundToInt\b}
가장 가까운 정수로 바꾼다. 딱 절반이면 짝수 쪽으로 간다.

| 함수 | 2.3 | 2.7 | 쓰는 곳 |
|---|---|---|---|
| `RoundToInt` | 2 | 3 | 점수, 칸 위치 |
| `FloorToInt` | 2 | 2 | 지난 초 |
| `CeilToInt` | 3 | 3 | 남은 시간, 쪽수 |

```csharp
int score = Mathf.RoundToInt(2.7f);   // 3
```

### Mathf.FloorToInt {\bMathf\.FloorToInt\b}
소수점 아래를 내려 정수로 만든다.

```csharp given float:time
int minute = Mathf.FloorToInt(time / 60f);
```

### Mathf.CeilToInt {\bMathf\.CeilToInt\b}
소수점 아래를 올려 정수로 만든다.

```csharp given float:timeLeft
int showing = Mathf.CeilToInt(timeLeft);   // 0.1초 남아도 1로 표시
```

### Mathf.Round, Floor, Ceil {\bMathf\.(Round|Floor|Ceil)\b}
반올림, 내림, 올림을 하되 결과는 `float`다.

```csharp
float half = Mathf.Round(3.7f);   // 4
```

## Mathf: 부드럽게 바꾸기

### Mathf.MoveTowards {\bMathf\.MoveTowards\b}
현재 값에서 목표 값으로 정한 만큼 다가간다. 일정한 빠르기로 바뀐다.

### Mathf.Lerp {\bMathf\.Lerp\b}
두 값 사이의 값을 비율로 구한다. 0은 앞의 값, 1은 뒤의 값이다.

### Mathf.SmoothStep {\bMathf\.SmoothStep\b}
천천히 출발해 천천히 멈추는 중간값을 구한다.

- **비교**: `Lerp`는 일정한 빠르기다.

```csharp given float:progress
float x = Mathf.SmoothStep(0f, 5f, progress);
```

### Mathf.PingPong {\bMathf\.PingPong\b}
0과 최댓값 사이를 왔다 갔다 하는 값을 만든다.

- **쓰는 곳**: 왕복하는 발판

```csharp
float x = Mathf.PingPong(Time.time * 2f, 4f);   // 0 → 4 → 0
```

### Mathf.Repeat {\bMathf\.Repeat\b}
최댓값에 닿으면 0부터 다시 시작한다.

- **쓰는 곳**: 끝없이 이어지는 배경

```csharp
float offset = Mathf.Repeat(Time.time, 10f);   // 0 → 10, 다시 0
```

### Mathf.InverseLerp {\bMathf\.InverseLerp\b}
값이 두 수 사이의 어디쯤인지 0~1로 구한다. 범위를 벗어나면 0이나 1이 된다. `Lerp`의 반대다.

```csharp
float ratio = Mathf.InverseLerp(20f, 60f, 30f);   // 0.25
```

## Mathf: 거듭제곱과 각도

### Mathf.Pow {\bMathf\.Pow\b}
거듭제곱을 구한다. `Pow(1.15f, 3f)`는 1.15를 세 번 곱한 값이다.

- **쓰는 곳**: 레벨마다 비싸지는 가격

```csharp given int:level
int price = Mathf.RoundToInt(10f * Mathf.Pow(1.15f, level));
```

### Mathf.Sqrt {\bMathf\.Sqrt\b}
제곱근을 구한다. 9를 넣으면 3이다.

```csharp
float side = Mathf.Sqrt(9f);   // 3
```

### Mathf.Sin, Mathf.Cos {\bMathf\.(Sin|Cos)\b}
각도에 따라 -1과 1 사이를 부드럽게 오가는 값. 흔들림이나 원 모양에 쓴다.

### Mathf.Atan2 {\bMathf\.Atan2\b}
방향을 각도로 바꾼다. **y를 먼저** 넣는다. 결과에 `Rad2Deg`를 곱하면 도(°)가 된다.

```csharp given Vector3:target
Vector3 way = target - transform.position;
float angle = Mathf.Atan2(way.y, way.x) * Mathf.Rad2Deg;
transform.rotation = Quaternion.Euler(0f, 0f, angle);
```

### Mathf.PI {\bMathf\.PI\b}
원주율. 한 바퀴는 `Mathf.PI * 2f`다.

### Mathf.Rad2Deg, Deg2Rad {\bMathf\.(Rad2Deg|Deg2Rad)\b}
각도의 단위를 바꾸는 값. `Rad2Deg`는 도(°)로, `Deg2Rad`는 라디안으로 바꿀 때 곱한다.

```csharp
float x = Mathf.Cos(60f * Mathf.Deg2Rad);   // 0.5
```

### Mathf.Tan {\bMathf\.Tan\b}
탄젠트를 구한다. 직각삼각형에서 `세로 ÷ 가로`이며, 넣는 각도는 라디안이다.

```csharp
float height = 10f * Mathf.Tan(45f * Mathf.Deg2Rad);   // 가로 10, 45도 → 높이 10
```

### Mathf.DeltaAngle {\bMathf\.DeltaAngle\b}
두 각도(도)의 가장 짧은 차이를 -180보다 크고 180 이하인 값으로 구한다. 양수면 시계 반대 방향이다.

```csharp
Debug.Log(Mathf.DeltaAngle(350f, 10f));   // 20
```

### Mathf.MoveTowardsAngle {\bMathf\.MoveTowardsAngle\b}
현재 각도에서 목표 각도로, 가까운 쪽으로 정한 만큼만 돈다. 각도는 도 단위다.

- **비교**: `MoveTowards`는 350에서 10으로 갈 때 거꾸로 340도를 돈다.

```csharp given float:angle float:goal
float next = Mathf.MoveTowardsAngle(angle, goal, 120f * Time.deltaTime);   // 1초에 120도
```

### Mathf.Exp {\bMathf\.Exp\b}
자연상수 `e`(약 2.718)의 거듭제곱을 구한다. 프레임과 상관없는 감속에 쓴다.

```csharp
float rate = 1f - Mathf.Exp(-5f * Time.deltaTime);   // 이번 프레임에 다가갈 비율
```

### Mathf.Log, Log10 {\bMathf\.Log(10)?\b}
몇 번 곱해야 그 수가 되는지 구한다. `Log(8f, 2f)`는 3이다. 거듭제곱의 반대다.

- **넣는 값**: 구할 수, 밑. 밑을 빼면 약 2.718을 밑으로 쓴다. `Log10(1000f)`는 밑이 10이라 3이다.
- 0이나 음수를 넣으면 쓸 수 있는 수가 나오지 않는다.

```csharp given int:amount
int digits = Mathf.FloorToInt(Mathf.Log10(amount)) + 1;   // 1 이상인 수의 자릿수
```

## Math: 아주 큰 수

### Math.Floor, Pow, Min, Max {\bMath\.(Floor|Pow|Min|Max)\b}
`Mathf`와 같은 계산을 `double`로 한다. `using System;`이 필요하다.

- **비교**: 보통은 `Mathf`를 쓰고, 아주 큰 수를 다룰 때만 `Math`를 쓴다.

### int.MaxValue, MinValue {\b(int|long)\.(MaxValue|MinValue)\b}
그 자료형에 담을 수 있는 가장 큰 수와 가장 작은 수.

```csharp
Debug.Log(int.MaxValue);
Debug.Log(int.MinValue);
```

### Math.Abs {\bMath\.Abs\b}
음수의 빼기 기호를 없앤다. `long`과 `double`도 넣을 수 있다.

```csharp
long gap = System.Math.Abs(-5000000000L);   // 5000000000
```

## Vector: 방향과 거리

### x, y {\.[xy]\b}
`Vector2`나 `Vector3`에 든 가로와 세로 값.

```csharp
Vector2 direction = new Vector2(1f, 0f);
Debug.Log(direction.x);   // 1
```

### z {\.z\b}
`Vector3`의 깊이 값.

### Vector2.zero {\bVector[23]\.zero\b}
`(0, 0)`. 방향이 없음, 즉 멈춘 상태를 나타낼 때 쓴다.

```csharp
Vector2 direction = Vector2.zero;   // 처음에는 멈춤
```

### Vector3.one {\bVector3\.one\b}
`(1, 1, 1)`. 크기를 원래대로 되돌릴 때 쓴다.

### Vector3.right {\bVector3\.(right|left|up|down)\b}
오른쪽으로 1만큼을 뜻하는 `(1, 0, 0)`. `Vector3.left`, `Vector3.up`, `Vector3.down`도 있다.

```csharp
transform.position += Vector3.right;   // 오른쪽으로 1만큼 이동
```

### Vector2.up, Vector3.forward {\bVector2\.(up|down|left|right|one)\b|\bVector3\.forward\b}
자주 쓰는 방향. `Vector2.up`은 (0, 1), `Vector3.forward`는 (0, 0, 1)이다.

```csharp
Vector2 jump = Vector2.up * 5f;
```

### normalized {\.normalized\b}
방향은 그대로 두고 길이를 1로 맞춘 값. 대각선으로 움직일 때 빨라지지 않게 한다.

```csharp
Vector2 direction = new Vector2(1f, 1f);   // 길이 약 1.41
Vector2 same = direction.normalized;       // 길이 1, 방향은 같음
```

### magnitude {\.magnitude\b}
방향 값의 길이. 속도에 쓰면 빠르기가 된다.

```csharp given Rigidbody2D:body
float speed = body.linearVelocity.magnitude;
```

### sqrMagnitude {\.sqrMagnitude\b}
길이의 제곱. 거리를 비교만 할 때 쓴다.

### Vector3.Lerp {\bVector[23]\.Lerp\b}
두 위치 사이의 위치를 비율로 구한다. 0은 앞의 위치, 1은 뒤의 위치다.

### Vector3.Distance {\bVector[23]\.Distance\b}
두 위치 사이의 거리.

### Vector2.ClampMagnitude {\bVector2\.ClampMagnitude\b}
방향은 그대로 두고 길이가 정한 값을 넘지 않게 한다.

### Vector2.Angle, SignedAngle {\bVector[23]\.(Angle|SignedAngle)\b}
두 방향 사이의 각도. `SignedAngle`은 왼쪽이면 양수, 오른쪽이면 음수다.

- **쓰는 곳**: 적의 시야 안에 있는지 확인

```csharp given Vector2:toPlayer
bool canSee = Vector2.Angle(Vector2.right, toPlayer) < 45f;
```

### Vector2.Dot {\bVector[23]\.Dot\b}
두 방향이 얼마나 같은지 구한다. 길이가 1일 때 같으면 1, 직각이면 0, 반대면 -1이다.

```csharp given Vector2:toPlayer
bool isInFront = Vector2.Dot(Vector2.right, toPlayer) > 0f;
```

### Vector3.Cross {\bVector3\.Cross\b}
두 방향에 모두 직각인 방향을 구한다. 주로 3D에서 쓴다.

```csharp
Vector3 side = Vector3.Cross(Vector3.up, Vector3.forward);   // 오른쪽
```

### Vector2.Reflect {\bVector[23]\.Reflect\b}
벽에 부딪힌 뒤 튕겨 나갈 방향을 구한다.

- **넣는 값**: 들어온 방향, 벽이 바라보는 방향

```csharp given Vector2:move
Vector2 bounced = Vector2.Reflect(move, Vector2.up);
```

### Vector2.MoveTowards {\bVector2\.MoveTowards\b}
목표 쪽으로 정한 거리만큼 다가간 2D 위치를 돌려준다. 목표를 지나치지 않는다.

## Quaternion: 회전

### rotation {\.rotation\b}
게임오브젝트의 회전 상태. `transform.rotation`으로 읽거나 바꾼다.

```csharp
Debug.Log(transform.rotation);
```

### Quaternion.identity {\bQuaternion\.identity\b}
회전하지 않은 상태. `Instantiate`에서 회전이 필요 없을 때 넣는다. `Quaternion`은 회전을 나타내는 자료형이다.

```csharp
transform.rotation = Quaternion.identity;   // 회전을 없앰
```

### Quaternion.Euler {\bQuaternion\.Euler\b}
x, y, z 각도로 회전값을 만든다. 2D는 z만 쓴다.

```csharp
transform.rotation = Quaternion.Euler(0f, 0f, 90f);
```

### Quaternion.AngleAxis {\bQuaternion\.AngleAxis\b}
한 축을 기준으로 정한 각도만큼 돌린 회전값을 만든다.

```csharp
transform.rotation = Quaternion.AngleAxis(45f, Vector3.forward);
```

### Quaternion.LookRotation {\bQuaternion\.LookRotation\b}
앞쪽(z)이 그 방향을 보는 회전값을 만든다. **3D용**이다.

```csharp given Vector3:way
transform.rotation = Quaternion.LookRotation(way);
```

### Quaternion.Slerp, RotateTowards {\bQuaternion\.(Slerp|RotateTowards)\b}
두 회전 사이를 부드럽게 돌린다. `RotateTowards`는 한 번에 돌 각도를 정한다.

```csharp given Quaternion:goal
transform.rotation = Quaternion.RotateTowards(transform.rotation, goal, 180f * Time.deltaTime);
```
