# 과제 52: 한국어와 영어 지원하기
> 화면의 글자를 코드에서 떼어 내 언어마다 바꾼다.

## 만들 것

`한국어 / English` 버튼을 누르면 켜져 있는 모든 글자가 바로 바뀐다. 고른 언어는 저장한다.

## 장면 준비

1. 글자마다 `LocalText.cs`를 붙이고 `Key`에 `start`, `option`, `gold`를 적는다.
2. 버튼에 `LanguageButton.cs`를 붙인다.
3. 한글이 네모로 나오면 한글이 들어 있는 TMP 글꼴을 쓴다. [UI 글자](ui-text.html)

## 조건

- [ ] 글자를 쓰는 곳에는 `if (language == ...)`가 없다.
- [ ] 없는 이름을 쓰면 빈칸이 아니라 그 이름이 보인다. 빠진 곳을 찾기 쉽다.
- [ ] 꺼져 있던 창도 켜면 지금 언어로 나온다.
- [ ] 장면을 바꾼 뒤 언어를 바꿔도 오류가 나지 않는다.

<details class="answer"><summary>힌트 보기</summary>

- 표는 `이름 → 언어별 글자 배열`이다. 배열의 0번은 한국어, 1번은 영어다.
- 언어가 바뀌면 이벤트로 알리고, 글자마다 스스로 다시 찾아 쓴다.
- 이벤트는 `OnEnable`에서 연결하고 `OnDisable`에서 끊는다.

관련 페이지: [이벤트](event.html), [15일: 어디서나 쓰는 함수](fn-15.html)

</details>

<details class="answer"><summary>정답 보기</summary>

`TextTable.cs`

```csharp file task52
using System;
using System.Collections.Generic;
using UnityEngine;

public static class TextTable
{
    private const string LanguageKey = "language";
    private const int LanguageCount = 2;

    private static readonly Dictionary<string, string[]> texts = new Dictionary<string, string[]>
    {
        { "start", new[] { "시작", "Start" } },
        { "option", new[] { "설정", "Options" } },
        { "gold", new[] { "골드", "Gold" } },
    };

    public static event Action LanguageChanged;

    private static int CurrentLanguage => PlayerPrefs.GetInt(LanguageKey, 0);

    public static string Read(string key)
    {
        return texts.TryGetValue(key, out string[] words) ? words[CurrentLanguage] : key;
    }

    public static void ChangeLanguage()
    {
        PlayerPrefs.SetInt(LanguageKey, (CurrentLanguage + 1) % LanguageCount);
        PlayerPrefs.Save();
        LanguageChanged?.Invoke();
    }
}
```

`LocalText.cs`

```csharp file task52
using TMPro;
using UnityEngine;

[RequireComponent(typeof(TMP_Text))]
public class LocalText : MonoBehaviour
{
    [SerializeField] private string key;

    private TMP_Text label;

    private void Awake()
    {
        label = GetComponent<TMP_Text>();
    }

    private void OnEnable()
    {
        TextTable.LanguageChanged += Refresh;
        Refresh();
    }

    private void OnDisable()
    {
        TextTable.LanguageChanged -= Refresh;
    }

    private void Refresh()
    {
        label.text = TextTable.Read(key);
    }
}
```

`LanguageButton.cs`

```csharp file task52
using UnityEngine;
using UnityEngine.UI;

public class LanguageButton : MonoBehaviour
{
    private void Awake()
    {
        GetComponent<Button>().onClick.AddListener(TextTable.ChangeLanguage);
    }
}
```

`OnDisable`에서 끊지 않으면 없어진 글자를 바꾸려다 오류가 난다. `static` 이벤트는 장면이 바뀌어도 남기 때문이다.

</details>

## 더 해보기

- `골드 {0}개`처럼 숫자가 들어가는 문장을 만든다. 언어마다 숫자의 위치가 다르다는 점에 주의한다.
- 처음 실행할 때 휴대폰의 언어를 따른다. `Application.systemLanguage`를 [API 문서](api-docs.html)에서 찾아 쓴다.
- 영어로 바꾸면 글자가 길어진다. 버튼 밖으로 나가는 곳이 없는지 모두 확인한다.
