# 과제 23: 일시정지 메뉴
> 게임을 멈추고 메뉴를 열었다 닫는다.

## 만들 것

버튼이나 `Esc` 키로 게임을 멈춘다. 메뉴에는 `계속하기`와 `다시 시작`이 있다.

## 장면 준비

1. Canvas에 화면을 덮는 `Panel`을 만들고, 안에 버튼 두 개를 넣는다.
2. Panel 밖에 `일시정지` 버튼을 만든다.
3. **항상 켜져 있는** 빈 게임오브젝트에 `PauseTask.cs`를 붙이고 연결한다.

## 조건

- [ ] 시작할 때 메뉴는 닫혀 있다.
- [ ] `Esc`를 다시 누르면 닫힌다.
- [ ] 다시 시작한 뒤 게임이 멈춰 있지 않다.
- [ ] 버튼은 코드에서 연결한다.

안드로이드의 뒤로 가기도 `Esc`로 들어온다.

<details class="answer"><summary>힌트 보기</summary>

- 멈추기와 계속하기를 함수 하나로 만든다: `SetPaused(bool isPaused)`
- `Time.timeScale`은 장면을 다시 불러도 0으로 남는다. 부르기 전에 1로 되돌린다.

관련 페이지: [팝업과 화면 관리](ui-popup.html), [앱의 상태](app-state.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using UnityEngine;
using UnityEngine.InputSystem;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

public class PauseTask : MonoBehaviour
{
    [SerializeField] private GameObject panel;
    [SerializeField] private Button pauseButton;
    [SerializeField] private Button resumeButton;
    [SerializeField] private Button restartButton;

    private bool paused;

    private void Awake()
    {
        pauseButton.onClick.AddListener(() => SetPaused(true));
        resumeButton.onClick.AddListener(() => SetPaused(false));
        restartButton.onClick.AddListener(Restart);
        SetPaused(false);
    }

    private void Update()
    {
        if (Keyboard.current != null && Keyboard.current.escapeKey.wasPressedThisFrame)
        {
            SetPaused(!paused);
        }
    }

    private void SetPaused(bool isPaused)
    {
        paused = isPaused;
        panel.SetActive(isPaused);
        Time.timeScale = isPaused ? 0f : 1f;
    }

    private void Restart()
    {
        SetPaused(false);
        SceneManager.LoadScene(SceneManager.GetActiveScene().name);
    }
}
```

`Panel`에 스크립트를 붙이면 꺼졌을 때 `Update`가 실행되지 않아 `Esc`로 열 수 없다.

</details>

## 더 해보기

- 앱이 뒤로 가면 자동으로 멈추게 한다. `OnApplicationPause`를 쓴다.
