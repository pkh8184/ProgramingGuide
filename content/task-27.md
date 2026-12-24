# 과제 27: 손가락으로 끌어 움직이기
> 터치와 마우스를 같은 코드로 다룬다.

## 만들 것

화면의 어디를 눌러도, 손가락이 움직인 만큼 플레이어가 움직인다.

## 장면 준비

1. `Player`에 `DragMoveTask.cs`를 붙인다. 과제 15의 스크립트는 끈다.
2. 휴대폰이 없으면 마우스로 확인한다.

## 조건

- [ ] 누르는 순간 플레이어가 손가락으로 **순간 이동하지 않는다.**
- [ ] 마우스와 터치 모두 된다.
- [ ] 화면 밖으로 나가지 않는다.

손가락 바로 밑이 아니라서 플레이어가 가려지지 않는다. 휴대폰 슈팅 게임에서 많이 쓴다.

<details class="answer"><summary>힌트 보기</summary>

- `Pointer.current`는 마우스와 터치를 함께 다룬다.
- 누른 순간의 손가락 위치를 기억한다. 다음 프레임부터 `지금 - 이전`만큼 움직이고, 이전 위치를 새로 바꾼다.

관련 페이지: [터치와 화면](app-touch.html), [과제 15: 화면 밖으로 나가지 않기](task-15.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;

public class DragMoveTask : MonoBehaviour
{
    [SerializeField] private float bodySize = 0.5f;

    private Camera mainCamera;
    private Vector2 lastPoint;

    private void Awake()
    {
        mainCamera = Camera.main;
    }

    private void Update()
    {
        if (Pointer.current == null || !Pointer.current.press.isPressed)
        {
            return;
        }

        Vector2 point = GetPoint();
        if (!Pointer.current.press.wasPressedThisFrame)
        {
            Move(point - lastPoint);
        }
        lastPoint = point;
    }

    private Vector2 GetPoint()
    {
        Vector2 screen = Pointer.current.position.ReadValue();
        return mainCamera.ScreenToWorldPoint(screen);
    }

    private void Move(Vector2 distance)
    {
        float halfHeight = mainCamera.orthographicSize - bodySize;
        float halfWidth = mainCamera.orthographicSize * mainCamera.aspect - bodySize;

        Vector3 position = transform.position + (Vector3)distance;
        position.x = Mathf.Clamp(position.x, -halfWidth, halfWidth);
        position.y = Mathf.Clamp(position.y, -halfHeight, halfHeight);
        transform.position = position;
    }
}
```

</details>

## 더 해보기

- 움직이는 양에 `sensitivity`를 곱해 감도를 조절한다.
- 과제 21의 피하기 게임에 붙여 휴대폰용으로 만든다.
