# 아이템 끌어당기기
> 가까이 가면 아이템이 플레이어에게 날아온다.

## 동작

플레이어가 2.5칸 안에 들어오면 아이템이 점점 빠르게 날아온다. 한번 끌리기 시작하면 멀어져도 계속 온다.

## 작성 방법

아이템 프리팹에 붙인다.

```csharp file
using UnityEngine;

public class MagnetItem : MonoBehaviour
{
    [SerializeField] private float range = 2.5f;
    [SerializeField] private float acceleration = 30f;
    [SerializeField] private int gold = 1;

    private Transform player;
    private float speed;
    private bool isPulled;

    private void Start()
    {
        GameObject found = GameObject.FindWithTag("Player");
        if (found != null)
        {
            player = found.transform;
        }
    }

    private void Update()
    {
        if (player == null)
        {
            return;
        }

        float distance = Vector2.Distance(transform.position, player.position);
        if (!isPulled && distance > range)
        {
            return;
        }

        isPulled = true;
        speed += acceleration * Time.deltaTime;
        transform.position = Vector3.MoveTowards(transform.position, player.position, speed * Time.deltaTime);

        if (distance < 0.2f)
        {
            Debug.Log($"골드 +{gold}");
            Destroy(gameObject);
        }
    }
}
```

일정한 빠르기보다 점점 빨라지는 쪽이 빨려 드는 느낌을 준다.

플레이어의 태그가 `Player`인지 확인한다.

## 숫자 정하기

| 상황 | `range` |
|---|---|
| 기본 | 1.5~2.5 |
| 자석 강화를 얻음 | 5 |
| 웨이브가 끝나 모두 모으기 | 100 |

## 확인

- [ ] 플레이어가 도망가도 결국 따라잡는다.
- [ ] 플레이어가 죽어도 오류가 나지 않는다.

## 주의할 점

- 아이템이 수백 개면 만들 때마다 `FindWithTag`를 하지 않는다. 만드는 쪽에서 [Setup으로 넘긴다](fn-26.html).
- 충돌로도 얻게 만들었다면 두 번 얻지 않는지 확인한다.
