# 2단계: 플레이어 이동
> WASD와 방향키로 움직이고 화면 밖으로 나가지 않게 한다.

## 게임오브젝트 만들기

1. Hierarchy를 오른쪽 클릭하고 **2D Object > Sprites > Circle**을 누른다.
2. 이름을 `Player`로 바꾼다.
3. Inspector 위쪽의 **Tag**를 `Player`로 바꾼다. 이름과 태그는 별개이므로 둘 다 바꾼다.
4. Transform의 Position을 모두 `0`으로 맞춘다.
5. Sprite Renderer의 **Color**를 파란색으로 바꾼다.

## 컴포넌트 붙이기

**Add Component**로 추가한다.

| 컴포넌트 | 설정 |
|---|---|
| Rigidbody 2D | Gravity Scale `0`, Constraints > Freeze Rotation **Z** 켜기 |
| Circle Collider 2D | 그대로 둔다. Is Trigger는 끈 상태 |

## 코드

`PlayerMove` 스크립트를 만들어 Player에 붙인다.

```csharp file game PlayerMove
using UnityEngine;
using UnityEngine.InputSystem;

public class PlayerMove : MonoBehaviour
{
    [SerializeField] private float speed = 6f;

    private Rigidbody2D body;
    private Vector2 direction;

    private void Start()
    {
        body = GetComponent<Rigidbody2D>();
    }

    private void Update()
    {
        Keyboard keyboard = Keyboard.current;
        direction = Vector2.zero;

        if (keyboard.aKey.isPressed || keyboard.leftArrowKey.isPressed)
        {
            direction.x -= 1f;
        }
        if (keyboard.dKey.isPressed || keyboard.rightArrowKey.isPressed)
        {
            direction.x += 1f;
        }
        if (keyboard.sKey.isPressed || keyboard.downArrowKey.isPressed)
        {
            direction.y -= 1f;
        }
        if (keyboard.wKey.isPressed || keyboard.upArrowKey.isPressed)
        {
            direction.y += 1f;
        }
    }

    private void FixedUpdate()
    {
        Vector2 next = body.position + direction.normalized * speed * Time.fixedDeltaTime;

        next.x = Mathf.Clamp(next.x, -8f, 8f);
        next.y = Mathf.Clamp(next.y, -4.5f, 4.5f);

        body.MovePosition(next);
    }
}
```

## 코드 설명

| 부분 | 하는 일 |
|---|---|
| `Start` | Rigidbody 2D를 가져와 `body`에 넣는다 |
| `Update` | 누른 키에 따라 방향을 정한다. `\|\|`는 "또는"이다 |
| `FixedUpdate` | 다음 위치를 계산하고 이동한다 |
| `Mathf.Clamp(값, 최소, 최대)` | 값이 범위를 벗어나지 않게 한다 |

## 확인

- [ ] WASD와 방향키로 움직인다.
- [ ] 화면 밖으로 나가지 않는다.
- [ ] 키를 떼면 멈춘다.

아래로 떨어지면 Gravity Scale이 `0`인지 확인한다. 움직이지 않으면 Game 화면을 한 번 클릭한다.
