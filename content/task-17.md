# 과제 17: 쫓아오다 멈추는 적
> 거리에 따라 대기, 추적, 공격 상태를 바꾼다.

## 만들 것

플레이어가 가까이 오면 쫓고, 닿을 만큼 가까우면 멈춰 1초마다 공격하는 적이다.

## 장면 준비

1. 과제 15의 `Player`를 그대로 쓴다.
2. 다른 색의 `Circle`을 만들어 이름을 `Enemy`로 한다.
3. `ChaseTask.cs`를 적에 붙이고 `target`에 플레이어를 연결한다.

## 조건

- [ ] 5보다 멀면 가만히 있고, 5 안이면 쫓는다.
- [ ] 1.2 안이면 멈추고 Console에 `공격`을 1초마다 출력한다.
- [ ] 상태를 `enum`으로 나눈다.
- [ ] 플레이어가 없어져도 오류가 나지 않는다.
- [ ] 적을 선택하면 두 범위가 Scene 화면에 원으로 보인다.

<details class="answer"><summary>힌트 보기</summary>

- 상태를 **정하는** 함수와 상태대로 **움직이는** 함수를 나눈다.
- 공격 간격은 `nextAttackTime`에 다음 시각을 넣어 확인한다.

관련 페이지: [enum (상태 구분)](enum.html), [22일: 입력, 판단, 실행 나누기](fn-22.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;

public class ChaseTask : MonoBehaviour
{
    private enum State { Idle, Chase, Attack }

    [SerializeField] private Transform target;
    [SerializeField] private float speed = 2f;
    [SerializeField] private float chaseRange = 5f;
    [SerializeField] private float attackRange = 1.2f;
    [SerializeField] private float attackInterval = 1f;

    private float nextAttackTime;

    private void Update()
    {
        switch (GetState())
        {
            case State.Chase:
                Chase();
                break;
            case State.Attack:
                Attack();
                break;
        }
    }

    private State GetState()
    {
        if (target == null)
        {
            return State.Idle;
        }

        float distance = Vector2.Distance(transform.position, target.position);
        if (distance <= attackRange)
        {
            return State.Attack;
        }
        return distance <= chaseRange ? State.Chase : State.Idle;
    }

    private void Chase()
    {
        transform.position = Vector3.MoveTowards(transform.position, target.position, speed * Time.deltaTime);
    }

    private void Attack()
    {
        if (Time.time < nextAttackTime)
        {
            return;
        }
        nextAttackTime = Time.time + attackInterval;
        Debug.Log("공격");
    }

    private void OnDrawGizmosSelected()
    {
        Gizmos.color = Color.yellow;
        Gizmos.DrawWireSphere(transform.position, chaseRange);
        Gizmos.color = Color.red;
        Gizmos.DrawWireSphere(transform.position, attackRange);
    }
}
```

</details>

## 더 해보기

- 범위를 벗어나면 처음 자리로 돌아가게 한다. `Awake`에서 위치를 기억한다.
