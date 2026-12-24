# 과제 40: 장비 칸에 끌어 놓기
> 맞는 칸에만 들어가고, 아니면 제자리로 돌아온다.

## 만들 것

가방의 장비를 끌어 무기 칸이나 갑옷 칸에 놓는다. 이미 장비가 있으면 서로 자리를 바꾼다.

## 장면 준비

| UI | 설정 |
|---|---|
| 칸 | `Image`에 `GearSlot.cs`. 가방 칸은 `Any`, 장비 칸은 `Weapon`이나 `Armor` |
| 장비 | 칸의 **자식** `Image`에 `Canvas Group`, `GearIcon.cs`. 칸 하나에 장비 하나 |

장비의 앵커는 가운데로 둔다. 가방에 `Grid Layout Group`을 쓴다면 칸을 정렬하는 데만 쓴다.

## 조건

- [ ] 칸 밖에 놓으면 원래 칸으로 돌아온다.
- [ ] 무기를 갑옷 칸에 놓을 수 없다.
- [ ] 끄는 동안 장비가 다른 칸 뒤로 숨지 않는다.
- [ ] 자리를 바꿀 때 **상대 장비도** 내 칸에 들어갈 수 있어야 한다.

<details class="answer"><summary>힌트 보기</summary>

- 끄는 장비가 마우스를 가리면 칸이 `OnDrop`을 받지 못한다. 끄는 동안 `blocksRaycasts`를 끈다.
- `OnDrop`이 먼저, `OnEndDrag`가 나중에 실행된다. `OnDrop`에서 갈 칸을 바꾸고 `OnEndDrag`에서 그 칸으로 옮긴다.

관련 페이지: [커스텀 UI](ui-custom.html), [enum](enum.html)

</details>

<details class="answer"><summary>정답 보기</summary>

`GearIcon.cs`

```csharp file task40
using UnityEngine;
using UnityEngine.EventSystems;

public enum GearKind
{
    Any,
    Weapon,
    Armor
}

[RequireComponent(typeof(CanvasGroup))]
public class GearIcon : MonoBehaviour, IBeginDragHandler, IDragHandler, IEndDragHandler
{
    [SerializeField] private GearKind kind = GearKind.Weapon;

    private RectTransform rect;
    private CanvasGroup group;
    private Canvas canvas;

    public GearKind Kind => kind;
    public GearSlot Slot { get; private set; }

    private void Awake()
    {
        rect = GetComponent<RectTransform>();
        group = GetComponent<CanvasGroup>();
        canvas = GetComponentInParent<Canvas>();
    }

    private void Start()
    {
        PutIn(GetComponentInParent<GearSlot>());
    }

    public void PutIn(GearSlot slot)
    {
        Slot = slot;
        slot.Icon = this;
        transform.SetParent(slot.transform);
        rect.anchoredPosition = Vector2.zero;
    }

    public void OnBeginDrag(PointerEventData eventData)
    {
        group.blocksRaycasts = false;
        transform.SetParent(canvas.transform);
        transform.SetAsLastSibling();
    }

    public void OnDrag(PointerEventData eventData)
    {
        rect.anchoredPosition += eventData.delta / canvas.scaleFactor;
    }

    public void OnEndDrag(PointerEventData eventData)
    {
        group.blocksRaycasts = true;
        PutIn(Slot);
    }
}
```

`GearSlot.cs`

```csharp file task40
using UnityEngine;
using UnityEngine.EventSystems;

public class GearSlot : MonoBehaviour, IDropHandler
{
    [SerializeField] private GearKind accepts = GearKind.Any;

    public GearIcon Icon { get; set; }

    public bool CanAccept(GearIcon icon)
    {
        return icon == null || accepts == GearKind.Any || accepts == icon.Kind;
    }

    public void OnDrop(PointerEventData eventData)
    {
        if (eventData.pointerDrag == null || !eventData.pointerDrag.TryGetComponent(out GearIcon dropped))
        {
            return;
        }

        GearSlot from = dropped.Slot;
        GearIcon mine = Icon;
        if (from == this || !CanAccept(dropped) || !from.CanAccept(mine))
        {
            return;
        }

        from.Icon = null;
        dropped.PutIn(this);
        if (mine != null)
        {
            mine.PutIn(from);
        }
    }
}
```

칸이 `Icon`을 기억하므로 장비가 끌려 나가 자식이 아닌 동안에도 누구의 자리인지 알 수 있다.

</details>

## 더 해보기

- 끄는 동안 놓을 수 있는 칸의 색을 밝게 한다.
- 장비를 놓을 때마다 [과제 31](task-31.html)의 능력치를 다시 계산해 보여 준다.
- 두 번 누르면 맞는 장비 칸으로 바로 들어가게 한다.
