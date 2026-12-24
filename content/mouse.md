# 마우스와 클릭
> 마우스 위치를 게임 안의 위치로 바꾸고, 게임오브젝트를 클릭한다.

## 화면 위치와 게임 위치

마우스 위치는 화면의 점(픽셀) 단위다. 게임오브젝트의 위치와 단위가 달라서 바꿔야 한다.

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;

public class MouseAim : MonoBehaviour
{
    private Camera mainCamera;

    private void Awake()
    {
        mainCamera = Camera.main;
    }

    private void Update()
    {
        Vector2 screen = Mouse.current.position.ReadValue();
        Vector2 world = mainCamera.ScreenToWorldPoint(screen);

        // 게임오브젝트의 오른쪽이 마우스를 향하게 돌린다
        transform.right = world - (Vector2)transform.position;

        if (Mouse.current.leftButton.wasPressedThisFrame)
        {
            Collider2D hit = Physics2D.OverlapPoint(world);

            if (hit != null)
            {
                Debug.Log("클릭: " + hit.name);
            }
        }
    }
}
```

| 부분 | 하는 일 |
|---|---|
| `Camera.main` | `MainCamera` 태그가 붙은 카메라 |
| `ReadValue()` | 지금 입력값을 읽는다 |
| `ScreenToWorldPoint` | 화면 위치를 게임 위치로 바꾼다 |
| `(Vector2)` | 자료형을 바꾼다. z를 버리고 x, y만 쓴다 |
| `OverlapPoint` | 그 위치에 있는 Collider를 찾는다. 없으면 비어 있다 |

## 클릭 방법 비교

| 방법 | 추천 상황 |
|---|---|
| `OverlapPoint` | 게임 안의 2D 게임오브젝트 |
| [Button](ui-button.html) | 화면 버튼 |
| `IPointerClickHandler` | [직접 만든 UI](ui-custom.html) |

## 주의할 점

- 클릭할 게임오브젝트에 Collider 2D가 있어야 한다.
- UI 버튼을 눌렀을 때 뒤의 게임오브젝트까지 클릭되면 `EventSystem.current.IsPointerOverGameObject()`가 참일 때 건너뛴다.
