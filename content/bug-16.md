# 버그 16: 풀에서 꺼낸 적이 이미 죽어 있다
> 다시 쓰는 게임오브젝트에 지난 값이 남아 있다.

## 증상

오브젝트 풀을 넣은 뒤 이상해졌다. 처음 나온 적은 정상인데, 두 번째부터는 체력이 0이라 한 대만 맞아도 사라진다.

## 문제 코드

풀의 동작만 Console에서 볼 수 있게 줄였다.

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class PoolEnemy
{
    public int hp = 3;

    public void TakeDamage(int damage)
    {
        hp = Mathf.Max(hp - damage, 0);
    }
}

public class PoolTest : MonoBehaviour
{
    private readonly Queue<PoolEnemy> pool = new Queue<PoolEnemy>();

    private void Start()
    {
        PoolEnemy first = GetEnemy();
        Debug.Log($"첫 등장 {first.hp}");
        first.TakeDamage(3);
        ReturnEnemy(first);

        PoolEnemy second = GetEnemy();
        Debug.Log($"두 번째 등장 {second.hp}");
        // 목표: 첫 등장 3, 두 번째 등장 3
        // 출력: 첫 등장 3, 두 번째 등장 0
    }

    private PoolEnemy GetEnemy()
    {
        return pool.Count > 0 ? pool.Dequeue() : new PoolEnemy();
    }

    private void ReturnEnemy(PoolEnemy enemy)
    {
        pool.Enqueue(enemy);
    }
}
```

## 확인하는 방법

- **첫 번째**와 **두 번째 이후**를 나눠서 본다. 두 번째부터 이상하면 남은 값을 의심한다.
- 풀의 크기를 크게 늘려 본다. 다시 쓰는 일이 없어져 증상이 사라지면 원인은 초기화다.

<details class="answer"><summary>힌트 보기</summary>

- `hp = 3`은 언제 실행되는가? 꺼낼 때마다인가, `new`를 할 때 한 번인가?
- 꺼낼 때 처음 상태로 되돌리는 함수가 있는가?

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

`hp = 3`은 `new`를 할 때만 실행된다. 풀은 `new`를 하지 않고 다시 쓰므로 꺼낼 때 직접 되돌린다.

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class PoolEnemy
{
    private const int MaxHp = 3;

    public int hp;

    public void ResetState()
    {
        hp = MaxHp;
    }

    public void TakeDamage(int damage)
    {
        hp = Mathf.Max(hp - damage, 0);
    }
}

public class PoolTest : MonoBehaviour
{
    private readonly Queue<PoolEnemy> pool = new Queue<PoolEnemy>();

    private void Start()
    {
        PoolEnemy first = GetEnemy();
        Debug.Log($"첫 등장 {first.hp}");
        first.TakeDamage(3);
        ReturnEnemy(first);

        PoolEnemy second = GetEnemy();
        Debug.Log($"두 번째 등장 {second.hp}");
        // 출력: 첫 등장 3, 두 번째 등장 3
    }

    private PoolEnemy GetEnemy()
    {
        PoolEnemy enemy = pool.Count > 0 ? pool.Dequeue() : new PoolEnemy();
        enemy.ResetState();
        return enemy;
    }

    private void ReturnEnemy(PoolEnemy enemy)
    {
        pool.Enqueue(enemy);
    }
}
```

되돌리는 일은 **넣을 때가 아니라 꺼낼 때** 한다. 새로 만든 것과 다시 쓰는 것이 같은 길을 지난다.

</details>

## 컴포넌트에서는 OnEnable

`SetActive(true)`로 꺼내면 `OnEnable`이 매번 실행된다. `Awake`와 `Start`는 처음 한 번뿐이다.

```csharp file
using UnityEngine;

public class ReusableEnemy : MonoBehaviour
{
    [SerializeField] private int maxHp = 3;

    private Rigidbody2D body;
    private SpriteRenderer view;
    private int hp;
    private bool isDead;

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
        view = GetComponent<SpriteRenderer>();
    }

    private void OnEnable()
    {
        hp = maxHp;
        isDead = false;
        view.color = Color.white;
        body.linearVelocity = Vector2.zero;
    }

    public void TakeDamage(int damage)
    {
        if (isDead) return;

        hp -= damage;
        view.color = Color.red;
        if (hp <= 0)
        {
            isDead = true;
            gameObject.SetActive(false);
        }
    }
}
```

## 되돌려야 하는 것 점검표

- [ ] 체력, 죽었는지, 무적인지
- [ ] 속도, 회전, 크기
- [ ] 색과 투명도
- [ ] 남은 시간, 쏜 횟수
- [ ] 지난번에 노리던 목표
- [ ] 이벤트 구독([버그 8](bug-08.html))

## 같은 실수가 나는 곳

- 총알의 `TrailRenderer`가 지난 위치에서 새 위치까지 긴 선을 긋는다. 꺼낼 때 지난 선을 지운다.
- 데미지 글자가 투명해진 채로 다시 나온다.
- 같은 총알을 풀에 두 번 넣는다. 두 곳에서 같은 총알을 꺼내 쓴다. 넣기 전에 켜져 있는지 확인한다.
