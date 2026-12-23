# 계산과 시간 사전
> 시간, 무작위, 방향, 범위를 계산할 때 쓰는 함수와 값.

## 시간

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

### Time.fixedDeltaTime {\bTime\.fixedDeltaTime\b}
`FixedUpdate`가 실행되는 간격(초). 기본은 0.02다.

```csharp
float distance = 5f * Time.fixedDeltaTime;   // 속도 5일 때 한 번에 이동할 거리
```

### Time.timeScale {\bTime\.timeScale\b}
게임 시간의 빠르기. `1f`는 정상, `0f`는 정지, `0.5f`는 절반 속도다.

- **쓰는 곳**: 일시 정지, 게임 오버

```csharp
Time.timeScale = 0f;   // 멈춤
Time.timeScale = 1f;   // 다시 진행
```

## 기다렸다 실행하기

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

### WaitForSeconds {\bWaitForSeconds\(}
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

## 무작위와 범위

### Random.Range {\bRandom\.Range\b}
두 값 사이의 무작위 숫자를 돌려준다.

- **넣는 값**: 최솟값, 최댓값
- 소수를 넣으면 최댓값도 나올 수 있다. 정수를 넣으면 최댓값은 나오지 않는다.

```csharp
float x = Random.Range(-8f, 8f);   // -8부터 8까지의 소수
int dice = Random.Range(1, 7);     // 1부터 6까지의 정수
```

### Mathf.Clamp {\bMathf\.Clamp\b|(?<!\.)\bClamp\(}
값이 정한 범위를 벗어나지 않게 한다.

- **넣는 값**: 확인할 값, 최솟값, 최댓값
- **돌려주는 값**: 범위 안의 값. 최솟값보다 작으면 최솟값, 최댓값보다 크면 최댓값이다.

```csharp
int hp = Mathf.Clamp(120, 0, 100);
Debug.Log(hp);   // 100
```

## 방향

### x, y {\.[xy]\b}
`Vector2`나 `Vector3`에 든 가로와 세로 값.

```csharp
Vector2 direction = new Vector2(1f, 0f);
Debug.Log(direction.x);   // 1
```

### Vector2.zero {\bVector2\.zero\b}
`(0, 0)`. 방향이 없음, 즉 멈춘 상태를 나타낼 때 쓴다.

```csharp
Vector2 direction = Vector2.zero;   // 처음에는 멈춤
```

### Vector3.right {\bVector3\.right\b}
오른쪽으로 1만큼을 뜻하는 `(1, 0, 0)`. `Vector3.left`, `Vector3.up`, `Vector3.down`도 있다.

```csharp
transform.position += Vector3.right;   // 오른쪽으로 1만큼 이동
```

### normalized {\.normalized\b}
방향은 그대로 두고 길이를 1로 맞춘 값. 대각선으로 움직일 때 빨라지지 않게 한다.

```csharp
Vector2 direction = new Vector2(1f, 1f);   // 길이 약 1.41
Vector2 same = direction.normalized;       // 길이 1, 방향은 같음
```

### rotation {\.rotation\b}
물체의 회전 상태. `transform.rotation`으로 읽거나 바꾼다.

```csharp
Debug.Log(transform.rotation);
```

### Quaternion.identity {\bQuaternion\.identity\b}
회전하지 않은 상태. `Instantiate`에서 회전이 필요 없을 때 넣는다. `Quaternion`은 회전을 나타내는 자료형이다.

```csharp
transform.rotation = Quaternion.identity;   // 회전을 없앰
```
