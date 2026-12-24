# 이동
> 게임오브젝트의 위치를 계속 바꾸는 것.

## 뜻

이동은 매번 위치를 조금씩 바꾸는 것이다. 방법은 두 가지다.

| 방법 | 특징 | 쓰는 곳 |
|---|---|---|
| `transform.position` 변경 | 간단하지만 물리를 고려하지 않아 벽을 통과할 수 있다 | 단순한 적, 배경 |
| `Rigidbody2D` 사용 | 물리에 맞게 움직이며 벽에 막힌다 | 플레이어 |

## 작성 방법

이동 코드는 항상 **방향 × 속도 × 시간**으로 구성한다.

### Rigidbody2D로 플레이어 이동

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;

public class SimpleMove : MonoBehaviour
{
    [SerializeField] private float speed = 5f;

    private Rigidbody2D body;
    private Vector2 direction;

    private void Start()
    {
        body = GetComponent<Rigidbody2D>();
    }

    private void Update()
    {
        direction = Vector2.zero;

        if (Keyboard.current.aKey.isPressed)
        {
            direction.x -= 1f;
        }
        if (Keyboard.current.dKey.isPressed)
        {
            direction.x += 1f;
        }
        if (Keyboard.current.sKey.isPressed)
        {
            direction.y -= 1f;
        }
        if (Keyboard.current.wKey.isPressed)
        {
            direction.y += 1f;
        }
    }

    private void FixedUpdate()
    {
        Vector2 move = direction.normalized * speed * Time.fixedDeltaTime;
        body.MovePosition(body.position + move);
    }
}
```

- `Update`에서 입력을 읽어 방향을 정하고, `FixedUpdate`에서 움직인다.
- `normalized`는 방향은 그대로 두고 길이를 1로 맞춘다. 없으면 대각선으로 움직일 때 약 1.4배 빨라진다.
- `Time.fixedDeltaTime`은 `FixedUpdate`가 실행되는 간격(초)이다.

### 목표를 향해 이동

```csharp file
using UnityEngine;

public class MoveToTarget : MonoBehaviour
{
    [SerializeField] private Transform target;
    [SerializeField] private float speed = 2f;

    private void Update()
    {
        transform.position = Vector3.MoveTowards(
            transform.position, target.position, speed * Time.deltaTime);
    }
}
```

`Vector3.MoveTowards(현재 위치, 목표 위치, 이동할 거리)`는 목표 쪽으로 정한 거리만큼 다가간 위치를 돌려준다.

## 주의할 점

- 위에서 내려다보는 게임은 Rigidbody 2D의 **Gravity Scale**을 `0`으로 바꾼다. 바꾸지 않으면 아래로 떨어진다.
- **Constraints > Freeze Rotation Z**를 켠다. 켜지 않으면 부딪혔을 때 돌아간다.

## 직접 해보기

원(Circle)에 Rigidbody 2D와 `SimpleMove`를 붙이고 WASD로 움직인다. 다음으로 `normalized`를 지우고 대각선 속도를 비교한다.
