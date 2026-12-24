# 순찰과 시야
> 정해진 길을 돌다가 플레이어를 발견하면 쫓는다.

## 동작

거리, 각도, 벽을 차례로 확인한다. 셋을 모두 통과해야 발견한 것이다.

| 순서 | 확인 | 이유 |
|---|---|---|
| 1 | 거리 안에 있는가 | 가장 빨리 계산된다 |
| 2 | 보는 방향의 각도 안에 있는가 | 뒤로 지나갈 수 있다 |
| 3 | 사이에 벽이 없는가 | 숨을 수 있다 |

## 작성 방법

적의 그림은 오른쪽을 보게 만든다. 벽은 레이어 `Wall`로 정한다.

```csharp file
using UnityEngine;

public class GuardEnemy : MonoBehaviour
{
    [SerializeField] private Transform player;
    [SerializeField] private Transform[] points;
    [SerializeField] private LayerMask wallLayer;
    [SerializeField] private float patrolSpeed = 1.5f;
    [SerializeField] private float chaseSpeed = 3f;
    [SerializeField] private float viewRange = 5f;
    [SerializeField] private float viewAngle = 90f;
    [SerializeField] private float forgetTime = 2f;

    private int pointIndex;
    private float lastSeenTime = -100f;

    private void Update()
    {
        if (CanSeePlayer())
        {
            lastSeenTime = Time.time;
        }

        bool isChasing = player != null && Time.time - lastSeenTime < forgetTime;
        if (isChasing)
        {
            MoveTo(player.position, chaseSpeed);
        }
        else
        {
            Patrol();
        }
    }

    private bool CanSeePlayer()
    {
        if (player == null)
        {
            return false;
        }

        Vector2 way = player.position - transform.position;
        if (way.magnitude > viewRange || Vector2.Angle(transform.right, way) > viewAngle / 2f)
        {
            return false;
        }

        RaycastHit2D wall = Physics2D.Raycast(transform.position, way, way.magnitude, wallLayer);
        return wall.collider == null;
    }

    private void Patrol()
    {
        Vector3 goal = points[pointIndex].position;
        MoveTo(goal, patrolSpeed);
        if (Vector2.Distance(transform.position, goal) < 0.05f)
        {
            pointIndex = (pointIndex + 1) % points.Length;    // 마지막 다음은 0
        }
    }

    private void MoveTo(Vector3 goal, float speed)
    {
        Vector2 way = goal - transform.position;
        if (way.sqrMagnitude > 0.001f)
        {
            float angle = Mathf.Atan2(way.y, way.x) * Mathf.Rad2Deg;
            transform.rotation = Quaternion.Euler(0f, 0f, angle);
        }
        transform.position = Vector3.MoveTowards(transform.position, goal, speed * Time.deltaTime);
    }

    private void OnDrawGizmosSelected()
    {
        Gizmos.DrawWireSphere(transform.position, viewRange);
    }
}
```

못 보게 된 뒤에도 2초 동안 쫓는다. 이 시간이 없으면 벽 모서리에서 쫓다 멈추기를 반복한다.

## 숫자 정하기

| 적 | 거리 | 각도 | 기억하는 시간 |
|---|---|---|---|
| 졸고 있는 경비 | 3 | 60 | 1 |
| 보통 경비 | 5 | 90 | 2 |
| 감시탑 | 9 | 40 | 0.5 |

## 확인

- [ ] 등 뒤로 지나가면 들키지 않는다.
- [ ] 벽 뒤에 있으면 들키지 않는다.
- [ ] 놓치면 순찰로 돌아간다.

## 주의할 점

- 순찰 지점을 적의 자식으로 두지 않는다. 함께 움직여 영원히 도착하지 못한다.
- 이 적은 벽을 돌아가지 않고 똑바로 간다. 복잡한 길이 필요하면 길 찾기 기능을 따로 배운다.
- `wallLayer`에 플레이어의 레이어를 넣지 않는다. 플레이어가 벽으로 계산된다.
