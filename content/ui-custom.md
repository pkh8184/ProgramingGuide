# 커스텀 UI 만들기
> 기본 UI에 없는 드래그, 길게 누르기, 조이스틱, 도형을 직접 만든다.

## 뜻

커스텀 UI는 Unity가 제공하지 않는 동작을 **직접 만들어 여러 곳에 다시 쓰는 UI 부품**이다.

## UI가 받을 수 있는 신호

클래스 이름 뒤에 적으면 정해진 함수가 자동으로 실행된다.

| 인터페이스 | 실행되는 때 | 활용 |
|---|---|---|
| `IPointerClickHandler` | 눌렀다 뗐을 때 | 선택 |
| `IPointerDownHandler`, `IPointerUpHandler` | 누른 순간, 뗀 순간 | 길게 누르기, 이동 버튼 |
| `IPointerEnterHandler`, `IPointerExitHandler` | 마우스가 들어오고 나갈 때 | 설명 창 |
| `IBeginDragHandler`, `IDragHandler`, `IEndDragHandler` | 끌기 시작, 끄는 중, 끝 | 아이템 옮기기, 조이스틱 |
| `IDropHandler` | 이 위에 놓았을 때 | 장비 칸 |

공통 조건: 장면에 EventSystem이 있고, UI에 **Raycast Target이 켜진 Image**가 있어야 한다.

## 1. 길게 누르기 버튼

```csharp file
using UnityEngine;
using UnityEngine.Events;
using UnityEngine.EventSystems;
using UnityEngine.UI;

public class HoldButton : MonoBehaviour, IPointerDownHandler, IPointerUpHandler
{
    [SerializeField] private float holdSeconds = 1f;
    [SerializeField] private Image gauge;
    [SerializeField] private UnityEvent onComplete;

    private bool isHolding;
    private float timer;

    public void OnPointerDown(PointerEventData eventData)
    {
        isHolding = true;
    }

    public void OnPointerUp(PointerEventData eventData)
    {
        Clear();
    }

    private void OnDisable()
    {
        Clear();
    }

    private void Update()
    {
        if (!isHolding)
        {
            return;
        }

        timer += Time.unscaledDeltaTime;
        gauge.fillAmount = timer / holdSeconds;

        if (timer >= holdSeconds)
        {
            Clear();
            onComplete.Invoke();
        }
    }

    private void Clear()
    {
        isHolding = false;
        timer = 0f;
        gauge.fillAmount = 0f;
    }
}
```

`onComplete`는 Inspector에서 연결한다. 같은 부품으로 "길게 눌러 삭제", "길게 눌러 건너뛰기"를 만들 수 있다.

## 2. 아이템 드래그

```csharp file
using UnityEngine;
using UnityEngine.EventSystems;

[RequireComponent(typeof(CanvasGroup))]
public class DragItem : MonoBehaviour, IBeginDragHandler, IDragHandler, IEndDragHandler
{
    private RectTransform rect;
    private CanvasGroup group;
    private Canvas canvas;
    private Vector2 startPosition;

    private void Awake()
    {
        rect = GetComponent<RectTransform>();
        group = GetComponent<CanvasGroup>();
        canvas = GetComponentInParent<Canvas>();
    }

    public void OnBeginDrag(PointerEventData eventData)
    {
        startPosition = rect.anchoredPosition;
        group.blocksRaycasts = false;   // 아래의 칸이 신호를 받게 한다
        group.alpha = 0.7f;
    }

    public void OnDrag(PointerEventData eventData)
    {
        rect.anchoredPosition += eventData.delta / canvas.scaleFactor;
    }

    public void OnEndDrag(PointerEventData eventData)
    {
        group.blocksRaycasts = true;
        group.alpha = 1f;
        rect.anchoredPosition = startPosition;
    }
}
```

```csharp file
using UnityEngine;
using UnityEngine.EventSystems;

public class DropSlot : MonoBehaviour, IDropHandler
{
    public void OnDrop(PointerEventData eventData)
    {
        if (eventData.pointerDrag != null)
        {
            Debug.Log(eventData.pointerDrag.name + "을(를) " + name + "에 놓음");
        }
    }
}
```

놓은 뒤 아이템은 원래 자리로 돌아간다. 실제로 옮기는 일은 `OnDrop`에서 **데이터를 바꾸고** [목록을 다시 표시](ui-list.html)해서 처리한다. `delta`를 `scaleFactor`로 나누지 않으면 화면 크기에 따라 손가락과 어긋난다.

## 3. 화면 조이스틱

배경 Image에 스크립트를 붙이고 손잡이 Image를 자식으로 넣는다. 배경의 Pivot과 손잡이의 기준 위치는 가운데로 둔다.

```csharp file
using UnityEngine;
using UnityEngine.EventSystems;

public class Joystick : MonoBehaviour, IPointerDownHandler, IDragHandler, IPointerUpHandler
{
    [SerializeField] private RectTransform handle;
    [SerializeField] private float radius = 100f;

    private RectTransform area;

    public Vector2 Direction { get; private set; }

    private void Awake()
    {
        area = GetComponent<RectTransform>();
    }

    public void OnPointerDown(PointerEventData eventData)
    {
        OnDrag(eventData);
    }

    public void OnDrag(PointerEventData eventData)
    {
        if (!RectTransformUtility.ScreenPointToLocalPointInRectangle(
            area, eventData.position, eventData.pressEventCamera, out Vector2 local))
        {
            return;
        }

        Vector2 clamped = Vector2.ClampMagnitude(local, radius);
        handle.anchoredPosition = clamped;
        Direction = clamped / radius;
    }

    public void OnPointerUp(PointerEventData eventData)
    {
        handle.anchoredPosition = Vector2.zero;
        Direction = Vector2.zero;
    }
}
```

플레이어 이동 스크립트에서 키 입력 대신 `joystick.Direction`을 읽으면 된다. 살짝 밀면 천천히, 끝까지 밀면 빠르게 움직인다.

## 4. 직접 그리는 도형

그림 파일 없이 코드로 모양을 만든다. 값에 따라 모양이 바뀌는 능력치 도형에 쓴다.

```csharp file
using UnityEngine;
using UnityEngine.UI;

public class StatShape : MaskableGraphic
{
    [SerializeField, Range(0f, 1f)] private float[] values = { 1f, 0.6f, 0.8f, 0.5f, 0.9f };

    public void SetValue(int index, float value)
    {
        values[index] = Mathf.Clamp01(value);
        SetVerticesDirty();   // 다시 그리도록 요청한다
    }

    protected override void OnPopulateMesh(VertexHelper helper)
    {
        helper.Clear();
        Rect area = GetPixelAdjustedRect();
        float radius = Mathf.Min(area.width, area.height) / 2f;

        helper.AddVert(area.center, color, Vector2.zero);

        for (int i = 0; i < values.Length; i++)
        {
            float angle = Mathf.PI * 2f * i / values.Length + Mathf.PI / 2f;
            Vector2 point = new Vector2(Mathf.Cos(angle), Mathf.Sin(angle)) * radius * values[i];
            helper.AddVert(area.center + point, color, Vector2.zero);
        }

        for (int i = 0; i < values.Length; i++)
        {
            int next = (i + 1) % values.Length;
            helper.AddTriangle(0, i + 1, next + 1);
        }
    }
}
```

가운데 점과 바깥 점들을 삼각형으로 이어 오각형을 만든다. `Mathf.Cos`와 `Mathf.Sin`은 각도에 해당하는 가로, 세로 위치를 구한다. Canvas 안의 빈 UI에 붙이면 바로 보인다.

이 부분은 어렵다. 필요할 때 그대로 가져다 쓰고 나중에 이해해도 된다.

## 만드는 기준

| 질문 | 답 |
|---|---|
| 기본 UI로 되는가? | 기본 UI를 쓴다 |
| 두 곳 이상에서 쓰는가? | 부품으로 만들고 프리팹으로 저장한다 |
| 게임 규칙이 들어 있는가? | 빼낸다. 부품은 신호만 보낸다 |

부품이 `GameManager`를 직접 부르면 다른 게임에서 다시 쓸 수 없다. `UnityEvent`나 `event`로 알리기만 한다.
