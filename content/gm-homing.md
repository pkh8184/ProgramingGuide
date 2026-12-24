# 유도탄
> 목표를 향해 조금씩 방향을 돌리며 날아간다.

## 동작

항상 앞으로 날아가되, 목표 쪽으로 1초에 정해진 각도만큼만 돈다. 돌 수 있는 각도가 작으면 피할 수 있다.

## 작성 방법

`Rigidbody 2D`(Gravity Scale 0)를 붙인 총알 프리팹에 넣는다. 그림은 오른쪽을 보게 만든다.

```csharp file
using UnityEngine;

public class HomingBullet : MonoBehaviour
{
    [SerializeField] private float speed = 7f;
    [SerializeField] private float turnSpeed = 180f;
    [SerializeField] private float lifeTime = 5f;

    private Rigidbody2D body;
    private Transform target;

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
    }

    public void Setup(Transform newTarget)
    {
        target = newTarget;
        Destroy(gameObject, lifeTime);
    }

    private void FixedUpdate()
    {
        if (target != null)             // 목표가 없어지면 똑바로 간다
        {
            TurnTo(target.position);
        }
        body.linearVelocity = transform.right * speed;
    }

    private void TurnTo(Vector3 point)
    {
        Vector2 way = point - transform.position;
        float angle = Mathf.Atan2(way.y, way.x) * Mathf.Rad2Deg;
        Quaternion goal = Quaternion.Euler(0f, 0f, angle);
        transform.rotation = Quaternion.RotateTowards(transform.rotation, goal, turnSpeed * Time.fixedDeltaTime);
    }
}
```

쏘는 쪽에서 `Instantiate`한 뒤 `Setup(목표)`를 실행한다. 목표는 [10일: 찾는 함수](fn-10.html)의 `FindNearest`로 찾는다.

## 숫자 정하기

| 느낌 | `speed` | `turnSpeed` |
|---|---|---|
| 피하기 쉬운 적의 미사일 | 5 | 60 |
| 보통 | 7 | 180 |
| 거의 반드시 맞는 아군 미사일 | 10 | 540 |

## 확인

- [ ] 목표가 움직이면 따라간다.
- [ ] 목표를 없애도 오류 없이 직진한다.
- [ ] 5초 뒤 없어진다.

## 주의할 점

- 빠르기에 비해 회전이 느리면 목표 주위를 계속 돈다. `lifeTime`이 반드시 필요하다.
