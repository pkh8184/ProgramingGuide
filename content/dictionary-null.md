# Dictionary와 빈 값 처리
> 이름으로 데이터를 찾는 묶음과, 없는 값을 안전하게 다루는 방법.

## Dictionary

`Dictionary`는 **키(이름표)와 값의 짝**을 모은 묶음이다. 순서가 아니라 키로 찾는다.

- **쓰는 곳**: 아이템 이름으로 개수 찾기, 번호로 몬스터 정보 찾기

```csharp file
using System.Collections.Generic;
using UnityEngine;

public class Bag : MonoBehaviour
{
    private Dictionary<string, int> counts = new Dictionary<string, int>();

    private void Start()
    {
        AddItem("포션");
        AddItem("포션");
        Debug.Log(GetCount("포션"));   // 2
        Debug.Log(GetCount("폭탄"));   // 0
    }

    private void AddItem(string item)
    {
        counts[item] = GetCount(item) + 1;
    }

    private int GetCount(string item)
    {
        if (counts.TryGetValue(item, out int count))
        {
            return count;
        }
        return 0;
    }
}
```

없는 키를 `counts["폭탄"]`으로 꺼내면 오류가 난다. `TryGetValue`는 있으면 참을 돌려주고 값을 `count`에 담는다.

### 무엇을 고를까

| 하려는 일 | 추천 |
|---|---|
| 순서대로 보여 주기 | `List` |
| 이름이나 번호로 찾기 | `Dictionary` |
| 들어 있는지만 확인하기 (중복 없음) | `HashSet` |
| 개수가 고정됨 | 배열 |

## 빈 값 (null)

`null`은 비어 있음을 뜻한다. 비어 있는 것의 값이나 함수를 쓰면 게임이 그 함수에서 멈추고 오류가 난다. 초급에서 가장 자주 만나는 오류다.

```csharp file
using UnityEngine;

public class NullCheck : MonoBehaviour
{
    [SerializeField] private AudioSource sound;

    private void Start()
    {
        if (sound == null)
        {
            Debug.LogWarning("소리가 연결되지 않았다", this);
            return;
        }
        sound.Play();
    }
}
```

`Debug.LogWarning`에 `this`를 함께 넣으면 Console의 문구를 눌렀을 때 문제가 있는 물체가 Hierarchy에서 표시된다.

### 확인하는 기준

- **없어도 되는 것**(소리, 효과): 확인하고 건너뛴다.
- **반드시 있어야 하는 것**(플레이어, GameManager): 확인해서 숨기지 않는다. 오류가 나게 두어야 연결을 빠뜨린 것을 바로 안다.

## 주의할 점

Unity의 물체와 컴포넌트에는 `?.`를 쓰지 않고 `== null`로 확인한다. `Destroy`한 물체는 `?.`로는 비어 있는 것으로 처리되지 않아 오류가 날 수 있다.
