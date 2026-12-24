# 버그 15: 멈춘 게임에서 창도 멈춘다
> 일시정지를 하면 UI까지 움직이지 않는 이유를 찾는다.

## 증상

일시정지 버튼을 누르면 어두운 창이 부드럽게 나타나야 한다. 게임은 멈추는데 창이 전혀 보이지 않는다.

버튼 자리를 누르면 계속하기는 동작한다. 창은 열렸지만 투명한 상태다.

## 장면 준비

| 게임오브젝트 | 붙일 것 |
|---|---|
| Canvas 아래의 `PausePanel` | `Image`, `Canvas Group`(Alpha 0). 처음에는 꺼 둔다 |
| 빈 게임오브젝트 | `PauseFade.cs`. `Panel`에 `PausePanel`을 연결 |
| 일시정지 버튼 | `On Click`에 `PauseFade.PauseGame` |
| 창 안의 계속하기 버튼 | `On Click`에 `PauseFade.ResumeGame` |

## 문제 코드

```csharp file
using System.Collections;
using UnityEngine;

public class PauseFade : MonoBehaviour
{
    [SerializeField] private CanvasGroup panel;
    [SerializeField] private float fadeTime = 0.3f;

    public void PauseGame()
    {
        Time.timeScale = 0f;
        panel.gameObject.SetActive(true);
        StartCoroutine(FadeIn());
    }

    public void ResumeGame()
    {
        StopAllCoroutines();
        panel.gameObject.SetActive(false);
        Time.timeScale = 1f;
    }

    private IEnumerator FadeIn()
    {
        panel.alpha = 0f;
        while (panel.alpha < 1f)
        {
            panel.alpha += Time.deltaTime / fadeTime;
            yield return null;
        }
    }
}
```

## 확인하는 방법

- 실행 중에 `PausePanel`의 `Canvas Group`을 본다. Alpha가 0에서 변하지 않는다.
- `while` 안에서 `Time.deltaTime`을 출력한다. 계속 나오면 코루틴은 돌고 있고, 값이 문제다.

<details class="answer"><summary>힌트 보기</summary>

- `Time.timeScale`이 0이면 `Time.deltaTime`은 얼마인가?
- 게임 시간이 멈춰도 흐르는 시간이 따로 있다.

</details>

<details class="answer"><summary>원인과 고친 코드 보기</summary>

`timeScale`이 0이면 `deltaTime`도 0이다. 매 프레임 0을 더해서 Alpha가 늘지 않는다. 실제 시간인 `unscaledDeltaTime`을 쓴다.

```csharp file
using System.Collections;
using UnityEngine;

public class PauseFade : MonoBehaviour
{
    [SerializeField] private CanvasGroup panel;
    [SerializeField] private float fadeTime = 0.3f;

    public void PauseGame()
    {
        Time.timeScale = 0f;
        panel.gameObject.SetActive(true);
        StartCoroutine(FadeIn());
    }

    public void ResumeGame()
    {
        StopAllCoroutines();
        panel.gameObject.SetActive(false);
        Time.timeScale = 1f;
    }

    private IEnumerator FadeIn()
    {
        panel.alpha = 0f;
        while (panel.alpha < 1f)
        {
            panel.alpha += Time.unscaledDeltaTime / fadeTime;
            yield return null;
        }
    }
}
```

</details>

## 멈추는 것과 멈추지 않는 것

| `timeScale`이 0일 때 | 상태 | 계속 움직이게 하려면 |
|---|---|---|
| `Update`, `yield return null` | 계속 실행된다 | 그대로 |
| `Time.deltaTime`, `Time.time` | 0이거나 멈춘다 | `Time.unscaledDeltaTime` |
| `WaitForSeconds` | 끝나지 않는다 | `WaitForSecondsRealtime` |
| `FixedUpdate`, 물리 | 실행되지 않는다 | 멈추는 것이 맞다 |
| `Animator` | 멈춘다 | Update Mode를 `Unscaled Time`으로 |
| 버튼 누르기, 소리 | 계속 된다 | 음악은 직접 멈춘다 |

## 같은 실수가 나는 곳

- 멈춘 채 메뉴 장면으로 나간다. 다음 장면도 멈춰 있다. 장면을 바꾸기 전에 `timeScale`을 1로 되돌린다.
- 맞은 순간 잠깐 멈추고 `WaitForSeconds`로 푼다. 영원히 풀리지 않는다.
- `Update`에서 입력을 받는 코드는 멈추지 않는다. 일시정지 중에도 총이 나간다.
