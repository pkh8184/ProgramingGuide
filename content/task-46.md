# 과제 46: 움직이는 발판에 올라타기
> 발판의 속도를 플레이어에게 더한다.

## 만들 것

좌우로 움직이는 발판 위에 가만히 서 있으면 함께 움직인다. 걸으면 발판 위에서 걷는다.

## 장면 준비

| 게임오브젝트 | 붙일 것 |
|---|---|
| 발판 | `Rigidbody 2D`(Body Type: Kinematic), `Box Collider 2D`, `MovingFloor.cs` |
| 플레이어 | `Rigidbody 2D`(Dynamic, Gravity Scale 3, Freeze Rotation Z), `Collider 2D`, `RiderMove.cs` |
| 바닥 | `Box Collider 2D` |

발판과 플레이어의 `Interpolate`를 `Interpolate`로 바꾸면 화면이 덜 떨린다.

## 조건

- [ ] 발판에서 가만히 있으면 미끄러지지 않는다.
- [ ] 발판을 밀어도 발판이 밀리지 않는다.
- [ ] 발판의 **옆면**에 닿은 것은 탄 것이 아니다.
- [ ] 내려온 뒤에는 발판의 영향을 받지 않는다.

<details class="answer"><summary>힌트 보기</summary>

- 플레이어의 속도를 매번 직접 정하고 있다면 마찰로는 따라가지 않는다. 발판 속도를 더해야 한다.
- 발판이 자기 속도를 `Velocity`로 알려 준다. 속도는 `움직인 거리 ÷ 걸린 시간`이다.
- 플레이어가 발판보다 위에 있는지 비교하면 옆면을 걸러 낼 수 있다.

관련 페이지: [과제 16: 왕복하는 발판](task-16.html), [충돌](collision.html)

</details>

<details class="answer"><summary>정답 보기</summary>

`MovingFloor.cs`

```csharp file task46
using UnityEngine;

public class MovingFloor : MonoBehaviour
{
    [SerializeField] private Vector2 moveBy = new Vector2(5f, 0f);
    [SerializeField] private float speed = 2f;

    private Rigidbody2D body;
    private Vector2 startPoint;
    private bool isReturning;

    public Vector2 Velocity { get; private set; }

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
        startPoint = body.position;
    }

    private void FixedUpdate()
    {
        Vector2 goal = isReturning ? startPoint : startPoint + moveBy;
        Vector2 next = Vector2.MoveTowards(body.position, goal, speed * Time.fixedDeltaTime);

        Velocity = (next - body.position) / Time.fixedDeltaTime;
        body.MovePosition(next);

        if (next == goal)
        {
            isReturning = !isReturning;
        }
    }
}
```

`RiderMove.cs`

```csharp file task46
using UnityEngine;
using UnityEngine.InputSystem;

public class RiderMove : MonoBehaviour
{
    [SerializeField] private float speed = 4f;

    private Rigidbody2D body;
    private MovingFloor floor;
    private float inputX;

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
    }

    private void Update()
    {
        inputX = 0f;
        if (Keyboard.current.dKey.isPressed) inputX += 1f;
        if (Keyboard.current.aKey.isPressed) inputX -= 1f;
    }

    private void FixedUpdate()
    {
        float floorSpeed = floor != null ? floor.Velocity.x : 0f;
        body.linearVelocity = new Vector2(inputX * speed + floorSpeed, body.linearVelocity.y);
    }

    private void OnCollisionEnter2D(Collision2D collision)
    {
        bool isAbove = transform.position.y > collision.transform.position.y;
        if (isAbove && collision.gameObject.TryGetComponent(out MovingFloor found))
        {
            floor = found;
        }
    }

    private void OnCollisionExit2D(Collision2D collision)
    {
        if (floor != null && collision.gameObject == floor.gameObject)
        {
            floor = null;
        }
    }
}
```

플레이어를 발판의 **자식으로 만드는 방법**도 많이 보인다. `Rigidbody 2D`가 있으면 물리가 따로 움직여 어긋나기 쉽다.

</details>

## 더 해보기

- [점프](jump.html)를 추가한다. 뛰는 순간의 발판 속도를 공중에서도 유지해 본다.
- 위아래로 움직이는 발판을 시험한다. 빠르게 내려가면 플레이어가 떠 보이는 이유를 찾는다.
- 밟으면 1초 뒤 떨어지는 발판을 만든다.
