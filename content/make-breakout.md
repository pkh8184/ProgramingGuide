# 게임 예제: 벽돌 깨기
> 공을 튕겨 벽돌을 모두 없애는 게임. 물리와 반복 배치를 익힌다.

## 규칙

- 좌우로 판을 움직여 공을 받는다.
- 벽돌에 닿으면 벽돌이 사라지고 점수가 오른다.
- 공을 놓치면 목숨이 1 줄고, 3번 놓치면 진다.
- 벽돌을 모두 없애면 이긴다.

## 익히는 것

| 스크립트 | 역할 | 사용하는 개념 |
|---|---|---|
| `BreakoutGame` | 점수, 목숨, 승패 | [점수와 승패](game-manager.html) |
| `Paddle` | 판 이동 | [터치와 화면](app-touch.html) |
| `Ball` | 공 발사와 튕기기 | [충돌](collision.html) |
| `Brick` | 맞으면 사라지기 | [충돌](collision.html) |
| `BrickSpawner` | 벽돌 배치 | [반복문](loop.html), [프리팹](prefab.html) |

## 1. 게임오브젝트 만들기

새 2D 장면을 만들고 Main Camera의 Size를 `5`로 한다.

| 게임오브젝트 | 모양 | 위치 | 크기 | 붙일 것 |
|---|---|---|---|---|
| `Paddle` | Square | 0, -4 | 2, 0.3 | Box Collider 2D, Rigidbody 2D(Body Type: Kinematic) |
| `Ball` | Circle | 0, -3.5 | 0.4, 0.4 | Circle Collider 2D, Rigidbody 2D(Gravity Scale 0) |
| `WallLeft` | Square | -8.5, 0 | 0.5, 11 | Box Collider 2D |
| `WallRight` | Square | 8.5, 0 | 0.5, 11 | Box Collider 2D |
| `WallTop` | Square | 0, 5 | 18, 0.5 | Box Collider 2D |
| `Bottom` | 빈 게임오브젝트 | 0, -6 | 18, 1 | Box Collider 2D(**Is Trigger**), 태그 `Bottom` |

**공이 잘 튕기게 하기**

1. **Create > 2D > Physics Material 2D**를 만들어 Friction `0`, Bounciness `1`로 한다.
2. Ball의 Circle Collider 2D에 있는 Material에 넣는다.
3. Ball의 Rigidbody 2D에서 Collision Detection을 **Continuous**로 한다. 빠른 공이 벽을 뚫지 않는다.

## 2. 점수와 승패

Canvas에 TextMeshPro 글자를 만들어 연결한다. 게임오브젝트 이름은 `BreakoutGame`으로 한다.

```csharp file breakout
using TMPro;
using UnityEngine;

public class BreakoutGame : MonoBehaviour
{
    [SerializeField] private TMP_Text label;
    [SerializeField] private Ball ball;

    private int score;
    private int lives = 3;
    private int bricksLeft;

    public bool IsOver { get; private set; }

    public void SetBrickCount(int count)
    {
        bricksLeft = count;
        Show("");
    }

    public void BreakBrick()
    {
        score += 10;
        bricksLeft--;

        if (bricksLeft <= 0)
        {
            Finish("CLEAR!");
            return;
        }
        Show("");
    }

    public void LoseBall()
    {
        if (IsOver)
        {
            return;
        }

        lives--;
        if (lives <= 0)
        {
            Finish("GAME OVER");
            return;
        }
        Show("");
        ball.Ready();
    }

    private void Finish(string result)
    {
        IsOver = true;
        ball.StopBall();
        Show(result);
    }

    private void Show(string result)
    {
        label.text = $"Score {score}   Life {lives}   {result}";
    }
}
```

## 3. 판

마우스와 손가락을 모두 따라간다.

```csharp file breakout
using UnityEngine;
using UnityEngine.InputSystem;

public class Paddle : MonoBehaviour
{
    [SerializeField] private float limit = 7f;

    private Rigidbody2D body;
    private Camera view;
    private float targetX;

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
        view = Camera.main;
    }

    private void Update()
    {
        if (Pointer.current == null)
        {
            return;
        }
        Vector2 screen = Pointer.current.position.ReadValue();
        float x = view.ScreenToWorldPoint(screen).x;
        targetX = Mathf.Clamp(x, -limit, limit);
    }

    private void FixedUpdate()
    {
        body.MovePosition(new Vector2(targetX, body.position.y));
    }
}
```

## 4. 공

화면을 누르면 발사한다. 판의 **어느 쪽에 맞았는지**에 따라 튕기는 방향이 달라진다.

```csharp file breakout
using UnityEngine;
using UnityEngine.InputSystem;

public class Ball : MonoBehaviour
{
    [SerializeField] private BreakoutGame game;
    [SerializeField] private Transform paddle;
    [SerializeField] private float speed = 8f;

    private Rigidbody2D body;
    private bool isMoving;

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
    }

    private void Update()
    {
        if (isMoving || game.IsOver)
        {
            return;
        }

        transform.position = paddle.position + Vector3.up * 0.5f;   // 판 위에서 기다린다

        if (Pointer.current != null && Pointer.current.press.wasPressedThisFrame)
        {
            isMoving = true;
            body.linearVelocity = new Vector2(0.4f, 1f).normalized * speed;
        }
    }

    private void FixedUpdate()
    {
        if (!isMoving)
        {
            return;
        }

        Vector2 way = body.linearVelocity.normalized;
        if (Mathf.Abs(way.y) < 0.2f)
        {
            way.y = way.y < 0f ? -0.2f : 0.2f;   // 옆으로만 오가는 것을 막는다
        }
        body.linearVelocity = way.normalized * speed;
    }

    private void OnCollisionEnter2D(Collision2D collision)
    {
        if (isMoving && collision.gameObject.TryGetComponent(out Paddle _))
        {
            float side = transform.position.x - paddle.position.x;
            body.linearVelocity = new Vector2(side, 1f).normalized * speed;
        }
    }

    private void OnTriggerEnter2D(Collider2D other)
    {
        if (other.CompareTag("Bottom"))
        {
            game.LoseBall();
        }
    }

    public void Ready()
    {
        StopBall();
    }

    public void StopBall()
    {
        isMoving = false;
        body.linearVelocity = Vector2.zero;
    }
}
```

`out Paddle _`의 `_`는 "결과가 필요 없다"는 뜻이다. 붙어 있는지만 확인한다.

## 5. 벽돌

Square를 만들어 크기를 `1.4, 0.5`로 하고 Box Collider 2D와 `Brick`을 붙인 뒤 프리팹으로 만든다.

```csharp file breakout
using UnityEngine;

public class Brick : MonoBehaviour
{
    private BreakoutGame game;
    private bool isBroken;

    public void Setup(BreakoutGame owner, Color color)
    {
        game = owner;
        GetComponent<SpriteRenderer>().color = color;
    }

    private void OnCollisionEnter2D(Collision2D collision)
    {
        if (isBroken)
        {
            return;   // 같은 순간에 두 번 맞아도 한 번만 센다
        }
        isBroken = true;
        game.BreakBrick();
        Destroy(gameObject);
    }
}
```

## 6. 벽돌 배치

바깥쪽 `for`는 줄, 안쪽 `for`는 칸이다. 빈 게임오브젝트에 붙인다.

```csharp file breakout
using UnityEngine;

public class BrickSpawner : MonoBehaviour
{
    [SerializeField] private BreakoutGame game;
    [SerializeField] private Brick prefab;
    [SerializeField] private Color[] rowColors = { Color.red, Color.yellow, Color.white };
    [SerializeField] private int columns = 9;

    private void Start()
    {
        for (int row = 0; row < rowColors.Length; row++)
        {
            for (int column = 0; column < columns; column++)
            {
                float x = (column - (columns - 1) / 2f) * 1.6f;   // 가운데 맞추기
                float y = 3.5f - row * 0.7f;
                Brick brick = Instantiate(prefab, new Vector3(x, y, 0f), Quaternion.identity);
                brick.Setup(game, rowColors[row]);
            }
        }
        game.SetBrickCount(rowColors.Length * columns);
    }
}
```

## 7. 연결

| 게임오브젝트 | 항목 | 넣을 것 |
|---|---|---|
| BreakoutGame | Label, Ball | 글자, Ball |
| Ball | Game, Paddle | BreakoutGame, Paddle |
| BrickSpawner | Game, Prefab | BreakoutGame, Brick 프리팹 |

## 확인

- [ ] 누르면 공이 발사된다.
- [ ] 판의 오른쪽에 맞으면 오른쪽으로 튕긴다.
- [ ] 벽돌이 사라지고 점수가 10 오른다.
- [ ] 공을 놓치면 판 위로 돌아온다.
- [ ] 벽돌을 모두 없애면 `CLEAR!`가 나온다.

## 확장

| 과제 | 방법 |
|---|---|
| 두 번 맞아야 깨지는 벽돌 | `Brick`에 `hp` 변수를 넣는다 |
| 판이 길어지는 아이템 | 벽돌이 깨질 때 확률로 프리팹을 만든다. `Random.value` |
| 점점 빨라지는 공 | 벽돌을 깰 때마다 `speed`를 조금 높인다 |
| 다시 시작 버튼 | [장면 전환](scene.html) |
