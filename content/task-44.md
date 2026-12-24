# 과제 44: 자석 아이템과 남은 시간
> 5초 동안 주변 코인을 끌어온다.

## 만들 것

자석을 얻으면 5초 동안 4칸 안의 코인이 날아온다. 화면에는 남은 시간 막대가 보인다.

## 장면 준비

| 게임오브젝트 | 붙일 것 |
|---|---|
| 플레이어(태그 `Player`) | `Rigidbody 2D`(Gravity Scale 0), `Collider 2D`, 이동 스크립트, `MagnetPower.cs` |
| 자석 | `Collider 2D`(Is Trigger), `MagnetPickup.cs` |
| 코인 여러 개 | `Collider 2D`(Is Trigger), `PulledCoin.cs` |
| 막대 | `Image`(Filled, Horizontal). 부모는 빈 UI `MagnetBar` |

`MagnetBarView.cs`는 **항상 켜져 있는** Canvas에 붙이고 `MagnetBar`와 Image를 연결한다. 이동은 [과제 20](task-20.html)의 `PhysicsMove`를 쓴다.

## 조건

- [ ] 자석이 없으면 코인은 제자리에 있고, 직접 닿으면 얻는다.
- [ ] 자석을 또 얻으면 시간이 더해지지 않고 다시 5초가 된다.
- [ ] 시간이 끝나면 막대가 사라진다.
- [ ] 끌려오던 코인은 시간이 끝나도 계속 온다.

<details class="answer"><summary>힌트 보기</summary>

- 남은 시간은 플레이어 한 곳에만 둔다. 코인과 막대는 그 값을 읽기만 한다.
- 코인마다 `isPulled`를 둔다. 한번 켜지면 끄지 않는다.

관련 페이지: [아이템 끌어당기기](gm-magnet.html), [프로퍼티](property.html)

</details>

<details class="answer"><summary>정답 보기</summary>

`MagnetPower.cs`

```csharp file task44
using UnityEngine;

public class MagnetPower : MonoBehaviour
{
    [SerializeField] private float duration = 5f;
    [SerializeField] private float range = 4f;

    private float left;

    public float LeftRate => left / duration;

    private void Update()
    {
        left = Mathf.Max(left - Time.deltaTime, 0f);
    }

    public void TurnOn()
    {
        left = duration;
    }

    public bool CanPull(Vector2 point)
    {
        return left > 0f && Vector2.Distance(transform.position, point) <= range;
    }
}
```

`MagnetPickup.cs`

```csharp file task44
using UnityEngine;

public class MagnetPickup : MonoBehaviour
{
    private void OnTriggerEnter2D(Collider2D other)
    {
        if (other.TryGetComponent(out MagnetPower magnet))
        {
            magnet.TurnOn();
            Destroy(gameObject);
        }
    }
}
```

`PulledCoin.cs`

```csharp file task44
using UnityEngine;

public class PulledCoin : MonoBehaviour
{
    [SerializeField] private float pullSpeed = 12f;

    private MagnetPower magnet;
    private bool isPulled;

    private void Start()
    {
        GameObject player = GameObject.FindWithTag("Player");
        if (player != null)
        {
            magnet = player.GetComponent<MagnetPower>();
        }
    }

    private void Update()
    {
        if (magnet == null)
        {
            return;
        }

        isPulled |= magnet.CanPull(transform.position);
        if (isPulled)
        {
            transform.position = Vector3.MoveTowards(
                transform.position, magnet.transform.position, pullSpeed * Time.deltaTime);
        }
    }

    private void OnTriggerEnter2D(Collider2D other)
    {
        if (other.CompareTag("Player"))
        {
            Debug.Log("코인 +1");
            Destroy(gameObject);
        }
    }
}
```

`MagnetBarView.cs`

```csharp file task44
using UnityEngine;
using UnityEngine.UI;

public class MagnetBarView : MonoBehaviour
{
    [SerializeField] private MagnetPower magnet;
    [SerializeField] private GameObject bar;
    [SerializeField] private Image fill;

    private void Update()
    {
        float rate = magnet.LeftRate;
        fill.fillAmount = rate;
        if (bar.activeSelf != rate > 0f)
        {
            bar.SetActive(rate > 0f);
        }
    }
}
```

`isPulled |= 조건`은 한 번이라도 참이면 계속 참으로 둔다는 뜻이다. 끌어당기는 속도는 플레이어보다 빨라야 따라잡는다.

</details>

## 더 해보기

- 1초 남았을 때 막대를 깜빡인다.
- 무적, 점수 두 배도 같은 막대로 보여 준다. 남은 시간을 관리하는 부분을 어떻게 함께 쓸지 생각한다.
