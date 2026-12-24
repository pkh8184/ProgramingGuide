# 대화창
> 글자가 한 자씩 나오고, 누르면 다음으로 넘어간다.

## 동작

글자가 나오는 중에 누르면 한 번에 다 보이고, 다 나온 뒤에 누르면 다음 대사로 넘어간다.

## 작성 방법

`DialogueBox.cs`

```csharp file dialogue
using System;
using System.Collections;
using TMPro;
using UnityEngine;
using UnityEngine.UI;

[Serializable]
public class DialogueLine
{
    public string speaker;
    [TextArea] public string message;
}

public class DialogueBox : MonoBehaviour
{
    [SerializeField] private GameObject panel;
    [SerializeField] private Button nextButton;
    [SerializeField] private TMP_Text speakerLabel;
    [SerializeField] private TMP_Text messageLabel;
    [SerializeField] private float letterTime = 0.04f;

    private DialogueLine[] lines;
    private int index;
    private Coroutine typing;
    private Action onEnd;

    private void Awake()
    {
        nextButton.onClick.AddListener(Next);
        panel.SetActive(false);
    }

    public void Open(DialogueLine[] newLines, Action whenEnd = null)
    {
        lines = newLines;
        onEnd = whenEnd;
        index = 0;
        panel.SetActive(true);
        ShowLine();
    }

    private void Next()
    {
        if (typing != null)
        {
            StopCoroutine(typing);
            FinishTyping();
            return;
        }

        index++;
        if (index < lines.Length)
        {
            ShowLine();
        }
        else
        {
            panel.SetActive(false);
            onEnd?.Invoke();
        }
    }

    private void ShowLine()
    {
        speakerLabel.text = lines[index].speaker;
        messageLabel.text = lines[index].message;
        typing = StartCoroutine(TypeLetters(lines[index].message.Length));
    }

    private IEnumerator TypeLetters(int count)
    {
        for (int i = 0; i <= count; i++)
        {
            messageLabel.maxVisibleCharacters = i;
            yield return new WaitForSecondsRealtime(letterTime);
        }
        FinishTyping();
    }

    private void FinishTyping()
    {
        messageLabel.maxVisibleCharacters = messageLabel.text.Length;
        typing = null;
    }
}
```

스크립트는 `panel`이 아닌 **항상 켜져 있는** 게임오브젝트에 붙인다.

`text`에 한 글자씩 더하지 않고 `maxVisibleCharacters`로 보이는 수만 바꾼다. 글자가 나오는 도중에 줄이 바뀌며 튀지 않는다.

## 대화 시작하기

`TalkStarter.cs`: 말을 거는 대상에 붙인다. `Collider 2D`의 `Is Trigger`를 켠다.

```csharp file dialogue
using UnityEngine;

public class TalkStarter : MonoBehaviour
{
    [SerializeField] private DialogueBox box;
    [SerializeField] private DialogueLine[] lines;

    private bool isTalking;

    private void OnTriggerEnter2D(Collider2D other)
    {
        if (!isTalking && other.CompareTag("Player"))
        {
            isTalking = true;
            box.Open(lines, () => isTalking = false);
        }
    }
}
```

대사는 Inspector의 `Lines`에 적는다. `[TextArea]` 덕분에 여러 줄로 적을 수 있다.

## UX 규칙

| 항목 | 기준 |
|---|---|
| 한 번에 보이는 글 | 두 줄 이하 |
| 누르는 곳 | 대화창 전체 |
| 다 나왔다는 표시 | 오른쪽 아래의 작은 화살표 |
| 건너뛰기 | 두 번째부터는 반드시 넣는다 |

## 확인

- [ ] 빠르게 연타해도 대사를 건너뛰지 않는다.
- [ ] 끝나면 창이 닫히고 `onEnd`가 한 번만 실행된다.

## 주의할 점

- 대화 중에 플레이어가 움직이지 않게 한다. 열 때 이동 스크립트의 `enabled`를 끄고 `onEnd`에서 켠다.
- 한글이 네모로 보이면 [화면에 글자 표시](ui-text.html)의 글꼴 설정을 본다.
