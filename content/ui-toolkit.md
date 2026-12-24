# uGUI와 UI Toolkit 비교
> Unity의 두 가지 UI 방식 중 무엇을 쓸지 정한다.

## 차이

| | uGUI (Canvas) | UI Toolkit |
|---|---|---|
| 만드는 방법 | 장면에 게임오브젝트로 배치 | UI Builder에서 문서로 작성 |
| 모양 정하기 | Inspector | 스타일 파일. 웹의 CSS와 비슷하다 |
| 한꺼번에 모양 바꾸기 | 어렵다. 프리팹으로 관리한다 | 쉽다. 스타일만 고친다 |
| 애니메이션, 파티클과 섞기 | 쉽다 | 제한이 많다 |
| 자료와 예제 | 많다 | 적은 편이다 |
| 편집기 도구 만들기 | 불가능 | 권장 방식 |

## 무엇을 고를까

| 상황 | 추천 |
|---|---|
| 처음 배우는 단계 | **uGUI** |
| 캐릭터 머리 위 UI, 움직임이 많은 게임 | uGUI |
| 표, 설정, 목록이 많은 게임 | UI Toolkit 고려 |
| 편집기 창 | UI Toolkit이나 [IMGUI](editor-window.html) |

이 가이드의 예시는 uGUI를 쓴다. 한 화면에 두 방식을 섞으면 입력과 순서 관리가 어려우므로 하나로 정한다.

## UI Toolkit 사용 방법

1. Project 창에서 **Create > UI Toolkit > UI Document**를 만든다.
2. 더블클릭해 UI Builder를 열고 Button과 Label을 놓는다. Name을 `start-button`, `score-label`로 정한다.
3. Hierarchy에서 **UI Toolkit > UI Document**를 만들고 문서를 연결한다.

```csharp file
using UnityEngine;
using UnityEngine.UIElements;

[RequireComponent(typeof(UIDocument))]
public class ToolkitMenu : MonoBehaviour
{
    private Button startButton;
    private Label scoreLabel;

    private void OnEnable()
    {
        VisualElement root = GetComponent<UIDocument>().rootVisualElement;
        startButton = root.Q<Button>("start-button");
        scoreLabel = root.Q<Label>("score-label");

        startButton.clicked += Play;
    }

    private void OnDisable()
    {
        startButton.clicked -= Play;
    }

    private void Play()
    {
        scoreLabel.text = "Start!";
    }
}
```

`Q`는 이름으로 요소를 찾는다. 이름이 다르면 비어 있어 오류가 난다.

## 주의할 점

`Button`은 `UnityEngine.UI`와 `UnityEngine.UIElements`에 모두 있다. 한 파일에 두 `using`을 함께 적으면 오류 `CS0104`가 난다.
