# 목록과 인벤토리 UI
> 데이터 개수에 맞춰 UI를 자동으로 만든다.

## 구성

1. **UI > Scroll View**를 만든다.
2. `Content`에 Grid Layout Group과 Content Size Fitter(Vertical Fit: Preferred Size)를 붙인다.
3. 칸 하나를 만들어 `ItemSlot`을 붙이고 프리팹으로 저장한다.

## 작성 방법

칸 하나는 **받은 데이터를 보여 주고, 눌렸다고 알리는 일**만 한다.

```csharp file inventory
using System;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public class ItemSlot : MonoBehaviour
{
    [SerializeField] private TMP_Text nameText;
    [SerializeField] private Button button;

    private string item;
    private Action<string> onSelect;

    private void Awake()
    {
        button.onClick.AddListener(Select);
    }

    public void Set(string newItem, Action<string> selected)
    {
        item = newItem;
        onSelect = selected;
        nameText.text = newItem;
    }

    private void Select()
    {
        onSelect?.Invoke(item);
    }
}
```

```csharp file inventory
using System.Collections.Generic;
using UnityEngine;

public class InventoryView : MonoBehaviour
{
    [SerializeField] private ItemSlot slotPrefab;
    [SerializeField] private Transform content;

    private readonly List<ItemSlot> slots = new List<ItemSlot>();

    public void Show(List<string> items)
    {
        // 모자란 칸만 새로 만든다
        while (slots.Count < items.Count)
        {
            slots.Add(Instantiate(slotPrefab, content));
        }

        for (int i = 0; i < slots.Count; i++)
        {
            bool isUsed = i < items.Count;
            slots[i].gameObject.SetActive(isUsed);

            if (isUsed)
            {
                slots[i].Set(items[i], OnSelect);
            }
        }
    }

    private void OnSelect(string item)
    {
        Debug.Log("선택: " + item);
    }
}
```

아이템이 바뀌면 `Show`를 다시 호출한다. 전부 지우고 새로 만들지 않고 있던 칸을 다시 쓴다.

실제 게임에서는 `string` 대신 [ItemData](scriptable-object.html)를 전달해 그림과 가격도 보여 준다.

## 역할 나누기

| 역할 | 하는 일 |
|---|---|
| 데이터 (가방) | 무엇이 몇 개 있는지 기억한다 |
| `InventoryView` | 데이터에 맞춰 칸을 준비한다 |
| `ItemSlot` | 칸 하나를 보여 준다 |

UI에 데이터를 저장하지 않는다. 화면을 닫아도 아이템은 남아 있어야 한다.

## 주의할 점

- 목록이 비었을 때 빈 화면 대신 "아이템이 없습니다"를 보여 준다.
- 항목이 수백 개면 화면에 보이는 칸만 만들어 다시 쓰는 방식이 필요하다.
