# 보스와 페이즈
> 체력이 줄면 공격 방식이 바뀌는 적을 만든다.

## 동작

체력에 따라 세 단계로 나뉜다. 이 단계를 **페이즈**라고 한다.

| 페이즈 | 체력 | 행동 |
|---|---|---|
| 1 | 100~61% | 돌진 |
| 2 | 60~31% | 돌진, 원형 공격 |
| 3 | 30~0% | 더 빠르게 반복 |

## 페이즈 판단

```csharp file
using UnityEngine;

public class PhaseExample : MonoBehaviour
{
    private void Start()
    {
        Debug.Log(GetPhase(500, 500));
        Debug.Log(GetPhase(300, 500));
        Debug.Log(GetPhase(150, 500));
        // 출력: 1, 2, 3
    }

    private int GetPhase(int hp, int maxHp)
    {
        int percent = hp * 100 / maxHp;
        if (percent <= 30)
        {
            return 3;
        }
        return percent <= 60 ? 2 : 1;
    }
}
```

## 작성 방법

```csharp file
using System.Collections;
using UnityEngine;

public class Boss : MonoBehaviour
{
    [SerializeField] private Transform player;
    [SerializeField] private Rigidbody2D bulletPrefab;
    [SerializeField] private SpriteRenderer picture;
    [SerializeField] private int maxHp = 500;

    private int hp;

    private void Start()
    {
        hp = maxHp;
        StartCoroutine(Fight());
    }

    public void TakeDamage(int damage)
    {
        hp -= damage;
        if (hp <= 0)
        {
            Destroy(gameObject);        // 코루틴도 함께 멈춘다
        }
    }

    private IEnumerator Fight()
    {
        while (player != null)
        {
            int phase = GetPhase();
            float rest = phase == 3 ? 0.6f : 1.2f;

            yield return StartCoroutine(Rush());
            yield return new WaitForSeconds(rest);

            if (phase >= 2)
            {
                yield return StartCoroutine(Warn());
                FireCircle(phase == 3 ? 20 : 12);
                yield return new WaitForSeconds(rest);
            }
        }
    }

    private IEnumerator Rush()
    {
        yield return StartCoroutine(Warn());
        if (player == null)
        {
            yield break;
        }

        Vector3 goal = player.position;       // 시작할 때의 위치로 간다. 피할 수 있다
        while (transform.position != goal)
        {
            transform.position = Vector3.MoveTowards(transform.position, goal, 12f * Time.deltaTime);
            yield return null;
        }
    }

    private IEnumerator Warn()
    {
        picture.color = Color.red;
        yield return new WaitForSeconds(0.5f);
        picture.color = Color.white;
    }

    private void FireCircle(int count)
    {
        for (int i = 0; i < count; i++)
        {
            Quaternion rotation = Quaternion.Euler(0f, 0f, 360f / count * i);
            Rigidbody2D bullet = Instantiate(bulletPrefab, transform.position, rotation);
            bullet.linearVelocity = rotation * Vector2.right * 5f;
            Destroy(bullet.gameObject, 5f);
        }
    }

    private int GetPhase()
    {
        int percent = hp * 100 / maxHp;
        if (percent <= 30)
        {
            return 3;
        }
        return percent <= 60 ? 2 : 1;
    }
}
```

행동 하나가 끝날 때마다 페이즈를 다시 확인한다. 공격 도중에 갑자기 바뀌지 않는다.

## 확인

- [ ] 공격 전에 항상 붉게 변한다.
- [ ] 체력을 바꿔 가며 세 페이즈를 모두 봤다.
- [ ] 플레이어가 없어져도 오류가 나지 않는다.

## 주의할 점

- 예고 없는 공격은 넣지 않는다. 모양이나 색을 보고 피할 수 있어야 한다.
- 시험할 때는 `maxHp`를 낮춘다. 매번 처음부터 싸우면 뒤의 페이즈를 충분히 확인하지 못한다.
- 총알 패턴을 늘리려면 [탄막 패턴](gm-pattern.html)을 본다.
