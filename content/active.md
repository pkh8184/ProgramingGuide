# 켜고 끄기와 실행 순서
> 게임오브젝트를 보이거나 숨기고, Unity 함수가 실행되는 순서를 이해한다.

## 켜고 끄기

`SetActive`는 게임오브젝트를 켜거나 끈다. 꺼지면 보이지 않고, 충돌하지 않고, `Update`도 실행되지 않는다.

- **쓰는 곳**: 팝업 열고 닫기, 문 없애기, 무기 바꾸기

```csharp file
using UnityEngine;

public class DoorHide : MonoBehaviour
{
    [SerializeField] private GameObject door;

    public void Toggle()
    {
        door.SetActive(!door.activeSelf);
    }
}
```

`activeSelf`는 지금 켜져 있는지 알려 준다. `!`로 뒤집으면 켜져 있을 때 끄고, 꺼져 있을 때 켠다.

### 무엇을 끌 것인가

| 방법 | 결과 | 추천 상황 |
|---|---|---|
| `게임오브젝트.SetActive(false)` | 전부 멈춘다 | 통째로 숨길 때 |
| `컴포넌트.enabled = false` | 그 기능만 멈춘다 | 보이지만 조작은 막을 때 |
| `Destroy(게임오브젝트)` | 없어진다 | 다시 쓰지 않을 때 |

## 실행 순서

| 순서 | 함수 | 실행되는 때 |
|---|---|---|
| 1 | `Awake` | 게임오브젝트가 처음 켜질 때 한 번 |
| 2 | `OnEnable` | 켜질 때마다 |
| 3 | `Start` | 첫 `Update` 전에 한 번 |
| 4 | `FixedUpdate` | 일정한 간격마다 |
| 5 | `Update` | 프레임마다 |
| 6 | `LateUpdate` | 모든 `Update`가 끝난 뒤 |
| 7 | `OnDisable` | 꺼질 때마다 |
| 8 | `OnDestroy` | 없어질 때 한 번 |

장면에 처음부터 있는 게임오브젝트는 **모든 `Awake`가 끝난 뒤 `Start`가 실행된다.** 그래서 자기 준비는 `Awake`, 다른 게임오브젝트와의 연결은 `Start`에서 한다. 서로 다른 스크립트의 `Awake`끼리는 순서를 믿지 않는다.

```csharp file
using UnityEngine;

public class OrderExample : MonoBehaviour
{
    private void Awake()
    {
        Debug.Log("1. Awake");
    }

    private void OnEnable()
    {
        Debug.Log("2. OnEnable");
    }

    private void Start()
    {
        Debug.Log("3. Start");
    }

    private void OnDisable()
    {
        Debug.Log("꺼짐");
    }

    private void OnDestroy()
    {
        Debug.Log("없어짐");
    }
}
```

## 주의할 점

- 꺼진 게임오브젝트의 스크립트는 자기 자신을 켤 수 없다. `Update`가 실행되지 않기 때문이다. **켜는 스크립트는 다른 곳에 둔다.**
- `GameObject.FindWithTag`는 꺼진 게임오브젝트를 찾지 못한다.
