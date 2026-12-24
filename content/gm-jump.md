# 이단 점프와 조작 보정
> 공중에서 한 번 더 뛰고, 조금 늦거나 빠른 입력도 받아 준다.

기본 점프는 [점프와 바닥 확인](jump.html)에 있다. 여기서는 조작 느낌을 고친다.

## 동작

| 기능 | 뜻 |
|---|---|
| 이단 점프 | 공중에서 한 번 더 뛴다 |
| 늦은 입력 허용 | 발판에서 떨어진 뒤 0.1초까지는 바닥 점프로 친다 |
| 빠른 입력 기억 | 착지 0.1초 전에 눌러도 닿자마자 뛴다 |

늦은 입력 허용은 **코요테 타임**, 빠른 입력 기억은 **점프 버퍼**라고 부른다.

## 작성 방법

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;

public class BetterJump : MonoBehaviour
{
    [SerializeField] private Transform foot;
    [SerializeField] private LayerMask groundLayer;
    [SerializeField] private float jumpPower = 12f;
    [SerializeField] private int maxAirJumps = 1;
    [SerializeField] private float lateTime = 0.1f;
    [SerializeField] private float earlyTime = 0.1f;

    private Rigidbody2D body;
    private float groundedTime = -10f;     // 마지막으로 바닥에 있던 시각
    private float pressedTime = -10f;      // 마지막으로 누른 시각
    private int airJumps;

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
    }

    private void Update()
    {
        if (IsGrounded())
        {
            groundedTime = Time.time;
            airJumps = maxAirJumps;
        }
        if (Keyboard.current.spaceKey.wasPressedThisFrame)
        {
            pressedTime = Time.time;
        }
        if (Time.time - pressedTime <= earlyTime)
        {
            TryJump();
        }
    }

    private void TryJump()
    {
        bool fromGround = Time.time - groundedTime <= lateTime;
        if (!fromGround)
        {
            if (airJumps <= 0)
            {
                return;
            }
            airJumps--;
        }

        groundedTime = -10f;               // 한 번 누르면 한 번만 뛴다
        pressedTime = -10f;
        body.linearVelocity = new Vector2(body.linearVelocity.x, jumpPower);
    }

    private bool IsGrounded()
    {
        bool isTouching = Physics2D.OverlapCircle(foot.position, 0.1f, groundLayer) != null;
        return isTouching && body.linearVelocity.y <= 0.01f;
    }
}
```

올라가는 동안은 바닥으로 치지 않는다. 뛴 직후에는 발이 아직 바닥에 닿아 있기 때문이다.

## 확인

- [ ] 공중에서 한 번만 더 뛴다.
- [ ] 발판 끝을 살짝 지나서 눌러도 뛴다. 그 뒤에 이단 점프도 된다.
- [ ] `maxAirJumps`를 0으로 바꾸면 이단 점프가 없어진다.

## 주의할 점

- 보정 시간이 0.2초를 넘으면 공중에서 뛰는 것이 눈에 보인다.
- 위로 올라가는 발판에서는 속도 조건 때문에 바닥으로 치지 않을 수 있다. 발판의 속도를 빼서 비교한다.
