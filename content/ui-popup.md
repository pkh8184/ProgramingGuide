# 팝업과 화면 관리
> 확인 창을 재사용하고, 뒤로 가기로 팝업을 하나씩 닫는다.

## 재사용하는 확인 창

확인 창을 하나만 만들고, 문구와 할 일을 바꿔 가며 쓴다.

```csharp file popup
using System;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public class ConfirmPopup : MonoBehaviour
{
    [SerializeField] private TMP_Text messageText;
    [SerializeField] private Button yesButton;
    [SerializeField] private Button noButton;

    private Action onYes;

    private void Awake()
    {
        yesButton.onClick.AddListener(Confirm);
        noButton.onClick.AddListener(Close);
    }

    public void Open(string message, Action action)
    {
        messageText.text = message;
        onYes = action;
        gameObject.SetActive(true);
    }

    private void Confirm()
    {
        Action action = onYes;
        Close();
        action?.Invoke();
    }

    private void Close()
    {
        onYes = null;
        gameObject.SetActive(false);
    }
}
```

쓰는 쪽이다.

```csharp file popup
using UnityEngine;

public class QuitButton : MonoBehaviour
{
    [SerializeField] private ConfirmPopup popup;

    public void Ask()
    {
        popup.Open("Quit game?", Quit);
    }

    private void Quit()
    {
        Application.Quit();
    }
}
```

`Action`은 함수를 담는 자료형이다. `Quit` 뒤에 `( )`를 붙이지 않으면 실행하지 않고 함수 자체를 전달한다. `Application.Quit`은 완성된 게임에서만 동작한다.

## 여러 팝업을 순서대로 닫기

```csharp file
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.InputSystem;

public class PopupManager : MonoBehaviour
{
    private readonly Stack<GameObject> opened = new Stack<GameObject>();

    public void Open(GameObject popup)
    {
        if (opened.Contains(popup))
        {
            return;
        }
        popup.SetActive(true);
        popup.transform.SetAsLastSibling();   // 맨 앞에 그린다
        opened.Push(popup);
    }

    public void CloseTop()
    {
        if (opened.Count > 0)
        {
            opened.Pop().SetActive(false);
        }
    }

    private void Update()
    {
        if (Keyboard.current != null && Keyboard.current.escapeKey.wasPressedThisFrame)
        {
            CloseTop();
        }
    }
}
```

`Stack`은 나중에 넣은 것을 먼저 꺼내는 묶음이다. 마지막에 연 팝업부터 닫힌다. 팝업의 닫기 버튼도 `CloseTop`에 연결해야 목록과 화면이 어긋나지 않는다.

## UX 규칙

- 팝업 뒤에 화면 전체를 덮는 반투명 Image를 두고 **Raycast Target**을 켠다. 뒤의 버튼이 눌리지 않는다.
- 닫는 방법을 항상 보이게 둔다.
- 버튼에는 `Yes`보다 `Delete`, `Quit`처럼 결과를 적는다.
- 팝업 위에 팝업을 세 개 이상 겹치지 않는다.
