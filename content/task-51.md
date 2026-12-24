# 과제 51: 로딩 화면
> 진행 막대, 도움말, 최소 시간을 갖춘 장면 전환을 만든다.

## 만들 것

버튼을 누르면 화면이 어두워지고 막대와 도움말이 나온다. 다 불러오면 서서히 밝아진다.

작은 장면은 순식간에 열려 화면이 번쩍인다. 그래서 **최소 1.5초**는 보여 준다.

## 장면 준비

1. 새 `Canvas`를 만든다. **다른 게임오브젝트의 자식이 아니어야 한다.** `Sort Order`는 100이다.
2. Canvas에 `Canvas Group`과 `LoadingTask.cs`를 붙인다.
3. 화면을 덮는 검은 `Image`, 진행 막대 `Image`(Filled), 도움말 글자를 넣는다.
4. 시작 버튼의 `On Click`에 `LoadingTask.Open`을 연결하고 장면 이름을 적는다.
5. 두 장면을 **File > Build Profiles**의 장면 목록에 넣는다.

## 조건

- [ ] 막대는 뒤로 가지 않고 100%까지 찬다.
- [ ] 로딩 중에는 뒤의 버튼을 누를 수 없다.
- [ ] 두 번 눌러도 한 번만 불러온다.
- [ ] 게임이 일시정지된 상태에서 불러도 동작한다.

<details class="answer"><summary>힌트 보기</summary>

- 장면이 바뀌어도 로딩 화면은 남아야 한다. `DontDestroyOnLoad`를 쓰고, 끝나면 직접 없앤다.
- `allowSceneActivation`을 `false`로 두면 다 불러와도 열지 않고 기다린다.
- 막대에는 `불러온 비율`과 `지난 시간의 비율` 중 **작은 쪽**을 보여 준다.

관련 페이지: [장면 전환](scene.html)

</details>

<details class="answer"><summary>정답 보기</summary>

```csharp file
using System.Collections;
using TMPro;
using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

public class LoadingTask : MonoBehaviour
{
    [SerializeField] private CanvasGroup view;
    [SerializeField] private Image bar;
    [SerializeField] private TMP_Text tipText;
    [SerializeField] private string[] tips = { "체력이 낮으면 물러난다" };
    [SerializeField] private float minTime = 1.5f;
    [SerializeField] private float fadeTime = 0.3f;

    private bool isLoading;

    private void Awake()
    {
        view.alpha = 0f;
        view.blocksRaycasts = false;
    }

    public void Open(string sceneName)
    {
        if (isLoading)
        {
            return;
        }
        isLoading = true;
        DontDestroyOnLoad(gameObject);
        StartCoroutine(OpenRoutine(sceneName));
    }

    private IEnumerator OpenRoutine(string sceneName)
    {
        view.blocksRaycasts = true;
        bar.fillAmount = 0f;
        tipText.text = tips[Random.Range(0, tips.Length)];
        yield return Fade(0f, 1f);

        AsyncOperation loading = SceneManager.LoadSceneAsync(sceneName);
        loading.allowSceneActivation = false;

        float time = 0f;
        while (bar.fillAmount < 1f)
        {
            time += Time.unscaledDeltaTime;
            bar.fillAmount = Mathf.Min(loading.progress / 0.9f, time / minTime);
            yield return null;
        }

        Time.timeScale = 1f;
        loading.allowSceneActivation = true;
        while (!loading.isDone)
        {
            yield return null;
        }

        yield return Fade(1f, 0f);
        Destroy(gameObject);
    }

    private IEnumerator Fade(float from, float to)
    {
        for (float time = 0f; time < fadeTime; time += Time.unscaledDeltaTime)
        {
            view.alpha = Mathf.Lerp(from, to, time / fadeTime);
            yield return null;
        }
        view.alpha = to;
    }
}
```

`Time.deltaTime`을 쓰면 일시정지 중에는 0이라 막대가 멈춘다. `unscaledDeltaTime`은 계속 흐른다.

장면 이름이 틀리면 `LoadSceneAsync`가 `null`을 돌려주어 다음 줄에서 오류가 난다. 장면 목록부터 확인한다.

</details>

## 더 해보기

- 막대 옆에 `75%`처럼 숫자를 보여 준다.
- 도움말을 2초마다 바꾼다.
- 돌아가는 아이콘을 넣는다. 멈춘 것이 아니라는 신호가 된다.
