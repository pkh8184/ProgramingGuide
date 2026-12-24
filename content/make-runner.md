# 게임 예제: 점프 달리기
> 장애물을 뛰어넘으며 오래 버티는 게임. 점프와 최고 점수 저장을 익힌다.

## 규칙

- 캐릭터는 제자리에 있고 장애물이 왼쪽으로 다가온다.
- 화면을 누르거나 스페이스를 누르면 점프한다.
- 오래 버틸수록 점수가 오르고 점점 빨라진다.
- 장애물에 닿으면 끝난다. 최고 점수는 저장된다.

## 익히는 것

| 스크립트 | 역할 | 사용하는 개념 |
|---|---|---|
| `RunnerGame` | 속도, 점수, 최고 점수, 재시작 | [저장하기](save-data.html), [장면 전환](scene.html) |
| `RunnerPlayer` | 점프와 바닥 확인 | [점프](jump.html) |
| `Obstacle` | 왼쪽으로 이동 | [이동](movement.html) |
| `ObstacleSpawner` | 간격을 두고 만들기 | [조합 2](combo-timer.html) |
| `ScrollingGround` | 끝없이 이어지는 배경 | [계산과 시간 사전](dict-calc.html) |

## 1. 게임오브젝트 만들기

| 게임오브젝트 | 모양 | 위치 | 크기 | 붙일 것 |
|---|---|---|---|---|
| `Ground` | Square | 0, -3.5 | 30, 1 | Box Collider 2D, Layer `Ground` |
| `Player` | Square | -5, -2.5 | 1, 1 | Box Collider 2D, Rigidbody 2D(Gravity Scale 4, Sleeping Mode: Never Sleep, Freeze Position X, Freeze Rotation Z) |
| `Foot` | 빈 게임오브젝트. Player의 자식 | 0, -0.5 | 1, 1 | |
| `RunnerGame` | 빈 게임오브젝트 | 0, 0 | 1, 1 | |

**Never Sleep**은 가만히 있는 게임오브젝트도 충돌을 계속 확인하게 한다. 이것이 없으면 장애물을 놓칠 수 있다.

Layer `Ground`가 없으면 [점프와 바닥 확인](jump.html)의 방법으로 만든다.

## 2. 진행 관리

속도를 한 곳에서 정하고 다른 스크립트가 읽어 간다.

```csharp file runner
using TMPro;
using UnityEngine;
using UnityEngine.InputSystem;
using UnityEngine.SceneManagement;

public class RunnerGame : MonoBehaviour
{
    private const string BestKey = "RunnerBest";

    [SerializeField] private TMP_Text label;
    [SerializeField] private float startSpeed = 6f;
    [SerializeField] private float maxSpeed = 14f;

    private float time;
    private float overTime;
    private int best;

    public bool IsOver { get; private set; }
    public float Speed => IsOver ? 0f : Mathf.Min(startSpeed + time * 0.1f, maxSpeed);

    private int Score => Mathf.FloorToInt(time * 10f);

    private void Start()
    {
        best = PlayerPrefs.GetInt(BestKey, 0);
    }

    private void Update()
    {
        if (!IsOver)
        {
            time += Time.deltaTime;
            label.text = $"Score {Score}   Best {best}";
            return;
        }

        overTime += Time.deltaTime;
        bool isPressed = Pointer.current != null && Pointer.current.press.wasPressedThisFrame;

        if (isPressed && overTime > 0.5f)   // 점프하려던 손가락에 바로 시작되지 않게
        {
            SceneManager.LoadScene(SceneManager.GetActiveScene().name);
        }
    }

    public void GameOver()
    {
        if (IsOver)
        {
            return;
        }
        IsOver = true;

        if (Score > best)
        {
            best = Score;
            PlayerPrefs.SetInt(BestKey, best);
            PlayerPrefs.Save();
        }
        label.text = $"GAME OVER   Score {Score}   Best {best}";
    }
}
```

## 3. 플레이어

짧게 누르면 낮게, 길게 누르면 높게 뛴다. 올라가는 중에 손을 떼면 속도를 절반으로 줄이기 때문이다.

```csharp file runner
using UnityEngine;
using UnityEngine.InputSystem;

public class RunnerPlayer : MonoBehaviour
{
    [SerializeField] private RunnerGame game;
    [SerializeField] private Transform foot;
    [SerializeField] private LayerMask groundLayer;
    [SerializeField] private float jumpPower = 15f;

    private Rigidbody2D body;

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
    }

    private void Update()
    {
        if (game.IsOver)
        {
            return;
        }

        if (IsPressed() && IsGrounded())
        {
            body.linearVelocity = Vector2.up * jumpPower;
        }
        if (IsReleased() && body.linearVelocity.y > 0f)
        {
            body.linearVelocity = body.linearVelocity * 0.5f;
        }
    }

    private bool IsPressed()
    {
        bool touch = Pointer.current != null && Pointer.current.press.wasPressedThisFrame;
        bool key = Keyboard.current != null && Keyboard.current.spaceKey.wasPressedThisFrame;
        return touch || key;
    }

    private bool IsReleased()
    {
        bool touch = Pointer.current != null && Pointer.current.press.wasReleasedThisFrame;
        bool key = Keyboard.current != null && Keyboard.current.spaceKey.wasReleasedThisFrame;
        return touch || key;
    }

    private bool IsGrounded()
    {
        return Physics2D.OverlapCircle(foot.position, 0.1f, groundLayer);
    }

    private void OnTriggerEnter2D(Collider2D other)
    {
        if (other.TryGetComponent(out Obstacle _))
        {
            game.GameOver();
        }
    }
}
```

## 4. 장애물

Square를 크기 `0.8, 1.5`로 만들고 Box Collider 2D(**Is Trigger**)와 `Obstacle`을 붙여 프리팹으로 만든다.

```csharp file runner
using UnityEngine;

public class Obstacle : MonoBehaviour
{
    private RunnerGame game;

    public void Setup(RunnerGame owner)
    {
        game = owner;
    }

    private void Update()
    {
        transform.position += Vector3.left * game.Speed * Time.deltaTime;

        if (transform.position.x < -12f)
        {
            Destroy(gameObject);
        }
    }
}
```

## 5. 장애물 만들기

빈 게임오브젝트를 X `12`, Y `-2.25`에 두고 붙인다. 크기가 다른 프리팹을 여러 개 넣으면 무작위로 고른다.

```csharp file runner
using UnityEngine;

public class ObstacleSpawner : MonoBehaviour
{
    [SerializeField] private RunnerGame game;
    [SerializeField] private Obstacle[] prefabs;
    [SerializeField] private float minTime = 1.2f;
    [SerializeField] private float maxTime = 2.2f;

    private float timeLeft = 1f;

    private void Update()
    {
        timeLeft -= Time.deltaTime;

        if (game.IsOver || timeLeft > 0f)
        {
            return;
        }

        timeLeft = Random.Range(minTime, maxTime);
        Obstacle prefab = prefabs[Random.Range(0, prefabs.Length)];
        Obstacle obstacle = Instantiate(prefab, transform.position, Quaternion.identity);
        obstacle.Setup(game);
    }
}
```

한 번 뛰었다 내려오는 데 약 0.8초가 걸린다. 최소 간격을 그보다 길게 잡아야 빨라져도 뛰어넘을 수 있다.

## 6. 이어지는 배경

무늬가 있는 그림 두 장을 나란히 자식으로 두고, 부모에 붙인다. `width`에는 그림 한 장의 가로 길이를 넣는다.

```csharp file runner
using UnityEngine;

public class ScrollingGround : MonoBehaviour
{
    [SerializeField] private RunnerGame game;
    [SerializeField] private float width = 20f;

    private float moved;
    private Vector3 start;

    private void Start()
    {
        start = transform.position;
    }

    private void Update()
    {
        moved += game.Speed * Time.deltaTime;
        transform.position = start + Vector3.left * Mathf.Repeat(moved, width);
    }
}
```

한 장만큼 움직이면 처음 자리로 돌아온다. 두 장의 무늬가 같아서 이어지는 것처럼 보인다.

## 확인

- [ ] 바닥에 있을 때만 점프한다.
- [ ] 길게 누르면 더 높이 뛴다.
- [ ] 시간이 지나면 빨라진다.
- [ ] 장애물에 닿으면 모두 멈추고 `GAME OVER`가 나온다.
- [ ] 껐다 켜도 최고 점수가 남아 있다.

점프가 안 되면 `Ground Layer` 항목에 `Ground`를 골랐는지, `Foot`이 발 위치에 있는지 확인한다.

## 확장

| 과제 | 방법 |
|---|---|
| 두 번 점프 | 점프 횟수를 세는 변수를 넣고 바닥에 닿으면 0으로 한다 |
| 코인 | `Obstacle`을 참고해 닿으면 점수가 오르게 한다 |
| 광고 보고 이어 하기 | [출시 준비](app-release.html)의 `IRewardAd` |
| 장애물 재사용 | [오브젝트 풀](object-pool.html) |
