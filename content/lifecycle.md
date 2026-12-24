# Start와 Update
> Unity가 정해진 때에 자동으로 실행하는 함수.

## 뜻

Unity는 특정한 이름의 함수를 정해진 때에 자동으로 호출한다. 직접 호출하지 않아도 된다.

| 함수 | 실행되는 때 | 쓰는 곳 |
|---|---|---|
| `Start` | 첫 Update 직전에 한 번 | 처음 값 준비 |
| `Update` | 화면을 새로 그릴 때마다 | 키 입력, 시간 확인 |
| `FixedUpdate` | 일정한 시간 간격마다 | 물리를 이용한 이동 |

화면 한 장을 **프레임**이라고 한다. 1초에 60장을 그리면 `Update`가 1초에 60번 실행된다.

## 작성 방법

```csharp file
using UnityEngine;

public class TimeExample : MonoBehaviour
{
    private float time;

    private void Start()
    {
        time = 0f;
        Debug.Log("시작");
    }

    private void Update()
    {
        time += Time.deltaTime;
    }
}
```

### Time.deltaTime

`Time.deltaTime`은 **이전 프레임부터 지금까지 걸린 시간(초)**이다.

빠른 컴퓨터는 1초에 `Update`를 120번, 느린 컴퓨터는 30번 실행할 수 있다. 매번 같은 거리만큼 움직이면 컴퓨터마다 속도가 달라진다. `Time.deltaTime`을 곱하면 어디서나 1초에 같은 거리만큼 움직인다.

```csharp file
using UnityEngine;

public class MoveRight : MonoBehaviour
{
    private float speed = 2f;

    private void Update()
    {
        // 1초에 2만큼 오른쪽으로 이동
        transform.position += Vector3.right * speed * Time.deltaTime;
    }
}
```

## 주의할 점

- 이름을 정확히 쓴다. `update`나 `Updata`로 쓰면 오류 없이 **실행만 되지 않는다.** 찾기 어려운 실수다.
- `Update` 안에 `Debug.Log`를 넣으면 1초에 수십 번 출력된다. 확인이 끝나면 지운다.
- `Update` 안의 코드는 계속 반복된다. 한 번만 할 일은 `Start`에 둔다.

## 직접 해보기

원(Circle)에 `MoveRight`를 붙여 실행한다. `Vector3.right`를 `Vector3.up`으로 바꾸면 위로 움직인다.
