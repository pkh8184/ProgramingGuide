# 과제 21: 피하기 게임 (3주차 종합)
> 떨어지는 돌을 피해 오래 버티는 게임을 만든다.

## 만들 것

위에서 돌이 떨어진다. 맞으면 끝나고 버틴 시간이 나온다. 스페이스를 누르면 다시 시작한다.

## 장면 준비

1. 과제 15의 플레이어에 `Rigidbody 2D`(Body Type `Kinematic`), `Circle Collider 2D`(Is Trigger)를 붙이고 태그를 `Player`로 한다.
2. 돌은 `Square`에 `Rigidbody 2D`(Gravity Scale 0), `Box Collider 2D`(Is Trigger), `FallingRock.cs`를 붙여 프리팹으로 만든다.
3. 빈 게임오브젝트 `DodgeGame`에 `DodgeGame.cs`를 붙이고 돌 프리팹을 연결한다.

## 조건

- [ ] 돌은 화면 위의 무작위 위치에서 나온다.
- [ ] 시간이 갈수록 돌이 자주 나오되 0.2초보다 빨라지지 않는다.
- [ ] 화면 아래로 나간 돌은 없앤다.
- [ ] 게임이 끝나면 새 돌이 나오지 않는다.
- [ ] 끝난 뒤 스페이스로 다시 시작한다.

<details class="answer"><summary>힌트 보기</summary>

- 돌은 맞았다는 것만 `DodgeGame`에 알린다. 끝내는 일은 `DodgeGame`이 한다.
- 만들 때 `Setup(this)`로 `DodgeGame`을 돌에 넘긴다.
- 간격은 `Mathf.Max(1f - 버틴 시간 * 0.02f, 0.2f)`로 줄인다.

관련 페이지: [26일: 만들면서 설정하는 함수](fn-26.html), [장면 전환](scene.html)

</details>

<details class="answer"><summary>정답 보기</summary>

`FallingRock.cs`

```csharp file task21
using UnityEngine;

public class FallingRock : MonoBehaviour
{
    [SerializeField] private float speed = 5f;

    private DodgeGame game;

    public void Setup(DodgeGame owner)
    {
        game = owner;
        GetComponent<Rigidbody2D>().linearVelocity = Vector2.down * speed;
    }

    private void Update()
    {
        if (transform.position.y < -game.Top)
        {
            Destroy(gameObject);
        }
    }

    private void OnTriggerEnter2D(Collider2D other)
    {
        if (other.CompareTag("Player"))
        {
            game.Finish();
        }
    }
}
```

`DodgeGame.cs`

```csharp file task21
using UnityEngine;
using UnityEngine.InputSystem;
using UnityEngine.SceneManagement;

public class DodgeGame : MonoBehaviour
{
    [SerializeField] private FallingRock rockPrefab;
    [SerializeField] private float firstInterval = 1f;
    [SerializeField] private float shortestInterval = 0.2f;

    private Camera mainCamera;
    private float playTime;
    private float spawnTimer;
    private bool isFinished;

    public float Top => mainCamera.orthographicSize + 1f;    // 화면 바로 위

    private void Awake()
    {
        mainCamera = Camera.main;
        Time.timeScale = 1f;
    }

    private void Update()
    {
        if (isFinished)
        {
            if (Keyboard.current.spaceKey.wasPressedThisFrame)
            {
                SceneManager.LoadScene(SceneManager.GetActiveScene().name);
            }
            return;
        }

        playTime += Time.deltaTime;
        spawnTimer += Time.deltaTime;
        if (spawnTimer >= GetInterval())
        {
            spawnTimer = 0f;
            Spawn();
        }
    }

    public void Finish()
    {
        if (isFinished)
        {
            return;
        }
        isFinished = true;
        Time.timeScale = 0f;
        Debug.Log($"버틴 시간 {playTime:0.0}초");
    }

    private float GetInterval()
    {
        return Mathf.Max(firstInterval - playTime * 0.02f, shortestInterval);
    }

    private void Spawn()
    {
        float halfWidth = mainCamera.orthographicSize * mainCamera.aspect;
        Vector3 position = new Vector3(Random.Range(-halfWidth, halfWidth), Top, 0f);
        FallingRock rock = Instantiate(rockPrefab, position, Quaternion.identity);
        rock.Setup(this);
    }
}
```

카메라는 (0, 0)에 있다고 정했다. 다시 시작할 때 `Awake`에서 시간을 1로 되돌린다.

</details>

## 더 해보기

- 버틴 시간을 `TMP_Text`로 화면에 표시한다.
- 최고 기록을 `PlayerPrefs`에 저장한다.
