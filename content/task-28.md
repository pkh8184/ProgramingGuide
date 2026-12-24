# 과제 28: 반응 속도 게임 (4주차 종합)
> UI만으로 처음부터 끝까지 완성된 게임을 만든다.

## 만들 것

화면이 초록색으로 바뀌는 순간 누른다. 걸린 시간과 최고 기록을 보여 준다.

| 상태 | 화면 | 누르면 |
|---|---|---|
| 시작 전 | `눌러서 시작` | 기다림으로 |
| 기다림 | 빨간색 `기다리세요` | 너무 빠름, 시작 전으로 |
| 지금 | 초록색 `지금!` | 기록 표시, 시작 전으로 |

## 장면 준비

1. Canvas에 화면을 가득 채우는 `Button`을 만든다. `Transition`은 `None`으로 한다.
2. 버튼의 **자식으로** 가운데에 큰 글자, 아래에 최고 기록 글자를 놓는다. 자식이 아니면 글자가 클릭을 막는다.
3. 빈 게임오브젝트에 `ReactionTask.cs`를 붙이고 연결한다.

## 조건

- [ ] 1.5~4초 사이의 무작위 시간 뒤에 초록색이 된다.
- [ ] 너무 빨리 누르면 기록하지 않는다. 그 뒤에 초록색으로 바뀌지도 않는다.
- [ ] 기록은 `235ms`처럼 표시한다.
- [ ] 최고 기록은 앱을 껐다 켜도 남는다.

<details class="answer"><summary>힌트 보기</summary>

- 버튼은 하나다. 누를 때 지금 상태를 보고 할 일을 고른다.
- 기다리는 코루틴을 변수에 담아 두었다가, 빨리 누르면 `StopCoroutine`으로 멈춘다.
- 초록색이 된 순간의 `Time.time`을 기억한다. 초에 1000을 곱하면 ms다.

관련 페이지: [enum (상태 구분)](enum.html), [24일: 코루틴 잇기와 멈추기](fn-24.html), [저장하기](save-data.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using System.Collections;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

public class ReactionTask : MonoBehaviour
{
    private enum State { Ready, Waiting, Now }

    private const string BestKey = "bestReaction";

    [SerializeField] private Button button;
    [SerializeField] private Image background;
    [SerializeField] private TMP_Text message;
    [SerializeField] private TMP_Text bestLabel;

    private State state;
    private float shownTime;
    private Coroutine waiting;

    private void Start()
    {
        button.onClick.AddListener(Press);
        ShowBest();
        Show("눌러서 시작", Color.gray);
    }

    private void Press()
    {
        switch (state)
        {
            case State.Ready:
                waiting = StartCoroutine(WaitForGreen());
                break;
            case State.Waiting:
                StopCoroutine(waiting);
                state = State.Ready;
                Show("너무 빠름\n눌러서 다시", Color.gray);
                break;
            case State.Now:
                Finish();
                break;
        }
    }

    private IEnumerator WaitForGreen()
    {
        state = State.Waiting;
        Show("기다리세요", Color.red);
        yield return new WaitForSeconds(Random.Range(1.5f, 4f));

        state = State.Now;
        shownTime = Time.time;
        Show("지금!", Color.green);
    }

    private void Finish()
    {
        int result = Mathf.RoundToInt((Time.time - shownTime) * 1000f);
        state = State.Ready;
        Show($"{result}ms\n눌러서 다시", Color.gray);

        if (!PlayerPrefs.HasKey(BestKey) || result < PlayerPrefs.GetInt(BestKey))
        {
            PlayerPrefs.SetInt(BestKey, result);
            PlayerPrefs.Save();
        }
        ShowBest();
    }

    private void Show(string text, Color color)
    {
        message.text = text;
        background.color = color;
    }

    private void ShowBest()
    {
        bestLabel.text = PlayerPrefs.HasKey(BestKey) ? $"최고 {PlayerPrefs.GetInt(BestKey)}ms" : "기록 없음";
    }
}
```

`\n`은 줄을 바꾸는 글자다.

화면은 프레임마다 바뀌므로 60프레임에서는 약 17ms 단위로 잰다. 놀이용으로는 충분하지만 정밀한 측정은 아니다.

</details>

## 더 해보기

- 다섯 번의 평균을 보여 준다.
- 이 게임을 [휴대폰에 설치](app-build.html)한다. UI만 쓰므로 바로 할 수 있다.
