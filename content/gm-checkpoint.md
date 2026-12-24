# 체크포인트
> 떨어지거나 죽으면 마지막에 지난 곳에서 다시 시작한다.

## 동작

깃발에 닿으면 그 자리가 다시 시작할 위치가 된다. 맵 아래로 떨어지면 그곳으로 돌아간다.

## 작성 방법

`Respawner.cs`: 플레이어에 붙인다.

```csharp file checkpoint
using UnityEngine;

public class Respawner : MonoBehaviour
{
    [SerializeField] private float bottom = -10f;

    private Rigidbody2D body;
    private Vector3 respawnPoint;

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
        respawnPoint = transform.position;
    }

    private void Update()
    {
        if (transform.position.y < bottom)
        {
            Respawn();
        }
    }

    public void SetPoint(Vector3 point)
    {
        respawnPoint = point;
    }

    public void Respawn()
    {
        body.linearVelocity = Vector2.zero;     // 떨어지던 속도를 없앤다
        transform.position = respawnPoint;
    }
}
```

`Checkpoint.cs`: 깃발에 붙인다. `Collider 2D`의 `Is Trigger`를 켠다.

```csharp file checkpoint
using UnityEngine;

public class Checkpoint : MonoBehaviour
{
    [SerializeField] private SpriteRenderer flag;

    private bool isUsed;

    private void OnTriggerEnter2D(Collider2D other)
    {
        if (isUsed || !other.TryGetComponent(out Respawner respawner))
        {
            return;
        }
        isUsed = true;
        flag.color = Color.green;
        respawner.SetPoint(transform.position);
    }
}
```

지난 깃발은 다시 켜지지 않는다. 되돌아가도 시작 위치가 뒤로 밀리지 않는다.

## 다시 시작할 때 되돌릴 것

| 대상 | 추천 |
|---|---|
| 플레이어의 체력 | 가득 채운다 |
| 적 | 다시 만든다. 이미 이긴 보스는 뺀다 |
| 얻은 코인 | 그대로 둔다 |
| 움직이는 발판 | 처음 위치로 돌린다 |

## 확인

- [ ] 떨어진 뒤 돌아왔을 때 아래로 튀지 않는다.
- [ ] 깃발을 두 개 지나면 두 번째에서 시작한다.

## 주의할 점

- 깃발을 적이나 가시 바로 옆에 두지 않는다. 돌아오자마자 다시 죽는다.
- 장면을 다시 불러오면 기록도 사라진다. 남겨야 하면 위치를 [저장](save-data.html)한다.
