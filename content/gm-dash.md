# 대시
> 짧은 시간 동안 빠르게 움직이고 잠시 쉰다.

## 동작

왼쪽 Shift를 누르면 보고 있는 방향으로 0.15초 동안 빠르게 움직인다. 끝나고 0.6초가 지나야 다시 쓸 수 있다.

## 작성 방법

`Rigidbody 2D`가 있는 플레이어에 붙인다.

```csharp file
using System.Collections;
using UnityEngine;
using UnityEngine.InputSystem;

public class PlayerDash : MonoBehaviour
{
    [SerializeField] private float moveSpeed = 6f;
    [SerializeField] private float dashSpeed = 20f;
    [SerializeField] private float dashTime = 0.15f;
    [SerializeField] private float cooldown = 0.6f;

    private Rigidbody2D body;
    private float facing = 1f;
    private float readyTime;
    private bool isDashing;

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
    }

    private void Update()
    {
        if (isDashing)
        {
            return;                 // 대시 중에는 일반 이동을 막는다
        }

        float move = ReadMove();
        if (move != 0f)
        {
            facing = move;
        }
        body.linearVelocity = new Vector2(move * moveSpeed, body.linearVelocity.y);

        if (Keyboard.current.leftShiftKey.wasPressedThisFrame && Time.time >= readyTime)
        {
            StartCoroutine(Dash());
        }
    }

    private IEnumerator Dash()
    {
        isDashing = true;
        float gravity = body.gravityScale;
        body.gravityScale = 0f;     // 공중에서도 똑바로 나간다
        body.linearVelocity = new Vector2(facing * dashSpeed, 0f);

        yield return new WaitForSeconds(dashTime);

        body.gravityScale = gravity;
        isDashing = false;
        readyTime = Time.time + cooldown;
    }

    private float ReadMove()
    {
        float move = 0f;
        if (Keyboard.current.dKey.isPressed) move += 1f;
        if (Keyboard.current.aKey.isPressed) move -= 1f;
        return move;
    }
}
```

## 숫자 정하기

대시 거리는 `dashSpeed × dashTime`이다. 20 × 0.15 = 3칸을 움직인다.

| 느낌 | 속도 | 시간 |
|---|---|---|
| 짧고 날카롭게 | 25 | 0.1 |
| 보통 | 20 | 0.15 |
| 길게 미끄러지듯 | 12 | 0.3 |

## 확인

- [ ] 대시 중에 반대쪽 키를 눌러도 방향이 바뀌지 않는다.
- [ ] 공중에서 대시한 뒤 다시 떨어진다.
- [ ] 연타해도 0.6초에 한 번만 나간다.

## 주의할 점

- 이동 스크립트가 따로 있으면 대시 중에 그쪽이 속도를 덮어쓴다. 이동을 멈추게 해야 한다.
- 빠르면 얇은 벽을 뚫는다. `Rigidbody 2D`의 `Collision Detection`을 `Continuous`로 바꾼다.
