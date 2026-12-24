# 버그 3: NullReferenceException
> 비어 있는 것을 사용하려고 할 때 나는 오류를 추적한다.

## 증상

가방 칸 3개를 만들고 첫 칸에 물약을 넣는다. 실행하면 아래 오류가 나오고 아무것도 출력되지 않는다.

```
NullReferenceException: Object reference not set to an instance of an object
SlotBag.Start () (at Assets/Scripts/SlotBag.cs:17)
```

## 문제 코드

`Slot`은 같은 파일에 함께 적었다.

```csharp file
using UnityEngine;

public class Slot
{
    public string itemName = "없음";
    public int amount;
}

public class SlotBag : MonoBehaviour
{
    private Slot[] slots;

    private void Start()
    {
        slots = new Slot[3];

        slots[0].itemName = "물약";
        slots[0].amount = 5;

        foreach (Slot slot in slots)
        {
            Debug.Log($"{slot.itemName} {slot.amount}");
        }
        // 목표: 물약 5, 없음 0, 없음 0
    }
}
```

## 확인하는 방법

1. Console에서 오류를 두 번 눌러 그 줄로 간다. 끝의 `:17`이 줄 번호다.
2. 그 줄에서 **점 앞에 있는 것**을 모두 적는다. 여기서는 `slots`와 `slots[0]`이다.
3. 바로 윗줄에서 하나씩 비어 있는지 출력한다. `True`가 나온 것이 원인이다.

```
Debug.Log(slots == null);
Debug.Log(slots[0] == null);
```

오류가 난 줄보다 **위**에 넣어야 실행된다.

<details class="answer"><summary>힌트 보기</summary>

- `new Slot[3]`은 칸 3개를 만든다. 그 칸 안에 `Slot`도 만들어 넣는가?
- `int[]`의 빈칸에는 0이 있다. 클래스 배열의 빈칸에는 무엇이 있는가?

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

`new Slot[3]`은 빈칸 3개만 만든다. 클래스 배열의 빈칸은 `null`이므로 칸마다 `new Slot()`을 넣어야 한다.

```csharp file
using UnityEngine;

public class Slot
{
    public string itemName = "없음";
    public int amount;
}

public class SlotBag : MonoBehaviour
{
    private Slot[] slots;

    private void Start()
    {
        slots = new Slot[3];
        for (int i = 0; i < slots.Length; i++)
        {
            slots[i] = new Slot();
        }

        slots[0].itemName = "물약";
        slots[0].amount = 5;

        foreach (Slot slot in slots)
        {
            Debug.Log($"{slot.itemName} {slot.amount}");
        }
        // 출력: 물약 5, 없음 0, 없음 0
    }
}
```

`foreach` 안에서 `slot = new Slot()`은 할 수 없다. 칸의 내용을 바꾸므로 번호가 있는 `for`를 쓴다.

</details>

## 같은 실수가 나는 곳

| 비어 있는 것 | 원인 | 고치는 방법 |
|---|---|---|
| `[SerializeField]` 변수 | Inspector에서 연결하지 않았다 | 해당 칸에 끌어다 놓는다 |
| `GetComponent` 결과 | 그 컴포넌트가 붙어 있지 않다 | 붙이거나 `TryGetComponent`로 확인한다 |
| `private List<int> items;` | `new`를 하지 않았다 | `= new List<int>()`를 적는다 |
| 이미 없앤 게임오브젝트 | `Destroy` 뒤에 사용했다 | 쓰기 전에 `== null`을 확인한다 |

Inspector를 연결하지 않은 경우는 `UnassignedReferenceException`, 없앤 것을 쓴 경우는 `MissingReferenceException`으로 나올 때도 있다.

무조건 `if (x != null)`로 감싸면 오류만 숨는다. **비어 있으면 안 되는 것**이라면 왜 비었는지를 고친다.
