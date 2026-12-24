# 조합 3: 스크립트끼리 연결
> 한 스크립트에서 다른 스크립트의 함수를 호출하는 방법.

## 만들 기능

버튼 역할의 스크립트가 문 역할의 스크립트에게 "열어라"라고 요청한다.

## 완성 코드

파일 두 개를 만든다.

```csharp file door
using UnityEngine;

public class Door : MonoBehaviour
{
    private bool isOpen;

    public void Open()
    {
        if (isOpen)
        {
            return;
        }

        isOpen = true;
        Debug.Log("문이 열렸다");
    }
}
```

```csharp file door
using UnityEngine;
using UnityEngine.InputSystem;

public class DoorSwitch : MonoBehaviour
{
    [SerializeField] private Door door;

    private void Update()
    {
        if (Keyboard.current.eKey.wasPressedThisFrame)
        {
            door.Open();
        }
    }
}
```

## 연결 순서

1. 빈 게임오브젝트 두 개를 만들고 `Door`와 `DoorSwitch`를 각각 붙인다.
2. `DoorSwitch`가 붙은 게임오브젝트를 선택한다.
3. Inspector의 `Door` 항목에 `Door`가 붙은 게임오브젝트를 끌어다 놓는다.
4. 실행하고 E를 누른다.

## 역할 나누기

- `DoorSwitch`는 **언제** 열지 정한다.
- `Door`는 **어떻게** 열지 정한다.

나중에 문이 열리는 방식을 바꿔도 `DoorSwitch`는 고치지 않아도 된다. `isOpen`은 `private`이고 `Open`만 `public`이므로 다른 스크립트가 문의 상태를 마음대로 바꿀 수 없다.

| 다른 스크립트를 찾는 방법 | 쓰는 때 |
|---|---|
| `[SerializeField]`로 연결 | 둘 다 처음부터 장면에 있을 때. 가장 먼저 고려한다 |
| `GetComponent<이름>()` | 같은 게임오브젝트에 붙어 있을 때 |
| `GameObject.FindWithTag("태그")` | 실행 중에 만들어진 게임오브젝트가 장면의 게임오브젝트를 찾을 때 |

## 직접 해보기

`Door`에 `Close`를 추가하고, `DoorSwitch`에서 Q를 누르면 닫히게 한다.
