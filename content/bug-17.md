# 버그 17: 두 번 죽는 적
> 총알 두 발이 동시에 맞으면 보상도 두 번 나온다.

## 증상

적을 하나 잡았는데 가끔 처치 수가 2 오르고 코인도 두 개 떨어진다. 연사 무기를 쓸 때만 그렇다.

## 문제 코드

세 발이 같은 프레임에 맞은 상황이다.

```csharp file
using UnityEngine;

public class Target
{
    public int KillCount { get; private set; }

    private int hp = 20;

    public void TakeDamage(int damage)
    {
        hp -= damage;
        if (hp <= 0)
        {
            Die();
        }
    }

    private void Die()
    {
        KillCount++;
        Debug.Log("코인 1개");
    }
}

public class DoubleKill : MonoBehaviour
{
    private void Start()
    {
        Target target = new Target();
        target.TakeDamage(10);
        target.TakeDamage(10);
        target.TakeDamage(10);
        Debug.Log($"처치 {target.KillCount}");
        // 목표: 코인 1개, 처치 1
        // 출력: 코인 1개, 코인 1개, 처치 2
    }
}
```

## 확인하는 방법

가끔 나는 버그는 **항상 나게** 만든 다음 고친다.

1. 적의 체력을 1로, 연사 속도를 아주 빠르게 바꾼다.
2. `Die`에 `Debug.Log($"{Time.frameCount} 죽음", this);`를 넣는다.
3. 같은 프레임 번호가 두 번 나오면 한 프레임에 두 번 죽은 것이다.

<details class="answer"><summary>힌트 보기</summary>

- 체력이 0일 때 또 맞으면 `hp <= 0`은 참인가?
- `Destroy(gameObject)`를 하면 그 자리에서 바로 없어지는가?

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

이미 0 이하인 적도 맞을 수 있고, 그때마다 `hp <= 0`이 참이라 다시 죽는다. 죽었는지 기억해 두고 먼저 확인한다.

```csharp file
using UnityEngine;

public class Target
{
    public int KillCount { get; private set; }

    private int hp = 20;
    private bool isDead;

    public void TakeDamage(int damage)
    {
        if (isDead)
        {
            return;
        }

        hp -= damage;
        if (hp <= 0)
        {
            Die();
        }
    }

    private void Die()
    {
        isDead = true;
        KillCount++;
        Debug.Log("코인 1개");
    }
}

public class DoubleKill : MonoBehaviour
{
    private void Start()
    {
        Target target = new Target();
        target.TakeDamage(10);
        target.TakeDamage(10);
        target.TakeDamage(10);
        Debug.Log($"처치 {target.KillCount}");
        // 출력: 코인 1개, 처치 1
    }
}
```

`isDead = true`는 `Die`의 **첫 줄**에 둔다. 보상을 주는 코드가 다시 피해를 주더라도 안전하다.

</details>

## Destroy만으로는 부족한 이유

`Destroy`는 그 프레임이 끝날 때 없앤다. 같은 프레임의 다른 충돌은 그대로 일어난다.

| 방법 | 같은 프레임의 두 번째 충돌 |
|---|---|
| `Destroy(gameObject)`만 | 처리된다 |
| `SetActive(false)`만 | 이미 정해진 충돌 알림은 올 수 있다 |
| `isDead` 확인 | 막는다 |

## 같은 실수가 나는 곳

- 코인: 플레이어의 Collider가 두 개면 `OnTriggerEnter2D`도 두 번 온다.
- 총알: 겹쳐 있는 적 둘에 동시에 맞아 한 발로 둘을 때린다. 총알에도 `isUsed`를 둔다.
- 게임 오버: 두 적에게 동시에 맞아 결과 창이 두 번 열리고 광고도 두 번 나온다.
- 풀에서 다시 꺼낼 때 `isDead`를 되돌리지 않으면 죽지 않는 적이 된다. [버그 16](bug-16.html)을 본다.
