# 터치와 화면
> 손가락 입력을 받고, 휴대폰마다 다른 화면에 맞춘다.

## 입력 방법 비교

| 방법 | 마우스 | 터치 | 여러 손가락 | 추천 |
|---|---|---|---|---|
| `Pointer.current` | 됨 | 됨 | 안 됨 | 누르기, 끌기 |
| `Touchscreen.current` | 안 됨 | 됨 | 됨 | 터치만 확인할 때 |
| `EnhancedTouch` | 안 됨 | 됨 | 됨 | 두 손가락 확대 |
| UI 버튼 | 됨 | 됨 | 됨 | 메뉴, 공격 버튼 |

## 누르기

`Pointer.current`는 마우스와 터치를 같은 코드로 다룬다. 편집기에서도 시험할 수 있다.

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;

public class TapExample : MonoBehaviour
{
    private void Update()
    {
        if (Pointer.current == null || !Pointer.current.press.wasPressedThisFrame)
        {
            return;
        }

        Vector2 screen = Pointer.current.position.ReadValue();
        Vector2 world = Camera.main.ScreenToWorldPoint(screen);
        transform.position = world;
    }
}
```

## 밀기 (스와이프)

누른 곳과 뗀 곳의 차이로 방향을 구한다.

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;

public class SwipeExample : MonoBehaviour
{
    [SerializeField] private float minDistance = 100f;

    private Vector2 startPoint;

    private void Update()
    {
        if (Pointer.current == null)
        {
            return;
        }

        Vector2 point = Pointer.current.position.ReadValue();

        if (Pointer.current.press.wasPressedThisFrame)
        {
            startPoint = point;
        }
        if (Pointer.current.press.wasReleasedThisFrame)
        {
            Check(point - startPoint);
        }
    }

    private void Check(Vector2 move)
    {
        if (move.magnitude < minDistance)
        {
            Debug.Log("짧게 누름");
        }
        else if (Mathf.Abs(move.x) > Mathf.Abs(move.y))
        {
            Debug.Log(move.x > 0f ? "오른쪽" : "왼쪽");
        }
        else
        {
            Debug.Log(move.y > 0f ? "위" : "아래");
        }
    }
}
```

## 두 손가락 확대

```csharp file
using UnityEngine;
using UnityEngine.InputSystem.EnhancedTouch;
using Touch = UnityEngine.InputSystem.EnhancedTouch.Touch;

public class PinchExample : MonoBehaviour
{
    [SerializeField] private Camera view;
    [SerializeField] private float speed = 0.01f;

    private void OnEnable()
    {
        EnhancedTouchSupport.Enable();
    }

    private void OnDisable()
    {
        EnhancedTouchSupport.Disable();
    }

    private void Update()
    {
        if (Touch.activeTouches.Count < 2)
        {
            return;
        }

        Touch a = Touch.activeTouches[0];
        Touch b = Touch.activeTouches[1];
        float now = Vector2.Distance(a.screenPosition, b.screenPosition);
        float before = Vector2.Distance(a.screenPosition - a.delta, b.screenPosition - b.delta);
        view.orthographicSize = Mathf.Clamp(view.orthographicSize - (now - before) * speed, 3f, 10f);
    }
}
```

같은 이름의 `Touch`가 두 곳에 있어 세 번째 `using`으로 어느 쪽인지 정한다.

## UI 위를 눌렀는지 확인

버튼을 눌렀는데 뒤의 게임까지 반응하면 아래처럼 막는다.

```csharp file
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.InputSystem;

public class IgnoreUi : MonoBehaviour
{
    private void Update()
    {
        if (Pointer.current == null || !Pointer.current.press.wasPressedThisFrame)
        {
            return;
        }
        if (EventSystem.current.IsPointerOverGameObject())
        {
            return;   // UI를 눌렀다
        }
        Debug.Log("게임 화면을 누름");
    }
}
```

## 화면 방향

**Player > Resolution and Presentation > Default Orientation**에서 고른다.

| 값 | 쓰는 게임 |
|---|---|
| Portrait | 한 손으로 하는 게임, 퍼즐 |
| Landscape Left | 점프 게임, 조이스틱 게임 |
| Auto Rotation | 둘 다 지원할 때. UI를 두 가지로 확인해야 한다 |

## 화면 비율에 맞추기

세로 화면은 폭이 좁을수록 양옆이 잘린다. 가로 폭을 기준으로 카메라 크기를 정하면 항상 같은 폭이 보인다.

```csharp file
using UnityEngine;

public class FitWidth : MonoBehaviour
{
    [SerializeField] private Camera view;
    [SerializeField] private float width = 10f;   // 항상 보여야 하는 가로 길이

    private void Start()
    {
        view.orthographicSize = width / view.aspect / 2f;
    }
}
```

노치에 가리지 않게 하는 방법은 [UI 배치](ui-layout.html)의 `SafeArea`를 쓴다.

## 화면 키보드

`TMP_InputField`를 누르면 키보드가 자동으로 뜬다. 입력칸은 가려지지 않게 화면 위쪽에 둔다.

## 주의할 점

- `Keyboard.current`, `Mouse.current`는 휴대폰에서 `null`일 수 있다. 쓰기 전에 확인한다.
- Game 창 위쪽에서 비율을 바꿔 가며 확인한다. **Window > General > Device Simulator**는 노치까지 보여 준다.
