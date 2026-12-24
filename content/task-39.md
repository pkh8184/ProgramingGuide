# 과제 39: 가방 화면
> 칸을 누르면 설명이 나오고, 사용하면 개수가 줄어든다.

## 만들 것

왼쪽은 아이템 칸, 오른쪽은 고른 아이템의 설명과 `사용` 버튼이다. 다 쓰면 칸이 사라진다.

## 장면 준비

| UI | 만드는 방법 |
|---|---|
| 칸 목록 | 빈 UI에 `Grid Layout Group` |
| 칸 프리팹 | `Button - TextMeshPro`에 `BagCell.cs`. 글자와 버튼을 연결 |
| 설명 창 | `Panel` 안에 이름, 설명 글자와 `사용` 버튼 |
| 관리 | 항상 켜져 있는 빈 게임오브젝트에 `BagTask.cs` |

`BagTask`의 `Items`에 아이템을 두세 개 적는다.

## 조건

- [ ] 처음에는 설명 창이 닫혀 있다.
- [ ] 사용하면 칸의 숫자와 설명 창이 함께 바뀐다.
- [ ] 0개가 되면 칸이 사라지고 설명 창도 닫힌다.
- [ ] 칸은 자기 일만 한다. 개수를 줄이는 것은 `BagTask`가 한다.

<details class="answer"><summary>힌트 보기</summary>

- 칸은 `몇 번째 칸이 눌렸다`만 알린다.
- 개수가 바뀔 때마다 `Refresh` 하나로 전체를 다시 그린다. 칸과 설명을 따로 고치면 어긋나기 쉽다.
- 있던 칸을 다시 쓰는 방법은 [목록과 인벤토리 UI](ui-list.html)에 있다.

</details>

<details class="answer"><summary>정답 보기</summary>

`BagCell.cs`

```csharp file task39
using System;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public class BagCell : MonoBehaviour
{
    [SerializeField] private TMP_Text label;
    [SerializeField] private Button button;

    private int index;
    private Action<int> onSelected;

    private void Awake()
    {
        button.onClick.AddListener(() => onSelected?.Invoke(index));
    }

    public void Setup(int cellIndex, Action<int> selected)
    {
        index = cellIndex;
        onSelected = selected;
    }

    public void Show(BagItem item)
    {
        label.text = $"{item.title}\n{item.amount}개";
    }
}
```

`BagTask.cs`

```csharp file task39
using System;
using System.Collections.Generic;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

[Serializable]
public class BagItem
{
    public string title;
    public string description;
    public int amount = 1;
}

public class BagTask : MonoBehaviour
{
    [SerializeField] private List<BagItem> items;
    [SerializeField] private BagCell cellPrefab;
    [SerializeField] private Transform content;
    [SerializeField] private GameObject detailPanel;
    [SerializeField] private TMP_Text titleText;
    [SerializeField] private TMP_Text descriptionText;
    [SerializeField] private Button useButton;

    private readonly List<BagCell> cells = new List<BagCell>();
    private BagItem selected;

    private void Start()
    {
        useButton.onClick.AddListener(UseSelected);
        Refresh();
    }

    private void SelectCell(int index)
    {
        selected = items[index];
        Refresh();
    }

    private void UseSelected()
    {
        if (selected == null)
        {
            return;
        }

        selected.amount--;
        Debug.Log($"{selected.title} 사용");
        if (selected.amount <= 0)
        {
            items.Remove(selected);
            selected = null;
        }
        Refresh();
    }

    private void Refresh()
    {
        while (cells.Count < items.Count)
        {
            BagCell cell = Instantiate(cellPrefab, content);
            cell.Setup(cells.Count, SelectCell);
            cells.Add(cell);
        }

        for (int i = 0; i < cells.Count; i++)
        {
            bool isUsed = i < items.Count;
            cells[i].gameObject.SetActive(isUsed);
            if (isUsed)
            {
                cells[i].Show(items[i]);
            }
        }

        detailPanel.SetActive(selected != null);
        if (selected != null)
        {
            titleText.text = selected.title;
            descriptionText.text = selected.description;
        }
    }
}
```

칸 번호가 아니라 `BagItem`을 기억한다. 앞의 아이템이 사라져 번호가 당겨져도 고른 것이 바뀌지 않는다.

</details>

## 더 해보기

- 고른 칸의 색을 바꿔 무엇을 골랐는지 보여 준다.
- `버리기` 버튼을 추가하고 정말 버릴지 한 번 묻는다.
- 아이템이 하나도 없으면 `가방이 비었습니다`를 보여 준다.
