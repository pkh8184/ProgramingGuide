# 장면 전환
> 시작 화면, 게임, 결과 화면을 나누고 이동한다.

## 준비

1. **File > New Scene**으로 `Title` 장면을 만들어 저장한다.
2. **File > Build Profiles**의 장면 목록에 `Title`과 게임 장면을 모두 추가한다. 목록의 첫 장면이 가장 먼저 열린다.

## 작성 방법

```csharp file
using System.Collections;
using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

public class SceneLoader : MonoBehaviour
{
    [SerializeField] private Slider progressBar;

    public void LoadNow(string sceneName)
    {
        Time.timeScale = 1f;
        SceneManager.LoadScene(sceneName);
    }

    public void LoadWithProgress(string sceneName)
    {
        Time.timeScale = 1f;
        StartCoroutine(LoadRoutine(sceneName));
    }

    private IEnumerator LoadRoutine(string sceneName)
    {
        AsyncOperation loading = SceneManager.LoadSceneAsync(sceneName);

        while (!loading.isDone)
        {
            progressBar.value = loading.progress / 0.9f;
            yield return null;
        }
    }
}
```

`progress`는 불러오는 동안 0에서 0.9까지 오른다. 0.9로 나누어 0부터 1까지로 맞춘다.

## 비교

| 방법 | 추천 상황 |
|---|---|
| `LoadScene` | 작은 장면. 금방 끝난다 |
| `LoadSceneAsync` | 큰 장면. 진행률을 보여 줄 때 |
| 장면을 바꾸지 않고 UI만 켜고 끄기 | 일시 정지, 결과 창 |

## 장면 사이에 값 전달하기

장면이 바뀌면 이전 장면의 게임오브젝트와 변수는 모두 없어진다.

| 방법 | 추천 상황 |
|---|---|
| `static` 변수 | 선택한 스테이지 번호 같은 간단한 값 |
| `DontDestroyOnLoad` | 소리 관리처럼 계속 있어야 하는 게임오브젝트 |
| [저장](save-data.html) | 게임을 껐다 켜도 남아야 하는 값 |

## 주의할 점

- 일시 정지한 상태에서 장면을 바꾸면 `Time.timeScale`이 0으로 남는다. 바꾸기 전에 1로 되돌린다.
- 장면 이름이 목록에 없으면 오류가 난다.
