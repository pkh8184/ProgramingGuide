# 과제 55: 한 화면 액션 게임 (2부 종합)
> 앞에서 만든 조이스틱과 스킬 버튼으로 휴대폰 게임을 완성한다.

## 만들 것

- 화면 가장자리에서 적이 나와 플레이어를 쫓아온다.
- 왼쪽을 끌어 피하고, 오른쪽 버튼으로 주변의 적을 모두 없앤다.
- 적 20을 없애면 이기고, 세 번 닿으면 진다.

이 과제는 하루에 끝나지 않아도 된다. 이동 → 적 → 공격 → 승패 순서로, 하나씩 확인하며 만든다.

## 장면 준비

| 게임오브젝트 | 붙일 것 |
|---|---|
| 플레이어 | `Rigidbody 2D`(Gravity Scale 0, Freeze Rotation Z), `Circle Collider 2D`, [과제 42](task-42.html)의 `StickMove`, `ArenaPlayer.cs` |
| 적 프리팹 | `Rigidbody 2D`(Gravity Scale 0), `Circle Collider 2D`(Is Trigger), `ArenaEnemy.cs`, Layer `Enemy` |
| `Game` | 빈 게임오브젝트에 `ArenaGame.cs`, `ArenaSpawner.cs` |
| UI | 조이스틱, [과제 41](task-41.html)의 스킬 버튼(대기 1.5초), 체력과 점수 글자, 결과 Panel과 다시 시작 버튼 |

스킬 버튼의 `On Used`에 `ArenaPlayer.Slash`를 연결한다. 결과 Panel은 Canvas의 맨 아래 순서에 두어 다른 UI를 덮게 한다.

맵 끝에는 벽을 세워 플레이어가 나가지 못하게 한다.

## 조건

- [ ] 적은 플레이어 바로 옆에서 나오지 않는다.
- [ ] 맞은 뒤 1초 동안은 다시 맞지 않는다.
- [ ] 승패가 정해지면 적이 더 나오지 않고, 결과가 한 번만 나온다.
- [ ] 다시 시작하면 처음 상태가 된다.
- [ ] 스크립트마다 하는 일을 한 문장으로 말할 수 있다.

<details class="answer"><summary>힌트 보기</summary>

| 스크립트 | 하는 일 |
|---|---|
| `ArenaGame` | 점수, 승패, 화면 글자 |
| `ArenaSpawner` | 시간마다 가장자리에 적을 만든다 |
| `ArenaEnemy` | 쫓아가고, 닿으면 피해를 준다 |
| `ArenaPlayer` | 체력과 공격 |

- 적에게는 만들 때 [`Setup`으로 플레이어와 게임을 넘긴다](fn-26.html).
- 끝났는지는 `ArenaGame` 한 곳에만 둔다.

</details>

<details class="answer"><summary>정답 보기</summary>

`ArenaGame.cs`

```csharp file task55
using TMPro;
using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

public class ArenaGame : MonoBehaviour
{
    [SerializeField] private int goal = 20;
    [SerializeField] private TMP_Text scoreText;
    [SerializeField] private TMP_Text hpText;
    [SerializeField] private GameObject resultPanel;
    [SerializeField] private TMP_Text resultText;
    [SerializeField] private Button restartButton;

    private int kills;

    public bool IsOver { get; private set; }

    private void Awake()
    {
        Time.timeScale = 1f;
        resultPanel.SetActive(false);
        restartButton.onClick.AddListener(Restart);
        scoreText.text = $"0 / {goal}";
    }

    public void AddKill()
    {
        if (IsOver)
        {
            return;
        }

        kills++;
        scoreText.text = $"{kills} / {goal}";
        if (kills >= goal)
        {
            Finish("승리");
        }
    }

    public void ShowHp(int hp)
    {
        hpText.text = $"체력 {hp}";
        if (hp <= 0)
        {
            Finish("패배");
        }
    }

    private void Finish(string message)
    {
        if (IsOver)
        {
            return;
        }
        IsOver = true;
        Time.timeScale = 0f;
        resultText.text = message;
        resultPanel.SetActive(true);
    }

    private void Restart()
    {
        SceneManager.LoadScene(SceneManager.GetActiveScene().name);
    }
}
```

`ArenaPlayer.cs`

```csharp file task55
using UnityEngine;

public class ArenaPlayer : MonoBehaviour
{
    [SerializeField] private ArenaGame game;
    [SerializeField] private LayerMask enemyLayers;
    [SerializeField] private float slashRange = 2f;
    [SerializeField] private int hp = 3;
    [SerializeField] private float safeTime = 1f;

    private float nextHitTime;

    private void Start()
    {
        game.ShowHp(hp);
    }

    public void TakeHit()
    {
        if (game.IsOver || Time.time < nextHitTime)
        {
            return;
        }
        nextHitTime = Time.time + safeTime;
        hp--;
        game.ShowHp(hp);
    }

    public void Slash()
    {
        foreach (Collider2D found in Physics2D.OverlapCircleAll(transform.position, slashRange, enemyLayers))
        {
            if (found.TryGetComponent(out ArenaEnemy enemy))
            {
                enemy.Die();
            }
        }
    }
}
```

`ArenaEnemy.cs`

```csharp file task55
using UnityEngine;

public class ArenaEnemy : MonoBehaviour
{
    [SerializeField] private float speed = 2f;

    private Rigidbody2D body;
    private ArenaPlayer player;
    private ArenaGame game;
    private bool isDead;

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
    }

    public void Setup(ArenaPlayer targetPlayer, ArenaGame arenaGame)
    {
        player = targetPlayer;
        game = arenaGame;
    }

    private void FixedUpdate()
    {
        Vector2 direction = player.transform.position - transform.position;
        body.linearVelocity = direction.normalized * speed;
    }

    private void OnTriggerStay2D(Collider2D other)
    {
        if (other.gameObject == player.gameObject)
        {
            player.TakeHit();
        }
    }

    public void Die()
    {
        if (isDead)
        {
            return;
        }
        isDead = true;
        game.AddKill();
        Destroy(gameObject);
    }
}
```

`ArenaSpawner.cs`

```csharp file task55
using System.Collections;
using UnityEngine;

public class ArenaSpawner : MonoBehaviour
{
    [SerializeField] private ArenaGame game;
    [SerializeField] private ArenaPlayer player;
    [SerializeField] private ArenaEnemy enemyPrefab;
    [SerializeField] private Vector2 halfSize = new Vector2(8f, 4.5f);
    [SerializeField] private float interval = 1.2f;
    [SerializeField] private float safeDistance = 3f;

    private IEnumerator Start()
    {
        while (!game.IsOver)
        {
            ArenaEnemy enemy = Instantiate(enemyPrefab, PickPoint(), Quaternion.identity);
            enemy.Setup(player, game);
            yield return new WaitForSeconds(interval);
        }
    }

    private Vector2 PickPoint()
    {
        Vector2 point = GetEdgePoint();
        if (Vector2.Distance(point, player.transform.position) < safeDistance)
        {
            return -point;      // 맞은편 가장자리
        }
        return point;
    }

    private Vector2 GetEdgePoint()
    {
        float x = Random.Range(-halfSize.x, halfSize.x);
        float y = Random.Range(-halfSize.y, halfSize.y);
        float side = Random.value < 0.5f ? -1f : 1f;
        return Random.value < 0.5f
            ? new Vector2(x, halfSize.y * side)
            : new Vector2(halfSize.x * side, y);
    }
}
```

`OnTriggerStay2D`를 쓰면 적과 겹친 채 무적 시간이 끝났을 때도 다시 맞는다.

맵의 가운데가 (0, 0)이어야 `-point`가 맞은편이 된다. 다른 곳이면 가운데 위치를 더한다.

</details>

## 더 해보기

- 5마리를 없앨 때마다 나오는 간격을 0.1초 줄인다.
- [부서지는 상자](task-45.html)를 놓고 회복 아이템이 나오게 한다.
- 맞을 때 [화면 흔들림](task-43.html), 없앨 때 소리를 넣는다.
- [휴대폰으로 빌드](app-build.html)해서 다른 사람에게 5분 동안 시켜 본다. 설명하지 않고 어디서 막히는지만 적는다.
