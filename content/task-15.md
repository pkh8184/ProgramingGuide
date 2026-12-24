# 과제 15: 화면 밖으로 나가지 않기
> 키보드로 움직이되 화면 끝에서 멈춘다.

## 만들 것

WASD로 움직이는 플레이어다. 화면 가장자리에서 몸이 잘리지 않고 멈춘다.

## 장면 준비

1. `2D Object > Sprites > Circle`을 만들고 이름을 `Player`로 한다.
2. 스크립트 `ScreenMoveTask.cs`를 만들어 붙인다.
3. 카메라의 `Projection`이 `Orthographic`인지 확인한다.

## 조건

- [ ] 대각선으로 움직여도 더 빨라지지 않는다.
- [ ] 프레임 수와 관계없이 빠르기가 같다.
- [ ] Game 화면의 크기를 바꿔도 그 화면의 끝에서 멈춘다.
- [ ] 빠르기와 몸 크기는 Inspector에서 바꾼다.

<details class="answer"><summary>힌트 보기</summary>

- 카메라 가운데에서 위쪽 끝까지가 `orthographicSize`다. 오른쪽 끝까지는 여기에 `aspect`를 곱한다.
- 먼저 움직인 위치를 구하고, `Mathf.Clamp`로 가둔 뒤 넣는다.

관련 페이지: [이동](movement.html), [카메라](camera.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;

public class ScreenMoveTask : MonoBehaviour
{
    [SerializeField] private float speed = 6f;
    [SerializeField] private float bodySize = 0.5f;

    private Camera mainCamera;

    private void Awake()
    {
        mainCamera = Camera.main;
    }

    private void Update()
    {
        Vector3 next = transform.position + (Vector3)ReadMove() * speed * Time.deltaTime;
        transform.position = KeepInside(next);
    }

    private Vector2 ReadMove()
    {
        Vector2 move = Vector2.zero;
        if (Keyboard.current.wKey.isPressed) move.y += 1f;
        if (Keyboard.current.sKey.isPressed) move.y -= 1f;
        if (Keyboard.current.dKey.isPressed) move.x += 1f;
        if (Keyboard.current.aKey.isPressed) move.x -= 1f;
        return move.normalized;
    }

    private Vector3 KeepInside(Vector3 position)
    {
        Vector3 center = mainCamera.transform.position;
        float halfHeight = mainCamera.orthographicSize - bodySize;
        float halfWidth = mainCamera.orthographicSize * mainCamera.aspect - bodySize;

        position.x = Mathf.Clamp(position.x, center.x - halfWidth, center.x + halfWidth);
        position.y = Mathf.Clamp(position.y, center.y - halfHeight, center.y + halfHeight);
        return position;
    }
}
```

</details>

## 더 해보기

- 오른쪽으로 나가면 왼쪽에서 나오게 바꾼다.
