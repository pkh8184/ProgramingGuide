# 아이템 떨어뜨리기
> 적이 죽을 때 확률에 따라 아이템을 남긴다.

## 동작

아이템마다 확률을 따로 확인한다. 코인 80%, 물약 10%라면 둘 다 나오거나 아무것도 안 나올 수 있다.

## 작성 방법

```csharp file
using System;
using UnityEngine;
using Random = UnityEngine.Random;

[Serializable]
public class DropEntry
{
    public GameObject prefab;
    [Range(0f, 1f)] public float chance = 0.5f;
    public int minCount = 1;
    public int maxCount = 1;
}

public class DropTable : MonoBehaviour
{
    [SerializeField] private DropEntry[] entries;
    [SerializeField] private float spread = 0.5f;

    public void Drop()
    {
        foreach (DropEntry entry in entries)
        {
            if (Random.value > entry.chance)
            {
                continue;
            }

            int count = Random.Range(entry.minCount, entry.maxCount + 1);
            for (int i = 0; i < count; i++)
            {
                Vector2 offset = Random.insideUnitCircle * spread;
                Instantiate(entry.prefab, transform.position + (Vector3)offset, Quaternion.identity);
            }
        }
    }
}
```

`using System;`과 `using UnityEngine;`에 모두 `Random`이 있다. 셋째 줄이 어느 것을 쓸지 정한다.

적의 죽는 함수에서 `Destroy` 바로 앞에 `GetComponent<DropTable>().Drop();`을 실행한다.

## 방식 비교

| 방식 | 결과 | 쓰는 곳 |
|---|---|---|
| 따로 확인 | 여러 개 또는 0개 | 일반 적 |
| [하나 고르기](task-11.html) | 반드시 하나 | 보물 상자, 뽑기 |

## 확률 감 잡기

| 확률 | 10번 잡았을 때 하나도 안 나올 가능성 |
|---|---|
| 10% | 약 35% |
| 20% | 약 11% |
| 50% | 약 0.1% |

10%는 열 번에 한 번 꼭 나온다는 뜻이 아니다. 진행에 꼭 필요한 아이템은 확률로 주지 않는다.

## 확인

- [ ] `chance`를 1로 하면 항상 나온다.
- [ ] 여러 개가 겹치지 않고 흩어진다.

## 주의할 점

- `OnDestroy`에서 떨어뜨리지 않는다. 장면이 바뀔 때도 실행돼 오류가 난다.
- 떨어진 아이템에 없어지는 시간을 둔다. 계속 쌓이면 느려진다.
