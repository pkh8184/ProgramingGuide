# 점프와 바닥 확인
> 옆에서 보는 게임의 이동, 점프, 바닥 감지를 만든다.

## 필요한 설정

1. 플레이어에 Rigidbody 2D(Gravity Scale `3`, Freeze Rotation Z)와 Collider 2D를 붙인다.
2. 바닥으로 쓸 Square에 Box Collider 2D를 붙인다.
3. Inspector 위쪽 **Layer > Add Layer...**에서 `Ground`를 만들고 바닥에 지정한다.
4. 플레이어 안에 빈 게임오브젝트 `Foot`을 만들어 발 위치에 둔다.

## 작성 방법

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;

public class PlatformerMove : MonoBehaviour
{
    [SerializeField] private float speed = 6f;
    [SerializeField] private float jumpPower = 12f;
    [SerializeField] private Transform foot;
    [SerializeField] private LayerMask groundLayer;

    private Rigidbody2D body;
    private float horizontal;

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
    }

    private void Update()
    {
        horizontal = 0f;

        if (Keyboard.current.aKey.isPressed)
        {
            horizontal -= 1f;
        }
        if (Keyboard.current.dKey.isPressed)
        {
            horizontal += 1f;
        }

        if (Keyboard.current.spaceKey.wasPressedThisFrame && IsGrounded())
        {
            body.linearVelocity = new Vector2(body.linearVelocity.x, jumpPower);
        }
    }

    private void FixedUpdate()
    {
        body.linearVelocity = new Vector2(horizontal * speed, body.linearVelocity.y);
    }

    private bool IsGrounded()
    {
        return Physics2D.OverlapCircle(foot.position, 0.15f, groundLayer);
    }
}
```

| 부분 | 하는 일 |
|---|---|
| `linearVelocity` | 1초 동안 움직일 방향과 거리. 가로와 세로를 따로 정한다 |
| `body.linearVelocity.y`를 그대로 넣음 | 떨어지는 속도를 유지한다. `0`을 넣으면 공중에 뜬다 |
| `OverlapCircle` | 발 위치의 작은 원 안에 바닥이 있는지 확인한다 |
| `LayerMask` | 확인할 Layer. Inspector에서 `Ground`를 고른다 |

## 조작감 개선

처음 만든 점프는 둥둥 뜨는 느낌이 난다. 값을 하나씩 바꿔 비교한다.

| 문제 | 조절할 것 |
|---|---|
| 달에서 뛰는 것 같다 | Gravity Scale과 `jumpPower`를 함께 높인다 |
| 벽에 붙는다 | Physics Material 2D를 만들어 Friction을 `0`으로 하고 플레이어 Collider에 넣는다 |
| 발판 끝에서 점프가 안 된다 | 바닥에서 떨어진 뒤 0.1초까지는 점프를 허용한다 |

## 주의할 점

- `groundLayer`를 고르지 않으면 항상 점프할 수 없다. 플레이어의 Layer를 함께 고르면 자기 몸을 바닥으로 인식해 공중에서도 점프한다.
