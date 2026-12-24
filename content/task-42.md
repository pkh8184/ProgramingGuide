# 과제 42: 누른 곳에 나타나는 조이스틱
> 화면 왼쪽 어디를 눌러도 그 자리에서 조작한다.

## 만들 것

[커스텀 UI](ui-custom.html)의 조이스틱은 자리가 고정이다. 이번에는 **누른 곳에 나타나고**, 떼면 사라지게 한다.

## 장면 준비

| UI | 설정 |
|---|---|
| `TouchArea` | 화면 왼쪽 절반을 덮는 `Image`. 투명도 0. `FloatingStick.cs`를 붙인다 |
| `Base` | `TouchArea`의 자식 원 그림. 크기 200, 앵커 가운데. `Canvas Group`을 붙인다 |
| `Handle` | `Base`의 자식 원 그림. 크기 80, 앵커 가운데 |

`Base`와 `Handle`은 `Raycast Target`을 끈다. `TouchArea`의 피벗은 (0.5, 0.5)로 둔다.

플레이어에는 `Rigidbody 2D`(Gravity Scale 0, Freeze Rotation Z)와 `StickMove.cs`를 붙인다.

## 조건

- [ ] 누르기 전과 뗀 뒤에는 조이스틱이 보이지 않는다.
- [ ] 살짝 밀면 천천히, 끝까지 밀면 빠르게 움직인다.
- [ ] 손가락이 원 밖으로 나가도 손잡이는 원 안에 있다.
- [ ] 다른 손가락으로 오른쪽 버튼을 눌러도 조작이 끊기지 않는다.

<details class="answer"><summary>힌트 보기</summary>

- 화면의 점을 UI 안의 좌표로 바꾸는 함수를 하나 만들고, 누를 때와 끌 때 함께 쓴다.
- 방향은 `(지금 점 - 처음 누른 점) / 반지름`이다. 길이가 1을 넘지 않게 자른다.
- UI 이벤트는 손가락마다 따로 오므로 네 번째 조건은 따로 처리할 것이 없다.

</details>

<details class="answer"><summary>정답 보기</summary>

`FloatingStick.cs`

```csharp file task42
using UnityEngine;
using UnityEngine.EventSystems;

public class FloatingStick : MonoBehaviour, IPointerDownHandler, IDragHandler, IPointerUpHandler
{
    [SerializeField] private RectTransform stickBase;
    [SerializeField] private RectTransform handle;
    [SerializeField] private float radius = 100f;

    private RectTransform area;
    private CanvasGroup baseGroup;
    private Vector2 startPoint;

    public Vector2 Direction { get; private set; }

    private void Awake()
    {
        area = GetComponent<RectTransform>();
        baseGroup = stickBase.GetComponent<CanvasGroup>();
        baseGroup.alpha = 0f;
    }

    private void OnDisable()
    {
        Release();
    }

    public void OnPointerDown(PointerEventData eventData)
    {
        startPoint = GetLocalPoint(eventData);
        stickBase.anchoredPosition = startPoint;
        baseGroup.alpha = 1f;
        MoveHandle(Vector2.zero);
    }

    public void OnDrag(PointerEventData eventData)
    {
        MoveHandle(GetLocalPoint(eventData) - startPoint);
    }

    public void OnPointerUp(PointerEventData eventData)
    {
        Release();
    }

    private void Release()
    {
        MoveHandle(Vector2.zero);
        baseGroup.alpha = 0f;
    }

    private void MoveHandle(Vector2 offset)
    {
        Vector2 clamped = Vector2.ClampMagnitude(offset, radius);
        handle.anchoredPosition = clamped;
        Direction = clamped / radius;
    }

    private Vector2 GetLocalPoint(PointerEventData eventData)
    {
        RectTransformUtility.ScreenPointToLocalPointInRectangle(
            area, eventData.position, eventData.pressEventCamera, out Vector2 local);
        return local;
    }
}
```

`StickMove.cs`

```csharp file task42
using UnityEngine;

public class StickMove : MonoBehaviour
{
    [SerializeField] private FloatingStick stick;
    [SerializeField] private float speed = 5f;

    private Rigidbody2D body;

    private void Awake()
    {
        body = GetComponent<Rigidbody2D>();
    }

    private void FixedUpdate()
    {
        body.linearVelocity = stick.Direction * speed;
    }
}
```

누른 채 팝업이 열려 UI가 꺼지면 `OnPointerUp`이 오지 않을 수 있다. `OnDisable`에서 한 번 더 놓는다.

보이고 숨기는 일은 `Canvas Group`의 `alpha`로 한다. 부모가 꺼지는 도중에 자식을 `SetActive`로 끄면 오류가 날 수 있다.

</details>

## 더 해보기

- 손가락이 원 밖으로 크게 나가면 `Base`가 따라오게 한다.
- 가운데 10%는 움직이지 않는 구간으로 만든다. 손이 떨려도 멈춰 있다.
