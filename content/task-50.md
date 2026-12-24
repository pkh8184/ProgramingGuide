# 과제 50: 조준하고 쏘는 포탑
> 가까운 적을 골라, 돌려 겨눈 다음 쏜다.

## 만들 것

포탑이 범위 안에서 가장 가까운 적을 향해 천천히 돈다. 거의 겨누었을 때만 쏜다.

## 장면 준비

| 게임오브젝트 | 붙일 것 |
|---|---|
| 포탑 | `Turret.cs`. 그림은 **오른쪽**을 향한다 |
| `Muzzle` | 포탑의 자식 빈 게임오브젝트. 총구 끝에 둔다 |
| 총알 프리팹 | `Rigidbody 2D`(Gravity Scale 0), `Collider 2D`(Is Trigger), `TurretShot.cs` |
| 적 | `Collider 2D`, `TurretTarget.cs`, Layer `Enemy` |

`Target Layers`에서 `Enemy`를 고른다. 적은 [과제 16](task-16.html)의 스크립트로 움직이면 확인하기 좋다.

## 조건

- [ ] 범위 밖의 적은 겨누지 않는다.
- [ ] 순간적으로 돌지 않는다.
- [ ] 겨눈 각도와 적의 방향이 5도 안일 때만 쏜다.
- [ ] 겨누던 적이 죽거나 범위를 나가면 다른 적을 고른다.

<details class="answer"><summary>힌트 보기</summary>

- 할 일을 세 함수로 나눈다: 고르기 `FindTarget`, 돌리기 `Aim`, 쏘기 `Shoot`
- 방향을 각도로 바꾸는 것은 `Mathf.Atan2(y, x) * Mathf.Rad2Deg`다.
- 없어진 게임오브젝트는 `== null`로 확인한다.

관련 페이지: [25일: 범위 공격 함수](fn-25.html), [과제 18: 마우스 방향으로 쏘기](task-18.html)

</details>

<details class="answer"><summary>정답 보기</summary>

`Turret.cs`

```csharp file task50
using UnityEngine;

public class Turret : MonoBehaviour
{
    private const float AimAngle = 5f;

    [SerializeField] private TurretShot shotPrefab;
    [SerializeField] private Transform muzzle;
    [SerializeField] private LayerMask targetLayers;
    [SerializeField] private float range = 5f;
    [SerializeField] private float turnSpeed = 180f;
    [SerializeField] private float interval = 0.5f;

    private TurretTarget target;
    private float nextShotTime;

    private void Update()
    {
        if (!IsInRange(target))
        {
            target = FindTarget();
        }
        if (target == null)
        {
            return;
        }

        Vector2 direction = target.transform.position - transform.position;
        Aim(direction);
        if (Time.time >= nextShotTime && Vector2.Angle(transform.right, direction) <= AimAngle)
        {
            nextShotTime = Time.time + interval;
            Instantiate(shotPrefab, muzzle.position, transform.rotation);
        }
    }

    private bool IsInRange(TurretTarget found)
    {
        return found != null && Vector2.Distance(transform.position, found.transform.position) <= range;
    }

    private TurretTarget FindTarget()
    {
        TurretTarget nearest = null;
        float nearestDistance = range;
        foreach (Collider2D found in Physics2D.OverlapCircleAll(transform.position, range, targetLayers))
        {
            float distance = Vector2.Distance(transform.position, found.transform.position);
            if (distance <= nearestDistance && found.TryGetComponent(out TurretTarget candidate))
            {
                nearest = candidate;
                nearestDistance = distance;
            }
        }
        return nearest;
    }

    private void Aim(Vector2 direction)
    {
        float angle = Mathf.Atan2(direction.y, direction.x) * Mathf.Rad2Deg;
        Quaternion goal = Quaternion.Euler(0f, 0f, angle);
        transform.rotation = Quaternion.RotateTowards(transform.rotation, goal, turnSpeed * Time.deltaTime);
    }
}
```

`TurretShot.cs`

```csharp file task50
using UnityEngine;

public class TurretShot : MonoBehaviour
{
    [SerializeField] private float speed = 12f;
    [SerializeField] private float lifeTime = 2f;

    private bool hasHit;

    private void Start()
    {
        GetComponent<Rigidbody2D>().linearVelocity = transform.right * speed;
        Destroy(gameObject, lifeTime);
    }

    private void OnTriggerEnter2D(Collider2D other)
    {
        if (!hasHit && other.TryGetComponent(out TurretTarget target))
        {
            hasHit = true;
            target.TakeDamage(1);
            Destroy(gameObject);
        }
    }
}
```

`TurretTarget.cs`

```csharp file task50
using UnityEngine;

public class TurretTarget : MonoBehaviour
{
    [SerializeField] private int hp = 3;

    public void TakeDamage(int damage)
    {
        hp -= damage;
        if (hp <= 0)
        {
            Destroy(gameObject);
        }
    }
}
```

`hasHit`이 없으면 겹쳐 있는 적 둘이 총알 하나에 함께 맞을 수 있다. `Destroy`는 프레임이 끝날 때 실행되기 때문이다.

</details>

## 더 해보기

- 적이 하나도 없으면 매 프레임 찾는다. 0.2초에 한 번만 찾게 바꾼다.
- 가장 가까운 적 대신 체력이 가장 적은 적을 고른다.
- 움직이는 적의 **조금 앞**을 겨눈다. 총알이 도착할 시간만큼 적의 속도를 더한다.
