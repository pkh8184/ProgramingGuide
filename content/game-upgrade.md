# 9단계: 일시 정지와 확장
> 코인 러시에 일시 정지 창을 넣고, 배운 기능을 하나씩 붙인다.

## 일시 정지 만들기

1. Canvas 안에 Image `PausePanel`을 만들어 화면 전체로 늘이고 반투명한 검은색으로 바꾼다.
2. 안에 글자 `Paused`와 버튼 `Resume`을 넣는다.
3. 빈 게임오브젝트 `PauseMenu`를 만들고 아래 스크립트를 붙인다. **`PausePanel`에 붙이지 않는다.** 꺼진 게임오브젝트에서는 `Update`가 실행되지 않아 Esc로 열 수 없다.

```csharp file game
using UnityEngine;
using UnityEngine.InputSystem;
using UnityEngine.UI;

public class PauseMenu : MonoBehaviour
{
    [SerializeField] private GameObject panel;
    [SerializeField] private Button resumeButton;

    private bool isPaused;

    private void Start()
    {
        panel.SetActive(false);
        resumeButton.onClick.AddListener(Resume);
    }

    private void Update()
    {
        if (!Keyboard.current.escapeKey.wasPressedThisFrame)
        {
            return;
        }

        if (isPaused)
        {
            Resume();
        }
        else if (Time.timeScale > 0f)
        {
            Pause();
        }
    }

    private void Pause()
    {
        isPaused = true;
        Time.timeScale = 0f;
        panel.SetActive(true);
    }

    private void Resume()
    {
        isPaused = false;
        Time.timeScale = 1f;
        panel.SetActive(false);
    }
}
```

`Time.timeScale > 0f`를 확인하는 이유는 **게임이 끝난 뒤에 Esc를 눌렀다가 게임이 다시 움직이는 문제**를 막기 위해서다. 끝난 게임은 이미 0이므로 일시 정지되지 않는다.

## 확인

- [ ] Esc로 멈추고 다시 이어진다.
- [ ] 멈춘 동안 적과 코인이 움직이지 않는다.
- [ ] 게임 오버 뒤에는 Esc를 눌러도 움직이지 않는다.

## 다음에 붙일 기능

난이도가 낮은 것부터다. 하나를 끝내고 다음으로 넘어간다.

| 순서 | 기능 | 볼 페이지 |
|---|---|---|
| 1 | 적 속도, 체력 항목 정리 | [Inspector 꾸미기](editor-attribute.html) |
| 2 | 코인 소리와 효과 | [소리와 효과](sound.html) |
| 3 | 체력바 | [체력바와 말풍선](ui-bar.html) |
| 4 | 맞은 뒤 1초 무적 | [코루틴](coroutine.html) |
| 5 | 화면 흔들기 | [카메라](camera.html) |
| 6 | 최고 점수 | [저장하기](save-data.html) |
| 7 | 시작 화면 | [장면 전환](scene.html) |
| 8 | 적 종류 여러 개 | [데이터 에셋](scriptable-object.html) |
| 9 | 휴대폰 조작 | [커스텀 UI](ui-custom.html)의 조이스틱 |
