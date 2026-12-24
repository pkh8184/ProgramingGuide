# 근접 공격
> 칼을 휘두르는 짧은 순간에만 맞게 한다.

## 동작

공격은 세 구간으로 나뉜다. 가운데 구간에만 데미지를 준다.

| 구간 | 시간 | 하는 일 |
|---|---|---|
| 준비 | 0.1초 | 팔을 든다. 피할 틈을 준다 |
| 판정 | 0.15초 | 범위 안의 적을 때린다 |
| 마무리 | 0.2초 | 다시 공격할 수 없다 |

## 작성 방법

`MeleeTarget.cs`

```csharp file melee
using UnityEngine;

public class MeleeTarget : MonoBehaviour
{
    [SerializeField] private int hp = 30;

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

`MeleeAttack.cs`

```csharp file melee
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.InputSystem;

public class MeleeAttack : MonoBehaviour
{
    [SerializeField] private Transform attackPoint;
    [SerializeField] private float radius = 0.8f;
    [SerializeField] private int damage = 10;
    [SerializeField] private LayerMask enemyLayer;
    [SerializeField] private float readyTime = 0.1f;
    [SerializeField] private float hitTime = 0.15f;
    [SerializeField] private float endTime = 0.2f;

    private readonly HashSet<MeleeTarget> alreadyHit = new HashSet<MeleeTarget>();
    private bool isAttacking;

    private void Update()
    {
        if (!isAttacking && Mouse.current.leftButton.wasPressedThisFrame)
        {
            StartCoroutine(Attack());
        }
    }

    private IEnumerator Attack()
    {
        isAttacking = true;
        alreadyHit.Clear();
        yield return new WaitForSeconds(readyTime);

        for (float t = 0f; t < hitTime; t += Time.deltaTime)
        {
            HitEnemies();
            yield return null;
        }

        yield return new WaitForSeconds(endTime);
        isAttacking = false;
    }

    private void HitEnemies()
    {
        foreach (Collider2D hit in Physics2D.OverlapCircleAll(attackPoint.position, radius, enemyLayer))
        {
            // Add는 처음 넣을 때만 true다. 한 번 휘두르면 한 번만 맞는다
            if (hit.TryGetComponent(out MeleeTarget target) && alreadyHit.Add(target))
            {
                target.TakeDamage(damage);
            }
        }
    }

    private void OnDrawGizmosSelected()
    {
        if (attackPoint != null)
        {
            Gizmos.DrawWireSphere(attackPoint.position, radius);
        }
    }
}
```

`attackPoint`는 플레이어 앞에 둔 빈 자식 게임오브젝트다. 플레이어가 돌면 함께 돈다.

## 확인

- [ ] 한 번 휘두르면 적마다 한 번만 맞는다.
- [ ] 판정 시간 중에 들어온 적도 맞는다.
- [ ] 플레이어를 선택하면 공격 범위가 보인다.

## 주의할 점

- 애니메이션과 판정 시간을 맞춘다. 칼이 지나간 뒤에 맞으면 어색하다.
- 적의 범위는 보이는 것보다 조금 작게, 플레이어의 범위는 조금 크게 잡으면 억울한 느낌이 줄어든다.
