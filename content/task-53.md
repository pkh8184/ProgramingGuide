# 과제 53: 뒤로 가기와 종료 확인
> 열린 창부터 닫고, 닫을 것이 없으면 종료할지 묻는다.

## 만들 것

| 상황 | 뒤로 가기를 누르면 |
|---|---|
| 설정 위에 언어 창이 열림 | 언어 창만 닫힌다 |
| 설정만 열림 | 설정이 닫힌다 |
| 아무 창도 없음 | `종료할까요?` 창이 열린다 |
| 종료 창이 열림 | 종료 창이 닫힌다 |

## 장면 준비

1. Canvas에 `설정`, `언어`, `종료 확인` Panel을 만든다. 종료 창에는 `종료`와 `취소` 버튼을 넣는다.
2. **항상 켜져 있는** 빈 게임오브젝트에 `BackKeyTask.cs`를 붙인다.
3. 세 창은 모두 꺼 둔다. `Windows`에 **앞에 보이는 창부터** 넣는다: 언어, 설정

편집기에서는 `Esc`로 확인한다. 안드로이드의 뒤로 가기도 `escapeKey`로 들어온다.

## 조건

- [ ] 한 번 누르면 창 하나만 닫힌다.
- [ ] 창이 늘어도 `if`를 추가하지 않는다.
- [ ] 편집기에서 `종료`를 누르면 Console로 확인할 수 있다.

<details class="answer"><summary>힌트 보기</summary>

- 배열을 앞에서부터 보다가 켜진 창을 하나 닫고 바로 `return`한다.
- `Application.Quit`은 편집기에서 아무 일도 하지 않는다.
- 창을 여는 순서가 정해져 있지 않다면 배열 대신 [팝업과 화면 관리](ui-popup.html)의 `Stack`을 쓴다.

관련 페이지: [앱의 상태](app-state.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;
using UnityEngine.UI;

public class BackKeyTask : MonoBehaviour
{
    [SerializeField] private GameObject[] windows;
    [SerializeField] private GameObject quitWindow;
    [SerializeField] private Button quitButton;
    [SerializeField] private Button cancelButton;

    private void Awake()
    {
        quitButton.onClick.AddListener(QuitGame);
        cancelButton.onClick.AddListener(() => quitWindow.SetActive(false));
        quitWindow.SetActive(false);
    }

    private void Update()
    {
        if (Keyboard.current != null && Keyboard.current.escapeKey.wasPressedThisFrame)
        {
            GoBack();
        }
    }

    private void GoBack()
    {
        if (quitWindow.activeSelf)
        {
            quitWindow.SetActive(false);
            return;
        }

        foreach (GameObject window in windows)
        {
            if (window.activeSelf)
            {
                window.SetActive(false);
                return;
            }
        }
        quitWindow.SetActive(true);
    }

    private void QuitGame()
    {
        PlayerPrefs.Save();
        Debug.Log("종료");
        Application.Quit();
    }
}
```

`return` 대신 `break`를 쓰면 반복만 끝나고 아래의 종료 창까지 열린다.

</details>

## 더 해보기

- 게임 중에는 종료 창 대신 [일시정지 메뉴](task-23.html)가 열리게 한다.
- 종료 창 대신 "한 번 더 누르면 종료" 글자를 2초 보여 주는 방식으로 바꾼다.
- 저장하지 않은 내용이 있으면 종료 창에 알려 준다.
