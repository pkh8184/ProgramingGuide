# 오브젝트 풀
> 게임오브젝트를 없애지 않고 꺼 두었다가 다시 쓰는 방법.

## 뜻

총알을 만들고 없애는 일을 1초에 수십 번 하면 게임이 끊길 수 있다. 오브젝트 풀은 다 쓴 게임오브젝트를 **끄기만 하고 보관했다가** 필요할 때 다시 켠다.

## 작성 방법

```csharp file pool
using System.Collections.Generic;
using UnityEngine;

public class BulletPool : MonoBehaviour
{
    [SerializeField] private PooledBullet prefab;

    private readonly Queue<PooledBullet> waiting = new Queue<PooledBullet>();

    public void Shoot(Vector3 position)
    {
        PooledBullet bullet = waiting.Count > 0 ? waiting.Dequeue() : Instantiate(prefab, transform);
        bullet.transform.position = position;
        bullet.gameObject.SetActive(true);
        bullet.Begin(this);
    }

    public void Return(PooledBullet bullet)
    {
        bullet.gameObject.SetActive(false);
        waiting.Enqueue(bullet);
    }
}
```

```csharp file pool
using UnityEngine;

public class PooledBullet : MonoBehaviour
{
    [SerializeField] private float speed = 10f;
    [SerializeField] private float lifeTime = 2f;

    private BulletPool pool;
    private float timer;

    public void Begin(BulletPool owner)
    {
        pool = owner;
        timer = 0f;   // 다시 쓸 때마다 처음 상태로 되돌린다
    }

    private void Update()
    {
        transform.position += Vector3.up * speed * Time.deltaTime;
        timer += Time.deltaTime;

        if (timer >= lifeTime)
        {
            pool.Return(this);
        }
    }
}
```

`Queue`는 먼저 넣은 것을 먼저 꺼내는 묶음이다. `Enqueue`로 넣고 `Dequeue`로 꺼낸다. 쉬는 총알이 있으면 꺼내 쓰고, 없을 때만 새로 만든다.

## 써야 하는 때

| 상황 | 추천 |
|---|---|
| 적이 3초에 하나 생긴다 | `Instantiate` / `Destroy` |
| 총알이 1초에 수십 개 나온다 | 오브젝트 풀 |
| 잘 모르겠다 | 먼저 간단하게 만들고, 끊기면 바꾼다 |

Unity가 제공하는 `UnityEngine.Pool.ObjectPool`도 있다. 원리를 이해한 뒤에는 이것을 써도 된다.

## 주의할 점

- **이전 상태가 남는다.** 체력, 시간, 속도를 다시 쓸 때마다 되돌려야 한다. 풀에서 가장 많이 생기는 문제다.
- 같은 게임오브젝트를 두 번 돌려보내지 않는다. 총알 하나가 두 번 쓰이게 된다.
