# 과제 47: 사다리
> 구역에 따라 조작 방법을 바꾼다.

## 만들 것

사다리 앞에서 `W`나 `S`를 누르면 매달린다. 매달린 동안에는 떨어지지 않고 위아래로 움직인다.

## 장면 준비

| 게임오브젝트 | 붙일 것 |
|---|---|
| 사다리 | 길쭉한 Square, `Box Collider 2D`(Is Trigger), 태그 `Ladder` |
| 플레이어 | `Rigidbody 2D`(Gravity Scale 3, Freeze Rotation Z), `Collider 2D`, `LadderMove.cs` |
| 바닥 | `Box Collider 2D` |

위층 바닥의 **옆**에 사다리를 세운다. 위층보다 플레이어 키만큼 높아야 옆으로 걸어 옮겨 갈 수 있다.

태그는 Inspector 위쪽 **Tag > Add Tag**에서 추가한다.

## 조건

- [ ] 사다리 앞을 그냥 지나갈 수 있다.
- [ ] 매달려 손을 떼면 그 자리에 멈춘다.
- [ ] 스페이스를 누르면 손을 놓고 떨어진다.
- [ ] 사다리를 벗어나면 중력이 원래 값으로 돌아온다.

<details class="answer"><summary>힌트 보기</summary>

- 변수 두 개를 구분한다. `isNear`는 사다리 앞에 있는지, `isClimbing`은 매달렸는지다.
- 원래 중력은 `Awake`에서 기억한다. 코드에 `3`을 적으면 Inspector에서 바꿨을 때 어긋난다.
- 중력을 바꾸는 곳은 함수 하나로 모은다.

관련 페이지: [충돌](collision.html), [이동](movement.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;

public class LadderMove : MonoBehaviour
{
    [SerializeField] private float walkSpeed = 4f;
    [SerializeField] private float climbSpeed = 3f;

    private Rigidbody2D body;
    private float normalGravity;
    private bool isNear;
    private bool isClimbing;
    private Vector2 input;

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
        normalGravity = body.gravityScale;
    }

    private void Update()
    {
        input = Vector2.zero;
        if (Keyboard.current.dKey.isPressed) input.x += 1f;
        if (Keyboard.current.aKey.isPressed) input.x -= 1f;
        if (Keyboard.current.wKey.isPressed) input.y += 1f;
        if (Keyboard.current.sKey.isPressed) input.y -= 1f;

        if (Keyboard.current.spaceKey.wasPressedThisFrame)
        {
            SetClimbing(false);
        }
        else if (isNear && (Keyboard.current.wKey.wasPressedThisFrame || Keyboard.current.sKey.wasPressedThisFrame))
        {
            SetClimbing(true);
        }
    }

    private void FixedUpdate()
    {
        float y = isClimbing ? input.y * climbSpeed : body.linearVelocity.y;
        body.linearVelocity = new Vector2(input.x * walkSpeed, y);
    }

    private void OnTriggerEnter2D(Collider2D other)
    {
        if (other.CompareTag("Ladder"))
        {
            isNear = true;
        }
    }

    private void OnTriggerExit2D(Collider2D other)
    {
        if (other.CompareTag("Ladder"))
        {
            isNear = false;
            SetClimbing(false);
        }
    }

    private void SetClimbing(bool climbing)
    {
        isClimbing = climbing;
        body.gravityScale = climbing ? 0f : normalGravity;
    }
}
```

`wasPressedThisFrame`을 쓰므로 `W`를 누른 채 스페이스로 놓아도 바로 다시 매달리지 않는다.

</details>

## 더 해보기

- 매달리면 플레이어의 x를 사다리 가운데로 맞춘다.
- 물속 구역을 만든다. 중력이 약해지고 어느 방향으로든 움직인다. 같은 구조로 된다.
- 상태가 세 개를 넘으면 [상태 기계](pt-05.html)로 바꾼다.
