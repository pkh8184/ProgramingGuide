# 과제 49: 켜졌다 꺼지는 레이저
> 미리 알리고, 켜지고, 꺼지는 순서를 반복한다.

## 만들 것

레이저가 `꺼짐 2초 → 경고 0.7초 → 켜짐 1.5초`를 반복한다. 벽에 막히고, 켜졌을 때 닿으면 체력이 줄어든다.

## 장면 준비

| 게임오브젝트 | 붙일 것 |
|---|---|
| 레이저 | 빈 게임오브젝트(크기 1, 1, 1)에 `LaserTrap.cs`. **빨간 화살표(오른쪽)** 방향으로 쏜다 |
| `Beam` | 레이저의 자식 Square. `Beam`에 연결. 콜라이더는 지운다 |
| 벽 | `Box Collider 2D`, Layer `Wall` |
| 플레이어 | `Rigidbody 2D`, `Collider 2D`, `LaserTarget.cs`, Layer `Player`, 이동 스크립트 |

`LaserTrap`의 `Hit Layers`에서 `Wall`과 `Player`를 고른다. 레이저의 시작점은 벽과 겹치지 않게 둔다. 벽 안에서 시작하면 길이가 0이 된다.

## 조건

- [ ] 경고 중에는 흐리게 보이고 피해가 없다.
- [ ] 레이저가 벽을 뚫지 않는다.
- [ ] 켜진 레이저 안에 서 있어도 체력은 1초에 한 번만 준다.

<details class="answer"><summary>힌트 보기</summary>

- 시간 순서는 코루틴, 닿았는지 확인은 `FixedUpdate`에서 한다.
- `Raycast`가 맞은 곳까지의 `distance`가 레이저의 길이다. 아무것도 맞지 않으면 최대 길이를 쓴다.
- Square는 가운데가 기준이다. 길이가 4면 위치를 2만큼 오른쪽으로 옮긴다.

관련 페이지: [코루틴](coroutine.html), [과제 19: 무적 시간](task-19.html)

</details>

<details class="answer"><summary>정답 보기</summary>

`LaserTrap.cs`

```csharp file task49
using System.Collections;
using UnityEngine;

public class LaserTrap : MonoBehaviour
{
    [SerializeField] private SpriteRenderer beam;
    [SerializeField] private LayerMask hitLayers;
    [SerializeField] private float maxLength = 10f;
    [SerializeField] private float width = 0.2f;
    [SerializeField] private float offTime = 2f;
    [SerializeField] private float warnTime = 0.7f;
    [SerializeField] private float onTime = 1.5f;

    private bool isOn;

    private IEnumerator Start()
    {
        while (true)
        {
            ShowBeam(false, 0f);
            yield return new WaitForSeconds(offTime);

            ShowBeam(false, 0.25f);
            yield return new WaitForSeconds(warnTime);

            ShowBeam(true, 1f);
            yield return new WaitForSeconds(onTime);
        }
    }

    private void FixedUpdate()
    {
        RaycastHit2D hit = Physics2D.Raycast(transform.position, transform.right, maxLength, hitLayers);
        SetLength(hit.collider != null ? hit.distance : maxLength);

        if (isOn && hit.collider != null && hit.collider.TryGetComponent(out LaserTarget target))
        {
            target.TakeHit();
        }
    }

    private void ShowBeam(bool on, float alpha)
    {
        isOn = on;
        Color color = beam.color;
        color.a = alpha;
        beam.color = color;
    }

    private void SetLength(float length)
    {
        beam.transform.localScale = new Vector3(length, width, 1f);
        beam.transform.localPosition = new Vector3(length / 2f, 0f, 0f);
    }
}
```

`LaserTarget.cs`

```csharp file task49
using UnityEngine;

public class LaserTarget : MonoBehaviour
{
    [SerializeField] private int hp = 3;
    [SerializeField] private float safeTime = 1f;

    private float nextHitTime;

    public void TakeHit()
    {
        if (hp <= 0 || Time.time < nextHitTime)
        {
            return;
        }

        nextHitTime = Time.time + safeTime;
        hp--;
        Debug.Log($"체력 {hp}");
        if (hp <= 0)
        {
            gameObject.SetActive(false);
        }
    }
}
```

`Start`의 돌려주는 자료형을 `IEnumerator`로 하면 Unity가 코루틴으로 실행한다.

`Raycast`는 선이다. 레이저의 **가운데 선**에 닿아야 맞는다. 너비까지 맞추려면 `Physics2D.BoxCast`를 쓴다.

</details>

## 더 해보기

- 레이저를 천천히 돌린다. `transform.Rotate`를 추가한다.
- 레이저 두 개의 켜지는 시각을 다르게 한다. `Start Delay` 변수를 만든다.
- 버튼을 밟는 동안 꺼지게 한다.
