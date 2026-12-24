# 과제 45: 부서지는 상자
> 맞을수록 그림이 바뀌고, 부서지면 아이템이 나온다.

## 만들 것

상자를 세 번 누르면 부서진다. 금이 간 그림으로 두 번 바뀌고, 50% 확률로 코인이 나온다.

## 장면 준비

| 게임오브젝트 | 붙일 것 |
|---|---|
| 상자 | `Sprite Renderer`, `Box Collider 2D`, `Crate.cs` |
| 빈 게임오브젝트 | `ClickHitter.cs`. 누른 곳의 상자를 때린다 |
| 코인 프리팹 | 보이기만 하면 된다 |
| 조각 프리팹 | `Particle System`. `Play On Awake`를 켜고 `Stop Action`을 `Destroy`로 한다 |

그림이 없으면 원, 사각형, 삼각형 그림 세 개로 시험한다.

## 조건

- [ ] 그림 배열의 첫 칸은 멀쩡한 상자, 마지막 칸은 가장 많이 부서진 상자다.
- [ ] 체력을 6으로 바꿔도 그림 세 개가 고르게 쓰인다.
- [ ] 부서진 뒤에는 다시 맞지 않는다.
- [ ] 때리는 쪽은 상자의 그림이나 아이템을 모른다.

<details class="answer"><summary>힌트 보기</summary>

- 잃은 체력의 비율로 그림 번호를 정한다. `잃은 체력 × 그림 수 / 최대 체력`
- `Random.value`는 0부터 1까지의 값이다. 0.5보다 작으면 50%다.

관련 페이지: [아이템 떨어뜨리기](gm-drop.html), [근접 공격](gm-melee.html)

</details>

<details class="answer"><summary>정답 보기</summary>

`Crate.cs`

```csharp file task45
using UnityEngine;

public class Crate : MonoBehaviour
{
    [SerializeField] private int maxHp = 3;
    [SerializeField] private Sprite[] stateSprites;
    [SerializeField] private GameObject dropPrefab;
    [SerializeField, Range(0f, 1f)] private float dropChance = 0.5f;
    [SerializeField] private GameObject breakEffect;

    private SpriteRenderer view;
    private int hp;

    private void Awake()
    {
        view = GetComponent<SpriteRenderer>();
        hp = maxHp;
        ShowState();
    }

    public void TakeDamage(int damage)
    {
        if (hp <= 0)
        {
            return;
        }

        hp -= damage;
        if (hp <= 0)
        {
            Break();
        }
        else
        {
            ShowState();
        }
    }

    private void ShowState()
    {
        int index = (maxHp - hp) * stateSprites.Length / maxHp;
        view.sprite = stateSprites[index];
    }

    private void Break()
    {
        Instantiate(breakEffect, transform.position, Quaternion.identity);
        if (Random.value < dropChance)
        {
            Instantiate(dropPrefab, transform.position, Quaternion.identity);
        }
        Destroy(gameObject);
    }
}
```

`ClickHitter.cs`

```csharp file task45
using UnityEngine;
using UnityEngine.InputSystem;

public class ClickHitter : MonoBehaviour
{
    private Camera mainCamera;

    private void Awake()
    {
        mainCamera = Camera.main;
    }

    private void Update()
    {
        if (Pointer.current == null || !Pointer.current.press.wasPressedThisFrame)
        {
            return;
        }

        Vector2 point = mainCamera.ScreenToWorldPoint(Pointer.current.position.ReadValue());
        Collider2D found = Physics2D.OverlapPoint(point);
        if (found != null && found.TryGetComponent(out Crate crate))
        {
            crate.TakeDamage(1);
        }
    }
}
```

| 체력(최대 3) | 계산 | 그림 |
|---|---|---|
| 3 | 0 × 3 / 3 | 0번 |
| 2 | 1 × 3 / 3 | 1번 |
| 1 | 2 × 3 / 3 | 2번 |

체력이 0이면 3번이 되어 배열을 벗어난다. 그래서 0일 때는 그림을 바꾸지 않고 바로 부순다.

</details>

## 더 해보기

- 맞을 때 상자가 잠깐 커졌다 돌아온다. [손맛 살리기](gm-juice.html)의 `Punch`를 쓴다.
- 폭발 상자를 만든다. 부서지면 주변 상자에도 피해를 준다.
- 상자, 적, 문을 모두 때릴 수 있게 [인터페이스](pt-02.html)로 바꾼다.
