# 과제 19: 맞은 뒤 무적 시간
> 연속으로 맞지 않게 하고 깜빡여 알려 준다.

## 만들 것

적에 닿으면 체력이 1 줄고, 1.5초 동안 깜빡이며 다시 맞지 않는다.

## 장면 준비

1. 플레이어에 `Rigidbody 2D`(Gravity Scale 0)와 `Circle Collider 2D`를 붙인다.
2. 적에 `Circle Collider 2D`를 붙이고 `Is Trigger`를 켠다. 태그 `Enemy`를 만들어 정한다.
3. 플레이어의 `Rigidbody 2D`에서 `Sleeping Mode`를 `Never Sleep`으로 한다.
4. 플레이어에 `InvincibleTask.cs`를 붙인다.

## 조건

- [ ] 적과 **계속 닿아 있으면** 1.5초마다 다시 맞는다.
- [ ] 무적이 끝나면 그림이 반드시 보이는 상태다.
- [ ] 체력이 0이 되면 플레이어를 끈다.

<details class="answer"><summary>힌트 보기</summary>

- `OnTriggerEnter2D`는 처음 닿을 때 한 번만 실행된다. 닿아 있는 동안은 `OnTriggerStay2D`다.
- 깜빡임은 코루틴에서 `SpriteRenderer.enabled`를 껐다 켠다.

관련 페이지: [충돌](collision.html), [23일: 매개변수가 있는 코루틴](fn-23.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using System.Collections;
using UnityEngine;

public class InvincibleTask : MonoBehaviour
{
    [SerializeField] private int hp = 3;
    [SerializeField] private float invincibleTime = 1.5f;
    [SerializeField] private float blinkInterval = 0.1f;

    private SpriteRenderer picture;
    private bool isInvincible;

    private void Awake()
    {
        picture = GetComponent<SpriteRenderer>();
    }

    private void OnTriggerStay2D(Collider2D other)
    {
        if (!isInvincible && other.CompareTag("Enemy"))
        {
            TakeHit();
        }
    }

    private void TakeHit()
    {
        hp--;
        Debug.Log($"체력 {hp}");
        if (hp <= 0)
        {
            gameObject.SetActive(false);
            return;
        }
        StartCoroutine(BeInvincible());
    }

    private IEnumerator BeInvincible()
    {
        isInvincible = true;
        float endTime = Time.time + invincibleTime;
        while (Time.time < endTime)
        {
            picture.enabled = !picture.enabled;
            yield return new WaitForSeconds(blinkInterval);
        }
        picture.enabled = true;
        isInvincible = false;
    }
}
```

`Never Sleep`이 아니면 가만히 있을 때 물리 계산이 쉬어 `OnTriggerStay2D`가 멈춘다.

</details>

## 더 해보기

- 맞을 때 적의 반대쪽으로 밀려나게 한다.
