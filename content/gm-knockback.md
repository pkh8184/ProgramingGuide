# 밀려나기와 잠깐 멈춤
> 맞았을 때 뒤로 밀리고 화면이 잠깐 멈춰 충격을 준다.

## 동작

맞은 대상은 공격한 쪽의 반대로 0.2초 동안 밀린다. 동시에 게임이 0.05초 멈춘다. 이 멈춤을 **히트스톱**이라고 한다.

## 작성 방법

`Knockback.cs`: 맞는 쪽에 붙인다.

```csharp file knockback
using System.Collections;
using UnityEngine;

public class Knockback : MonoBehaviour
{
    [SerializeField] private float power = 8f;
    [SerializeField] private float time = 0.2f;

    private Rigidbody2D body;
    private Coroutine running;

    public bool IsPushed { get; private set; }

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
    }

    public void Push(Vector2 attackerPosition)
    {
        if (running != null)
        {
            StopCoroutine(running);
        }
        Vector2 way = ((Vector2)transform.position - attackerPosition).normalized;
        running = StartCoroutine(PushRoutine(way));
    }

    private IEnumerator PushRoutine(Vector2 way)
    {
        IsPushed = true;
        body.linearVelocity = way * power;
        yield return new WaitForSeconds(time);
        body.linearVelocity = Vector2.zero;
        IsPushed = false;
    }
}
```

`HitStop.cs`: 장면에 하나만 둔다.

```csharp file knockback
using System.Collections;
using UnityEngine;

public class HitStop : MonoBehaviour
{
    private bool isStopped;

    public void Play(float seconds = 0.05f)
    {
        if (!isStopped && Time.timeScale > 0f)
        {
            StartCoroutine(StopRoutine(seconds));
        }
    }

    private IEnumerator StopRoutine(float seconds)
    {
        isStopped = true;
        Time.timeScale = 0f;
        yield return new WaitForSecondsRealtime(seconds);
        Time.timeScale = 1f;
        isStopped = false;
    }
}
```

`WaitForSecondsRealtime`은 게임 시간이 멈춰도 흐른다. `WaitForSeconds`를 쓰면 영원히 멈춘다.

이동 스크립트는 밀리는 동안 쉬어야 한다.

```csharp file knockback
using UnityEngine;

public class PushableEnemy : MonoBehaviour
{
    [SerializeField] private Transform target;
    [SerializeField] private float speed = 2f;

    private Rigidbody2D body;
    private Knockback knockback;

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
        knockback = GetComponent<Knockback>();
    }

    private void FixedUpdate()
    {
        if (knockback.IsPushed || target == null)
        {
            return;
        }
        Vector2 way = (target.position - transform.position).normalized;
        body.linearVelocity = way * speed;
    }
}
```

맞은 순간에 `knockback.Push(공격한 위치)`와 `hitStop.Play()`를 실행한다.

## 숫자 정하기

| 공격 | 밀리는 힘 | 멈춤 |
|---|---|---|
| 약한 공격 | 4 | 0.03초 |
| 강한 공격 | 8 | 0.06초 |
| 마지막 일격 | 12 | 0.12초 |

## 확인

- [ ] 어느 쪽에서 때려도 반대로 밀린다.
- [ ] 연속으로 때려도 게임이 멈춘 채로 남지 않는다.

## 주의할 점

- 일시정지도 `timeScale`을 쓴다. 멈춤 도중에 메뉴를 열면 0.05초 뒤 게임이 다시 흐른다. 메뉴를 여는 동안에는 입력을 받지 않게 한다.
- 총알처럼 자주 맞는 공격에는 멈춤을 넣지 않는다. 게임이 끊겨 보인다.
